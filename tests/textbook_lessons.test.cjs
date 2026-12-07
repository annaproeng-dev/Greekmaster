const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scope=vm.createContext({window:{},localStorage:{getItem(){return null},setItem(){}}});
for(const file of ['data.js','textbook-lessons.js','b1-vocabulary.js'])vm.runInContext(fs.readFileSync(file,'utf8'),scope);
const lessons=scope.window.TEXTBOOK_LESSONS;
assert.equal(lessons.length,29);
assert.equal(lessons.filter(l=>l.level==='A2').length,20);
assert.equal(lessons.filter(l=>l.level==='B1').length,9);
const dictionary=JSON.parse(vm.runInContext('JSON.stringify([...ALL_VERBS,...B1_VERB_LIST])',scope));
assert.equal(new Set(dictionary.map(v=>v.id)).size,dictionary.length);
for(const l of lessons){
 assert(l.verbIds.length>0,l.id);assert.equal(new Set(l.verbIds).size,l.verbIds.length,l.id);
 for(const id of l.verbIds)assert(dictionary.some(v=>v.id===id),l.id+' '+id);
 assert(l.title&&l.sourcePages.length,l.id);
}
const b1=JSON.parse(fs.readFileSync('scripts/content/klik-b1-lessons.json','utf8'));
for(const l of lessons.filter(l=>l.level==='B1')){
 const source=b1.lessons.find(x=>x.id===l.id);assert.equal(l.name,source.name);assert.equal(l.words.length,source.words.length);
 for(const w of l.words.filter(w=>w.kind==='verb'))assert(l.verbs.some(gr=>gr===w.greek||gr.split(' / ').includes(w.greek)),l.id+' '+w.greek);
}
// All three trainer views use the exact same ids for every lesson, including reused A2 verbs in B1.
const app=fs.readFileSync('app.js','utf8').split('function practicePersonLabel')[0];
for(const l of lessons){
 const query='?section=verbs&verbLevel='+l.level.toLowerCase()+'&verbSubset=all&verbLesson='+l.id.replace('-',':');
 const ctx=vm.createContext({URLSearchParams,location:{search:query,pathname:'/index.html'},localStorage:{getItem(){return null},setItem(){}},window:{TEXTBOOK_LESSONS:lessons}});
 for(const file of ['data.js','b1-vocabulary.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
 vm.runInContext(app,ctx);
 const ids=JSON.parse(vm.runInContext('JSON.stringify(dictionaryVerbs().map(v=>v.id).sort())',ctx));
 assert.deepEqual(ids,[...l.verbIds].sort(),l.id);
 assert(vm.runInContext('learningVerbs().every(v=>v.conj_pres)',ctx),'No invented paradigms');
}
console.log('29 textbook lessons: ids, source vocabulary and identical filter membership OK');
for(const l of lessons){
 for(const w of l.words.filter(w=>w.kind==='verb')){
  assert(l.verbIds.includes(w.verbId),l.id+' missing stable word-to-verb link');
  const entry=dictionary.find(v=>v.id===w.verbId);assert(entry,l.id+' unknown linked verb');
  assert(entry.greek===w.greek||entry.greek.split(' / ').includes(w.greek),l.id+' wrong linked verb');
 }
 if(l.level==='A2'&&!l.reviewOf)for(const e of l.evidence)for(const pdf of e.pdfPages){const start=l.sourcePages[0],next=lessons.find(x=>x.level==='A2'&&x.number===l.number+1),end=next?next.sourcePages[0]-1:289;assert(2*pdf-3>=start&&2*pdf-4<=end,l.id+' source page outside lesson');}
}
const four=lessons.find(l=>l.id==='a2-4'),five=lessons.find(l=>l.id==='a2-5');
for(const id of ['εχω','πηγαινω']){assert(!four.verbIds.includes(id));}
console.log('Stable verb links and reviewed A2 chapter boundary corrections OK');

for(const l of lessons.filter(l=>l.level==='A2')){assert(l.words.some(w=>w.kind==='word'));assert(l.words.some(w=>w.kind==='phrase'));assert(l.reviewStatus.startsWith('reviewed-'));if(l.reviewOf)for(const w of l.words)assert(l.reviewOf.includes(w.reviewSourceLesson));}
