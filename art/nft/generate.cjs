// node generate.cjs <gochi-hand.woff2> <outdir> [--preview]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const t=require('./traits.cjs');const {K,GRN,RED,L,T,HEAD}=t;
const NAME='Bullgy',SIZE=1000,TOTAL=1000;
let seed=4663;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let x=Math.imul(seed^seed>>>15,1|seed);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const FLAT={Lime:'#c8ff3d',Rose:'#ffd0d3',Ice:'#c9f1ff',Butter:'#ffe9a8',Gold:'#ffd43b',Fog:'#dfe2e6',Paper:'#ffffff',Lilac:'#d9ccff',Tangerine:'#ffb26b',Aqua:'#7fe7d9',Bubblegum:'#ff9ecb',Sky:'#7cc4ff',Night:'#2a2d46',Tomato:'#ff7a6b'};
const PATTERN=['Plain','Plain','Plain','Dots','Rays','Candles'];
const LEFT=['Down','Wave','Grab','Peace','Fist Up'];
const SIGNS=['still|holding','wen','gm','buy|the dip','trust me|bro','few','ngmi','send it','not|selling','we are|so back','will trade|4 food','1 more|trade'];
// tribes give characters a theme instead of random soup
const OPEN=['Just The Curl','Cat Ears','Bull Horns','Headphones','Rain Cloud','Halo','Devil Horns','Golden Laurel'];
const TR={
 'Rich Trader':{n:150,eyes:['Monocle','Dollar Eyes','Big Shades','Locked In','Pixel Shades','Side Eye'],mouth:['Cigar','Gold Grill','Smirk','Rose','Big Grin'],hat:['Top Hat','Top Hat','Cowboy Hat','Bull Horns','Just The Curl'],held:['Money Bag','Cash Stack','Gold Bars','Champagne','Briefcase','Diamond','Green Candle'],neck:['Gold Chain','Red Tie','Bow Tie','Gold Chain']},
 'Candle Degen':{n:150,eyes:['Candle Eyes','No Sleep','Star Struck','Wide','Dollar Eyes','Locked In'],mouth:['Big Grin','Gritted','Drooling','Wobbly','Tongue Out'],hat:['BULL Headband','HODL Cap','Headphones','Bull Horns','Propeller Cap','Tinfoil Hat'],held:['Green Candle','Red Candle','Phone Chart','Green Candle','Coffee','Rocket'],neck:['Bare','Bare','Gold Chain','Scarf']},
 'Rekt Club':{n:130,eyes:['Rekt Spirals','X Eyes','No Sleep','Wide','Cooked'],mouth:['Screaming','Wobbly','Flat','Drooling','Pacifier'],hat:['Rain Cloud','Traffic Cone','Hard Hat','Just The Curl','Beanie','Bucket Hat'],held:['Red Candle','Instant Noodles','Protest Sign','Empty Hands','Phone Chart'],neck:['Bare','Bare','Scarf','Red Tie']},
 'Moon Crew':{n:130,eyes:['Star Struck','Heart Eyes','3D Glasses','Wide','Pixel Shades'],mouth:['Big Grin','Tongue Out','Bubble Gum','Smirk','Gold Grill'],hat:['Party Cone','Propeller Cap','Cat Ears','HODL Cap','Frog Hat'],held:['Rocket','Moon Balloon','Green Candle','Champagne','Diamond'],neck:['Bare','Gold Chain','Bow Tie','Scarf']},
 'Diamond Hands':{n:110,eyes:['Locked In','Wide','Side Eye','Big Shades','No Sleep'],mouth:['Gritted','Flat','Cigar','Smirk','Rose'],hat:['BULL Headband','HODL Cap','Hard Hat','Beanie','Bull Horns','Just The Curl'],held:['Diamond','Protest Sign','Diamond','Gold Bars','Coffee'],neck:['Bare','Gold Chain','Scarf']},
 'Chill Holder':{n:130,eyes:['Cooked','Side Eye','Big Shades','3D Glasses','Heart Eyes'],mouth:['Bubble Gum','Smirk','Flat','Rose','Cigar'],hat:['Bucket Hat','Frog Hat','Beanie','Headphones','Cat Ears','Cowboy Hat'],held:['Coffee','Instant Noodles','Moon Balloon','Phone Chart','Empty Hands'],neck:['Bare','Scarf','Bare','Gold Chain']},
};
const keys=(o,f=()=>1)=>Object.keys(o).filter(k=>f(o[k]));
const base={eyes:keys(t.EYES,x=>!x.r),mouth:keys(t.MOUTHS),hat:keys(t.HATS,x=>!x.r),held:keys(t.HELD,x=>!x.r),neck:keys(t.NECK)};
const rare={eyes:keys(t.EYES,x=>x.r),hat:keys(t.HATS,x=>x.r),held:keys(t.HELD,x=>x.r),bg:keys(t.BG),skin:keys(t.SKINS,x=>x.r)};
const RARES=Object.entries(rare).flatMap(([s,v])=>v.map(name=>[s,name]));
function build(){
 const tribes=[];for(const [k,v] of Object.entries(TR))for(let i=0;i<v.n;i++)tribes.push(k);while(tribes.length<TOTAL)tribes.push('Wildcard');shuffle(tribes);
 // each rare appears 8-14 times; about 30% of the collection holds at least one, a few hold two or three
 const slots=tribes.map(()=>({}));const order=shuffle([...slots.keys()]);let p=0;
 RARES.forEach(([s,name],ri)=>{const n=8+ri%7;for(let i=0;i<n;i++){const stack=i<2&&p>40;let j;do{j=stack?order[Math.floor(rnd()*40)]:order[p++]}while(slots[j][s]);slots[j][s]=name}});
 const seen=new Set(),out=[];
 for(let i=0;i<TOTAL;i++){const tr=TR[tribes[i]];let c,key,g=0;do{const get=s=>slots[i][s]||pick(tr&&rnd()<.85?tr[s]:base[s]);
  const sad=['Rekt Spirals','X Eyes','No Sleep'];
  c={tribe:tribes[i],eyes:get('eyes'),mouth:get('mouth'),hat:get('hat'),held:get('held'),neck:get('neck'),skin:slots[i].skin||(rnd()<.5?'Paper':pick(keys(t.SKINS,x=>!x.r))),bg:slots[i].bg||pick(Object.keys(FLAT)),left:pick(LEFT)};
  c.pattern=slots[i].bg?'Special':pick(PATTERN);c.blush=(sad.includes(c.eyes)||c.held=='Red Candle'||c.mouth=='Screaming')?'Red':pick(['Red','Green','Pink']);
  if(c.held=='Protest Sign')c.sign=pick(SIGNS);if(c.held=='Empty Hands'&&rnd()<.5)c.left='Head In Hands';
  c.shaking=rnd()<.45;
  if(g>200)throw Error('stuck '+i);
  key=[c.eyes,c.hat,c.held].join('|')}while((seen.has(key)||(c.hat=='Space Helmet'&&(c.mouth=='Cigar'||c.left=='Head In Hands'))||(c.left=='Head In Hands'&&c.hat=='Headphones')||(c.eyes=='Monocle'&&c.hat=='Headphones')||(c.eyes=='Third Eye'&&!OPEN.includes(c.hat)))&&++g);
  seen.add(key);out.push(c)}
 return out}
