'use strict';
// Local dates on the board are the day people join the group, including
// travelers who spend the night elsewhere on their way in.
const arrivals=[
 {crew:[0,1],stop:0}, {crew:[2],stop:0}, {crew:[3],stop:1},
 {crew:[4],stop:3}, {crew:[5],stop:10}
];
const countryDates=['Jan 24–30','Jan 29 – Feb 9','Feb 9–20'];
const landingTitle='Sabbatical World Tour ’27';
let landing=false,climateStop=0;
function departureBoard(){
 const rows=arrivals.map(({crew,stop})=>{
  const id=crew[0],route=inbound[id],from=route.points[0],join=stops[stop].city,names=crew.map(i=>people[i]).join(' & '),day=when(stop).split('–')[0];
  const start=route.origin;
  const via=route.citiesOnly?'Flights to confirm':(start!==from.name?'Fly from '+from.name+' ('+from.code+') via ':'Via ')+route.points.slice(1,-1).map(pt=>pt.name).join(' and ');
  return `<button class="flightRow" data-theme="${stops[stop].country}" data-do="trace" data-i="${id}" data-pair="${crew.length>1}" title="${via} · View full route" aria-label="Full route for ${names} from ${start}. Meet in ${join} on ${day}. ${via}">
   <span class="passenger"><span class="faces">${crew.map(portrait).join('')}</span><strong>${names}</strong></span>
   <span class="leaving">${start}</span><span class="boardJet">${icon('jet',17)}</span>
   <span class="meeting">${join}</span><time datetime="${dataDay(stops[stop].days[0])}">${day}</time>${icon('next',15)}</button>`
 }).join('');
 return `<div class="boardLead"><div><p class="boardDates">Jan 22 – Feb 20, 2027</p>
 <h1>Departures</h1></div><button data-do="go" data-i="0" class="solid">Start in Sydney ${icon('next',17)}</button></div>
 <p class="totals">30 days <i></i> 3 countries <i></i> 12 stops <i></i> 6 travelers</p>
 <div class="rosterBoard"><div class="boardHead" aria-hidden="true"><span>Traveler</span><span>From</span><span></span><span>Meets in</span><span>Joins</span></div>${rows}</div>`;
}
function countryTickets(){
 return countries.map((name,k)=>`<button data-do="country" data-country="${k}" aria-label="Explore ${name}, ${countryDates[k]}">${postcard([0,4,9][k])}<span><b>${name}</b><small>${countryDates[k]}</small></span>${icon('next',20)}</button>`).join('');
}
const climateLabels=['Sydney','Melbourne','Auckland','Queenstown','Milford<br>Sound','Arrowtown','Greenstone–<br>Caples','Wānaka','Queenstown<br>Airport','Tokyo<br>Ebisu','Niseko','Tokyo<br>Ginza'];
const wearNotes=[
 'Keep a dry change for dinner after Bondi.',
 'Bring a cap for the cricket and a light knit for after dark.',
 'Carry a light layer for the waterfront.',
 'Pack a fleece for evenings by the lake.',
 'Wear a hooded shell on the boat and bring dry socks.',
 'A light shirt over bike shorts works for the ride.',
 'Pack waterproofs and dry thermals. The saddle gets colder than the valley.',
 'Keep a swimsuit and a warm layer together for lake days.',
 'Keep a coat within reach for the flight to Tokyo.',
 'Walk in a warm coat over layers you can take off indoors.',
 'Bring spare merino layers and boots with grip. Expect colder conditions on the mountain.',
 'Pack gloves for an early market breakfast and a fine knit for dinner.'
];
// Each column is a stop, not a day. Plot in Celsius and convert only the labels.
const chartY=c=>(36-c)*100/55;
function curve(k,reverse=false){
 const samples=stops.map((s,i)=>[(i+.5)*100/stops.length,chartY(s.wx[k])]);
 if(reverse)samples.reverse();
 return samples.map(([x,y],i)=>{
  if(!i)return x+' '+y;
  const [a,b]=samples[i-1],d=(x-a)*.32;
  return 'C'+(a+d)+' '+b+' '+(x-d)+' '+y+' '+x+' '+y
 }).join(' ');
}
function climatePanel(){
 const hi=curve(0),lo=curve(1),labels=stops.map((s,i)=>{
  const [h,l]=s.wx;
  return `<button data-do="sample" data-theme="${s.country}" data-i="${i}" class="sample" aria-pressed="${i===climateStop}" aria-label="${stopName(i)}, ${when(i)}. Typical high ${temp(h)}, low ${temp(l)} ${prefs.unit}. ${s.wx[4]}" style="--hi:${chartY(h)}%;--lo:${chartY(l)}%">
  <span class="spot high"><b>${temp(h)}</b></span><span class="spot low"><b>${temp(l)}</b></span>
  <span class="cityBelow">${climateLabels[i]}</span></button>`
 }).join('');
 return `<div class="chartTitle"><h2 id="chartHeading">Weather by stop</h2><div class="key"><span>Typical high</span><span>Low</span><small>Tap a point to explore</small></div>${units()}</div>
 <div class="plot" role="group" aria-label="Seasonal temperatures by stop" style="--zero:${chartY(0)}%">
 <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100" preserveAspectRatio="none">
 <defs><linearGradient id="between" x1="0%" x2="0%" y1="0%" y2="100%"><stop stop-color="var(--wx-high)" stop-opacity=".19"/><stop offset="1" stop-color="var(--wx-low)" stop-opacity=".09"/></linearGradient></defs>
 <path d="M${hi} L${curve(1,true)}Z" fill="url(#between)"/>
 <path vector-effect="non-scaling-stroke" d="M${hi}" stroke="var(--wx-high)" stroke-width="2.4" fill="none"/>
 <path vector-effect="non-scaling-stroke" d="M${lo}" stroke="var(--wx-low)" stroke-width="2" fill="none"/></svg>
 <div class="iceLine" aria-hidden="true"><span>${temp(0)} freezing</span></div>${labels}</div>
 <div class="chartBands">${countries.map((c,k)=>`<button data-do="country" data-country="${k}" style="grid-column:span ${stops.filter(s=>s.country===k).length}">${c}</button>`).join('')}</div>
 <div id="readout">${climateDetail()}</div>
 <div class="chartFoot"><span>Seasonal averages in trip order. Arrowtown and the trek use Queenstown valley temperatures. Niseko uses Kutchan.</span><button data-do="sources" class="miniLink">Sources ${icon('next',14)}</button></div>`
}
function climateDetail(){
 const i=climateStop,s=stops[i],[high,low,,kind,summary]=s.wx;
 return `<div class="reading" data-theme="${s.country}" aria-live="polite" aria-atomic="true">${weatherPic(kind)}<div><div class="readTitle"><b>${stopName(i)}</b> <span>${when(i)}</span> <strong>${temp(high)} <em>/ ${temp(low)}</em></strong></div>
 <p>${summary}. ${wearNotes[i]}</p></div></div>
 <div class="readActions" data-theme="${s.country}"><button data-do="atpack" data-i="${i}" class="bare">${icon('bag',17)}What to pack</button>
 <button data-do="go" data-i="${i}" class="outline">View stop ${icon('next',16)}</button></div>`
}
function sample(i,focus=false){
 if(!landing||!stops[i])return;
 const buttons=$$('.sample');
 buttons[climateStop].setAttribute('aria-pressed','false');
 climateStop=i;
 buttons[i].setAttribute('aria-pressed','true');
 if(focus)buttons[i].focus({preventScroll:true});
 $('#readout').innerHTML=climateDetail();
}
function boardState(value){
 countryPage=-1;
 document.body.classList.remove('region');
 story.setAttribute('aria-label','Stop guide');
 landing=value;
 if(value)delete document.body.dataset.theme;
 document.body.classList.toggle('landing',value);
 $('#dispatch').hidden=$('#climate').hidden=$('#chapters').hidden=!value;
 story.hidden=$('#journey').hidden=value;
 $('#countries [data-do="landing"]').setAttribute('aria-current',value);
 $('#closeMap').textContent=value?'Back to overview':'Back to trip';
}
function showBoard(first=false,record=true){
 if(dg.open)dg.close();
 if(document.body.classList.contains('full'))expand();
 if(!landing&&!first)climateStop=countryPage>=0?stopsByCountry[countryPage][0]:now;
 boardState(true);
 $('#climate').innerHTML=climatePanel();
 countryTabs();
 $('#status').textContent='Trip overview. January 22 to February 20, 2027.';
 document.title=landingTitle;
 earthView.select(-1,true);
 if(record&&!first&&location.hash&&location.hash!=='#overview'){
  try{history.pushState(null,'',pageURL('#overview'))}catch{}
 }
 if(!first){window.scrollTo({top:0,behavior:'instant'});$('#dispatch h1').focus({preventScroll:true})}
}
function prepareBoard(){
 $('#dispatch').innerHTML=departureBoard();
 $('#dispatch h1').tabIndex=-1;
 $('#chapters').innerHTML=countryTickets();
 $('#climate').addEventListener('keydown',e=>{
  if(!e.target.closest('.sample')||e.metaKey||e.ctrlKey||e.altKey)return;
  const i=+e.target.closest('.sample').dataset.i;
  const dest={ArrowLeft:Math.max(0,i-1),ArrowRight:Math.min(stops.length-1,i+1),Home:0,End:stops.length-1}[e.key];
  if(dest===undefined)return;
  e.preventDefault();e.stopPropagation();sample(dest,true)
 });
 $('#climate').addEventListener('focusin',e=>{
  const target=e.target.closest('.sample');
  if(target&&target.matches(':focus-visible')&&+target.dataset.i!==climateStop)sample(+target.dataset.i)
 });
 // Let a finger slide along the series while preserving ordinary vertical scrolling.
 let dragId=null,dragStart=0;
 $('#climate').addEventListener('pointerdown',e=>{
  const target=e.target.closest('.sample');if(!target||e.pointerType==='mouse')return;
  dragId=e.pointerId;dragStart=e.clientX;
 });
 $('#climate').addEventListener('pointermove',e=>{
  if(e.pointerId!==dragId||Math.abs(e.clientX-dragStart)<3)return;
  const plot=$('.plot').getBoundingClientRect();
  const index=Math.max(0,Math.min(stops.length-1,Math.floor((e.clientX-plot.left)/plot.width*stops.length)));
  if(index!==climateStop)sample(index)
 });
 for(const name of ['pointerup','pointercancel'])document.addEventListener(name,()=>dragId=null);
}

