
function buildEarth(){
const wrap=document.querySelector('#space'),land=wrap.querySelector('#globe'),track=wrap.querySelector('#track'),sky=wrap.querySelector('#sky'),labels=wrap.querySelector('#markers'),lg=land.getContext('2d'),ctx=track.getContext('2d');
let w,h,cx,cy,R,pixel,raw,w0,h0,active=0,lon=146,lat=-24,zoom=1,a=0,b=1,frame=0,grab,mini=false;
const PI=Math.PI,rad=PI/180,D=2.85,K=Math.sqrt(D*D-1),cap=x=>x>1?1:x<0?0:x,lowMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const randseq=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),rng=randseq(665);
let noiseMap=Float32Array.from({length:65536},rng);
function noise(x,y){let X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y;u*=u*(3-2*u);v*=v*(3-2*v);let x0=X&255,x1=(X+1)&255,y0=(Y&255)<<8,y1=((Y+1)&255)<<8;return ((1-u)*noiseMap[y0+x0]+u*noiseMap[y0+x1])*(1-v)+((1-u)*noiseMap[y1+x0]+u*noiseMap[y1+x1])*v}
function nebula(x,y){let u=x+1.9*noise(x*.76,y*.7)+.4*noise(2*x,2*y),v=y+1.8*noise(y*.58,x*.72)+.62*noise(y*2,x*2);let f=0;for(let i=0,p=.5;i<6;i++,p*=.61){f+=(noise(u,v)-.5)*p;let z=u;u=u*1.54-v*1.28;v=v*1.54+z*1.28}return cap((f-.058)*2.75)}
function precompute(){
const c=document.createElement('canvas');c.width=w0=4096;c.height=h0=2048;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(earth,0,0,w0,h0);raw=g.getImageData(0,0,w0,h0).data;
for(let y=0;y<h0;y+=3)for(let x=0;x<w0;x+=3){
let i=(y*w0+x)*4,water=cap((raw[i+2]-raw[i])/44),v=nebula(x*.018,y*.037)*(.17+.56*water);
let cloud=v*237|0;for(let row=0;row<3&&y+row<h0;row++){let m=i+3+row*w0*4;raw[m]=cloud;if(x+2<w0)raw[m+4]=raw[m+8]=cloud}
}c.width=c.height=1
}
let flight=null,region=-1;
function getSize(){let full=document.body.classList.contains('full');mini=matchMedia("(max-width:789px)").matches;
 w=Math.round(wrap.clientWidth);h=Math.round(wrap.clientHeight);pixel=Math.min(2,devicePixelRatio||1);
 cx=full?w*.5:mini?w*.5:w*(w<1131?.71:.695);cy=full?h*.5:mini?h*.50:h*.49;R=zoom*(full?Math.min(w*.44,h*.44):mini?Math.min(h*.465,w*.43):Math.min(h*.45,w*(w<1131?.236:.264)));
 if(full&&flight){
  const deck=wrap.querySelector('#flightDeck').getBoundingClientRect();
  // On a wide screen the timeline sits beside the globe. On a phone
  // reserve the bottom of the screen for the independently scrolling list.
  const side=deck.left>w*.30,available=side?deck.left:w;
  const top=wrap.querySelector('#closeMap').getBoundingClientRect().bottom+4;
  const bottom=side?h-12:deck.top-6;
  cx=available*.5;cy=(bottom+top)/2;
  R=zoom*Math.max(28,Math.min(available*.44,(bottom-top)*.46));
 }
 if(active<0&&!full&&!mini){
  cx=w*.76;cy=h*.50;R=zoom*Math.min(w*(w<1181?.17:.185),h*.452);
 }
 for(let canvas of [track,sky]){canvas.width=w*pixel;canvas.height=h*pixel;canvas.style.width=w+'px';canvas.style.height=h+'px'}
 measureMap();ctx.setTransform(pixel,0,0,pixel,0,0);let s=sky.getContext('2d');s.setTransform(pixel,0,0,pixel,0,0);let rand=randseq(28);
 for(let i=0;i<w*h/570;i++){let x=w*rand(),y=h*rand(),r=rand()**6*.92+.19;s.fillStyle=`rgba(198,222,255,${.15+rand()*.66})`;s.beginPath();s.arc(x,y,r,0,PI*2);s.fill();if(r>1){s.fillStyle='#94ccff29';s.fillRect(x-3.4,y-.4,7,.8);s.fillRect(x-.4,y-3.4,.8,7)}}
}
function place(){Object.assign(land.style,{width:R*2+'px',height:R*2+'px',left:cx-R+'px',top:cy-R+'px'})}
let buffer;
function render(fast=false){
 if(!R)return;
 a=Math.sin(lat*rad);b=Math.cos(lat*rad);place();if(!raw){overlay();return}
 let dim=2*Math.ceil(Math.min(fast?230:850,R*pixel)),half=dim/2; if(land.width!==dim)land.width=land.height=dim;
 if(!buffer||buffer.width!==dim)buffer=lg.createImageData(dim,dim);
 let im=buffer,out=im.data,cc=w0*(.5+lon/360),mult=h0/PI;
 for(let j=0;j<dim;j++){let sy=(half-j-.5)/half,dx=Math.floor(half*Math.sqrt(1-sy*sy)),end=half+dx;
 for(let x=half-dx,q=(dim*j+x)*4;x<end;x++,q+=4){let sx=(x-half+.5)/half,s=sx*sx+sy*sy,m=Math.sqrt(1-s);
 let z=(s*D+K*K*m)/(s+K*K),f=(D-z)/K,X=sx*f,Y=sy*f,xx=z*b-Y*a,yy=z*a+Y*b;
 let U=cc+mult*Math.atan2(X,xx),V=mult*Math.acos(Math.min(1,Math.max(-1,yy))),k=((Math.min(h0-1,V|0)*w0)+((U+8192|0)&4095))*4;
 let red=raw[k],gr=raw[k+1],bl=raw[k+2],water=cap((bl-red)/49),cloud=raw[k+3]/255;
 let light=cap(.88-.26*sx+.23*sy-.32*s*s),night=cap(.93+.44*sy-.48*sx+.12*m),atten=light*(.35+night*.68),rim=(1-m);rim*=rim;
 let thin=rim*rim,ref=water*(1.0-cloud),t=cloud*218,shine=ref*(.77+.55*light);
 let scatter=(.7+.3*sy-.21*sx);
 out[q]=((red*1.13+8)*(1-cloud)+t)*atten+rim*12+146*thin*scatter;
 out[q+1]=((gr*1.13+7+shine*13)*(1-cloud)+t)*atten+7+rim*95*scatter+147*thin*scatter;
 out[q+2]=((bl*1.22+17+shine*27)*(1-cloud)+t)*atten+13+rim*196*scatter+160*thin*scatter;
 out[q+3]=255;
 }}
 lg.putImageData(im,0,0);overlay()
}
// Interpolate in 3D so the same spherical camera projects both the map and its routes.
const toUnit=([east,north])=>{
  const x=east*rad,y=north*rad,parallel=Math.cos(y);
  return [parallel*Math.sin(x),Math.sin(y),parallel*Math.cos(x)];
};
const sites=stops.map(s=>toUnit(s.loc));
const YVR=toUnit([-123.18,49.19]),IAH=toUnit([-95.34,29.98]);
let sinLon,cosLon;
function project([x,y,z]){
  const east=x*cosLon-z*sinLon,front=z*cosLon+x*sinLon;
  const depth=a*y+b*front,f=K*R/(D-depth);
  return [cx+east*f,cy-(b*y-a*front)*f,depth];
}
function greatCircle(start,end){
  const dot=start.reduce((sum,v,i)=>sum+v*end[i],0);
  const angle=Math.acos(Math.max(-1,Math.min(1,dot))),steps=Math.max(12,Math.ceil(angle/rad*2));
  if(angle<1e-6)return [start,end];
  const denom=Math.sin(angle);
  return Array.from({length:steps+1},(_,i)=>{
    const u=i/steps,l=Math.sin(angle*(1-u))/denom,r=Math.sin(angle*u)/denom;
    return start.map((v,j)=>l*v+r*end[j]);
  });
}
// The two Auckland legs meet in Queenstown. A day trip doesn't move the airport.
const routes=[
  {from:YVR,to:sites[0],legs:[0],arrival:true},
  {from:IAH,to:sites[2],legs:[2],arrival:true},
  {from:sites[0],to:sites[1],legs:[1]},
  {from:sites[1],to:sites[3],legs:[3]},
  {from:sites[2],to:sites[3],legs:[3]},
  {from:sites[8],to:sites[2],legs:[9]},
  {from:sites[2],to:sites[9],legs:[9]},
  {from:sites[9],to:sites[10],legs:[10,11]}
].map(r=>({...r,points:greatCircle(r.from,r.to)}));
const jet=new Path2D('M19 0 Q18 -3 10 -3 L5 -3 -6 -17 -10 -17 -5 -3 -13 -2 -17 -7 -19 -7 -17 0 -19 7 -17 7 -13 2 -5 3 -10 17 -6 17 5 3 10 3 Q18 3 19 0');
const horizon=1/D;
function visibleArc(samples){
  // At the limb the viewing ray is tangent, i.e. depth = 1 / camera distance.
  // These short arcs each intersect the visible spherical cap in at most one piece.
  const points=[];
  for(const unit of samples){
    const p=project(unit);
    if(p[2]<horizon){if(points.length)break;continue}
    points.push(p);
  }
  return points;
}
const intersects=(r,s,gap=4)=>r[0]<s[2]+gap&&r[2]>s[0]-gap&&r[1]<s[3]+gap&&r[3]>s[1]-gap;
const box=(x,y,size)=>[x-size,y-size,x+size,y+size];
function drawRoute(points,current,accent){
  ctx.save();ctx.beginPath();ctx.moveTo(...points[0].slice(0,2));
  for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);
  const color=current?accent:'#f0f9ffd4';
  const [x0,y0,z0]=points[0],[x1,y1,z1]=points.at(-1);
  if(z0<horizon+.016||z1<horizon+.016){
    const fade=ctx.createLinearGradient(x0,y0,x1,y1);
    fade.addColorStop(0,z0<horizon+.016?'transparent':color);
    fade.addColorStop(.06,color);fade.addColorStop(.94,color);
    fade.addColorStop(1,z1<horizon+.016?'transparent':color);
    ctx.strokeStyle=fade;
  }else ctx.strokeStyle=color;
  ctx.lineWidth=current?(mini?2:2.55):1.4;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.shadowColor=current?accent+'8c':'#05203e';ctx.shadowBlur=current?5:3;
  if(!current)ctx.setLineDash([3,5]);
  ctx.stroke();ctx.restore();
}
function drawPlane(points,occupied){
  // Use projected distance, not spherical time. The plane never sits on the limb,
  // a label, or inside a stop marker when the route is foreshortened.
  const d=[0];
  for(let k=1;k<points.length;k++){
    d.push(d[k-1]+Math.hypot(points[k][0]-points[k-1][0],points[k][1]-points[k-1][1]));
  }
  const length=d.at(-1),sz=Math.min(mini?13:17,length*.155);
  if(sz<8)return;
  for(const fraction of [.56,.47,.65,.38,.73,.3,.8]){
    const s=fraction*length,j=d.findIndex(v=>v>=s);
    if(j<1||d[j]===d[j-1])continue;
    const p=points[j-1],q=points[j],u=(s-d[j-1])/(d[j]-d[j-1]);
    const x=p[0]+u*(q[0]-p[0]),y=p[1]+u*(q[1]-p[1]),rect=box(x,y,sz+2);
    if(Math.hypot(x-cx,y-cy)+sz+3>R||x<mapLeft+sz||x>w-sz||y<sz||y>h-sz||occupied.some(r=>intersects(r,rect)))continue;
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(q[1]-p[1],q[0]-p[0]));
    ctx.shadowColor='#09142e';ctx.shadowBlur=5;ctx.shadowOffsetY=1;
    ctx.scale(sz/20,sz/20);ctx.fillStyle='white';ctx.fill(jet);ctx.restore();
    return;
  }
}
function makeMarker(i){
  const v=stops[i];
  const el=document.createElement('button');
  el.className='geo';
  el.innerHTML='<span></span><b></b>';
  el.onclick=()=>{
    if(flight)focusPoint(i);
    else if(visitsByCity.get(v.city).length>1)panel('city'+i);
    else go(i);
  };
  labels.appendChild(el);
  return el;
}
const markers=stops.map((_,i)=>makeMarker(i));
let mapLeft=0,blocked=[],sizes=[];
function measureMap(){
  const full=document.body.classList.contains('full'),base=wrap.getBoundingClientRect();
  const bounds=el=>{
    const r=el.getBoundingClientRect();
    return [r.left-base.left,r.top-base.top,r.right-base.left,r.bottom-base.top];
  };
  mapLeft=mini||full?0:bounds(document.querySelector(active<0&&region<0?'#dispatch':'#story'))[2]+16;
  blocked=['#maptools','#coords','#closeMap','#flightDeck'].map(id=>bounds(wrap.querySelector(id))).filter(r=>r[2]>r[0]);
  // Measure at layout changes only. No style reads in the rotation loop.
  sizes=markers.map((el,i)=>{
    const on=i===(flight?flight.index:active),place=flight?.points[i];
    el.hidden=flight?!place:!stops[i];
    if(el.hidden)return el.lastElementChild;
    el.dataset.theme=place?place.country:stops[i].country;
    el.className=on?'geo selected':'geo';
    el.setAttribute('aria-current',on?'location':'false');
    const {city,label}=stops[i]||{},visits=visitsByCity.get(city);
    const choose=!flight&&visits.length>1;
    if(choose)el.setAttribute('aria-haspopup','dialog');else el.removeAttribute('aria-haspopup');
    el.setAttribute('aria-label',place?'Show '+place.name:choose?'Choose a stay in '+city:'Go to '+label);
    el.lastElementChild.textContent=place?place.name:on?stopName(i):choose?city+' · '+visits.length+' stays':i===6?'Greenstone–Caples':city;
    return el.lastElementChild;
  }).map(el=>[el.offsetWidth,el.offsetHeight]);
}
function overlay(){
  if(!w||!h||!sizes.length)return;
  sinLon=Math.sin(lon*rad);cosLon=Math.cos(lon*rad);
  const chosen=flight?flight.index:active,all=chosen<0;
  const pos=(flight?flight.sites:sites).map(project),local=active>=3&&active<=8?active:3,tok=active===11?11:9;
  const pins=[],occupied=blocked.slice(),displayed=new Set();
  for(const i of new Set(flight?[chosen,...pos.keys()]:all?(region<0?[0,1,3,2,9,10]:[[0,1],[2,3],[9,10]][region]):[chosen,0,1,local,2,tok,10])){
    const [x,y,z]=pos[i],pin=box(x,y,all?(mini&&region>=0?3.5:4.5):i===chosen?13:8);
    if(z<horizon||(i!==chosen&&Math.hypot(x-cx,y-cy)>R-3)||x<mapLeft+9||x>w-9||y<10||y>h-10||occupied.some(r=>intersects(r,pin,all?1:2)))continue;
    pins.push(i);occupied.push(pin);displayed.add(i);
  }
  for(let i=0;i<markers.length;i++)markers[i].hidden=!displayed.has(i);
  ctx.clearRect(0,0,w,h);ctx.save();
  // This also contains antialiasing, round stroke caps and glow on high-DPI displays.
  ctx.beginPath();ctx.arc(cx,cy,Math.max(0,R-1.5),0,2*PI);ctx.clip();
  const arcs=[],colors=[];
  function addLeg(line,country){arcs.push(line);colors.push(countryColors[country])}
  if(flight){
    for(const {at,air,samples} of flight.lines){
      const points=visibleArc(samples);
      if(points.length<2)continue;
      if(air&&at===Math.max(1,chosen))addLeg(points,flight.points[at].country);
      else drawRoute(points,false);
    }
  }else for(const route of routes){
    // Auckland–Queenstown is flown both ways. Draw it once in the overview.
    if(all&&region<0&&route.from===sites[2]&&route.to===sites[3])continue;
    const destination=sites.indexOf(route.to);
    if(region>=0&&(stops[destination].country!==region||route.from===IAH||route.from===sites[8]))continue;
    const current=all?region>=0||!route.arrival:route.legs.includes(active);
    if((route.arrival||route.from===sites[8])&&!current)continue;
    if(route.from===sites[2]&&route.to===sites[3]&&active===9)continue;
    const points=visibleArc(route.points);
    if(points.length<2)continue;
    if(active===11&&current)points.reverse();
    if(current)addLeg(points,stops[all?destination:active].country);else drawRoute(points,false);
  }
  const left=mapLeft+4;
  const crossesRoute=([l,t,r,b])=>arcs.some(line=>line.some(([x,y])=>x>=l-2&&x<=r+2&&y>=t-2&&y<=b+2));
  for(const i of pins){
    const el=markers[i],[x,y]=pos[i],is=i===chosen,[width,height]=sizes[i];
    el.style.left=x+'px';el.style.top=y+'px';
    const gap=is?18:all?9:10;
    const positions={r:[x+gap,y-height/2],l:[x-gap-width,y-height/2],b:[x-width/2,y+gap],t:[x-width/2,y-gap-height]};
    const order=i===0?['r','l','b','t']:is&&i===tok?['l','r','t','b']:is?['t','b','l','r']:i===1||i===tok?['l','b','t','r']:i===2?['r','t','b','l']:['b','r','l','t'];
    // At country scale a flight line can pass directly through a label on either axis.
    if(region>=0&&all){
      positions.br=[x+gap,y+2]; positions.tl=[x-width-gap,y-height-2];
      positions.tr=[x+gap,y-height-2]; positions.bl=[x-width-gap,y+2];
      order.push('br','tl','tr','bl');
    }
    let best;
    for(const side of order){
      let [L,T]=positions[side];
      if(side==='b'||side==='t') L=Math.max(left,Math.min(w-width-5,L));
      const rect=[L,T,L+width,T+height];
      if(L<left||T<4||rect[2]>w-4||rect[3]>h-5||occupied.some(r=>intersects(r,rect,1)))continue;
      if(!crossesRoute(rect)){best=rect;break}
      if(is&&!best)best=rect;
    }
    if(best){
      const tag=el.lastElementChild;
      tag.style.left=best[0]-x+16+'px';tag.style.top=best[1]-y+16+'px';
      occupied.push(best);
    }
    el.classList.toggle('dotOnly',!best);
  }
  arcs.forEach((line,i)=>drawRoute(line,true,colors[i]));
  if(arcs.length)drawPlane(arcs.reduce((a,b)=>a.length>b.length?a:b),occupied);
  ctx.restore();
}
function target(i){if(region>=0)return [[144,-27],[169,-37],[139,33]][region];if(i<0)return [154,-2];let p=stops[i].loc;return i===0?[146,-24]:i===1?[143,-31]:i===2?[169,-28]:i>=9?[i===10?143:141,i===10?35:26]:[p[0]-5,p[1]+6]}
function fly(x,y,size,duration){cancelAnimationFrame(frame);
 let dl=((x-lon)%360+540)%360-180,dy=y-lat,l=lon,t=lat,z=zoom,start=performance.now();
 duration??=Math.min(880,380+Math.hypot(dl,dy)*9);
 if(Math.abs(dl)+Math.abs(dy)+Math.abs(z-size)<.0001){render();return}
 function tick(now){let f=lowMotion?1:cap((now-start)/duration),e=1-(1-f)**3;lon=l+dl*e;lat=t+dy*e;let nz=z+(size-z)*e-.08*Math.sin(e*PI)*Math.min(1,(Math.abs(dl)+Math.abs(dy))/25);R*=nz/zoom;zoom=nz;render(f<1);if(f<1)frame=requestAnimationFrame(tick);else lon=((lon%360)+540)%360-180}
 frame=requestAnimationFrame(tick)
}
function follow(route,index){
 if(!route){flight=null;resize();home(false);return}
 if(flight?.route!==route){
  const points=route.points,units=points.map(p=>toUnit(p.loc)),lines=[];
  // The day trips both leave from Queenstown. A connection may have
  // several flights, but is still one item in the traveler's timeline.
  let base=units[0];
  points.forEach((p,i)=>{
   if(!i)return;
   const path=[base,...(p.via||[]).map(code=>toUnit(places[code].slice(1))),units[i]];
   for(let j=1;j<path.length;j++){
    const ground=[5,6,7,8].includes(p.stop)||(p.stop===10&&j===2)||(p.stop===11&&j===1);
    lines.push({at:i,air:!ground&&!p.uncertain,samples:greatCircle(path[j-1],path[j])});
   }
   if(!p.dayTrip)base=units[i];
  });
  while(markers.length<points.length)markers.push(makeMarker(markers.length));
  flight={route,points,sites:units,lines,index};
 }else flight.index=index;
 resize();home(false);
}
function home(first){
 if(flight){
  const {points,index}=flight,p=points[index];
  fly(...p.loc,p.stop>=3&&p.stop<=8?1.55:1);
  return
 }
 let [x,y]=target(active);let z=[4,5,6,7,8].includes(active)?1.07:1;if(first){lon=x;lat=y;zoom=z;getSize();render()}else fly(x,y,z)}
