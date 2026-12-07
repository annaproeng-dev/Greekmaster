// A2 vocabulary expansion: explicit reviewed paradigms and contextual practice.
const A2_VERB_ADDITIONS = __NEW_VERBS__;
const A2_EXISTING_CONTEXTS = __OLD_CONTEXTS__;
const B1_DEFERRED_VERBS = ['αισθάνομαι','λατρεύω','ανυπομονώ','πνίγομαι','ανησυχώ'];
for(const verb of A2_VERB_ADDITIONS){
  verb.id=makeVerbId(verb.greek);
  EXTRA_VERBS.push(verb); ALL_VERBS.push(verb);
  EXTRA_PARADIGMS[verb.greek]=[verb.conj_pres,verb.conj_past,verb.conj_fut];
  if(verb.group==='b1')B1_VERBS.add(verb.greek);
  if(verb.group==='b2')B2_VERBS.add(verb.greek);
  if(verb.group==='omai')OMAI_VERBS.add(verb.greek);
  if(verb.irregular)IRREGULAR_VERBS.add(verb.greek);
  if(!verb.aoristSupported)UNSUPPORTED_AORIST.add(verb.greek);
  for(const topic of verb.topics)if(!TOPIC_VERBS[topic].includes(verb.greek))TOPIC_VERBS[topic].push(verb.greek);
}
const A2_EXISTING_TOPIC_ADDITIONS = {
  'γίνομαι':['work','daily'],'λείπω':['daily','work'],'ξεχνάω / ξεχνώ':['daily','work'],
  'παίρνω μέρος':['social','holiday'],'περνάω / περνώ':['travel','daily'],
  'πέφτω':['daily','health'],'προσέχω':['health','home'],'σκέφτομαι':['social','work']
};
for(const [greek,topics] of Object.entries(A2_EXISTING_TOPIC_ADDITIONS)){
  const verb=ALL_VERBS.find(v=>v.greek===greek);
  for(const topic of topics){if(!verb.topics.includes(topic))verb.topics.push(topic);if(!TOPIC_VERBS[topic].includes(greek))TOPIC_VERBS[topic].push(greek);}
}
const A2_CONTEXT_VARIANTS = {
  'κρατάω / κρατώ':[
    {template:'Στα χέρια της {v} λουλούδια.',p:2,tense:'pres',ru:'В руках она держит цветы.',en:'She is holding flowers in her hands.'},
    {template:'{v} το μωρό στην αγκαλιά της.',p:2,tense:'pres',ru:'Она держит младенца на руках.',en:'She is holding the baby in her arms.'},
    {template:'{v} μια φραντζόλα ψωμί.',p:2,tense:'pres',ru:'Она держит буханку хлеба.',en:'She is holding a loaf of bread.'}
  ],
  'παίρνω':[
    {template:'{v} τον γιο μου από το σχολείο στις 13:05.',p:0,tense:'pres',ru:'Я забираю сына из школы в 13:05.',en:'I pick up my son from school at 13:05.'},
    {template:'{v} την κόρη μου από το νηπιαγωγείο στις 13:05.',p:0,tense:'pres',ru:'Я забираю дочь из садика в 13:05.',en:'I pick up my daughter from kindergarten at 13:05.'},
    {template:'{v} τον γιο μου από το νηπιαγωγείο στις 13:05.',p:0,tense:'pres',ru:'Я забираю сына из садика в 13:05.',en:'I pick up my son from kindergarten at 13:05.'}
  ]
};
const A2_TOPIC_TO_SITUATION={daily:'daily',food:'food',home:'daily',work:'work',travel:'travel',shopping:'shopping',health:'doctor',social:'social',picnic:'social',doctor:'doctor',hotel:'hotel',holiday:'social',visa:'visa',lost:'lost'};
const A2_TOPIC_TO_PHRASE={home:'personal',travel:'directions',social:'opinion'};
const A2_CONTEXT_SITUATIONS=[];
for(const verb of ALL_VERBS){
  verb.level='A2';
  const base=A2_EXISTING_CONTEXTS[verb.greek]||{template:verb.contextTemplate,ru:verb.ex_ru,en:verb.ex_en,p:verb.contextPerson||0,tense:verb.contextTense||'pres'};
  const contexts=[base,...(A2_CONTEXT_VARIANTS[verb.greek]||[])];
  verb.contexts=contexts.map((context,index)=>{
    const answer=verb['conj_'+context.tense][context.p];
    const sentence=context.template.replace('{v}',answer);
    const gr=sentence.charAt(0).toLocaleUpperCase('el-GR')+sentence.slice(1);
    const cat=A2_TOPIC_TO_SITUATION[verb.topics[0]]||'daily';
    const id=`context-${verb.id}-${index+1}`;
    const item={id,kind:'context',level:'A2',verbIds:[verb.id],cat,topics:[...verb.topics],image:`assets/phrases/topics/${cat}.png`,
      lines:[context.template.replace('{v}','___')],full:[gr],answers:[answer],answer,
      en:context.en,ru:context.ru,translations:{en:[context.en],ru:[context.ru]},
      speakers:[{en:'Speaker',ru:'Говорящий',gender:'female'}],lineSpeakers:[0],tense:context.tense,person:context.p};
    A2_CONTEXT_SITUATIONS.push(item);SITUATIONS.push(item);
    for(const topic of verb.topics){
      const phraseCat=A2_TOPIC_TO_PHRASE[topic]||topic;
      if(!EXAM_PHRASES.some(phrase=>phrase.cat===phraseCat&&phrase.gr===gr))EXAM_PHRASES.push({cat:phraseCat,gr,en:context.en,ru:context.ru,verbId:verb.id});
    }
    return {id,gr,ru:context.ru,en:context.en,person:context.p,tense:context.tense};
  });
  const first=verb.contexts[0];
  verb.ex_gr=first.gr;verb.ex_ru=first.ru;verb.ex_en=first.en;
}
const A2_CONTEXT_RECORDINGS = __CONTEXT_AUDIO__;
Object.assign(SITUATION_RECORDINGS,A2_CONTEXT_RECORDINGS);
// Practical exam preparation priorities; these are editorial sets, not an official word quota.
const A2_CORE_ADDITIONS=new Set([
 'αγαπάω / αγαπώ','ακυρώνω','νοικιάζω','καλώ','προσκαλώ','ξεκινάω / ξεκινώ','νιώθω','κουράζομαι','γελάω / γελώ','κερδίζω','χαμογελάω / χαμογελώ',
 'αρέσω','κρατάω / κρατώ','ακούω','κοιτάζω','δείχνω','αφήνω','πιάνω','χάνω','βρίσκομαι','γυρίζω','επιστρέφω',
 'αρχίζω','τελειώνω','σταματάω / σταματώ','χρησιμοποιώ','διορθώνω','κοιμάμαι','ξυπνάω / ξυπνώ','ντύνομαι',
 'ξεκουράζομαι','πεινάω / πεινώ','μαγειρεύω','ετοιμάζω','καθαρίζω','ρωτάω / ρωτώ','απαντάω / απαντώ','εξηγώ',
 'συναντάω / συναντώ','γνωρίζω','ευχαριστώ','βοηθάω / βοηθώ','παίζω','θυμάμαι','νομίζω','πιστεύω',
 'προτιμάω / προτιμώ','περπατάω / περπατώ','οδηγώ','ψωνίζω','δοκιμάζω','κοστίζω','φροντίζω','λυπάμαι',
 'σπουδάζω','συμπληρώνω','υπογράφω','καταθέτω','πρέπει','βρέχει','χιονίζει'
]);
const A2_ORIGINAL_ADDITIONAL=new Set(['κλέβω','παίρνω μέρος']);
const A2_ORIGINAL_VERBS=new Set(ALL_VERBS.slice(0,64).map(v=>v.greek));
const A2_LEARNING_SETS=[
 {id:'core',ru:'Основные для подготовки к A2',en:'Core for A2 preparation',verbIds:[]},
 {id:'additional',ru:'Дополнительные',en:'Additional verbs',verbIds:[]}
];
for(const v of ALL_VERBS){
 v.learningSet=((A2_ORIGINAL_VERBS.has(v.greek)&&!A2_ORIGINAL_ADDITIONAL.has(v.greek))||A2_CORE_ADDITIONS.has(v.greek))?'core':'additional';
 A2_LEARNING_SETS.find(set=>set.id===v.learningSet).verbIds.push(v.id);
}