const BL={Red:RED,Green:GRN,Pink:'#ff6fb5'};
const shake=l=>l.map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})">${L('M0 -42L11 -22L-7 -4L10 16L-2 40',8)}</g>`).join('');
function draw(c,n){
 const sk=t.SKINS[c.skin],W=sk.f;
 const tube=d=>L(d,80)+L(d,62,W);
 const hand=(x,y,a,{s=1.25,spread=38,n=4,len=74,thumb=0}={})=>{const p=[];const pt=(q,l)=>p.push([x+Math.cos(q*Math.PI/180)*l,y+Math.sin(q*Math.PI/180)*l]);for(let i=0;i<n;i++)pt(a+(i-(n-1)/2)*spread,len*(i==0||i==n-1?.92:1.08)*s);if(thumb)pt(a+thumb,56*s);const g=(e,f)=>`<circle cx="${x}" cy="${y}" r="${36*s+e}" fill="${f}"/>`+p.map(q=>L(`M${x} ${y}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`,33*s+2*e,f)).join('');return g(9,K)+g(0,W)};
 const eyes=t.EYES[c.eyes],mouth=t.MOUTHS[c.mouth],hat=t.HATS[c.hat],held=t.HELD[c.held],neck=t.NECK[c.neck];
 const hih=c.left=='Head In Hands';let arms='',front='';
 const LP={Down:()=>tube('M340 590C260 660 240 720 262 790')+hand(264,800,95),Wave:()=>tube('M330 580C220 680 120 620 130 500')+hand(126,450,-98,{thumb:80}),Grab:()=>tube('M400 610C400 740 370 800 270 790')+hand(222,790,180,{thumb:80}),Peace:()=>tube('M330 580C220 680 120 640 134 530')+hand(130,480,-92,{n:2,spread:42,len:104,thumb:100}),'Fist Up':()=>tube('M330 580C220 680 110 640 124 510')+hand(124,456,-90,{len:38,spread:46,thumb:95,s:1.4})};
 if(hih)front=tube('M340 600C150 760 20 420 200 300')+tube('M690 600C880 760 1010 420 830 292')+hand(250,262,-35,{s:1.1})+hand(782,254,-145,{s:1.1});
 else{arms=LP[c.left]();
  if(held.s){arms+=tube('M700 580C800 620 900 650 890 740');const it=`<g transform="translate(850 770)">${held.s(c.sign||'')}</g>`+hand(862,782,180,{s:1.05,len:82,spread:26});if(c.sign)front=it;else arms+=it}
  else arms+=c.left=='Grab'?tube('M740 540C860 580 910 740 800 790')+hand(738,806,180,{thumb:85}):tube('M700 580C780 660 800 720 772 790')+hand(772,800,85)}
 const special=t.BG[c.bg];const bgc=FLAT[c.bg];const dark=c.bg=='Night'||(special&&c.bg!='Money Rain');
 let bg=special?special.s():`<rect x="-40" y="-130" width="1100" height="1100" fill="${bgc}"/>`;const pc=c.bg=='Night'?'#fff':'#000';
 if(c.pattern=='Dots')bg+=t.rep(100,i=>`<circle cx="${(i%10)*116+(Math.floor(i/10)%2)*58-20}" cy="${Math.floor(i/10)*116-80}" r="17" fill="${pc}" opacity=".08"/>`);
 if(c.pattern=='Rays')bg+=t.rep(12,i=>{const a=i*Math.PI/6,b=a+Math.PI/12;return `<path d="M508 420L${508+1100*Math.cos(a)} ${420+1100*Math.sin(a)}L${508+1100*Math.cos(b)} ${420+1100*Math.sin(b)}z" fill="${pc}" opacity=".08"/>`});
 if(c.pattern=='Candles')bg+=`<g opacity=".13">`+t.rep(9,i=>{const y=720-i*70+(i%3)*90,h=110+(i*53)%90,x=20+i*122;return `<rect x="${x-5}" y="${y-50}" width="10" height="${h+100}" fill="${pc}"/><rect x="${x-34}" y="${y}" width="68" height="${h}" fill="${pc}"/>`})+'</g>';
 const curl=hat.c===null?'':`<g transform="translate(0 ${hat.c})">${L('M512 190C500 120 566 80 594 118C616 154 556 170 552 136',11)}</g>`;
 const cy=BL[c.blush];
 const chr=(hat.back?hat.back():'')+arms+L(HEAD,11,K,W)+(sk.x?`<g clip-path="url(#head)">${sk.x()}</g>`+L(HEAD,11):'')+(hat.c===0?curl:'')+eyes.s(W.startsWith('url')?W:W)+`<g clip-path="url(#head)"><ellipse cx="508" cy="530" rx="275" ry="86" fill="url(#bl)"/></g>`+mouth.s+neck.s()+(hat.c===0?'':curl)+hat.s()+(mouth.top?mouth.top():'')+(hat.over?hat.over():'')+front+(eyes.top?eyes.top():'');
 // white halo keeps black linework readable on dark scenes
 const shk=c.shaking&&!hih&&c.hat!='Headphones'&&c.hat!='Space Helmet'?`<g ${dark?'style="filter:invert(1)"':''}>${shake([[168,300,8],[200,190,24],[836,180,-24]])}</g>`:'';
 const defs=`<defs>${sk.d||''}<clipPath id="head"><path d="${HEAD}"/></clipPath><radialGradient id="bl"><stop offset="0" stop-color="${cy}" stop-opacity=".68"/><stop offset=".6" stop-color="${cy}" stop-opacity=".34"/><stop offset="1" stop-color="${cy}" stop-opacity="0"/></radialGradient><filter id="ro" filterUnits="userSpaceOnUse" x="-80" y="-170" width="1180" height="1180"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="${n%40+1}"/><feDisplacementMap in="SourceGraphic" result="d" scale="24" xChannelSelector="R" yChannelSelector="G"/>${dark?'<feMorphology in="d" operator="dilate" radius="6" result="m"/><feFlood flood-color="#fff"/><feComposite in2="m" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="d"/></feMerge>':''}</filter></defs>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -130 1100 1100" width="${SIZE}" height="${SIZE}">${defs}${bg}<g filter="url(#ro)"${sk.o&&!dark?` opacity="${sk.o}"`:sk.o?' opacity=".8"':''}>${chr}</g>${shk}</svg>`}
