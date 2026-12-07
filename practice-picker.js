/* Exercise and verb selection stays available inside a running session. */
(() => {
  const tr=(ru,en)=>lang==='ru'?ru:en;
  const lexical=['quiz','match','sentence'];
  const modes=[['forms','Три времени','Three tenses'],['conj','Спряжение','Conjugation'],['tense','Определить время','Identify tense'],['change','Изменить время','Change tense'],['quiz','Выбрать перевод','Choose translation'],['match','Найти пары','Match pairs'],['sentence','Глагол в предложении','Verb in a sentence']];
  let ready=false,verbSelect,modeSelect,message,focused,selected='',currentMode='forms',lastScope='';
  const example=v=>({gr:VERB_ILLUSTRATIONS[v.greek]?.sentence||FC_EXAMPLES[v.greek]?.gr||v.ex_gr,meaning:VERB_ILLUSTRATIONS[v.greek]?.[lang]||FC_EXAMPLES[v.greek]?.[lang]||(lang==='ru'?v.ex_ru:v.ex_en)});
  function pool(){return dictionaryVerbs();}
  function chosen(){return pool().find(v=>v.id===selected);}
  function supports(mode){const list=chosen()?[chosen()]:pool();if(mode==='sentence')return list.some(v=>example(v).gr&&example(v).meaning);return lexical.includes(mode)?list.length>0:list.some(v=>v.conj_pres);}
  function refresh(){
    if(!ready)return;
    const verbs=pool();
    if(selected&&!verbs.some(v=>v.id===selected))selected='';
    verbSelect.replaceChildren();
    const all=document.createElement('option');all.value='';all.textContent=tr('Все глаголы выбранного набора','All verbs in the selected set');verbSelect.append(all);
    for(const v of [...verbs].sort((a,b)=>a.greek.localeCompare(b.greek,'el'))){const o=document.createElement('option');o.value=v.id;o.textContent=v.greek+' — '+verbTrans(v);verbSelect.append(o);}
    verbSelect.value=selected;
    modeSelect.replaceChildren();
    for(const [id,ru,en] of modes){const o=document.createElement('option');o.value=id;o.textContent=tr(ru,en);o.disabled=!supports(id);modeSelect.append(o);}
    modeSelect.value=currentMode;
    const v=chosen();message.textContent=v&&!v.conj_pres?tr('Спряжение этого глагола ещё готовится. Остальные доступные задания можно выбрать выше.','Conjugation for this verb is coming soon. Choose another available exercise above.'):'';
    message.hidden=!message.textContent;
  }
  function save(){const url=new URL(location.href);url.searchParams.set('section','practice');url.searchParams.set('exercise',currentMode);if(selected)url.searchParams.set('verb',selected);else url.searchParams.delete('verb');history.replaceState(history.state,'',url);}
  function useAnswer(v,kind,fn){if(window.Subscriptions?.use)return Subscriptions.use(kind,Subscriptions.task(v),fn);fn();}
  function custom(mode,v){
    cancelAutoAdvance();stopDialogue();
    document.querySelectorAll('#sec-practice .exercise').forEach(el=>el.classList.remove('active'));
    focused.classList.add('active');focused.replaceChildren();
    const card=document.createElement('div');card.className='ex-card';focused.append(card);
    const title=document.createElement('h2');title.textContent=tr(...modes.find(m=>m[0]===mode).slice(1));card.append(title);
    const heading=document.createElement('p');heading.className='practice-picker-word';heading.textContent=v.greek+' — '+verbTrans(v);card.append(heading);
    const feedback=document.createElement('p');feedback.setAttribute('role','status');feedback.className='feedback';
    if(mode==='match'){
      const entries=[['pres',v.greek,tr('Настоящее','Present')],['past',v.past,tr(v.aoristSupported?'Прошедшее':'Длительное прошедшее',v.aoristSupported?'Past':'Imperfect')],['fut',v.future,tr('Простое будущее','Simple future')]].filter(e=>e[1]&&e[1]!=='—');
      const grid=document.createElement('div');grid.className='practice-picker-pairs';card.append(grid);
      const left=document.createElement('div'),right=document.createElement('div');grid.append(left,right);let pick=null,done=0;
      function click(button){if(button.disabled)return;if(button.dataset.side==='left'){left.querySelectorAll('button').forEach(b=>b.classList.remove('selected'));pick=button;button.classList.add('selected');return;}if(!pick)return;const from=pick;useAnswer(v,'match',()=>{if(from.disabled||button.disabled)return;const ok=from.dataset.key===button.dataset.key;recordAnswer(v,'forms',ok);playAnswerSound(ok,true);feedback.className='feedback '+(ok?'correct':'wrong');feedback.textContent=ok?tr('Верно!','Correct!'):tr('Попробуй ещё раз','Try again');if(ok){from.disabled=button.disabled=true;from.classList.remove('selected');done++;if(done===entries.length)feedback.textContent=tr('Все пары найдены!','All pairs matched!');}pick=null;});}
      for(const [side,host,index] of [['left',left,1],['right',right,2]])for(const entry of [...entries].sort(()=>Math.random()-.5)){const b=document.createElement('button');b.type='button';b.className='tool-btn';b.dataset.side=side;b.dataset.key=entry[0];b.textContent=entry[index];b.onclick=()=>click(b);host.append(b);}
    }else{
      const sentence=example(v),prompt=document.createElement('p');prompt.className='practice-picker-sentence';prompt.textContent=mode==='sentence'?sentence.gr:v.greek;card.append(prompt);
      const answer=mode==='sentence'?sentence.meaning:verbTrans(v);
      const distractors=[...ALL_VERBS,...B1_VERB_LIST].filter(x=>x.id!==v.id).map(x=>mode==='sentence'?example(x).meaning:verbTrans(x)).filter(x=>x&&x!==answer);
      const choices=[answer,...[...new Set(distractors)].sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
      const options=document.createElement('div');options.className='practice-picker-answers';card.append(options);let answered=false;
      for(const text of choices){const b=document.createElement('button');b.type='button';b.className='tool-btn';b.textContent=text;b.onclick=()=>{if(answered)return;useAnswer(v,'quiz',()=>{if(answered)return;answered=true;const ok=text===answer;recordAnswer(v,'translation',ok);playAnswerSound(ok,true);feedback.className='feedback '+(ok?'correct':'wrong');feedback.textContent=ok?tr('Верно!','Correct!'):tr('Правильный ответ: ','Correct answer: ')+answer;options.querySelectorAll('button').forEach(btn=>{btn.disabled=true;btn.classList.toggle('correct',btn.textContent===answer);});});};options.append(b);}
    }
    card.append(feedback);
    const again=document.createElement('button');again.type='button';again.className='tool-btn';again.textContent=tr('Повторить задание','Try again');again.onclick=()=>custom(mode,v);card.append(again);
  }
  const originalSwitch=switchExercise;
  function start(mode){
    if(!ready)return originalSwitch(mode);
    if(new URLSearchParams(location.search).get('section')!=='practice'&&!document.getElementById('sec-practice').classList.contains('active'))return originalSwitch(mode);
    if(!modes.some(m=>m[0]===mode))return originalSwitch(mode);
    refresh();if(!supports(mode))mode=supports('quiz')?'quiz':mode;
    if(!supports(mode)){message.textContent=tr('В выбранном наборе пока нет заданий. Измени фильтры.','No exercises in this set. Change the filters.');message.hidden=false;return;}
    currentMode=mode;const target=chosen();
    document.getElementById('sec-practice').classList.add('practice-exercise-open');
    if(target&&lexical.includes(mode)||mode==='sentence'||lexical.includes(mode)&&pool().length===1){const candidate=target||pool().filter(v=>mode!=='sentence'||example(v).gr&&example(v).meaning).sort(()=>Math.random()-.5)[0];custom(mode,candidate);}
    else{focused.classList.remove('active');practicePool=(target?[target]:pool()).filter(v=>lexical.includes(mode)||v.conj_pres);originalSwitch(mode);}
    save();refresh();
  }
  switchExercise=start;
  openPracticeExercise=start;
  window.PracticePicker={startFromCard(v){selected=v.id;switchSection('practice');refresh();start(v.conj_pres?'forms':'quiz');window.scrollTo({top:0,behavior:'instant'});},refresh};
  document.addEventListener('DOMContentLoaded',()=>{
    const section=document.getElementById('sec-practice');if(!section)return;section.classList.add('practice-picker-ready');
    const bar=document.createElement('div');bar.className='practice-picker';
    for(const [id,label] of [['verb',tr('Глагол','Verb')],['mode',tr('Тип задания','Exercise type')]]){const field=document.createElement('label');const caption=document.createElement('span');caption.textContent=label;const select=document.createElement('select');select.className='phrase-select';select.id='practice-picker-'+id;field.append(caption,select);bar.append(field);if(id==='verb')verbSelect=select;else modeSelect=select;}
    message=document.createElement('p');message.className='practice-picker-note';message.setAttribute('role','status');bar.append(message);
    section.querySelector('.verb-filter-bar')?.after(bar);
    focused=document.createElement('div');focused.className='exercise';focused.id='ex-focused';section.append(focused);
    const params=new URLSearchParams(location.search);selected=params.get('verb')||'';currentMode=params.get('exercise')||'forms';
    ready=true;refresh();verbSelect.onchange=()=>{selected=verbSelect.value;start(currentMode);};modeSelect.onchange=()=>start(modeSelect.value);
    const train=document.getElementById('local-train-verb');if(train){train.disabled=!fcDeck[fcIdx];train.onclick=()=>{const v=fcDeck[fcIdx];if(v)window.PracticePicker.startFromCard(v);};}
    const oldRender=renderFC;renderFC=function(...args){const result=oldRender.apply(this,args);if(train)train.disabled=!fcDeck[fcIdx];return result;};
    lastScope=pool().map(v=>v.id).join('|');
    window.addEventListener('verb-filters-changed',()=>{const scope=pool().map(v=>v.id).join('|');if(scope!==lastScope){lastScope=scope;refresh();if(section.classList.contains('practice-exercise-open'))start(currentMode);}});
    new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    // Account initialisation is async; restore the chosen exercise once its route is active.
    const observer=new MutationObserver(()=>{if(section.classList.contains('active')&&new URLSearchParams(location.search).has('exercise')){observer.disconnect();start(currentMode);}});observer.observe(section,{attributes:true,attributeFilter:['class']});
    if(section.classList.contains('active')&&params.has('exercise')){observer.disconnect();start(currentMode);}
  });
})();
