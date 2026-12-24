'use strict';
// Airport codes are only used for documented flights. City pairs show where
// people start and where they join without suggesting a nonstop connection.
const places={
 ORD:['Chicago',-87.905,41.98],YVR:['Vancouver',-123.18,49.19],SYD:['Sydney',151.18,-33.94],
 SEA:['Seattle',-122.31,47.45],HNL:['Honolulu',-157.92,21.32],
 DEN:['Denver',-104.99,39.74],Melbourne:['Melbourne',144.96,-37.81],
 YYZ:['Toronto',-79.63,43.68],IAH:['Houston',-95.34,29.98],AKL:['Auckland',174.78,-37.01],ZQN:['Queenstown',168.74,-45.02],
 CTS:['New Chitose',141.69,42.775],
 AUS:['Austin',-97.67,30.19],Niseko:['Niseko',140.697,42.86]
};
const inbound=[
 ['Jan 22–24','ORD','YVR','SYD'],
 ['Jan 22–24','ORD','YVR','SYD'],
 ['Jan 22–24','SEA','HNL','SYD'],
 ['Joins Jan 28','DEN','Melbourne'],
 ['Jan 27–30','YYZ','IAH','AKL','ZQN'],
 ['Joins Feb 13','AUS','Niseko']
].map(([dates,...codes],id)=>({
 dates,citiesOnly:codes.length===2,
 origin:places[codes[0]][0],
 country:stops.find(s=>s.crew.includes(id)).country,
 points:codes.map(code=>({code,name:places[code][0],loc:places[code].slice(1)}))}));
