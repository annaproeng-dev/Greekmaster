const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function context(search){const scope=vm.createContext({window:{},localStorage:{getItem(){return null},setItem(){}},URLSearchParams,location:{search,pathname:'/index.html'}});for(const file of ['data.js','textbook-lessons.js','b1-vocabulary.js'])vm.runInContext(fs.readFileSync(file,'utf8'),scope);vm.runInContext(fs.readFileSync('app.js','utf8').split('function practicePersonLabel')[0],scope);return scope;}
const core=context('?verbLevel=a2&verbSubset=core'),extra=context('?verbLevel=a2&verbSubset=additional'),b1=context('?verbLevel=b1');
assert.equal(vm.runInContext('dictionaryVerbs().length',core),123);assert.equal(vm.runInContext('dictionaryVerbs().length',extra),75);
const source=JSON.parse(fs.readFileSync('docs/learning/a2-core-pdf-comparison-2026-12-07.json','utf8'));
for(const v of [...source.alreadyCore,...source.inAdditional])assert(vm.runInContext('dictionaryVerbs().some(v=>v.id==='+JSON.stringify(v.id)+')',core),v.greek);
const smile=JSON.parse(vm.runInContext('JSON.stringify(dictionaryVerbs().find(v=>v.greek==="χαμογελάω / χαμογελώ"))',core));assert(smile);assert.equal(smile.past,'χαμογέλασα');assert.equal(smile.future,'θα χαμογελάσω');
for(const forms of [smile.conj_pres,smile.conj_past,smile.conj_fut])assert.equal(forms.length,6);
assert.equal(smile.conj_past[3],'χαμογελάσαμε');assert.equal(smile.conj_fut[2],'θα χαμογελάσει');
const b1Entries=JSON.parse(vm.runInContext('JSON.stringify(dictionaryVerbs().map(v=>({id:v.id,greek:v.greek,past:v.past,future:v.future,imperfect:v.imperfect,russian:v.russian,english:v.english})))',b1));
assert.equal(b1Entries.length,135);assert(!b1Entries.some(v=>v.id===smile.id));
if(fs.existsSync('/tmp/b1-before-a2-set-update.json'))assert.deepEqual(b1Entries,JSON.parse(fs.readFileSync('/tmp/b1-before-a2-set-update.json','utf8')));
console.log('A2 core 123, additional 75; all teacher-list entries included; smile paradigms valid; B1 unchanged');
