/* Entry to exam preparation. The date uses the existing home calendar. */
window.ExamStart = (() => {
  const homeKey = 'gm_alternative_navigation_v4';
  const startKey = 'gm_exam_start_v1';
  const dayMs = 86400000;
  const paths = {
    independent: 'Готовлюсь самостоятельно',
    tutor: 'Занимаюсь с репетитором',
    ai: 'Занимаюсь с ИИ',
    group: 'В группе'
  };
  const legacyPaths = new Set(['soon', 'calmly', 'beginner']);
  const goals = {
    exam: ['Готовлюсь к экзамену', '✦'],
    self: ['Учу для себя', 'α'],
    conversation: ['Хочу общаться', '«»']
  };
  const priorities = {
    writing: ['Письмо', 'Боюсь, что не справлюсь с письмом'],
    reading: ['Чтение', 'Понимаю текст, но путаюсь в синонимах'],
    listening: ['Аудирование', 'Пропускаю важную деталь на слух'],
    speaking: ['Говорение', 'Боюсь, что не пойму экзаменатора'],
    language: ['Слова и грамматика', 'Забываю слова, путаю формы']
  };
  const startLabels = {
    writing: 'Сразу к письму',
    reading: 'Сразу к чтению',
    listening: 'Сразу к аудированию',
    speaking: 'Сразу к говорению',
    language: 'Сразу к словам и грамматике'
  };
  // Six warm-up questions per level, using the existing diagnostic bank.
  const warmup = {
    a2: [
      [10, 'По воскресеньям мы разговариваем с друзьями.', 'We talk with friends every Sunday.', 'With εμείς (we), use μιλάμε.', 'разговариваем', 'we talk'],
      [11, 'Ты обычно звонишь перед уходом.', 'You usually call before you leave.', 'With εσύ (you), use τηλεφωνείς.', 'звонишь', 'you call'],
      [13, 'Вчера я написал письмо.', 'I wrote a letter yesterday.', 'Use έγραψα for a completed action in the past.', 'написал', 'I wrote'],
      [15, 'Я хочу выпить немного воды.', 'I want to drink some water.', 'After θέλω, use να and the verb: να πιω for a single action.', 'выпить', 'to drink'],
      [16, 'Врач выписал мне рецепт. Я пойду в аптеку.', 'The doctor wrote me a prescription. I will go to the pharmacy.', 'Συνταγή means prescription here. Απόδειξη is a receipt and κράτηση is a booking.', 'рецепт', 'prescription'],
      [19, 'Я хочу обменять эту блузку. У меня с собой чек.', 'I want to exchange this blouse. I have the receipt with me.', 'To exchange your purchase, show the απόδειξη (receipt).', 'чек', 'receipt']
    ],
    b1: [
      [20, 'В детстве я каждый день играл в парке.', 'As a child, I played in the park every day.', 'Use the imperfect έπαιζα for a repeated action in the past.', 'играл регулярно', 'used to play'],
      [22, 'Не шумите: дети спят.', 'Keep the noise down. The children are sleeping.', 'With τα παιδιά (the children), use κοιμούνται.', 'они спят', 'they are sleeping'],
      [24, 'Я отправил резюме. Меня пригласили на собеседование.', 'I sent my CV and was invited to an interview.', 'Συνέντευξη means interview. Βιογραφικό is what you send when applying for a job.', 'резюме', 'CV', 'Έστειλα το ___ μου. Με κάλεσαν για συνέντευξη.'],
      [26, 'Я отправил письменную жалобу в компанию. Попросил решить проблему.', 'I sent the company a written complaint and asked them to fix the problem.', 'Γραπτό παράπονο is a written complaint.', 'жалоба', 'complaint', 'Έστειλα γραπτό ___ στην εταιρεία. Ζήτησα λύση.'],
      [27, 'Заявление неполное. Не хватает документа.', 'Your application is incomplete. A supporting document is missing.', 'A δικαιολογητικό is a document supporting an application.', 'подтверждающий документ', 'supporting document', 'Η αίτησή σας δεν είναι πλήρης. Λείπει ένα ___.'],
      [29, 'Перед уходом закройте окна.', 'Before you leave, close the windows.', 'Κλείστε is the plural imperative of κλείνω (close).', 'закройте', 'close (plural)']
    ]
  };
  const sections = [
    ['home.html#/home','Главная'], ['home.html#/verbs','Глаголы'], ['home.html#/lessons','Уроки'],
    ['exam.html?module=grammar','Грамматика'], ['exam.html','Экзамен'], ['home.html#/dictionary','Мой словарь']
  ];
  let modal, questions, index, correct, draft, opener, current, picked, direct;
  let mistakes = [], results = [], menuOpen = false;
  let visited = [];

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch { return {}; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }
  function today() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Nicosia' }).format(new Date());
  }
  function daysUntil(date, start = today()) {
    return /^\d{4}-\d{2}-\d{2}$/.test(date || '') ? Math.round((Date.parse(date) - Date.parse(start)) / dayMs) : null;
  }
  function dateLabel() {
    const date = read(homeKey).examDate;
    const days = daysUntil(date);
    if (!Number.isFinite(days)) return '';
    const display = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(date));
    if (days < 0) return `Дата экзамена прошла · ${display}`;
    return days === 0 ? 'Экзамен сегодня' : `Экзамен ${display} · осталось ${days} дн.`;
  }
  function level() {
    const params = new URLSearchParams(location.search);
    const saved = read(startKey);
    const mainLevel = document.getElementById('examHeaderLevel')?.value;
    return (params.get('examLevel') || params.get('level') || saved.level || mainLevel) === 'b1' ? 'b1' : 'a2';
  }
  function preparation(lvl = level()) { return `exam.html?module=past&examLevel=${lvl}`; }
  function lesson(lvl, skill = 'reading', year = 2015) { return preparation(lvl) + `&prep=vocabulary&skill=${skill}&shortLesson=1&year=${year}`; }
  function entry(lvl = level()) { return `exam.html?examLevel=${lvl}&onboarding=1`; }
  function showDate() {
    const host = document.querySelector('main');
    let node = document.querySelector('[data-exam-date-summary]');
    const summary = dateLabel();
    const hubDate = document.querySelector('[data-exam-hub-date]');
    if (hubDate) {
      node?.remove();
      const remaining = daysUntil(read(homeKey).examDate);
      hubDate.textContent = remaining === null ? 'Указать дату экзамена' : remaining > 0 ? `До экзамена ${remaining} дн.` : remaining === 0 ? 'Экзамен сегодня' : 'Изменить дату экзамена';
      hubDate.parentElement.setAttribute('aria-label', (summary || 'Указать дату экзамена') + '. Открыть календарь');
      return;
    }
    if (!host || host.querySelector('.countdown')) return;
    if (!summary) { node?.remove(); return; }
    if (!node) {
      node = document.createElement('a');
      node.className = 'exam-date-summary';
      node.dataset.examDateSummary = '';
      node.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin:0 0 16px;padding:14px 18px;box-sizing:border-box;border:1px solid #d0ddeb;border-radius:16px;background:var(--card,#fafaf9);color:var(--accent,#125fa9);text-decoration:none;font-size:1rem';
      host.prepend(node);
    }
    node.href = "#exam-calendar";
    node.dataset.examCalendar = "";
    const remaining = daysUntil(read(homeKey).examDate);
    const title = document.createElement('span');
    const count = document.createElement('strong');
    title.textContent = remaining < 0 ? 'Дата экзамена прошла' : remaining === 0 ? 'Экзамен сегодня' : 'До экзамена';
    count.textContent = remaining > 0 ? `${remaining} дн.` : '';
    count.style.cssText = 'font-size:clamp(1.35rem,5vw,1.8rem);white-space:nowrap;';
    node.replaceChildren(title,count);
    node.setAttribute('aria-label', summary + '. Изменить дату экзамена');
  }
  function openCalendar(opener) {
    const calendar = document.createElement('dialog');
    calendar.className = 'exam-calendar-dialog';
    calendar.innerHTML = `<form><h2>Дата экзамена</h2><label>Выбери дату<input type="date" name="date" value="${escape(read(homeKey).examDate || '')}"></label><div class="exam-calendar-actions"><button type="button" class="tool-btn" data-calendar-close>Отмена</button><button type="submit" class="fill-submit">Сохранить</button></div></form>`;
    document.body.append(calendar);
    calendar.addEventListener('close',()=>{calendar.remove();opener?.focus();});
    calendar.querySelector('[data-calendar-close]').addEventListener('click',()=>calendar.close());
    calendar.querySelector('form').addEventListener('submit',event=>{
      event.preventDefault();
      const date=calendar.querySelector('input').value;
      if(save(homeKey,{...read(homeKey),examDate:date})){showDate();calendar.close();}
    });
    calendar.showModal();
  }
  function suggestion(lvl) {
    const plan = read(startKey);
    const remaining = daysUntil(read(homeKey).examDate);
    if (!Number.isFinite(remaining) || remaining < 0 || remaining > 28
      || plan.level !== lvl || !plan.mockAfter || today() < plan.mockAfter) return '';
    return `<p class="exam-note"><a href="exam.html?module=mock&examLevel=${lvl}">Попробовать пробный экзамен</a></p>`;
  }
  function escape(value) {
    const node = document.createElement('span');
    node.textContent = value;
    return node.innerHTML.replaceAll('"', '&quot;');
  }
  function supportLanguage() {
    try { return localStorage.getItem('greekTrainerLang') === 'en' ? 'en' : 'ru'; }
    catch { return 'ru'; }
  }
  function say(ru, en) { return supportLanguage() === 'en' ? en : ru; }
  function setSupportLanguage(value) {
    if (typeof setLang === 'function') setLang(value);
    else try { localStorage.setItem('greekTrainerLang', value); } catch {}
  }
  function action(value, label, style = 'exam-flow-secondary', extra = '') {
    return `<button type="button" class="${style}" data-exam-start="${value}" ${extra}>${label}</button>`;
  }
  function card(value, title, detail = '', badge = '', selected = false, multi = false) {
    return action(value, `${badge ? `<span class="exam-flow-badge" aria-hidden="true">${badge}</span>` : ''}
      <span class="exam-flow-choice-label"><strong>${title}</strong>${detail ? `<small>${detail}</small>` : ''}</span>
      <span class="exam-flow-mark" aria-hidden="true"></span>`, 'exam-flow-choice', multi ? `role="checkbox" aria-checked="${selected}"` : `aria-pressed="${selected}"`);
  }
  function primary(value, label = 'Дальше', disabled = false) {
    return action(value, label, 'exam-flow-primary', disabled ? 'disabled' : '');
  }
  function link(url, label, style = 'exam-flow-primary') {
    return `<a class="${style}" href="${url}">${label}</a>`;
  }
  function screen(title, content, footer, progress, { max = 7, label = 'Вход в экзамен', focus = '', marks } = {}) {
    const back = current === 'review' ? 'result' : visited.length && !['quiz', 'result'].includes(current) ? 'back' : 'close';
    const scroll = focus ? modal.querySelector('.exam-flow-body')?.scrollTop : 0;
    modal.innerHTML = `<div class="exam-flow">
      <header class="exam-flow-top">
        ${action(back, back === 'close' ? '×' : '‹', 'exam-flow-back', `aria-label="${back === 'close' ? 'Закрыть' : 'Назад'}"`)}
        ${marks || `<progress value="${progress}" max="${max}" aria-label="${label}"></progress>`}
        ${action('menu', 'Меню', 'exam-flow-back exam-flow-menu', 'aria-label="Разделы и настройки"')}
      </header>
      <div class="exam-flow-body">
        <p class="exam-flow-kicker">${label} ${current === 'welcome' || marks ? '' : `<span>${progress}/${max}</span>`}</p>
        <h2 id="examStartTitle" tabindex="-1">${title}</h2>
        ${content}
      </div>
      <footer class="exam-flow-footer">${footer}</footer>
    </div>`;
    if (scroll) modal.querySelector('.exam-flow-body').scrollTop = scroll;
    (modal.querySelector(focus || '#examStartTitle') || modal.querySelector('#examStartTitle')).focus({ preventScroll: true });
  }
  function cards(entries, label = '') {
    return `<div class="exam-flow-choices" ${label ? `role="group" aria-label="${label}"` : ''}>${entries.join('')}</div>`;
  }
  function daysText() {
    const days = daysUntil(draft.date);
    if (!Number.isFinite(days)) return '';
    if (days < 0) return 'Эта дата уже прошла';
    return days === 0 ? 'Экзамен сегодня' : `До экзамена · ${days} дн.`;
  }
  function languages() {
    return cards([
      card('language-ru', 'Русский', '', '', supportLanguage() === 'ru'),
      card('language-en', 'English', '', '', supportLanguage() === 'en')
    ], 'Язык подсказок');
  }
  function form(focus = '') {
    const isExam = draft.goal === 'exam';
    const options = { label: isExam ? 'Вход в экзамен' : 'Первые занятия', max: isExam ? 7 : 5, focus };
    if (current === 'welcome') {
      screen('Привет, я Гермес!', `<div class="exam-welcome"><img src="assets/preview/gods/hermes.png" alt="" width="134" height="134">
        <p>На каком языке показать переводы и подсказки?</p>${languages()}</div>`, primary('next'), 0, options);
    } else if (current === 'goal') {
      screen('Зачем тебе греческий?', cards(Object.entries(goals).map(([id, [title, badge]]) =>
        card('goal-' + id, title, '', badge, draft.goal === id))),
        primary('next'), 1, { ...options, label: 'Первые занятия', max: 5 });
    } else if (current === 'level') {
      screen('Какой экзамен ты сдаёшь?', cards(['a2', 'b1'].map(id =>
        card('level-' + id, id.toUpperCase(), '', '', draft.level === id))) +
        action('other-goal', 'У меня другая цель') +
        '<img class="exam-flow-campus" src="assets/preview/cyprus-campus-levels.jpg" alt="">',
        primary('next') + action('more', 'Другой уровень экзамена'), 1,
        { ...options, label: 'Вход в экзамен', max: 7 });
    } else if (current === 'study') {
      const levels = { a1: 'A1', a2: 'A2', b1: 'B1', unknown: 'Не знаю' };
      screen('Какой у тебя уровень греческого?', cards(Object.entries(levels).map(([id, label]) =>
        card('study-' + id, label, '', '', draft.studyLevel === id))),
        primary('next', 'Дальше', !draft.studyLevel), isExam ? 3 : 2, options);
    } else if (current === 'more') {
      screen('Другой уровень', cards(['b2', 'c1', 'c2'].map(id => card('advanced-' + id, id.toUpperCase()))), '', 1, options);
    } else if (current === 'unavailable') {
      screen(`Задания ${draft.advanced.toUpperCase()} появятся позже`, '<p class="exam-flow-copy">Пока можно потренироваться на заданиях A2 или B1.</p>',
        primary('level-a2', 'Выбрать A2') + action('level-b1', 'Выбрать B1'), 1, options);
    } else if (current === 'focus') {
      const everyday = { listening: 'Теряюсь, когда местные говорят быстро', speaking: 'Понимаю вопрос, но не успеваю ответить' };
      screen('Что сложнее всего?', cards(Object.entries(priorities).map(([id, [title, detail]]) =>
        card('focus-' + id, title, draft.goal === 'exam' ? detail : everyday[id] || { writing: 'Трудно написать сообщение', reading: 'Теряюсь в длинном тексте' }[id] || detail, '', draft.focus.includes(id), true)), 'Навыки'),
        primary('next', draft.focus.length ? 'Дальше' : 'Пока не знаю'), isExam ? 4 : 3, options);
    } else if (current === 'date') {
      screen('Когда экзамен?', `<label class="exam-flow-date">Дата экзамена
        <input type="date" name="date" min="${today()}" value="${escape(draft.date)}"></label>
        <p class="exam-flow-days" data-exam-start-days aria-live="polite">${daysText()}</p>`,
        primary('next', 'Дальше', !draft.date || daysUntil(draft.date) < 0) + action('no-date', 'Укажу позже'), 2, options);
    } else if (current === 'schedule') {
      screen('Сколько времени есть?', `<div class="exam-flow-settings">
        <fieldset><legend>Минут за занятие</legend><div class="exam-flow-pills">${[5, 10, 15, 20].map(n =>
          card('minutes-' + n, n, '', '', draft.minutes === n)).join('')}</div></fieldset>
        <fieldset><legend>Дней в неделю</legend><div class="exam-flow-pills">${[2, 3, 5, 7].map(n =>
          card('days-' + n, n, '', '', draft.days === n)).join('')}</div></fieldset></div>`,
        primary('next'), isExam ? 5 : 4, options);
    } else if (current === 'path') {
      screen('Как ты готовишься?', '<p class="exam-flow-multi-note">Можно выбрать несколько</p>' +
        cards(Object.entries(paths).map(([id, title]) =>
          card('path-' + id, title, '', '', draft.paths.includes(id), true)), 'Способы подготовки'),
        primary('next', 'Дальше', !draft.paths.length), 6, options);
    } else if (current === 'ready') {
      if (!isExam) {
        const description = ['a1', 'unknown'].includes(draft.studyLevel) ? 'Начнём с доступных материалов A2.' : 'Начни в своём темпе.';
        screen('Первое занятие', `<p class="exam-flow-copy">${description}</p>`,
          primary('start-lesson', destination().includes('situations') ? 'Открыть ситуации' : 'Открыть занятие'), options.max, options);
        return;
      }

      const checkFirst = direct || !draft.focus.length;
      const several = !direct && draft.focus.length > 1;
      const check = checkFirst ? primary('check', 'Начать проверку') : action('check', 'Быстрая проверка · 6 вопросов');
      const start = checkFirst ? action('start-lesson', 'Сразу к уроку')
        : primary('start-lesson', several ? 'Начать занятие' : startLabels[draft.focus[0]], several && !draft.startSkill);
      if (checkFirst) {
        screen('Быстрая проверка', `<div class="exam-flow-spotlight"><span aria-hidden="true">6</span><strong>вопросов</strong></div>
          <p class="exam-flow-copy">Слова и грамматика · ${draft.level.toUpperCase()}</p>`,
          check + start, direct ? 1 : options.max, direct ? { ...options, max: 1 } : options);
      } else {
        screen(several ? 'С чего начнём сегодня?' : priorities[draft.focus[0]][0],
          several ? lessonChoices() : `<p class="exam-flow-copy">${draft.level.toUpperCase()} · Короткий урок по заданию экзамена</p>`,
          start + check, options.max, options);
      }
    }
  }
  function lessonChoices() {
    return cards(draft.focus.map(id => card('today-' + id, priorities[id][0], '', '', draft.startSkill === id)), 'Занятие на сегодня');
  }
  function move(next) {
    visited.push(current);
    current = next;
    form();
  }
  function next() {
    if (current === 'level') draft.goal = 'exam';
    const steps = {
      welcome: 'level', goal: draft.goal === 'exam' ? 'level' : 'study',
      level: 'date', date: 'study', study: 'focus', focus: 'schedule',
      schedule: draft.goal === 'exam' ? 'path' : 'ready', path: 'ready'
    };
    move(steps[current]);
  }
  function remember() {
    const old = read(startKey);
    const supportedLevel = draft.goal === 'exam' ? draft.level : draft.studyLevel === 'b1' ? 'b1' : 'a2';
    const home = { ...read(homeKey), level: supportedLevel.toUpperCase() };
    try { localStorage.setItem('greekStudyLevel', supportedLevel); } catch {}
    if (draft.goal !== 'exam') {
      const { goal, studyLevel: level, focus, minutes, days } = draft;
      save(homeKey, home);
      save(startKey, { ...old, dismissed: true, study: { goal, level, focus, minutes, days } });
      return;
    }
    const days = daysUntil(draft.date);
    const offset = Number.isFinite(days) && days > 0 ? Math.min(3, days - 1) : 3;
    const mockAfter = old.level === draft.level && old.date === draft.date && old.mockAfter
      ? old.mockAfter : new Date(Date.parse(today()) + offset * dayMs).toISOString().slice(0, 10);
    save(homeKey, { ...home, examDate: draft.date });
    save(startKey, { ...old, ...draft, mockAfter });
    showDate();
  }
  function quiz(focus = '') {
    const q = questions[index];
    const answered = picked !== null;
    const marks = `<div class="exam-quiz-marks" role="list" aria-label="Ответы">${questions.map((_, i) => {
      const result = results[i];
      const status = result === true ? say('Верно', 'Correct') : result === false ? say('Ошибка', 'Incorrect') : say('Без ответа', 'Unanswered');
      return `<span role="listitem" aria-label="${i + 1}. ${status}" ${i === index ? 'aria-current="step"' : ''}
        data-result="${result ?? ''}">${result === true ? '✓' : result === false ? '×' : i + 1}</span>`;
    }).join('')}</div>`;
    const options = q.options.map((label, i) => action('answer-' + i, escape(label), 'exam-flow-choice exam-quiz-option',
      `lang="el" ${answered ? 'aria-disabled="true"' : ''} data-answer-state="${answered && i === q.answer ? 'correct' : answered && i === picked ? 'wrong' : ''}"`));
    const feedback = answered ? `<p class="exam-quiz-feedback" role="status" data-correct="${picked === q.answer}">
      ${picked === q.answer ? say('✓ Верно!', '✓ Correct!') : say('× Верный ответ:', '× Correct answer:') + ' <strong lang="el">' + escape(q.options[q.answer]) + '</strong>'}</p>` : '';
    screen(say(`Вопрос ${index + 1} из ${questions.length}`, `Question ${index + 1} of ${questions.length}`),
      `<p class="exam-flow-prompt" lang="el">${escape(q.prompt)}</p>
      <mark class="exam-quiz-translation" lang="${supportLanguage()}">${escape(say(q.ru, q.en))}</mark>` + cards(options) + feedback,
      primary('submit-answer', say('Дальше', 'Next'), !answered) + action('start-lesson', say('Перейти к уроку', 'Go to lesson')),
      index + 1, { max: questions.length, label: `Проверка · ${draft.level.toUpperCase()}`, focus, marks });
  }
  function examDestination(plan, skill = plan.startSkill || plan.focus?.[0] || (plan.path === 'group' ? 'speaking' : 'reading')) {
    if (skill === 'speaking') return lesson(plan.level, 'writing') + '&focus=speaking';
    if (skill === 'listening') return `assessment.html?level=${plan.level}&skill=listening`;
    return lesson(plan.level, skill === 'writing' ? 'writing' : 'reading');
  }
  function destination() {
    if (draft.goal === 'self') return 'home.html#/lessons';
    if (draft.goal === 'conversation') {
      if (draft.studyLevel !== 'b1') return 'home.html#/situations';
      return 'assessment.html?level=b1&skill=speaking';
    }
    return examDestination(draft);
  }
  function planCard(lvl) {
    const plan = read(startKey);
    if (plan.level !== lvl || !plan.path) return '';
    const minutes = [5, 10, 15, 20].includes(plan.minutes) ? plan.minutes : 10;
    const days = [2, 3, 5, 7].includes(plan.days) ? plan.days : 5;
    const skills = Array.isArray(plan.focus) ? plan.focus.filter(id => Object.hasOwn(priorities, id)) : [];
    const todaySkill = skills.includes(plan.startSkill) ? plan.startSkill : skills[0];
    const skill = priorities[todaySkill]?.[0];
    const otherSkills = skills.filter(id => id !== todaySkill).map(id => `<a href="${examDestination(plan, id)}">${priorities[id][0]}</a>`).join('');
    return `<section class="exam-panel exam-today">
      <p class="exam-flow-kicker">Занятие на сегодня</p>
      <h2>${skill || (plan.path === 'group' ? 'Подготовка ответа вслух' : 'Короткий урок')}</h2>
      <p>${minutes} мин · ${days} дн. в неделю</p>
      <a class="fill-submit" href="${examDestination(plan)}">Открыть занятие</a>
      <a class="exam-today-edit" href="${entry(lvl)}">Изменить цель</a>
      ${otherSkills ? `<details class="exam-today-skills"><summary>Другие выбранные навыки</summary>${otherSkills}</details>` : ''}
    </section>`;
  }
  function finish(focus = '') {
    current = 'result';
    screen(say('Проверка завершена', 'Quick check complete'), `<div class="exam-flow-spotlight"><span>${correct}/${questions.length}</span><strong>${say('верных ответов', 'correct answers')}</strong></div>
      <p class="exam-flow-copy">Слова и грамматика · ${draft.level.toUpperCase()}</p>
      ${draft.focus.length > 1 ? `<p class="exam-flow-copy">${say('С чего начнём сегодня?', 'What shall we start with?')}</p>${lessonChoices()}` : ''}
      <a class="exam-flow-inline-link" href="${preparation(draft.level)}">Все уроки экзамена</a>`,
      primary('start-lesson', say('Начать занятие', 'Start lesson'), draft.focus.length > 1 && !draft.startSkill)
        + (mistakes.length ? action('review', say('Разобрать ошибки', 'Review mistakes')) : ''),
      questions.length, { max: questions.length, label: 'Результат', focus });
  }
  function review(focus = '') {
    current = 'review';
    const cards = mistakes.map(({ q, picked: wrong }) => `<article class="exam-flow-review">
      <h3 lang="el">${escape(q.prompt)}</h3>
      <mark class="exam-quiz-translation" lang="${supportLanguage()}">${escape(say(q.ru, q.en))}</mark>
      <p class="exam-quiz-wrong">${say('Твой ответ', 'Your answer')} <b lang="el">${escape(q.options[wrong])}</b></p>
      <p class="exam-quiz-right">${say('Верный ответ', 'Correct answer')} <b lang="el">${escape(q.options[q.answer])}</b> · ${escape(say(q.wordRu, q.wordEn))}</p>
      <details><summary>${say('Справка', 'Explanation')}</summary><p lang="${supportLanguage()}">${escape(say(q.explanation, q.grammarEn))}</p></details>
      ${action('word-' + q.id, savedWord(q) ? say('✓ В словаре', '✓ In your dictionary') : say('Добавить в словарь', 'Save to dictionary'), 'exam-flow-secondary')}
      </article>`).join('');
    screen(say('Разбор ошибок', 'Review mistakes'), cards, primary(draft.focus.length > 1 && !draft.startSkill ? 'result' : 'start-lesson', say('К занятию', 'Continue to lesson')), questions.length, {
      max: questions.length, label: say('Проверка', 'Quick check'), focus
    });
  }
  function savedWord(q) {
    return read(homeKey).words?.some(word => word.greek === q.options[q.answer]);
  }
  function saveWord(id) {
    const q = questions.find(question => question.id === id);
    if (!q || savedWord(q)) return;
    const home = read(homeKey);
    save(homeKey, { ...home, words: [...(home.words || []),
      { greek: q.options[q.answer], russian: q.wordRu, english: q.wordEn, level: draft.level.toUpperCase() }] });
  }
  function menu(settings = false) {
    menuOpen = true;
    const back = action(settings ? 'menu' : 'resume', '‹', 'exam-flow-back', 'aria-label="Назад"');
    modal.innerHTML = `<div class="exam-flow"><header class="exam-flow-top">${back}</header><div class="exam-flow-body">
      <h2 id="examStartTitle" tabindex="-1">${settings ? 'Настройки' : 'Разделы'}</h2>
      ${settings ? `<p>Язык переводов и подсказок</p>${languages()}
      ${action('theme', document.documentElement.dataset.theme === 'dark' ? 'Светлая тема' : 'Тёмная тема', 'exam-flow-secondary')}` : `<div class="exam-flow-choices">
      ${sections.map(([url, name]) => link(url, name, 'exam-flow-choice')).join('')}
      ${action('settings', 'Настройки', 'exam-flow-choice')}</div>`}</div>
      <footer class="exam-flow-footer">${primary('resume', 'Вернуться')}</footer></div>`;
    modal.querySelector('h2').focus({ preventScroll: true });
  }
  function resume() {
    menuOpen = false;
    if (current === 'quiz') quiz();
    else if (current === 'review') review();
    else if (current === 'result') finish();
    else form();
  }
  function start(quick) {
    const params = new URLSearchParams(location.search);
    const saved = read(startKey);
    const incoming = params.get('path');
    const previous = Array.isArray(saved.paths) ? saved.paths : [saved.path];
    const selected = Object.hasOwn(paths, incoming) ? [incoming] : previous.filter(id => Object.hasOwn(paths, id));
    const lvl = level();
    const path = selected[0] || (quick && saved.level === lvl && saved.path) || 'independent';
    const requested = campaignSkills(params);
    const previousFocus = saved.level === lvl && Array.isArray(saved.focus) ? saved.focus.filter(id => Object.hasOwn(priorities, id)) : [];
    const focus = requested.length ? requested : previousFocus;
    const startSkill = focus.includes(saved.startSkill) && !requested.length ? saved.startSkill : '';
    const previousStudyLevel = saved.studyLevel || saved.study?.level;
    const studyLevel = ['a1', 'a2', 'b1', 'unknown'].includes(previousStudyLevel) ? previousStudyLevel : '';
    draft = { goal: 'exam', level: lvl, studyLevel, path, paths: selected, date: read(homeKey).examDate || '', focus, startSkill, minutes: saved.minutes || 10, days: saved.days || 5 };
    direct = quick;
    visited = [];
    current = quick ? 'ready' : 'welcome';
    menuOpen = false;
    opener = document.activeElement;
    if (!modal.open) modal.showModal();
    form();
  }
  function campaignSkills(params) {
    if (params.get('module') || params.get('onboarding') !== '1') return [];
    return [...new Set(params.getAll('focus').filter(id => Object.hasOwn(priorities, id)))];
  }
  function toggle(items, id) { return items.includes(id) ? items.filter(value => value !== id) : [...items, id]; }
  function handle(value) {
    const [kind, id] = value.split('-');
    const keepFocus = `[data-exam-start="${value}"]`;
    if (value === 'close') modal.close();
    else if (value === 'menu') menu();
    else if (value === 'settings') menu(true);
    else if (value === 'resume') resume();
    else if (value === 'theme') { window.toggleTheme?.(); menu(true); }
    else if (kind === 'language') {
      setSupportLanguage(id);
      if (menuOpen) menu(true); else form(keepFocus);
    } else if (kind === 'word') {
      saveWord(Number(id));
      review(keepFocus);
    }
    else if (value === 'result') finish();
    else if (value === 'review') review();
    else if (value === 'back') { current = visited.pop(); form(); }
    else if (value === 'next') next();
    else if (value === 'more') move('more');
    else if (value === 'other-goal') move('goal');
    else if (kind === 'advanced') { draft.advanced = id; move('unavailable'); }
    else if (value === 'no-date') { draft.date = ''; next(); }
    else if (value === 'start-lesson') {
      if (!direct && draft.focus.length > 1 && !draft.startSkill && current === 'quiz') { current = 'ready'; form(); return; }
      if (!direct) remember();
      location.assign(destination());
    } else if (value === 'check') {
      if (!direct) remember();
      const bank = window.DIAGNOSTIC_QUESTIONS || [];
      questions = warmup[draft.level].flatMap(([id, ru, en, grammarEn, wordRu, wordEn, prompt]) => {
        const q = bank.find(entry => entry.id === id);
        return q ? [{ ...q, prompt: prompt || q.prompt, ru, en, grammarEn, wordRu, wordEn }] : [];
      });
      if (!questions.length) { location.assign(destination()); return; }
      current = 'quiz';
      index = 0;
      correct = 0;
      mistakes = [];
      results = [];
      picked = null;
      quiz();
    } else if (kind === 'answer') {
      if (picked !== null) return;
      picked = Number(id);
      results[index] = picked === questions[index].answer;
      quiz(keepFocus);
    } else if (value === 'submit-answer') {
      if (picked === null) return;
      if (results[index]) correct += 1;
      else mistakes.push({ q: questions[index], picked });
      index += 1;
      picked = null;
      if (index < questions.length) quiz(); else finish();
    } else if (kind === 'focus') {
      draft.focus = toggle(draft.focus, id);
      if (!draft.focus.includes(draft.startSkill)) draft.startSkill = '';
      form(keepFocus);
    } else if (kind === 'today') {
      draft.startSkill = id;
      if (current === 'result') finish(keepFocus); else form(keepFocus);
    } else if (kind === 'path') {
      draft.paths = toggle(draft.paths, id);
      draft.path = draft.paths[0] || 'independent';
      form(keepFocus);
    } else if (kind === 'study') {
      draft.studyLevel = id;
      form(keepFocus);
    } else {
      draft[kind] = kind === 'minutes' || kind === 'days' ? Number(id) : id;
      if (current === 'unavailable') {
        visited.splice(-2);
        current = 'level';
        form();
      } else form(keepFocus);
    }
  }
  function init() {
    showDate();
    document.addEventListener('click',event=>{
      const button=event.target.closest('[data-exam-calendar]');
      if(button){event.preventDefault();openCalendar(button);}
    });
    window.addEventListener('pageshow', showDate);
    window.addEventListener('storage', event=>{ if (event.key === homeKey) showDate(); });
    modal = document.getElementById('examStartDialog');
    if (!modal) return;
    modal.addEventListener('close', ()=>{
      const state=read(startKey);
      if (!state.path) save(startKey, { dismissed: true });
      opener?.focus();
    });
    modal.addEventListener('input', event => {
      if (event.target.name !== 'date') return;
      draft.date = event.target.value;
      modal.querySelector('[data-exam-start-days]').textContent = daysText();
      modal.querySelector('[data-exam-start=next]').disabled = !draft.date || daysUntil(draft.date) < 0;
    });
    modal.addEventListener('click', event => {
      const value = event.target.closest('[data-exam-start]')?.dataset.examStart;
      if (value) handle(value);
    });
    const params = new URLSearchParams(location.search);
    const saved = read(startKey);
    if (params.get('quickCheck') === '1') start(true);
    else if (params.get('onboarding') === '1' || Object.hasOwn(paths, params.get('path')) || legacyPaths.has(params.get('path'))
      || (!saved.path && !saved.dismissed && !params.get('module'))) start(false);
  }
  document.addEventListener('DOMContentLoaded', init);
  return { showDate, dateLabel, preparation, lesson, entry, suggestion, planCard };
})();
