"""Greek Master Plus checkout, Telegram attribution and Tribute purchases."""
import csv
import hashlib
import hmac
import io
import json
import logging
import os
import re
import secrets
import time
from datetime import datetime, timezone
from urllib.parse import parse_qs, urlsplit

from api.auth import database, handler as AuthHandler


CODE = re.compile(r'[a-zA-Z0-9_-]{22}')
LINK_AGE = 86400
PRODUCT_EVENTS = {'new_digital_product', 'digital_product_refunded'}
SUBSCRIPTION_EVENTS = {'new_subscription', 'renewed_subscription', 'cancelled_subscription'}


def init_payments(execute):
    execute('''CREATE TABLE IF NOT EXISTS plus_funnel (
        id TEXT PRIMARY KEY, source TEXT NOT NULL, created_at BIGINT NOT NULL,
        user_id TEXT, checkout_code TEXT UNIQUE, telegram_id BIGINT,
        site_clicked_at BIGINT, bot_started_at BIGINT, tribute_clicked_at BIGINT
    )''')
    execute('CREATE INDEX IF NOT EXISTS plus_funnel_telegram ON plus_funnel (telegram_id, tribute_clicked_at)')
    execute('''CREATE TABLE IF NOT EXISTS plus_telegram_accounts (
        telegram_id BIGINT PRIMARY KEY, user_id TEXT NOT NULL UNIQUE
    )''')
    execute('''CREATE TABLE IF NOT EXISTS plus_purchases (
        id BIGINT PRIMARY KEY, telegram_id BIGINT, funnel_id TEXT,
        amount BIGINT, currency TEXT, paid_at BIGINT, expires_at BIGINT, refunded_at BIGINT
    )''')
    execute('CREATE INDEX IF NOT EXISTS plus_purchases_telegram ON plus_purchases (telegram_id, expires_at)')
    execute('''CREATE TABLE IF NOT EXISTS plus_tribute_subscriptions (
        subscription_id BIGINT NOT NULL, buyer TEXT NOT NULL, telegram_id BIGINT, funnel_id TEXT,
        amount BIGINT, currency TEXT, paid_at BIGINT, expires_at BIGINT NOT NULL,
        changed_at BIGINT NOT NULL, cancelled_at BIGINT, PRIMARY KEY (subscription_id, buyer)
    )''')
    execute('CREATE INDEX IF NOT EXISTS plus_tribute_subscriptions_telegram ON plus_tribute_subscriptions (telegram_id, expires_at)')


def forget_account(execute, user_id):
    execute('DELETE FROM plus_funnel WHERE user_id = ?', (user_id,))
    execute('DELETE FROM plus_telegram_accounts WHERE user_id = ?', (user_id,))


def positive_int(value):
    return type(value) is int and 0 < value < 2**63


def checkout_config():
    url = os.environ.get('TRIBUTE_PLUS_URL', '').strip()
    parsed = urlsplit(url)
    target = parse_qs(parsed.query).get('startapp', [''])[0]
    subscription = os.environ.get('TRIBUTE_PLUS_SUBSCRIPTION_ID', '')
    product = os.environ.get('TRIBUTE_PLUS_PRODUCT_ID', '')
    prefix, item_id = ('s', subscription) if subscription else ('p', product)
    days = os.environ.get('TRIBUTE_PLUS_DAYS', '30')
    if (parsed.scheme != 'https' or parsed.netloc not in {'t.me', 'telegram.me'}
            or parsed.path.lower() not in {'/tribute/app', '/tribute_bot/app'}
            or not re.fullmatch(prefix + r'[A-Za-z0-9_-]+', target)
            or not re.fullmatch(r'[1-9][0-9]{0,17}', item_id)
            or not re.fullmatch(r'[1-9][0-9]{0,3}', days)
            or not os.environ.get('TRIBUTE_API_KEY', '').strip()):
        return None
    return url, prefix, int(item_id), int(days)


