const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,channel:'chrome'});const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{localStorage.setItem('greekOnboarding:guest','done');localStorage.setItem('greekTrainerLang','ru');if(!localStorage.getItem('gm_alternative_navigation_v4'))localStorage.setItem('gm_alternative_navigation_v4',JSON.stringify({onboarded:true,level:'A2'}));});
const hub='http://localhost:8000/home.html?level=a2&verbLevel=a2&verbSubset=core#/verbs';
await p.goto(hub);await p.waitForSelector('.verb-mode-grid');assert.equal(await p.locator('.verb-mode-grid a').count(),3);assert.deepEqual(await p.locator('.verb-mode-grid strong').allTextContents(),['Карточки','Список','Тренировка']);
for(const [name,section] of [['Карточки','flashcards'],['Список','verbs'],['Тренировка','practice']]){
 await p.locator('.verb-mode-grid a').filter({hasText:name}).click();await p.waitForSelector('#sec-'+section+'.active .verb-hub-return');assert.equal(await p.locator('.verb-view-switch').count(),0);assert.equal(await p.locator('#sec-'+section+' [data-verb-filter=subset]').inputValue(),'core');
 const cookie=p.getByRole('button',{name:'Понятно',exact:true});if(await cookie.isVisible())await cookie.click();const got=p.getByRole('button',{name:'Got it',exact:true});if(await got.isVisible())await got.click();
 await p.locator('#sec-'+section+' .verb-hub-return').click();await p.waitForSelector('.verb-mode-grid');assert(new URL(p.url()).searchParams.get('verbSubset')==='core');
}
await p.locator('.verb-mode-grid a').filter({hasText:'Список'}).click();await p.waitForFunction(()=>document.querySelectorAll('#verbTbody .verb-row').length===123);
await p.locator('#sec-verbs [data-verb-filter=subset]').selectOption('additional');assert.equal(await p.locator('#verbTbody .verb-row').count(),75);
await p.locator('#preview-learning-nav a').filter({hasText:'Глаголы'}).click();await p.waitForSelector('.verb-mode-grid');assert.equal(new URL(p.url()).searchParams.get('verbSubset'),'additional');
await p.setViewportSize({width:390,height:844});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile overflow');await p.screenshot({path:'tmp/pdfs/a2-core-compare/verb-hub-mobile.png',fullPage:false});
assert.deepEqual(errors,[]);await browser.close();console.log('Separate verb hub: three cards, return links, preserved filters, A2 123/75 and mobile OK');})().catch(e=>{console.error(e);process.exit(1)});