function select(i,first=false,country=-1){cancelAnimationFrame(frame);region=country;active=i;if(!first)measureMap();home(first)}
function scale(f){fly(lon,lat,Math.min(2.6,Math.max(.68,zoom*f)),320)}
land.onpointerdown=e=>{if(e.button!==0||grab)return;cancelAnimationFrame(frame);grab=[e.clientX,e.clientY,lon,lat,R];land.setPointerCapture(e.pointerId);land.classList.add('dragging')};
land.onpointermove=e=>{if(!grab||!land.hasPointerCapture(e.pointerId))return;lon=grab[2]-(e.clientX-grab[0])*57/grab[4];lat=Math.min(85,Math.max(-85,grab[3]+(e.clientY-grab[1])*53/grab[4]));cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>render(true))};
land.onlostpointercapture=()=>{if(!grab)return;grab=null;lon=((lon%360)+540)%360-180;land.classList.remove('dragging');cancelAnimationFrame(frame);render()};
let earth=new Image();earth.onerror=()=>{wrap.classList.add("map-unavailable");overlay()};earth.onload=()=>{precompute();render()};earth.src='img/earth.jpg';
function resize(){getSize();render()}
new ResizeObserver(resize).observe(wrap);
document.fonts?.ready.then(()=>{measureMap();overlay()});
return {select,scale,resize,follow,home:()=>home(false)}
}
