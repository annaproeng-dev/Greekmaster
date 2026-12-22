/* Preview-only shell shared by legacy exercise pages. Never runs on the public site. */
(function(){
 var legacyParams=new URLSearchParams(location.search);
 if(['localhost','127.0.0.1'].includes(location.hostname)&&location.pathname==='/index.html'&&(!legacyParams.get('section')||legacyParams.get('section')==='home')&&legacyParams.get('view')!=='olympus'){
  location.replace(legacyParams.get('view')==='verbs'?'/home.html#/verbs':legacyParams.get('view')==='lessons'?'/#/lessons':'/#/home');return;
 }
 if(document.body.dataset.page==='assessment'||location.pathname.endsWith('/diagnostic.html')){
  var brand=document.querySelector('header .brand')||document.querySelector('header > a');
  if(brand){brand.href='/#/home';brand.textContent='🇬🇷 ελληνικά';var levelPicker=document.createElement('select');levelPicker.setAttribute('aria-label','Уровень');levelPicker.style.cssText='margin-left:10px;padding:8px;border:1px solid #cbddec;border-radius:10px;background:white;color:#125fa9;font-weight:700';levelPicker.innerHTML='<option value="a2">A2</option><option value="b1">B1</option>';var selected=new URLSearchParams(location.search).get('level')||(document.body.dataset.page==='assessment'?'a2':localStorage.getItem('greekStudyLevel'))||'a2';levelPicker.value=selected==='b1'?'b1':'a2';levelPicker.addEventListener('change',function(){localStorage.setItem('greekStudyLevel',levelPicker.value);if(document.body.dataset.page==='assessment'){var u=new URL(location.href);u.searchParams.set('level',levelPicker.value);location.assign(u.href);}});brand.after(levelPicker);}
 }
 if(document.getElementById('preview-learning-nav'))return;
 var css=document.createElement('style');css.textContent='body>nav .nav-links{display:none!important}.exam-skill-card[data-module="grammar"]{display:none!important}body{padding-bottom:90px!important}#preview-learning-nav{position:fixed;inset:auto 0 0;z-index:500;display:flex;justify-content:space-around;gap:4px;padding:10px 6px max(10px,env(safe-area-inset-bottom));background:var(--surface-strong,#fffdf8);border-top:1px solid var(--border,#d4e0ea)}#preview-learning-nav a{flex:1;min-width:0;display:grid;justify-items:center;gap:3px;padding:7px 3px;text-decoration:none;color:var(--muted,#63778a);font:500 13px/1.3 Inter,system-ui,sans-serif}#preview-learning-nav a .learning-nav-icon{font-size:23px}#preview-learning-nav a[aria-current=page]{color:var(--accent,#0d5eaf);font-weight:700}@media(max-width:400px){#preview-learning-nav a{font-size:11px}}';css.textContent+='@media(max-width:899px){#preview-learning-nav .learning-nav-grammar,#preview-learning-nav .learning-nav-dictionary-full{display:none}}@media(min-width:900px){#preview-learning-nav .learning-nav-dictionary-short{display:none}body{padding-left:220px!important;padding-bottom:0!important}#preview-learning-nav{inset:0 auto 0 0;width:210px;flex-direction:column;justify-content:flex-start;padding:95px 12px 20px;border-top:0;border-right:1px solid var(--border,#d4e0ea)}#preview-learning-nav a{flex:0;display:flex;justify-content:flex-start;align-items:center;gap:14px;padding:14px;font-size:16px}}';css.textContent+='@media(max-width:899px){body{padding-bottom:calc(62px + env(safe-area-inset-bottom))!important}#preview-learning-nav{box-sizing:border-box;height:calc(62px + env(safe-area-inset-bottom));padding:0 0 env(safe-area-inset-bottom);gap:0;align-items:stretch}#preview-learning-nav a{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;padding:0 3px;min-height:44px;font-size:11px;line-height:1.25}#preview-learning-nav .learning-nav-icon{font-size:19px;line-height:1}}';document.head.append(css);
 var nav=document.createElement('div');nav.id='preview-learning-nav';nav.setAttribute('role','navigation');nav.setAttribute('aria-label','Разделы обучения');
 var params=new URLSearchParams(location.search),section=params.get('section'),module=params.get('module'),group=location.pathname.includes('exam')||location.pathname.includes('assessment')?'exam':section==='verbs'||section==='practice'||section==='flashcards'?'verbs':section==='phrases'?'lessons':'home';if(module==='grammar')group='lessons';
 var filePreview=location.protocol==='file:';
 var home=filePreview?'home.html':'/';
 var pagePrefix=filePreview?'':'/';
 var destinations={
  home:home+'#/home',lessons:home+'#/lessons',
  grammar:pagePrefix+'exam.html?module=grammar',exam:pagePrefix+'exam.html',
  dictionary:home+'#/dictionary'
 };
 function verbDestination(){
  var destination=new URL('home.html',location.href),filters=new URLSearchParams(location.search);
  for(var key of ['level','verbLevel','verbSubset','verbLesson','lesson']){
   if(filters.has(key))destination.searchParams.set(key,filters.get(key));
  }
  destination.hash='/verbs';
  return filePreview?destination.href:destination.pathname+destination.search+destination.hash;
 }
 [['home','🏠','Главная'],['verbs','📖','Глаголы'],['lessons','📚','Уроки'],['exam','🎯','Экзамен'],['dictionary','📒','Мой словарь']].forEach(function(n){
  var a=document.createElement('a');
  a.href=n[0]==='verbs'?verbDestination():destinations[n[0]];
  a.className='learning-nav-'+n[0];
  var label=n[0]==='dictionary'
   ?'<span class="learning-nav-dictionary-full">Мой словарь</span><span class="learning-nav-dictionary-short">Словарь</span>'
   :n[2];
  a.innerHTML='<span class="learning-nav-icon" aria-hidden="true">'+n[1]+'</span>'+label;
  if(group===n[0])a.setAttribute('aria-current','page');
  a.addEventListener('click',function(e){
   if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
   if(n[0]==='verbs')a.href=verbDestination();
   if(typeof navigateLearningPage==='function'){
    e.preventDefault();
    navigateLearningPage(a.href);
   }
  });
  nav.append(a);
 });
 document.body.append(nav);
 var heroesButton=document.getElementById('archetypeBtn'),settingsPanel=document.querySelector('.nav-more-panel');
 if(heroesButton&&settingsPanel){
  var heroMenu=document.createElement('button');heroMenu.type='button';heroMenu.className='lang-btn mobile-heroes-menu';heroMenu.textContent='🎭 Задания героев';heroMenu.addEventListener('click',function(){settingsPanel.closest('details').open=false;heroesButton.click();});settingsPanel.prepend(heroMenu);
  css.textContent+=' .mobile-heroes-menu{display:none!important}@media(max-width:760px){#archetypeBtn{display:none!important}.mobile-heroes-menu{display:flex!important;align-items:center;justify-content:center;min-height:44px;font-size:13px}}';
 }

 function leave(path){if(typeof navigateLearningPage==='function')navigateLearningPage(path);else location.href=path;}
 document.addEventListener('click',function(e){if(e.target.closest('body > nav .nav-logo')){e.preventDefault();e.stopImmediatePropagation();leave('/#/home');}},true);
 document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var u=new URL(a.href,location.href);if(u.origin===location.origin&&u.searchParams.get('section')==='home'){e.preventDefault();e.stopImmediatePropagation();leave(u.searchParams.get('view')==='lessons'?'/#/lessons':u.searchParams.get('view')==='verbs'?'/home.html#/verbs':'/#/home');}},true);
 var returnTo=params.get('returnTo');
 if(returnTo&&returnTo.startsWith('/#/')){var back=document.createElement('a');back.href=returnTo;back.textContent='← Назад к глаголам';back.style.cssText='display:block;margin:20px auto;max-width:1100px;padding:12px 20px;color:var(--accent,#0d5eaf);font:600 16px Inter,sans-serif';var wrap=document.querySelector('.wrap');if(wrap)wrap.prepend(back);}

})();
