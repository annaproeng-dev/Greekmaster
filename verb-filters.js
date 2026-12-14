/* Shared level, textbook lesson and learning-set controls. */
(() => {
  const tr=(ru,en)=>lang==='ru'?ru:en;

  function selection(){
    const p=new URLSearchParams(location.search);
    const old=p.get('verbSet')||selectedLearningSet;
    return {
      level:p.get('verbLevel')||(['a2','b1','all'].includes(old)?old:'a2'),
      subset:p.get('verbSubset')||(['core','additional'].includes(old)?old:'all'),
      lesson:p.get('verbLesson')||(p.get('lesson')?'a2:'+p.get('lesson'):'')
    };
  }
  function options(select,items,value){
    select.replaceChildren(...items.map(([id,text,disabled=false])=>{const o=document.createElement('option');o.value=id;o.textContent=text;o.disabled=disabled;return o;}));
    select.value=value;
  }
  const bars=[];
  function refresh(){
    const state=selection();
    for(const {bar,level,lesson,subset,note,count,sectionId,reset} of bars){
      options(level,[['all',tr('Все уровни','All levels')],['a2','A2'],['b1','B1']],state.level);
      const lessons=[['',tr('Все уроки','All lessons')]];
      for(const unit of window.TEXTBOOK_LESSONS||[]){if(state.level!=='all'&&unit.level.toLowerCase()!==state.level)continue;lessons.push([unit.id.replace('-',':'),tr('Урок ','Lesson ')+unit.number+' — '+(lang==='ru'?unit.name:unit.title)+' · '+unit.book]);}
      options(lesson,lessons,state.lesson);
      const pending=state.level==='b1';
      options(subset,[['all',tr('Все','All')],['core',tr('Основные','Core'),pending],['additional',tr('Дополнительные','Additional'),pending],...(state.level==='a2'?[]:[['klik',tr('Из уроков Κλικ B1','From Klik B1 lessons')]])],state.subset);
      note.textContent=pending?tr('Основной и дополнительный наборы B1 ещё нужно определить. Уроки доступны по подборкам из Κλικ B1.','B1 core and additional sets are pending review. Lessons use the Κλικ B1 vocabulary selections.'):
        state.level==='all'&&['core','additional'].includes(state.subset)?tr('Основной и дополнительный наборы пока определены только для A2.','Core and additional sets are currently defined for A2 only.'):'';
      if(sectionId==='sec-practice'&&learningVerbs().length<dictionaryVerbs().length)note.textContent+=' '+tr('Для упражнений на спряжение полные формы доступны у ','Full paradigms for conjugation exercises are available for ')+learningVerbs().length+tr(' из ',' of ')+dictionaryVerbs().length+tr(' глаголов.',' verbs.');
      note.hidden=!note.textContent;
      const found=sectionId==='sec-flashcards'?fcDeck.length:sectionId==='sec-practice'?dictionaryVerbs().length:document.querySelectorAll('#verbTbody .verb-row').length;
      count.textContent=tr('Найдено глаголов: ','Verbs found: ')+found;
      reset.hidden=found>0;reset.textContent=tr('Сбросить фильтры','Reset filters');
      const labels=bar.querySelectorAll('[data-filter-label]');
      labels[0].textContent=tr('Уровень глаголов','Verb level');labels[1].textContent=tr('Урок','Lesson');labels[2].textContent=tr('Набор','Set');
    }
  }
  function update(key,value){
    const state=selection();state[key]=value;
    if(key==='level'){state.lesson='';state.subset='all';}
    const url=new URL(location.href);
    url.searchParams.set('verbLevel',state.level);url.searchParams.set('verbSubset',state.subset);
    if(state.lesson)url.searchParams.set('verbLesson',state.lesson);else url.searchParams.delete('verbLesson');
    url.searchParams.delete('lesson');url.searchParams.delete('verbSet');url.searchParams.delete('verb');
    history.replaceState(history.state,'',url);
    selectedLearningSet=state.level==='b1'?'b1':state.subset==='all'?state.level:state.subset;
    appStorage.setItem('greekLearningSet',selectedLearningSet);
    for(const id of ['verbGroup','verbTranslation','flashTopic','flashGroup','practiceTopic']){const el=document.getElementById(id);if(el)el.value='all';}
    const search=document.getElementById('verbSearch');if(search)search.value='';
    practicePool=learningVerbs().filter(v=>v.conj_pres);
    setupControls();applyFlashFilter();refresh();
  }
  function mount(){
    for(const id of ['sec-verbs','sec-flashcards','sec-practice']){
      const section=document.getElementById(id);if(!section)continue;
      section.querySelectorAll('[data-lesson-filter]').forEach(el=>el.remove());
      section.querySelectorAll('[data-ux-set]').forEach(el=>el.closest('label')?.remove());
      const bar=document.createElement('div');bar.className='verb-filter-bar';
      const selects=['level','lesson','subset'].map(key=>{
        const label=document.createElement('label');const title=document.createElement('span');title.dataset.filterLabel=key;
        const select=document.createElement('select');select.className='phrase-select';select.dataset.verbFilter=key;select.onchange=()=>update(key,select.value);
        label.append(title,select);bar.append(label);return select;
      });
      const count=document.createElement('p');count.className='verb-filter-count';count.setAttribute('aria-live','polite');
      const note=document.createElement('p');note.className='verb-filter-note';
      const reset=document.createElement('button');reset.type='button';reset.className='tool-btn';reset.onclick=()=>update('level','all');
      bar.append(count,note,reset);
      const views=section.querySelector('.verb-hub-return');if(views)views.after(bar);else section.prepend(bar);
      bars.push({bar,level:selects[0],lesson:selects[1],subset:selects[2],count,note,reset,sectionId:id});
    }
    const initial=selection();
    if(!new URLSearchParams(location.search).has('verbLevel')){const url=new URL(location.href);url.searchParams.set('verbLevel',initial.level);url.searchParams.set('verbSubset',initial.subset);if(initial.lesson)url.searchParams.set('verbLesson',initial.lesson);history.replaceState(history.state,'',url);practicePool=learningVerbs().filter(v=>v.conj_pres);setupControls();applyFlashFilter();}
    refresh();
  }
  document.addEventListener('DOMContentLoaded',mount);
  window.addEventListener('popstate',refresh);
  window.addEventListener('verb-filters-changed',refresh);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
