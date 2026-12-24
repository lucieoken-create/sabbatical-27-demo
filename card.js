
function drawPass(canvas,planet,p=-1){
 const ids=stops.map((v,i)=>p===-1||v.crew.includes(p)?i:-1).filter(i=>i>=0),len=ids.length,W=1080,top=494,step=118,H=top+step*len+178;
 canvas.width=W;canvas.height=H;
 const g=canvas.getContext('2d'),cream='#f3f7ff',soft='#b1c4db',hot=tourColor,sky=weatherColors.low,line='#273446',bg='#08101c';
 const dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill()};
 const txt=(s,x,y,sz,wt=500,c=cream,f='Helvetica Neue, Helvetica, Arial, sans-serif',max=1000,align='left')=>{g.textAlign=align;g.fillStyle=c;g.font=`${wt} ${sz}px ${f}`;g.fillText(s,x,y,max)};
 const mono=(s,x,y,c=soft,sz=27)=>txt(s,x,y,sz,500,c,'Menlo, Consolas, monospace');
 const bar=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 bar(0,0,W,H,bg);
 const wash=g.createLinearGradient(0,0,0,445);wash.addColorStop(0,'#03050d');wash.addColorStop(1,'#0d233b');g.fillStyle=wash;g.fillRect(0,0,W,414);
 for(let n=0;n<353;n++)dot((n*337.1)%1080,(n**2*53.53)%412,.5+(n%7)/7,'#eef6ff95');
 g.save();g.beginPath();g.rect(0,0,W,414);g.clip();g.shadowColor='#2380f6';g.shadowBlur=48;
 if(planet&&planet.width>0)g.drawImage(planet,555,18,610,610);
 g.shadowBlur=0;
 let shade=g.createLinearGradient(440,0,680,0);shade.addColorStop(0,'#07111f');shade.addColorStop(1,'#07111f00');g.fillStyle=shade;g.fillRect(440,0,260,414);g.restore();
 mono('✦  WORLD TOUR  /  DEMO',59,76,hot,28);
 txt('Sabbatical',53,197,102,700,cream,undefined,500);
 txt(p===-1?'The full route':people[p]+'’s route',59,262,45,500);
 const formatDay=n=>n<=31?n+' JAN':(n-31)+' FEB';
 const sub=p===-1?'22 JAN – 20 FEB':formatDay(stops[ids[0]].days[0])+' – '+formatDay(stops[ids.at(-1)].days[1]);
 mono(sub+'   ·   '+len+' STOP'+(len===1?'':'S'),61,346,soft,26);
 bar(0,414,W,80,'#142338');mono('LOCAL DATES',58,464,soft,25);mono('STOP  /  PLAN',299,464,soft,25);mono('LOW   HIGH °'+prefs.unit,827,464,soft,25);
 const tags=['Harbour walk & Bondi','Cricket & dumplings','Clem’s arrival night','Lake walk · meet up','Fly–cruise–fly · check the weather','E-bikes & a long lunch · idea','Three nights on the circuit','Sauna, lake & a free day','Car return','Bookshops, Shibuya & Golden Gai','Guided day & open-air baths','Tsukiji, stationery & departures'];
 const cols=countryColors;
 ids.forEach((i,row)=>{
 let s=stops[i],y=top+step*row,c=cols[s.country];
 bar(59,y+step-1,963,1,line);if(row>0)bar(257,y-58,3,117,'#394d64');
 dot(258,y+59,13,bg);dot(258,y+59,8,c);
 let d=when(i);
 txt(d,58,y+70,30,500,cream,'Helvetica Neue, Helvetica, sans-serif',184);
 txt(i===8?'Queenstown · Airport':stopName(i),298,y+50,37,700,c,undefined,499);
 txt(tags[i],298,y+89,27,400,soft,undefined,505);
 txt(temp(s.wx[1]),895,y+71,34,500,sky,undefined,93,'right');
 txt(temp(s.wx[0]),1018,y+71,34,600,weatherColors.high,undefined,95,'right');
 });
 let y=H-122;
 ['Australia','New Zealand','Japan'].forEach((c,j)=>{let x=[60,272,549][j];dot(x+7,y-10,7,cols[j]);txt(c,x+27,y,28,500,cream)});
 txt('Seasonal averages. Arrowtown and the hike use Queenstown as a guide.',60,H-66,26,400,soft,undefined,963);
 txt('Check mountain conditions separately.     •     Globe imagery by NASA',60,H-27,23,400,soft,undefined,965);
 return canvas
}
// The page can't start a download where this demo is hosted, so show the
// finished card instead. Press and hold, or right-click, to keep it.
function savePass(p=-1){
 const shot=drawPass(document.createElement('canvas'),document.querySelector('#globe'),p);
 let box=document.querySelector('#passView');
 if(!box){box=document.createElement('figure');box.id='passView';document.querySelector('#inside [data-do="pass"]').closest('.packBottom,#inside>*').after(box)}
 const img=new Image();img.alt=(p<0?'Full route':people[p]+'’s route')+' card with dates and typical temperatures for each stop';img.src=shot.toDataURL('image/jpeg',.9);
 const note=document.createElement('figcaption');note.textContent='Press and hold, or right-click, to save this picture.';
 box.replaceChildren(img,note);
 img.decode().catch(()=>{}).then(()=>box.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
}
