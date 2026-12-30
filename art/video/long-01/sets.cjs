// Rooms, cast looks and chapter cards shared by the scenes.
const Z=require('./wide.cjs');const {traits,kf,lerp,clamp,ease,mix,f1,L,K,GRN,RED,osc,tremble,LIME,GOLD,DARK,tr,R,ink,B,O,EL,tx,op,rnd,p01,pop,io,out,back,rep,rays,base,act,gary,walk,candles,grid,monitor,sandwich,sin,cos,PI,abs,floor,min,max,slam,sweat,jit}=Z;
const st=(t,mood,voice,o={},p=0)=>Object.assign(base(t,mood,voice,p),o);
// hand-held things
const H=traits.HELD;H.sand={s:(t,s)=>tr(0,0,.95,sandwich(s.bite||0))};H.gary={s:(t,s)=>tr(0,60,1.25,gary(t,{leaves:s.leaves||3}))};H.bill={s:()=>`<g transform="rotate(90)">${L('M-110 -58H110V58H-110z',10,K,'#7ddc8a')+O(0,0,34,'#d6f7da',7)+tx(0,18,50,'$','#111')}</g>`};
H.wheel={s:()=>O(0,0,150,'none',44)+`<circle r="150" fill="none" stroke="#3a3f55" stroke-width="28"/>`+L('M-140 0H140M0 0V140',34)+L('M-140 0H140M0 0V140',18,'#3a3f55')+O(0,0,44,'#e5484d',9)};
H.tablet={s:(t,s)=>B(-150,-110,300,220,'#222',20,11)+R(-128,-90,256,180,DARK)+(s.tab||'')};H.box={s:(t,s)=>L('M-150 -110H150V130H-150z',11,K,'#d9a066')+tx(0,30,60,s.box||'','#111')};
H.pen={s:()=>L('M-10 60L6 -110L26 -104L14 64z',9,K,'#ffd43b')+L('M6 -110l22 -34l-2 40z',7,K,'#333')};H.fork={s:()=>L('M0 90V-60M-26 -130V-76Q-26 -56 0 -56Q26 -56 26 -76V-130M0 -130V-60',12,'#8b94a6')};
H.thumb={s:()=>''};H.stamp={s:()=>L('M-40 0H40V46H-40z',9,K,'#8a5a3c')+L('M-14 0V-60H14V0',9,K,'#8a5a3c')};H.mail={s:()=>B(-110,-70,220,140,'#fff',8,10)+L('M-104 -62L0 20L104 -62',9)+O(70,30,20,RED,6)};
H.num={s:(t,s)=>B(-104,-190,208,340,'#222',26,11)+R(-86,-172,172,304,DARK)+tx(0,-20,s.numS||64,s.num??'',s.numC||'#3dff74')};
H.cup={s:H.Coffee?H.Coffee.s:()=>''};
// who wears what (art glued to the head)
const glasses=(c=K)=>`<circle cx="376" cy="424" r="150" fill="none" stroke="${c}" stroke-width="20"/><circle cx="638" cy="412" r="146" fill="none" stroke="${c}" stroke-width="20"/>`+L('M226 410L196 392M784 398L812 380',18,c);
const pearls=()=>rep(9,i=>O(372+i*34,650+30*sin((i/8)*PI),17,'#fff',7));
const X={tie:()=>traits.NECK['Red Tie'].s(),
 boss:()=>({back:L('M190 560C130 250 300 130 508 126C730 120 890 260 826 560C800 640 740 600 760 480C700 330 320 330 262 470C270 600 220 640 190 560z',11,K,'#4b3f63'),front:L('M236 330C300 190 460 150 560 176C700 190 790 260 806 360C700 290 600 262 512 268C400 262 300 280 236 330z',10,K,'#4b3f63')+glasses('#4b3f63')+pearls()}),
 mum:()=>({front:[[330,196],[430,160],[540,152],[650,176]].map(([x,y],i)=>`<g transform="rotate(${[-20,-8,4,16][i]} ${x} ${y})">${B(x-46,y-36,92,66,'#ff9ecb',26,9)}${L(`M${x-20} ${y-34}v62M${x+16} ${y-34}v62`,6)}</g>`).join('')+pearls()}),
 dentist:(t)=>({front:L('M250 300Q500 200 770 290',26)+L('M250 300Q500 200 770 290',12,'#9aa7bd')+O(508,240,52,'#dfe8f5',10)+O(508,240,24,'#fff6b8',6)}),
 doctor:()=>({front:L('M330 640C330 800 480 860 520 760C560 860 700 800 690 640',20)+L('M330 640C330 800 480 860 520 760C560 860 700 800 690 640',8,'#8b94a6')+O(520,772,34,'#c9d2e0',9)+glasses('#333')}),
 shades:()=>traits.EYES['Big Shades'].s(),santa:()=>L('M280 250Q340 40 640 60Q760 80 790 200Q700 130 660 150L720 270z',11,K,RED)+B(262,232,480,66,'#fff',33,10)+O(792,214,40,'#fff',9)};