def paid_until(execute, telegram_id):
    return execute('''SELECT MAX(expires_at) FROM (
        SELECT expires_at FROM plus_purchases WHERE telegram_id = ? AND refunded_at IS NULL
        UNION ALL
        SELECT expires_at FROM plus_tribute_subscriptions WHERE telegram_id = ? AND paid_at IS NOT NULL
    ) AS entitlements''', (telegram_id, telegram_id)).fetchone()[0]


def site_funnel(execute, action, visit, user_id, now):
    execute("""INSERT INTO plus_funnel (id, source, created_at, user_id)
               VALUES (?, 'pricing', ?, ?) ON CONFLICT (id) DO NOTHING""", (visit, now, user_id))
    if action == 'view':
        return {}
    code = secrets.token_urlsafe(16)
    row = execute("""UPDATE plus_funnel
        SET checkout_code = CASE WHEN site_clicked_at IS NULL OR site_clicked_at < ? THEN ? ELSE checkout_code END,
            site_clicked_at = ?, user_id = ?
        WHERE id = ? AND source = 'pricing' AND telegram_id IS NULL
          AND COALESCE(user_id, '') = COALESCE(?, '')
        RETURNING checkout_code""", (now - LINK_AGE, code, now, user_id, visit, user_id)).fetchone()
    if not row:
        visit = secrets.token_urlsafe(16)
        execute("""INSERT INTO plus_funnel (id, source, created_at, user_id, checkout_code, site_clicked_at)
                   VALUES (?, 'pricing', ?, ?, ?, ?)""", (visit, now, user_id, code, now))
    return {'telegramUrl': f'https://t.me/greekmaster_app?start=plus_{row[0] if row else code}'}


def bot_funnel(execute, telegram_id, start, update_id, key, now):
    code = start.removeprefix('plus_')
    row = None
    if start.startswith('plus_') and CODE.fullmatch(code):
        row = execute("""UPDATE plus_funnel SET telegram_id = ?, bot_started_at = COALESCE(bot_started_at, ?)
            WHERE checkout_code = ? AND source = 'pricing'
              AND (telegram_id = ? OR (telegram_id IS NULL AND site_clicked_at >= ?))
            RETURNING id, user_id""", (telegram_id, now, code, telegram_id, now - LINK_AGE)).fetchone()
    conflict = False
    if row and row[1]:
        execute("""INSERT INTO plus_telegram_accounts (telegram_id, user_id)
                   VALUES (?, ?) ON CONFLICT DO NOTHING""", (telegram_id, row[1]))
        linked = execute('SELECT user_id FROM plus_telegram_accounts WHERE telegram_id = ?', (telegram_id,)).fetchone()
        conflict = linked is None or linked[0] != row[1]
    if not row:
        code = hmac.new(key.encode(), f'{telegram_id}:{update_id}'.encode(), hashlib.sha256).hexdigest()[:22]
        execute("""INSERT INTO plus_funnel (id, source, created_at, checkout_code, telegram_id, bot_started_at)
                   VALUES (?, 'telegram', ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING""",
                (code, now, code, telegram_id, now))
    linked = execute('SELECT user_id FROM plus_telegram_accounts WHERE telegram_id = ?', (telegram_id,)).fetchone()
    active = paid_until(execute, telegram_id)
    return {'code': code, 'linked': bool(linked), 'conflict': conflict, 'active': (active or 0) > now}


def timestamp(value):
    date = datetime.fromisoformat(value.removesuffix('Z') + '+00:00' if value.endswith('Z') else value)
    if date.tzinfo is None:
        raise ValueError('Webhook datetime must include a timezone')
    return int(date.timestamp())


def find_attempt(execute, telegram_id, paid):
    row = execute("""SELECT id FROM plus_funnel WHERE telegram_id = ?
                     AND tribute_clicked_at <= ?
                     ORDER BY tribute_clicked_at DESC, bot_started_at DESC, id LIMIT 1""",
                  (telegram_id, paid)).fetchone()
    return row[0] if row else None


def payment_details(payload):
    telegram_id = payload.get('telegram_user_id')
    amount, currency = payload['amount'], payload['currency']
    if not positive_int(amount) or not re.fullmatch('[a-zA-Z]{3}', currency):
        raise ValueError('Invalid purchase amount or currency')
    return telegram_id if positive_int(telegram_id) else None, amount, currency.upper()


