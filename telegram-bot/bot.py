"""Greek Master Telegram bot. Run as a single long-polling process."""
import datetime as dt
import json
import itertools
import logging
import os
import sqlite3
import time
import urllib.error
import urllib.request
from pathlib import Path
from zoneinfo import ZoneInfo

TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN', '').strip()
if not TOKEN:
    raise SystemExit('Set TELEGRAM_BOT_TOKEN before starting the bot.')
DB = os.environ.get('TELEGRAM_BOT_DB', '/var/lib/greek-master-bot/bot.sqlite3')
API = f'https://api.telegram.org/bot{TOKEN}/'
TZ = ZoneInfo('Asia/Nicosia')
SITE = os.environ.get('GREEK_MASTER_SITE', 'https://greekmaster.com').rstrip('/') + '/'
HEARTBEAT = os.environ.get('TELEGRAM_BOT_HEARTBEAT')
VERBS = SITE + '?section=practice'
PROGRESS = SITE + '?view=olympus'
PRICING = SITE + 'pricing'
PLUS_BOT_KEY = os.environ.get('PLUS_BOT_KEY', '').strip()
HERMES_PHOTO = SITE + 'assets/olympus/mascots/hermes-login-v2.png'
QUESTIONS = [
 ('Что означает γράφω?', ['Писать', 'Читать', 'Говорить'], 0, 'γράφω — писать.'),
 ('Как сказать «я говорю»?', ['μιλάω', 'γράφω', 'διαβάζω'], 0, 'μιλάω — я говорю.'),
 ('Что означает διαβάζω?', ['Слушать', 'Читать', 'Работать'], 1, 'διαβάζω — читать.'),
 ('Как по-гречески «спасибо»?', ['Παρακαλώ', 'Ευχαριστώ', 'Καλημέρα'], 1, 'Ευχαριστώ — спасибо.'),
 ('Выбери форму: Αύριο θα ___ νερό.', ['πιω', 'ήπια', 'πίνω'], 0, 'Αύριο θα πιω νερό — завтра я выпью воды.'),
]
# Keep the first five indices stable for buttons in already-sent messages.
with open(os.path.join(os.path.dirname(__file__), 'question-bank.json'), encoding='utf-8') as bank_file:
    _bank = json.load(bank_file)
_groups = [[q for q in _bank if q['category'] == c] for c in ('verbs', 'practice', 'exam')]
for _row in itertools.zip_longest(*_groups):
    for _q in _row:
        if _q:
            QUESTIONS.append((_q['stem'], _q['options'], _q['options'].index(_q['answer']), _q['explanation']))

STEPS = {
 'goal': ('Давай познакомимся! Зачем ты учишь греческий? 🇬🇷', ['Готовлюсь к A2', 'Готовлюсь к B1', 'Хочу тренировать глаголы', 'Учу для жизни и общения', 'Пропустить']),
 'level': ('Как ты оцениваешь свой уровень греческого?', ['Начинаю с нуля', 'Знаю основы', 'Примерно A2', 'Примерно B1 или выше', 'Не знаю', 'Пропустить']),
 'month': ('Когда планируешь сдавать экзамен? 📅\nЭкзамены проводят разные организации. Выбери месяц, к которому готовишься.', ['Январь 2027', 'Май 2027', 'Сентябрь 2027', 'Январь 2028', 'Май 2028', 'Пока не знаю']),
 'frequency': ('Как часто напоминать о практике? 🔔\nИногда я пришлю короткое задание прямо в этот чат. Частоту можно изменить позже.', ['Каждый день', 'Раз в неделю', 'Без напоминаний', 'Пропустить']),
}

