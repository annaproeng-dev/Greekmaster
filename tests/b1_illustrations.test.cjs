const fs=require('node:fs'),assert=require('node:assert/strict');
const after=JSON.parse(fs.readFileSync('scripts/content/verb-illustrations.json','utf8'));
const batch=JSON.parse(fs.readFileSync('scripts/content/b1-illustrations-batch-20261207.json','utf8'));
assert.equal(Object.keys(batch).length,20);
for(const [verb,image] of Object.entries(batch))assert.deepEqual(after[verb],image,'Batch mapping differs: '+verb);
const verbs=JSON.parse(fs.readFileSync('scripts/content/b1-verb-list.json','utf8'));
for(const [verb,image] of Object.entries(batch)){assert(verbs.some(v=>v.greek===verb),verb);assert(fs.existsSync(image.image),image.image);assert(image.sentence&&image.ru&&image.en);}
assert.equal(Object.values(batch).filter(x=>x.mode==='built-in image_gen').length,2);
console.log('20 missing B1 illustrations connected; valid images and examples');
