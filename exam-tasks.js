/* Shared exercise formats. Answers are strings; grading happens only on submission. */
window.ExamTasks=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const normalize=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[.,;·!?]/g,'').replace(/\s+/g,' ');
 const digits={'οκτώ':'8','οχτώ':'8','δέκα':'10','δώδεκα':'12','δεκαπέντε':'15','είκοσι':'20','δεκαοκτώ':'18','είκοσι τέσσερα':'24','τριάντα δύο':'32','δεκατέσσερα':'14','είκοσι δύο':'22'};
 const canonical=v=>normalize(digits[String(v).trim()]||v);
 function correct(q,value){return [q.answer,...(q.accepted||[])].some(a=>canonical(a)===canonical(value));}
 function score(packs,answers){const qs=packs.flatMap(p=>p.questions);return {correct:qs.filter(q=>correct(q,answers[q.id])).length,total:qs.length,points:qs.reduce((s,q)=>s+(correct(q,answers[q.id])?(q.weight||1):0),0),max:qs.reduce((s,q)=>s+(q.weight||1),0)};}
 function letterMatch(pack){return pack.kind==='choice'&&pack.questions.length>1&&pack.questions.every(q=>q.options?.length>3&&q.options.every(o=>/^[Α-Ω]$/.test(o)));}
 function text(pack){
   if(letterMatch(pack)&&/^[Α-Ω]\.\s/.test(pack.text||''))return `<div class="exam-adverts" lang="el">${pack.text.split(/\n\n(?=[Α-Ω]\.\s)/).map(block=>`<article class="exam-advert"><span class="exam-advert-letter">${esc(block[0])}</span><p>${esc(block.slice(3))}</p></article>`).join('')}</div>`;
   return `<article class="exam-passage" lang="el">${esc(pack.text).replace(/\[(\d+)\]/g,'<span class="gap-marker">___ $1 ___</span>')}</article>`;
 }
 function controls(pack,answers,{locked=false,checked=false,prefix=''}={}){
   const feedback=q=>checked?`<p class="task-feedback ${correct(q,answers[q.id])?'is-correct':'is-wrong'}">${correct(q,answers[q.id])?'✓ Верно':'Правильный ответ: '+esc(q.answer)}${!correct(q,answers[q.id])&&q.explanation?`<br><small>${esc(q.explanation)}</small>`:''}</p>`:'';
   if(letterMatch(pack)){const letters=[...new Set(pack.questions.flatMap(q=>q.options))].sort((a,b)=>a.localeCompare(b,'el'));return `<p class="exam-note">Соотнеси каждое утверждение с объявлением: выбери его букву.</p><div class="exam-letter-matching">${pack.questions.map((q,i)=>`<fieldset class="exam-letter-task"><legend lang="el">${i+1}. ${esc(q.stem)}</legend><div class="exam-letter-options">${letters.map(o=>`<label class="${answers[q.id]===o?'selected':''}"><input type="radio" name="${q.id}" data-task-answer="${q.id}" value="${esc(o)}" ${answers[q.id]===o?'checked':''} ${locked?'disabled':''}><span lang="el">${esc(o)}</span></label>`).join('')}</div>${feedback(q)}</fieldset>`).join('')}</div>`;}
   if(pack.kind==='fragment')return `<p class="exam-note">Впиши рядом с фрагментом номер подходящего пропуска. Некоторые варианты лишние. Каждый фрагмент используется один раз.</p><div class="fragment-bank">${pack.bank.map((fragment,i)=>{const index=pack.questions.findIndex(q=>answers[q.id]===fragment);return `<label><span lang="el">${esc(fragment)}</span><input type="text" inputmode="numeric" pattern="[1-${pack.questions.length}]" maxlength="1" aria-label="Номер пропуска для: ${esc(fragment)}" data-fragment-pack="${prefix+pack.id}" data-fragment="${i}" value="${index>=0?index+1:''}" ${locked?'disabled':''}></label>`;}).join('')}</div>${checked?pack.questions.map((q,i)=>`<div class="task-feedback ${correct(q,answers[q.id])?'is-correct':'is-wrong'}">${i+1}: ${esc(answers[q.id]||'—')} ${correct(q,answers[q.id])?'✓':'→ '+esc(q.answer)}</div>`).join(''):''}`;
   return pack.questions.map((q,i)=>`<fieldset class="exam-task"><legend lang="el">${i+1}. ${esc(q.stem)}</legend>${pack.kind==='input'?`<input class="exam-short-answer" aria-label="${esc(q.stem)}" lang="el" data-task-answer="${q.id}" value="${esc(answers[q.id]||'')}" maxlength="100" ${locked?'disabled':''}>`:`<div class="exam-task-options">${q.options.map((o,j)=>`<label><input type="radio" name="${q.id}" data-task-answer="${q.id}" value="${esc(o)}" ${answers[q.id]===o?'checked':''} ${locked?'disabled':''}><span lang="el">${esc(o)}</span></label>`).join('')}</div>`}${feedback(q)}</fieldset>`).join('');
 }
 function assignFragment(pack,answers,fragment,index){
   const value=pack.bank[fragment];if(value===undefined)return;
   const q=pack.questions[index-1];if(index!==''&&(!Number.isInteger(Number(index))||!q))return false;
   pack.questions.forEach(item=>{if(answers[item.id]===value)delete answers[item.id];});
   if(q)answers[q.id]=value;return true;
 }
 return {esc,normalize,correct,score,text,controls,assignFragment};
})();
