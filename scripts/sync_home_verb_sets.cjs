/* Keep the home trainer's A2 set membership in sync without changing lesson vocabulary. */
const fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({window:{},localStorage:{getItem(){return null},setItem(){}}});
vm.runInContext(fs.readFileSync('data.js','utf8'),ctx);vm.runInContext(fs.readFileSync('home-data.js','utf8'),ctx);
const verbs=JSON.parse(vm.runInContext('JSON.stringify(ALL_VERBS)',ctx));
const byId=new Map(verbs.map(v=>[v.id,v]));const existing=ctx.window.ALTERNATIVE_VERBS;
for(const v of existing){const current=byId.get(v.id)||verbs.find(x=>x.greek===v.greek);if(current)v.learningSet=current.learningSet;}
for(const v of verbs)if(!existing.some(x=>x.id===v.id||x.greek===v.greek))existing.push(v);
fs.writeFileSync('home-data.js','window.ALTERNATIVE_VERBS='+JSON.stringify(existing)+';\n');
console.log('Home A2 core:',existing.filter(v=>v.learningSet==='core').length);
