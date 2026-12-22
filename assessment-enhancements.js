/* Short checks are learning tools. Strict mock exams use a separate controller. */
(async()=>{
 const T=window.ExamTasks,E=T.esc,level=new URLSearchParams(location.search).get('level')==='b1'?'b1':'a2';
 if(prepTopic&&B1PrepAccess.status!==true){
   view.innerHTML='<p role="status">Проверяем доступ…</p>';
   if(!await B1PrepAccess.check()){
     render=()=>{view.innerHTML='<h2>Подготовка с Plus</h2><p>Этот мини-урок доступен по подписке.</p><div class="actions"><a class="primary" href="/pricing">Подключить Plus</a><a class="secondary" href="exam.html?examLevel=b1">К экзамену</a></div>';};render();
     return;
   }
 }
 const content=EXAM_TRAINING.find(e=>e.id===level+'-'+([1,2,3].includes(checkTopic)?checkTopic:1));
 packs=content.readings.slice(0,2).map((p,i)=>({...p,questions:p.kind==='fragment'?p.questions:p.questions.slice(0,3)}));
 listeningPacks=content.listening.slice(0,2).map(p=>({...p,questions:p.questions.slice(0,level==='b1'?4:3)}));
 if(briefAssessment){
   const mini=window.ASSESSMENT_MINI[level];
   packs=[mini.reading[checkTopic-1]||mini.reading[0]];
   listeningPacks=[mini.listening[checkTopic-1]||mini.listening[0]];
   if(prepTopic?.skill==='reading')packs=prepTopic.task.packs||[prepTopic.task];
   if(prepTopic?.skill==='listening')listeningPacks=[prepTopic.task];
 }

 readingTotal=packs.reduce((n,p)=>n+p.questions.length,0);listeningTotal=listeningPacks.reduce((n,p)=>n+p.questions.length,0);
 state.checked ||= {};state.settings ||= {immediate:false};state.assisted ||= {};let translationToken=0;
 const prepLink=prepTopic?'exam.html?module=past&examLevel=b1&prep='+(prepTopic.tasksBySkill?'theme':'topic')+'&topic='+prepTopic.id+(prepTopic.tasksBySkill&&assessmentParams.get('focus')?'&focus='+assessmentParams.get('focus'):'')+(assessmentParams.get('from')==='lessons'?'&from=lessons':''):'';
 const originalUpdate=updateAssessmentLanguage;
 updateAssessmentLanguage=()=>{originalUpdate();document.querySelector('.check-back').href='exam.html?examLevel='+level;document.querySelector('.check-back').textContent=assessmentLang==='en'?'← Exam':'← Экзамен';document.querySelector('.check-page>.eyebrow').textContent=assessmentLang==='en'?'FREE CHECK':'БЕСПЛАТНАЯ ПРОВЕРКА';document.querySelector('.check-page>h1').textContent=briefAssessment?(assessmentLang==='en'?'Check · ':'Проверка · ')+level.toUpperCase():assessmentLang==='en'?'Quick knowledge check':'Быстрая проверка знаний';document.querySelector('.check-page>.check-lead').textContent=assessmentLang==='en'?'Find your starting point or check a specific exam skill.':'Определи, с чего начать, или проверь отдельный экзаменационный навык.';document.title=assessmentLang==='en'?'Quick knowledge check · GreekMaster':'Быстрая проверка знаний · GreekMaster';};
 function settings(){return `<div class="quick-settings"><div class="exam-levels"><span>Проверить себя на</span>${['a2','b1'].map(l=>`<button class="secondary" data-quick-level="${l}" aria-pressed="${l===level}">${l.toUpperCase()}</button>`).join('')}</div><label><input type="checkbox" id="immediateFeedback" ${state.settings.immediate?'checked':''}> Показывать ошибки сразу</label></div>`;}
 function diagnosticCard(){let saved;try{saved=JSON.parse(localStorage.getItem('gm_diagnostic_30_v1'));}catch{}const answeredCount=saved&&saved.answers?Object.keys(saved.answers).length:0,done=saved?.screen==='result';return `<div class="quick-intro-card"><span class="quest-tag">С ЧЕГО НАЧАТЬ?</span><h2>Грамматика и лексика</h2><p>30 вопросов → предварительная оценка уровня и рекомендация урока или раздела.</p>${answeredCount?`<p class="footnote">Сохранено ответов: ${answeredCount} / 30</p>`:''}<a class="primary" href="diagnostic.html">${done?'Посмотреть результат':answeredCount?'Продолжить проверку':'Проверить грамматику и лексику'} →</a></div>`;}
 home=()=>`${diagnosticCard()}<span class="quest-tag">КАК ПОЛУЧАЮТСЯ ЗАДАНИЯ ЭКЗАМЕНА?</span><h2 class="quick-section-heading">Экзаменационные навыки</h2><p class="check-lead">Выбери уровень и навык. Ориентир — 5 минут на раздел; можно продолжить и после окончания времени.</p>${settings()}<div class="skill-list">${[['reading','📖 Чтение',packs.length+' текста · '+readingTotal+' вопросов'],['listening','🎧 Аудирование',listeningPacks.length+' записи · '+listeningTotal+' вопросов'],['writing','✍️ Письмо','Короткая письменная практика'],['speaking','🗣️ Говорение','Запись ответа и самопроверка']].map(([id,title,sub])=>`<div class="skill-row"><div><strong>${title}</strong><p class="muted">${sub}</p>${['reading','listening'].includes(id)?resultText(id):''}</div><button class="secondary" onclick="go('${id}')">Начать</button></div>`).join('')}</div><p class="footnote">Можно переводить выделенные слова и включить показ ошибок. Результаты A2 и B1 сохраняются отдельно. Письмо и речь — без автоматической оценки.</p><a class="text-button" href="exam.html">← Экзамен</a>`;
 function gapChoices(pack,answers,checked){
   return `<article class="exam-passage" lang="el">${E(pack.text).replace(/\[(\d+)\]/g,(_,n)=>{
     const q=pack.questions[Number(n)-1];
     return `<select class="prep-inline-gap" data-task-answer="${q.id}" aria-label="Пропуск ${n}" ${checked?'disabled':''}><option value="">${n}. Выбрать фразу</option>${q.options.map(o=>`<option value="${E(o)}" ${answers[q.id]===o?'selected':''}>${E(o)}</option>`).join('')}</select>`;
   })}</article>`;
 }
 function stageBody(p,skill){const list=skill==='reading'?packs:listeningPacks,answers=skill==='reading'?state.answers:state.listeningAnswers,count=answered(list,answers),total=skill==='reading'?readingTotal:listeningTotal,checked=!!state.checked[skill+':'+p.id];return `<span class="quest-tag">${skill==='reading'?'ЧТЕНИЕ':'АУДИРОВАНИЕ'} · ${part+1} / ${list.length}</span>${timerHTML()}<h2>${E(p.title)}</h2><p class="check-lead">${skill==='reading'?(p.instruction||'Прочитай текст и выполни задание. Выдели незнакомое слово для перевода.'):(p.instruction|| (p.kind==='input'?'Прослушай запись и заполни все поля. Можно слушать повторно.':'Прослушай запись и выбери ответы. Можно слушать повторно.'))}</p><div id="readingMeter" class="assessment-meter" role="progressbar" aria-label="Ответов" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${count}"><span style="width:${Math.round(count/total*100)}%"></span></div><p class="footnote" id="readingCount">Ответов: ${count} / ${total}</p>${skill==='reading'?prepPicture(p)+(p.kind==='gap-choice'?gapChoices(p,answers,checked):T.text(p)):`<div class="intro-box"><audio id="listeningAudio" controls preload="none" src="${p.audio}"></audio><p class="footnote">Авторская запись для практики · синтезированная греческая речь.</p></div>`}<div id="quickTranslation" class="quick-translation" role="status" hidden></div>${p.kind==='gap-choice'&&!checked?'':T.controls(p,answers,{locked:checked,checked,prefix:'quick-'})}${state.settings.immediate&&!checked?'<button class="secondary" data-quick-check="'+skill+'">Проверить ответы</button>':''}${checked?'<p class="quick-help">Ответы проверены. Этот результат отмечен как прохождение с помощью.</p>':''}${testNav(list.length,skill)}`;}
 reading=()=>stageBody(packs[part],'reading');listening=()=>stageBody(listeningPacks[part],'listening');
 finishSkill=skill=>{const list=skill==='reading'?packs:listeningPacks,answers=skill==='reading'?state.answers:state.listeningAnswers,missing=list.flatMap((p,i)=>p.questions.filter(q=>!String(answers[q.id]??'').trim()).map(()=>i));if(missing.length){part=missing[0];render();document.getElementById('readingStatus').textContent='Ответь на все вопросы. Осталось: '+missing.length;return;}const score=T.score(list,answers);pauseTimer();state.results[skill]={correct:score.correct,total:score.total,date:new Date().toISOString(),seconds:state.timers[skill]||0,assisted:!!state.assisted[skill]};save();window.courseHabit?.record('exam:assessment:'+skill);resultSkill=skill;screen='result';render();window.scrollTo(0,0);};
 result=()=>{const r=state.results[resultSkill];if(!r)return home();const list=resultSkill==='reading'?packs:listeningPacks,answers=resultSkill==='reading'?state.answers:state.listeningAnswers;return `<span class="quest-tag">${level.toUpperCase()} · ${resultSkill==='reading'?'ЧТЕНИЕ':'АУДИРОВАНИЕ'}</span><h2>Проверка завершена</h2><div class="result-visual"><div class="result-ring" style="--percent:${Math.round(r.correct/r.total*100)}%"><div><strong>${Math.round(r.correct/r.total*100)}%</strong><small>${r.correct} / ${r.total}</small></div></div></div><p class="quick-help">${r.assisted?'Прохождение с помощью: использовался перевод или показ ответов.':'Самостоятельное прохождение: без перевода и показа ответов.'}</p><p class="footnote">Результат по заданиям этой проверки, а не процент готовности ко всему экзамену.</p><details><summary>Посмотреть ответы</summary>${list.map(p=>`<h3>${E(p.title)}</h3>${p.text?(p.kind==='gap-choice'?gapChoices(p,answers,true):T.text(p)):''}${T.controls(p,answers,{locked:true,checked:true})}`).join('')}</details><div class="actions"><button class="primary" onclick="go('home')">К навыкам</button><button class="secondary" onclick="retrySkill('${resultSkill}')">Пройти заново</button><a class="secondary" href="exam.html?module=past&examLevel=${level}">Подготовка по прошлым тестам →</a></div>`;};
 retrySkill=skill=>{if(skill==='reading')state.answers={};else state.listeningAnswers={};state.timers[skill]=0;delete state.assisted[skill];for(const k of Object.keys(state.checked))if(k.startsWith(skill+':'))delete state.checked[k];save();go(skill);};
 const oldResultText=resultText;resultText=skill=>oldResultText(skill)+(state.results[skill]?.assisted?'<small>С помощью</small>':'');
 writing=()=>{const w=content.writing[0],draft=state.drafts.writing||'';return `<span class="quest-tag">${level.toUpperCase()} · ПИСЬМО</span>${timerHTML()}<h2 lang="el">${E(w.title)}</h2><p class="check-lead">Напиши ${w.words} слов. Черновик сохраняется на этом устройстве.</p><div class="exam-passage" lang="el">${E(w.prompt)}</div><label for="writingDraft">Твой текст</label><textarea id="writingDraft" rows="9" lang="el" oninput="writeDraft(this.value)">${E(draft)}</textarea><p class="footnote">Слов: <span id="wordCount">${draft.trim()?draft.trim().split(/\s+/).length:0}</span>. Автоматической оценки нет.</p><div class="actions"><button class="primary" onclick="finishPractice('writing')">Сохранить и вернуться</button></div>`;};
 if(briefAssessment){
   const skills={reading:'Чтение',listening:'Аудирование',writing:'Письмо',speaking:'Говорение'};
   const selectedSkill=assessmentParams.get('skill');
   const topicsURL=skill=>`assessment.html?level=${level}&brief=1&topics=1&skill=${skill}`;
   const checkURL=(skill,n)=>`assessment.html?level=${level}&brief=1&skill=${skill}&checkTopic=${n}`;
   const writingTasks=level==='b1'?[
     {title:'Путешествия',format:'Вырази мнение',prompt:'Είναι καλύτερο να ταξιδεύουμε μόνοι ή με φίλους;',template:'Κατά τη γνώμη μου, ….\n\nΑπό τη μία πλευρά, ….\n\nΑπό την άλλη πλευρά, ….\n\nΣυμπερασματικά, ….'},
     {title:'Учёба онлайн',format:'Вырази мнение',prompt:'Ποια είναι τα πλεονεκτήματα και τα μειονεκτήματα των διαδικτυακών μαθημάτων;',template:'Πιστεύω ότι ….\n\nΕπιπλέον, ….\n\nΩστόσο, ….\n\nΤελικά, ….'},
     {title:'Жизнь в городе',format:'Вырази мнение',prompt:'Ποια είναι τα πλεονεκτήματα και τα μειονεκτήματα της ζωής στην πόλη;',template:'Η ζωή στην πόλη έχει πλεονεκτήματα, όπως ….\n\nΩστόσο, ….\n\nΠροσωπικά, ….'},
     {title:'Потерянный кошелёк',format:'Письмо другу',prompt:'Γράψε σε έναν φίλο σου για ένα πορτοφόλι που έχασες. Πες τι συνέβη, πώς ένιωσες και τι έκανες μετά.',template:'Γεια σου, …!\n\nΔυστυχώς, ….\n\nΕυτυχώς, ….\n\nΤα λέμε σύντομα!\n…'},
     {title:'Защита природы',format:'Официальное письмо',prompt:'Στη γειτονιά σου μειώνεται ο αριθμός των άγριων πουλιών. Γράψε σε μια περιβαλλοντική οργάνωση και πρότεινε λύσεις.',template:'Αγαπητοί κύριοι,\n\nΣας γράφω γιατί ….\n\nΣυγκεκριμένα, ….\n\nΕπίσης, θα ήθελα να προτείνω ….\n\nΜε εκτίμηση,\n…'},
     {title:'Языковые курсы',format:'Официальное письмо',prompt:'Θέλεις να παρακολουθήσεις μαθήματα ελληνικών. Γράψε στη σχολή και ζήτησε πληροφορίες για το πρόγραμμα και το κόστος.',template:'Αγαπητοί κύριοι,\n\nΣας γράφω για να ….\n\nΘα ήθελα να μάθω ….\n\nΕπιπλέον, ….\n\nΜε εκτίμηση,\n…'}
   ]:[
     {title:'Планы на выходные',format:'Один абзац',prompt:'Τι κάνεις συνήθως το Σαββατοκύριακο;',template:''},
     {title:'Приглашение на встречу',format:'Один абзац',prompt:'Προσκάλεσε έναν φίλο σου σε μια συνάντηση. Πότε και πού θα συναντηθείτε;',template:''},
     {title:'Поездка с другом',format:'Один абзац',prompt:'Πού θέλεις να ταξιδέψεις με έναν φίλο σου και γιατί;',template:''}
   ];
   const titles={
     reading: [[(level==='b1'?'День без телефона':'Библиотека'),level==='b1'?'Выбрать ответы · 5 вопросов':'Верно / неверно · 4 вопроса',checkURL('reading',1)],
       [(level==='b1'?'Новый район':'День в городе'),`Выбрать фразы · ${level==='b1'?'5 пропусков':'4 пропуска'}`,checkURL('reading',2)],
       [(level==='b1'?'Волонтёры музея':'Запись к врачу'),`Выбрать ответы · ${level==='b1'?'5 вопросов':'4 вопроса'}`,checkURL('reading',3)],
       ['Объявления',level==='b1'?'Сопоставить 5 утверждений':'Сопоставить 4 утверждения',checkURL('reading',4)]],
     listening: level==='b1' ? [['Посещение музея','Выбрать ответы · 5 вопросов',checkURL('listening',1)],
       ['Два собеседника','Кто это сказал? · 5 вопросов',checkURL('listening',2)],
       ['Помощь на пляже','Выбрать ответы · 5 вопросов',checkURL('listening',3)]]
       : [['На автостанции','Выбрать ответы · 4 вопроса',checkURL('listening',1)],
       ['Бронь в ресторане','Выбрать ответы · 4 вопроса',checkURL('listening',2)],
       ['После работы','Выбрать ответы · 4 вопроса',checkURL('listening',3)]],
     writing: writingTasks.map(({title,format},i)=>[title,format,checkURL('writing',i+1)]),
     speaking: [['Свободное время','Ответить голосом',checkURL('speaking',1)],
       ['В ресторане','Описать фотографию',checkURL('speaking',2)],
       ['Поездка с другом','Ответить голосом',checkURL('speaking',3)],
       ['На рынке','Описать фотографию',checkURL('speaking',4)],
       ['Пикник в парке','Описать фотографию',checkURL('speaking',5)]]
   };
   function catalogue(skill){
     const options=Object.entries(skills).map(([id,title])=>`<option value="${E(topicsURL(id))}" ${id===skill?'selected':''}>${E(title)}</option>`).join('');
     return `<div class="assessment-catalogue-head"><label for="checkSkillSelect">Навык</label><select id="checkSkillSelect" aria-label="Навык">${options}</select><a class="assessment-prep-link" href="${preparationURL(skill)}">К подготовке ›</a></div>
       <div class="assessment-topic-list">${titles[skill].map(([title,detail,url],i)=>{
         let prior;try{prior=JSON.parse(localStorage.getItem('greekmaster_quick_assessment_v4_'+level+'_brief_topic'+(i+1)))?.results?.[skill];}catch{}
         const scored=Number.isFinite(prior?.correct)&&prior.total>0;
         return `<a class="assessment-topic-link" href="${url}"><span class="assessment-topic-number"><small>Задание</small><strong>${i+1}</strong></span><span class="assessment-topic-copy"><strong>${E(title)}</strong><small>${E(detail)}</small></span><span class="assessment-topic-state">${scored?`<strong>${Math.round(prior.correct/prior.total*100)}%</strong>`:prior?'<small>Готово</small>':''}<span aria-hidden="true">›</span></span></a>`;
       }).join('')}</div>`;
   }
   view.addEventListener('change',event=>{if(event.target.id==='checkSkillSelect')location.href=event.target.value;});
   home=()=>((topicsOnly||checkTopic)&&skills[selectedSkill])?catalogue(selectedSkill):
     `<h2>Мини-проверка навыков</h2><div class="skill-list">${Object.entries(skills).map(([skill,title])=>`
      <div class="skill-row"><div><strong>${title}</strong></div><a class="secondary" href="${topicsURL(skill)}">Открыть темы</a></div>`).join('')}</div>
      <div class="actions"><a class="secondary" href="exam.html?examLevel=${level}">К экзамену</a></div>`;
   const skillNames={reading:'чтение',listening:'аудирование',writing:'письмо',speaking:'говорение'};
   const preparationURL=skill=>`exam.html?module=past&examLevel=${level}&lessonSkill=${skill}`;
   if(!prepTopic&&checkTopic&&skills[selectedSkill]){
     const updateCheckHeading=updateAssessmentLanguage;
     updateAssessmentLanguage=()=>{updateCheckHeading();const back=document.querySelector('.check-back');back.href=topicsURL(selectedSkill);back.textContent=assessmentLang==='en'?'← Topics':'← К заданиям';};
   }
   const oldResult=result;
   result=()=>{
     const r=state.results[resultSkill];
     if(!r)return oldResult();
     if(prepTopic){
       const scored=['reading','listening'].includes(resultSkill);
       const p=prepTopic.task,answers=resultSkill==='reading'?state.answers:state.listeningAnswers;
       return `<span class="quest-tag">B1 · ${skills[resultSkill]}</span><h2>${scored?'Задание выполнено':'Ответ сохранён'}</h2>
         ${scored?`<div class="assessment-topic-result"><strong>${r.correct} из ${r.total}</strong><p>${Math.round(r.correct/r.total*100)}% верно</p></div><details open><summary>Разбор ответов</summary>${(resultSkill==='reading'?packs:listeningPacks).map(item=>`<h3>${E(item.title)}</h3>${prepPicture(item)}${item.text?(item.kind==='gap-choice'?gapChoices(item,answers,true):T.text(item)):''}${T.controls(item,answers,{locked:true,checked:true})}`).join('')}</details>`:`<details open><summary>Пример ответа</summary><p lang="el">${E(p.model||'')}</p></details>`}
         <div class="actions"><a class="primary" href="${prepLink}&prepStep=${scored&&prepTopic.speakingTask?'practice':'result'}">${prepTopic.tasksBySkill?'К теме':scored&&prepTopic.speakingTask?'К устному ответу':'К результату урока'}</a>${prepTopic.tasksBySkill?'':`<a class="secondary" href="${prepLink}&prepStep=grammar">Повторить грамматику</a>`}</div>`;
     }
     const name=skillNames[resultSkill];
     const scored=['reading','listening'].includes(resultSkill)&&Number.isFinite(r.correct)&&r.total>0;
     const score=scored?Math.round(r.correct/r.total*100):null;
     const message=scored?(score<75||r.assisted?`Начни с подготовки по этому навыку. ${r.correct<r.total?'Разбери ошибки и попробуй следующее задание.':'Закрепи результат без подсказок.'}`:'Хороший результат по этому заданию. Можно закрепить навык или проверить следующий.'):'Ответ сохранён. Продолжай тренировать этот навык; процент появится после оценки.';
     const list=resultSkill==='reading'?packs:listeningPacks,answers=resultSkill==='reading'?state.answers:state.listeningAnswers;
     return `<span class="quest-tag">${level.toUpperCase()} · ${skills[resultSkill]}</span><h2>${scored?'Результат':'Ответ сохранён'}</h2>
       ${scored?`<div class="assessment-topic-result"><strong>${r.correct} из ${r.total}</strong><p>${score}% верно${r.assisted?' · с подсказками':''}</p><small>Предварительная оценка по этой проверке</small></div>`:''}
       <section class="intro-box assessment-next-step"><strong>Что делать дальше</strong><p>${message}</p><div class="actions"><a class="primary" href="${preparationURL(resultSkill)}">${scored&&score>=75&&!r.assisted?'Закрепить':'Тренировать'} ${name}</a></div></section>
       ${scored?`<details><summary>Посмотреть ответы</summary>${list.map(p=>`<h3>${E(p.title)}</h3>${p.text?T.text(p):''}${T.controls(p,answers,{locked:true,checked:true})}`).join('')}</details>`:''}
       <div class="actions"><a class="secondary" href="${topicsURL(resultSkill)}">Другие темы</a>${scored?`<button class="secondary" onclick="retrySkill('${resultSkill}')">Повторить</button>`:`<button class="secondary" onclick="go('${resultSkill}')">Вернуться к ответу</button>`}
       <a class="secondary" href="exam.html?examLevel=${level}">Проверить другой навык</a></div>`;
   };
   const writingTask=prepTopic?.skill==='writing'?prepTopic.task:writingTasks[(checkTopic||1)-1]||writingTasks[0];
   const writingTemplate=writingTask.template;
   const previousTemplate='Κατά τη γνώμη μου, …. Από τη μία πλευρά, …. Από την άλλη πλευρά, …. Επίσης, …. Συμπερασματικά, ….';
   const greekKeys='α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ ς τ υ φ χ ψ ω ά έ ή ί ό ύ ώ ϊ ϋ ΐ ΰ , . ;'.split(' ');
   writing=()=>`<span class="quest-tag">${level.toUpperCase()} · ПИСЬМО</span>${timerHTML()}<h2>${E(writingTask.format)}</h2>
      <p class="check-lead">${level==='b1'?'Дополни начала абзацев.':'Напиши короткий абзац по-гречески.'}</p>
      <p lang="el" class="exam-passage">${E(writingTask.prompt)}</p>
      <label for="writingDraft">Твой ответ</label><textarea id="writingDraft" rows="${level==='b1'?10:6}" lang="el" oninput="writeDraft(this.value)">${E(state.drafts.writing===previousTemplate?writingTemplate:state.drafts.writing??writingTemplate)}</textarea>
      <details class="assessment-keyboard" open><summary>⌨ Греческая клавиатура</summary><div class="assessment-greek-keys" lang="el">${greekKeys.map(key=>`<button type="button" data-greek-key="${key}">${key}</button>`).join('')}<button type="button" data-greek-key="space" class="assessment-key-space" aria-label="Пробел">⎵</button><button type="button" data-greek-key="delete" aria-label="Удалить символ">⌫</button><button type="button" data-greek-key="shift" aria-label="Заглавные буквы" aria-pressed="false">⇧</button></div></details>
      <p class="footnote" id="writingStatus" role="status">Ответ сохраняется для дальнейшей проверки.</p><div class="actions"><button class="primary" data-save-writing>Сохранить ответ</button></div>`;
   view.addEventListener('pointerdown',event=>{if(event.target.closest('[data-greek-key]'))event.preventDefault();});
   view.addEventListener('click',event=>{
     const keyButton=event.target.closest('[data-greek-key]');
     const field=document.getElementById('writingDraft');
     if(!field)return;
     if(event.target.closest('[data-save-writing]')){
       if(!field.value.trim()||field.value===writingTemplate){document.getElementById('writingStatus').textContent=level==='b1'?'Дополни текст.':'Напиши свой ответ.';field.focus();return;}
       writeDraft(field.value);finishPractice('writing');return;
     }
     if(!keyButton)return;
     const key=keyButton.dataset.greekKey;
     const keyboard=keyButton.closest('.assessment-greek-keys');
     const shift=keyboard.querySelector('[data-greek-key="shift"]');
     if(key==='shift'){
       const upper=shift.getAttribute('aria-pressed')!=='true';shift.setAttribute('aria-pressed',String(upper));
       keyboard.querySelectorAll('button[data-greek-key]').forEach(button=>{if(greekKeys.includes(button.dataset.greekKey))button.textContent=upper?button.dataset.greekKey.toUpperCase():button.dataset.greekKey;});return;
     }
     const start=field.selectionStart,end=field.selectionEnd;
     if(key==='delete')field.setRangeText('',start===end?Math.max(0,start-1):start,end,'end');
     else field.setRangeText(key==='space'?' ':shift.getAttribute('aria-pressed')==='true'?key.toUpperCase():key,start,end,'end');
     writeDraft(field.value);field.focus({preventScroll:true});
   });
 }
 const oldSpeaking=speaking;speaking=()=>oldSpeaking()+(level==='b1'&&!letterSpeaking&&!briefAssessment?'<div class="quick-help" lang="el">Προσθέστε την προσωπική σας άποψη και ένα παράδειγμα από την εμπειρία σας. Εξηγήστε γιατί συμφωνείτε ή διαφωνείτε.</div>':'');
 function updateMeter(){const listening=screen==='listening',list=listening?listeningPacks:packs,answers=listening?state.listeningAnswers:state.answers,total=listening?listeningTotal:readingTotal,count=answered(list,answers),meter=document.getElementById('readingMeter'),text=document.getElementById('readingCount');if(meter){meter.setAttribute('aria-valuenow',count);meter.firstElementChild.style.width=Math.round(count/total*100)+'%';}if(text)text.textContent='Ответов: '+count+' / '+total;}
 view.addEventListener('change',ev=>{const el=ev.target;if(el.id==='immediateFeedback'){state.settings.immediate=el.checked;save();return;}const skill=screen==='reading'?'reading':'listening',list=skill==='reading'?packs:listeningPacks,answers=skill==='reading'?state.answers:state.listeningAnswers;if(el.dataset.taskAnswer){answers[el.dataset.taskAnswer]=el.value;save();updateMeter();}if(el.dataset.fragmentPack){const p=list.find(p=>'quick-'+p.id===el.dataset.fragmentPack);if(p){if(!T.assignFragment(p,answers,Number(el.dataset.fragment),el.value)){el.setCustomValidity('Введи номер пропуска из текста.');el.reportValidity();return;}el.setCustomValidity('');save();render();}}});
 view.addEventListener('input',ev=>{const el=ev.target;if(el.dataset.taskAnswer&&el.type!=='radio'){const answers=screen==='reading'?state.answers:state.listeningAnswers;answers[el.dataset.taskAnswer]=el.value;save();}});
 view.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.quickLevel){if(recorder?.state==='recording')return;pauseTimer();location.href='assessment.html?level='+b.dataset.quickLevel+(briefAssessment?'&brief=1':'');}if(b.dataset.quickCheck){const skill=b.dataset.quickCheck,p=(skill==='reading'?packs:listeningPacks)[part];state.checked[skill+':'+p.id]=true;state.assisted[skill]=true;save();render();}});
 document.addEventListener('mouseup',()=>{if(!['reading','writing','result'].includes(screen))return;const selection=window.getSelection(),text=selection?.toString().trim();if(!text||text.length>100||!selection.anchorNode?.parentElement?.closest('.exam-passage,.exam-adverts'))return;showTranslation(text);});
 async function showTranslation(text){const box=document.getElementById('quickTranslation');if(!box)return;const token=++translationToken;state.assisted.reading=true;save();box.hidden=false;box.textContent='Перевод: '+text+'…';const key=T.normalize(text);let translated=window.EXAM_GLOSSARY?.[key];if(!translated){try{const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=el&tl='+(assessmentLang==='en'?'en':'ru')+'&dt=t&q='+encodeURIComponent(text));if(r.ok){const data=await r.json();translated=data[0].map(x=>x[0]).join('');}}catch{}}if(token!==translationToken)return;box.textContent=translated?text+' — '+translated:'Не удалось получить перевод. ';if(!translated){const a=document.createElement('a');a.textContent='Открыть перевод';a.href='https://translate.google.com/?sl=el&tl=ru&text='+encodeURIComponent(text)+'&op=translate';a.target='_blank';a.rel='noopener';box.append(a);}}
 // Override the first render after loading both data sets; no exam audio is prefetched.
 document.body.classList.add('quick-check-page');
 if(briefAssessment)document.body.classList.add('brief-skill-check');
 updateAssessmentLanguage();
 if(prepTopic){
   const updatePrepHeading=updateAssessmentLanguage;
   updateAssessmentLanguage=()=>{updatePrepHeading();document.querySelector('.check-back').href=prepLink+'&prepStep=practice';document.querySelector('.check-back').textContent='← К уроку';document.querySelector('.check-page>.eyebrow').textContent='B1 · ПОДГОТОВКА';document.querySelector('.check-page>h1').textContent=prepTopic.title;document.querySelector('.check-page>.check-lead').textContent='';document.title=prepTopic.title+' · GreekMaster';};
   const oldNav=testNav;testNav=(total,skill)=>oldNav(total,skill).replace(`<button class="secondary" onclick="go('home')">К навыкам</button>`,`<a class="secondary" href="${prepLink}&prepStep=grammar">К уроку</a>`);
   updateAssessmentLanguage();
 }
 render();
 const requestedSkill=new URLSearchParams(location.search).get('skill');
 if(!topicsOnly&&['reading','listening','writing','speaking'].includes(requestedSkill))go(requestedSkill);
})();
