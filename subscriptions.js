/* The API owns allowance counters and subscriptions. Learning assets remain public. */
window.Subscriptions = {
  access: null, identity: null, loading: null, busy: false, keys: new WeakMap(),
  en(){return typeof lang!=='undefined'&&lang==='en';},
  owner(){return typeof currentUser!=='undefined'&&currentUser?'user:'+currentUser.id:'guest';},
  plan(subscription=typeof currentUser==='undefined'?null:currentUser?.subscription){return subscription?.expiresAt*1000>Date.now()&&['plus','pro'].includes(subscription.plan)?subscription.plan:'free';},
  label(subscription){const plan=this.plan(subscription);return (plan==='free'?(this.en()?'Free':'Бесплатный'):plan==='plus'?'Plus':'Pro')+(plan!=='free'?' · '+new Date(subscription.expiresAt*1000).toLocaleString(this.en()?'en-GB':'ru-RU'):'');},
  task(object){if(!this.keys.has(object))this.keys.set(object,crypto.randomUUID());return this.keys.get(object);},
  async request(operation='status',format,task){
    const owner=this.owner();
    const response=await fetch('/api/auth?action=practice_access',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({operation,format,task,owner})});
    const result=await response.json();
    if(this.owner()!==owner)throw new Error('account_changed');
    if(result.access){if(this.identity!==owner){this.keys=new WeakMap();this.openPhrases=new Set();}this.access=result.access;this.identity=owner;this.render();}
    if(!response.ok&&result.error!=='practice_limit')throw new Error(result.error||'unavailable');
    return response.ok;
  },
  invite(){},
  async refresh(){this.render();},
  async use(format,task,action){return action();},
  paintCounter(){document.getElementById('practiceAllowance')?.remove();},
  render(){
    this.paintCounter();
    const el=document.getElementById('profileSubscription');
    if(el){el.replaceChildren();const title=document.createElement('strong');title.textContent=this.label(typeof currentUser==='undefined'?null:currentUser?.subscription);const link=document.createElement('a');link.href='/pricing';link.textContent=this.en()?'Compare plans →':'Сравнить тарифы →';el.append(title,link);}
  },
  require(){if(this.plan()!=='free')return true;this.show('exam');return false;},
  show(reason='exam'){
    if(reason!=='exam')return;
    let dialog=document.getElementById('subscriptionGate');if(!dialog){dialog=document.createElement('dialog');dialog.id='subscriptionGate';dialog.className='verb-dialog';document.body.append(dialog);}dialog.replaceChildren();
    const title=document.createElement('h2');title.textContent=this.en()?'Practice exam':'Пробный экзамен';
    const text=document.createElement('p');text.textContent=this.en()?'Available with paid access.':'Доступен по платному тарифу.';
    const link=document.createElement('a');link.href='/pricing';link.className='account-primary';link.textContent=this.en()?'View plans':'Посмотреть тарифы';
    const close=document.createElement('button');close.className='tool-btn';close.textContent=this.en()?'Close':'Закрыть';close.onclick=()=>dialog.close();dialog.append(title,text,link,close);if(!dialog.open)dialog.showModal();
  }
};
// Only the mock exam retains paid access; ordinary practice has no quotas.
document.addEventListener('click',event=>{
 const el=event.target.closest('button,input,textarea');if(!el||Subscriptions.plan()!=='free')return;
 if(!['127.0.0.1','localhost'].includes(location.hostname)&&typeof examView!=='undefined'&&examView==='mock'&&el.closest('#examRoot')&&(el.matches('textarea,input[type="checkbox"]')||['answer','complete','audio','phrase-audio','mock-next','mock-reset'].includes(el.dataset.exAction))){event.preventDefault();event.stopImmediatePropagation();Subscriptions.show('exam');}
},true);
document.addEventListener('focusin',event=>{if(!['127.0.0.1','localhost'].includes(location.hostname)&&typeof examView!=='undefined'&&examView==='mock'&&event.target.matches('#examRoot textarea')&&Subscriptions.plan()==='free'){event.target.blur();Subscriptions.show('exam');}});
setInterval(()=>{if(typeof accountReady!=='undefined'&&accountReady)Subscriptions.refresh();},60000);
window.addEventListener('focus',()=>{if(typeof accountReady!=='undefined'&&accountReady)Subscriptions.refresh();});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&typeof accountReady!=='undefined'&&accountReady)Subscriptions.refresh();});
