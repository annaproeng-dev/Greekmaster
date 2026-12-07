const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,channel:'chrome'});const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{localStorage.setItem('greekOnboarding:guest','done');localStorage.setItem('greekTrainerLang','ru');});
await p.goto('http://localhost:8000/index.html?section=flashcards&level=b1&verbLevel=b1&verbSubset=all');await p.waitForSelector('#sec-flashcards.active .verb-filter-bar');
const result=await p.evaluate(()=>{const failures=[];const seen=new Set();for(let i=0;i<fcDeck.length;i++){fcIdx=i;renderFC();const v=fcDeck[i],expected=v.imperfect||A2_IMPERFECT_DICTIONARY[v.greek],chip=document.getElementById('fcImperfectLbl');if(!expected||chip.hidden||!chip.textContent.includes(expected))failures.push(v.greek);seen.add(v.id);}return {total:seen.size,failures};});
assert.equal(result.total,135);assert.deepEqual(result.failures,[]);
await p.setViewportSize({width:390,height:844});await p.evaluate(()=>{fcIdx=fcDeck.findIndex(v=>v.greek==='ξεχνάω / ξεχνώ');renderFC();document.getElementById('fcCard').classList.add('revealed');});
assert.match(await p.locator('#fcImperfectLbl').innerText(),/ξεχνούσα/);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await p.locator('#sec-flashcards [data-verb-filter=level]').selectOption('a2');assert(await p.locator('#fcImperfectLbl').isHidden());
assert.deepEqual(errors,[]);await browser.close();console.log('All 135 B1 cards show their explicit imperfect, including A2 revision entries; A2 remains three forms; mobile OK');})().catch(e=>{console.error(e);process.exit(1)});