def call(method, payload):
    data = json.dumps(payload, ensure_ascii=False).encode()
    request = urllib.request.Request(API + method, data, {'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(request, timeout=40) as response:
            result = json.load(response)
        if not result.get('ok'):
            raise RuntimeError(result.get('description', 'Telegram API error'))
        return result.get('result')
    except urllib.error.HTTPError as error:
        # The request URL contains the token; log only the status code.
        raise RuntimeError(f'Telegram HTTP {error.code}') from None

def connect():
    db = sqlite3.connect(DB, timeout=10)
    db.row_factory = sqlite3.Row
    return db

def init():
    os.makedirs(os.path.dirname(os.path.abspath(DB)), exist_ok=True)
    with connect() as db:
        db.execute('CREATE TABLE IF NOT EXISTS people (chat_id INTEGER PRIMARY KEY, goal TEXT, level TEXT, month TEXT, frequency TEXT, next_reminder TEXT, question INTEGER DEFAULT 0, onboarding TEXT DEFAULT "goal")')
        db.execute('CREATE TABLE IF NOT EXISTS metadata (key TEXT PRIMARY KEY, value TEXT)')

def inline(rows):
    return {'inline_keyboard': rows}

def destinations():
    return [[{'text': '🏛️ Открыть Greek Master', 'web_app': {'url': SITE}}], [{'text': '📚 Тренировать глаголы', 'web_app': {'url': VERBS}}]]

def send(chat_id, message, rows=None):
    call('sendMessage', {'chat_id': chat_id, 'text': message, **({'reply_markup': inline(rows)} if rows else {})})

def show_plans(chat_id, update_id, start=''):
    message = ('Бесплатный — глаголы и повседневная практика.\n'
               'Plus — также тренировочные экзамены. Стоимость и срок доступа указаны в Tribute.')
    if not PLUS_BOT_KEY:
        send(chat_id, message + '\n\nОплата Plus пока недоступна.')
        return
    data = json.dumps({'telegramId': chat_id, 'updateId': update_id, 'start': start}).encode()
    request = urllib.request.Request(SITE + 'api/payments?action=bot', data, {
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {PLUS_BOT_KEY}',
    })
    try:
        with urllib.request.urlopen(request, timeout=10) as response:
            result = json.load(response)
    except (OSError, ValueError) as error:
        logging.warning('Could not open Plus checkout (%s)', type(error).__name__)
        send(chat_id, 'Не удалось открыть тарифы. Попробуй ещё раз командой /plans.')
        return
    if result['conflict']:
        send(chat_id, message + '\n\nОткрой тарифы из того аккаунта Greek Master, который связан с этим Telegram.')
    elif result['active'] and not result['linked']:
        send(chat_id, 'Оплата Plus уже подтверждена. Войди в Greek Master и снова нажми «Перейти к оплате» на странице тарифов. Бот привяжет уже оплаченный доступ.', [
            [{'text': 'Открыть тарифы', 'web_app': {'url': PRICING}}],
        ])
    elif result['active']:
        send(chat_id, 'Plus уже активен в твоём аккаунте Greek Master.', [
            [{'text': 'Открыть Greek Master', 'web_app': {'url': SITE}}],
        ])
    elif result.get('checkoutUrl'):
        if not result['linked']:
            message += '\n\nЧтобы открыть Plus на сайте после оплаты, войди в аккаунт Greek Master и снова перейди сюда со страницы тарифов.'
        send(chat_id, message, [[{'text': 'Оплатить Plus', 'url': result['checkoutUrl']}]])
    else:
        send(chat_id, message + '\n\nОплата Plus пока недоступна.')

def main_keyboard():
    return {'keyboard': [
        [{'text': '📚 Глаголы', 'web_app': {'url': VERBS}}, {'text': '🌿 Мой прогресс', 'web_app': {'url': PROGRESS}}],
        [{'text': '✍️ Задание в чате'}, {'text': '⚙️ Настройки'}],
        [{'text': '🏛️ Открыть Greek Master', 'web_app': {'url': SITE}}, {'text': '💳 Оплата'}],
    ], 'resize_keyboard': True, 'is_persistent': True}

def show_main_keyboard(chat_id, text='Выбирай действие в меню внизу 👇'):
    call('sendMessage', {'chat_id': chat_id, 'text': text, 'reply_markup': main_keyboard()})

def show_settings(chat_id):
    with connect() as db:
        row = db.execute('SELECT frequency FROM people WHERE chat_id=?', (chat_id,)).fetchone()
    frequency = row['frequency'] if row and row['frequency'] else 'не настроены'
    send(chat_id, f'⚙️ Настройки\n\nНапоминания: {frequency}.', [
        [{'text': '🔔 Настроить напоминания', 'callback_data': 'settings:reminders:0'}],
        [{'text': '❓ Поддержка · скоро', 'callback_data': 'settings:support:0'}],
    ])

def step_buttons(step):
    options = STEPS[step][1]
    labels = ['🎯 Готовлюсь к A2', '🎯 Готовлюсь к B1', '📚 Учу глаголы', '💬 Для жизни', 'Пропустить'] if step == 'goal' else options
    buttons = [{'text': option, 'callback_data': f'set:{step}:{i}'} for i, option in enumerate(labels)]
    if step in ('goal', 'month'):
        return [buttons[i:i+2] for i in range(0, len(buttons), 2)]
    return [[button] for button in buttons]

def ask(chat_id, step, welcome=False):
    question, _ = STEPS[step]
    rows = step_buttons(step)
    if welcome and step == 'goal':
        caption = ('Привет! Я Гермес, твой проводник в Greek Master 🇬🇷\n\n'
                   'Помогу тренировать глаголы, учить фразы и готовиться к экзамену.\n\n'
                   'Зачем ты учишь греческий?')
        try:
            call('sendPhoto', {'chat_id': chat_id, 'photo': HERMES_PHOTO, 'caption': caption, 'reply_markup': inline(rows)})
        except (RuntimeError, urllib.error.URLError, TimeoutError, OSError):
            send(chat_id, caption, rows)
    else:
        send(chat_id, question, rows)

def reminder_next(frequency, now=None):
    now = now or dt.datetime.now(TZ)
    if frequency not in ('Каждый день', 'Раз в неделю'):
        return None
    candidate = now.replace(hour=18, minute=0, second=0, microsecond=0)
    if candidate <= now:
        candidate += dt.timedelta(days=1)
    return candidate.isoformat()

def show_quiz(chat_id):
    with connect() as db:
        row = db.execute('SELECT question FROM people WHERE chat_id=?', (chat_id,)).fetchone()
        if row is None:
            return
        index = row['question'] % len(QUESTIONS)
    question, choices, _, _ = QUESTIONS[index]
    send(chat_id, 'Попробуем одно задание? 🇬🇷\n\n' + question, [[{'text': choice, 'callback_data': f'answer:{index}:{i}'}] for i, choice in enumerate(choices)])
    with connect() as db:
        db.execute('UPDATE people SET question=? WHERE chat_id=?', (index + 1, chat_id))

def handle(update):
    msg = update.get('message') or {}
    cb = update.get('callback_query') or {}
    if msg and msg.get('chat', {}).get('type') == 'private':
        chat_id = msg['chat']['id']
        message_text = msg.get('text', '')
        parts = message_text.split(maxsplit=1)
        command = parts[0].split('@', 1)[0] if parts else ''
        start = parts[1] if len(parts) == 2 else ''
        with connect() as db:
            db.execute('INSERT OR IGNORE INTO people (chat_id) VALUES (?)', (chat_id,))
        if command == '/start' and start.startswith('plus_'):
            show_plans(chat_id, update['update_id'], start)
        elif command == '/start':
            with connect() as db:
                existing = db.execute('SELECT onboarding FROM people WHERE chat_id=?', (chat_id,)).fetchone()
            if existing['onboarding'] == 'done':
                show_main_keyboard(chat_id, 'С возвращением! Продолжим занятия? 🇬🇷\n\nВыбирай действие в меню внизу 👇')
            else:
                ask(chat_id, existing['onboarding'], welcome=existing['onboarding'] == 'goal')
        elif command == '/practice' or message_text == '✍️ Задание в чате':
            show_quiz(chat_id)
        elif command == '/settings' or message_text == '⚙️ Настройки':
            show_settings(chat_id)
        elif command == '/plans' or message_text == '💳 Оплата':
            show_plans(chat_id, update['update_id'])
        elif command == '/progress':
            send(chat_id, 'Открой «Мой Олимп», чтобы посмотреть прогресс на сайте. Если занимались в другом браузере, войдите в свой аккаунт сайта.', [[{'text': '🌿 Мой прогресс', 'web_app': {'url': PROGRESS}}]])
        elif command == '/reminders':
            ask(chat_id, 'frequency')
        elif command == '/help':
            send(chat_id, 'Открой Greek Master или реши короткое задание прямо в чате. Напоминания — /reminders. Тарифы и оплата — /plans.', destinations())
        return
    if not cb or cb.get('message', {}).get('chat', {}).get('type') != 'private':
        return
    call('answerCallbackQuery', {'callback_query_id': cb['id']})
    chat_id = cb['message']['chat']['id']
    data = cb.get('data', '').split(':')
    if len(data) != 3:
        return
    kind, key, raw_index = data
    try:
        index = int(raw_index)
    except ValueError:
        return
    if kind == 'answer':
        try:
            question = QUESTIONS[int(key)]
            if index < 0 or index >= len(question[1]):
                return
            right = index == question[2]
            send(chat_id, ('✅ Верно! ' if right else 'Почти! Правильный ответ: ' + question[1][question[2]] + '. ') + question[3], [[{'text': 'Ещё задание', 'callback_data': 'next:quiz:0'}]] + destinations())
        except (ValueError, IndexError):
            return
    elif kind == 'next' and key == 'quiz':
        show_quiz(chat_id)
    elif kind == 'settings' and key == 'reminders':
        ask(chat_id, 'frequency')
    elif kind == 'settings' and key == 'support':
        send(chat_id, 'Раздел поддержки готовим — он появится позже.')
    elif kind == 'set' and key in STEPS and 0 <= index < len(STEPS[key][1]):
        selected = STEPS[key][1][index]
        with connect() as db:
            row = db.execute('SELECT goal, onboarding, frequency FROM people WHERE chat_id=?', (chat_id,)).fetchone()
            if not row:
                return
            was_onboarding_done = row['onboarding'] == 'done'
            if key != 'frequency' and row['onboarding'] != key:
                return
            value = None if selected == 'Пропустить' else selected
            if key == 'frequency' and value is None:
                value = row['frequency']
            # key is from the fixed STEPS dictionary, never arbitrary SQL input.
            db.execute(f'UPDATE people SET {key}=? WHERE chat_id=?', (value, chat_id))
            if key == 'frequency':
                db.execute('UPDATE people SET next_reminder=?, onboarding=? WHERE chat_id=?', (reminder_next(value), 'done', chat_id))
                next_step = None
            elif key == 'goal':
                next_step = 'level'
            elif key == 'level':
                next_step = 'month' if row['goal'] in ('Готовлюсь к A2', 'Готовлюсь к B1') else 'frequency'
            else:
                next_step = 'frequency'
            if next_step:
                db.execute('UPDATE people SET onboarding=? WHERE chat_id=?', (next_step, chat_id))
        # Retire the answered keyboard so old questions do not pile up in chat.
        message_id = cb.get('message', {}).get('message_id')
        if message_id:
            try:
                call('editMessageReplyMarkup', {'chat_id': chat_id, 'message_id': message_id, 'reply_markup': inline([])})
            except (RuntimeError, urllib.error.URLError, TimeoutError, OSError):
                logging.warning('Could not clear an answered keyboard')
        if next_step:
            ask(chat_id, next_step)
        elif was_onboarding_done:
            current = value or 'не настроены'
            send(chat_id, f'Готово! Напоминания: {current}.')
        else:
            send(chat_id, 'Отлично! Теперь можно начинать 🇬🇷\n\nОткрой Greek Master или переходи к тренировке глаголов 👇', destinations())
            show_main_keyboard(chat_id)

def reminders():
    now = dt.datetime.now(TZ)
    with connect() as db:
        due = db.execute('SELECT chat_id, frequency FROM people WHERE next_reminder IS NOT NULL AND next_reminder<=?', (now.isoformat(),)).fetchall()
    for row in due:
        try:
            show_quiz(row['chat_id'])
            delay = 7 if row['frequency'] == 'Раз в неделю' else 1
            next_at = (now.replace(hour=18, minute=0, second=0, microsecond=0) + dt.timedelta(days=delay)).isoformat()
        except (RuntimeError, urllib.error.URLError, TimeoutError, OSError) as exc:
            # A blocked bot cannot deliver; temporary errors should not unsubscribe.
            logging.warning('Reminder failed (%s)', type(exc).__name__)
            next_at = None if str(exc) == 'Telegram HTTP 403' else (now + dt.timedelta(hours=1)).isoformat()
        with connect() as db:
            db.execute('UPDATE people SET next_reminder=? WHERE chat_id=?', (next_at, row['chat_id']))

def main():
    if HEARTBEAT:
        Path(HEARTBEAT).unlink(missing_ok=True)
    init()
    try:
        commands = call('getMyCommands', {}) or []
        if not any(item['command'] == 'plans' for item in commands):
            call('setMyCommands', {'commands': commands + [{'command': 'plans', 'description': 'Тарифы и оплата Plus'}]})
    except (RuntimeError, urllib.error.URLError, TimeoutError, OSError):
        logging.warning('Could not register the plans command in Telegram')
    with connect() as db:
        row = db.execute("SELECT value FROM metadata WHERE key='offset'").fetchone()
        offset = int(row['value']) if row else 0
    while True:
        try:
            updates = call('getUpdates', {'offset': offset, 'timeout': 20, 'allowed_updates': ['message', 'callback_query']})
            if HEARTBEAT:
                Path(HEARTBEAT).touch()
            for update in updates:
                handle(update)
                offset = update['update_id'] + 1
                with connect() as db:
                    db.execute("INSERT INTO metadata(key,value) VALUES('offset',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", (str(offset),))
            reminders()
        except Exception as exc:
            # Never include exceptions containing request URLs with a bot token.
            logging.warning('Telegram connection error (%s)', type(exc).__name__)
            time.sleep(5)

if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO)
    main()
