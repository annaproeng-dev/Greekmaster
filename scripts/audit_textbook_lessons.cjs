/* Audit canonical lesson content separately from full manual textbook review. */
const fs=require('node:fs'),vm=require('node:vm');
const scope=vm.createContext({window:{},localStorage:{getItem(){return null},setItem(){}}});
for(const file of ['data.js','b1-vocabulary.js'])vm.runInContext(fs.readFileSync(file,'utf8'),scope);
const dictionary=JSON.parse(vm.runInContext('JSON.stringify([...ALL_VERBS,...B1_VERB_LIST])',scope));
const lessons=JSON.parse(fs.readFileSync('scripts/content/textbook-lessons.json','utf8')).lessons;
const problems=[],contextTranslations=[];
for(const l of lessons){
 if(new Set(l.verbIds).size!==l.verbIds.length)problems.push({lesson:l.id,type:'duplicate-verb-id'});
 const words=new Set();
 for(const w of l.words){
  if(words.has(w.greek))problems.push({lesson:l.id,type:'duplicate-word',greek:w.greek});words.add(w.greek);
  if(!w.greek||!w.russian||!w.english)problems.push({lesson:l.id,type:'missing-translation',id:w.id});
  if(w.kind==='verb'){
   const v=dictionary.find(v=>v.id===w.verbId);
   if(!v||!l.verbIds.includes(w.verbId))problems.push({lesson:l.id,type:'invalid-verb-link',greek:w.greek});
   else if(v.russian!==w.russian)contextTranslations.push({lesson:l.id,greek:w.greek,lessonMeaning:w.russian,dictionaryMeaning:v.russian});
  }
  if(l.level==='B1'&&!l.sourcePages.includes(w.sourcePage))problems.push({lesson:l.id,type:'source-page-outside-selection',id:w.id});
 }
}
const report={date:'2026-12-07',scope:'Canonical content audit for all 29 lessons. A2 uses visually reviewed selections from 16 opening spreads and four revision sets. B1 uses reviewed vocabulary-block selections. Neither is an exhaustive textbook transcription.',lessons:lessons.length,a2Lessons:20,b1Lessons:9,a2VerbMemberships:lessons.filter(l=>l.level==='A2').reduce((n,l)=>n+l.verbIds.length,0),b1VocabularyEntries:lessons.filter(l=>l.level==='B1').reduce((n,l)=>n+l.words.length,0),b1VerbMemberships:lessons.filter(l=>l.level==='B1').reduce((n,l)=>n+l.verbIds.length,0),confirmedProblems:problems,contextualTranslationDifferences:contextTranslations,corrected:['Stable canonical ids replace BASE.indexOf on lesson word objects; links no longer resolve to verb/-1.','A2 unit 4 no longer includes έχω and πηγαίνω from the unit 5 half of PDF spread 31.'],a2VocabularyEntries:lessons.filter(l=>l.level==='A2').reduce((n,l)=>n+l.words.length,0),a2UniqueVocabulary:new Set(lessons.filter(l=>l.level==='A2').flatMap(l=>l.words.map(w=>w.greek))).size,remaining:[{type:'b1-conjugation-coverage',detail:'Dictionary-only B1 entries support lexical training; full six-person paradigms are still incomplete.'}]};
fs.writeFileSync('docs/learning/textbook-consistency-2026-12-07.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({lessons:report.lessons,a2Memberships:report.a2VerbMemberships,b1Vocabulary:report.b1VocabularyEntries,b1Memberships:report.b1VerbMemberships,problems:problems.length,contextTranslations:contextTranslations.length}));
if(problems.length)process.exitCode=1;
