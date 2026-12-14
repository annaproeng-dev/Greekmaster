import hashlib
import hmac
import http.client
import importlib.util
import json
import os
import secrets
import tempfile
import threading
import time
import unittest
from datetime import datetime, timezone
from http.server import ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch
from urllib.parse import parse_qs, urlsplit

from api.auth import COOKIE, database
from server import Handler


class PaymentTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        self.port = server.server_port
        self.addCleanup(server.server_close)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.shutdown)
        self.origin = f'http://127.0.0.1:{self.port}'
        self.env = patch.dict(os.environ, {
            'AUTH_DB_PATH': str(Path(directory.name) / 'auth.sqlite3'),
            'APP_ORIGIN': self.origin,
            'PLUS_BOT_KEY': 'test-bot-key',
            'TRIBUTE_API_KEY': 'test-tribute-key',
            'TRIBUTE_PLUS_URL': 'https://t.me/tribute/app?startapp=p456',
            'TRIBUTE_PLUS_PRODUCT_ID': '456',
        })
        self.env.start()
        self.addCleanup(self.env.stop)
        self.cookie = f'{COOKIE}=test-owner'
        with database() as execute:
            execute('INSERT INTO users VALUES (?, ?, ?, ?)', ('owner', 'owner@example.test', 'unused', 1))
            execute("INSERT INTO user_roles VALUES ('owner', 'owner')")
            execute('INSERT INTO sessions VALUES (?, ?, ?)',
                    (hashlib.sha256(b'test-owner').hexdigest(), 'owner', int(time.time()) + 600))

    def http(self, path, body=None, headers=None):
        headers = {**(headers or {})}
        if body is not None:
            headers['Content-Type'] = 'application/json'
        connection = http.client.HTTPConnection('127.0.0.1', self.port, timeout=5)
        try:
            connection.request('GET' if body is None else 'POST', path, body, headers)
            response = connection.getresponse()
            data = response.read()
            return response.status, dict(response.getheaders()), json.loads(data) if data.startswith(b'{') else data
        finally:
            connection.close()

    def post(self, action, data, headers=None):
        return self.http('/api/payments?action=' + action, json.dumps(data), headers)

    def start(self, cookie=None):
        link = self.post('start', {'visit': secrets.token_urlsafe(16)},
                         {'Cookie': cookie} if cookie else {})[2]['telegramUrl']
        return parse_qs(urlsplit(link).query)['start'][0]

    def bot(self, telegram_id, start='', update=1):
        return self.post('bot', {'telegramId': telegram_id, 'updateId': update, 'start': start},
                         {'Authorization': 'Bearer test-bot-key'})[2]

    def event(self, name='new_digital_product', valid=True, product=456, purchase=100):
        stamp = datetime.now(timezone.utc).isoformat()
        body = json.dumps({'name': name, 'created_at': stamp, 'sent_at': stamp, 'payload': {
            'product_id': product, 'purchase_id': purchase, 'telegram_user_id': 123,
            'amount': 990, 'currency': 'EUR', 'purchase_created_at': stamp, 'refunded_at': stamp,
        }}).encode()
        digest = hmac.new(b'test-tribute-key', body, hashlib.sha256).hexdigest()
        return self.http('/api/payments?action=tribute', body, {'trbt-signature': digest if valid else 'invalid'})

    def test_checkout_grant_refund_and_funnel(self):
        anonymous = secrets.token_urlsafe(16)
        self.assertEqual(self.post('view', {'visit': anonymous})[0], 200)
        self.assertEqual(self.post('start', {'visit': anonymous}, {'Origin': 'https://elsewhere.test'})[0], 403)
        self.assertEqual(self.post('bot', {'telegramId': 123, 'updateId': 1})[0], 401)
        start = self.start(self.cookie)
        result = self.bot(123, start)
        self.assertTrue(result['linked'])
        self.assertFalse(self.bot(321, start, 2)['linked'])
        self.assertEqual(result['checkoutUrl'], os.environ['TRIBUTE_PLUS_URL'])
        self.assertEqual(self.event(valid=False)[0], 401)
        self.assertEqual(self.event(product=999)[0], 200)
        auth = lambda: self.http('/api/auth', headers={'Cookie': self.cookie})[2]['user']['subscription']
        self.assertEqual(auth()['plan'], 'free')
        self.assertEqual(self.event()[0], 200)
        paid = auth()
        self.assertEqual(paid['plan'], 'plus')
        self.assertEqual(self.event()[0], 200)
        self.assertEqual(auth(), paid)
        self.assertEqual(self.http('/api/payments?action=funnel')[0], 403)
        status, _, report = self.http('/api/payments?action=funnel', headers={'Cookie': self.cookie})
        self.assertEqual(status, 200)
        self.assertIn('Оплачено', report.decode('utf-8-sig'))
        self.assertIn('Открыл тарифы', report.decode('utf-8-sig'))
        with database() as execute:
            self.assertEqual(execute('SELECT funnel_id FROM plus_purchases').fetchone()[0],
                             execute('SELECT id FROM plus_funnel WHERE checkout_code = ?', (result['code'],)).fetchone()[0])
            self.assertIsNone(execute('SELECT tribute_clicked_at FROM plus_funnel WHERE checkout_code = ?',
                                      (result['code'],)).fetchone()[0])
        self.assertEqual(self.event('digital_product_refunded')[0], 200)
        self.assertEqual(auth()['plan'], 'free')
        self.assertEqual(self.event()[0], 200)
        self.assertEqual(auth()['plan'], 'free')

    def test_anonymous_purchase_then_link_and_out_of_order_refund(self):
        self.assertFalse(self.bot(123)['linked'])
        self.assertEqual(self.event('digital_product_refunded', purchase=200)[0], 200)
        self.assertEqual(self.event(purchase=200)[0], 200)
        self.assertFalse(self.bot(123, update=2)['active'])
        self.assertEqual(self.event()[0], 200)
        result = self.bot(123, self.start(self.cookie), update=3)
        self.assertTrue(result['active'])
        self.assertTrue(result['linked'])

    def test_monthly_subscription_renewal_and_cancellation(self):
        os.environ['TRIBUTE_PLUS_URL'] = 'https://t.me/tribute/app?startapp=s1c08'
        os.environ['TRIBUTE_PLUS_SUBSCRIPTION_ID'] = '284464'
        now = int(time.time())
        self.assertEqual(self.bot(123, self.start(self.cookie))['checkoutUrl'], os.environ['TRIBUTE_PLUS_URL'])

        def date(value):
            return datetime.fromtimestamp(value, timezone.utc).isoformat()

        def event(name, changed, expiry):
            body = json.dumps({'name': name, 'created_at': date(changed), 'sent_at': date(changed), 'payload': {
                'subscription_id': 284464, 'telegram_user_id': 123, 'trb_user_id': 'T-42',
                'amount': 799, 'currency': 'EUR', 'expires_at': date(expiry), 'type': 'regular',
            }}).encode()
            signature = hmac.new(b'test-tribute-key', body, hashlib.sha256).hexdigest()
            return self.http('/api/payments?action=tribute', body, {'trbt-signature': signature})[0]

        self.assertEqual(event('new_subscription', now + 1, now + 86400), 200)
        self.assertEqual(event('renewed_subscription', now + 2, now + 172800), 200)
        self.assertEqual(event('cancelled_subscription', now + 3, now + 172800), 200)
        self.assertEqual(event('new_subscription', now + 1, now + 86400), 200)
        subscription = self.http('/api/auth', headers={'Cookie': self.cookie})[2]['user']['subscription']
        self.assertEqual(subscription, {'plan': 'plus', 'expiresAt': now + 172800})
        _, _, report = self.http('/api/payments?action=funnel', headers={'Cookie': self.cookie})
        self.assertIn('Подписка отменена', report.decode('utf-8-sig'))

    def test_bot_sends_one_direct_tribute_button(self):
        os.environ['TRIBUTE_PLUS_URL'] = 'https://t.me/tribute/app?startapp=s1c08'
        os.environ['TRIBUTE_PLUS_SUBSCRIPTION_ID'] = '284464'
        spec = importlib.util.spec_from_file_location(
            'payment_test_bot', Path(__file__).resolve().parents[1] / 'telegram-bot' / 'bot.py')
        bot = importlib.util.module_from_spec(spec)
        with patch.dict(os.environ, {'TELEGRAM_BOT_TOKEN': 'test-token', 'GREEK_MASTER_SITE': self.origin,
                                     'TELEGRAM_BOT_DB': str(Path(os.environ['AUTH_DB_PATH']).with_name('bot.sqlite3'))}):
            spec.loader.exec_module(bot)
        bot.init()

        for update_id, trigger in enumerate(['/start ' + self.start(), '/plans', '💳 Оплата'], 1):
            with self.subTest(trigger=trigger), patch.object(bot, 'call') as telegram:
                bot.handle({'update_id': update_id, 'message': {
                    'chat': {'id': 123, 'type': 'private'}, 'text': trigger,
                }})
                telegram.assert_called_once()
                method, message = telegram.call_args.args
                self.assertEqual(method, 'sendMessage')
                self.assertEqual(message['reply_markup']['inline_keyboard'], [[
                    {'text': 'Оплатить Plus', 'url': os.environ['TRIBUTE_PLUS_URL']},
                ]])

    def test_legacy_checkout_button_still_redirects(self):
        code = self.bot(123)['code']
        status, headers, _ = self.http('/api/payments?action=checkout&code=' + code)
        self.assertEqual(status, 303)
        self.assertEqual(headers['Location'], os.environ['TRIBUTE_PLUS_URL'])


if __name__ == '__main__':
    unittest.main()
