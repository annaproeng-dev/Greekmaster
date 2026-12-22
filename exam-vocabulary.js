/* Vocabulary from the original ΚΕΓ tests. The form and PDF page identify each occurrence. */
window.ExamVocabulary = (() => {
  const { esc } = window.ExamTasks;
  const tasks = {
    'a2-2015': {
      section: 'reading', number: 1, title: 'Объявление о работе',
      words: [
        { id: 'job-ad', greek: 'αγγελία για μια θέση εργασίας', form: 'αγγελία για μια θέση εργασίας', ru: 'объявление о вакансии', page: 191 },
        { id: 'assistant', greek: 'βοηθός', form: 'βοηθός', ru: 'помощник', page: 191 },
        { id: 'client', greek: 'πελάτης', form: 'πελάτες', ru: 'клиент', page: 191 },
        { id: 'invitation', greek: 'προσκλητήριο', form: 'προσκλητήρια', ru: 'приглашение (на свадьбу)', page: 191 },
        { id: 'bride', greek: 'νύφη', form: 'νύφη', ru: 'невеста', page: 191 },
        { id: 'groom', greek: 'γαμπρός', form: 'γαμπρό', ru: 'жених', page: 191 },
        { id: 'give-instructions', greek: 'δίνω οδηγίες', form: 'Θα δώσεις οδηγίες', ru: 'давать указания', page: 191 },
        { id: 'fill-in', greek: 'συμπληρώνω', form: 'να τη συμπληρώσεις', ru: 'заполнять (заявление)', page: 191 },
        { id: 'work-schedule', greek: 'ωράριο', form: 'ωράριο', ru: 'график работы', page: 192 },
        { id: 'submit-application', greek: 'κάνω μια αίτηση', form: 'να κάνεις μια αίτηση', ru: 'подать заявление', page: 192 }
      ]
    },
    'b1-2015': {
      section: 'reading', number: 1, title: 'Безопасная поездка',
      words: [
        { id: 'safely', greek: 'με ασφάλεια', form: 'με ασφάλεια', ru: 'безопасно', page: 11 },
        { id: 'follow-advice', greek: 'ακολουθώ τις συμβουλές', form: 'ακολουθήστε τις παρακάτω συμβουλές', ru: 'следовать советам', page: 11 },
        { id: 'credit-card', greek: 'πιστωτική κάρτα', form: 'πιστωτική κάρτα', ru: 'кредитная карта', page: 11 },
        { id: 'hide', greek: 'κρύβω', form: 'Κρύψτε', ru: 'прятать', page: 11 },
        { id: 'resident', greek: 'κάτοικος', form: 'κάτοικοι', ru: 'житель', page: 11 },
        { id: 'painkiller', greek: 'παυσίπονο', form: 'παυσίπονα', ru: 'обезболивающее', page: 11 },
        { id: 'photocopy', greek: 'φωτοτυπία', form: 'φωτοτυπία', ru: 'ксерокопия', page: 11 },
        { id: 'travel-documents', greek: 'ταξιδιωτικά έγγραφα', form: 'ταξιδιωτικά έγγραφα', ru: 'документы для поездки', page: 11 },
        { id: 'police-station', greek: 'αστυνομικό τμήμα', form: 'αστυνομικό τμήμα', ru: 'полицейский участок', page: 11 },
        { id: 'notify-bank', greek: 'ενημερώνω την τράπεζα', form: 'ενημερώστε αμέσως την τράπεζα', ru: 'сообщить в банк', page: 12 }
      ]
    }
  };

  const writing = {
    'a2-2015': { section: 'writing', number: 1, title: 'Письмо о несчастном случае', words: [
      { id: 'accident', greek: 'ατύχημα', form: 'ατύχημα', ru: 'несчастный случай', page: 205 },
      { id: 'a-few-days-ago', greek: 'πριν λίγες μέρες', form: 'Πριν λίγες μέρες', ru: 'несколько дней назад', page: 205 },
      { id: 'what-happened', greek: 'πώς έγινε το ατύχημα', form: 'πώς έγινε το ατύχημα', ru: 'как произошёл несчастный случай', page: 205 },
      { id: 'what-next', greek: 'τι κάνατε μετά', form: 'τι κάνατε μετά', ru: 'что вы сделали после этого', page: 205 },
      { id: 'how-now', greek: 'πώς είστε τώρα', form: 'πώς είστε τώρα', ru: 'как вы себя чувствуете сейчас', page: 205 }
    ] },
    'b1-2015': { section: 'writing', number: 1, title: 'Письмо о потерянном кошельке', words: [
      { id: 'wallet', greek: 'πορτοφόλι', form: 'πορτοφόλι', ru: 'кошелёк', page: 23 },
      { id: 'only-yesterday', greek: 'μόλις χθες', form: 'μόλις χθες', ru: 'только вчера', page: 23 },
      { id: 'found-again', greek: 'ξαναβρίσκω', form: 'το ξαναβρήκατε', ru: 'снова находить', page: 23 },
      { id: 'realize-missing', greek: 'καταλαβαίνω ότι λείπει', form: 'καταλάβατε ότι λείπει', ru: 'понимать, что чего-то нет', page: 23 },
      { id: 'feelings', greek: 'συναίσθημα', form: 'συναισθήματά σας', ru: 'чувство, эмоция', page: 23 }
    ] }
  };
  tasks['a2-2016'] = { section: 'reading', number: 1, title: 'Прогноз погоды', words: [
    { id: 'forecast', greek: 'δελτίο καιρού', form: 'Δελτίο καιρού', ru: 'прогноз погоды', page: 213 },
    { id: 'temperature-drops', greek: 'πέφτει η θερμοκρασία', form: 'η θερμοκρασία θα πέσει πολύ', ru: 'температура снижается', page: 213 },
    { id: 'cloudiness', greek: 'συννεφιά', form: 'συννεφιά', ru: 'облачность', page: 213 },
    { id: 'lightning', greek: 'αστραπή', form: 'αστραπές', ru: 'молния', page: 213 },
    { id: 'port', greek: 'λιμάνι', form: 'λιμάνι', ru: 'порт', page: 214 }
  ] };
  tasks['b1-2016'] = { section: 'reading', number: 1, title: 'Школьный огород', words: [
    { id: 'gardening', greek: 'κηπουρική', form: 'Κηπουρική', ru: 'садоводство', page: 31 },
    { id: 'school-garden', greek: 'σχολικός λαχανόκηπος', form: 'σχολικούς λαχανόκηπους', ru: 'школьный огород', page: 31 },
    { id: 'seed', greek: 'σπόρος', form: 'σπόρους', ru: 'семя', page: 31 },
    { id: 'care-for', greek: 'φροντίζω', form: 'να τα φροντίζουν', ru: 'ухаживать', page: 32 },
    { id: 'plant', greek: 'φυτεύω', form: 'τα έχουν φυτέψει', ru: 'сажать', page: 32 }
  ] };

  const statuses = { new: 'Не изучено', review: 'Повторить', known: 'Знаю' };
  const memory = new Map();
  const lessonMemory = new Map();
  let activeScope, activeLevel, activeEntries, activeWord, reviewIndex, revealed;
  let shortLesson, firstFlame;

  function href(level, section, year = 2015) {
    const params = new URLSearchParams({ module: 'past', examLevel: level, prep: 'vocabulary' });
    if (section) params.set('skill', section);
    if (year !== 2015) params.set('year', year);
    return 'exam.html?' + params;
  }

  function getTask(testId, section) {
    return (section === 'writing' ? writing : tasks)[testId];
  }

  function summary(testId, section) {
    return getTask(testId, section)?.words.map(word => `${word.greek} — ${word.ru}`).join(', ') || '';
  }

  function taskLink(test, section, page) {
    const task = getTask(test.id, section);
    if (!task || !task.words.some(word => word.page === page)) return '';
    return `<a class="tool-btn" href="${href(test.level, section, test.year)}">Лексика этого задания →</a>`;
  }

  function source(section, page) {
    const scan = section.pages.find(entry => entry.pdfPage === page);
    return scan ? `<a href="${esc(scan.image)}" target="_blank" rel="noopener">Скан КЕГ · PDF, с. ${page}</a>` : '';
  }

  function button(action, label, value = '') {
    return `<button type="button" class="tool-btn" data-vocabulary-action="${action}" data-word="${esc(value)}">${label}</button>`;
  }

  function progressKey(level, word) {
    return `gm-exam-vocabulary-v1:${window.Subscriptions?.owner() || 'guest'}:${level}:${word.id}`;
  }

  function status(level, word) {
    const key = progressKey(level, word);
    if (memory.has(key)) return memory.get(key);
    try {
      const saved = localStorage.getItem(key);
      return Object.hasOwn(statuses, saved) ? saved : 'new';
    } catch { return 'new'; }
  }

  function saveStatus(level, word, value) {
    const key = progressKey(level, word);
    try {
      localStorage.setItem(key, value);
      memory.delete(key);
    } catch { memory.set(key, value); }
  }

  function collection(level, focus) {
    const entries = new Map();
    const sources = [];
    for (const test of window.EXAM_LIBRARY.tests) {
      if (test.level !== level || !ExamPractice.canRead(test)) continue;
      for (const skill of ['reading', 'writing']) {
        if (focus && (focus.testId !== test.id || focus.skill !== skill)) continue;
        const task = getTask(test.id, skill);
        if (!task) continue;
        const section = test.sections.find(entry => entry.id === skill);
        sources.push({ test, task, skill });
        for (const word of task.words) {
          if (!entries.has(word.id)) entries.set(word.id, { ...word, references: [] });
          entries.get(word.id).references.push({ section, page: word.page, form: word.form });
        }
      }
    }
    return { words: [...entries.values()], sources };
  }

  function sourceLinks(word, showForms = false) {
    return word.references.map(({ section, page, form }) => `<span class="exam-note">
      ${showForms ? `<span lang="el">${esc(form)}</span> · ` : ''}${source(section, page)}</span>`).join(' ');
  }

  function render(level, focus, asLesson = false) {
    const { words, sources } = collection(level, focus);
    if (!words.length) return '<p class="exam-note">Лексика для этого задания готовится.</p>';
    if (asLesson && sources.length === 1 && level!=='b1') return renderShortLesson(level, words, sources[0]);
    if(level==='b1'&&focus&&sources.length===1){
      const {test,task,skill}=sources[0],id=test.id+'-'+skill;
      const cardsURL='home.html?level=b1#/cards/exam/'+id;
      return `<section class="exam-panel b1-prep-content"><p class="exam-note">B1 · ${skill==='writing'?'Письмо':'Чтение'} · ${test.year}</p><h1>${esc(task.title)}</h1><p class="exam-note">${words.length} ключевых слов и выражений</p><div class="exam-stage-finish"><a class="fill-submit" href="${cardsURL}">Учить карточки</a><a class="tool-btn" href="${ExamPractice.href(level,skill,test.year)}">К заданию →</a></div><details class="b1-prep-word-list"><summary>Список слов и выражений</summary><ul>${words.map(w=>`<li><strong lang="el">${esc(w.greek)}</strong><span>${esc(w.ru)}</span></li>`).join('')}</ul></details></section>`;
    }
    const scope = focus ? focus.testId + ':' + focus.skill : level;
    if (activeScope !== scope) {
      activeScope = scope;
      activeWord = null;
      reviewIndex = null;
      revealed = false;
    }
    activeLevel = level;
    activeEntries = words;
    const counts = { new: 0, review: 0, known: 0 };
    for (const entry of words) counts[status(level, entry)] += 1;
    const progress = `<p class="exam-note" aria-live="polite">${Object.entries(statuses).map(([key, title])=>`${title}: ${counts[key]}`).join(' · ')}</p>`;
    const heading = focus ? sources.map(({ test, task, skill }) =>
      `<p class="exam-lead">КЕГ ${test.year} · ${skill === 'writing' ? 'Письмо' : 'Чтение'} · Задание № ${task.number}</p>
        <h2>${esc(task.title)}</h2><a class="tool-btn" href="${ExamPractice.href(level, skill, test.year)}">Открыть задание</a>`).join('') + progress
      : `<div class="exam-center-toolbar">${sources.map(({ test, task, skill }) =>
        `<a class="tool-btn" href="${href(level, skill, test.year)}">${test.year} · ${esc(task.title)}</a>`).join('')}</div>` + progress;
    const word = reviewIndex === null ? words.find(entry => entry.id === activeWord) : words[reviewIndex];

    if (reviewIndex === words.length) {
      return heading + `<section class="exam-panel"><h3 data-vocabulary-focus tabindex="-1">Повторение завершено</h3>
        <p>Пройдено карточек: ${words.length}.</p>
        ${button('list', 'К списку')}${button('start', 'Повторить ещё раз')}</section>`;
    }
    if (word) {
      const studying = reviewIndex !== null;
      const hasGreekVoice = window.speechSynthesis?.getVoices().some(voice => /^el(?:-|$)/i.test(voice.lang));
      const answer = `<p data-vocabulary-answer tabindex="-1">${esc(word.ru)}</p><p class="exam-note">В задании: ${sourceLinks(word, true)}</p>
        <label class="exam-note">Статус <select data-vocabulary-status="${esc(word.id)}">
        ${Object.entries(statuses).map(([key, label])=>`<option value="${key}" ${status(level, word)===key?'selected':''}>${label}</option>`).join('')}
        </select></label>`;
      return heading + `<section class="exam-panel exam-vocabulary-card">
        ${studying ? `<p class="exam-note">Карточка ${reviewIndex + 1} из ${words.length}</p>` : ''}
        <h3 lang="el" data-vocabulary-focus tabindex="-1">${esc(word.greek)}</h3>
        <div>${!studying || revealed ? answer : ''}</div>
        <div class="exam-center-toolbar">
          ${hasGreekVoice ? button('listen', 'Послушать', word.id) : ''}
          ${studying && !revealed ? button('reveal', 'Показать перевод') : ''}
          ${studying && revealed ? button('next', reviewIndex === words.length - 1 ? 'Завершить' : 'Дальше') : ''}
          ${button('list', 'К списку')}
        </div></section>`;
    }
    return heading + `<div class="exam-center-toolbar">
      <p class="exam-note">Слов и выражений: ${words.length}</p>
      <button type="button" class="fill-submit" data-vocabulary-action="start" data-vocabulary-focus>Начать повторение</button>
    </div>
    <ul class="exam-vocabulary-list">${words.map(entry => `
      <li><div><strong lang="el">${esc(entry.greek)}</strong><span>${esc(entry.ru)}</span>
        <span class="exam-note">${sourceLinks(entry)}</span></div>
        ${button('word', 'Открыть карточку', entry.id)}</li>`).join('')}</ul>`;
  }

  function readLesson(key) {
    if (lessonMemory.has(key)) return lessonMemory.get(key);
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch { return {}; }
  }
  function saveLesson(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); }
    catch { lessonMemory.set(key,data); }
  }
  function renderShortLesson(level, words, sourceTask) {
    const { task, test, skill } = sourceTask;
    const owner = window.Subscriptions?.owner() || 'guest';
    const key = `gm-exam-short-lesson:${owner}:${test.id}:${skill}`;
    const verb = ({ 'a2-2015:reading':'give-instructions', 'b1-2015:reading':'hide', 'a2-2016:reading':'temperature-drops', 'b1-2016:reading':'care-for',
      'b1-2015:writing':'found-again', 'a2-2015:writing':'what-next' })[`${test.id}:${skill}`];
    const selected = [words[0], words.find(word=>word.id===verb) || words[1], words.at(-1)];
    shortLesson = { key, owner, level, selected };
    const state = readLesson(key);
    const step = state.step || 0;
    const target = selected[step];
    const speaking = new URLSearchParams(location.search).get('focus') === 'speaking';
    const speechURL = `assessment.html?level=${level}&skill=speaking&topic=letter`;
    const shell = (content, footer) => `<section class="exam-flow exam-lesson-screen">
      <header class="exam-flow-top">
        <a class="exam-flow-back" aria-label="К урокам экзамена" href="${ExamStart.preparation(level)}">‹</a>
        <progress value="${target ? step + Number(Boolean(state.solved)) : 3}" max="3" aria-label="Шагов пройдено"></progress>
        <span class="exam-flow-step" aria-hidden="true">${target ? step + 1 : 3}/3</span>
      </header>
      <div class="exam-flow-body">${target ? `<p class="exam-flow-kicker">Экзамен ${level.toUpperCase()} · ${esc(task.title)}</p>` : ''}${content}</div>
      <footer class="exam-flow-footer">${footer}</footer>
    </section>`;
    if (!target) {
      const speak = skill === 'writing' && !speaking ? `<a class="exam-flow-secondary" href="${speechURL}">Наговорить ответ</a>` : '';
      const taskURL = ExamPractice.href(level, skill, test.year);
      const flame = firstFlame === key;
      return shell(`<div class="exam-lesson-success">
        <div class="exam-victory-art">
          ${flame ? '<img src="assets/olympus/mascots/hermes.png" alt="Гермес" width="136" height="136">'
            : '<span aria-hidden="true">✦</span>'}
        </div>
        <h2 data-short-lesson-focus tabindex="-1">Урок пройден!</h2>
        <div class="exam-victory-rewards">
          ${flame ? '<span class="exam-victory-flame" aria-label="Огонёк">🔥</span>' : ''}
          <span>${state.awarded ? '3 балла' : '3 шага пройдено'}</span>
        </div>
        <details class="exam-victory-more"><summary>Ещё</summary>
          <a class="exam-flow-secondary" href="${href(level, skill, test.year)}">Карточки урока</a>
          <button type="button" class="exam-flow-secondary" data-short-lesson-action="retry">Повторить урок</button>
        </details>
        </div>`,
        `<a class="exam-flow-primary" href="${speaking ? speechURL : taskURL}">${speaking ? 'Ответить вслух' : skill === 'writing' ? 'Написать на время' : 'Решить задание'}</a>
        ${speak}`);
    }
    const options = [target, ...words.filter(word => word.id !== target.id).slice(0, 2)];
    if (step % 2 === 0) options.reverse();
    return shell(`<h2 data-short-lesson-focus tabindex="-1">${['Узнай слово', 'Разбери форму глагола', 'Пойми выражение'][step]}</h2>
      <p class="exam-flow-prompt" lang="el">${esc(target.references[0].form)}</p>
      <div class="exam-flow-choices">${options.map(option => `<button type="button" class="exam-flow-choice" data-short-lesson-action="answer"
        data-response="${esc(option.id)}" ${state.solved ? 'disabled' : ''} aria-pressed="${Boolean(state.solved && option.id === target.id)}"><span class="exam-flow-choice-label">${esc(option.ru)}</span><span class="exam-flow-mark" aria-hidden="true"></span></button>`).join('')}</div>
      <p class="exam-flow-feedback" role="status" data-short-lesson-feedback>${state.solved ? 'Верно! Ещё один шаг готов.' : ''}</p>`,
    state.solved ? `<button type="button" class="exam-flow-primary" data-short-lesson-action="next">${step === 2 ? 'Завершить урок' : 'Дальше'}</button>`
      : '<button type="button" class="exam-flow-secondary" data-short-lesson-action="hint">Подсказка</button>');

  }

  document.addEventListener('click', event => {
    const control = event.target.closest('[data-short-lesson-action]');
    if (!control || !shortLesson) return;
    const { key, owner, selected } = shortLesson;
    const state = readLesson(key);
    const target = selected[state.step || 0];
    const feedback = document.querySelector('[data-short-lesson-feedback]');
    const action = control.dataset.shortLessonAction;
    if (action === 'hint' || (action === 'answer' && control.dataset.response !== target?.id)) {
      feedback.textContent = action==='hint'?`Подсказка — «${target.ru}». Попробуй ещё раз.`:'Почти! Попробуй другой вариант.';
      return;
    }
    if (action === 'answer' && target) state.solved = true;
    if (action === 'next' && state.solved) {
      state.step = (state.step || 0) + 1;
      state.solved = false;
      if (state.step === selected.length && !state.awarded) {
        state.awarded = true;
        saveLesson(key, state);
        if (typeof recordAnswer === 'function') {
          for (let i=0;i<selected.length;i+=1) recordAnswer(null, 'exam', true);
        }
        const flameKey = `gm-exam-first-flame:${owner}`;
        if (!readLesson(flameKey).received) {
          saveLesson(flameKey, { received: true });
          firstFlame = key;
        }
      }
    }
    if (action === 'retry') { state.step = 0; state.solved = false; firstFlame = null; }
    saveLesson(key, state);
    renderExam();
    if (action === 'answer') document.querySelector('[data-short-lesson-action=next]')?.focus();
    else document.querySelector('[data-short-lesson-focus]')?.focus();
  });

  document.addEventListener('click', event => {
    const control = event.target.closest('[data-vocabulary-action]');
    if (!control) return;
    switch (control.dataset.vocabularyAction) {
      case 'listen': {
        const word = activeEntries.find(entry => entry.id === control.dataset.word);
        if (word) speakGreek(word.greek, event);
        return;
      }
      case 'word': activeWord = control.dataset.word; break;
      case 'list': activeWord = null; reviewIndex = null; break;
      case 'start': reviewIndex = 0; revealed = false; break;
      case 'reveal': revealed = true; break;
      case 'next': reviewIndex += 1; revealed = false; break;
    }
    renderExam();
    const focusTarget = control.dataset.vocabularyAction === 'reveal'
      ? '[data-vocabulary-answer]' : '[data-vocabulary-focus]';
    document.querySelector(focusTarget)?.focus();
  });

  document.addEventListener('change', event => {
    const field = event.target;
    if (!field.dataset.vocabularyStatus || !Object.hasOwn(statuses, field.value)) return;
    const entry = activeEntries.find(word => word.id === field.dataset.vocabularyStatus);
    if (!entry) return;
    saveStatus(activeLevel, entry, field.value);
    renderExam();
    document.querySelector('[data-vocabulary-status]')?.focus();
  });

  function deck(id){
    const match=/^(b1-20(?:15|16))-(reading|writing)$/.exec(id);
    if(!match)return null;
    const task=getTask(match[1],match[2]);
    return task?{title:task.title,words:task.words.map(w=>({id:w.id,greek:w.greek,russian:w.ru,exampleGreek:w.form!==w.greek?w.form:'',source:'КЕГ '+match[1].slice(3),sourcePage:w.page}))}:null;
  }
  return { href, taskLink, render, summary, deck };
})();