def record_purchase(execute, name, payload, days):
    purchase = payload['purchase_id']
    if not positive_int(purchase):
        raise ValueError('Invalid purchase ID')
    if name == 'digital_product_refunded':
        refunded = timestamp(payload['refunded_at'])
        execute("""INSERT INTO plus_purchases (id, refunded_at) VALUES (?, ?)
                   ON CONFLICT (id) DO UPDATE SET refunded_at = excluded.refunded_at""", (purchase, refunded))
        return
    paid = timestamp(payload['purchase_created_at'])
    telegram_id, amount, currency = payment_details(payload)
    attempt = find_attempt(execute, telegram_id, paid)
    execute("""INSERT INTO plus_purchases (id, telegram_id, funnel_id, amount, currency, paid_at, expires_at)
        VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET
        telegram_id = excluded.telegram_id, funnel_id = excluded.funnel_id, amount = excluded.amount,
        currency = excluded.currency, paid_at = excluded.paid_at, expires_at = excluded.expires_at
        WHERE plus_purchases.paid_at IS NULL""",
        (purchase, telegram_id, attempt, amount, currency, paid, paid + days * LINK_AGE))


def record_subscription(execute, event, subscription_id):
    payload = event['payload']
    name = event['name']
    if payload['subscription_id'] != subscription_id:
        return
    raw_telegram_id = payload.get('telegram_user_id')
    telegram_id = raw_telegram_id if positive_int(raw_telegram_id) else None
    tribute_buyer = payload.get('trb_user_id')
    if isinstance(tribute_buyer, str) and re.fullmatch(r'[A-Za-z0-9_-]{1,64}', tribute_buyer):
        buyer = 'tribute:' + tribute_buyer
    elif telegram_id:
        buyer = f'telegram:{telegram_id}'
    else:
        raise ValueError('Missing subscription buyer')
    changed = timestamp(event['created_at'])
    expires = timestamp(payload['expires_at'])
    cancelled = name == 'cancelled_subscription'
    if cancelled:
        attempt = amount = currency = paid = None
    else:
        if payload.get('type') in {'trial', 'gift'}:
            return
        telegram_id, amount, currency = payment_details(payload)
        paid = changed
        attempt = find_attempt(execute, telegram_id, paid)
    execute('''INSERT INTO plus_tribute_subscriptions
        (subscription_id, buyer, telegram_id, funnel_id, amount, currency, paid_at, expires_at, changed_at, cancelled_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (subscription_id, buyer) DO UPDATE SET
            telegram_id = COALESCE(excluded.telegram_id, plus_tribute_subscriptions.telegram_id),
            funnel_id = COALESCE(plus_tribute_subscriptions.funnel_id, excluded.funnel_id),
            amount = COALESCE(excluded.amount, plus_tribute_subscriptions.amount),
            currency = COALESCE(excluded.currency, plus_tribute_subscriptions.currency),
            paid_at = COALESCE(plus_tribute_subscriptions.paid_at, excluded.paid_at),
            expires_at = CASE WHEN excluded.changed_at >= plus_tribute_subscriptions.changed_at
                              THEN excluded.expires_at ELSE plus_tribute_subscriptions.expires_at END,
            cancelled_at = CASE WHEN excluded.changed_at >= plus_tribute_subscriptions.changed_at
                                THEN excluded.cancelled_at ELSE plus_tribute_subscriptions.cancelled_at END,
            changed_at = CASE WHEN excluded.changed_at > plus_tribute_subscriptions.changed_at
                              THEN excluded.changed_at ELSE plus_tribute_subscriptions.changed_at END''',
        (subscription_id, buyer, telegram_id, attempt, amount, currency, paid, expires, changed,
         changed if cancelled else None))


