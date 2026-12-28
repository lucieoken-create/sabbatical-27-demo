
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
// Always share a clean link, including when the guide was opened with tracking parameters.
function pageURL(hash=''){
 const url=new URL(location.href);
 url.search='';
 url.hash=hash;
 return url.href;
}
// iOS can match :focus-visible on a programmatically focused dialog tab
// even after a tap. Keep keyboard focus visible when input changes.
const touchFocus=()=>document.documentElement.classList.add('pointerFocus');
document.addEventListener('pointerdown',touchFocus,true);
document.addEventListener('keydown',()=>document.documentElement.classList.remove('pointerFocus'),true);
const dg=$('#drawer'),inside=$('#inside'),story=$('#story'),rail=$('#rail'),pad=n=>('0'+n).slice(-2);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const links=(s,url)=>`<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer noopener">${s}</a>`;
const mapLink=(text,q)=>links(text,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q));
const key='sabbatical-demo-v1';
let prefs={unit:'F',person:-1,packed:{}},durable=true;
try{let stored=JSON.parse(localStorage.getItem(key));if(stored&&stored.packed&&typeof stored.packed==='object'&&!Array.isArray(stored.packed)){
 prefs.packed=stored.packed;
 if(stored.unit==='C')prefs.unit='C';
 if(Number.isInteger(stored.person)&&people[stored.person])prefs.person=stored.person;
}}catch{durable=false}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(prefs));durable=true}catch{durable=false}
 const note=$('#storage');
 if(note)note.textContent=storageMessage();
}
function storageMessage(){return durable?'Saved in this browser only.':'Storage unavailable. Checks last until you close this page.'}
let now=0,sheet='',scope=-1,person=prefs.person,gear=[],askReset=false;
const earthView=buildEarth();
const dataDay=n=>new Date(Date.UTC(2027,0,n)).toISOString().slice(0,10);
function duration(i){let [s,e]=stops[i].days;return e===s?'Day trip':(e-s)+(e===s+1?' night':' nights')}
function who(i){return stops[i].crew.map(n=>people[n]).join(', ')}
function temp(v){return Math.round(prefs.unit==='F'?v*1.8+32:v)+'°'}
function units(){return `<div class="units" role="group" aria-label="Temperature unit">${['F','C'].map(u=>`<button data-do="unit" data-unit="${u}" aria-label="Degrees ${u==='F'?'Fahrenheit':'Celsius'}" aria-pressed="${prefs.unit===u}">°${u}</button>`).join('')}</div>`}
function weather(i,interactive=true){let v=stops[i],[high,low,,kind,w]=v.wx,tag=interactive?'button':'div';return `<div class="weather"><${tag} class="weatherBtn row" ${interactive?'data-do="weather" title="Weather and forecasts"':''}>${weatherPic(kind)}<span class="temp">${temp(high)} <i>/ ${temp(low)}</i></span><span class="wxtext">${w}<small>${v.proxy|| (v.country===2?'February':'January')+' averages'}</small></span></${tag}>${units()}</div>`}
function companions(i){return `<button class="crew" data-do="crew" title="See everyone’s full route"><span class="faces">${stops[i].crew.map(p=>portrait(p)).join('')}</span><span>${who(i)}</span><span class="seeRoutes">Crew &amp; routes ${icon('next',14)}</span></button>`}
// Keep the stop shortcuts and the open drawer in the same order.
const sections=[['plans','Itinerary','cal'],['stay','Stay','bed'],['food','Food','cutlery'],['weather','Weather','cloud'],['localpack','Pack','bag']];
function sectionButtons(active){
 return sections.map(([id,label,glyph])=>{
  const attrs=active ? `aria-current="${active===id}"` : 'aria-haspopup="dialog" aria-controls="drawer" title="Open '+label+' in the side panel"';
  return `<button data-do="${id}" ${attrs}>${active?'':icon(glyph,20)}${label}</button>`;
 }).join('');
}
function main(i){
 const v=stops[i];
 const area=({8:'Airport',9:'Ebisu',11:'Ginza'})[i]||'';
 return `<div class="destination"><h1 class="${v.city.length>11?'long':v.city.length>7?'medium':''}">${i===6?'Greenstone–<wbr>Caples':v.city}</h1>${area?'<span class="area">'+area+'</span>':''}</div>
<div class="meta">${icon('cal',17)}<span>${when(i)}<span class="year">, 2027</span></span><i></i>${icon(v.days[0]===v.days[1]?'clock':'moon',17)}<span>${duration(i)}</span><button class="position" data-do="overview" title="See the whole trip" aria-label="Stop ${i+1} of ${stops.length} in ${countries[v.country]}. All stops">${pad(i+1)} <span>/ ${stops.length}</span></button></div>
${companions(i)}
<nav class="stopNav" aria-label="${stopName(i)} guide">${sectionButtons()}</nav>
${weather(i)}
<button data-do="stay" class="fact">${icon('bed',22)}<span><span class="sectionName">${i===4||i===5?'Day trip from':i===8?'Hazel & Otis’s stay':'Staying at'}</span>${v.stay}</span>${icon('next',17)}</button>
<button data-do="plans" class="fact">${icon('route',22)}<span><span class="sectionName">On the agenda</span>${v.highlight}</span>${icon('next',17)}</button>`
}
function fillHeader(){
 document.documentElement.style.setProperty('--brand',tourColor);
 for(const [name,hex] of Object.entries(weatherColors))document.documentElement.style.setProperty('--wx-'+name,hex);
 countryColors.forEach((hex,k)=>document.documentElement.style.setProperty('--country-'+k,hex));
 $('#countries').innerHTML='<button data-do="landing">Overview</button>'+countries.map((c,n)=>`<button data-do="country" data-country="${n}" aria-label="${c} stops">${c}</button>`).join('');
 for(let [el,ic,sz] of [['pack','bag',18],['share','share',18],['overview','grid',18],['previous','prev',23],['next','next',23],['dismiss','x',20]])$('#'+el).insertAdjacentHTML('afterbegin',icon(ic,sz));
 $('#maptools').innerHTML=[['zin','plus','Zoom in'],['zout','minus','Zoom out'],['home','target','Recenter globe'],['expand','expand','Expand globe']].map(([a,b,t])=>`<button data-do="${a}" aria-label="${t}" title="${t}">${icon(b,18)}</button>`).join('');
 rail.innerHTML=stops.map((v,i)=>`<button data-i="${i}" data-do="go" data-theme="${v.country}" class="ticket" title="${stopName(i)} · ${when(i)}" aria-label="${stopName(i)}, ${when(i)}">${postcard(i)}<span>${i===8?'Queenstown<em>Airport</em>':i===9?'Tokyo · Ebisu':i===11?'Tokyo · Ginza':i===6?'Greenstone–<wbr>Caples':v.city}<small>${when(i)}</small></span></button>`).join('')
}
function focusTicket(smooth=true){
 let ticket=rail.children[now];if(!ticket)return;const x=ticket.getBoundingClientRect().left-rail.getBoundingClientRect().left+rail.scrollLeft;
 rail.scrollTo({left:Math.max(0,x-(rail.clientWidth-ticket.clientWidth)/2),behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})
}
function updateClock(){
 let v=stops[now],zone=v.country===0&&now===1?'Australia/Melbourne':times[v.country];let t=new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(new Date());
 $('#coords').innerHTML=`<div>${icon('clock',14)} <b>${t}</b></div>${Math.abs(v.loc[1]).toFixed(2)}°${v.loc[1]>0?'N':'S'} &nbsp;${v.loc[0].toFixed(2)}°E`
}
function go(i,first=false){
 const fromBoard=landing||countryPage>=0;
 const fromPeek=!!history.state?.tripPeek,fromRoute=travelerRoute>=0;
 if(fromRoute)rememberStep(currentRoute.points.findIndex(p=>p.stop===i));
 if(fromRoute||fromBoard&&document.body.classList.contains('full'))expand();
 boardState(false);
 if(dg.open){dg.close();person=prefs.person}now=(i+stops.length)%stops.length;
 const v=stops[now];document.body.dataset.theme=v.country;story.innerHTML=main(now);document.title=stopName(now)+' · '+landingTitle;
 countryTabs(v.country);[...rail.children].forEach((b,j)=>b.setAttribute('aria-current',j===now));
 $('#previous').disabled=false;$('#previous').title=now===0?'Back to overview':'Previous stop';$('#previous').setAttribute('aria-label',$('#previous').title);$('#next').title=now===stops.length-1?'Back to overview':'Next stop';$('#next').setAttribute('aria-label',$('#next').title);$('#next').innerHTML=icon(now===stops.length-1?'route':'next',23);
 updateClock();earthView.select(now,first||fromBoard);focusTicket(!first&&!fromBoard);
 $('#status').textContent=stopName(now)+', '+when(now)+'. '+who(now);
 if(!first){
   if(!document.body.classList.contains('full'))window.scrollTo({top:0,behavior:'instant'});
   try{history[fromRoute||fromBoard&&!fromPeek?'pushState':'replaceState'](null,'',pageURL('#stop-'+(now+1)))}catch{}
   if(fromBoard||fromRoute){const title=story.querySelector('h1');title.tabIndex=-1;title.focus({preventScroll:true})}
 }
}
function heads(title,sub=''){return `<h2 id="panelTitle">${title}</h2>${sub?`<p>${sub}</p>`:''}`}
function localnav(t){
 return `<div>${heads(stopName(now))}<p>${when(now)} · ${duration(now)}<span class="localCrew">${who(now)}</span></p></div><div class="subnav">${sectionButtons(t)}</div>`
}
const notice=(title,copy)=>`<div class="notice"><h3>${title}</h3><p>${copy}</p></div>`;
function relatedPlan(dest){
 if(typeof dest==='string')return `<div class="miniLink">${mapLink('View on map',dest)}</div>`;
 if(typeof dest!=='number')return '';
 const transfer=dest===4?'<button data-do="visitPlans" data-i="4" class="miniLink">Shuttle &amp; weather check</button>':'';
 return transfer+`<button data-do="go" data-i="${dest}" class="miniLink">Explore ${stopName(dest)}</button>`;
}
function itinerary(){
 let v=stops[now];return localnav('plans')+`<div class="stopArt">${postcard(now)}</div>`+v.plan.map(([time,status,title,detail,dest])=>`<article class="plan" style="--col:${({Booked:'#86daba',Planned:'#97caff',Idea:'#cbb2ff',Check:'#ffae72'})[status]}"><div class="row"><small>${time}</small><span class="tag">${status}</span></div><h3>${title}</h3><p>${detail}</p>${relatedPlan(dest)}${mealLink(title)}</article>`).join('')+notice('Before you go',v.prep)+`<div class="chips">${v.links.map(([a,b])=>links(a,b)).join('')}</div><button class="outline" data-do="localpack">${icon('bag',18)}Pack for this stop</button>`
}
function stay(){
 let v=stops[now];let overnight=['Jan 24–28 · Four nights for three.','Jan 28–30 · Two nights for four.','Jan 29–30 · Clem has the reservation.','Jan 30–Feb 2 · Three nights for four.','Return to Queenstown the same afternoon.','Return to Queenstown by evening.','Feb 2 · First hut<br>Feb 3 · Second hut<br>Feb 4 · Hut or campsite','Feb 5–8 · Three nights for all four.','Feb 8 · Hazel and Otis fly early the next day.','Feb 9–13 · Four nights for two.','Feb 13–16 · A room for three with an open-air bath.','Feb 16–20 · Four nights for two.'];
 return localnav('stay')+`<div class="stopArt">${postcard(now)}</div><h3>${v.stay}</h3><p>${v.area}</p><p>${overnight[now]}</p>${now===6?links('DOC route information',doc):`<p><small>A made-up stay for the demo. The real guide opens the hotel in Google Maps.</small></p>`}`+notice('Laundry',v.laundry)+notice('Bag plan',v.tip)+`<button class="solid" data-do="localpack">What to pack</button>`
}
function cityStays(i){
 const {city}=stops[i];
 return heads(city,'Choose a stay by date.')+visitsByCity.get(city).map(j=>`
  <button class="visitRow" data-do="go" data-i="${j}" data-theme="${stops[j].country}">
   ${postcard(j)}<span><strong>${stopName(j)}</strong><small>${when(j)} · ${duration(j)}</small>${stops[j].stay}</span>${icon('next',17)}
  </button>`).join('');
}
function overview(country=-1){
 let heading=country<0?'The whole trip':countries[country];
 return `<div class="titleRow">${heads(heading)}${units()}</div><p>${country<0?'Jan 22 – Feb 20, 2027 · 30 calendar days<br>Three countries, six travelers, one very full suitcase.':["Harbour swims to a day at the cricket.","Clem lands in Auckland while the others are still in Melbourne. Everyone meets in Queenstown.","Two sides of Tokyo with three snowy nights in between."][country]}</p><p>Choose a stop. Bars show typical low to high temperatures in °${prefs.unit}.</p>`+countries.map((co,c)=>country>=0&&c!==country?'':`<div class="groupname" data-theme="${c}">${co}</div>`+stops.map((v,i)=>v.country!==c?'':`<button class="routeRow" data-theme="${v.country}" aria-current="${!landing&&countryPage<0&&i===now?'location':'false'}" data-do="go" data-i="${i}">${postcard(i)}<span>${i===6?'Greenstone–<wbr>Caples':stopName(i)}<small>${when(i)}${visitNotes[i]?' · '+visitNotes[i]:''}</small></span><span class="temps">${temp(v.wx[1])} – ${temp(v.wx[0])}<i><b style="margin-left:${(v.wx[1]+12)/42*100}%;width:${(v.wx[0]-v.wx[1])/42*100}%"></b></i></span></button>`).join('')).join('')+`<p><small>${country<0?'Arrowtown and the circuit use Queenstown valley averages. Conditions on the saddle and ski slopes can be colder. ':country===0?'':countryTips[country]+' '}All dates and times are local.</small></p><button class="outline" data-do="crew">Crew &amp; routes</button> <button class="bare" data-do="sources">Guide notes</button>`
}
function gearFor(n,p){
 let visits=stops.filter((v,i)=>inScope(n,i)&&(p<0||v.crew.includes(p)));
 let keys=new Set(['core',...visits.flatMap(v=>v.kits)]);
 if(p>=0&&![2,4].includes(p))keys.delete('camp');
 if([2,4].includes(p)&&n===8)keys.delete('reset');
 return Object.keys(kit).filter(k=>keys.has(k))
}
function personPicker(local){
 return `<div class="packs" role="group" aria-label="Packing list traveler">${[-1,...(local?stops[now].crew:scope<-1?partyByCountry[-2-scope]:people.map((_,j)=>j))].map(p=>`<button data-do="person" data-person="${p}" aria-pressed="${p===person}">${p<0?icon('grid',17):portrait(p)}${people[p]||'All'}</button>`).join('')}</div>`
}
function laundryNote(n){
 if(n>=0)return stops[n].laundry;
 if(n===-1)return 'Melbourne, Queenstown, Wānaka and both Tokyo stays have machines. There’s no laundry on the circuit. Check the Stay tab for each stop.';
 return [
  'Sydney has paid hotel laundry. Save the big wash for Melbourne, where there’s a private washer and dryer.',
  'Wash layers in Queenstown before the circuit. The huts have no laundry, so the next chance to wash trail gear is in Wānaka.',
  'Both Tokyo stays have in-room washers and dryers. The Niseko hotel has coin laundry in the basement.'
 ][-2-n]
}
// Public comparison only. The fictional travelers have no assigned airlines.
function baggageGauge(){
 const examples=[
  ['JAL · domestic',3,'Shorter roller, 22 lb across both cabin items and 44 lb total checked.'],
  ['Virgin Australia · domestic',2,'Keep the roller under 17.6 lb and the suitcase within 55 in total.'],
  ['Air New Zealand',2,'Use a shorter roller weighing 15 lb or less.'],
  ['JAL · international',2,'Use a shorter roller and keep both cabin items within 22 lb combined.'],
  ['United',0,'Fits the example as packed.'],
  ['Delta',0,'Fits the example as packed.'],
  ['American Airlines',0,'Fits the example as packed.']
 ];
 const expanded=dg.open&&$('#bagGauge')?.open;
 return `<details id="bagGauge" class="looks" ${expanded?'open':''}>
 <summary>Baggage allowances ${icon('next',16)}</summary>
 <h3>Which airlines are most restrictive?</h3>
 <p>Compare a 22 × 14 × 9 in roller weighing 20 lb, a 4 lb purse and a 27 × 19 × 12 in suitcase weighing 50 lb.</p>
 <p>Each bar means one change to the size or weight of your carry-on or checked bag. More bars mean stricter limits.</p>
 <ul>${examples.map(([airline,score,tip])=>`<li>
 <div><b>${escapeHtml(airline)}</b><span class="gaugeBars" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=score?'filled':''}"></i>`).join('')}</span><span>${score}/4</span></div>
 <small>${escapeHtml(tip)}</small></li>`).join('')}</ul>
 <p><small>Sample Economy comparison for all demo travelers. Check your ticket for included bags, fees and exact limits.</small></p>
 </details>`;
}
function packPane(local){
 let n=local?now:scope,keys=gearFor(n,person);gear=[];
 let checklist=keys.map(k=>`<h3 class="groupname">${kit[k][0]}</h3>`+kit[k].slice(1).map((item,j)=>{let id=person+'-'+k+'-'+j;gear.push(id);return `<label class="checkline"><input type="checkbox" data-check="${id}" ${prefs.packed[id]?'checked':''}><span>${item}</span></label>`}).join('')).join('');
 let title=local?localnav('localpack'):heads(n<-1?scopeName(n)+' packing list':'Packing list');
 let selected=n>=0?stops[n]:null;
 return title+personPicker(local)+(!local?`<select class="sel" aria-label="Filter packing list by country or stop"><option value="-1">All ${person>=0?people[person]+'’s ':''}stops</option><optgroup label="Countries">${countries.map((c,k)=>person<0||partyByCountry[k].includes(person)?`<option value="${countryScope(k)}" ${n===countryScope(k)?'selected':''}>${c} · all stops</option>`:'').join('')}</optgroup><optgroup label="Stops">${stops.map((v,i)=>person<0||v.crew.includes(person)?`<option value="${i}" ${n===i?'selected':''}>${stopName(i)} · ${when(i)}</option>`:'').join('')}</optgroup></select>`:'')+whatToWear(n)+baggageGauge()+(selected?`<p class="packTip"><strong>Bag tip</strong> ${selected.tip}</p>`:'')+`<div class="bar"><strong>${person<0?'Group checklist':people[person]+'’s checklist'}</strong><span id="count" role="status"></span></div><div class="meter"><i></i></div><p><small><span id="storage">${storageMessage()}</span> The group and each traveler have separate lists.</small></p>`+checklist+`<div class="packBottom"><button class="outline" data-do="export">${icon('list',17)}Copy list</button><button class="outline" data-do="pass">Make route card</button><button class="bare" data-do="reset">${askReset?'Confirm reset':'Reset visible items'}</button></div>`+(local?`<button data-do="packing" class="bare orange">See full packing list</button>`:'')+notice('When to wash',laundryNote(n))
}
function tally(){if(!$('#count'))return;let count=gear.filter(k=>prefs.packed[k]).length;$('#count').textContent=count+' / '+gear.length+' packed';$('.meter i').style.transform='scaleX('+count/Math.max(gear.length,1)+')'}
async function listFile(btn){
 let n=sheet==='localpack'?now:scope;
 let out=['SABBATICAL WORLD TOUR 2027',`${people[person]||'Group'} · ${scopeName(n)}`, ''];
 for(let block of $$('#inside .groupname,#inside .checkline'))out.push(block.matches('h3')?'\n'+block.textContent.toUpperCase():(block.querySelector('input').checked?'[x] ':'[ ] ')+block.textContent);
 out.push(...outfitText(n));
 const text=out.join('\n'),label=btn.innerHTML;
 try{await navigator.clipboard.writeText(text);btn.textContent='Copied';setTimeout(()=>{btn.innerHTML=label},1800)}
 catch{
  let box=$('#listText');
  if(!box){box=document.createElement('textarea');box.id='listText';box.readOnly=true;box.setAttribute('aria-label','Packing list to copy');btn.closest('.packBottom').after(box)}
  box.value=text;box.focus();box.select();
 }
}
function wxPane(){
 const v=stops[now],s=sources[v.wx[2]];
 return localnav('weather')+weather(now,false)+`<p>${v.weather}</p><p><small>Typical high / low · ${v.proxy||v.city}. Seasonal reference from ${links(s[0],s[1])}.</small></p>`+notice('What to wear',v.tip)+`<h3>Trip forecast</h3><p>In the real guide, a daily forecast appears here within a week of arrival. The demo sticks to typical highs and lows.</p><button class="bare orange" data-do="overview">Compare all stops</button>`
}
function info(){return heads('About this demo','A sample version of a private trip guide')+`<p>The real guide was built for six friends on a month-long trip. This copy keeps the design and swaps out the private parts.</p><p><b>Made up:</b> the travelers, dates, flights, home cities, stays, restaurants and reservations.</p><p><b>Kept from the original:</b> the design, the seasonal weather averages and the packing advice.</p><p>In the real guide, the links at the bottom of the page open the group’s shared Notion plan, Splitwise and itinerary. Everyone gets in with a trip password.</p><p>Booked means a reservation is recorded. Planned is the group’s intention. Ideas are flexible. Check means a detail still needs attention.</p><h3>Weather references</h3><p>Most figures are monthly mean daily highs and lows. Niseko uses early February in Kutchan. Queenstown is the regional reference for Arrowtown and the lower elevations near the circuit.</p>`+sources.map(([a,b])=>`<div class="linkrow">${links(a,b)}</div>`).join('')+`<h3>What to wear</h3><p>Outfits are suggestions for the weather and the occasion. For local guidance, see ${links('Queenstown’s packing guide','https://www.queenstownnz.co.nz/plan/planning-and-packing/')}, ${links('Japan travel etiquette','https://www.japan.travel/en/guide/japanese-manners-dos-and-donts/')} and ${links('Niseko Tourism','https://www.nisekotourism.com/help-center')}.</p><h3>Map & trail</h3><p>Earth imagery from ${links('NASA Earth Observatory, Blue Marble: Next Generation','https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/')}. Lighting and clouds are illustrative. The animal travelers were drawn for the demo. The 🌏 icon is from ${links('Twemoji','https://github.com/jdecked/twemoji/blob/main/assets/svg/1f30f.svg')} by Twitter and contributors, licensed under ${links('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/')}. We resized it for tabs and added a dark background for home screens.</p><p>${links('New Zealand Department of Conservation · Greenstone and Caples tracks',doc)}</p><button class="outline" data-do="overview">All stops</button>`}
function sharePane(){
 return heads('Share the trip')+`<h3>Route card</h3><p>Make a phone-sized guide with dates and typical temperatures. For a personal card, choose a name in Packing list.</p><div class="packBottom"><button class="outline" data-do="pass">Make route card</button></div>`+notice('For the crew only','In the real guide, this panel copies a link straight to the stop you’re looking at, and can lock the guide on a shared computer.')+`<button class="bare" data-do="sources">About this demo</button>`
}
// A drawer gets one history entry. Switching sections replaces it, so a
// single Back always dismisses the drawer without re-rendering the stop.
function closeDrawer(){
 if(!dg.open)return;
 dg.close();
 if(history.state?.tripPeek)history.back();
}
function panel(t,keep=false,restore=false){
 const scroll=inside.scrollTop,local=sections.some(([id])=>id===t);
 const city=t.startsWith('city')?Number(t.slice(4)):-1;
 if(t==='localpack')person=stops[now].crew.includes(prefs.person)?prefs.person:-1;
 if(!keep||sheet!==t)askReset=false;
 const theme=city>=0?stops[city].country:local?stops[now].country:t.startsWith('country')?Number(t.at(-1)):t==='packing'&&scope>=0?stops[scope].country:t==='packing'&&scope<-1?-2-scope:t==='crew'&&countryPage>=0?countryPage:null;
 dg.dataset.theme=theme??'tour';
 sheet=t;$('#slug').textContent=local?`Stop ${pad(now+1)} · ${countries[stops[now].country]}`:'Sabbatical World Tour ’27 · Demo';
 inside.innerHTML=city>=0?cityStays(city):t==='plans'?itinerary():t==='stay'?stay():t==='food'?dining():t==='weather'?wxPane():t==='packing'||t==='localpack'?packPane(t==='localpack'):t==='crew'?team():t==='share'?sharePane():t==='sources'?info():overview(t.startsWith('country')?Number(t.at(-1)):-1);
 const opened=dg.open;
 if(!opened)dg.showModal();
 if(!restore){
  try{
   history[opened||history.state?.tripRoute!=null?'replaceState':'pushState']({tripPeek:t,scope,person},'');
  }catch{} // Native close still works if session history is unavailable.
 }
 inside.scrollTop=keep?scroll:0;tally();
 const target=((t==='localpack'&&keep)||t==='packing')?inside.querySelector('.packs [aria-pressed=true]'):local?inside.querySelector('.subnav [aria-current="true"]'):null;
 if(target)target.focus({preventScroll:true});else if(opened&&!keep)$('#dismiss').focus({preventScroll:true});
}
let mapReturn;
function expand(){let on=document.body.classList.toggle('full'),returning=!on&&travelerRoute>=0;
 if(returning)clearRoute();
 const toggle=$('[data-do="expand"]'),name=on?'Exit expanded globe':'Expand globe';
 toggle.setAttribute('aria-label',name);toggle.title=name;
 toggle.innerHTML=icon(on?'collapse':'expand',18);
 if(on)mapReturn=document.activeElement;
 for(const el of [$('header'),story,$('#journey'),$('#dispatch'),$('#climate'),$('#chapters'),$('#tripLinks')])el.inert=on;
 earthView.resize();
 const back=returning?(landing?mapReturn?.closest('.flightRow')||$('#dispatch h1'):$('.crew')):$('#maptools [data-do=expand]');
 (on?$('#closeMap'):back).focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 let btn=e.target.closest('button[data-do]');if(!btn||btn.disabled)return;
 let {do:action,i,country,unit,person:p}=btn.dataset;
 switch(action){
 case 'go':go(+i);break;
 case 'visitPlans':go(+i);panel('plans');break;
 case 'landing':showBoard();break;
 case 'sample':{
  sample(+i);
  const detail=$('#readout');
  if(detail.getBoundingClientRect().bottom>innerHeight-10){
   detail.scrollIntoView?.({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  break;
 }
 case 'atpack':go(+i);panel('localpack');break;
 case 'prev':now===0?showBoard():go(now-1);break;
 case 'next':now===stops.length-1?showBoard():go(now+1);break;
 case 'country':if(countryPage===+country)panel('country'+country);else showCountry(+country);break;
 case 'countryPack':
  scope=countryScope(countryPage);
  person=partyByCountry[countryPage].includes(prefs.person)?prefs.person:-1;
  panel('packing');break;
 case 'unit':prefs.unit=unit;persist();
 if(landing)$('#climate').innerHTML=climatePanel();
 else if(countryPage>=0){
  $('.legList').innerHTML=countryRows(countryPage);
  $('.legTools .units').outerHTML=units()
 }else $('#story .weather').outerHTML=weather(now);
 if(dg.open)panel(sheet,true);(dg.open?inside:landing?$('#climate'):story).querySelector('[data-unit="'+unit+'"]')?.focus({preventScroll:true});break;
 case 'close':closeDrawer();break;
 case 'zin':earthView.scale(1.24);break;
 case 'zout':earthView.scale(.8);break;
 case 'trace':showRoute(+i,btn.dataset.pair==='true');break;
 case 'waypoint':focusPoint(+i);break;
 case 'roster':expand();panel('crew');break;
 case 'home':earthView.home();break;
 case 'expand':travelerRoute>=0?leaveRoute():expand();break;
 case 'packing':scope=-1;if(!dg.open||sheet!=='localpack')person=prefs.person;panel('packing');break;
 case 'traveler':case 'person':
 person=+p;prefs.person=person;persist();askReset=false;
 if(action==='traveler'){scope=-1;panel('packing')}
 else{if(scope>=0&&person>=0&&!stops[scope].crew.includes(person))scope=-1;panel(sheet,true)}
 break;
 case 'reset':if(askReset){gear.forEach(k=>delete prefs.packed[k]);persist()}askReset=!askReset;panel(sheet,true);$('[data-do=reset]').focus({preventScroll:true});break;
 case 'dining':openMeal(btn);break;
 case 'export':listFile(btn);break;
 case 'pass':savePass(sheet==='share'?-1:person);break;
 default:panel(action)
 }
});
document.addEventListener('change',e=>{
 if(e.target.matches('[data-check]')){prefs.packed[e.target.dataset.check]=e.target.checked;persist();tally();askReset=false;$('[data-do=reset]').textContent='Reset visible items'}
 if(e.target.matches('.sel')){scope=+e.target.value;panel('packing');$('.sel').focus({preventScroll:true})}
});
dg.addEventListener('click',e=>{if(e.target===dg&&e.clientX<dg.getBoundingClientRect().left)closeDrawer()});
dg.addEventListener('cancel',e=>{e.preventDefault();closeDrawer()});
dg.addEventListener('close',()=>{if(dg.open)return;sheet='';person=prefs.person});
document.addEventListener('keydown',e=>{
 if(dg.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(e.key==='Escape'&&document.body.classList.contains('full')){travelerRoute>=0?leaveRoute():expand();return}
 if(travelerRoute>=0){
   if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();focusPoint(routePoint+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1))}
   return;
 }
 if(e.target.closest?.('.units')&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();e.target.closest('.units').querySelector(e.key==='ArrowLeft'?'[data-unit=F]':'[data-unit=C]').click();return;
 }
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();
  if(landing){if(e.key==='ArrowRight'&&!document.body.classList.contains('full'))go(0);return}
  if(countryPage>=0){
   const next=countryPage+(e.key==='ArrowRight'?1:-1);
   if(countries[next])showCountry(next);else showBoard();
   return
  }
  let j=now+(e.key==='ArrowRight'?1:-1);
  if(j<0||j===stops.length){showBoard();return}
  go(j);if(rail.contains(document.activeElement))rail.children[now].focus({preventScroll:true})
 }
});
window.addEventListener('resize',()=>{
 if(travelerRoute>=0)keepRouteInView();
 else focusTicket(false);
});
function hashIndex(){let n=Number(location.hash.match(/^#stop-(\d+)$/)?.[1]);return n>=1&&n<=stops.length?n-1:-1}
function openLocation(first=false){
 const c=countrySlugs.indexOf(location.hash.slice(1));
 if(c>=0){showCountry(c,false);return}
 const i=hashIndex();
 if(i<0){showBoard(first,false);return}
 if(document.body.classList.contains('full'))expand();
 go(i,true);if(!first)window.scrollTo({top:0,behavior:'instant'});
}
function restorePeek(){
 const state=history.state;
 if(state?.tripRoute!=null){showRoute(state.tripRoute,state.pair,state.step,true);return}
 if(!state?.tripPeek)return;
 scope=state.scope;person=state.person;
 panel(state.tripPeek,false,true);
}
function currentPage(){
 return landing?'overview':countryPage>=0?countrySlugs[countryPage]:'stop-'+(now+1);
}
window.addEventListener('popstate',()=>{
 // A different hash is handled by hashchange, once the destination is ready.
 if((location.hash.slice(1)||'overview')!==currentPage())return;
 if(history.state?.tripPeek||history.state?.tripRoute!=null)restorePeek();
 else if(dg.open)dg.close();
 else if(document.body.classList.contains('full'))expand();
});
window.addEventListener('hashchange',()=>{openLocation();restorePeek()});
fillHeader();prepareBoard();openLocation(true);restorePeek();setInterval(()=>{if(!landing&&countryPage<0)updateClock()},30000);