module.exports={build,draw};
if(require.main===module)(async()=>{
 const [font,out]=[process.argv[2],process.argv[3]];const prev=process.argv.includes('--preview');
 let all=build();const css=`<style>@font-face{font-family:G;src:url(data:font/woff2;base64,${fs.readFileSync(font).toString('base64')})}body{margin:0}svg{display:block}text{font-family:G}</style>`;
 fs.mkdirSync(path.join(out,'images'),{recursive:true});fs.mkdirSync(path.join(out,'metadata'),{recursive:true});
 let list=all.map((c,i)=>[c,i+1]);
 if(prev){const need=new Set([...keys(t.EYES),...keys(t.MOUTHS),...keys(t.HATS),...keys(t.HELD),...keys(t.NECK),...keys(t.BG),...keys(t.SKINS,x=>x.r)]);list=list.filter(([c])=>{let h=0;for(const v of [c.eyes,c.mouth,c.hat,c.held,c.neck,c.bg,c.skin])if(need.delete(v))h++;return h})}
 const cnt={};for(const c of all)for(const k of ['eyes','mouth','hat','held','neck','bg','skin'])cnt[k+':'+c[k]]=(cnt[k+':'+c[k]]||0)+1;
 const tier=(g,v)=>t[g][v]?.r?'Rare':t[g][v]?.m?'Meme':'Base';const GK={eyes:'EYES',mouth:'MOUTHS',hat:'HATS',held:'HELD',neck:'NECK',bg:'BG',skin:'SKINS'};const NM={eyes:'Eyes',mouth:'Mouth',hat:'Headwear',held:'Holding',neck:'Neck',bg:'Background',skin:'Skin'};
 const csv=['id,tribe,eyes,mouth,headwear,holding,neck,skin,background,rare_traits,meme_traits'];
 all.forEach((c,i)=>{const id=i+1,g=Object.keys(GK);const rr=g.filter(k=>tier(GK[k],c[k])=='Rare').length,mm=g.filter(k=>tier(GK[k],c[k])=='Meme').length;
  fs.writeFileSync(path.join(out,'metadata',id+'.json'),JSON.stringify({name:`${NAME} #${id}`,description:'Eyes wide. Hands shaking. Still bullish.',image:`ipfs://REPLACE_WITH_CID/${id}.png`,attributes:[{trait_type:'Tribe',value:c.tribe},...g.map(k=>({trait_type:NM[k],value:c[k]})),{trait_type:'Rare Traits',value:rr,display_type:'number'}]},null,1));
  csv.push([id,c.tribe,c.eyes,c.mouth,c.hat,c.held,c.neck,c.skin,c.bg,rr,mm].join(','))});
 fs.writeFileSync(path.join(out,'traits.csv'),csv.join('\n'));
 const rc=['trait,value,tier,count,percent'];for(const [k,n] of Object.entries(cnt).sort((a,b)=>a[1]-b[1])){const [g,v]=k.split(':');rc.push([NM[g],v,tier(GK[g],v),n,(n/TOTAL*100).toFixed(1)+'%'].join(','))}fs.writeFileSync(path.join(out,'rarity.csv'),rc.join('\n'));
 const b=await chromium.launch();let q=0;const t0=Date.now();
 await Promise.all(Array.from({length:6},async()=>{const p=await b.newPage({viewport:{width:SIZE,height:SIZE}});await p.setContent(css+'<div id="r" style="font-family:G;position:absolute;left:0;top:0">a</div>');await p.evaluate(()=>document.fonts.ready);while(q<list.length){const [c,id]=list[q++];const f=path.join(out,'images',id+'.png');if(fs.existsSync(f)&&!prev)continue;await p.evaluate(s=>{document.getElementById('r').innerHTML=s},draw(c,id));await p.screenshot({path:f})}}));
 await b.close();console.log('rendered',list.length,((Date.now()-t0)/1000).toFixed(1)+'s','with rare:',csv.slice(1).filter(l=>+l.split(',')[9]>0).length,'fewest:',rc.slice(1,3),'traits present',Object.keys(cnt).length)})();