def funnel_csv(execute):
    rows = execute("""WITH confirmations AS (
        SELECT CAST(id AS TEXT) AS id, funnel_id, telegram_id, amount, currency, paid_at, refunded_at, NULL AS cancelled_at
        FROM plus_purchases
        UNION ALL
        SELECT 'subscription:' || CAST(subscription_id AS TEXT), funnel_id, telegram_id,
               amount, currency, paid_at, NULL, cancelled_at
        FROM plus_tribute_subscriptions
    )
    SELECT f.id, COALESCE(f.user_id, a.user_id), f.telegram_id, f.source,
            f.created_at, f.site_clicked_at, f.bot_started_at, f.tribute_clicked_at,
            p.id, p.amount, p.currency, p.paid_at, p.refunded_at, p.cancelled_at
        FROM plus_funnel f LEFT JOIN plus_telegram_accounts a ON a.telegram_id = f.telegram_id
        LEFT JOIN confirmations p ON p.funnel_id = f.id
        UNION ALL
        SELECT NULL, a.user_id, p.telegram_id, 'tribute', NULL, NULL, NULL, NULL,
            p.id, p.amount, p.currency, p.paid_at, p.refunded_at, p.cancelled_at
        FROM confirmations p LEFT JOIN plus_telegram_accounts a ON a.telegram_id = p.telegram_id
        WHERE p.funnel_id IS NULL OR NOT EXISTS (SELECT 1 FROM plus_funnel WHERE id = p.funnel_id)
        ORDER BY 5 DESC NULLS LAST, 12 DESC NULLS LAST, 1""")
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(['Попытка', 'Аккаунт сайта', 'Telegram ID', 'Источник', 'Последний этап',
                     'Вход в воронку (UTC)', 'Кнопка на сайте (UTC)', 'Запуск бота (UTC)',
                     'Переход в Tribute (UTC)', 'Покупка Tribute', 'Сумма в минимальных единицах',
                     'Валюта', 'Оплата (UTC)', 'Возврат (UTC)', 'Отмена подписки (UTC)'])
    def date(value):
        return datetime.fromtimestamp(value, timezone.utc).isoformat() if value is not None else ''
    for attempt, account, telegram_id, source, entered, clicked, started, tribute, purchase, amount, currency, paid, refund, cancelled in rows:
        stage = ('Возврат' if refund else 'Подписка отменена' if cancelled else 'Оплачено' if paid else 'Переход в Tribute' if tribute
                 else 'Запустил бота' if started else 'Нажал оплату на сайте' if clicked else 'Открыл тарифы')
        writer.writerow([f'visit:{attempt}' if attempt else '', account, telegram_id, source, stage, date(entered), date(clicked),
                         date(started), date(tribute), purchase, amount, currency, date(paid), date(refund), date(cancelled)])
    return output.getvalue().encode('utf-8-sig')


