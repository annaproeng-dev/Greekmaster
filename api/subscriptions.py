"""Server-owned subscription grants and tester promo activation."""
import hashlib
import time
from datetime import datetime
from zoneinfo import ZoneInfo

TEST_CODE = 'GREEKTEST300'
TEST_EXPIRES = int(datetime(2027, 1, 1, tzinfo=ZoneInfo('Europe/Nicosia')).timestamp())


def subscription_payload(execute, user_id, now=None):
    now = int(time.time()) if now is None else now
    row = execute('SELECT plan, expires_at FROM subscriptions WHERE user_id = ?', (user_id,)).fetchone()
    linked = execute('SELECT telegram_id FROM plus_telegram_accounts WHERE user_id = ?', (user_id,)).fetchone()
    from api.payments import paid_until
    paid_expiry = paid_until(execute, linked[0]) if linked else None
    if paid_expiry and paid_expiry > now:
        if row and row[0] == 'pro' and row[1] > now:
            return {'plan': 'pro', 'expiresAt': row[1]}
        return {'plan': 'plus', 'expiresAt': max(paid_expiry, row[1] if row else 0)}
    if row and row[1] > now:
        result = {'plan': row[0], 'expiresAt': row[1]}
        grant = execute('SELECT expires_at FROM promo_grants WHERE user_id = ?', (user_id,)).fetchone()
        if row[0] == 'plus' and grant and grant[0] == row[1]:
            result['dailyLimit'] = 300
        return result
    return {'plan': 'free', 'expiresAt': None}


def redeem_promo(request, execute, payload, now):
    account = execute('SELECT users.id FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token_hash = ? AND sessions.expires_at > ?', (hashlib.sha256(request.session_token().encode()).hexdigest(), now)).fetchone()
    if not account:
        return 401, {'error': 'authentication_required'}, None
    code = payload.get('code')
    if not isinstance(code, str) or len(code) > 80 or code.strip().upper() != TEST_CODE:
        return 400, {'error': 'invalid_promo'}, None
    if now >= TEST_EXPIRES:
        return 400, {'error': 'promo_expired'}, None
    user_id = account[0]
    # Never shorten an existing subscription or downgrade Pro.
    execute("INSERT INTO subscriptions (user_id, plan, expires_at) VALUES (?, 'plus', ?) ON CONFLICT (user_id) DO UPDATE SET plan = CASE WHEN subscriptions.plan = 'pro' AND subscriptions.expires_at > ? THEN 'pro' ELSE 'plus' END, expires_at = CASE WHEN subscriptions.expires_at > excluded.expires_at THEN subscriptions.expires_at ELSE excluded.expires_at END", (user_id, TEST_EXPIRES, now))
    execute('INSERT INTO promo_grants (user_id, code, expires_at) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET code = excluded.code, expires_at = excluded.expires_at', (user_id, TEST_CODE, TEST_EXPIRES))
    return 200, {'subscription': subscription_payload(execute, user_id, now)}, None