// The overview of each country has a permanent address and its own list of stops.
const countrySlugs=['australia','new-zealand','japan'];
const legNotes=[
 'Hazel, Otis and Mabel start in Sydney. Ziggy joins in Melbourne for two nights.',
 'Clem spends a night in Auckland before all four meet in Queenstown on Jan 30.',
 'Hazel and Otis start in Ebisu and finish in Ginza. Basil joins for the three nights in Niseko.'
];
const visitNotes={2:'Clem only',4:'Day trip',5:'Planned'};
const stopThemes=[
 'Bondi & the harbour','Cricket & laneways',visitNotes[2],'Lakefront & burgers',
 'Fly–cruise–fly',`Day trip · ${visitNotes[5]}`,'Four days on the track','Lake swims & sauna',
 'Car return & flights','Daikanyama & Golden Gai','Skiing & onsen nights','Tsukiji & Jimbocho'
];
const visitsByCity=new Map();
stops.forEach(({city},i)=>{
 if(!visitsByCity.has(city))visitsByCity.set(city,[]);
 visitsByCity.get(city).push(i);
});
const stopsByCountry=countries.map((_,c)=>stops.flatMap((s,i)=>s.country===c?[i]:[]));
const partyByCountry=stopsByCountry.map(ids=>people.map((_,i)=>i).filter(i=>ids.some(j=>stops[j].crew.includes(i))));
let countryPage=-1;
function countryTabs(k=-1){
 $$('#countries [data-country]').forEach((b,j)=>{
  const repeat=countryPage===j;
  b.setAttribute('aria-current',j===k?'true':'false');
  b.title=repeat?'Show '+countries[j]+' stop list':countries[j]+' overview';
  b.setAttribute('aria-label',b.title);
  if(repeat)b.setAttribute('aria-haspopup','dialog');else b.removeAttribute('aria-haspopup');
 });
}
function countryRows(c){
 return stopsByCountry[c].map(i=>{
  const [hi,lo,,kind,weatherLabel]=stops[i].wx;
  const caption=i===6?'Greenstone–<wbr>Caples':i===8?'Queenstown <em>Airport</em>':stopName(i);
  return `<button class="legStop" data-do="go" data-i="${i}" aria-label="${stopName(i)}, ${when(i)}. ${stopThemes[i]}. ${weatherLabel}. High ${temp(hi)}, low ${temp(lo)} ${prefs.unit}.">
   ${postcard(i)}
   <span class="legName">${caption}<small>${when(i)} <span>· ${stopThemes[i]}</span></small></span>
   <span class="legWeather" title="${weatherLabel}">${weatherPic(kind)}<b>${temp(hi)}</b><span>/</span>${temp(lo)}</span>${icon('next',16)}
  </button>`
 }).join('')
}
const countryTips=['Keep a change of clothes handy for dinner after Bondi.','Arrowtown and the trek use Queenstown valley averages. Expect colder weather on the saddle.','Niseko uses nearby Kutchan averages. It can be much colder on the mountain.'];
function countryGuide(c){
 const crew=partyByCountry[c],ids=stopsByCountry[c],hint=countryTips[c];
 return `<p class="boardDates">${countryDates[c]}, 2027 · ${ids.length} stops</p>
 <h1 tabindex="-1">${countries[c]}</h1>
 <button class="crew" data-do="crew" title="See full routes for the crew in ${countries[c]}"><span class="faces">${crew.map(portrait).join('')}</span><span>${crew.map(i=>people[i]).join(', ')}</span><span class="seeRoutes">Crew &amp; routes ${icon('next',14)}</span></button>
 <p class="legNotes">${legNotes[c]}</p>
 <div class="legTools"><h2>Stops</h2><button class="quickList" data-do="country${c}" aria-haspopup="dialog" aria-controls="drawer">${icon('list',16)}Quick list</button><span><span class="typical">Typical </span>high / low</span>${units()}</div>
 <div class="legList">${countryRows(c)}</div>
 <div class="legFoot"><button class="solid" data-do="countryPack">${icon('bag',17)}Pack for ${countries[c]}</button><p>${hint}</p></div>`
}
function showCountry(c,record=true){
 if(!countries[c])return;
 if(dg.open)dg.close();
 if(document.body.classList.contains('full'))expand();
 boardState(false);
 countryPage=c;
 document.body.classList.add('region');
 document.body.dataset.theme=c;
 $('#journey').hidden=true;
 $('#closeMap').textContent='Back to '+countries[c];
 story.setAttribute('aria-label',countries[c]+' overview');
 story.innerHTML=countryGuide(c);
 countryTabs(c);
 document.title=countries[c]+' · '+landingTitle;
 $('#status').textContent=countries[c]+' overview. '+countryDates[c]+'. '+stopsByCountry[c].length+' stops.';
 const hash='#'+countrySlugs[c];
 if(record&&location.hash!==hash){try{history.pushState(null,'',pageURL(hash))}catch{}}
 earthView.select(-1,true,c);
 window.scrollTo({top:0,behavior:'instant'});
 if(record)story.querySelector('h1').focus({preventScroll:true})
}
function countryScope(c){return -2-c}
function inScope(n,i){return n===-1||n===i||n===countryScope(stops[i].country)}
function scopeName(n){return n===-1?'All stops':n>=0?stopName(n):countries[-2-n]}
function currentLabel(){return landing?'the trip overview':countryPage>=0?countries[countryPage]:stopName(now)}