class handler(AuthHandler):
    def action(self):
        return parse_qs(urlsplit(self.path).query).get('action', [''])[0]

    def account(self, execute, now, owner=False):
        token = self.session_token()
        if not token:
            return None
        role = " AND users.id IN (SELECT user_id FROM user_roles WHERE role = 'owner')" if owner else ''
        row = execute('''SELECT users.id FROM users JOIN sessions ON users.id = sessions.user_id
            WHERE sessions.token_hash = ? AND sessions.expires_at > ?''' + role,
                      (hashlib.sha256(token.encode()).hexdigest(), now)).fetchone()
        return row[0] if row else None

    def do_GET(self):
        action = handler.action(self)
        now = int(time.time())
        try:
            if action == 'funnel':
                with database() as execute:
                    allowed = handler.account(self, execute, now, owner=True)
                    data = funnel_csv(execute) if allowed else None
                if data is None:
                    return self.reply(403, {'error': 'forbidden'})
                self.send_response(200)
                self.send_header('Content-Type', 'text/csv; charset=utf-8')
                self.send_header('Content-Disposition', 'attachment; filename="plus-funnel.csv"')
                self.send_header('Cache-Control', 'no-store, private')
                self.send_header('Content-Length', str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return
            if action != 'checkout':
                return self.reply(404, {'error': 'not_found'})
            code = parse_qs(urlsplit(self.path).query).get('code', [''])[0]
            config = checkout_config()
            if not config or not CODE.fullmatch(code):
                return self.reply(404, {'error': 'checkout_unavailable'})
            with database() as execute:
                row = execute("""UPDATE plus_funnel SET tribute_clicked_at = COALESCE(tribute_clicked_at, ?)
                    WHERE checkout_code = ? AND telegram_id IS NOT NULL RETURNING id""", (now, code)).fetchone()
            if not row:
                return self.reply(404, {'error': 'checkout_unavailable'})
            self.send_response(303)
            self.send_header('Location', config[0])
            self.send_header('Cache-Control', 'no-store, private')
            self.end_headers()
        except Exception as error:
            logging.error('Payments GET failed (%s)', type(error).__name__)
            self.reply(503, {'error': 'unavailable'})

    def do_POST(self):
        action = handler.action(self)
        now = int(time.time())
        key = ''
        config = None
        if action in ('view', 'start'):
            scheme = 'https' if os.environ.get('VERCEL') else 'http'
            expected = os.environ.get('APP_ORIGIN', scheme + '://' + self.headers.get('Host', '')).rstrip('/')
            if self.headers.get('Origin') not in (None, expected) or self.headers.get('Sec-Fetch-Site') == 'cross-site':
                return self.reply(403, {'error': 'forbidden'})
        elif action == 'bot':
            key = os.environ.get('PLUS_BOT_KEY', '').strip()
            supplied = self.headers.get('Authorization', '').encode()
            if not key or not hmac.compare_digest(supplied, f'Bearer {key}'.encode()):
                return self.reply(401, {'error': 'unauthorized'})
        elif action == 'tribute':
            config = checkout_config()
            if not config:
                return self.reply(503, {'error': 'checkout_unavailable'})
        else:
            return self.reply(404, {'error': 'not_found'})
        if self.headers.get('Content-Type', '').split(';')[0] != 'application/json':
            return self.reply(415, {'error': 'invalid_request'})
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if not 0 < length <= (65536 if action == 'tribute' else 4096):
                raise ValueError('Invalid body length')
            body = self.rfile.read(length)
            if action == 'tribute':
                signature = hmac.new(os.environ['TRIBUTE_API_KEY'].strip().encode(), body, hashlib.sha256).hexdigest()
                if not hmac.compare_digest(signature.encode(), self.headers.get('trbt-signature', '').encode()):
                    return self.reply(401, {'error': 'invalid_signature'})
            payload = json.loads(body)
            if not isinstance(payload, dict):
                raise ValueError('Invalid body')
            with database() as execute:
                if action == 'tribute':
                    _, kind, item_id, days = config
                    name = payload.get('name')
                    if kind == 'p' and name in PRODUCT_EVENTS and payload['payload']['product_id'] == item_id:
                        record_purchase(execute, name, payload['payload'], days)
                    if kind == 's' and name in SUBSCRIPTION_EVENTS:
                        record_subscription(execute, payload, item_id)
                    result = {'success': True}
                elif action == 'bot':
                    telegram_id, update_id, start = payload['telegramId'], payload['updateId'], payload.get('start', '')
                    if not positive_int(telegram_id) or not positive_int(update_id) or not isinstance(start, str) or len(start) > 64:
                        raise ValueError('Invalid Telegram update')
                    result = bot_funnel(execute, telegram_id, start, update_id, key, now)
                    if checkout_config():
                        result['checkoutUrl'] = (os.environ.get('APP_ORIGIN', 'https://greekmaster.com').rstrip('/')
                                                 + f'/api/payments?action=checkout&code={result["code"]}')
                else:
                    visit = payload['visit']
                    if not isinstance(visit, str) or not CODE.fullmatch(visit):
                        raise ValueError('Invalid visit')
                    result = site_funnel(execute, action, visit, handler.account(self, execute, now), now)
            self.reply(200, result)
        except (ValueError, KeyError, TypeError, AttributeError, OverflowError):
            self.reply(400, {'error': 'invalid_request'})
        except Exception as error:
            logging.error('Payments POST failed (%s)', type(error).__name__)
            self.reply(503, {'error': 'unavailable'})