// A stop belongs to a route only when that person is in its crew. Airport
// connections are separate from stays (e.g. Auckland on the way to Tokyo).
const departures=[
 {dates:'Feb 20',name:'Chicago',loc:places.ORD.slice(1),note:'Tokyo → Chicago'},
 {dates:'Feb 20',name:'Portland',loc:[-122.6,45.59],via:['YVR'],note:'Tokyo → Vancouver → Portland'},
 {dates:'Feb 10',name:'Seattle',loc:places.SEA.slice(1),via:['IAH'],note:'Auckland → Houston → Seattle'},
 null,
 {dates:'Feb 10',name:'Toronto',loc:places.YYZ.slice(1),via:['IAH'],note:'Auckland → Houston → Toronto'},
 null
];
function personRoute(id){
 const {points:entry,origin,citiesOnly,country,dates}=inbound[id];
 const stopsOnTrip=stops.map((_,i)=>i).filter(i=>stops[i].crew.includes(id));
 const first=stopsOnTrip[0],last=stopsOnTrip.at(-1);
 const join=entry.findIndex(p=>p.name===stops[first].city);
 const via=entry.slice(1,join).map(p=>p.code);
 const points=[{name:origin,loc:entry[0].loc,country,dates:citiesOnly?'TBD':dates.split('–')[0],
  note:citiesOnly?'Flights to confirm':[entry[0].code,...entry.slice(1,join).map(p=>p.name),entry[join].code].join(' → ')}];
 for(const i of stopsOnTrip){
  const {country,loc,crew}=stops[i];
  const others=crew.filter(n=>n!==id).map(n=>people[n]);
  const p={stop:i,name:stopName(i),loc,country,dates:when(i),note:others.length?'With '+others.join(', '):'Solo overnight'};
  if(i===first){p.via=via;p.uncertain=citiesOnly}
  if(i===3&&id===4)p.note='Meets Hazel, Otis & Mabel';
  if(i===4||i===5){p.dayTrip=true;p.note=(i===5?'Planned day trip':'Day trip')+' · '+p.note}
  if(i===8&&(id===2||id===4)){p.dates='Feb 8';p.note='Car return · Overnight to confirm'}
  if(i===9){p.via=['AKL'];p.note='Via Auckland · '+p.note}
  if(i===10&&!citiesOnly){p.via=['CTS'];p.note='Via New Chitose · '+p.note}
  if(i===11){p.via=['CTS'];p.note='Via New Chitose · '+p.note+' · Verify bus'}
  if(i===last&&citiesOnly)p.note+=' · Return to confirm';
  points.push(p);
 }
 const endCountry=stops[last].country;
 if(id===2||id===4)points.push({name:'Auckland',loc:places.AKL.slice(1),country:endCountry,
  dates:'By Feb 10',note:'From Queenstown · Flight to confirm',uncertain:true});
 if(departures[id])points.push({...departures[id],country:endCountry});
 const range=citiesOnly?when(first):points[0].dates+' – '+departures[id].dates;
 const regions=[...new Set(stopsOnTrip.map(i=>countries[stops[i].country]))];
 const summary=stopsOnTrip.length===1?stops[first].city:regions.join(' → ');
 return {points,dates:range,summary,count:stopsOnTrip.length};
}
let travelerRoute=-1,routePoint=0,currentRoute;
function team(){
 return heads(countryPage>=0?countries[countryPage]+' crew':'The crew','Choose a name to see the full route. The bag opens that traveler’s packing list.')+
 people.map((name,i)=>{
  if(countryPage>=0&&!partyByCountry[countryPage].includes(i))return '';
  const {dates,summary}=personRoute(i);
  return `<div class="arrival" data-theme="${inbound[i].country}"><button class="crewRow" data-do="trace" data-i="${i}" aria-label="Follow ${name}’s full route, ${summary}, ${dates}">
   ${portrait(i)}<span><strong>${name}</strong> <small>${dates}</small>
   <span class="fromTo">${summary}</span></span>${icon('next',17)}</button>
   <button class="round" data-do="traveler" data-person="${i}" aria-label="${name}’s packing list" title="${name}’s packing list">${icon('bag',18)}</button></div>`
 }).join('')+(landing||countryPage>=0?'':notice('Together in '+stopName(now),who(now)+'. Check the itinerary for individual tickets and room assignments.'))
}
function routeStep(p,k){
 return `<li data-theme="${p.country}">
  <button class="waypoint" data-do="waypoint" data-i="${k}" aria-label="Show ${p.name} on globe, ${p.dates}. ${p.note}">
   <span class="routeDot"></span><span class="stepCopy"><strong>${p.name}</strong><small>${p.note}</small></span><span class="stepDates">${p.dates}</span>
  </button>
  ${p.stop!=null?`<button class="openStop" data-do="go" data-i="${p.stop}" title="Open ${p.name}" aria-label="Open ${p.name} stop">${icon('next',17)}</button>`:''}
 </li>`;
}
function showRoute(i,pair=false,k,restore=false){
 if(dg.open)dg.close();
 const change=travelerRoute>=0;
 travelerRoute=i;
 currentRoute=personRoute(i);
 const {points,dates,count}=currentRoute,deck=$('#flightDeck');
 const name=pair?duo.map(n=>`<button data-do="trace" data-i="${n}" data-pair="true" aria-pressed="${n===i}">${people[n]}</button>`).join(''):`<strong>${people[i]}</strong>`;
 deck.innerHTML=`<div class="flightName">${portrait(i)}<div><div class="routeName">${name}</div><small>${dates} · ${count} ${count===1?'stop':'stops'}</small></div><button data-do="roster" class="bare">Crew ${icon('next',14)}</button></div>
  <ol class="flightPath" aria-label="${people[i]}’s full route">${points.map(routeStep).join('')}</ol>`;
 deck.hidden=false;
 document.body.classList.add('following');
 if(!document.body.classList.contains('full'))expand();
 if(!restore){
  try{history[change||history.state?.tripPeek?'replaceState':'pushState']({tripRoute:i,pair},'')}catch{}
 }
 // The departure board starts at the origin. A stop or country opens at
 // that part of the same complete trip, with earlier stops still available.
 const here=points.findIndex(p=>p.stop!=null&&(countryPage>=0?p.country===countryPage:p.stop===now));
 const initial=change&&pair?routePoint:landing?0:Math.max(0,here);
 focusPoint(k??initial);
}
function keepRouteInView(){
 const row=$('.waypoint[aria-current=step]');
 if(!row||travelerRoute<0)return;
 const list=row.closest('.flightPath'),r=row.getBoundingClientRect(),box=list.getBoundingClientRect();
 if(r.top<box.top||r.bottom>box.bottom)list.scrollTop+=r.top-box.top-(box.height-r.height)/2;
}
function focusPoint(k){
 const route=currentRoute,p=route?.points[k];if(!p)return;
 routePoint=k;
 const items=$$('.flightPath .waypoint'),item=items[k];
 items.forEach((b,i)=>b.setAttribute('aria-current',i===k?'step':'false'));
 $('#space').dataset.theme=p.country;
 earthView.follow(route,k);
 item.focus({preventScroll:true});
 keepRouteInView();
 rememberStep(k);
 $('#status').textContent=people[travelerRoute]+' · '+p.name+' · '+p.dates;
}
function rememberStep(k){
 if(k>=0&&history.state?.tripRoute!=null&&history.state.step!==k){
  try{history.replaceState({...history.state,step:k},'')}catch{}
 }
}
function leaveRoute(){
 if(history.state?.tripRoute!=null)history.back();
 else expand();
}
function clearRoute(){
 travelerRoute=-1;currentRoute=null;
 document.body.classList.remove('following');
 delete $('#space').dataset.theme;
 $('#flightDeck').hidden=true;
 earthView.follow(null);
 $('#status').textContent=landing?'Trip overview':countryPage>=0?countries[countryPage]+' overview':stopName(now)+', '+when(now)+'. '+who(now);
}

