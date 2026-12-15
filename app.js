'use strict';
const subjects = ['Anatomy','Physiology','Biochemistry','Community Medicine'];
const targets = {Lecture:75, Practical:80};
const pages = {home:'Overview',mess:'Mess menu',classes:'Timetable',attendance:'Attendance',roles:'Roles',notices:'Notices',academics:'Academics',study:'Study material',groups:'Groups',life:'Student life',profile:'My profile'};
const key = 'campusone.asimsr.2026.v1';
const main = document.querySelector('main');
const nav = document.querySelector('#nav');
const theme = document.querySelector('#theme');
const formatter = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'long',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const clock = (date = new Date()) => {
  const p = Object.fromEntries(formatter.formatToParts(date).map(({type,value})=>[type,value]));
  return {date:p.year+'-'+p.month+'-'+p.day,day:p.weekday,time:p.hour+':'+p.minute};
};
const dateAt = (date) => new Date(date+'T12:00:00+05:30');
const prettyDate = (date) => dateAt(date).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',weekday:'long',day:'numeric',month:'long'});
const time = (value) => {
  const [h,m] = value.split(':').map(Number);
  return (h%12||12)+':'+String(m).padStart(2,'0')+(h<12?' am':' pm');
};
const range = (start,end) => time(start)+' – '+time(end);
const escape = (value) => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const defaultState = {profile:null,attendance:[],theme:'light',votes:{}};
let state = defaultState;
let statusTimer;
try { state = {...defaultState,...JSON.parse(localStorage.getItem(key))}; } catch {}
let selectedMenu = '';
let selectedClass = '';

function status(message) {
  const el = document.querySelector('#status');
  el.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(()=>{el.textContent='';},4500);
}
function save(patch) {
  const next = {...state,...patch};
  try {localStorage.setItem(key,JSON.stringify(next));}
  catch {status('Browser storage is unavailable or full. Changes could not be saved.');return false;}
  state = next;
  return true;
}
function groupFor(roll) {
  const n = Number(roll);
  return n>=1&&n<=83?'A':n>=84&&n<=166?'B':n>=167&&n<=250?'C':'';
}
function renderTheme() {
  document.documentElement.dataset.theme = state.theme;
  const nextTheme = state.theme === 'dark' ? 'Light' : 'Dark';
  theme.textContent = nextTheme === 'Dark' ? '🌙' : '☀️';
  theme.title = 'Switch to ' + nextTheme.toLowerCase() + ' mode';
  theme.setAttribute('aria-label', theme.title);
}
theme.onclick = () => {if(save({theme:state.theme==='dark'?'light':'dark'}))renderTheme();};
function page() {
  const route = location.hash.slice(1);
  return Object.hasOwn(pages,route)?route:'home';
}
function pill(value) {return '<span class="pill">'+escape(value)+'</span>';}
function link(route,label) {return '<a class="button secondary" href="#'+route+'">'+escape(label)+'</a>';}
function head(title,description) {
  return '<header class="page-head"><h1>'+escape(title)+'</h1><p class="meta">'+escape(description)+'</p></header>';
}
function entries(items,empty) {return items.length?items.join(''):'<p class="meta">'+escape(empty)+'</p>';}
function card(title,body) {return '<section class="card"><h2>'+escape(title)+'</h2>'+body+'</section>';}
function safeUrl(value) {
  if (!value) return '';
  try { const url = new URL(value,location.href);return ['http:','https:'].includes(url.protocol)?escape(url.href):''; } catch {return '';}
}
function noticeDetails(item) {
  const rows = [['Venue', item.venue], ['Start time', item.startTime]].filter(([,value])=>value);
  if (!rows.length) return '';
  return '<dl class="notice-details">'+rows.map(([label,value])=>
    '<dt>'+label+'</dt><dd>'+escape(value)+'</dd>').join('')+'</dl>';
}
function shared(items,empty) {
  return entries(items.map(item=>{
    const url = safeUrl(item.url);
    return '<article class="entry"><h3>'+escape(item.title)+'</h3>'+
      (item.date||item.audience?'<p class="meta">'+escape([item.date,item.audience].filter(Boolean).join(' · '))+'</p>':'')+
      (item.thumbnail?'<img src="'+safeUrl(item.thumbnail)+'" width="144" height="96" loading="lazy" decoding="async" style="display:block;max-width:100%;object-fit:cover;border-radius:8px" alt="'+escape(item.thumbnailAlt||'')+'">':'')+
      (item.text?'<p>'+escape(item.text)+'</p>':'')+noticeDetails(item)+
      (url?'<a href="'+url+'" target="_blank" rel="noopener noreferrer">Open '+escape(item.title)+'</a>':'')+'</article>';
  }),empty);
}
// Thumbnails are grouped into image sheets, in row order.
const foodImages = new Map();
[
  [
    "Vegetable vermicelli", "Stuffed aloo pyaz paratha", "Pav bhaji", "Vegetable oats", "Gobhi mooli mix paratha",
    "Stuffed besan cheela with chutney", "Coleslaw toast", "Fruit", "Milk and cornflakes", ["Tea","Hot tea"],
    "Bread, butter and jam", "Green salad", "Sauce", "Fried shimla aloo", "Amritsari rajma",
    ["Steamed rice","Rice"], "Tawa roti", "Cucumber raita", "Tangy sitaphal", "Pindi chole",
    "Peas pulao", "Tawa paneer", "Malka dal fry", "Aloo mixture", "Punjabi kadhi pakoda"
  ],
  [
    "Boondi raita", "Kadhai chaap gravy", "Masoor dal tadka", "Achari karela mixture", "Punjabi dal makhani",
    "Jeera chaach", "Aloo bhaji", "Khasta poori", "Pulao", "Chutney",
    "Chinese idli fry", "Bhelpuri", "Mexican pasta", "Dahi bhalla", "Veg burger",
    "Boiled chana chaat", "Puchka", "Besan gatta curry", "Dhaba dal fry", "Aloo jeera",
    "Chana dal fry", "Jeera rice", "Rice kheer", "Matar baingan bharta", "Lobia dal tadka"
  ],
  [
    "Patta gobhi matar", "Jaipuri dal fry", "Jalebi", "Sarson saag", "Green moong dal fry",
    "Chilli paneer", "Veg fried rice", "Schezwan noodles", "Choco muffins", "Soyabean aloo",
    "Moong dal fry"
  ],
  [
    "Pickle", "Gajar beans matar", "Corn and mayo sandwich", "Arhar dal fry", "Indori poha",
    "Hakka noodles", "Methi poori", "Jaggery", "Plain paratha with bhaji", "Kadhai paneer",
    "Sprouts chaat", "Lauki chana", "Gobhi aloo", "Papdi bhaji", "Black chana gravy",
    "Sambar", "Carrot pulao", "Stuffed Chinese kulcha", "Veg kofta curry", "Vada sambar",
    "Mixed vegetables", "Aloo tikki dahi", "Creamy palak paneer", "Bhature", "Bun maska"
  ],
].forEach((dishes,sheet)=>{
  const size=sheet===2?4:5;
  dishes.forEach((labels,index)=>{
    const x=(index%size)*100/(size-1);
    const y=Math.floor(index/size)*100/(size-1);
    const image='food-thumb sheet-'+(sheet+1);
    for(const label of [labels].flat())foodImages.set(label.toLowerCase(),{image,x,y});
  });
});
const foodImageAliases = {
  "stuffed mix paratha": "gobhi mooli mix paratha",
  "creamy palak corn": "creamy palak paneer",
  "plain paratha": "gobhi mooli mix paratha",
  "papdi chaat": "papdi bhaji",
  "dry bhaji with plain paratha": "plain paratha with bhaji",
  "masala pav": "pav bhaji",
  "stuffed dal cheela with chutney": "stuffed besan cheela with chutney",
  "stuffed gobhi mix paratha": "gobhi mooli mix paratha",
  "punjabi chole": "pindi chole",
  "aloo shimla": "fried shimla aloo",
  "kadhi pakoda": "punjabi kadhi pakoda",
  "stuffed aloo paratha": "stuffed aloo pyaz paratha",
  "fried karela mix": "achari karela mixture",
  "yellow moong dal fry": "moong dal fry",
  "crispy jalebi": "jalebi",
  "jeera chaas": "jeera chaach",
  "veg pulao": "pulao",
  "vegetable mayo toast": "coleslaw toast"
};
const defaultFoodImage={image:'food-thumb sheet-3',x:100,y:100};
function mealDishes(date,name) {
  const dishes=CAMPUS.menus[date]?.[name];
  if(!dishes?.length)return '<p class="meta">Dishes to be announced</p>';
  return '<ul class="dish-list" role="list">'+dishes.map(dish=>{
    const label=dish.replace(/ \(1 (?:plate|serving)\)$/i,'').toLowerCase();
    const {image,x,y}=foodImages.get(label)??foodImages.get(foodImageAliases[label])??defaultFoodImage;
    return '<li><span class="'+image+'" aria-hidden="true" style="background-position:'+x+'% '+y+'%"></span><span class="dish-name">'+escape(dish)+'</span>'+dishVoteControls(date,name,dish)+'</li>';
  }).join('')+'</ul>';
}
function mealFor(now) {
  const current = CAMPUS.mealTimes.find(([,start,end])=>now.time>=start&&now.time<end);
  const next = CAMPUS.mealTimes.find(([,start])=>start>now.time);
  const tomorrow = new Date(dateAt(now.date).getTime()+86400000);
  return {meal:current??next??CAMPUS.mealTimes[0],date:current||next?now.date:clock(tomorrow).date,live:!!current};
}
const mealVotesUrl="https://api.campusone-asimsr.online/votes";
const mealVoteDays=new Map();
let voterToken='';
try {
  const storageKey='campusone.dish-voter.v1';
  voterToken=localStorage.getItem(storageKey)||crypto.randomUUID();
  localStorage.setItem(storageKey,voterToken);
} catch {voterToken='';}

