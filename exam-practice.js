/* Guided practice on original papers, alongside the full authored mock exam. */
window.ExamPractice = (() => {
  const T = window.ExamTasks;
  const truth = ['Σωστό', 'Λάθος'];
  const readings = {
     'a2-2015': { title: 'Объявление о работе', greekTitle: 'Η ώρα η καλή!', text: [
      'Η εταιρεία «Η ώρα η καλή» ήρθε τώρα και στην Αθήνα! Από το 1990 έχουμε γραφεία σε μεγάλες πόλεις στο εξωτερικό. Όλα αυτά τα χρόνια βοηθάμε ζευγάρια να κάνουν τον γάμο τους. Το γραφείο μας στο κέντρο της Αθήνας είναι έτοιμο και έχουμε πολλούς πελάτες. Τι μας λείπει; Ένας βοηθός.',
      'Είσαι 25-35 χρονών; Σου αρέσουν οι γάμοι; Έχεις φαντασία; Αν ναι, αυτή είναι η ευκαιρία σου! Θα έχεις δουλειά από τον Ιούνιο μέχρι τον Αύγουστο, γιατί τότε γίνονται πιο πολλοί γάμοι. Τι θα κάνεις;',
      'Θα φτιάξεις τα προσκλητήρια. Θα μιλήσεις με τη νύφη και τον γαμπρό για τα ρούχα τους. Θα δώσεις οδηγίες στο ζαχαροπλαστείο για την τούρτα του γάμου. Θα βρεις τους φωτογράφους.',
      'Για 3 μήνες θα πρέπει να δουλέψεις από το πρωί μέχρι το βράδυ. Όμως, θα χαρείς πολύ, όταν δεις τον μεγάλο σου μισθό!',
      'Γράψε μας στην ηλεκτρονική διεύθυνση gamos@gmail.com και εμείς θα σου στείλουμε μια αίτηση, για να τη συμπληρώσεις.'
    ], options: [
      ['Η εταιρεία οργανώνει γάμους.', true],
      ['Η εταιρεία ζητάει έναν βοηθό κάτω από είκοσι χρονών.', false],
      ['Το καλοκαίρι, η εταιρεία έχει λίγους πελάτες.', false],
      ['Ο βοηθός θα ετοιμάσει τα προσκλητήρια.', true],
      ['Ο βοηθός θα έχει δύσκολο ωράριο.', true],
      ['Ο βοηθός θα πάρει μικρό μισθό.', false],
      ['Αν θέλεις να δουλέψεις στην εταιρεία, πρέπει να κάνεις μια αίτηση.', true]
    ] },
     'a2-2016': { title: 'Прогноз погоды', greekTitle: 'Δελτίο καιρού', text: [
      'Είμαστε στις αρχές του Σεπτέμβρη, του πρώτου μήνα του φθινοπώρου, αλλά ο καιρός είναι ακόμη πολύ καλός. Το Σαββατοκύριακο η θερμοκρασία θα είναι υψηλή σε όλη τη χώρα. Τρέξτε, λοιπόν, στις παραλίες, για να κάνετε το τελευταίο σας μπάνιο!',
      'Από τη Δευτέρα ο καιρός θα αλλάξει και η θερμοκρασία θα πέσει πολύ. Στη νότια και κεντρική Ελλάδα θα έχει δυνατό αέρα με λίγες βροχές. Στη βόρεια Ελλάδα θα έχει συννεφιά από το πρωί και το απόγευμα περιμένουμε πολύ δυνατές βροχές και αστραπές. Στη Θεσσαλονίκη η θερμοκρασία θα είναι από 12 ως 17 βαθμούς Κελσίου και στην Αθήνα από 14 ως 19 βαθμούς Κελσίου.',
      'Στα νησιά του Αιγαίου θα έχει πολύ δυνατούς ανέμους. Αν ταξιδεύετε με πλοίο, τηλεφωνήστε στα γραφεία, στο λιμάνι του Πειραιά. Δεν θα φύγουν την επόμενη εβδομάδα τα πλοία για μερικά νησιά.'
    ], options: [
      ['Ο κόσμος δεν πρέπει να πάει στη θάλασσα το Σαββατοκύριακο.', false],
      ['Τη Δευτέρα η θερμοκρασία θα είναι πιο χαμηλή.', true],
      ['Στη νότια Ελλάδα θα βρέξει πολύ.', false],
      ['Στη βόρεια Ελλάδα θα έχει ήλιο το πρωί.', false],
      ['Στη Θεσσαλονίκη η θερμοκρασία θα φτάσει τους 17 βαθμούς Κελσίου.', true],
      ['Στα νησιά του Αιγαίου θα έχει πολύ αέρα.', true],
      ['Μερικά πλοία δεν θα φύγουν από το λιμάνι του Πειραιά.', true]
    ] },
    'b1-2015': { title: 'Безопасная поездка', greekTitle: 'Ταξιδέψτε με ασφάλεια',
      example: 'όσο πιο γρήγορα μπορείτε',
      intro: ['Σας αρέσουν πολύ τα ταξίδια; Το μόνο που σκέφτεστε είναι να ετοιμάσετε τη βαλίτσα σας και να φύγετε ', 0,
        '; Επειδή, όμως, πολλά μπορούν να γίνουν σε ένα ταξίδι, ακολουθήστε τις παρακάτω συμβουλές:'],
      outro: 'Καλό σας ταξίδι!',
      list: true,
      passage: [
        'Να είστε προσεκτικοί, όταν πληρώνετε με πιστωτική κάρτα. Αν τη χάσετε στο ταξίδι,',
        'Μη βάζετε τα χρήματά σας σε τσάντες. Κρύψτε τα στις τσέπες των ρούχων σας. Κλέφτες υπάρχουν παντού,',
        'Πηγαίνετε σε εστιατόρια που προτιμούν οι κάτοικοι της περιοχής. Ζητήστε πληροφορίες από τον ξεναγό ή τον ξενοδόχο, για να είστε πιο σίγουροι',
        'Πάρτε μαζί σας ένα τσαντάκι με γάζες, οινόπνευμα, παυσίπονα και άλλα βασικά φάρμακα. Το τελευταίο πράγμα που θέλετε είναι',
        'Ενημερώστε συγγενείς ή φίλους για το πρόγραμμα του ταξιδιού σας. Αφήστε τους μία φωτοτυπία από το διαβατήριό σας, την ταυτότητα και άλλα ταξιδιωτικά έγγραφα. Αν σας τα κλέψει κανείς στο ταξίδι,',
        'Αν ταξιδεύετε με παιδιά, καλό είναι να έχετε μαζί σας μερικές φωτογραφίες τους. Αν χαθεί κάποιο παιδί, θα δώσετε αμέσως τη φωτογραφία του στο αστυνομικό τμήμα και έτσι'
      ], bank: [
      'για τα απαραίτητα ρούχα', 'να τρέχετε στο νοσοκομείο', 'δεν θα ξοδέψετε χρόνο στην περιγραφή του',
      'ενημερώστε αμέσως την τράπεζα', 'θα μπορέσουν να σας τα στείλουν με φαξ',
      'θα ξεχάσετε όλες τις άσχημες στιγμές', 'για αυτά που τρώτε και πίνετε',
      'να οδηγείτε σε αντίθετη κατεύθυνση', 'σε κάθε μέρος του κόσμου'
    ], keys: [3, 8, 6, 1, 4, 2] },
    'b1-2016': { title: 'Школьный огород', greekTitle: 'Κηπουρική στα σχολεία',
      example: 'που είχαν σχέση με την κηπουρική',
      passage: [
        ['Πιο παλιά οι δάσκαλοι έκαναν με τους μαθητές τους διάφορες εργασίες ', 0,
          '. Φύτευαν για παράδειγμα διάφορους σπόρους στον κήπο και ', 1,
          '. Σήμερα η συνήθεια αυτή επιστρέφει, επειδή κάνει καλό στη διατροφή των παιδιών ', 2, '.'],
        ['Με τις εργασίες αυτές οι μαθητές έρχονται σε επαφή με τη γη και τα προϊόντα της. Έχουν την ευκαιρία να μάθουν πού χρησιμεύουν τα λαχανικά και ', 3,
          '. Μαθαίνουν, επίσης, να παράγουν τροφή με φυσικό τρόπο και να τρέφονται πιο υγιεινά. Τρώνε δηλαδή πιο συχνά λαχανικά, επειδή ', 4, '.'],
        ['Η κηπουρική όμως είναι και ένας τρόπος ', 5,
          '. Όταν κάνουν δουλειές στον κήπο του σχολείου, αισθάνονται πιο ικανοί και ', 6,
          '. Ο σχολικός κήπος βοηθά τους σημερινούς νέους να μάθουν ότι η φύση είναι η ίδια η ζωή. Μ’ αυτόν τον τρόπο, αποκτούν σεβασμό για το περιβάλλον.']
      ], bank: [
      'επειδή δημιουργεί δυσκολίες', 'παρακολουθούσαν πώς μεγαλώνουν', 'πώς να τα φροντίζουν',
      'πιο σίγουροι για τις δυνατότητές τους', 'για να διαβάζουν περισσότερο τα παιδιά',
      'και στην ψυχολογία τους', 'από όλους τους άλλους', 'για να νιώσουν καλύτερα οι μαθητές',
      'τα έχουν φυτέψει οι ίδιοι'
    ], keys: [1, 5, 2, 8, 7, 3] }
  };
  const letters = {
    a2: { title: 'Письмо другу о несчастном случае', length: '80–100 слов', checks: [
      'Обращаюсь к другу или подруге.', 'Рассказываю, как произошёл несчастный случай.',
      'Объясняю, что сделала или сделал после этого.', 'Пишу, как чувствую себя сейчас.',
      'Подписываю письмо вымышленным именем.'
    ] },
    b1: { title: 'Письмо другу о потерянном кошельке', length: '150 слов', checks: [
      'Описываю, что было в кошельке.', 'Рассказываю, где и с кем была или был в момент потери.',
      'Объясняю, что сделала или сделал, когда заметила или заметил пропажу.',
      'Пишу, кто нашёл кошелёк.', 'Описываю свои чувства.', 'Подписываю письмо вымышленным именем.'
    ] }
  };
  const budgetMs = 10 * 60 * 1000;
  const memory = new Map();
  let selectedFragment = null;

  function href(level, type = 'reading', year = 2015) {
    return `exam.html?module=past&examLevel=${level}&prep=${type === 'writing' ? 'letter' : 'timed-reading'}&year=${year}`;
  }

  function current(level) {
    const params = new URLSearchParams(location.search);
    if (params.get('module') !== 'past') return null;
    const prep = params.get('prep');
    if (prep !== 'timed-reading' && prep !== 'letter') return null;
    const section = prep === 'letter' ? 'writing' : 'reading';
    const year = section === 'reading' && params.get('year') === '2016' ? 2016 : 2015;
    return { level, year, section, testId: `${level}-${year}`, paper:params.get('from')==='past' };
  }

  function storageKey(task) {
    const owner = window.Subscriptions?.owner() || 'guest';
    return `gm-exam-practice-v1:${owner}:${task.testId}:${task.section}${task.paper?':paper':''}`;
  }

  function read(task) {
    const key = storageKey(task);
    if (memory.has(key)) return memory.get(key);
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch { return {}; }
  }

  function write(task, state) {
    const key = storageKey(task);
    try {
      localStorage.setItem(key, JSON.stringify(state));
      memory.delete(key);
    } catch { memory.set(key, state); }
  }

  function packFor(task) {
    const reading = readings[task.testId];
    if (reading.bank) {
      return { id: task.testId, kind: 'fragment', bank: reading.bank,
        questions: reading.keys.map((choice, index) => ({ id: `answer-${index + 1}`, answer: reading.bank[choice] })) };
    }
    return { id: task.testId, kind: 'tf', questions: reading.options.map(([stem, answer], index) => ({
      id: `answer-${index + 1}`, stem, options: truth, answer: truth[answer ? 0 : 1]
    })) };
  }

  function scanHTML(task, open = true) {
    const pages = window.EXAM_LIBRARY.tests.find(test => test.id === task.testId)
      .sections.find(section => section.id === task.section).pages;
    const visiblePages = pages.slice(0, task.section === 'reading' && (readings[task.testId].passage || readings[task.testId].text) ? 2 : 1);
    const pageNumbers = visiblePages.map(page => page.pdfPage).join('–');
    return `<details class="exam-panel exam-practice-scan" ${open ? 'open' : ''}><summary>Оригинал задания · PDF, с. ${pageNumbers}</summary>
      ${visiblePages.map(page => `<a href="${T.esc(page.image)}" target="_blank" rel="noopener" aria-label="Открыть страницу ${page.pdfPage} в полном размере">
        <img class="past-page-image" src="${T.esc(page.image)}" alt="Оригинал задания КЕГ, страница ${page.pdfPage}" loading="lazy"></a>`).join('')}</details>`;
  }

  function clock(deadline) {
    const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function button(action, label, style = 'tool-btn') {
    return `<button type="button" class="${style}" data-practice-action="${action}">${label}</button>`;
  }

  function vocabularyLink(task) {
    return `<a class="tool-btn" href="${ExamVocabulary.href(task.level, task.section, task.year)}">Лексика этого задания</a>`;
  }

  function canRead(task) {
    return true;
  }

  function phraseChoices(pack, answers, slot = 0) {
    return pack.bank.map((phrase, index) => {
      const used = pack.questions.findIndex(q => answers[q.id] === phrase) + 1;
      const active = slot ? used === slot : selectedFragment === index;
      const control = slot ? `data-choose-fragment="${index}"` : `draggable="true" data-reading-fragment="${index}"`;
      return `<button type="button" class="tool-btn" ${control} aria-pressed="${active}">
        <span lang="el">${T.esc(phrase)}</span>
        ${used ? `<small> · № ${used}</small>` : ''}</button>`;
    }).join('');
  }

  function interactivePassage(reading, pack, answers, locked) {
    const text = segments => segments.map(part => {
      if (typeof part === 'string') return T.esc(part);
      if (part === 0) return `<span class="exam-reading-example"><sup aria-label="Пример 0" lang="ru">0</sup> ${T.esc(reading.example)}</span>`;
      const q = pack.questions[part - 1];
      const answer = answers[q.id];
      const name = `Пропуск ${part}${answer ? ': ' + T.esc(answer) : ''}`;
      if (!locked) return `<button type="button" class="exam-reading-slot" data-reading-slot="${part}"
        aria-haspopup="dialog" aria-label="${name}">${T.esc(answer || String(part))}</button>`;
      const correct = T.correct(q, answer);
      return `<strong class="${correct ? 'exam-reading-correct' : 'exam-reading-incorrect'}">${T.esc(answer || '—')}</strong>`;
    }).join('');
    const content = reading.list
      ? `<p>${text(reading.intro)}</p><ul>${reading.passage.map((line, index) => `<li>${text([line + ' ', index + 1, '.'])}</li>`).join('')}</ul><p>${T.esc(reading.outro)}</p>`
      : reading.passage.map(p => `<p>${text(p)}</p>`).join('');
    const corrections = locked ? pack.questions.map((q, index) => T.correct(q, answers[q.id]) ? '' :
      `<li><strong>№ ${index + 1}</strong> · Твой ответ: <span lang="el">${T.esc(answers[q.id] || '—')}</span>
        <span class="exam-reading-correction">Верно: <span lang="el">${T.esc(q.answer)}</span></span></li>`).join('') : '';
    const choices = locked ? '' : `<details class="exam-reading-bank" open><summary>Фразы для пропусков</summary>
      <p class="exam-note">Нажми на пропуск или перетащи фразу в текст.</p>
      <div class="exam-reading-choices">${phraseChoices(pack, answers)}</div></details>
      <p class="exam-note" data-reading-status role="status"></p>
      <dialog class="exam-reading-dialog" aria-labelledby="readingGapTitle"></dialog>`;
    return `<section class="exam-panel exam-reading-interactive">
      <div class="exam-reading-text" lang="el"><h3>${T.esc(reading.greekTitle)}</h3>${content}</div>
      ${corrections ? `<ul class="exam-reading-errors">${corrections}</ul>` : ''}${choices}</section>`;
  }

  function showReadingChoices(slot) {
    const dialog = document.querySelector('.exam-reading-dialog');
    const task = activeTask();
    if (!dialog || dialog.open || !task) return;
    const pack = packFor(task);
    const answers = read(task).answers || {};
    const answer = answers[pack.questions[slot - 1].id];
    dialog.dataset.slot = slot;
    dialog.innerHTML = `<div class="exam-reading-dialog-head">
      <h3 id="readingGapTitle">Пропуск ${slot}</h3>
      <form method="dialog"><button class="tool-btn" aria-label="Закрыть">×</button></form></div>
      <div class="exam-reading-dialog-body"><div class="exam-reading-choices">${phraseChoices(pack, answers, slot)}</div>
      ${answer ? '<button type="button" class="tool-btn" data-reading-clear>Убрать фразу</button>' : ''}</div>`;
    dialog.showModal();
  }

  function placeFragment(slot, fragment) {
    const task = activeTask();
    if (task?.section !== 'reading' || !readings[task.testId].passage || !canRead(task)) return;
    const state = read(task);
    if (!state.deadline || state.finished) return;
    if (finishExpired(task, state)) { renderExam(); return; }
    const pack = packFor(task);
    state.answers ||= {};
    if (fragment === null) delete state.answers[pack.questions[slot - 1].id];
    else if (!T.assignFragment(pack, state.answers, Number(fragment), String(slot))) return;
    selectedFragment = null;
    write(task, state);
    renderExam();
    const control = document.querySelector(`[data-reading-slot="${slot}"]`);
    control?.focus({ preventScroll: true });
    control?.scrollIntoView({ block: 'nearest' });
    const status = document.querySelector('[data-reading-status]');
    if (status) status.textContent = fragment === null ? 'Фраза убрана.' : `Фраза добавлена в пропуск ${slot}.`;
  }

  function renderReading(task, state) {
    const reading = readings[task.testId];
    const title = reading.title;
    const intro = `<h2>${T.esc(title)}</h2><p class="exam-note">КЕГ ${task.year} · Чтение · Задание № 1</p>`;
    if (!canRead(task)) {
      return intro + `<div class="exam-panel"><p>Задание 2016 года доступно в Plus.</p>
        ${button('access', 'Посмотреть доступ')} <a class="tool-btn" href="${href(task.level)}">Открыть демо 2015</a></div>`;
    }
    if (!state.deadline) {
      return intro + `<section class="exam-panel"><p>На эту тренировку 10 минут. Проверка откроется после завершения.</p>
        ${button('start', 'Начать задание', 'fill-submit')}</section>`;
    }

    const pack = packFor(task);
    const fromCheck = new URLSearchParams(location.search).get('from') === 'check';
    const topicLink = `<a class="fill-submit" href="assessment.html?level=${task.level}&brief=1&topics=1&skill=reading">К темам чтения</a>`;
    const plainPassage = reading.text ? `<section class="exam-panel exam-passage" lang="el"><h3>${T.esc(reading.greekTitle)}</h3>${reading.text.map(paragraph=>`<p>${T.esc(paragraph)}</p>`).join('')}</section>` : '';
    if (state.finished) {
      const score = T.score([pack], state.answers);
      const next = fromCheck ? topicLink : task.year === 2015
        ? `<a class="fill-submit" href="${href(task.level, 'reading', 2016)}">Ещё такое задание · 2016${canRead({ year: 2016 }) ? '' : ' · Plus'}</a>`
        : `<a class="fill-submit" href="exam.html?module=mock&examLevel=${task.level}">Выбрать пробный экзамен</a>`;
      if (reading.passage) return intro + `<p role="status">${score.correct} из ${score.total} правильных ответов</p>
        <div class="exam-center-toolbar">${button('retry', 'Пройти заново', 'fill-submit')} ${vocabularyLink(task)}</div>
        <details class="exam-reading-review"><summary>Посмотреть разбор</summary>
          ${interactivePassage(reading, pack, state.answers || {}, true)}
          ${button('copy', 'Скопировать результат')}<p data-practice-copy role="status"></p></details>
        ${next}`;
      return intro + `<p role="status">${score.correct} из ${score.total} правильных ответов</p>
        <div class="exam-center-toolbar">${vocabularyLink(task)} ${next}</div>
        <div class="exam-practice-layout"><div>${plainPassage}</div><section class="exam-panel">
        <h3>Разбор ответов</h3>${T.controls(pack, state.answers, { checked: true, locked: true })}
        <div class="exam-center-toolbar">${button('copy', 'Скопировать результат')} ${button('retry', 'Пройти заново')}</div>
        <p data-practice-copy role="status"></p></section></div>`;
    }
    const timer = `<p class="exam-strict-clock" data-practice-clock role="timer">${clock(state.deadline)}</p>`;
    if (reading.passage) {
      const answers = state.answers || {};
      const filled = pack.questions.filter(q => answers[q.id]).length;
      return intro + timer + `<p class="exam-note" data-reading-count>Заполнено ${filled} из ${pack.questions.length} · 3 фразы лишние</p>`
        + interactivePassage(reading, pack, answers, false)
        + `<div class="exam-start-actions"><button type="button" class="fill-submit" data-practice-action="finish"
          ${filled < pack.questions.length ? 'disabled' : ''}>Сдать ответы</button></div>`;
    }
    return intro + timer + `
      <div class="exam-practice-layout"><div>${plainPassage}</div><section class="exam-panel">
      <h3>Твои ответы</h3>${T.controls(pack, state.answers)}
      ${button('finish', 'Сдать ответы', 'fill-submit')}</section></div>`;
  }

  function renderLetter(task, state) {
    const letter = letters[task.level];
    const draft = state.draft || '';
    const count = wordCount(draft);
    return `<h2>${T.esc(letter.title)}</h2>
      <p class="exam-note">КЕГ 2015 · Письмо · Задание № 1 · Ориентир из задания — ${letter.length}</p>
      <div class="exam-practice-layout">${scanHTML(task)}<section class="exam-panel">
      <div class="exam-start-actions">${state.writingDeadline
        ? `<span class="exam-strict-clock" role="timer" data-practice-clock>${clock(state.writingDeadline)}</span>`
        : button('start-letter', 'Начать · 15 минут')}
      <a class="tool-btn" href="assessment.html?level=${task.level}&skill=speaking&topic=letter">Наговорить ответ</a></div>
      <label for="guidedLetter"><strong>Твоё письмо</strong></label>
      <textarea class="exam-full-draft" id="guidedLetter" data-practice-draft lang="el" maxlength="20000">${T.esc(draft)}</textarea>
      <p class="exam-note" data-practice-count>Слов: ${count}. Черновик сохраняется на этом устройстве.</p>
      <details class="exam-letter-review">
        <summary>Проверить себя по пунктам задания</summary>
        ${letter.checks.map((point, index) => `<label class="exam-letter-check"><input type="checkbox" data-practice-check="${index}" ${state.checks?.includes(index) ? 'checked' : ''}> ${T.esc(point)}</label>`).join('')}
        <p class="exam-note">Самопроверка по условию. Балл за письмо не рассчитывается.</p>
        ${vocabularyLink(task)}
      </details></section></div>`;
  }

  function wordCount(value) {
    return (value.match(/[\p{L}\p{N}]+/gu) || []).length;
  }

  function finishExpired(task, state) {
    if (!state.deadline || state.finished || Date.now() < state.deadline) return false;
    state.finished = true;
    state.finishedAt = Date.now();
    write(task, state);
    return true;
  }

  function render(task,sectionDeadline) {
    const state = read(task);
    if(task.paper&&sectionDeadline){
      const key=task.section==='writing'?'writingDeadline':'deadline';
      if(!state[key]){state[key]=sectionDeadline;state.answers ||= {};write(task,state);}
    }
    if (task.section === 'writing') return renderLetter(task, state);
    finishExpired(task, state);
    return renderReading(task, state);
  }

  function readingEvidence(level) {
    return [2015, 2016].flatMap(year => {
      const task = { level, year, testId: `${level}-${year}`, section: 'reading' };
      const candidates=[read(task),read({...task,paper:true})].filter(s=>s.finished&&s.answers).sort((a,b)=>(b.finishedAt||b.deadline||0)-(a.finishedAt||a.deadline||0));
      const state=candidates[0];
      if (!state) return [];
      const score = T.score([packFor(task)], state.answers);
      return [{ correct: score.correct, total: score.total, date: state.finishedAt || state.deadline, year }];
    });
  }

  function readingLabel(level) {
    const state = read({ testId: `${level}-2015`, section: 'reading' });
    if (!state.deadline) return 'Чтение на время';
    return state.finished || Date.now() >= state.deadline ? 'Результат чтения' : 'Продолжить чтение';
  }

  function activeTask() {
    const level = document.getElementById('examHeaderLevel')?.value;
    return level === 'a2' || level === 'b1' ? current(level) : null;
  }

  async function copy(task, state) {
    const status = document.querySelector('[data-practice-copy]');
    const pack = packFor(task);
    const score = T.score([pack], state.answers);
    const wrong = pack.questions.map((q, index) => {
      const answer = state.answers[q.id];
      return T.correct(q, answer) ? '' : `${index + 1}. ${answer || 'Без ответа'} → ${q.answer}`;
    }).filter(Boolean);
    const result = [`${task.level.toUpperCase()} · КЕГ ${task.year} · Чтение № 1`,
      `Верно: ${score.correct}/${score.total}`, ...wrong,
      'Лексика: ' + ExamVocabulary.summary(task.testId, task.section),
      new URL(href(task.level, task.section, task.year), location.href).href].join('\n');
    try {
      await navigator.clipboard.writeText(result);
      if (status) status.textContent = 'Результат скопирован.';
    } catch {
      if (!status || !status.isConnected) return;
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.value = result;
      field.setAttribute('aria-label', 'Результат для копирования');
      status.replaceChildren(field);
      field.select();
    }
  }

  document.addEventListener('dragstart', event => {
    const phrase = event.target.closest('[data-reading-fragment]');
    if (!phrase || !event.dataTransfer) return;
    event.dataTransfer.setData('application/x-gm-fragment', phrase.dataset.readingFragment);
    event.dataTransfer.effectAllowed = 'move';
  });
  document.addEventListener('dragover', event => {
    if (event.target.closest('[data-reading-slot]') && event.dataTransfer?.types.includes('application/x-gm-fragment')) {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
    }
  });
  document.addEventListener('drop', event => {
    const slot = event.target.closest('[data-reading-slot]');
    const fragment = event.dataTransfer?.getData('application/x-gm-fragment');
    if (!slot || !fragment || !/^\d+$/.test(fragment)) return;
    event.preventDefault();
    placeFragment(Number(slot.dataset.readingSlot), Number(fragment));
  });

  document.addEventListener('click', event => {
    const choice = event.target.closest('[data-choose-fragment], [data-reading-clear]');
    if (choice) {
      const dialog = choice.closest('.exam-reading-dialog[open]');
      if (dialog) {
        const fragment = choice.hasAttribute('data-reading-clear') ? null : Number(choice.dataset.chooseFragment);
        placeFragment(Number(dialog.dataset.slot), fragment);
      }
      return;
    }
    const fragment = event.target.closest('[data-reading-fragment]');
    if (fragment) {
      const candidate = Number(fragment.dataset.readingFragment);
      selectedFragment = selectedFragment === candidate ? null : candidate;
      document.querySelectorAll('[data-reading-fragment]').forEach(control => {
        control.setAttribute('aria-pressed', Number(control.dataset.readingFragment) === selectedFragment);
      });
      document.querySelector('[data-reading-status]').textContent = selectedFragment === null ? '' : 'Теперь нажми на пропуск в тексте выше.';
      return;
    }
    const slot = event.target.closest('[data-reading-slot]');
    if (slot) {
      const number = Number(slot.dataset.readingSlot);
      if (selectedFragment !== null) { placeFragment(number, selectedFragment); return; }
      showReadingChoices(number);
      return;
    }
    const action = event.target.closest('[data-practice-action]')?.dataset.practiceAction;
    if (!action) return;
    const task = activeTask();
    if (!task) return;
    if (task.section === 'writing') {
      if (action === 'start-letter') {
        const state = read(task);
        write(task, { ...state, writingDeadline: Date.now() + 15 * 60 * 1000 });
        renderExam();
        document.getElementById('guidedLetter')?.focus();
      }
      return;
    }
    if (action === 'access') {
      window.Subscriptions?.require();
      return;
    }
    if (!canRead(task)) return;
    const state = read(task);
    if (action === 'copy' && state.finished) {
      void copy(task, state);
      return;
    }
    if (action === 'start' && !state.deadline) write(task, { deadline: Date.now() + budgetMs, answers: {} });
    if (action === 'finish' && state.deadline) {
      if (readings[task.testId].passage && !packFor(task).questions.every(q => state.answers?.[q.id])) return;
      selectedFragment = null;
      write(task, { ...state, finished: true, finishedAt: Date.now() });
      window.courseHabit?.record(`exam:paper:${task.testId}:${task.section}`);
    }
    if (action === 'retry' && state.finished) {
      selectedFragment = null;
      write(task, task.paper?{deadline:ExamCenter.restartPaperTimer(task),answers:{}}:readings[task.testId].passage ? { deadline: Date.now() + budgetMs, answers: {} } : {});
    }
    renderExam();
    document.getElementById('examRoot')?.scrollIntoView();
  });

  document.addEventListener('input', event => {
    const field = event.target;
    if (!field.matches('[data-practice-draft]')) return;
    const task = activeTask();
    if (task?.section !== 'writing') return;
    const draft = field.value;
    write(task, { ...read(task), draft });
    document.querySelector('[data-practice-count]').textContent = `Слов: ${wordCount(draft)}. Черновик сохраняется на этом устройстве.`;
  });

  document.addEventListener('change', event => {
    const field = event.target;
    if (!field.closest('#examRoot')) return;
    const task = activeTask();
    if (!task) return;
    const state = read(task);
    if (task.section === 'writing' && field.hasAttribute('data-practice-check')) {
      const point = Number(field.dataset.practiceCheck);
      const checks = new Set(state.checks || []);
      if (field.checked) checks.add(point);
      else checks.delete(point);
      write(task, { ...state, checks: [...checks] });
    }
    if (task.section !== 'reading' || !canRead(task) || !state.deadline || state.finished) return;
    if (finishExpired(task, state)) {
      renderExam();
      return;
    }
    if (field.dataset.taskAnswer) state.answers[field.dataset.taskAnswer] = field.value;
    else if (field.dataset.fragmentPack) {
      const pack = packFor(task);
      if (!T.assignFragment(pack, state.answers, Number(field.dataset.fragment), field.value)) {
        field.setCustomValidity('Введи номер пропуска из текста.');
        field.reportValidity();
        return;
      }
      field.setCustomValidity('');
      document.querySelectorAll('[data-fragment-pack]').forEach(input => {
        const index = pack.questions.findIndex(q => state.answers[q.id] === pack.bank[input.dataset.fragment]);
        input.value = index < 0 ? '' : String(index + 1);
        input.setCustomValidity('');
      });
    } else return;
    write(task, state);
  });

  setInterval(() => {
    const timer = document.querySelector('[data-practice-clock]');
    const task = timer && activeTask();
    if (!task) return;
    const state = read(task);
    if (task.section === 'writing') { timer.textContent = clock(state.writingDeadline); return; }
    if (!state.deadline || state.finished || finishExpired(task, state)) renderExam();
    else timer.textContent = clock(state.deadline);
  }, 1000);

  return { href, current, render, canRead, readingLabel, readingEvidence };
})();
