/* Local review only: simplified card navigation. */
(()=>{
 let mode='all',ready=false;
 window.addEventListener('click',function(e){if(e.target.closest('body>nav .nav-logo')){e.preventDefault();e.stopImmediatePropagation();navigateLearningPage('/#/home');}},true);

 const mark=v=>progress.flashcards?.marks?.[v.id]||fcSessionMarks.get(v.id)||(difficultIds.has(v.id)?'learning':null);
 const originalFilter=applyFlashFilter,originalRender=renderFC,originalControls=updateFCControls;
 applyFlashFilter=function(){
  const previous=difficultMode;difficultMode=false;originalFilter();
  if(mode!=='all'){fcDeck=fcDeck.filter(v=>mark(v)===(mode==='known'?'known':'learning'));fcIdx=0;}
  difficultMode=mode==='learning';renderFC();
 };
 setFCMode=function(value){mode=value===true?'learning':value===false?'all':value;applyFlashFilter();};
 updateFCControls=function(){originalControls();if(!ready)return;const ru=lang==='ru';
  for(const [id,value,label] of [['fcAllBtn','all',ru?'Все':'All'],['fcKnownList','known',ru?'Знаю':'Known'],['difficultBtn','learning',ru?'Повторить':'Review']]){const b=document.getElementById(id);b.textContent=label;b.classList.toggle('active',mode===value);b.setAttribute('aria-pressed',String(mode===value));}
  document.getElementById('markDifficultBtn').textContent=ru?'↻ Повторить':'↻ Review';
  document.getElementById('local-picture-toggle').checked=fcPicturesEnabled;
  document.getElementById('local-train-verb').disabled=!fcDeck[fcIdx]?.conj_pres;
 };
 renderFC=function(...args){const result=originalRender.apply(this,args);if(!ready)return result;
  const known=dictionaryVerbs().filter(v=>mark(v)==='known').length,review=dictionaryVerbs().filter(v=>mark(v)==='learning').length;
  const el=document.getElementById('fcCombinedProgress'),head=el.querySelector('.fc-progress-head');
  if(head){head.lastElementChild.replaceChildren();for(const [value,text] of [['known','Знаю: '+known],['learning','Повторить: '+review]]){const b=document.createElement('button');b.type='button';b.className='local-progress-link';b.textContent=text;b.onclick=()=>setFCMode(value);head.lastElementChild.append(b);}}
  const empty=document.getElementById('local-empty-cards');empty.hidden=fcDeck.length>0;empty.textContent=mode==='known'?'Пока нет карточек с отметкой «Знаю».':mode==='learning'?'Пока нет карточек для повторения.':'В этом наборе пока нет карточек.';
  document.getElementById('fcCard').hidden=!fcDeck.length;
  document.querySelector('#sec-flashcards .fc-marks').hidden=!fcDeck.length;
  document.querySelector('#sec-flashcards .fc-navigation').hidden=!fcDeck.length;
  return result;
 };
 const originalMark=markCurrentFC;
 markCurrentFC=function(learning){originalMark(learning);if(mode!=='all')applyFlashFilter();};
 document.addEventListener('DOMContentLoaded',()=>{
  const section=document.getElementById('sec-flashcards');if(!section)return;
  section.classList.add('local-cards-clean');
  for(const [id,current] of [['sec-flashcards','flashcards'],['sec-verbs','verbs'],['sec-practice','practice']]){
    const host=document.getElementById(id);if(!host)continue;
    const views=document.createElement('div');views.className='verb-view-switch';
    views.style.cssText='display:flex;gap:12px;margin:12px 0 24px';
    for(const [target,label] of [['flashcards','Карточки'],['verbs','Список'],['practice','Тренировка']]){
      const link=document.createElement('a');link.className='tool-btn';link.textContent=label;
      const url=new URL(location.href);url.searchParams.set('section',target);url.searchParams.delete('view');if(target!=='practice')url.searchParams.delete('exercise');link.href=url.pathname+url.search;
      if(target===current)link.setAttribute('aria-current','page');
      link.onclick=()=>{const next=new URL(location.href);next.searchParams.set('section',target);next.searchParams.delete('view');if(target!=='practice')next.searchParams.delete('exercise');link.href=next.pathname+next.search;};
      views.append(link);
    }
    host.prepend(views);
  }

  const errorReview=document.createElement('a');errorReview.id='local-error-review';errorReview.className='tool-btn local-error-review';errorReview.href='/#/review';errorReview.textContent='↻ Повторить ошибки';errorReview.addEventListener('click',e=>{e.preventDefault();navigateLearningPage(errorReview.href);});document.querySelector('.wrap').prepend(errorReview);

  document.querySelectorAll('#sec-flashcards .context-back').forEach(e=>e.remove());
  document.querySelectorAll('body>nav a[href*="teacher"],#archetypeBtn').forEach(e=>e.hidden=true);
  // Navigation links already point to the canonical current screens.
  document.querySelectorAll('.wrap>a[href*="return"],.wrap>a[href*="alternative.html"]').forEach(e=>e.remove());
  const area=section.querySelector('.fc-area'),choices=area.querySelector('.card-ux-choices'),menu=area.querySelector('.card-ux-settings');
  if(choices)choices.classList.add('local-card-selection');
  const modes=document.createElement('div');modes.className='local-card-modes';modes.setAttribute('role','group');modes.setAttribute('aria-label','Список карточек');
  const known=document.createElement('button');known.id='fcKnownList';known.type='button';known.className='tool-btn';known.onclick=()=>setFCMode('known');
  modes.append(document.getElementById('fcAllBtn'),known,document.getElementById('difficultBtn'));
  const pictures=document.createElement('label');pictures.className='local-card-pictures';pictures.innerHTML='<input id="local-picture-toggle" type="checkbox" role="switch"> Показывать картинки';pictures.querySelector('input').onchange=e=>setFCPictures(e.target.checked);
  const top=document.createElement('div');top.className='local-card-options';top.append(modes,pictures);document.getElementById('fcCombinedProgress').before(top);
  // Retain original hidden selects for the trainer, but remove their expanded UI.
  if(menu)menu.hidden=true;
  const nav=area.querySelector('.fc-navigation'),marks=area.querySelector('.fc-marks');marks.before(nav);const shuffle=area.querySelector('.fc-shuffle-btn');nav.append(shuffle);shuffle.textContent='🔀';shuffle.title='Перемешать';shuffle.setAttribute('aria-label','Перемешать карточки');shuffle.removeAttribute('data-i18n');
  const empty=document.createElement('p');empty.id='local-empty-cards';empty.className='local-card-empty';empty.hidden=true;document.getElementById('fcCard').before(empty);
  const train=document.createElement('button');train.type='button';train.id='local-train-verb';train.className='local-train-verb';train.textContent='🎯 Тренировать этот глагол →';
  const games=document.querySelectorAll('#cardPracticeMenu [data-game]');train.onclick=()=>{const forms=[...games].find(b=>b.dataset.game==='forms')||games[0];forms?.click();const u=new URL(location.href);u.pathname='/index.html';u.searchParams.set('section','practice');history.replaceState(history.state,'',u);};marks.after(train);document.getElementById('navCardReturn')?.addEventListener('click',()=>{const u=new URL(location.href);u.pathname='/index.html';u.searchParams.set('section','flashcards');history.replaceState(history.state,'',u);});
  document.getElementById('cardPracticeMenu')?.closest('.card-practice-controls')?.setAttribute('hidden','');
  // The sentence game belongs to training, not to the flashcard controls.
  const example=area.querySelector('.verb-example-game');if(example){document.getElementById('sec-practice').prepend(example);example.classList.add('local-sentence-practice');}
  const logo=document.querySelector('body>nav .nav-logo');if(logo){logo.childNodes.forEach(n=>{if(n.nodeType===3)n.textContent=n.textContent.replace(/A2|B1/g,'');});const stop=document.createElement('span');stop.hidden=true;logo.append(stop);}
  const level=document.querySelector('body>nav .level-menu');if(logo&&level)logo.after(level);
  const css=document.createElement('style');css.textContent=`
  .local-error-review{display:inline-flex;align-items:center;margin:0 0 20px;text-decoration:none}.local-cards-clean .card-ux-settings,.local-cards-clean .card-practice-controls,.local-cards-clean .context-back{display:none!important}
  .local-card-selection{display:grid!important;grid-template-columns:1fr 1fr;gap:14px;margin:0 0 18px}.local-card-selection select{font-family:Inter,system-ui,sans-serif;font-size:17px!important}
  .local-card-options{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:22px}.local-card-modes{display:flex;gap:6px;flex:1 1 360px;min-width:0}.local-card-modes button{flex:1;min-width:max-content;padding:12px 16px}.local-card-pictures{display:flex;align-items:center;gap:10px;font-size:16px;cursor:pointer}.local-card-pictures input{width:20px;height:20px;accent-color:var(--accent)}
  .local-progress-link{border:0;background:none;color:var(--accent);font:inherit;padding:5px;cursor:pointer}.local-progress-link:hover{text-decoration:underline}
  .local-cards-clean .fc-navigation{display:flex;align-items:center;justify-content:center;gap:20px;margin-top:22px}.local-cards-clean .fc-navigation .fc-shuffle-btn{margin:0;padding:12px;font-size:22px;min-width:44px}.local-train-verb{width:100%;margin:20px 0;padding:17px;border-radius:16px;border:1px solid var(--border);background:var(--surface-strong);color:var(--accent);font:600 18px Inter,system-ui;cursor:pointer}.local-train-verb:disabled{opacity:.5}.local-card-empty{padding:36px 20px;text-align:center;color:var(--muted)}
  body>nav{display:flex!important;align-items:center!important;flex-wrap:nowrap!important;gap:10px!important}body>nav .level-menu{margin-right:auto;display:inline-flex!important;width:auto!important;flex:0 0 auto!important;grid-area:auto!important}body>nav .level-toggle{width:auto!important;min-width:52px!important;padding:9px 12px!important;font-size:15px!important}body>nav .level-toggle small{display:none!important}body>nav .nav-logo{white-space:nowrap}body>nav a[href*=teacher],body>nav #archetypeBtn,body>nav .teacher-link,body>nav .archetype-btn{display:none!important}
  .local-sentence-practice{margin:12px 0 20px}.local-sentence-practice button{margin:6px}.local-cards-clean .fc-marks[hidden],.local-cards-clean .fc-navigation[hidden]{display:none!important}
  @media(max-width:600px){.local-card-options{align-items:stretch}.local-card-modes{flex-basis:100%}.local-card-selection{grid-template-columns:1fr}.local-card-selection select{width:100%}.local-card-modes button{padding:12px 8px}body>nav .level-menu{margin-right:0}}
  `;document.head.append(css);ready=true;updateFCControls();renderFC();
 });
})();