function dishKey(dish) {return dish.normalize('NFKC').trim().toLowerCase();}
function voteDay(date) {
  if(!mealVoteDays.has(date))mealVoteDays.set(date,{items:null,checked:0,reading:null,writes:0});
  return mealVoteDays.get(date);
}
function dishVotes(date,meal,dish) {
  return voteDay(date).items?.get(meal+'|'+dish)??{up:0,down:0,mine:0};
}
function mealScore(date,meal) {
  const day=voteDay(date);
  if(!day.items)return day.checked?'Scores unavailable':'Loading score…';
  let up=0,down=0;
  for(const dish of new Set((CAMPUS.menus[date]?.[meal]??[]).map(dishKey))){
    const item=dishVotes(date,meal,dish);
    up+=item.up;
    down+=item.down;
  }
  const total=up+down;
  return total?'★ '+(1+4*up/total).toFixed(1)+'/5 · '+total+' '+(total===1?'vote':'votes'):'☆ No votes yet';
}
function scoreLabel(date,meal) {
  if(!CAMPUS.menus[date]?.[meal]?.length)return '';
  return '<span class="meal-score" data-score-date="'+date+'" data-score-meal="'+meal+'" title="Each upvote counts as 5 stars. Each downvote counts as 1 star.">'+mealScore(date,meal)+'</span>';
}
function dishVoteControls(date,meal,dish) {
  const key=dishKey(dish);
  const ready=!!voteDay(date).items;
  const data=dishVotes(date,meal,key);
  const buttons=[[1,'Upvote',data.up],[-1,'Downvote',data.down]].map(([value,label,total])=>
    '<button type="button" class="secondary dish-vote" data-vote="'+value+'" aria-pressed="'+(data.mine===value)+'" aria-label="'+escape(label+' '+dish)+'"'+
    (!ready||!voterToken?' disabled':'')+'><span class="dish-vote-icon" aria-hidden="true"></span><span class="dish-vote-count">'+(ready?total:'–')+'</span></button>').join('');
  return '<span class="dish-votes" role="group" aria-label="'+escape('Votes for '+dish)+'" data-vote-date="'+date+'" data-vote-meal="'+meal+'" data-vote-dish="'+escape(key)+'">'+buttons+'</span>';
}
function paintDishVotes(date) {
  const ready=!!voteDay(date).items;
  for(const group of main.querySelectorAll('[data-vote-date]')){
    const {voteDate,voteMeal,voteDish}=group.dataset;
    if(voteDate!==date)continue;
    const data=dishVotes(date,voteMeal,voteDish);
    const waiting=voteDay(date).writes>0;
    for(const button of group.querySelectorAll('[data-vote]')){
      const up=button.dataset.vote==='1';
      button.setAttribute('aria-pressed',String(data.mine===Number(button.dataset.vote)));
      button.querySelector('.dish-vote-count').textContent=ready?(up?data.up:data.down):'–';
      button.disabled=!ready||!voterToken||waiting;
    }
  }
  for(const score of main.querySelectorAll('[data-score-date]')){
    if(score.dataset.scoreDate===date)score.textContent=mealScore(date,score.dataset.scoreMeal);
  }
}
function storeDishVotes(day,result) {
  day.items=new Map(result.votes.map(row=>[row.meal+'|'+row.dish,row]));
  day.checked=Date.now();
}
async function readDishVotes(date) {
  const day=voteDay(date);
  if(day.reading||day.writes||Date.now()-day.checked<15000)return;
  const headers=voterToken?{'X-Voter-Token':voterToken}:{};
  const reading=fetch(mealVotesUrl+'?date='+encodeURIComponent(date),{headers});
  day.reading=reading;
  try {
    const result=await reading;
    if(!result.ok)throw new Error();
    const data=await result.json();
    if(day.reading===reading)storeDishVotes(day,data);
  } catch {
    if(day.reading===reading)day.checked=Date.now();
  } finally {
    if(day.reading===reading){day.reading=null;paintDishVotes(date);}
  }
}
function refreshDishVotes() {
  if(document.hidden||!['home','mess'].includes(page()))return;
  const dates=new Set([...main.querySelectorAll('[data-score-date]')].map(score=>score.dataset.scoreDate));
  for(const date of dates)void readDishVotes(date);
}
async function changeDishVote(button) {
  const {voteDate:date,voteMeal:meal,voteDish:dish}=button.closest('[data-vote-date]').dataset;
  const day=voteDay(date);
  if(!day.items||!voterToken||day.writes)return;
  const picked=Number(button.dataset.vote);
  const vote=dishVotes(date,meal,dish).mine===picked?0:picked;
  day.reading=null;
  day.writes++;
  paintDishVotes(date);
  try {
    const result=await fetch(mealVotesUrl,{method:'POST',headers:{'Content-Type':'application/json','X-Voter-Token':voterToken},body:JSON.stringify({date,meal,dish,vote})});
    if(!result.ok)throw new Error();
    storeDishVotes(day,await result.json());
    status(vote?'Dish vote saved.':'Dish vote removed.');
  } catch {
    day.checked=0;
    status('Could not save the vote. Please try again.');
  } finally {
    day.writes--;
    paintDishVotes(date);
  }
}
function featuredKey(now,{meal:[name],date,live}) {
  return [now.date,date,name,live].join('|');
}
function featured(now,current=mealFor(now)) {
  const {meal:[name,start,end],date,live}=current;
  return '<section class="card featured" data-feature-key="'+featuredKey(now,current)+'"><div class="row"><div><div class="'+(live?'live':'meta')+'">'+(live?'Serving now':'Next meal')+'</div><h2>'+name+'</h2></div><div class="meal-header-controls">'+pill((date!==now.date?'Tomorrow · ':'')+range(start,end))+scoreLabel(date,name)+'</div></div>'+mealDishes(date,name)+(page()==='mess'?'':link('mess','Full mess menu'))+'</section>';
}
function classRows(date) {
  if(date<CAMPUS.effectiveFrom)return [];
  const day=clock(dateAt(date)).day;
  const rows=CAMPUS.timetableOverrides[date]??CAMPUS.timetable[day]??[];
  if(day!=='Saturday')return rows;
  const saturday=Math.ceil(Number(date.slice(-2))/7);
  return rows.map(row=>row[0]==='10:00'&&row[2]==='Anatomy / Physiology'
    ?[row[0],row[1],saturday%2?'Anatomy':'Physiology',...row.slice(3)]:row);
}
function classList(rows,now,date) {
  return entries(rows.map(([start,end,subject,type,group,detail])=>{
    const live = now.date===date&&now.time>=start&&now.time<end;
    return '<article class="entry"><div class="row"><strong>'+escape(subject)+'</strong><span class="'+(live?'live':'meta')+'">'+range(start,end)+(live?' · In progress':'')+'</span></div><div class="meta">'+escape([type,group,detail].filter(Boolean).join(' · '))+'</div></article>';
  }),'No sessions listed for this date.');
}
function home(now) {
  const next = classRows(now.date).filter(([,end])=>end>now.time).slice(0,3);
  return '<section class="hero"><div class="hero-top"><div class="eyebrow">ASIMSR · MBBS 2026</div>'+
    (state.profile?.name?.trim()?'':'<a class="hero-create-profile" href="#profile">Create profile</a>')+'</div>'+
    '<h1>'+(state.profile?.name?'Welcome back, '+escape(state.profile.name):'Today at ASIMSR')+'</h1><p class="hero-college">Ajay Sangaal Institute of Medical Science and Research</p>'+
    '<p class="hero-date"><span class="hero-calendar" aria-hidden="true"></span><time datetime="'+now.date+'">'+prettyDate(now.date)+'</time></p>'+
    '<div class="hero-links"><a class="button hero-primary" href="#classes">Timetable</a>'+
    '<a class="button hero-secondary" href="#attendance">Attendance · Coming soon</a></div></section>'+
    '<div id="meal-feature">'+featured(now)+'</div><div class="grid">'+
    card('Today’s classes','<div id="today-classes">'+(next.length?classList(next,now,now.date):'<p class="meta">No more sessions listed today.</p>')+'</div><p>'+link('classes','View timetable')+'</p>')+
    card('Latest notices',shared(CAMPUS.notices.filter(item=>!item.archived).slice(0,3),'No current notices.')+'<p>'+link('notices','See notices')+'</p>')+
    card('Attendance','<p class="meta">Coming soon</p>'+link('attendance','View attendance section'))+
    card('Coming up',shared(CAMPUS.events.filter(item=>!item.date||item.date>=now.date).slice(0,3),'No upcoming events or exams listed.')+'<p>'+link('life','Student life')+'</p>')+'</div><div class="grid">'+
    card('Student feedback','<p>Tell us how a part of CampusOne worked for you.</p><a class="button" href="feedback.html">Give feedback</a>')+
    card('Suggestions','<p>Have an idea for CampusOne? Suggest a feature for your batch.</p><a class="button" href="suggestions.html">Suggest a feature</a>')+'</div>';
}
function dateField(id,date) {return '<label>Choose date <input id="'+id+'" type="date" required value="'+escape(date)+'"></label>';}
function mess(now) {
  const date=selectedMenu||now.date;
  return head('Mess menu','Serving times are in India Standard Time. Dish vote totals are shared. Each upvote counts as 5 stars and each downvote as 1 toward the meal score. Food images are AI-generated illustrations.')+'<div id="meal-feature">'+featured(now)+'</div>'+
    '<section class="card day-menu"><div class="row"><h2>'+prettyDate(date)+'</h2>'+dateField('menu-date',date)+'</div>'+
    CAMPUS.mealTimes.map(([name,start,end])=>'<article class="entry meal-entry"><div class="row"><h3>'+name+'</h3><div class="meal-header-controls">'+pill(range(start,end))+scoreLabel(date,name)+'</div></div>'+mealDishes(date,name)+'</article>').join('')+'</section>';
}
function classes(now) {
  const date=selectedClass||now.date;
  const updates=CAMPUS.departmentUpdates[date]??[];
  const group=state.profile?.group;
  return head('Class timetable','MBBS 2026 · 9 am–5 pm · Lunch break 12–1 pm')+
    '<section class="card"><div class="row"><h2>'+prettyDate(date)+'</h2>'+dateField('class-date',date)+'</div><div id="class-rows">'+classList(classRows(date),now,date)+'</div></section>'+
    (updates.length?'<div class="section">'+card('Biochemistry department update',classList(updates.filter(row=>!group||!row[4]||row[4]===group).map(row=>row[4]?[...row.slice(0,4),'Practical group '+row[4]]:row),now,date))+'</div>':'');
}
function forecast(present,total,target) {
  if(!total)return {percent:null,message:'No sessions recorded'};
  const percent=100*present/total;
  const balance=100*present-target*total;
  if(balance>=0) {const count=Math.floor(balance/target);return {percent,message:'Can miss '+count+' more '+(count===1?'session':'sessions')};}
  const count=Math.ceil(-balance/(100-target));
  return {percent,message:'Attend '+count+' consecutive '+(count===1?'session':'sessions')+' to reach '+target+'%'};
}
function options(values,selected='') {
  return values.map(value=>'<option'+(selected===value?' selected':'')+'>'+escape(value)+'</option>').join('');
}
let attendanceDate='';
function attendanceSlots(date) {
  return classRows(date).map(([start,end,label,format,group,detail])=>{
    const choices=label.split(' / ').filter(subject=>subjects.includes(subject));
    const category=format==='Lecture'?'Lecture':/Dissection Hall|^Practical/.test(format)?'Practical':'';
    return {start,end,label,format,group,detail,choices,category,key:[date,start,end,label,format].join('|')};
  });
}
function scheduledRecord(slot,date) {
  return state.attendance.find(row=>row.slotKey===slot.key)??state.attendance.find(row=>
    !row.slotKey&&row.date===date&&row.start===slot.start&&slot.choices.includes(row.subject)&&(!slot.category||slot.category===row.type));
}
function attendanceTimetable(now) {
  const date=attendanceDate||now.date;
  const slots=attendanceSlots(date);
  const rows=slots.map((slot,index)=>{
    const row=scheduledRecord(slot,date);
    const {start,end,label,format,group,detail,choices,category}=slot;
    const note=[format,group,detail].filter(Boolean).join(' · ');
    const controls=!choices.length?'<span class="meta">Programme entry</span>':
      '<form class="attendance-slot" data-attendance-slot="'+index+'">'+
      (choices.length>1?'<label>Subject<select name="subject" required><option value="">Choose subject</option>'+options(choices,row?.subject)+'</select></label>':'')+
      (!category?'<label>Counts toward<select name="type" required><option value="">Choose category</option>'+options(Object.keys(targets),row?.type)+'</select></label>':'')+
      '<div class="actions">'+['Present','Absent'].map(mark=>'<button class="secondary" name="mark" value="'+mark+'" aria-label="'+escape(mark+' for '+label+' at '+time(start))+'" aria-pressed="'+(row?.mark===mark)+'">'+mark+'</button>').join('')+'</div></form>';
    return '<article class="entry attendance-schedule"><div><strong>'+escape(label)+'</strong><div class="meta">'+escape(range(start,end)+' · '+note)+'</div></div>'+controls+'</article>';
  });
  return card('Mark daily classes','<label class="attendance-day">Class date <input type="date" id="attendance-date" value="'+date+'" max="'+now.date+'" min="'+CAMPUS.effectiveFrom+'"></label>'+entries(rows,'No classes are scheduled for this date.'));
}
function attendancePreview() {
  return '<section class="attendance-preview"><div class="attendance-clock" aria-hidden="true">◷</div>'+
    '<p class="eyebrow">Attendance</p><h1>Coming soon</h1>'+
    '<p>Lecture and practical attendance tracking will be available in a future update.</p>'+
    '<a class="button" href="#classes">View timetable</a></section>';
}
function attendance(now) {
  const cards=subjects.map(subject=>card(subject,Object.entries(targets).map(([type,target])=>{
    const records=state.attendance.filter(row=>row.subject===subject&&row.type===type);
    const present=records.filter(row=>row.mark==='Present').length;
    const result=forecast(present,records.length,target);
    return '<div class="entry"><div class="row"><strong>'+type+'</strong>'+pill(result.percent===null?'—':result.percent.toFixed(1)+'%')+'</div>'+
      '<progress aria-label="'+subject+' '+type+' attendance" value="'+(result.percent??0)+'" max="100"></progress><div class="meta">'+present+'/'+records.length+' attended · Target '+target+'%</div><div>'+result.message+'</div></div>';
  }).join(''))).join('');
  const history=[...state.attendance].sort((a,b)=>b.date.localeCompare(a.date)).map(row=>
    '<div class="entry row"><div><strong>'+escape(row.subject)+'</strong><div class="meta">'+escape([row.date,row.start||null,row.type,row.mark].filter(Boolean).join(' · '))+'</div></div><div class="actions"><button class="secondary" data-edit="'+escape(row.id)+'">Edit</button><button class="secondary" data-remove="'+escape(row.id)+'">Delete</button></div></div>');
  return head('Attendance','Mark your timetable sessions. Your percentages use marked sessions and are saved in this browser.')+attendanceTimetable(now)+
    '<details class="card section"'+(editing?' open':'')+'><summary>Record a session manually</summary>'+
    '<form id="attendance-form" class="form"><label>Subject<select name="subject">'+options(subjects)+'</select></label><label>Session type<select name="type">'+options(Object.keys(targets))+'</select></label>'+
    '<label>Date<input name="date" type="date" required value="'+now.date+'" max="'+now.date+'"></label><label>Start time (helps distinguish multiple sessions)<input name="start" type="time"></label>'+
    '<label>Attendance<select name="mark">'+options(['Present','Absent'])+'</select></label><div class="actions wide"><button>Save session</button><button type="button" id="cancel-edit" class="secondary" hidden>Cancel edit</button></div></form></details>'+
    '<div class="grid section">'+cards+'</div>'+card('Session history',entries(history,'Your saved sessions will appear here.'));
}
const profilePhotoLimit = 5 * 1024 * 1024;
const campusProfileApi = 'https://api.campusone-asimsr.online/profiles';
const profileEmailConsent = 'campusone-profile-email-v1';
let profileEmailOption;
async function showProfileEmailOption() {
  const container = document.querySelector('#profile-email-option');
  if (!container) return;
  try {
    if (!profileEmailOption) {
      profileEmailOption=fetch(campusProfileApi+'/email-option', {
        credentials:'omit', signal:AbortSignal.timeout(6000)
      }).then(async response=>response.ok && (await response.json()).available===true)
        .catch(()=>false);
    }
    if (await profileEmailOption && container.isConnected) {
      container.hidden=false;
      container.querySelector('input').disabled=false;
    }
  } catch {}
}
async function syncStudentProfile(profile, emailConsent) {
  const tokenKey = key + '.profile-write.' + profile.id;
  const token = localStorage.getItem(tokenKey) || crypto.randomUUID();
  localStorage.setItem(tokenKey, token);
  const {name,roll,gender,status,interests,bio,photo} = profile;
  const response = await fetch(campusProfileApi, {
    method:'POST',
    credentials:'omit',
    headers:{'Content-Type':'application/json','X-Voter-Token':token},
    signal:AbortSignal.timeout(12000),
    body:JSON.stringify({name,roll:Number(roll),gender,status,interests,bio,photo,...(emailConsent ? {emailConsent} : {})})
  });
  if (!response.ok || !(await response.json()).saved) throw new Error('Profile sync failed');
}
async function resizeProfilePhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/webp', .85);
  } finally {
    URL.revokeObjectURL(url);
  }
}
function profile() {
  const p = state.profile ?? {};
  const avatar = p.photo ? '<img src="'+escape(p.photo)+'" alt="Profile photo">' :
    '<span class="profile-photo-placeholder" aria-hidden="true"></span>';
  const savedPhoto = p.name ? '<div class="profile-photo-preview">'+avatar+'</div>' : '';
  const identity = '<section class="student-identity">'+savedPhoto+'<div><p class="eyebrow">ASIMSR · MBBS 2026</p>'+
    '<h1>'+escape(p.name || 'Self Intro')+'</h1>'+
    (p.name ? '<p>Roll '+escape(p.roll)+'</p>' :
    '<p>Create a profile on CampusOne that can represent you virtually</p>')+'</div></section>';
  const fields = '<form id="profile-form" class="form">'+
    '<div class="wide profile-photo-field"><label class="profile-photo-picker">'+
    '<span id="profile-photo-preview" class="profile-photo-preview">'+avatar+'</span>'+
    '<span class="profile-photo-add" aria-hidden="true">+</span>'+
    '<input id="profile-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Upload profile photo" aria-describedby="profile-photo-hint"></label>'+
    '<p class="meta" id="profile-photo-hint">Profile photo<br>JPEG, PNG or WebP up to 5 MB</p></div>'+
    '<label>Name<input name="name" maxlength="80" value="'+escape(p.name)+'" required></label>'+
    '<label>Roll number<input name="roll" type="number" min="1" max="250" step="1" value="'+escape(p.roll)+'" required></label>'+
    '<label>Gender (optional)<select name="gender"><option value="">Select gender</option>'+options(['Male','Female'],p.gender)+'</select></label>'+
    '<label>Status (optional)<input name="status" maxlength="80" value="'+escape(p.status)+'"></label>'+
    '<label class="wide">Interests (optional)<input name="interests" maxlength="150" value="'+escape(p.interests)+'"></label>'+
    '<label class="wide">Bio (optional)<textarea name="bio" rows="3" maxlength="300">'+escape(p.bio)+'</textarea></label>'+
    (p.name ? '' : '<fieldset class="wide" id="profile-email-option" hidden><legend>Optional email copy</legend>'+
      '<label><span><input name="emailConsent" type="checkbox" value="'+profileEmailConsent+'" disabled style="width:auto"> I agree to email a copy of my profile details and any photo I attach to the CampusOne administrator.</span></label>'+
      '<p class="meta">An email service processes this copy. You can create your profile without sending an email.</p></fieldset>')+
    '<div class="actions wide"><button type="submit" aria-describedby="profile-privacy-note">'+(p.name ? 'Save changes' : 'Create profile')+'</button></div>'+
    '<p class="meta wide" id="profile-privacy-note">Profile details and any photo you submit are for the CampusOne administrator, not other students. Avoid adding sensitive information. <a href="privacy.html">Privacy Policy</a></p></form>';
  const extras = [p.gender && ['Gender',p.gender],p.status && ['Status',p.status],p.interests && ['Interests',p.interests],p.bio && ['Bio',p.bio]].filter(Boolean);
  const details = extras.length ? '<dl class="notice-details">'+extras.map(([label,value])=>'<dt>'+label+'</dt><dd>'+escape(value)+'</dd>').join('')+'</dl>' : '';
  const editor = p.name ? '<details class="card profile-editor"><summary>Edit profile</summary>'+fields+'</details>' :
    card('Create your profile',fields);
  return '<div class="profile-layout">'+identity+details+editor+
    '<div class="section">'+card('Backup','<p>Keep a copy of your profile and attendance when changing browsers or devices.</p><div class="actions"><button id="export">Download backup</button><label>Restore backup<input type="file" id="import" accept=".json,application/json"></label></div>')+'</div></div>';
}
function noticePage() {
  const freshers = CAMPUS.notices.find(item => item.id === 'freshers-party-2026');
  const otherNotices = CAMPUS.notices.filter(item => !item.archived && item !== freshers);
  const pastNotices = CAMPUS.notices.filter(item => item.archived && item !== freshers);
  const featuredNotice = freshers ?
    '<article class="notice-feature"><img class="notice-feature-art" src="freshers-party-art.webp" width="384" height="384" alt="">'+
    '<div class="notice-feature-body"><div class="notice-feature-meta"><span class="pill">'+escape(freshers.audience)+'</span>'+
    '<time datetime="'+escape(freshers.date)+'">'+escape(prettyDate(freshers.date))+'</time></div>'+
    '<h2>'+escape(freshers.title)+'</h2><p>'+escape(freshers.text)+'</p>'+noticeDetails(freshers)+'</div></article>' : '';
  const announcements = otherNotices.length || !freshers || freshers.archived ?
    card('Announcements',shared(otherNotices,'No current notices.')) : '';
  const archived = (freshers?.archived ? featuredNotice : '')+(pastNotices.length ? shared(pastNotices,'') : '');
  return head('Notices','Updates for the ASIMSR MBBS 2026 batch.')+
    (freshers?.archived ? '' : featuredNotice)+announcements+
    (freshers?.archived || pastNotices.length ? card('Past notices',archived) : '');
}
function academicPage() {
  return head('Academics','MBBS 2026 study materials and academic dates.')+'<div class="grid">'+
    subjects.map(subject=>card(subject,shared(CAMPUS.resources.filter(r=>r.audience===subject),'No resources published yet.'))).join('')+
    card('Exams & assignments',shared(CAMPUS.events.filter(e=>e.kind==='Exam'||e.kind==='Assignment'),'No exams or assignments published yet.'))+
    card('General resources',shared(CAMPUS.resources.filter(r=>!subjects.includes(r.audience)),'No shared resources published yet.'))+'</div>';
}
function life() {
  const polls=CAMPUS.polls.map(p=>'<article class="entry"><h3>'+escape(p.title)+'</h3><div class="actions">'+p.options.map((choice,i)=>
    '<button type="button" class="secondary" data-poll="'+escape(p.id)+'" data-option="'+i+'" aria-pressed="'+(state.votes[p.id]===i)+'">'+escape(choice)+(state.votes[p.id]===i?' ✓':'')+'</button>').join('')+'</div></article>');
  return head('Student life','Events, clubs and campus resources.')+'<div class="grid">'+
    card('Events',shared(CAMPUS.events.filter(e=>e.kind!=='Exam'&&e.kind!=='Assignment'),'No events published yet.'))+
    card('Clubs',shared(CAMPUS.clubs,'No clubs listed yet.'))+
    card('Polls','<p class="meta">Selections are saved on this device.</p>'+entries(polls,'No polls open.'))+
    card('Lost and found',shared(CAMPUS.lostFound,'No items listed.'))+
    card('Campus directory',shared(CAMPUS.directory,'No contacts listed yet.'))+'</div>';
}
const studyLinkLabels={pdf:'Download full PDF',pdfPage:'Get full PDF from OpenStax',download:'Get free manual',sample:'Open sample PDF',publisher:'View publisher',record:'View library record'};
function studyBook(book) {
  const cover=safeUrl(book.cover);
  const url=safeUrl(book.url);
  const source=safeUrl(book.source);
  const fullText = book.kind === 'pdf' || book.kind === 'pdfPage';
  const coverIcon='<span class="study-cover" aria-hidden="true"><span>'+escape(book.abbr)+'</span>'+
    (book.volume?'<small>'+escape(book.volume)+'</small>':'')+
    (cover?'<img src="'+cover+'" width="48" height="64" alt="" loading="lazy" referrerpolicy="no-referrer">':'')+'</span>';
  return '<li class="study-book">'+coverIcon+'<div class="study-book-info">'+
    '<h3>'+escape(book.title)+'</h3><p class="meta">'+escape(book.author)+'</p><div class="study-links">'+
    (url?'<a'+(fullText?' class="button study-download"':'')+' href="'+url+'" target="_blank" rel="noopener noreferrer" aria-label="'+escape(studyLinkLabels[book.kind]+' · '+book.title)+'">'+escape(studyLinkLabels[book.kind])+'</a>':'')+
    (source?'<a href="'+source+'" target="_blank" rel="noopener noreferrer" aria-label="'+escape('Download page · '+book.title)+'">Download page</a>':'')+
    (book.kind==='unavailable'?'<span class="meta">Free full PDF unavailable</span>':'')+
    '</div></div></li>';
}
function studyPage() {
  return head('Study material','First-year MBBS resources by subject. Full downloads, samples and catalogue entries are labeled separately.')+
    '<div class="study-shelf">'+subjects.map((subject,index)=>{
      const books=CAMPUS.studyBooks?.[subject]??[];
      return '<section class="card study-subject study-subject-'+index+'"><h2>'+escape(subject)+'</h2>'+
        '<ul class="study-books" role="list">'+books.map(studyBook).join('')+'</ul></section>';
    }).join('')+'</div>';
}
main.addEventListener('error',event=>{
  if(event.target.matches('.study-cover img'))event.target.hidden=true;
},true);
function roles() {
  const campusRoles = [
    'Class Representative (CR)',
    'Hostel Warden',
    'Administration',
    'Batch Leader',
    'Heads of Department (HODs)',
    'Faculty Mentor'
  ];
  return head('Roles','') + '<div class="grid">'+
    campusRoles.map(role=>card(role,pill('Coming soon'))).join('')+'</div>';
}
function renderHeaderProfile() {
  const avatar = document.querySelector('#header-profile');
  const profile = state.profile;
  const name = profile?.name?.trim() || '';
  avatar.hidden = !name;
  if (!name) {
    avatar.replaceChildren();
    return;
  }
  if (profile.photo) {
    const photo = document.createElement('img');
    photo.src = profile.photo;
    photo.alt = '';
    avatar.replaceChildren(photo);
  } else {
    avatar.textContent = Array.from(name)[0].toLocaleUpperCase();
  }
}
function render() {
  renderHeaderProfile();
  const now=clock();
  const route=page();
  nav.innerHTML=Object.entries(pages).map(([id,label])=>'<a href="#'+id+'"'+(route===id?' aria-current="page"':'')+'>'+label+'</a>').join('');
  const screens={home,mess,classes,attendance:attendancePreview,notices:noticePage,academics:academicPage,study:studyPage,life,roles,profile,
    groups:()=>'<section class="attendance-preview"><div class="attendance-clock" aria-hidden="true">◷</div>'+
      '<p class="eyebrow">Groups</p><h1>Coming soon</h1>'+
      '<p>The WhatsApp group directory is under maintenance.</p>'+
      '<a class="button" href="#home">Back to overview</a></section>'};
  main.innerHTML=screens[route](now);
  if(route==='profile') void showProfileEmailOption();
  document.title=pages[route]+' · CampusOne';
  refreshDishVotes();
}
const id = () => typeof crypto.randomUUID==='function'?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
let editing='';
main.addEventListener('submit',async event=>{
  event.preventDefault();
  const form=event.target;
  const values=Object.fromEntries(new FormData(form));
  if(form.dataset.attendanceSlot!==undefined) {
    const now=clock(),date=attendanceDate||now.date;
    const slot=attendanceSlots(date)[Number(form.dataset.attendanceSlot)];
    if(!slot?.choices.length||date>now.date||(date===now.date&&slot.start>now.time)){
      status('You can mark this session once it starts.');return;
    }
    const subject=slot.choices.length===1?slot.choices[0]:values.subject;
    const type=slot.category||values.type;
    const mark=event.submitter?.value;
    if(!slot.choices.includes(subject)||!Object.hasOwn(targets,type)||!['Present','Absent'].includes(mark))return;
    const previous=scheduledRecord(slot,date);
    const duplicate=state.attendance.find(row=>row.date===date&&row.start===slot.start&&row.subject===subject&&row.type===type&&row.id!==previous?.id);
    if(duplicate){status('This class has already been recorded. Edit it in Session history.');return;}
    const row={id:previous?.id??id(),date,start:slot.start,subject,type,mark,slotKey:slot.key};
    if(save({attendance:[...state.attendance.filter(item=>item.id!==row.id),row]})){
      editing='';render();
      main.querySelector('[data-attendance-slot="'+Number(form.dataset.attendanceSlot)+'"] button[value="'+mark+'"]')?.focus();
      status('Attendance saved.');
    }
    return;
  }
  if(form.id==='attendance-form') {
    const row={...values,id:editing||id()};
    if(row.start && state.attendance.some(r=>r.id!==row.id&&r.date===row.date&&r.subject===row.subject&&r.type===row.type&&r.start===row.start)){
      status('A session is already saved for that subject, date and time.');return;
    }
    if(save({attendance:[...state.attendance.filter(r=>r.id!==editing),row]})){editing='';render();status('Session saved.');}
  }
  if(form.id==='profile-form') {
    const {photo,emailConsent,...fields}=values;
    const isNew = !state.profile?.name;
    const consentControl = form.querySelector('input[name="emailConsent"]');
    const requestedEmailCopy = isNew && consentControl && !consentControl.disabled && consentControl.checked &&
      emailConsent === profileEmailConsent ? profileEmailConsent : undefined;
    const roll = Number(fields.roll);
    if (!Number.isInteger(roll) || roll < 1 || roll > 250) {
      status('Enter a whole roll number from 1 to 250.');
      return;
    }
    const button = form.querySelector('button[type="submit"], button:not([type])');
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = 'Saving…';
    try {
      let photoUrl=state.profile?.photo??'';
      if(photo.size) {
        if(photo.size>profilePhotoLimit||!/^image\/(jpeg|png|webp)$/.test(photo.type)){status('Choose a JPEG, PNG or WebP up to 5 MB.');return;}
        try {photoUrl=await resizeProfilePhoto(photo);}
        catch {status('The photo could not be read.');return;}
      }
      const profile = {...fields,name:fields.name.trim(),id:state.profile?.id??id(),group:groupFor(fields.roll),photo:photoUrl};
      if (!profile.name) { status('Enter your name.'); return; }
      if (!save({profile})) return;
      try {
        await syncStudentProfile(profile, requestedEmailCopy);
        status('Profile saved.');
      } catch {
        status(requestedEmailCopy ? 'Saved on this device. The email copy was not confirmed.' : 'Saved on this device. Open Edit profile and save again to retry syncing.');
      }
      render();
    } finally {
      button.disabled = false;
      button.textContent = isNew ? 'Create profile' : 'Save changes';
    }
  }
});
main.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button.matches('[data-vote]')){void changeDishVote(button);return;}
  const {edit,remove,poll,option}=button.dataset;
  if(edit) {
    const row=state.attendance.find(r=>r.id===edit);
    if(!row)return;
    editing=edit;
    const form=document.querySelector('#attendance-form');
    for(const field of ['subject','type','date','start','mark'])form.elements[field].value=row[field]??'';
    form.closest('details').open=true;
    form.querySelector('button').textContent='Update session';
    document.querySelector('#cancel-edit').hidden=false;
    form.elements.subject.focus();
  }
  if(button.id==='cancel-edit'){editing='';render();}
  if(remove&&confirm('Delete this attendance session?')&&save({attendance:state.attendance.filter(r=>r.id!==remove)})){
    editing='';render();status('Session deleted.');
  }
  if(poll&&save({votes:{...state.votes,[poll]:Number(option)}})){render();status('Selection saved on this device.');}
  if(button.id==='export'){
    const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,profile:state.profile,attendance:state.attendance},null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='campusone-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
});
const validDate=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(+dateAt(value))&&clock(dateAt(value)).date===value;
function validBackup(data) {
  const p=data?.profile;
  return data?.version===1&&(p===null||(p&&typeof p.id==='string'&&typeof p.name==='string'&&
    ['name','roll','status','interests','photo'].every(k=>typeof p[k]==='string')&&
    ['gender','bio','group'].every(k=>p[k]===undefined||typeof p[k]==='string')&&
    (!p.photo||/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(p.photo))))&&Array.isArray(data.attendance)&&
    new Set(data.attendance.map(r=>r?.id)).size===data.attendance.length&&
    data.attendance.every(r=>r&&typeof r.id==='string'&&validDate(r.date)&&subjects.includes(r.subject)&&Object.hasOwn(targets,r.type)&&
      ['Present','Absent'].includes(r.mark)&&(!r.start||/^([01]\d|2[0-3]):[0-5]\d$/.test(r.start)));
}
main.addEventListener('change',async event=>{
  const {id,value,files}=event.target;
  if (id==='profile-photo' && files.length) {
    const input=event.target;
    const file=files[0];
    if(file.size>profilePhotoLimit||!/^image\/(jpeg|png|webp)$/.test(file.type)) {
      input.value='';
      status('Choose a JPEG, PNG or WebP up to 5 MB.');
      return;
    }
    const reader=new FileReader();
    reader.onload=()=>{
      if (!input.isConnected || input.files[0]!==file) return;
      const image=document.createElement('img');
      image.src=reader.result;
      image.alt='Selected profile photo';
      input.parentElement.querySelector('#profile-photo-preview').replaceChildren(image);
    };
    reader.onerror=()=>status('The photo could not be read.');
    reader.readAsDataURL(file);
    return;
  }
  if(id==='menu-date'&&validDate(value)){selectedMenu=value;render();document.querySelector('#menu-date').focus();}
  if(id==='attendance-date'&&validDate(value)&&value>=CAMPUS.effectiveFrom&&value<=clock().date){
    attendanceDate=value;render();document.querySelector('#attendance-date').focus();
  }
  if(id==='class-date'&&validDate(value)){selectedClass=value;render();document.querySelector('#class-date').focus();}
  if(id==='import'&&files.length) {
    try{
      if(files[0].size>4200000)throw new Error();
      const backup=JSON.parse(await files[0].text());
      if(!validBackup(backup))throw new Error();
      if(confirm('Replace the profile and attendance on this device with this backup?')&&save({profile:backup.profile,attendance:backup.attendance})){
        render();status('Backup restored.');
      }
    }catch{status('Choose a valid CampusOne backup.');}
    event.target.value='';
  }
});
let lastDate=clock().date;
function refreshTime() {
  const now=clock();
  const route=page();
  if(now.date!==lastDate&&['home','mess','classes'].includes(route)){render();}
  lastDate=now.date;
  const meal=document.querySelector('#meal-feature');
  if(meal){
    const current=mealFor(now);
    if(meal.firstElementChild?.dataset.featureKey!==featuredKey(now,current))meal.innerHTML=featured(now,current);
    refreshDishVotes();
  }
  const today=document.querySelector('#today-classes');
  if(today){
    const rows=classRows(now.date).filter(([,end])=>end>now.time).slice(0,3);
    const html=rows.length?classList(rows,now,now.date):'<p class="meta">No more sessions listed today.</p>';
    if(today.dataset.snapshot!==html){today.innerHTML=html;today.dataset.snapshot=html;}
  }
  const classEl=document.querySelector('#class-rows');
  if(classEl){
    const date=selectedClass||now.date;
    const html=classList(classRows(date),now,date);
    if(classEl.dataset.snapshot!==html){classEl.innerHTML=html;classEl.dataset.snapshot=html;}
  }
}
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let pageTransition;
reducedMotion.addEventListener('change',()=>{
  if(!reducedMotion.matches)return;
  pageTransition?.cancel();
});
window.addEventListener('hashchange',()=>{
  editing='';
  pageTransition?.cancel();
  render();
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
  if(!reducedMotion.matches&&typeof main.animate==='function'){
    pageTransition=main.animate(
      [{opacity:.5,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],
      {duration:340,easing:'cubic-bezier(.25,.55,.4,1)'}
    );
  }
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshTime();});
setInterval(refreshTime,1000);
renderTheme();
render();


function showFreshersNotice() {
  const notice = CAMPUS.notices.find(item => item.id === 'freshers-party-2026');
  if (!notice || notice.archived || clock().date > notice.date) return;
  const storageKey = 'campusone.seen.' + notice.id + '.art';
  try {
    if (sessionStorage.getItem(storageKey)) return;
    sessionStorage.setItem(storageKey, '1');
  } catch {}

  const popup = document.createElement('aside');
  popup.className = 'freshers-popup';
  popup.setAttribute('aria-label', notice.title + ' announcement');
  popup.innerHTML =
    '<img src="freshers-party-art.webp" width="64" height="64" alt="">' +
    '<div><strong>' + escape(notice.title) + '</strong><p>' +
    escape(prettyDate(notice.date) + ' · ' + notice.audience) + '</p>' +
    '<a href="#notices">View notice</a></div>' +
    '<button class="quiet" type="button" aria-label="Dismiss Freshers Party announcement">×</button>';
  let timer;
  function dismiss() {
    clearTimeout(timer);
    if (popup.classList.contains('is-closing')) return;
    if (reducedMotion.matches) { popup.remove(); return; }
    popup.classList.add('is-closing');
    setTimeout(() => popup.remove(), 300);
  }
  function startTimer() {
    clearTimeout(timer);
    timer = setTimeout(dismiss, 10000);
  }
  popup.querySelector('button').addEventListener('click', dismiss);
  popup.querySelector('a').addEventListener('click', dismiss);
  popup.addEventListener('focusin', () => clearTimeout(timer));
  popup.addEventListener('focusout', event => {
    if (!popup.contains(event.relatedTarget)) startTimer();
  });
  document.body.append(popup);
  startTimer();
}
showFreshersNotice();

