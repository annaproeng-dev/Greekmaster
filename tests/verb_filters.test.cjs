const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function context(search,stored=null){
 const scope=vm.createContext({URLSearchParams,location:{search,pathname:'/index.html'},localStorage:{getItem:key=>key==='greekLearningSet'?stored:null,setItem(){}},window:{}});
 for(const file of ['data.js','textbook-lessons.js','b1-vocabulary.js'])vm.runInContext(fs.readFileSync(file,'utf8'),scope);
 vm.runInContext(fs.readFileSync('app.js','utf8').split('function practicePersonLabel')[0],scope);
 return scope;
}
for(const [query,stored,count] of [
 ['?section=verbs&level=b1',null,118],['?section=flashcards&level=b1',null,118],
 ['?section=verbs&level=a2&verbSet=b1',null,118],['?section=flashcards&level=a2&verbSet=all',null,314],
 ['?section=verbs&level=a2&verbSet=a2','b1',196],['?section=flashcards&level=a2','b1',196],
 ['?section=flashcards&level=a2',null,196]
]){
 const s=context(query,stored);assert.equal(vm.runInContext('dictionaryVerbs().length',s),count,query);
 assert.equal(vm.runInContext('new Set(dictionaryVerbs().map(v=>v.id)).size',s),count);
}
const lesson=context('?section=verbs&lesson=1');
assert(vm.runInContext('dictionaryVerbs().every(v=>HOME_LESSON_PRELIMINARY[1].includes(v.greek))',lesson));
assert(vm.runInContext('dictionaryVerbs().length>0',lesson));
const b1=context('?section=flashcards&verbSet=b1');
assert.equal(vm.runInContext('learningVerbs().length',b1),0,'dictionary entries must not enter unsupported conjugation training');
console.log('Verb filters: A2, B1, combined pool, saved selection and lesson isolation OK');
for(const [query,count] of [
 ['?section=verbs&level=a2&verbLevel=b1&verbSubset=all',135],
 ['?section=flashcards&verbLevel=a2&verbSubset=core',112],
 ['?section=verbs&verbLevel=a2&verbSubset=additional',84],
 ['?section=verbs&verbLevel=all&verbSubset=all',314],
 ['?section=verbs&verbLevel=a2&verbSubset=all&verbLesson=a2:1',13],
 ['?section=verbs&verbLevel=b1&verbLesson=a2:1',0]
]) assert.equal(vm.runInContext('dictionaryVerbs().length',context(query)),count,query);
console.log('Independent level, lesson and subset intersections OK');