// A pair of looks at each stop. Advice is kept separate from venue policies.
const looks=[
 [['Ferry & Bondi','Take a swimsuit, linen shorts and an oversized cotton shirt. Wear sneakers for the coastal walk and put flat sandals in the beach bag.'],['The Soggy Chip at 6:30','Swap the swimmers for a dry slip dress or linen trousers and a tank. Reuse the shirt as a light layer on the way home. Flat sandals are plenty.']],
 [['A day at the cricket','A cotton poplin dress with bike shorts underneath, a cap and broken-in sneakers will get you through a long afternoon in the stands. Take a light knit for the walk back.'],['Dumplings at 8','Keep the dress and sneakers. Lose the cap, add earrings and tie the knit over your shoulders. If you change, try relaxed black trousers and a silky top.']],
 [['Long-haul arrival','Wear soft pants and a tee on the plane. Keep a fresh tank, underwear and light layer in your carry-on so you can change before check-in.'],['Waterfront dinner','A casual first night. A clean tee, wide-leg pants and sneakers work for a walk and a bite. Take the plane sweater for the breeze.']],
 [['Lakefront','Start with a fitted tee, easy shorts and walking shoes. Add a fleece when the sun goes down by Lake Wakatipu.'],['Dinner in town','For burgers, wear whatever you walked in. For a sit-down dinner, dark jeans, a fine knit and clean sneakers are a good smart-casual fallback.']],
 [['In the plane','Start with a light merino tee, stretch pants and closed shoes. Keep the fleece and shell within reach for the boat.'],['On the deck','Zip a hooded waterproof shell over the fleece. Wear grippy soles for spray on the deck and bring dry socks for the flight back.']],
 [['On the bikes','Choose bike shorts or tapered pants that clear the chain, a light top and flat-soled sneakers. Tuck a fresh shirt into the daypack.'],['The long lunch','For that long-lunch feel, change into the clean shirt and relaxed trousers. Keep the sneakers for wandering home.']],
 [['On the track','Rotate two quick-dry tops and two pairs of hiking socks. Wear boots you already trust. Keep the waterproof shell, rain pants and fleece reachable on the saddle.'],['Huts & camp','Seal a dry thermal set, sleeping socks and warm hat together. Keep them for nights only. Lightweight camp sandals give tired feet a break.']],
 [['Lake & sauna','Pack a suit, towel, shorts and a loose shirt in one bag. For a jet boat or hike, swap in quick-dry pants, sneakers and the rain shell.'],['Dinner after the trail','Fresh jeans, a soft tee and a warm knit feel especially good after three nights on the track. Save one dry set while the first load of laundry runs.']],
 [['The drive back','Soft trousers, a tee and slip-on shoes make the car return and bag reshuffle easy. Keep yesterday’s damp swimsuit separate.'],['Flying on to Tokyo','Hazel and Otis can wear those trousers with a merino top on the morning flight. Put a coat and scarf on top of the cabin bag for arrival.']],
 [['Ebisu to Shibuya','Try straight-leg jeans or tailored pants, a fine sweater and a long coat. Pick shoes cushioned enough for standing sushi and a long shopping day.'],['Golden Gai','A neat knit and dark trousers work for gyoza and a tiny bar. Take a small crossbody and wear clean socks in case shoes come off indoors.']],
 [['Lifts & touring','Bring two sets of base layers, two pairs of ski socks and spare glove liners. Choose a breathable layer for the climb and stash dry insulation for stops.'],['The Squid Lantern at 7','Change out of ski gear into a dry sweater, straight jeans and warm socks. Pull grippy waterproof boots back on for the snowy walk. Leave heels at home.']],
 [['Tsukiji at breakfast','Wear thin thermals, dark trousers, a warm coat and gloves. Choose flat boots or sneakers you can stand in and layers that come off in heated shops.'],['Ginza after dark','Rewear the trousers with a fine knit, earrings and polished ankle boots. A midi skirt with warm tights is another option. Keep the coat for the walk home.']]
];
function outfitStops(n){
 return stops.map((_,i)=>i).filter(i=>inScope(n,i)&&(person<0||stops[i].crew.includes(person)));
}
function whatToWear(n){
 const ids=outfitStops(n);
 return `<details class="looks" ${n>=0?'open':''}><summary>What to wear <small>${n>=0?'Two looks':ids.length+(ids.length===1?' stop':' stops')}</small>${icon('next',16)}</summary>
 <div>${ids.map(i=>`<section>${n<0?`<h3>${stopName(i)} <small>${when(i)}</small></h3>`:''}
 ${looks[i].map(([title,body])=>`<p><b>${title}</b> ${body}</p>`).join('')}</section>`).join('')}
 ${n>=0&&tables.some(t=>t.stop===n)?`<button class="miniLink" data-do="dining" data-i="${n}">Restaurant details ${icon('next',14)}</button>`:''}</div></details>`;
}
function outfitText(n){
 return ['','WHAT TO WEAR',...outfitStops(n).flatMap(i=>['',stopName(i)+' · '+when(i),...looks[i].map(([title,body])=>title+' — '+body),'Bag tip — '+stops[i].tip])];
}

