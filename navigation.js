// Shared shell behavior; learning state remains owned by the trainer.
(() => {
  const nav = document.querySelector('body > nav');
  if (!nav) return;
  const links = nav.querySelector('.nav-links');
  const more = nav.querySelector('.nav-more');
  const root = document.documentElement;
  const mobile = matchMedia('(max-width: 760px)');

  more.open = !mobile.matches;
  mobile.addEventListener('change', () => { more.open = !mobile.matches; updateKeyboard(); });

  function refresh() {
    const ru = root.lang === 'ru';
    links.setAttribute('aria-label', ru ? 'Разделы обучения' : 'Learning sections');
    more.querySelector('summary').setAttribute('aria-label', ru ? 'Настройки' : 'Settings');
    nav.querySelectorAll('.nav-links .nav-link').forEach(link => {
      if (link.classList.contains('active')) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const height = mobile.matches && !root.classList.contains('keyboard-open') ? links.getBoundingClientRect().height : 0;
    root.style.setProperty('--bottom-nav-height', `${height}px`);
  }

  function updateKeyboard() {
    const active = document.activeElement;
    const editing = active?.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]), textarea, [contenteditable=true]');
    const viewport = window.visualViewport;
    const open = mobile.matches && editing && viewport && window.innerHeight - viewport.height > 120;
    root.classList.toggle('keyboard-open', Boolean(open));
    refresh();
  }

  document.addEventListener('click', event => {
    if (mobile.matches && more.open && !more.contains(event.target)) more.open = false;
  });
  document.addEventListener('keydown', event => {
    if (mobile.matches && event.key === 'Escape' && more.open) {
      more.open = false;
      more.querySelector('summary').focus();
    }
  });
  document.addEventListener('focusin', updateKeyboard);
  document.addEventListener('focusout', () => requestAnimationFrame(updateKeyboard));
  window.visualViewport?.addEventListener('resize', updateKeyboard);
  window.addEventListener('resize', updateKeyboard);
  // Language and active section are also updated by account/exam routes.
  new MutationObserver(refresh).observe(links, {subtree:true, attributes:true, attributeFilter:['class'], childList:true, characterData:true});
  new MutationObserver(refresh).observe(root, {attributes:true, attributeFilter:['lang']});
  new ResizeObserver(refresh).observe(links);
  refresh();
})();

// Level picker is the last item in the learning navigation.
(() => {
  const rail=document.querySelector('body > nav .nav-links');if(!rail||document.body.dataset.page==='exam')return;
  const holder=document.createElement('div');holder.className='level-menu';
  const toggle=document.createElement('button');toggle.type='button';toggle.className='level-toggle';toggle.setAttribute('aria-expanded','false');
  const icon=document.createElement('span');icon.className='nav-icon';icon.textContent='A2';
  const caption=document.createElement('span');toggle.append(icon,caption);
  const menu=document.createElement('div');menu.className='level-options';menu.hidden=true;
  const buttons={};for(const level of ['a2','b1']){const button=document.createElement('button');button.type='button';button.onclick=()=>{menu.hidden=true;toggle.setAttribute('aria-expanded','false');if(current==='a2')section=document.querySelector('.nav-links > .nav-link.active')?.id.replace('nav-','')||section;select(level,true);};buttons[level]=button;menu.append(button);}
  toggle.onclick=()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden));};holder.append(toggle,menu);rail.append(holder);
  const placeholder=document.createElement('section');placeholder.className='study-level-placeholder';placeholder.hidden=true;
  const eyebrow=document.createElement('p'),title=document.createElement('h1'),description=document.createElement('p');placeholder.append(eyebrow,title,description);document.querySelector('body > nav').after(placeholder);
  const names={verbs:['Глаголы','Verbs'],flashcards:['Карточки','Flashcards'],practice:['Практика','Practice'],phrases:['Фразы','Phrases'],exam:['Экзамен','Exam']};
  function stored(){try{return localStorage.getItem('greekStudyLevel');}catch{return null;}}
  let current='a2';let section=document.body.dataset.page==='exam'?'exam':new URLSearchParams(location.search).get('section')||'verbs';if(!names[section])section='verbs';
  function render(){
    const ru=document.documentElement.lang==='ru';icon.textContent=current.toUpperCase();caption.textContent=ru?'Уровень ▴':'Level ▴';
    toggle.setAttribute('aria-label',(ru?'Уровень ':'Level ')+current.toUpperCase());
    buttons.a2.textContent=ru?'A2 · базовый':'A2 · elementary';buttons.b1.textContent=ru?'B1 · средний':'B1 · intermediate';
    for(const level of ['a2','b1'])buttons[level].setAttribute('aria-pressed',String(level===current));
    const available=['verbs','flashcards','practice'].includes(section);
    placeholder.hidden=current!=='b1'||available;document.body.classList.toggle('study-level-b1',current==='b1'&&!available);
    const b1List=document.getElementById('b1Vocabulary');if(b1List)b1List.hidden=true;
    eyebrow.textContent=ru?'УРОВЕНЬ B1':'B1 LEVEL';title.textContent=names[section][ru?0:1]+' B1';description.textContent=ru?'Скоро здесь появятся материалы для B1. Мы уже готовимся к работе над этим разделом.':'B1 materials are coming soon. We will be working on this section next.';
    if(current==='b1')for(const [id] of Object.entries(names))document.getElementById('nav-'+id)?.classList.toggle('active',id===section);
    const logo=document.querySelector('body > nav .nav-logo');if(logo?.lastChild?.nodeType===3)logo.lastChild.textContent=' '+current.toUpperCase();
  }
  function select(level,push=false){
    current=level==='b1'?'b1':'a2';try{localStorage.setItem('greekStudyLevel',current);}catch{}
    if(push){const url=new URL(location.href);url.searchParams.set('level',current);history.pushState(history.state,'',url);}
    if(current==='b1'){window.cancelAutoAdvance?.();window.stopDialogue?.();window.speechSynthesis?.cancel();}
    if(!push&&current==='b1'&&!new URLSearchParams(location.search).has('verbSet')&&!new URLSearchParams(location.search).has('verbLevel'))setLearningSet('b1');
    render();
    if(['verbs','flashcards','practice'].includes(section)){
      if(push)setLearningSet(current==='b1'?'b1':'a2');
      window.switchSection?.(section);
    }
    if(push&&current==='a2'){
      if(section==='exam'&&document.body.dataset.page!=='exam')window.navigateLearningPage?.('exam.html?level=a2');
      else if(section!=='exam'&&document.body.dataset.page==='exam')window.navigateLearningPage?.('index.html?section='+section+'&level=a2');
      else window.switchSection?.(section);
    }
  }
  rail.addEventListener('click',event=>{
    const link=event.target.closest('.nav-link');if(current!=='b1'||!link||link.parentElement!==rail)return;
    event.preventDefault();event.stopImmediatePropagation();section=link.id.replace('nav-','');
    const url=new URL(location.href);url.searchParams.set('section',section);url.searchParams.set('level','b1');history.pushState(history.state,'',url);render();if(['verbs','flashcards','practice'].includes(section))window.switchSection?.(section);
  },true);
  document.addEventListener('click',event=>{if(!holder.contains(event.target)){menu.hidden=true;toggle.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){menu.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus();}});
  window.StudyLevel={current:()=>current};
  window.addEventListener('popstate',()=>{const params=new URLSearchParams(location.search);section=names[params.get('section')]?params.get('section'):document.body.dataset.page==='exam'?'exam':'verbs';select(params.get('level')||'a2');});
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  select(new URLSearchParams(location.search).get('level')||stored()||'a2');
})();
