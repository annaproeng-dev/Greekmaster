(() => {
  const key = 'greekmaster.course.habit.v1';
  const dateKey = (date = new Date()) => [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
  const dayOffset = (offset, date = new Date()) => {
    const day = new Date(date.getFullYear(),date.getMonth(),date.getDate()+offset,12);
    return dateKey(day);
  };
  function read(){
    try { return JSON.parse(localStorage.getItem(key)) || {days:{},lessons:[],best:0}; }
    catch { return {days:{},lessons:[],best:0}; }
  }
  function streak(state){
    let offset = state.days[dateKey()]?.length ? 0 : -1;
    let count = 0;
    while(state.days[dayOffset(offset)]?.length){count++;offset--}
    return count;
  }
  function record(id,lesson){
    const state=read(),today=dateKey();
    state.days[today] ||= [];
    const first = state.days[today].length===0;
    const earned = !state.days[today].includes(id);
    if(earned)state.days[today].push(id);
    if(lesson>=1&&lesson<=30&&!state.lessons.includes(lesson))state.lessons.push(lesson);
    state.best=Math.max(state.best||0,streak(state));
    try {localStorage.setItem(key,JSON.stringify(state))} catch {}
    return {first,earned,count:streak(state)};
  }
  function daysLabel(count){
    const last=count%10, lastTwo=count%100;
    return count+" "+(lastTwo>=11&&lastTwo<=14?"дней":last===1?"день":last>=2&&last<=4?"дня":"дней");
  }
  function stats(activityDays={}){
    const state=read();
    for(const [date,count] of Object.entries(activityDays||{})){
      if(count>0&&!state.days[date]?.length)state.days[date]=['practice'];
    }
    const count=streak(state);
    const monday=(new Date().getDay()+6)%7;
    const activeDates=Object.keys(state.days).filter(date=>state.days[date]?.length).sort();
    const offset=state.days[dateKey()]?.length?0:-1;
    return {count,start:count?dayOffset(offset-count+1):null,activeDates,best:Math.max(state.best||0,count),today:state.days[dateKey()]?.length||0,
      total:Object.values(state.days).reduce((sum,day)=>sum+day.length,0),
      lessons:state.lessons,
      goal:[3,7,14,30,60,100].find(n=>n>count)||Math.ceil((count+1)/100)*100,
      week:Array.from({length:7},(_,i)=>({label:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][i],active:!!state.days[dayOffset(i-monday)]?.length,today:i===monday}))};
  }
  function celebration(id,lesson,feedback){
    const result=record(id,lesson);
    if(result.first&&feedback)feedback.textContent += ' 🔥 День засчитан!';
    else if(result.earned&&feedback)feedback.textContent += ' 🔥';
    return result;
  }
  const soundKey='greekmaster.course.reward-sound';
  let soundEnabled=true;
  try {soundEnabled=localStorage.getItem(soundKey)!=='off'} catch {}
  let correctRun=0;
  let playingSound;
  function resetSoundRun(){correctRun=0;}
  function rewardSound(audio){
    correctRun++;
    if(correctRun<3)return;
    correctRun=0;
    if(!soundEnabled)return;
    playingSound=audio;
    audio.currentTime=0;
    audio.play().catch(()=>{});
  }
  function mountSoundSetting(){
    const row=document.createElement('div');
    row.className='sound-row';
    const control=document.createElement('button');
    control.type='button';
    control.className='sound-control';
    function render(){
      control.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>'+(soundEnabled?'':'<path d="M3 3l18 18"/>')+'</svg>';
      control.title=soundEnabled?'Звук наград включён':'Звук наград выключен';
      control.setAttribute('aria-label',control.title);
      control.setAttribute('aria-pressed',String(soundEnabled));
    }
    control.onclick=()=>{
      soundEnabled=!soundEnabled;
      resetSoundRun();
      if(!soundEnabled&&playingSound)playingSound.pause();
      try {localStorage.setItem(soundKey,soundEnabled?'on':'off')} catch {}
      render();
    };
    render();
    row.append(control);
    const slot=document.querySelector('#sound-slot')||document.querySelector('.phone header');
    if(slot)slot.append(control);
    else document.body.prepend(row);
  }
  window.courseHabit={record,stats,celebration,daysLabel,rewardSound,resetSoundRun};
  if(typeof document!=='undefined'&&!document.currentScript?.hasAttribute('data-habit-quiet'))mountSoundSetting();
})();