const WHO={boss:{skin:'#e3dcf5',hat:'Just The Curl',curl:0},mum:{skin:'#ffeaf3'},dentist:{skin:'#d9f5ff'},doctor:{skin:'#d5f5df',hat:'Just The Curl'},guru:{skin:'#ffc48a',hat:'Cowboy Hat',eyes:'shades',neck:'Gold Chain'}};
// ---- rooms ----
const city=(t,y,c='#1d2040',lit='#ffd76a',h=1)=>rep(14,i=>{const w=110+60*rnd(i,1),hh=(140+240*rnd(i,2))*h,x=i*145-40;return R(x,y-hh,w,hh+10,c)+rep(6,j=>rnd(i*7+j,4)>.45?R(x+18+(j%2)*42,y-hh+24+floor(j/2)*46,20,24,lit,`opacity="${rnd(i+j*3,floor(t*.4+i))>.12?.9:.2}"`):'')});
const moon=(x,y,r,bg)=>O(x,y,r,'#fff3c4',0)+O(x-r*.42,y-r*.24,r*.92,bg,0);
const win=(x,y,w,h,inner,frame='#fff')=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${K}" stroke-width="30"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${frame}" stroke-width="16"/><path d="M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}" stroke="${K}" stroke-width="18"/><path d="M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}" stroke="${frame}" stroke-width="8"/>`;
const cup=(x,y,s=1,c='#ff5a3c')=>tr(x,y,s,L('M-52 -86H52L38 0H-38z',8,K,c)+L('M-48 -56H48L45 -30H-45z',6,K,'#fff')+L('M-58 -88H58',13));
const can=(x,y,s=1,c=LIME,r=0)=>tr(x,y,s,r,L('M-30 -90H30V0H-30z',8,K,c)+L('M-14 -62L8 -62L-6 -40H14L-10 -14L0 -36H-16z',5,K,'#fff'));
const LIVE=walk(26,5,-.02);
// night bedroom with the desk. o: {night, chart, who(), mess, face(light colour), clockTxt}
const bedroom=(t,o={})=>{const n=o.night??1,wall=mix('#8fc7e8','#2b2e4d',n),sky=o.sky||mix('#9fe0ff','#12142a',n);
 return R(-200,-200,2320,1500,wall)+rep(11,i=>R(-200+i*220,-200,90,1500,mix('#9dd0ee','#30345a',n),'opacity=".7"'))
 +win(1390,120,390,330,R(0,0,390,330,sky)+(n>.5?rep(12,i=>O(rnd(i,7)*390,rnd(i,8)*200,2+2*rnd(i,9),'#fff',0)):'')+(o.sun!==undefined?O(200,330-o.sun*260,52,'#ffd43b',0):n>.5?moon(300,80,38,sky):'')+tr(0,0,.62,city(t,560,mix('#6f9fc4','#0d0f22',n))))
 +tr(945,170,.9,-3,B(-100,-130,200,260,'#ffe9a8',6,8)+tx(0,-40,54,'still','#111',{f:'G'})+tx(0,24,54,'bullish','#111',{f:'G'})+L('M-40 70L-10 44L10 58L46 30',8,GRN))
 +monitor(200,330,640,390,o.chart||(grid(0,0,640,390)+candles(20,40,600,310,LIVE,{t})),{})
 +(o.who||'')
 +R(-200,826,2320,500,'#7a4f38')+L('M-200 826H2120',10)+R(-200,836,2320,22,'#93624a')+L('M-200 880H2120',7)
 +(o.mess===0?'':cup(1640,826,1.05)+cup(1640,740,1.05,'#ffc933')+cup(1752,826,1.05,'#7cc4ff')+can(1500,826,1)+can(960,826,1,'#7cc4ff')+can(100,810,1,LIME,-90))+(o.front||'')
 +(n>0?`<radialGradient id="rg" gradientUnits="userSpaceOnUse" cx="620" cy="560" r="1050"><stop offset="0" stop-color="${o.glow||'#0a5a2c'}" stop-opacity="0"/><stop offset=".45" stop-color="#0c0e24" stop-opacity="${.18*n}"/><stop offset="1" stop-color="#0c0e24" stop-opacity="${.72*n}"/></radialGradient><rect x="-200" y="-200" width="2320" height="1500" fill="url(#rg)"/>`:'')};
const office=(t,o={})=>R(-200,-200,2320,1500,'#f1e6cf')+rep(5,i=>B(-60+i*430,90,330,250,'#cfeaff',10,8)+cloud2(-60+i*430,90,t,i))+R(-200,430,2320,900,'#e2d3b4')+L('M-200 430H2120',7)+rep(4,i=>B(40+i*520,560,360,170,'#b9c7d6',12,8))+(o.who||'')+R(-200,820,2320,500,'#c99b6a')+L('M-200 820H2120',10)+L('M-200 872H2120',7);
const cloud2=(x,y,t,i)=>`<svg x="${x+6}" y="${y+6}" width="318" height="238">${Z.cloud(((t*14+i*130)%480)-80,110+20*(i%2),.7,'#fff',6)}</svg>`+L(`M${x+165} ${y}v250`,8);
// chapter card. words: [text, time, size]; actor drawn right
const card=(t,u,n,head,words,bg,ray,actor)=>{const sw=ease.out(clamp(u/.35));return R(0,0,1920,1080,bg)+rays(ray,t*.12,1330,620)+actor+tr(130,0,1,tx(330,235+(1-sw)*-300,92,'problem','#fff',{st:22,f:'T',r:-3}))+slam(n,t,head,460,470,430,LIME,-6)+words.map(([s,a,y,z=108,c='#fff'])=>t<a?'':tr(460,y,.6+.4*ease.back(clamp((t-a)/.18)),-2+osc(t,1.1,y)*.8,tx(0,0,z,s,c,{f:'G',st:24}))).join('')+(u<.35?`<path d="M${f1(-200+sw*2500)} -20H2200V1100H${f1(-460+sw*2500)}z" fill="${LIME}" ${ink(14)}/>`:'')};
const street=(t,{sky='#9fe0ff',ground='#b8b2c8',c='#7f9cc4',lit='#cfe6ff'}={})=>R(-400,-400,2720,1900,sky)+tr(0,0,1,city(t*.3,800,c,lit,1.4))+R(-400,800,2720,700,ground)+L('M-400 800H2320',9)+R(-400,930,2720,500,'#5d5a70')+L('M-400 930H2320',9)+rep(8,i=>R(-200+i*320,1000,170,18,'#fff'));
const snow=(t,n=70)=>rep(n,i=>O((rnd(i,1)*2100+60*sin(t+i))%1960,(rnd(i,2)*1200+t*(90+90*rnd(i,3)))%1160-40,4+7*rnd(i,4),'#fff',0));
const bills=(t,t0,n=26)=>rep(n,i=>{const q=(t-t0)*(.5+.4*rnd(i,1))-rnd(i,2)*.8;return q<0||q>1.3?'':tr(rnd(i,3)*1920+80*sin(t*3+i),-90+q*1100,.9,(t*160*(rnd(i,4)-.5)+i*50)%360,L('M-62 -32H62V32H-62z',7,K,'#7ddc8a')+O(0,0,17,'#d6f7da',5))});
module.exports={...Z,st,X,WHO,HELD:H,city,moon,win,cup,can,bedroom,office,card,street,snow,bills,glasses,LIVE};