// Every restaurant here is invented for the demo.
const tables=[
 {stop:0,name:'The Soggy Chip',area:'By the beach, Sydney',match:'The Soggy Chip',time:'Jan 26 · 6:30 pm · 3 people',map:'Bondi Beach Sydney',
  wear:'A linen set or a loose summer dress and flat sandals. Change out of the wet swimsuit and keep a light shirt for the sea breeze.',
  order:'Ask what fish came in that morning. Get the chips on purpose.'},
 {stop:0,name:'Gull & Daughters',area:'Near the ferry, Sydney',match:'First look at the harbour',time:'Ferry day',map:'Circular Quay Sydney',
  wear:'Beach-day casual. Throw the oversized shirt and shorts over your suit and keep the walking shoes on.',
  order:'Get there early for the sandwich counter and take lunch down to the water. Guard it.'},
 {stop:1,name:'Dumpling Department',area:'Melbourne CBD',match:'Dumpling Department',time:'Jan 29 · 8 pm · 4 people',map:'Melbourne CBD laneways',
  wear:'Go straight from the cricket in a cotton dress and neat sneakers. A fresh tank under a linen shirt works with black trousers too.',
  order:'Start with the prawn dumplings, then keep pointing at things until the table is full.'},
 {stop:3,name:'Two Hands Burger',area:'Queenstown',match:'Lakefront & burgers',time:'Jan 30 · After check-in',map:'Queenstown lakefront',
  wear:'Lakefront casual. Jeans, sneakers and a fleece for eating outside once the sun dips.',
  order:'Start with the original. Add cheddar if you like. Bring napkins.'},
 {stop:5,name:'The Gilded Crumb',area:'Arrowtown',match:'A long lunch',time:'Feb 1 · Possible lunch',map:'Arrowtown New Zealand',
  wear:'A fresh button-down, easy pants and clean sneakers after the ride.',
  order:'One option if the group wants a long lunch. Split a wood-fired pizza and argue about dessert.'},
 {stop:9,name:'Gyoza Moon',area:'Daikanyama area, Tokyo',match:'Ebisu to Nakameguro',time:'Feb 10–12 · No booking',map:'Daikanyama Tokyo',
  wear:'Relaxed izakaya. Dark jeans and a lightweight sweater are easy to sit in. Leave the big shopping bags at the hotel.',
  order:'Start with a round of pan-fried gyoza, then decide if you want a second. You will.'},
 {stop:9,name:'Standing Room Sushi',area:'Shibuya, Tokyo',match:'Meiji Jingu to Shibuya',time:'Feb 10–12 · Standing sushi',map:'Shibuya Tokyo',
  wear:'Wear the cushioned shoes you picked for walking Shibuya. You’ll be standing for the meal too.',
  order:'Try a few pieces at a time. Ask for a seasonal white fish, then compare it with tuna.'},
 {stop:10,name:'The Squid Lantern',area:'In the village, Niseko',match:'The Squid Lantern',time:'Feb 14 · 7 pm · 3 people',map:'Niseko Hirafu village',
  wear:'A dry knit, jeans and waterproof boots with traction. Wear warm, clean socks in case shoes come off. Allow extra time for the snowy walk.',
  order:'Share the grilled squid, naturally, and a round of yakitori. Ask which skewers the kitchen likes with salt or sauce.'},
 {stop:11,name:'Bar Paper Umbrella',area:'Ginza, Tokyo',match:'One last drink',time:'Feb 17–19 · Final cocktail',map:'Ginza Tokyo',
  wear:'A small Ginza bar is a good excuse for a sharp coat, a fine sweater and boots. Carry a bag that fits on your lap.',
  order:'Tell the bartender your favorite base spirit and whether you like drinks bright, dry or bitter.'}
];
function mealLink(title){
 const id=tables.findIndex(t=>t.stop===now&&t.match===title);
 return id<0?'':`<button data-do="dining" data-place="${id}" class="miniLink mealJump">What to wear &amp; order ${icon('next',14)}</button>`;
}
function restaurant(t){
 const booked=stops[t.stop].plan.some(row=>row[2]===t.match&&row[1]==='Booked');
 return `<article class="tableNote" id="meal${tables.indexOf(t)}">
 <div class="mealMeta"><span class="${booked?'reserved':''}">${booked?'Booked':'Idea'}</span>${t.time}</div>
 <h3>${t.name}</h3><small>${t.area}${t.policy?' · '+links('Casual dress',t.policy):''}</small>
 <p><b>Wear</b> ${t.wear}</p><p><b>Try</b> ${t.order}</p>
 <div class="foodLinks">
 ${mapLink('View on map',t.map||t.name+' '+t.area)}${t.url?links(t.site||'Website',t.url):''}</div></article>`;
}
const mealNotes={
 2:'Clem’s Auckland night is open. Choose something near the water and go to bed at a heroic 8 pm.',
 4:'Pack lunch, a snack and water before the flight. Mabel shares, but only the crusts.',
 6:'Carry four days of meals plus spare food. Divide dinners, stove and fuel among the group before leaving Queenstown.',
 7:'No table booked here. Plan an easy first dinner at the house while the trail clothes wash.',
 8:'Keep dinner close to the hotel and get breakfast for the early departure the night before.'
};
function dining(){
 const here=tables.filter(t=>t.stop===now);
 return localnav('food')+(here.length?here.map(restaurant).join(''):notice('Food plan',mealNotes[now]))+
 `<p><small>These restaurants are made up for the demo. In the real guide, each one links to its menu and booking page.</small></p>
 <details class="otherFood"><summary>Elsewhere on the trip ${icon('next',16)}</summary>${tables.filter(t=>t.stop!==now).map(t=>`<button data-do="dining" data-place="${tables.indexOf(t)}"><span>${t.name}<small>${stopName(t.stop)}</small></span>${icon('next',16)}</button>`).join('')}</details>`;
}
function openMeal(btn){
 const {place,i}=btn.dataset,stop=place!==undefined?tables[place].stop:Number(i);
 if(landing||countryPage>=0||stop!==now)go(stop);
 panel('food');
 if(place!==undefined&&tables.filter(t=>t.stop===now)[0]!==tables[place]){
  const target=$('#meal'+place);
  inside.scrollTop=Math.max(0,target.offsetTop-$('.subnav').offsetHeight-10);
 }
}
