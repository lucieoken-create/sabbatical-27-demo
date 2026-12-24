
const paths={
 cutlery:'M3 3v6a4 4 0 0 0 8 0V3M7 3v18m13 0V3c-3 1-5 5-5 11h5',
 jet:'M21 12c0-1-1-1.5-2-1.5h-4L9 3H7l3 7.5H5L3 8H2l1 4-1 4h1l2-2.5h5L7 21h2l6-7.5h4c1 0 2-.5 2-1.5Z',
 bag:'M8 6V3h8v3M6 6h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM8 21v1m8-1v1M9 10v7m6-7v7',
 share:'M12 15V2m-4 4 4-4 4 4M7 10H4a1 1 0 0 0-1 1v9c0 1 .5 1 1 1h16c.5 0 1 0 1-1v-9a1 1 0 0 0-1-1h-3',
 bed:'M3 5v15m0-4h18v4M3 14V8h5a3 3 0 0 1 3 3v3m0-5h7a3 3 0 0 1 3 3v4M3 14h18',
 pin:'M19.5 10c0 5.1-7.5 12-7.5 12S4.5 15.1 4.5 10a7.5 7.5 0 1 1 15 0ZM14.8 10a2.8 2.8 0 1 1-5.6 0 2.8 2.8 0 0 1 5.6 0',
 cal:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18',
 moon:'M20.6 14A9 9 0 0 1 10 3a9 9 0 1 0 10.6 11Z',
 prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',x:'m6 6 12 12M18 6 6 18',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 collapse:'M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3',
 expand:'M9 3H3v6M15 3h6v6M3 15v6h6m6 0h6v-6',target:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 2v4m0 12v4M2 12h4m12 0h4m-6 0h.01',
 route:'M7 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm15 11a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM7 7h11a2.8 2.8 0 0 1 0 5.6H6a2.7 2.7 0 1 0 0 5.4h11',
 grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 list:'M9 5h12M9 12h12M9 19h12M3 5h.6M3 12h.6M3 19h.6',
 check:'M4 12l5 5L20 6',info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 16v-5m0-3v.1',down:'M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5',
 cloud:'M7 18a4 4 0 1 1 .5-8 6 6 0 0 1 11.6 1 3.6 3.6 0 0 1-.4 7Z', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
 compass:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM16.5 7.5l-3 6-6 3 3-6Z',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16',
};
function icon(name,d=20){return `<svg class="icon" width="${d}" height="${d}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`}
// Six illustrated travelers stand in for the real crew's photos.
function portrait(id){
  return `<span class="portrait member-${id}" aria-hidden="true">${avatar(id)}</span>`;
}
function avatar(id){
const eyes=(y=54,gap=13,r=4)=>`<circle cx="${50-gap}" cy="${y}" r="${r}" fill="#1d2230"/><circle cx="${50+gap}" cy="${y}" r="${r}" fill="#1d2230"/><circle cx="${51.4-gap}" cy="${y-1.4}" r="1.3" fill="#fff"/><circle cx="${51.4+gap}" cy="${y-1.4}" r="1.3" fill="#fff"/>`;
const mouth=(y,c='#1d2230')=>`<path d="M43 ${y}q3.5 5 7 0q3.5 5 7 0" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
const scarf=c=>`<path d="M20 101Q22 80 50 80T80 101Z" fill="${c}"/>`;
const art=[
 // Fox
 scarf('#2f6fd0')+'<path d="M20 14 45 32 22 50ZM80 14 55 32 78 50Z" fill="#c9511f"/><path d="M25 23 38 33 26 42ZM75 23 62 33 74 42Z" fill="#ffd9bd"/><path d="M50 27C74 27 84 45 80 58 74 74 60 83 50 86 40 83 26 74 20 58 16 45 26 27 50 27Z" fill="#ea6f30"/><path d="M20 58C32 55 43 60 50 71 57 60 68 55 80 58 74 74 60 83 50 86 40 83 26 74 20 58Z" fill="#fff4e8"/><ellipse cx="50" cy="75" rx="5.5" ry="4" fill="#1d2230"/>'+eyes(51,14),
 // Frog
 scarf('#f2b632')+'<circle cx="31" cy="31" r="14" fill="#5cae55"/><circle cx="69" cy="31" r="14" fill="#5cae55"/><ellipse cx="50" cy="57" rx="35" ry="28" fill="#6cc163"/><circle cx="31" cy="31" r="9" fill="#fff"/><circle cx="69" cy="31" r="9" fill="#fff"/><circle cx="32" cy="32" r="4.6" fill="#1d2230"/><circle cx="68" cy="32" r="4.6" fill="#1d2230"/><path d="M29 60Q50 79 71 60" fill="none" stroke="#235a2c" stroke-width="3.4" stroke-linecap="round"/><circle cx="26" cy="57" r="5" fill="#f39a8c" opacity=".75"/><circle cx="74" cy="57" r="5" fill="#f39a8c" opacity=".75"/>',
 // Rabbit
 scarf('#e2574c')+'<g fill="#f4ece2"><ellipse cx="37" cy="25" rx="9.5" ry="25" transform="rotate(-8 37 25)"/><ellipse cx="64" cy="25" rx="9.5" ry="25" transform="rotate(12 64 25)"/><ellipse cx="50" cy="60" rx="29" ry="27"/></g><ellipse cx="37" cy="26" rx="4.4" ry="17" fill="#f0aeb0" transform="rotate(-8 37 26)"/><ellipse cx="64" cy="26" rx="4.4" ry="17" fill="#f0aeb0" transform="rotate(12 64 26)"/><path d="M45 63h10l-5 6Z" fill="#dd7c84"/>'+mouth(71)+eyes(56),
 // Bear in a big hat
 scarf('#3fa796')+'<circle cx="25" cy="40" r="11" fill="#7b4b30"/><circle cx="75" cy="40" r="11" fill="#7b4b30"/><ellipse cx="50" cy="58" rx="32" ry="29" fill="#94603f"/><ellipse cx="50" cy="69" rx="16" ry="12" fill="#e6c4a0"/><ellipse cx="50" cy="63" rx="6" ry="4.4" fill="#1d2230"/>'+mouth(70)+eyes(52,15)+'<ellipse cx="50" cy="34" rx="45" ry="8" fill="#e9c25a"/><path d="M28 33Q29 9 50 9T72 33Z" fill="#f6d676"/><path d="M28 32Q50 39 72 32L71 25Q50 32 29 25Z" fill="#c24a35"/>',
 // Penguin
 '<path d="M12 101Q12 78 50 76T88 101Z" fill="#26344f"/><ellipse cx="50" cy="50" rx="34" ry="36" fill="#26344f"/><path d="M50 40C58 26 78 34 75 54 73 72 61 81 50 81 39 81 27 72 25 54 22 34 42 26 50 40Z" fill="#fff"/><path d="M41 58Q50 53 59 58L50 69Z" fill="#f59a32"/>'+eyes(50,13)+'<circle cx="30" cy="62" r="4.6" fill="#f7a6a0" opacity=".8"/><circle cx="70" cy="62" r="4.6" fill="#f7a6a0" opacity=".8"/>',
 // Cat in a ski hat
 scarf('#8a63c9')+'<path d="M19 22 44 38 21 58ZM81 22 56 38 79 58Z" fill="#8d94a5"/><ellipse cx="50" cy="59" rx="32" ry="27" fill="#a5acbc"/><path d="M46 64h8l-4 5Z" fill="#e58290"/>'+mouth(71)+eyes(57,14)+'<g stroke="#eef1f6" stroke-width="1.8" stroke-linecap="round"><path d="M12 62 28 65M12 72 28 70M88 62 72 65M88 72 72 70"/></g><path d="M27 41Q27 15 50 15T73 41Z" fill="#e2483d"/><rect x="24" y="37" width="52" height="9" rx="4.5" fill="#fff"/><circle cx="50" cy="13" r="7" fill="#fff"/>'
][id];
const bg=['#ffd9a8','#cdeaf5','#8fc7a2','#f7b8a4','#8fd3e6','#f3d06b'][id];
return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${bg}"/>${art}</svg>`
}
function weatherPic(t){
return `<span class="weatherPic ${t}" aria-hidden="true">${t==='sun'||t==='part'?'<i></i>':''}${t!=='sun'?'<b></b>':''}${t==='snow'||t==='rain'?'<u></u>':''}</span>`
}
let illustrationId=0;
function postcard(i){
const gradient='sky'+illustrationId++;
const pal=[['#3098dc','#b1eaff','#206db9'],['#f49260','#ffd69a','#16649b'],['#468fd1','#ffdda2','#256c9d'],['#478cd0','#ffddb2','#31b6bd'],['#7598af','#cee4de','#388c99'],['#3a9aca','#fef1b2','#998334'],['#5599bc','#f8cb89','#3f814f'],['#c47786','#ffe4a6','#669bb5'],['#516c9a','#ffb185','#515372'],['#4951a8','#fb9e93','#343970'],['#68a4e4','#dbf5f9','#a7c7ee'],['#322784','#ea7595','#332c70']][i];
const path=(d,f)=>`<path d="${d}" fill="${f}"/>`, rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`,circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rep=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
const skyline=(y,seed,color,lights)=>rep(32,j=>{let h=12+((j*23+seed*j*j)%49),x=j*10;return rect(x,y-h,12,h,color)+(lights?rep(4,k=>rect(x+2,y-h+4+k*7,6,2,k+j&1?'#efaf68':'#89b1d1')):'')});
const ridge='M-10 109 23 67 37 80 81 39 92 46 99 42 116 63 139 80 174 41 185 46 227 19 241 37 251 33 278 70 303 53 330 85V149H-10Z';
const pine=(x,y,s,c)=>path(`M${x} ${y}l${s} ${s*3}h-${s*2}Z`,c);
let p=circle(i%2?85:242,45,24,i===11?'#f4cda6':'#fff7d1')+rect(0,130,320,60,pal[2]);
if([3,4,6,7,8,10].includes(i)){
p+=path(ridge,i===10?'#c8daf0':'#64879e')+path('M37 80 81 39 92 46 99 42 116 63 96 55 85 64 80 51 70 65 68 59ZM185 46 227 19 241 37 251 33 269 59 242 45 236 56 228 42 215 66 216 39Z','#fffaeb')+path('M0 91 22 74 36 90 51 83 92 111 110 91 161 114 185 104 226 72 251 83 298 59 320 80V139H0Z',i===10?'#719ed5':'#285775')+rect(0,128,320,55,pal[2]);
if(i===3||i===7)p+=path('M0 116 67 114 141 135 0 149ZM320 93 194 129 320 131Z','#153f4c')+rep(45,j=>rect(j*113%320,132+j*9%40,7+j%13,1.1,'#ffffff60'));
if(i===4)p+=path('M0 0 18 8 49 44 72 99 127 124 0 151ZM320 9 270 29 231 90 189 124 320 139Z','#163e48')+path('M276 37 269 75 253 88 252 118 242 128 248 99 248 86 266 73Z','#e4f2ef')+path('M125 137h64l-11 8h-45ZM135 127h39l4 6h-43Z','#fff3d7')+rect(150,111,2,21,'white');
if(i===7)p+=path('M125 165q34-23 19-53l-31-22 33 13 17-28-9 34q6 28-17 56Z','#241933')+[[116,89,15],[138,83,22],[161,76,17],[183,77,11],[101,94,9]].map(([x,y,r])=>circle(x,y,r,'#302b3f')).join('');
if(i===6||i===10)p+=rep(50,j=>pine(j*13%331,75+j*27%51,7+(j*13%12),i===6?'#1b4843':'#285282'))+path('M0 139Q72 118 176 144T320 127V190H0Z',i===6?'#c0b064':'#f8faff');
if(i===6)p+=rect(112,99,105,42,'#d96840')+path('M95 104 124 76 197 76 228 104Z','#582f32')+rect(121,107,21,34,'#3a2828')+rect(159,108,25,18,'#f9c65d');
if(i===8)p+=rect(0,143,320,45,'#393c59')+`<g transform="translate(167,84) rotate(-12)">${path('M-79 10-52 9-71-22-59-22-30 7 40 5Q80 5 85 14L12 18-36 52-46 50-19 18-57 18Z','#fff4de')}</g>`;
if(i===10)p+=`<path stroke="#153450" stroke-width="3" d="M0 79 330 7M60 66v36m116-60v43m103-66v42"/>`+rep(3,j=>`<g transform="translate(${42+j*109} ${89-j*23})"><rect width="38" height="30" rx="8" fill="#e84b31"/>${rect(4,4,30,14,'#283955')}</g>`);
}else if(i===5){
p+=path('M0 123Q50 14 187 79T320 68V160H0Z','#897e3e')+rep(8,j=>circle(19+43*j,72+j*7%18,24+j%7,'#52804c'))+rep(4,j=>`<g transform="translate(${j*85-9},${83-j%2*11})">${rect(0,0,83,74,j%2?'#b25637':'#ffe0a1')}${rect(0,10,85,5,'#764032')}${rect(4,27,74,8,'#faedc7')}${rect(10,36,22,36,'#382a27')}${rect(39,36,33,25,'#4c5b58')}</g>`);
}else{
p+=skyline(123,5,'#53658f',false)+skyline(133,7,i>8?'#272358':'#214565',i>8);
if(i===0)p+=`<path fill="none" stroke="#1e2b39" stroke-width="6" d="M-24 101Q46-15 155 109M0 85Q46 18 145 99M0 99H160"/>`+rect(29,50,15,62,'#364755')+rect(110,62,15,48,'#2b4458')+rect(0,125,320,75,pal[2])+path('M105 139H296L274 149H91Z','#c57d57')+[[117,90,164],[137,46,201],[184,55,235],[222,85,264],[248,99,287]].map(([x,y,end])=>path(`M${x} ${y}Q${end-4} ${y+6} ${end} 135H${x+17}Q${x+15} ${y+23} ${x} ${y}Z`,'#fffae6')+path(`M${x} ${y}L${end-12} 135H${x+17}Q${x+15} ${y+23} ${x} ${y}Z`,'#c3d4dc')).join('')+rep(40,j=>rect(j*39%320,150+j*17%30,9,1,'#d3f8ff88'));
if(i===1)p+=path('M0 102H320V180H0Z','#0b476e')+path('M64 110H256L310 190H10Z','#1486c4')+`<path d="M64 110H256L310 190H10ZM40 145H280M160 113V180" fill="none" stroke="white" stroke-width="2"/><circle cx="156" cy="75" r="38" fill="#cee43c"/><path d="M119 70q38-2 51-31M143 110Q152 80 193 83" fill="none" stroke="#ffffbd" stroke-width="4"/>`;
if(i===2)p+=path('M154 131 162 9 167 9 172 131Z','#f6e6c7')+rect(147,55,35,10,'#344561')+rect(154,40,21,8,'#ffdfab')+rect(0,132,320,48,pal[2])+path('M34 154 67 117V154ZM71 155V130L90 155Z','#fff');
if(i===9)p+=path('M144 143Q180 95 188 8H191Q198 92 237 143H220L191 112 160 143Z','#e95331')+rect(174,60,32,10,'#fff3bf')+rect(159,97,62,8,'#ffcc86')+rect(187,8,5,18,'white')+skyline(182,4,'#172044',true);
if(i===11)p+=rep(6,j=>rect(j*55,34+j*23%80,32,87,['#fc396e','#3eafda','#e96426'][j%3])+rep(4,n=>rect(j*55+6,43+j*23%80+n*14,20-n,5,'#ffeeb9')))+path('M0 166 128 119 186 119 320 166V180H0Z','#2b2057')+rep(8,j=>rect(50+j*29,155,14,13,'#f6bdc2'));
}
return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${gradient}" x2="0" y2="1"><stop stop-color="${pal[0]}"/><stop offset=".73" stop-color="${pal[1]}"/></linearGradient></defs><rect width="320" height="180" fill="url(#${gradient})"/>${p}</svg>`;
}
