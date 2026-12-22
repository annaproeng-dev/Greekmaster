/* Exam hub: original past papers and isolated, timed authored practice runs. */
window.ExamCenter=(()=>{
 const T=window.ExamTasks,E=T.esc,stages=['reading','listening','writing','speaking'];
 const labels={reading:'Чтение',listening:'Аудирование',writing:'Письмо',speaking:'Говорение'};
 const availableTopics = {
   a2: [
     ['Объявление о работе', 'reading', 'слова и формы глаголов'],
     ['Письмо о несчастном случае', 'writing', 'выражения из задания'],
     ['Прогноз погоды', 'reading', 'слова и формы глаголов', 2016]
   ],
   b1: [
     ['Безопасная поездка', 'reading', 'слова и формы глаголов'],
     ['Письмо о потерянном кошельке', 'writing', 'выражения из задания'],
     ['Школьный огород', 'reading', 'слова и формы глаголов', 2016]
   ]
 };
 const upcomingTopics = {
   a2: [
     ['Транспорт и объявления на вокзале', 'listening'],
     ['Бронирование номера', 'speaking'],
     ['Планы на выходные', 'writing'],
     ['Покупки и возврат товара', 'speaking'],
     ['У врача и в аптеке', 'speaking'],
     ['Еда и заказ в кафе', 'speaking'],
     ['Объявление об аренде квартиры', 'reading'],
     ['Район и дорога до дома', 'speaking'],
     ['Звонок и запись на приём', 'listening'],
     ['Приглашение на праздник', 'writing'],
     ['Объявление о языковых курсах', 'reading'],
     ['Расписание занятий', 'listening'],
     ['Рабочий день и обязанности', 'speaking'],
     ['Как я провёл лето', 'writing'],
     ['Семья и знакомство', 'speaking'],
     ['Хобби и свободное время', 'listening'],
     ['Письмо о потерянной вещи', 'writing']
   ],
   b1: []
 };
 let level=(new URLSearchParams(location.search).get('examLevel')||localStorage.getItem('greekStudyLevel'))==='b1'?'b1':'a2',variant=Math.min(3,Math.max(1,Number(new URLSearchParams(location.search).get('variant'))||1)),ownerKey='',store={},pastTest=null,pastSection='reading',pastPage=0;
 let player=null,playingId=null,recorder=null,stream=null,recordingKey=null,recordingURLs=new Map(),assetsPromise,prepTab=['speaking','years'].includes(new URLSearchParams(location.search).get('prep'))?new URLSearchParams(location.search).get('prep'):'skills',prepSkill=new URLSearchParams(location.search).get('prep')==='years'&&stages.includes(new URLSearchParams(location.search).get('lessonSkill'))?new URLSearchParams(location.search).get('lessonSkill'):null;
 function owner(){return typeof currentUser!=='undefined'&&currentUser?.id?currentUser.id:'guest';}
 function load(){const key='gm_exam_center_v1:'+owner();if(key===ownerKey)return;stopAudio();for(const link of recordingURLs.values())URL.revokeObjectURL(link);recordingURLs.clear();ownerKey=key;try{store=JSON.parse(localStorage.getItem(key))||{};}catch{store={};}store.runs ||= {};store.notes ||= {};}
 function save(){try{localStorage.setItem(ownerKey,JSON.stringify(store));}catch{}}
 function assets(){if(window.EXAM_TRAINING&&window.EXAM_LIBRARY)return Promise.resolve();return assetsPromise ||= Promise.all(['exam-training-data.js','exam-library.js'].map(src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src+'?v=20261203-1';s.onload=resolve;s.onerror=reject;document.head.append(s);}))).catch(e=>{assetsPromise=null;throw e;});}
 function levels(){return `<div class="exam-levels"><span>Уровень</span>${['a2','b1'].map(l=>`<button class="tool-btn" data-center="level" data-level="${l}" aria-pressed="${l===level}">${l.toUpperCase()}</button>`).join('')}</div>`;}
 function header(title){return `<div class="exam-toolbar"><button class="tool-btn" data-center="hub">← Экзамен</button></div><div class="exam-heading"><div><p class="exam-eyebrow">ГРЕЧЕСКИЙ · ${level.toUpperCase()}</p><h1>${title}</h1></div></div>`;}
 function readLocal(key){
   try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
 }
 function readinessEvidence(){
   load();
   const evidence = {};
   const scores = { reading: [], listening: [] };
   const recordScore = (skill, correct, total, source, assisted = false) => {
     if (!Number.isFinite(correct) || !Number.isFinite(total) || total <= 0 || correct < 0 || correct > total) return;
     scores[skill].push({ correct, total, source, assisted });
   };
   const base = 'greekmaster_quick_assessment_v4_' + level;
   for (const [suffix, caption] of [['', 'Проверка навыка'], ['_brief', 'Мини-проверка'], ['_letter', 'Практика'],
     ...[1,2,3,4,5,6].map(n => ['_brief_topic'+n, 'Тематическая проверка'])]) {
     const results = readLocal(base + suffix).results || {};
     for (const skill of stages) {
       const r = results[skill];
       if (!r) continue;
       if (skill === 'reading' || skill === 'listening') {
         recordScore(skill, r.correct, r.total, caption, Boolean(r.assisted));
       } else if (!evidence[skill]) evidence[skill] = {saved:true, source:'Ответ сохранён · без оценки'};
     }
   }
   for (const result of ExamPractice.readingEvidence(level)) {
     recordScore('reading', result.correct, result.total, 'Задание ' + result.year);
   }
   const done = Object.entries(store.runs).filter(([id, run]) => id.startsWith(level + '-') && (run.status === 'done'||run.completedStages?.length||run.step>0));
   if (done.length && !window.EXAM_TRAINING && !assetsPromise) {
     assets().then(() => { if(examView==='home') renderExam(); }).catch(()=>{});
   }
   for (const [id, run] of done) {
     const mock = window.EXAM_TRAINING?.find(test => test.id === id);
     if (!mock) continue;
     for (const [skill, packs] of [['reading', mock.readings], ['listening', mock.listening]]) {
       if(run.status!=='done'&&!run.completedStages?.includes(skill)&&run.step<=stages.indexOf(skill))continue;
       const grade = T.score(packs, run.answers || {});
       recordScore(skill, grade.points, grade.max, 'Пробный экзамен');
     }
     if (Object.values(run.drafts || {}).some(text => String(text).trim())) evidence.writing ||= {saved:true,source:'Ответ сохранён · без оценки'};
     if (Object.values(run.recordings || {}).some(Boolean)) evidence.speaking ||= {saved:true,source:'Ответ сохранён · без оценки'};
   }
   for (const [skill, attempts] of Object.entries(scores)) {
     if (!attempts.length) continue;
     const independent = attempts.filter(attempt=>!attempt.assisted);
     const used = independent.length ? independent : attempts;
     const correct = used.reduce((sum, attempt)=>sum+attempt.correct,0);
     const total = used.reduce((sum, attempt)=>sum+attempt.total,0);
     const mock = used.some(attempt=>attempt.source==='Пробный экзамен');
     const count = used.length;
     const countText = count===1?'1 проверка':count<5?`${count} проверки`:`${count} проверок`;
     evidence[skill] = { score: Math.round(correct/total*100), source: `${mock?'С пробником':'Предварительно'} · ${countText}${independent.length?'':' · с подсказками'}` };
   }
   return evidence;
 }
 function readinessPanel(){
   const evidence = readinessEvidence();
   const brief = skill => `assessment.html?level=${level}&brief=1&topics=1&skill=${skill}`;
   const rows = stages.map(id => {
     const item = evidence[id];
     const score = item?.score;
     const checked = Number.isFinite(score);
     const state = checked ? (score >= 75 ? 'strong' : score >= 50 ? 'mid' : 'weak') : 'unknown';
     const result = checked ? `${score}% · ${item.source}` : `0% · ${item?.source || 'нет оценки'}`;
     return `<a class="exam-readiness-skill" href="${brief(id)}" data-status="${state}" aria-label="${labels[id]} · ${result}">
       <span>${labels[id]}</span><strong>${checked ? score : 0}%</strong>
       ${checked ? `<progress value="${score}" max="100" aria-label="${labels[id]}"></progress>` : ''}
       ${checked && item.source ? `<small>${item.source}</small>` : item?.saved ? '<small>Ответ сохранён</small>' : ''}</a>`;
   }).join('');
   return `<section class="exam-readiness exam-panel" aria-labelledby="readinessTitle">
     <h2 id="readinessTitle">Готовность к экзамену</h2>
     <div class="exam-readiness-grid">${rows}</div>
   </section>`;
 }
 function habitPanel(){
   const stats=window.courseHabit?.stats(typeof progress==='undefined'?{}:progress.activityDays);
   if(!stats)return '';
   const fire='<span class="exam-flame" aria-hidden="true">🔥</span>';
   return `<div class="exam-hub-habit" aria-label="Серия занятий">
     <div class="exam-habit-count">${fire}<strong>${E(courseHabit.daysLabel(stats.count))} подряд</strong></div>
     <div class="exam-habit-week">${stats.week.map(day=>`<div class="${day.active?'active':''} ${day.today?'today':''}" aria-label="${day.label}: ${day.active?'занятие выполнено':'нет занятия'}"><span>${day.label}</span><b>${day.active?fire:'○'}</b></div>`).join('')}</div>
   </div>`;
 }
 function hub(){
   return `<section class="exam-hub-hero">
     <div class="exam-hub-title-area">
       <div class="exam-hub-title"><h1>Экзамен</h1><span class="exam-level-tag">${level.toUpperCase()}</span></div>
       <button class="exam-hub-date" type="button" data-exam-calendar>📅 <span data-exam-hub-date>Указать дату экзамена</span><span aria-hidden="true">›</span></button>
     </div>
     ${habitPanel()}
   </section>
   <div class="exam-hub-grid">
     <article class="exam-center-card exam-hub-primary">
       <h2>Подготовка к экзамену</h2>
       <p>Лексика и задания по четырём навыкам.</p>
       <div class="exam-hub-action">
         <button type="button" class="fill-submit" data-center="past">Начать подготовку</button>
         <span class="exam-access-label exam-access-plus">Plus</span>
       </div>
     </article>
     ${readinessPanel()}
     <article class="exam-center-card">
       <h2>Пробный экзамен</h2>
       <p>Вариант на время с результатом после сдачи.</p>
       <div class="exam-hub-action">
         <button type="button" class="tool-btn" data-center="mock">Выбрать вариант</button>
         <span class="exam-access-label exam-access-plus">Plus</span>
       </div>
     </article>
     <article class="exam-center-card">
       <h2>Тесты прошлых лет</h2>
       <p>Оригинальные задания A2 и B1 по годам.</p>
       <div class="exam-hub-action"><a class="tool-btn" href="exam.html?module=past&examLevel=${level}&prep=years">Выбрать год</a></div>
     </article>
   </div>`;
 }

 function url(module,push=true){const u=new URL(location.href);if(module==='home')u.searchParams.delete('module');else u.searchParams.set('module',module);u.searchParams.delete('section');if(module!=='past'&&['vocabulary','timed-reading','letter','years','speaking','vocabulary-topics','topic','theme'].includes(u.searchParams.get('prep'))){for(const key of ['prep','skill','year','shortLesson','lessonSkill','topic','prepStep','from','paper','paperSkill','paperView','focus'])u.searchParams.delete(key);}u.searchParams.set('examLevel',level);if(module==='mock')u.searchParams.set('variant',variant);else u.searchParams.delete('variant');history[push?'pushState':'replaceState']({},'',u);updateRail(module);}
 function updateRail(module){document.querySelectorAll('#preview-learning-nav a').forEach(a=>{const u=new URL(a.href),active=module==='grammar'?u.hash==='#/lessons':u.pathname==='/exam.html'&&u.searchParams.get('module')!=='grammar';if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
 async function open(module,push=true){if(module!=='mock')stopAudio();if(module==='home'){examHome();return;}examView=module;url(module,push);renderExam();try{await assets();if(examView===module)renderExam();}catch{if(examView===module)document.getElementById('examRoot').innerHTML=header('Не удалось загрузить задания')+'<button class="tool-btn" data-center="retry">Попробовать ещё раз</button>';}window.scrollTo(0,0);}
 function loading(){if(!window.EXAM_TRAINING||!window.EXAM_LIBRARY){assets().then(()=>{if(['past','mock'].includes(examView))renderExam();}).catch(()=>{document.getElementById('examRoot').innerHTML=header('Не удалось загрузить задания')+'<button class="tool-btn" data-center="retry">Попробовать ещё раз</button>';});return true;}return false;}
 const themes=window.B1_PREP_THEMES||[];
 const themeURL=(topic,skill='all')=>`exam.html?module=past&examLevel=b1&prep=theme&topic=${topic.id}${stages.includes(skill)?'&focus='+skill:''}${new URLSearchParams(location.search).get('from')==='lessons'?'&from=lessons':''}`;
 const themeResult=(topic,skill)=>{const entry=topic.tasksBySkill[skill],result=readLocal('greekmaster_quick_assessment_v4_b1_brief_prep_'+(entry?.source||topic.id)).results?.[skill];return result&&entry.task.packs&&result.total!==entry.task.packs.reduce((n,p)=>n+p.questions.length,0)?null:result;};
 function themeCatalog(){
   const selected=new URLSearchParams(location.search).get('lessonSkill'),skill=stages.includes(selected)?selected:'all';
   const filters=['all',...stages].map(id=>`<option value="${id}" ${skill===id?'selected':''}>${labels[id]||'Все навыки'}</option>`).join('');
   const freeLessons=availableTopics.b1.filter(([,id])=>skill==='all'||id===skill).map(([title,id,,year=2015])=>`<a class="exam-panel exam-prep-topic theme-free-card" href="${ExamStart.lesson('b1',id,year)}"><span class="theme-lesson-copy"><strong>${E(title)}</strong><small>${labels[id]} · карточки и задание</small></span><span class="theme-lesson-end"><span class="exam-access-label exam-access-demo">Бесплатно</span><span class="theme-lesson-arrow" aria-hidden="true">›</span></span></a>`).join('');
   return `<section class="prep-theme-catalog theme-catalog-b1"><a class="theme-catalog-back" href="exam.html?examLevel=b1">← Экзамен</a><div class="theme-catalog-head"><h1>Подготовка B1</h1><select aria-label="Навык" data-theme-filter>${filters}</select></div>${freeLessons?`<h2 class="theme-list-heading">Бесплатные уроки</h2><div class="theme-free-list">${freeLessons}</div><h2 class="theme-list-heading">Тематические уроки</h2>`:''}<ol class="exam-prep-topic-list theme-lesson-list">${themes.filter(t=>!t.hiddenFromCatalogue).map((t,index)=>{
     const done=stages.filter(id=>themeResult(t,id)).length;
     const number=t.sourceLesson||index+1;
     const taskCount=skill==='all'?4:t.tasksBySkill[skill].task.packs?.length||1;
     const countLabel=taskCount===1?'задание':taskCount<5?'задания':'заданий';
     const detail=skill==='all'?(done?`Пройдено ${done} из 4 навыков`:'4 навыка · словарь и практика'):`${labels[skill]} · ${taskCount} ${countLabel}${themeResult(t,skill)?' · выполнено':''}`;
     return `<li><a class="exam-panel exam-prep-topic theme-lesson-card" href="${themeURL(t,skill)}"><span class="theme-lesson-number"><small>Урок</small><strong>${number}</strong></span><span class="theme-lesson-copy"><strong>${E(t.title)}</strong><small>${E(detail)}</small></span><span class="theme-lesson-end"><span class="exam-access-label exam-access-plus">Plus</span><span class="theme-lesson-arrow" aria-hidden="true">›</span></span></a></li>`;
   }).join('')}</ol></section>`;
 }
 function renderTheme(topic,params){
   const focus=stages.includes(params.get('focus'))?params.get('focus'):'all',from=params.get('from');
   const back=from==='lessons'?'/#/lessons':ExamStart.preparation('b1')+(focus==='all'?'':'&lessonSkill='+focus);
   const options=['all',...stages].map(id=>`<option value="${E(themeURL(topic,id))}" ${id===focus?'selected':''}>${labels[id]||'Все навыки'}</option>`).join('');
   const head=`<header class="theme-page-head"><div class="theme-page-toolbar"><a class="theme-catalog-back" href="${back}">← К урокам</a><span class="theme-page-number">Урок ${topic.sourceLesson}</span></div><h1>${E(topic.title)}</h1><label class="theme-page-skill"><span>Навык</span><select data-lesson-focus aria-label="Навык">${options}</select></label></header>`;
   if(B1PrepAccess.status===null){B1PrepAccess.check().then(()=>{if(new URLSearchParams(location.search).get('topic')===topic.id)renderExam();});return head+'<p>Проверяем доступ…</p>';}
   if(!B1PrepAccess.status)return head+`<section class="exam-panel"><h2>Подготовка с Plus</h2><a class="fill-submit" href="/pricing">Подключить Plus</a></section>`;
   const skills=focus==='all'?stages:[focus],key='gm_b1_prep_grammar:'+owner()+':'+topic.id;
   const cards=`home.html?level=b1${focus==='all'?'':'&focus='+focus}${from==='lessons'?'&from=lessons':''}#/cards/exam/${topic.id}`;
   const taskURL=id=>`assessment.html?level=b1&brief=1&skill=${id}&prepTopic=${topic.id}${focus==='all'?'':'&focus='+focus}${from==='lessons'?'&from=lessons':''}`;
   const blocks=[...(topic.lexicalPractice||[]),...(topic.grammar.length?[{id:'grammar',title:'Формы в контексте',questions:topic.grammar}]:[])];
   const questionCount=blocks.reduce((sum,block)=>sum+block.questions.length,0);
   const cardLabel={one:'карточка',few:'карточки',many:'карточек',other:'карточек'}[new Intl.PluralRules('ru').select(topic.words.length)];
   const drill=focus==='all'?'':`<details class="b1-prep-block theme-drill theme-step-details" ${lastCheckedPrepBlock.startsWith(topic.id+':')?'open':''}><summary class="theme-step-card"><span class="theme-step-number">2</span><span class="theme-step-copy"><strong>Короткие упражнения</strong><small>${questionCount} вопросов</small></span><span class="theme-step-chevron" aria-hidden="true">›</span></summary>${blocks.map(block=>{
     const suffix=block.id==='grammar'?'':':'+block.id,saved=readLocal(key+suffix),pack={id:topic.id+'-'+block.id,kind:'choice',questions:block.questions};
     return `<form data-b1-prep-grammar="${topic.id}" data-block="${block.id}"><h3>${E(block.title)}</h3>${T.controls(pack,saved.answers||{},{checked:!!saved.checked})}<p role="status">${saved.checked?T.score([pack],saved.answers||{}).correct+' из '+block.questions.length+' верно':''}</p><button class="tool-btn" type="submit">Проверить</button></form>`;
   }).join('')}</details>`;
   const tasks=skills.map(id=>{
     const task=topic.tasksBySkill[id].task,result=themeResult(topic,id),detail=id==='reading'&&task.packs?task.packs.length+' задания · '+task.packs.reduce((n,p)=>n+p.questions.length,0)+' вопросов':id==='reading'||id==='listening'?task.title:id==='writing'?'Короткий письменный ответ':'Устный ответ';
     return `<a class="exam-panel exam-prep-topic theme-task theme-step-card" href="${focus==='all'?themeURL(topic,id):taskURL(id)}"><span class="theme-step-number">${focus==='all'?({reading:'📖',listening:'🎧',writing:'✍',speaking:'💬'})[id]:'3'}</span><span class="theme-step-copy"><strong>${labels[id]}</strong><small>${E(detail)}${result?' · выполнено':''}</small></span><span class="theme-step-chevron" aria-hidden="true">›</span></a>`;
   }).join('');
   const extra=(topic.additional||[]).filter(id=>focus==='all'||extraB1.find(t=>t.id===id)?.skill===focus).map(id=>{const t=extraB1.find(x=>x.id===id);return t?`<a class="theme-demo" href="${prepHref(t)}">${E(t.title)}</a>`:'';}).join('')+(topic.additionalThemes||[]).map(id=>{const t=themes.find(x=>x.id===id);return t?`<a class="theme-demo" href="${themeURL(t,focus)}">Учёба и языковые курсы</a>`:'';}).join('');
   const originals=(topic.originals||[]).filter(o=>focus==='all'||o.skill===focus).map(o=>`<a class="theme-demo" href="${ExamPractice.href('b1',o.skill,o.year)}">КЕГ ${o.year} · ${E(o.title)}</a>`).join('');
   const catalogue=themes.filter(t=>!t.hiddenFromCatalogue),next=catalogue[catalogue.indexOf(topic)+1];
   return `<section class="prep-theme-page">${head}<div class="theme-step-list">${focus==='all'?'':`<a class="exam-panel theme-step-card" href="${cards}"><span class="theme-step-number">1</span><span class="theme-step-copy"><strong>Карточки лексики</strong><small>${topic.words.length} ${cardLabel}</small></span><span class="theme-step-chevron" aria-hidden="true">›</span></a>${drill}`}<div class="theme-task-list">${tasks}</div></div>${extra?`<details class="theme-extras"><summary>Ещё задания по теме</summary>${extra}</details>`:''}${originals?`<details class="theme-extras"><summary>Задания КЕГ</summary>${originals}</details>`:''}${focus!=='all'&&themeResult(topic,focus)&&next?`<a class="fill-submit" href="${themeURL(next,focus)}">Следующий урок →</a>`:''}</section>`;
 }
 document.addEventListener('change',event=>{if(event.target.matches('[data-theme-filter]'))location.href=ExamStart.preparation(level)+(event.target.value==='all'?'':'&lessonSkill='+event.target.value);else if(event.target.matches('[data-lesson-focus]'))location.href=event.target.value;});
 const extraB1=window.B1_EXAM_PREP||[];
 const prepHref=(topic,step='words',from='')=>`exam.html?module=past&examLevel=b1&prep=topic&topic=${topic.id}&prepStep=${step}${from==='lessons'?'&from=lessons':''}`;
 const prepResult=(topic,skill=topic.skill)=>readLocal('greekmaster_quick_assessment_v4_b1_brief_prep_'+topic.id).results?.[skill];
 let lastCheckedPrepBlock='';
 const plusBadge='<span class="exam-access-label exam-access-plus">Plus</span>';
 function extraTopicList(skillFilter='all',vocabulary=false){
   return level==='b1'?extraB1.filter(t=>skillFilter==='all'||t.skill===skillFilter||(skillFilter==='speaking'&&t.speakingTask)).map(t=>`<li><a class="exam-panel exam-prep-topic" href="${prepHref(t)}"><span><strong>${E(t.title)}</strong><small>${labels[t.skill]}${t.speakingTask?' · Говорение':''} · ${vocabulary?t.words.length+' слов и выражений':(prepResult(t)&&(!t.speakingTask||prepResult(t,'speaking'))?'Задание выполнено':t.minutes||'10–15 мин')}</small></span>${plusBadge}</a></li>`).join(''):'';
 }
 function renderB1Topic(topic,params){
   const from=params.get('from'),step=['words','grammar','practice','result'].includes(params.get('prepStep'))?params.get('prepStep'):'words';
   const steps=[['words','Карточки'],['grammar','Закрепление'],['practice','Задание'],['result','Результат']];
   const key='gm_b1_prep_grammar:'+owner()+':'+topic.id,grammar=readLocal(key),result=prepResult(topic),spoken=topic.speakingTask?prepResult(topic,'speaking'):null;
   const back=from==='lessons'?'/#/lessons':ExamStart.preparation('b1')+'&lessonSkill='+topic.skill;
   const head=`<div class="exam-prep-heading"><a class="tool-btn" href="${back}">← К урокам</a><p class="exam-note">B1 · ${labels[topic.skill]} · ${plusBadge}</p><h1>${E(topic.title)}</h1></div>`;
   if(B1PrepAccess.status===null){B1PrepAccess.check().then(()=>{if(new URLSearchParams(location.search).get('topic')===topic.id)renderExam();});return head+'<p class="exam-note">Проверяем доступ…</p>';}
   if(!B1PrepAccess.status)return head+`<section class="exam-panel"><h2>Подготовка с Plus</h2><p>Карточки, упражнения и экзаменационная практика по теме.</p><div class="exam-stage-finish"><a class="fill-submit" href="/pricing">Подключить Plus</a><a class="tool-btn" href="${ExamStart.lesson('b1','reading',2015)}">Бесплатное демо</a></div></section>`;
   const nav=steps.map(([id,label])=>`<a class="tool-btn" href="${prepHref(topic,id,from)}" ${id===step?'aria-current="true"':''}>${label}</a>`).join('');
   const next=(id,label)=>`<a class="fill-submit" href="${prepHref(topic,id,from)}">${label}</a>`;
   const taskURL=skill=>`assessment.html?level=b1&brief=1&skill=${skill}&prepTopic=${topic.id}${from==='lessons'?'&from=lessons':''}`;
   const cardURL=`home.html?level=b1${from==='lessons'?'&from=lessons':''}#/cards/exam/${topic.id}`;
   let content='';
   if(step==='words'){
     content=`<h2>Ключевая лексика</h2><p class="exam-note">${topic.words.length} слов и выражений для этой экзаменационной темы.</p>${topic.speakingTask?`<div class="exam-passage" lang="el">${E(topic.speakingTask.questions[0])}</div>`:''}<div class="exam-stage-finish"><a class="fill-submit" href="${cardURL}">Учить карточки</a>${next('grammar','К упражнениям →')}</div><details class="b1-prep-word-list"><summary>Список слов и выражений</summary><ul>${topic.words.map(w=>`<li><strong lang="el">${E(w.greek)}</strong><span>${E(w.russian)}</span></li>`).join('')}</ul></details>`;
   }else if(step==='grammar'){
     const blocks=[{id:'grammar',title:'Грамматика темы',questions:topic.grammar},...(topic.lexicalPractice||[])];
     content=`<h2>Закрепи выражения</h2>${blocks.map((block,i)=>{
       const saved=i===0?grammar:readLocal(key+':'+block.id),pack={id:topic.id+'-'+block.id,kind:'choice',questions:block.questions};
       const answers=saved.answers||{},done=!!saved.checked,score=T.score([pack],answers);
       return `<details class="b1-prep-block" ${i===0||lastCheckedPrepBlock===topic.id+':'+block.id||(!done&&blocks.slice(0,i).every((b,j)=>j===0?grammar.checked:readLocal(key+':'+b.id).checked))?'open':''}><summary><strong>${E(block.title)}</strong><span>${done?score.correct+'/'+score.total:block.questions.length+' задания'}</span></summary>${i===0?`<p class="exam-passage">${E(topic.rule)}</p>`:''}<form data-b1-prep-grammar="${topic.id}" data-block="${block.id}">${T.controls(pack,answers,{checked:done})}<p role="status">${done?score.correct+' из '+score.total+' верно':''}</p><button class="tool-btn" type="submit">Проверить</button></form></details>`;
     }).join('')}<div class="exam-stage-finish">${next('practice','К экзаменационному заданию →')}</div>`;
   }else if(step==='practice'){
     const strategies={reading:'Сначала прочитай вопросы. Найди ключевые слова и ищи их синонимы в тексте. Проверь смысл всей фразы перед выбором.',listening:'Сначала прочитай варианты. При первом прослушивании пойми ситуацию, при повторном проверь время, место и детали.',writing:'Выдели адресата, цель и все пункты задания. Составь начало, основную часть и заключение.',speaking:'Выдели главный вопрос. Дай прямой ответ, добавь две причины или примера и короткий вывод.'};
     const instruction={reading:topic.task.kind==='gap-choice'?'Вставь подходящие слова и фразы в текст.':'Прочитай текст и выбери ответы.',listening:'Прослушай запись и ответь на вопросы.',writing:'Дополни письмо готовыми выражениями. После сохранения сравни с примером.',speaking:'Запиши ответ и сравни с примером.'}[topic.skill];
     content=`<h2>${labels[topic.skill]}</h2><p>${instruction}</p><details class="b1-prep-block" open><summary>Как быстро решить задание</summary><p>${strategies[topic.skill]}</p></details><div class="exam-stage-finish"><a class="fill-submit" href="${taskURL(topic.skill)}">${result?'Повторить задание':'Начать задание'}</a></div>${topic.speakingTask?`<div class="b1-prep-speaking"><h2>Говорение</h2><p lang="el">${E(topic.speakingTask.questions[0])}</p><p class="exam-note">Составь ответ за 1–2 минуты. Используй лексику и опорные выражения.</p><a class="fill-submit" href="${taskURL('speaking')}">${spoken?'Повторить устный ответ':'Наговорить ответ'}</a></div>`:''}`;
   }else{
     const index=extraB1.indexOf(topic),following=extraB1.slice(index+1).find(t=>t.skill===topic.skill)||extraB1[index+1],finished=result&&(!topic.speakingTask||spoken);
     const scored=result&&Number.isFinite(result.correct)&&result.total>0;
     content=`<h2>${finished?'Отлично! Урок пройден':'Продолжи урок'}</h2>${result?`<p class="exam-passage">${scored?result.correct+' из '+result.total+' правильных ответов': 'Ответ сохранён. Можно сравнить с примером.'}</p>`:'<p>Выполни задание, чтобы увидеть результат.</p>'}${topic.speakingTask?`<p>${spoken?'Устный ответ сохранён':'Осталось записать устный ответ'}</p>`:''}
       <div class="exam-stage-finish">${finished?`<a class="tool-btn" href="${taskURL(topic.skill)}">Повторить задание</a>${following?`<a class="fill-submit" href="${prepHref(following,'words',from)}">Следующий урок →</a>`:''}`:next('practice','К заданию')}</div><p><a class="tool-btn" href="${back}">Ко всем урокам</a></p>`;
   }
   return head+`<nav class="exam-lesson-filters b1-prep-navigation" aria-label="Шаги урока">${nav}</nav><section class="exam-panel b1-prep-content">${content}</section>`;
 }
 document.addEventListener('submit',event=>{
   const form=event.target.closest('form[data-b1-prep-grammar]');if(!form)return;event.preventDefault();
   const topic=[...extraB1,...themes].find(t=>t.id===form.dataset.b1PrepGrammar);if(!topic)return;
   const block=form.dataset.block==='grammar'?{id:'grammar',questions:topic.grammar}:topic.lexicalPractice?.find(b=>b.id===form.dataset.block);
   if(!block)return;
   const answers=Object.fromEntries(new FormData(form));
   if(block.questions.some(q=>!answers[q.id])){form.querySelector('[role=status]').textContent='Ответь на все вопросы.';return;}
   const suffix=block.id==='grammar'?'':':'+block.id;
   localStorage.setItem('gm_b1_prep_grammar:'+owner()+':'+topic.id+suffix,JSON.stringify({answers,checked:true}));
   window.courseHabit?.record(`exam:${topic.id}:${block.id}`);
   lastCheckedPrepBlock=topic.id+':'+block.id;
   renderExam();
 });
 function prepLessons(){
   if(level==='b1')return themeCatalog();
   const selected=new URLSearchParams(location.search).get('lessonSkill'),skill=stages.includes(selected)?selected:'all';
   const filters=['all',...stages].map(id=>`<option value="${id}" ${skill===id?'selected':''}>${labels[id]||'Все навыки'}</option>`).join('');
   const show=t=>skill==='all'||t[1]===skill;
   const ready=availableTopics.a2.filter(show).map(([title,id,detail,year=2015])=>`<li><a class="exam-panel exam-prep-topic" href="${ExamStart.lesson('a2',id,year)}"><span><strong>${E(title)}</strong><small>${labels[id]} · задания</small></span><span aria-hidden="true">→</span></a></li>`).join('');
   const upcoming=upcomingTopics.a2.filter(show).map(([title,id])=>`<li class="exam-panel exam-prep-topic"><span><strong>${E(title)}</strong><small>${labels[id]}</small></span><span class="exam-note">Скоро</span></li>`).join('');
   return `<section class="prep-theme-catalog"><a class="tool-btn" href="exam.html?examLevel=a2">← Экзамен</a><div class="theme-catalog-head"><h1>Подготовка A2</h1><select aria-label="Навык" data-theme-filter>${filters}</select></div><ul class="exam-prep-topic-list">${ready}</ul>${upcoming?`<details class="theme-extras"><summary>Темы в разработке</summary><ul class="exam-prep-topic-list">${upcoming}</ul></details>`:''}</section>`;
 }

 const paperSectionNames={reading:'Κατανόηση γραπτού λόγου',listening:'Κατανόηση προφορικού λόγου',writing:'Παραγωγή γραπτού λόγου',speaking:'Παραγωγή προφορικού λόγου'};
 function paperURL(test,skill='reading',started=false){return `exam.html?module=past&examLevel=${test.level}&prep=years&paper=${test.id}&paperSkill=${skill}${started?'&paperView=tasks':''}`;}
 function paperMinutes(test,skill){return {reading:test.level==='a2'?30:40,listening:25,writing:test.level==='a2'?45:55,speaking:12}[skill];}
 function paperCatalog(){
   const filters=['all',...stages].map(skill=>`<a class="tool-btn" href="exam.html?module=past&examLevel=${level}&prep=years${skill==='all'?'':'&lessonSkill='+skill}" aria-current="${(prepSkill||'all')===skill?'true':'false'}">${labels[skill]||'Все'}</a>`).join('');
   return header('Тесты прошлых лет')+levels()+`<p class="exam-note">2015–2018 · оригинальные материалы КЕГ · бесплатно</p><nav class="exam-lesson-filters" aria-label="Навыки">${filters}</nav><div class="paper-year-grid">${EXAM_LIBRARY.tests.filter(t=>t.level===level).map(t=>{
     const total=t.sections.reduce((sum,section)=>sum+paperMinutes(t,section.id),0);
     return `<article class="paper-year-card"><header><h2>${t.year}</h2><span>${t.level.toUpperCase()}</span></header><div class="paper-year-skills">${t.sections.filter(s=>!prepSkill||s.id===prepSkill).map(s=>`<a href="${paperURL(t,s.id)}"><strong>${labels[s.id]}</strong><span>${paperMinutes(t,s.id)} мин</span><span aria-hidden="true">›</span></a>`).join('')}</div><footer><small>${total} мин · 4 навыка</small><a class="fill-submit" href="${paperURL(t,prepSkill||'reading')}">Начать</a></footer></article>`;
   }).join('')}</div>`;
 }
 function paperClockHTML(deadline){
   const seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));
   return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
 }
 function paperDeadline(test,skill,restart=false){
   store.paperTimers ||= {};
   const key=test.id+':'+skill;
   if(restart||!store.paperTimers[key]){store.paperTimers[key]=Date.now()+paperMinutes(test,skill)*60000;save();}
   return store.paperTimers[key];
 }
 function paperWorkspace(test,skill,started,body=''){
   const section=test.sections.find(s=>s.id===skill);if(!section)return paperCatalog();
   store.paperTimers ||= {};
   const timerKey=test.id+':'+skill;
   if(started)paperDeadline(test,skill);
   const deadline=store.paperTimers[timerKey];
   const nav=test.sections.map(s=>`<a href="${paperURL(test,s.id)}" ${s.id===skill?'aria-current="page"':''}><strong>${labels[s.id]}</strong><small>${paperMinutes(test,s.id)} мин</small></a>`).join('');
   const heading=`<header class="paper-main-heading"><div><p class="exam-note">${test.level.toUpperCase()} · КЕГ ${test.year}</p><h1>${labels[skill]}</h1></div>${started&&deadline?`<span class="paper-clock" role="timer" data-paper-deadline="${deadline}">${paperClockHTML(deadline)}</span>`:''}</header>`;
   if(!started){
     body=`<section class="paper-intro exam-panel"><p lang="el" class="paper-greek-title">${paperSectionNames[skill]}</p><h2>${labels[skill]}</h2><div class="paper-intro-stats"><div><strong>${paperMinutes(test,skill)}</strong><small>минут</small></div><div><strong>${section.pages.length}</strong><small>страниц</small></div><div><strong>25</strong><small>баллов</small></div></div><a class="fill-submit" href="${paperURL(test,skill,true)}">${deadline?'Продолжить раздел':'Начать раздел'}</a></section>`;
   }else if(!body){
     const interactive=skill==='reading'&&[2015,2016].includes(test.year)||skill==='writing'&&test.year===2015;
     const taskLink=interactive?ExamPractice.href(test.level,skill,test.year)+'&from=past':'';
     const audio=section.audio.map((src,i)=>`<section class="exam-panel paper-audio"><h2>Запись ${section.audio.length>1?i+1:''}</h2><audio controls preload="none" src="${src}"></audio></section>`).join('');
     const pages=section.pages.map((page,i)=>{
       const key=test.id+':'+skill+':'+i;
       return `<article class="exam-panel paper-page-card"><div class="paper-page-title"><h2>Страница ${i+1}</h2><small>PDF · ${page.pdfPage}</small></div><a href="${page.image}" target="_blank" rel="noopener" aria-label="Открыть оригинал крупнее"><img class="past-page-image" loading="lazy" src="${page.image}" alt="${labels[skill]}, страница ${page.pdfPage}"></a><label class="paper-answer-label" for="paper-note-${i}">${skill==='writing'?'Твой текст':'Мои ответы'}</label><textarea class="paper-note" id="paper-note-${i}" data-past-note="${key}" lang="el" placeholder="${skill==='writing'?'Γράψτε εδώ…':'1 — …'}">${E(store.notes[key]||'')}</textarea><small class="exam-note" data-paper-save="${key}" role="status">${store.notes[key]?'Сохранено':''}</small></article>`;
     }).join('');
     body=`${interactive?`<section class="exam-panel paper-interactive"><h2>Задание 1</h2><p>Интерактивная версия · ${skill==='reading'?'с проверкой ответов':'письмо и самопроверка'}</p><a class="fill-submit" href="${taskLink}">Выполнить задание →</a></section>`:''}${audio}<section class="paper-originals"><h2>Оригинал раздела</h2><p class="exam-note">Отвечай в полях под страницами. Ответы сохраняются на устройстве.</p>${pages}</section>`;
   }else{
     body=`<div class="paper-original-link"><a class="tool-btn" href="${paperURL(test,skill,true)}">← Все задания раздела</a></div>`+body;
   }
   return `<div class="paper-workspace"><aside class="paper-sidebar"><a class="paper-back" href="exam.html?module=past&examLevel=${test.level}&prep=years">← К тестам</a><p class="paper-year-label">${test.year} · ${test.level.toUpperCase()}</p><nav aria-label="Разделы теста">${nav}</nav></aside><div class="paper-main">${heading}${body}</div></div>`;
 }
 setInterval(()=>{const timer=document.querySelector('[data-paper-deadline]');if(timer)timer.textContent=paperClockHTML(Number(timer.dataset.paperDeadline));},1000);
 function past(){load();if(loading())return header('Подготовка к экзамену')+'<div class="exam-center-loading" role="status">Загружаем каталог…</div>';
   const params=new URLSearchParams(location.search);
   if(level==='b1'&&params.get('prep')==='theme'){const theme=themes.find(t=>t.id===params.get('topic'));if(theme)return renderTheme(theme,params);}
   if(level==='b1'&&params.get('prep')==='topic'){const topic=extraB1.find(t=>t.id===params.get('topic'));if(topic)return renderB1Topic(topic,params);}
   if(params.get('prep')==='years'&&params.get('paper')){
     const test=EXAM_LIBRARY.tests.find(t=>t.id===params.get('paper')&&t.level===level);
     if(test)return paperWorkspace(test,stages.includes(params.get('paperSkill'))?params.get('paperSkill'):'reading',params.get('paperView')==='tasks');
   }
   const practice=ExamPractice.current(level);
   const toPreparation=`<p><a class="tool-btn" href="exam.html?module=past&examLevel=${level}">← Подготовка к экзамену</a></p>`;
   if(practice){
     if(params.get('from')==='past'){
       const test=EXAM_LIBRARY.tests.find(t=>t.id===practice.testId);
       if(test)return paperWorkspace(test,practice.section,true,`<div class="exam-guided-practice">${ExamPractice.render(practice,paperDeadline(test,practice.section))}</div>`);
     }
     return `<div class="exam-toolbar"><a class="tool-btn" href="${params.get('from')==='check'?`assessment.html?level=${level}&brief=1&topics=1&skill=reading`:ExamStart.preparation(level)}">${params.get('from')==='check'?'← К темам чтения':`← К урокам ${level.toUpperCase()}`}</a></div>
       <div class="exam-guided-practice">${ExamPractice.render(practice)}</div>`;
   }
   if(params.get('prep')==='vocabulary-topics'&&level==='b1')return themeCatalog();
   if(params.get('prep')==='vocabulary-topics'){
     const lessons = availableTopics[level].map(([title,skill,detail,year=2015]) => `<li><a class="exam-panel exam-prep-topic" href="${ExamVocabulary.href(level,skill,year)}">
       <span><strong>${E(title)}</strong><small>Слова, выражения и глаголы</small></span>${level==='b1'?'<span class="exam-access-label exam-access-demo">Бесплатно</span>':'<span aria-hidden="true">→</span>'}</a></li>`).join('');
     return header('Экзаменационная лексика')+levels()+toPreparation+`<ul class="exam-prep-topic-list">
       ${lessons}${extraTopicList('all',true)}`
       +upcomingTopics[level].map(([title])=>`<li class="exam-panel exam-prep-topic exam-prep-topic-upcoming"><strong>${E(title)}</strong><span class="exam-prep-topic-status">Скоро</span></li>`).join('')+'</ul>';
   }
   if(params.get('prep')==='vocabulary'){
     const shortLesson=params.get('shortLesson')==='1';
     const skill=['reading','writing'].includes(params.get('skill'))?params.get('skill'):null;
     const year=skill==='reading'&&params.get('year')==='2016'?2016:2015;
     const focus=skill?{testId:`${level}-${year}`,skill}:null;
     const vocabulary=ExamPractice.canRead({year})?ExamVocabulary.render(level,focus,shortLesson)
       :`<p>Лексика задания 2016 года доступна в Plus. <a href="${ExamVocabulary.href(level)}">Открыть демо 2015</a></p>`;
     return shortLesson && vocabulary.includes('exam-lesson-screen') ? vocabulary :
       `<div class="exam-toolbar"><a class="tool-btn" href="exam.html?module=past&examLevel=${level}&prep=vocabulary-topics">← К темам ${level.toUpperCase()}</a></div>`+vocabulary;
   }
   if(pastTest){const test=EXAM_LIBRARY.tests.find(t=>t.id===pastTest);if(!test){pastTest=null;return past();}const section=test.sections.find(s=>s.id===pastSection),page=section.pages[pastPage],key=`${test.id}:${pastSection}:${pastPage}`;return header(`${test.level.toUpperCase()} · ${test.year} · ${labels[pastSection]}`)+`<div class="exam-center-toolbar"><button class="tool-btn" data-center="past-list">← Тесты по годам</button><span class="exam-center-status">Оригинал · Κέντρο Ελληνικής Γλώσσας</span>${ExamVocabulary.taskLink(test,pastSection,page.pdfPage)}</div><div class="exam-stage-tabs">${test.sections.map(s=>`<button class="tool-btn ${s.id===pastSection?'active':''}" data-center="past-section" data-section="${s.id}">${labels[s.id]}</button>`).join('')}</div>${pastSection==='listening'?section.audio.map(src=>`<div class="exam-panel"><strong>Аудирование · ${test.level.toUpperCase()} · ${test.year}</strong><audio controls preload="none" src="${src}"></audio><p class="exam-note">Оригинальная запись из экзаменационного сборника.</p></div>`).join(''):''}<div class="past-page-controls"><button class="tool-btn" data-center="past-page" data-delta="-1" ${pastPage===0?'disabled':''}>← Назад</button><span>Страница ${pastPage+1} / ${section.pages.length}</span><button class="tool-btn" data-center="past-page" data-delta="1" ${pastPage===section.pages.length-1?'disabled':''}>Далее →</button></div><div class="past-page-layout"><a href="${page.image}" target="_blank" rel="noopener" aria-label="Открыть страницу крупнее"><img class="past-page-image" src="${page.image}" alt="${labels[pastSection]}, ${test.level.toUpperCase()}, ${test.year}, страница PDF ${page.pdfPage}"></a><aside class="exam-panel past-page-notes"><label for="pastNotes"><strong>Мои ответы и заметки</strong></label><p class="exam-note">Сохрани нумерацию из задания. Записи сохраняются на этом устройстве.</p><textarea id="pastNotes" data-past-note="${key}" lang="el" placeholder="1 — …&#10;2 — …">${E(store.notes[key]||'')}</textarea><p class="exam-center-status" role="status" id="pastSaved">${store.notes[key]?'Сохранено':''}</p><p class="exam-note">Автоматическая проверка оригинальных страниц пока не подключена.</p></aside></div>`;}
   const tabs=`<div class="exam-prep-tabs" role="group" aria-label="Способ подготовки"><button class="tool-btn" data-center="prep-tab" data-tab="skills">К урокам</button><button class="tool-btn" data-center="prep-tab" data-tab="catalog" aria-pressed="${prepTab==='catalog'||prepTab==='speaking'}">По навыкам</button><button class="tool-btn" data-center="prep-tab" data-tab="years" aria-pressed="${prepTab==='years'}">Тесты по годам</button>${prepTab!=='skills'?`<a class="tool-btn" href="${ExamVocabulary.href(level)}">Лексика и глаголы</a>`: ''}</div>`;
   if(prepTab==='speaking')return header('Подготовка к говорению')+levels()+tabs+`<p class="exam-lead">Выбери, что хочешь потренировать.</p>${level==='a2'?`<div class="exam-speaking-choices"><a href="exam.html?module=pictures"><img class="exam-speaking-preview" src="assets/phrases/topics/food.png" alt="Наша иллюстрация к описанию картинки"><h3>Наши картинки</h3><p>Авторская подборка A2: картинка, полезные слова, вопросы и пример описания с озвучкой.</p><span class="exam-skill-link">Тренировать описание →</span></a><a href="exam.html?module=speaking"><h3>Рассказ о себе и диалог</h3><p>Готовые темы и вопросы A2: повседневная жизнь, поездки, планы и личный опыт.</p><span class="exam-skill-link">Выбрать тему →</span></a></div>`:''}<div class="exam-center-banner"><div><h2>Говорение из прошлых экзаменов</h2><p>Оригинальные задания ${level.toUpperCase()} за 2015–2018 годы — отдельно от нашей подборки.</p></div><button class="tool-btn" data-center="speaking-years">Выбрать год →</button></div>`;
   if(prepTab==='skills')return prepLessons();
   if(prepTab==='catalog')return header('Задания по навыкам')+levels()+tabs+`<div class="exam-prep-skills">${stages.map(skill=>`<button class="exam-year-card" type="button" data-center="prep-skill" data-section="${skill}"><h2>${labels[skill]}</h2></button>`).join('')}</div>`;
   return paperCatalog();
 }
 function run(){load();return store.runs[level+'-'+variant];}
 function speakingPreparation(){pastTest=null;prepTab='speaking';prepSkill=null;open('past');}
 function exam(){return EXAM_TRAINING.find(e=>e.id===level+'-'+variant);}
 function limits(){return {reading:level==='a2'?30:40,listening:25,writing:level==='a2'?45:55,speaking:12};}
 function mockDuration(){
   const minutes=Object.values(limits()).reduce((total,part)=>total+part,0);
   return `${Math.floor(minutes/60)} ч ${minutes%60} мин`;
 }
 function mock(){load();if(loading())return header('Пробный экзамен')+'<div class="exam-center-loading" role="status">Загружаем варианты…</div>';const r=run();
   if(!r||r.status==='ready')return header('Пробный экзамен')+`<span class="exam-access-label exam-access-plus">👑 Plus</span>`+levels()+`<p class="exam-lead">Три авторских варианта по структуре сборника КЕГ 2015–2018.</p><div class="exam-center-grid">${EXAM_TRAINING.filter(e=>e.level===level).map(e=>`<article class="exam-center-card ${e.number===variant?'exam-selected-variant':''}"><p class="exam-eyebrow">${level.toUpperCase()}</p><h2>Вариант ${e.number}</h2><p>${mockDuration()}</p><button class="tool-btn" data-center="variant" data-variant="${e.number}" aria-pressed="${e.number===variant}">Выбрать</button></article>`).join('')}</div><div class="exam-panel"><h2>${level.toUpperCase()} · Вариант ${variant}</h2><p class="exam-note">Чтение — ${limits().reading} мин · Аудирование — 25 мин · Письмо — ${limits().writing} мин · Говорение — 12 мин.</p><p class="exam-note">Каждую запись можно прослушать дважды. Пауза не расходует попытку. Разбор доступен после завершения каждого раздела. При обновлении страницы время продолжает идти. Письмо и речь требуют отдельной оценки.</p><button class="fill-submit" data-center="start">Начать экзамен →</button></div>`;
   if(r.status==='done')return results(r);
   if(r.status==='review')return stageReview(r);
   const e=exam(),stage=stages[r.step],packs=stage==='reading'?e.readings:e.listening;
   const instruction=(p)=>stage==='listening'?(p.kind==='input'?'Ακούστε την ηχογράφηση και συμπληρώστε τις πληροφορίες.':p.kind==='tf'?'Ακούστε και σημειώστε Σωστό ή Λάθος.':'Ακούστε την ηχογράφηση και επιλέξτε τη σωστή απάντηση.'):(p.kind==='fragment'?'Διαβάστε το κείμενο και συμπληρώστε τα κενά.':p.kind==='tf'?'Διαβάστε και σημειώστε Σωστό ή Λάθος.':'Διαβάστε και επιλέξτε τη σωστή απάντηση για κάθε ερώτηση.');
   let body='';if(stage==='reading'||stage==='listening')body=packs.map((p,i)=>`<section class="exam-block"><div class="exam-mock-task-head"><span>Задание ${i+1}</span><span>${T.score([p],{}).max} баллов</span></div><h2 lang="el">${E(p.title)}</h2><p class="exam-mock-instruction" lang="el">${instruction(p)}</p>${stage==='reading'?T.text(p):audio(p,r)}${T.controls(p,r.answers,{prefix:stage+'-'})}</section>`).join('');
   if(stage==='writing')body=e.writing.map((p,i)=>`<section class="exam-block"><h2 lang="el">${i+1}. ${E(p.title)}</h2><p class="exam-passage" lang="el">${E(p.prompt)}</p><label for="draft-${p.id}">Твой текст</label><textarea class="exam-full-draft" id="draft-${p.id}" lang="el" data-run-draft="${p.id}" maxlength="20000">${E(r.drafts[p.id]||'')}</textarea><p class="exam-center-status" id="words-${p.id}">Слов: ${wordCount(r.drafts[p.id]||'')} · ориентир ${p.words}</p></section>`).join('');
   if(stage==='speaking')body=speakingSection(e,r);
   return header(`Пробный экзамен · Вариант ${variant}`)+`<div class="exam-mock-view"><div class="exam-center-toolbar"><span>${level.toUpperCase()} · ${labels[stage]}</span><span class="exam-strict-clock" id="strictClock" role="timer">${clock(r)}</span></div><div class="exam-stage-tabs">${stages.map((s,i)=>`<span class="${i===r.step?'active':''}">${i+1}. ${labels[s]}</span>`).join('')}</div>${r.expiredStage?'<p class="exam-empty-note">Время предыдущего раздела закончилось. Ответы сохранены, открыт следующий раздел.</p>':''}${body}<p id="mockStatus" role="status"></p><div class="exam-stage-finish"><button class="tool-btn" data-center="leave">Выйти и продолжить позже</button><button class="fill-submit" data-center="finish-stage">${stage==='speaking'?'Завершить говорение':'Завершить раздел →'}</button></div><p class="exam-center-status">Пропущенные задания засчитываются как невыполненные. Время продолжает идти и после выхода.</p></div>`;
 }
 function wordCount(s){return (s.match(/[\p{L}\p{N}]+/gu)||[]).length;}
 function clock(r){const seconds=Math.max(0,Math.ceil((r.deadline-Date.now())/1000));return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}
 function start(){if(!['127.0.0.1','localhost'].includes(location.hostname)&&window.Subscriptions&&!Subscriptions.require())return;load();store.runs[level+'-'+variant]={version:1,status:'active',step:0,answers:{},drafts:{},plays:{},recordings:{},startedAt:Date.now(),deadline:Date.now()+limits().reading*60000};save();renderExam();}
 function stopAudio(){if(player){player.pause();player=null;}playingId=null;}
 function audioTime(seconds){return Number.isFinite(seconds)?`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`:'0:00';}
 function audio(p,r){
   const count=r.plays[p.id]||0,active=playingId===p.id&&player,paused=active&&player.paused;
   const duration=active&&Number.isFinite(player.duration)?player.duration:0,position=active?player.currentTime:0;
   return `<div class="exam-audio-line exam-mock-player"><button class="tool-btn exam-player-toggle" data-center="play" data-audio="${p.id}" ${!active&&(count>=2||playingId)?'disabled':''} aria-label="${active&&!paused?'Пауза':active?'Продолжить':'Воспроизвести'}">${active&&!paused?'Ⅱ Пауза':active?'▶ Продолжить':'▶ Послушать'}</button><div class="exam-player-timeline"><progress data-audio-progress="${p.id}" value="${position}" max="${duration||1}" aria-label="Прогресс записи"></progress><div class="exam-player-time"><span data-audio-position="${p.id}">${audioTime(position)}</span><span data-audio-duration="${p.id}">${duration?audioTime(duration):'—:—'}</span></div></div><span class="exam-center-status" data-play-count="${p.id}">${count} / 2 прослушивания</span></div>`;
 }
 function updateAudioProgress(id,a){
   const progress=document.querySelector(`[data-audio-progress="${id}"]`),position=document.querySelector(`[data-audio-position="${id}"]`),duration=document.querySelector(`[data-audio-duration="${id}"]`);
   if(progress){progress.max=Number.isFinite(a.duration)?a.duration:1;progress.value=a.currentTime;}
   if(position)position.textContent=audioTime(a.currentTime);
   if(duration)duration.textContent=Number.isFinite(a.duration)?audioTime(a.duration):'—:—';
 }
 async function play(id){
   const r=run(),p=exam().listening.find(p=>p.id===id);
   if(!r||!p||r.step!==1||r.status!=='active')return;
   if(playingId===id&&player){
     try{if(player.paused)await player.play();else player.pause();renderExam();}catch{document.getElementById('mockStatus').textContent='Не удалось продолжить запись.';}return;
   }
   if(playingId||(r.plays[id]||0)>=2)return;
   playingId=id;player=new Audio(p.audio);player.preload='auto';const localPlayer=player;
   localPlayer.ontimeupdate=()=>{if(player===localPlayer)updateAudioProgress(id,localPlayer);};
   localPlayer.onloadedmetadata=localPlayer.ontimeupdate;
   localPlayer.onended=()=>{if(player===localPlayer){stopAudio();renderExam();}};
   try{await localPlayer.play();if(player!==localPlayer)return;r.plays[id]=(r.plays[id]||0)+1;save();renderExam();}
   catch{stopAudio();renderExam();const node=document.getElementById('mockStatus');if(node)node.textContent='Не удалось загрузить аудио. Повтори попытку — прослушивание не списано.';}
 }
 function finishStage(expired=false){
   const r=run();if(!r||r.status!=='active')return;
   stopAudio();if(recorder?.state==='recording'){recorder.stop();stream?.getTracks().forEach(t=>t.stop());}
   r.expiredStage=expired;r.status='review';r.completedStages ||= [];
   if(!r.completedStages.includes(stages[r.step]))r.completedStages.push(stages[r.step]);
   window.courseHabit?.record(`exam:mock:${level}:${variant}:${stages[r.step]}`);
   save();renderExam();window.scrollTo(0,0);

 }
 function continueStage(){
   const r=run();if(r?.status!=='review')return;
   if(r.step===3){r.status='done';r.finishedAt=Date.now();}
   else{r.step++;r.status='active';r.deadline=Date.now()+limits()[stages[r.step]]*60000;}
   save();renderExam();window.scrollTo(0,0);
 }
 function speakingTasks(e){return e.speaking.flatMap(p=>p.id==='roleplay'?[{...p,id:'roleplay-1',role:'Роль 1 · организатор',instruction:'Предложи место, день, транспорт и стоимость поездки. Задай другу вопросы.'},{...p,id:'roleplay-2',role:'Роль 2 · друг',instruction:'Ответь от лица друга: выскажи своё мнение, предложи другой вариант и договорись.'}]:[p]);}
 function recordingControl(p,r,e){return `<div class="exam-recording"><button class="tool-btn" data-center="record" data-record="${p.id}" ${recordingKey&&recordingKey!==p.id?'disabled':''}>${recordingKey===p.id?'⏹ Остановить запись':'🎙 Записать ответ'}</button><p class="exam-record-status" id="record-${p.id}" role="status">${r.recordings?.[p.id]?'Запись сохранена.':''}</p><audio controls id="playback-${p.id}" ${recordingURLs.has(e.id+':'+p.id)?`src="${recordingURLs.get(e.id+':'+p.id)}"`:'hidden'}></audio></div>`;}
 function speakingSection(e,r){return e.speaking.map((task,i)=>{
   const roles=task.id==='roleplay'?speakingTasks(e).filter(p=>p.role):[task];
   return `<section class="exam-block"><h2 lang="el">${i+1}. ${E(task.title)}</h2>${task.image?`<img class="exam-speaking-image" src="${task.image}" alt="Изображение к заданию">`:''}<p class="exam-passage" lang="el">${E(task.prompt)}</p>${task.id==='roleplay'?'<p class="exam-mock-instruction">Запиши обе роли отдельно. Сначала говори от лица организатора, затем от лица друга.</p>':''}${roles.map(p=>`<div class="exam-role-card">${p.role?`<h3>${E(p.role)}</h3><p>${E(p.instruction)}</p>`:''}${recordingControl(p,r,e)}</div>`).join('')}</section>`;
 }).join('');}
 function reviewComments(r,id){
   const data=r.reviews?.[id];if(!data)return '<p class="exam-note">Разбор появится после обработки ответа.</p>';
   if(data.error){const message=`<p class="exam-note">${E(data.error)}</p>`;return /^(intro|description|roleplay)/.test(id)?`${message}<label class="exam-review-label" for="transcript-${id}">Введи или исправь текст ответа</label><textarea id="transcript-${id}" class="exam-full-draft" data-run-transcript="${id}" lang="el" rows="4">${E(data.transcript||'')}</textarea><button class="tool-btn" data-center="review-text" data-review="${id}">Проверить текст</button>`:message;}
   return `${data.transcript?`<label class="exam-review-label" for="transcript-${id}">Расшифровка</label><textarea id="transcript-${id}" class="exam-full-draft" data-run-transcript="${id}" rows="4" lang="el">${E(data.transcript)}</textarea><button class="tool-btn" data-center="review-text" data-review="${id}">Проверить текст</button>`:''}<h4>Что стоит проверить</h4>${data.corrections?.length?data.corrections.map(item=>`<div class="exam-review-correction"><s lang="el">${E(item.original)}</s><strong lang="el">${E(item.corrected)}</strong><small>${E(item.reason)}</small></div>`).join(''):'<p class="exam-note">Проверь точность форм и смысл ответа.</p>'}${data.expressions?.length?`<h4>Полезные выражения</h4>${data.expressions.map(item=>`<p><strong lang="el">${E(item.greek)}</strong> · ${E(item.meaning)}<br><span lang="el">${E(item.example)}</span></p>`).join('')}`:''}`;
 }
 const localReview=['127.0.0.1','localhost'].includes(location.hostname);
 const reviewJobs=new WeakMap();
 function jobsFor(r){if(!reviewJobs.has(r))reviewJobs.set(r,new Set());return reviewJobs.get(r);}
 async function reviewMockText(r,id,text,speech){
   if(!localReview||!text.trim())return;
   const key='text:'+id,jobs=jobsFor(r);if(jobs.has(key))return;jobs.add(key);
   const identity=ownerKey;
   try{
     const response=await fetch('/api/local-speech/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,level,language:'ru',topic:id.startsWith('roleplay')?3:id==='description'?2:1})});
     const data=await response.json();if(!response.ok)throw new Error(data.error||'Не удалось проверить ответ.');
     if(ownerKey!==identity||run()!==r)return;
     r.reviews ||= {};r.reviews[id]={...data,expressions:speech?data.expressions:[],...(speech?{transcript:text}:{})};save();
   }catch(error){if(ownerKey!==identity||run()!==r)return;r.reviews ||= {};r.reviews[id]={error:error.message,...(speech?{transcript:text}:{})};save();}
   finally{jobs.delete(key);}
   if(ownerKey===identity&&run()===r&&examView==='mock'&&['review','done'].includes(r.status)&&recorder?.state!=='recording')renderExam();
 }
 async function reviewMockAudio(r,id,blob,identity){
   if(!localReview)return;
   const key='audio:'+id,jobs=jobsFor(r);if(jobs.has(key))return;jobs.add(key);
   try{const response=await fetch('/api/local-speech/transcribe',{method:'POST',headers:{'Content-Type':blob.type||'application/octet-stream'},body:blob});const data=await response.json();if(!response.ok||!data.text?.trim())throw new Error(data.error||'Не удалось распознать речь.');if(ownerKey!==identity||run()!==r)return;await reviewMockText(r,id,data.text,true);}
   catch(error){if(ownerKey!==identity||run()!==r)return;r.reviews ||= {};r.reviews[id]={error:error.message};save();if(examView==='mock'&&r.status==='review')renderExam();}
   finally{jobs.delete(key);}
 }
 function resumeReview(r,e,stage){
   if(!localReview)return;
   if(stage==='writing'){for(const task of e.writing)if(r.drafts[task.id]?.trim()&&!r.reviews?.[task.id])reviewMockText(r,task.id,r.drafts[task.id],false);}
   if(stage==='speaking')for(const task of speakingTasks(e)){
     if(!r.recordings?.[task.id]||r.reviews?.[task.id]||jobsFor(r).has('audio:'+task.id))continue;
     const key='restore:'+task.id,jobs=jobsFor(r),identity=ownerKey;if(jobs.has(key))continue;jobs.add(key);
     recordDB().then(db=>new Promise((resolve,reject)=>{const request=db.transaction('audio').objectStore('audio').get(identity+':'+e.id+':'+task.id);request.onsuccess=()=>{db.close();resolve(request.result);};request.onerror=()=>{db.close();reject(request.error);};})).then(blob=>{if(blob&&ownerKey===identity&&run()===r)return reviewMockAudio(r,task.id,blob,identity);}).catch(()=>{}).finally(()=>jobs.delete(key));
   }
 }
 function stageReview(r){
   const e=exam(),stage=stages[r.step];let body='';
   resumeReview(r,e,stage);
   if(stage==='reading'||stage==='listening'){
     const packs=stage==='reading'?e.readings:e.listening;const score=T.score(packs,r.answers);
     body=`<div class="exam-review-score"><strong>${score.correct} из ${score.total}</strong><p>Правильные ответы · ${score.points} / ${score.max} баллов</p></div>${packs.map((pack,i)=>{const grade=T.score([pack],r.answers);return `<details class="exam-panel exam-review-task"><summary>Задание ${i+1} · ${grade.correct} / ${grade.total}</summary>${pack.text?T.text(pack):''}${stage==='listening'?`<audio controls preload="none" src="${E(pack.audio)}"></audio>`:''}${T.controls(pack,r.answers,{locked:true,checked:true})}</details>`;}).join('')}`;
   }else if(stage==='writing')body=e.writing.map(task=>`<section class="exam-panel exam-review-task"><h3>${E(task.title)}</h3><p class="exam-note">Слов: ${wordCount(r.drafts[task.id]||'')} · ориентир ${task.words}</p><div class="exam-passage" lang="el">${E(r.drafts[task.id]||'Ответ не написан')}</div>${r.drafts[task.id]?.trim()&&localReview?reviewComments(r,task.id):'<p class="exam-note">Проверь, выполнены ли все пункты задания, есть ли вступление, основная часть и завершение.</p>'}</section>`).join('');
   else body=speakingTasks(e).map(task=>`<section class="exam-panel exam-review-task"><h3>${E(task.role||task.title)}</h3><audio controls id="playback-${task.id}" ${recordingURLs.has(e.id+':'+task.id)?`src="${recordingURLs.get(e.id+':'+task.id)}"`:'hidden'}></audio>${r.recordings?.[task.id]?(localReview?reviewComments(r,task.id):'<p class="exam-note">Прослушай ответ. Проверь, насколько полно и понятно ты раскрыл тему.</p>'):'<p class="exam-note">Ответ не записан.</p>'}</section>`).join('');
   return header(`${labels[stage]} · разбор`)+`<div class="exam-mock-review">${body}<div class="exam-stage-finish"><button class="tool-btn" data-center="leave">Выйти</button><button class="fill-submit" data-center="continue-stage">${stage==='speaking'?'Итоги экзамена':'Следующий раздел →'}</button></div></div>`;
 }
 function results(r){const e=exam(),reading=T.score(e.readings,r.answers),listening=T.score(e.listening,r.answers);return header(`Результат · ${level.toUpperCase()} · Вариант ${variant}`)+`<div class="exam-result-grid"><div><h2>Чтение</h2><strong>${reading.points} / ${reading.max}</strong><p>${reading.correct} правильных ответов из ${reading.total}</p></div><div><h2>Аудирование</h2><strong>${listening.points} / ${listening.max}</strong><p>${listening.correct} правильных ответов из ${listening.total}</p></div></div><p class="exam-note">Письмо и говорение не получили автоматического балла. Общий экзаменационный результат и факт сдачи не рассчитываются.</p><details class="exam-panel"><summary>Ответы и разбор чтения и аудирования</summary>${[...e.readings,...e.listening].map(p=>`<h3>${E(p.title)}</h3>${p.text?T.text(p):''}${T.controls(p,r.answers,{locked:true,checked:true})}`).join('')}</details><details class="exam-panel"><summary>Мои тексты и записи</summary>${e.writing.map(p=>`<h3>${E(p.title)}</h3><div class="exam-passage" lang="el">${E(r.drafts[p.id]||'Текст не написан')}</div>${r.reviews?.[p.id]?reviewComments(r,p.id):''}`).join('')}${speakingTasks(e).map(p=>`<h3>${E(p.role||p.title)}</h3><audio controls id="playback-${p.id}" ${recordingURLs.has(e.id+':'+p.id)?`src="${recordingURLs.get(e.id+':'+p.id)}"`:'hidden'}></audio><p class="exam-center-status">${r.recordings?.[p.id]?'Запись сохранена.':'Запись не сделана.'}</p>${r.reviews?.[p.id]?reviewComments(r,p.id):''}`).join('')}</details><div class="exam-stage-finish"><button class="tool-btn" data-center="new-run">Пройти этот вариант заново</button><button class="tool-btn" data-center="select-run">Выбрать другой вариант</button><a class="tool-btn" href="${ExamPractice.href(level)}">Чтение на время по оригиналу</a><a class="tool-btn" href="${ExamPractice.href(level,'writing')}">Разобрать письмо по оригиналу</a><button class="fill-submit" data-center="past">Готовиться по прошлым тестам →</button></div>`;}
 function recordDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open('gm-exam-recordings',1);req.onupgradeneeded=()=>req.result.createObjectStore('audio');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
 async function record(id){if(recorder?.state==='recording'){recorder.stop();stream?.getTracks().forEach(t=>t.stop());return;}const r=run(),e=exam(),identity=ownerKey;let status=document.getElementById('record-'+id);try{const localStream=await navigator.mediaDevices.getUserMedia({audio:true});if(ownerKey!==identity||run()!==r||r.status!=='active'||r.step!==3||examView!=='mock'){localStream.getTracks().forEach(t=>t.stop());return;}stream=localStream;const chunks=[];recordingKey=id;recorder=new MediaRecorder(stream);const localRecorder=recorder;localRecorder.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data);};localRecorder.onstop=async()=>{stream?.getTracks().forEach(t=>t.stop());recordingKey=null;const blob=new Blob(chunks,{type:localRecorder.mimeType||'audio/webm'});const key=identity+':'+e.id+':'+id;try{const db=await recordDB();await new Promise((resolve,reject)=>{const tx=db.transaction('audio','readwrite');tx.objectStore('audio').put(blob,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();r.recordings[id]=true;if(r.reviews)delete r.reviews[id];if(ownerKey===identity){save();const old=recordingURLs.get(e.id+':'+id);if(old)URL.revokeObjectURL(old);recordingURLs.set(e.id+':'+id,URL.createObjectURL(blob));renderExam();reviewMockAudio(r,id,blob,identity);}}catch{status=document.getElementById('record-'+id);if(status)status.textContent='Не удалось сохранить запись на этом устройстве.';}};localRecorder.start();renderExam();status=document.getElementById('record-'+id);if(status)status.textContent='Идёт запись…';}catch{if(status)status.textContent='Не удалось открыть микрофон. Проверь разрешение браузера.';}}
 async function restoreRecordings(){load();const r=run();if(!r||!window.EXAM_TRAINING)return;const e=exam(),identity=ownerKey;try{const db=await recordDB();for(const id of Object.keys(r.recordings||{})){const mapKey=e.id+':'+id;if(recordingURLs.has(mapKey))continue;const blob=await new Promise((resolve,reject)=>{const req=db.transaction('audio').objectStore('audio').get(identity+':'+e.id+':'+id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});if(blob&&identity===ownerKey){const link=URL.createObjectURL(blob);recordingURLs.set(mapKey,link);const audio=document.getElementById('playback-'+id);if(audio){audio.src=link;audio.hidden=false;}}}db.close();}catch{}}
 document.addEventListener('click',event=>{const b=event.target.closest('[data-center]');if(!b||b.disabled)return;event.preventDefault();switch(b.dataset.center){case'hub':examHome();break;case'mock':open('mock');break;case'past':pastTest=null;prepTab='skills';prepSkill=null;location.assign(ExamStart.preparation(level));break;case'level':setLevel(b.dataset.level);break;case'variant':variant=Number(b.dataset.variant);url('mock',false);renderExam();restoreRecordings();break;case'start':start();break;case'play':play(b.dataset.audio);break;case'continue-stage':continueStage();break;case'review-text':{const r=run(),id=b.dataset.review,text=document.getElementById('transcript-'+id)?.value||'';if(text.trim())reviewMockText(r,id,text,true);break;}case'finish-stage':if(recorder?.state==='recording'){const node=document.getElementById('mockStatus');if(node)node.textContent='Сначала останови запись ответа.';return;}finishStage();break;case'leave':stopAudio();examHome();break;case'new-run':start();break;case'select-run':variant=variant%3+1;url('mock',false);renderExam();break;case'past-list':pastTest=null;prepTab='years';renderExam();break;case'prep-tab':prepTab=b.dataset.tab;prepSkill=null;renderExam();break;case'prep-skill':if(b.dataset.section==='speaking'){speakingPreparation();}else{prepSkill=b.dataset.section;prepTab='years';renderExam();}break;case'speaking-years':prepSkill='speaking';prepTab='years';renderExam();break;case'prep-clear':prepSkill=null;renderExam();break;case'past-open':pastTest=b.dataset.test;pastSection=b.dataset.section;pastPage=0;renderExam();break;case'past-section':pastSection=b.dataset.section;pastPage=0;renderExam();break;case'past-page':pastPage+=Number(b.dataset.delta);renderExam();window.scrollTo(0,0);break;case'record':record(b.dataset.record);break;case'retry':open(examView,false);break;}});
 document.addEventListener('input',event=>{const el=event.target;if(el.dataset.pastNote){load();store.notes[el.dataset.pastNote]=el.value;save();const status=el.closest('.paper-page-card')?.querySelector('[data-paper-save]')||document.getElementById('pastSaved');if(status)status.textContent='Сохранено';}if(examView!=='mock')return;const r=run();if(['review','done'].includes(r?.status)&&el.dataset.runTranscript&&r.reviews?.[el.dataset.runTranscript]){r.reviews[el.dataset.runTranscript].transcript=el.value;save();return;}if(r?.status!=='active')return;if(el.dataset.runDraft){r.drafts[el.dataset.runDraft]=el.value;save();document.getElementById('words-'+el.dataset.runDraft).textContent='Слов: '+wordCount(el.value);}if(el.dataset.taskAnswer&&el.type!=='radio'){r.answers[el.dataset.taskAnswer]=el.value;save();}});
 document.addEventListener('change',event=>{const el=event.target;if(examView!=='mock')return;const r=run();if(r?.status!=='active')return;if(el.dataset.taskAnswer){r.answers[el.dataset.taskAnswer]=el.value;save();}if(el.dataset.fragmentPack){const p=exam().readings.find(p=>'reading-'+p.id===el.dataset.fragmentPack);if(p){if(!T.assignFragment(p,r.answers,Number(el.dataset.fragment),el.value)){el.setCustomValidity('Введи номер пропуска из текста.');el.reportValidity();return;}el.setCustomValidity('');save();renderExam();}}});
 setInterval(()=>{if(typeof examView==='undefined'||examView!=='mock')return;const r=run();if(r?.status!=='active')return;const node=document.getElementById('strictClock');if(node)node.textContent=clock(r);if(Date.now()>=r.deadline)finishStage(true);},1000);
 window.addEventListener('pagehide',()=>{stopAudio();if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(t=>t.stop());});
 window.addEventListener('popstate',()=>{const p=new URLSearchParams(location.search),m=p.get('module');level=(p.get('examLevel')||localStorage.getItem('greekStudyLevel'))==='b1'?'b1':'a2';prepTab=['speaking','years'].includes(p.get('prep'))?p.get('prep'):'skills';prepSkill=prepTab==='years'&&stages.includes(p.get('lessonSkill'))?p.get('lessonSkill'):null;pastTest=null;examView=Object.hasOwn(EXAM_MODULES,m)||['mock','past'].includes(m)?m:'home';stopAudio();syncHeader();updateRail(examView);renderExam();});
 function setLevel(next){if(run()?.status==='active'&&examView==='mock'){syncHeader();return;}level=next==='b1'?'b1':'a2';localStorage.setItem('greekStudyLevel',level);variant=1;pastTest=null;url(examView,false);syncHeader();renderExam();}
 function syncHeader(){const picker=document.getElementById('examHeaderLevel');if(picker)picker.value=level;}
 document.addEventListener('DOMContentLoaded',()=>{syncHeader();document.getElementById('examHeaderLevel')?.addEventListener('change',e=>setLevel(e.target.value));});
 return {hub,past,mock,open,url,stopAudio,restoreRecordings,speakingPreparation,restartPaperTimer(task){load();const test=EXAM_LIBRARY.tests.find(t=>t.id===task.testId);return test?paperDeadline(test,task.section,true):0;}};
})();
