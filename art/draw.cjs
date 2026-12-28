// Draws the character and its looks. Run: node draw.cjs <gochi-hand.woff2>
const {chromium}=require('playwright');const fs=require('fs');
const K='#111',W='#fff',RED='#e5484d',GRN='#19c24a';
const L=(d,w=9,c=K,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,f=W,w=9,c=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const tube=(d,w=62)=>L(d,w+18)+L(d,w,W);
// puffy hand: fingers fan around angle a
function hand(x,y,a,o={}){const {s=1.25,spread=38,n=4,len=74,thumb=0}=o;const pts=[];
 for(let i=0;i<n;i++){const t=(a+(i-(n-1)/2)*spread)*Math.PI/180;const l=len*(i==0||i==n-1?.92:1.08)*s;pts.push([x+Math.cos(t)*l,y+Math.sin(t)*l])}
 if(thumb){const t=(a+thumb)*Math.PI/180;pts.push([x+Math.cos(t)*56*s,y+Math.sin(t)*56*s])}
 const g=(e,c)=>`<circle cx="${x}" cy="${y}" r="${36*s+e}" fill="${c}"/>`+pts.map(p=>L(`M${x} ${y}L${p[0]} ${p[1]}`,33*s+2*e,c)).join('');
 return g(9,K)+g(0,W)}
const shake=(list)=>list.map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})">${L('M0 -42L11 -22L-7 -4L10 16L-2 40',8)}</g>`).join('');
const drop=(x,y,s=1,f=W)=>L(`M${x} ${y}c${-20*s} ${30*s} ${-16*s} ${46*s} 0 ${46*s}c${16*s} 0 ${20*s} ${-16*s} 0 ${-46*s}z`,7,K,f);
const EY=[[376,420,140],[638,408,136]];
const scrib=(x,y,r)=>{let d='';for(let i=0;i<60;i++){const t=i*.33,q=r*(.94+.06*Math.sin(i*1.7));d+=(i?'L':'M')+(x+Math.cos(t)*q).toFixed(1)+' '+(y+Math.sin(t)*q).toFixed(1)}return `<circle cx="${x}" cy="${y}" r="${r*.8}" fill="${K}"/>`+L(d,8)};
const eyes={
 wild:()=>EY.map(([x,y,r],i)=>C(x,y,r,W,15)+scrib(x+(i?-14:12),y+(i?-8:14),i?68:88)+`<circle cx="${x+(i?6:-8)}" cy="${y-(i?26:14)}" r="${i?22:34}" fill="#fff"/><circle cx="${x+(i?-30:34)}" cy="${y+(i?14:38)}" r="9" fill="#fff"/>`).join(''),
 star:()=>EY.map(([x,y,r])=>{let d='';for(let i=0;i<10;i++){const t=-Math.PI/2+i*Math.PI/5,q=i%2?38:84;d+=(i?'L':'M')+(x+Math.cos(t)*q)+' '+(y+Math.sin(t)*q)}return C(x,y,r,W,15)+L(d+'z',10,K,GRN)+`<circle cx="${x-14}" cy="${y-16}" r="12" fill="#fff"/>`}).join(''),
 spiral:()=>EY.map(([x,y,r],i)=>{let d='';for(let t=0;t<20;t+=.25){const q=t*4.6,a=i?-t:t;d+=(t?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return C(x,y,r,W,15)+L(d,10)}).join(''),
 tiny:()=>EY.map(([x,y,r],i)=>C(x,y,r,W,15)+[[-100,-20,-55,-8,-72,8],[-92,34,-52,22,-62,42],[98,-26,58,-14,70,6],[92,38,54,26,66,46]].map(v=>L(`M${x+v[0]} ${y+v[1]}L${x+v[2]} ${y+v[3]}L${x+v[4]} ${y+v[5]}`,6,RED)).join('')+`<circle cx="${x+(i?-6:6)}" cy="${y+4}" r="17" fill="${K}"/>`+L(`M${x-50} ${y+58}Q${x} ${y+82} ${x+50} ${y+56}M${x-36} ${y+82}Q${x} ${y+100} ${x+36} ${y+80}`,6)).join(''),
 focus:()=>EY.map(([x,y,r],i)=>C(x,y,r,W,15)+scrib(x+(i?-26:26),y+26,46)+`<circle cx="${x+(i?-36:16)}" cy="${y+14}" r="13" fill="#fff"/>`+`<path d="M${x-r} ${y-(i?14:44)}L${x+r} ${y-(i?44:14)}A${r} ${r} 0 0 0 ${x-r} ${y-(i?14:44)}z" fill="#fff" stroke="${K}" stroke-width="14" stroke-linejoin="round"/>`).join(''),
 coin:()=>EY.map(([x,y,r])=>C(x,y,r,W,15)+C(x,y,76,'#ffd43b',10)+L(`M${x+24} ${y-30}Q${x-30} ${y-46} ${x-24} ${y-14}Q${x-10} ${y+2} ${x+12} ${y+8}Q${x+38} ${y+36} ${x-26} ${y+34}M${x} ${y-52}V${y+52}`,10)).join(''),
 shades:()=>`<path d="M226 340L790 326L786 390Q776 520 654 520Q552 516 526 408L490 410Q464 532 352 532Q240 524 230 405z" fill="${K}" stroke="${K}" stroke-width="16" stroke-linejoin="round"/>`+L('M318 392L362 470M356 390L396 460M592 384L634 458M632 382L668 444',11,W)};
const mouths={
 wobble:L('M440 572q18 -20 34 0t34 0t34 0t34 -4',10),
 grin:L('M408 556Q510 590 618 548Q606 668 512 670Q418 668 408 556z',10,K,K)+L('M428 572Q512 598 600 564L594 590Q512 618 436 596z',2,W,W)+`<path d="M460 642Q512 600 566 640Q512 680 460 642z" fill="${RED}"/>`,
 wail:L('M446 600Q510 530 578 596Q580 668 512 662Q444 668 446 600z',10,K,K)+`<path d="M474 640Q512 612 552 638Q512 660 474 640z" fill="${RED}"/>`,
 flat:L('M456 590L566 582',11),
 smirk:L('M446 584Q520 616 584 562M574 548L596 570',11),
 teeth:L('M426 562L598 554L588 616L438 622z',10,K,W)+L('M468 562L472 618M512 560L514 618M556 558L552 616M432 592L592 586',7),
 tongue:L('M428 562Q512 600 600 552',11)+L('M500 580Q498 660 536 660Q574 654 562 572',10,K,'#ff8fa3')+L('M532 584L535 626',6)};
const HEAD='M236 440C190 270 330 190 506 188C700 186 826 270 780 440C776 560 660 648 512 650C360 652 246 570 236 440z';
const curl=L('M512 190C500 120 566 80 594 118C616 154 556 170 552 136',11);  // signature spring hair
const sweat=drop(352,226,.9)+drop(520,212,.8)+drop(690,232,.9);
const base=[[168,380,8],[856,370,-8],[200,250,24],[836,240,-24]];
const blush=(c)=>`<ellipse cx="508" cy="530" rx="275" ry="86" fill="url(#b-${c.slice(1)})"/>`;
const grab=()=>tube('M400 610C400 740 370 800 270 790')+tube('M740 540C860 580 910 740 770 800')+hand(222,790,180,{thumb:80})+hand(738,806,180,{thumb:85});
const LOOKS={
 shakes:{t:'the shakes',e:'wild',m:'wobble',b:RED,sw:1,arms:grab,ex:shake([[90,680,30],[280,930,80],[930,790,-20],[600,920,70]])},
 pump:{t:'green candle',e:'star',m:'grin',b:GRN,arms:()=>tube('M330 580C220 680 120 620 130 500')+tube('M700 580C800 680 910 620 900 500')+hand(126,450,-98,{thumb:80})+hand(904,450,-82,{thumb:-80}),ex:shake([[60,610,10],[970,610,-10]])},
 rekt:{t:'rekt',e:'spiral',m:'wail',b:RED,sw:1,arms:()=>'',top:()=>tube('M340 600C150 760 20 420 200 300',56)+tube('M690 600C880 760 1010 420 830 292',56)+hand(250,262,-35,{s:1.1})+hand(782,254,-145,{s:1.1}),ex:drop(330,560,1.5,'#7cc7ff')+drop(690,550,1.5,'#7cc7ff')+drop(380,680,1.3,'#7cc7ff')+drop(650,680,1.3,'#7cc7ff')},
 diamond:{t:'diamond hands',e:'focus',m:'teeth',b:RED,arms:()=>tube('M320 580C200 680 230 820 340 810')+tube('M710 580C830 680 800 820 690 810')+L('M372 730L436 664L588 664L652 730L512 900z',10,K,'#8fe3ff')+L('M372 730L652 730M436 664L470 730L512 900L554 730L588 664',7)+hand(372,826,-15,{s:1.05})+hand(654,826,195,{s:1.05}),ex:L('M330 890L296 920M696 890L730 920M512 930L512 965',9)},
 nosleep:{t:'no sleep',e:'tiny',m:'flat',b:RED,arms:()=>tube('M340 590C260 660 240 720 262 790')+tube('M700 580C800 620 880 640 880 730')+hand(266,800,100)+L('M690 680L860 680L842 890L708 890z',10,K,W)+L('M697 750L853 750L848 820L703 820z',7,K,GRN)+L('M680 680L870 680',18)+hand(858,790,180,{s:1.05,len:82,spread:26})},
 money:{t:'down bad for gains',e:'coin',m:'tongue',b:RED,arms:grab,ex:shake([[90,680,30],[930,790,-20]])},
 cool:{t:'took profit',e:'shades',m:'smirk',b:GRN,arms:()=>tube('M340 590C230 660 220 760 270 800')+tube('M700 590C800 680 910 640 900 530')+L('M380 610Q512 880 650 606',22)+L('M380 610Q512 880 650 606',10,'#ffd43b')+C(514,762,44,'#ffd43b',10)+L('M514 740V784',9)+hand(276,810,80)+hand(902,480,-90,{n:2,spread:42,len:104,thumb:-100})},
 cooked:{t:'it\'s so over',e:'wild',m:'wobble',b:RED,arms:()=>tube('M340 590C260 660 240 720 262 790')+tube('M700 580C780 660 800 720 772 790')+hand(264,800,95)+hand(772,800,85),ex:drop(330,540,1.5,'#7cc7ff')+drop(690,530,1.5,'#7cc7ff')+drop(300,650,1.1,'#7cc7ff')+drop(730,640,1.1,'#7cc7ff'),hat:()=>`<path d="M340 60C250 40 250 -40 330 -40C350 -100 460 -110 490 -60C560 -110 680 -80 680 -20C760 -10 750 70 670 64C560 74 440 74 340 60z" fill="#9aa0a6" stroke="${K}" stroke-width="10"/>`+L('M360 90L346 124M440 92L428 118M600 92L590 118M676 90L664 126',9,'#4aa8ff')}};
function char(k,seed=3){const o=LOOKS[k];return `<g filter="url(#rough${seed})">${o.arms()}${L(HEAD,11,K,W)}${o.hat?'':curl}${o.sw?sweat:''}${eyes[o.e]()}<g clip-path="url(#head)">${blush(o.b)}</g><g transform="translate(512 575) scale(.84) translate(-512 -590)">${mouths[o.m]}</g>${o.top?o.top():''}${o.hat?`<g transform="translate(0 60)">${o.hat()}</g>`:''}${shake(base.slice(0,k=='rekt'||k=='cool'?0:k=='pump'?0:4))}${o.ex||''}</g>`}
const defs=`<defs><clipPath id="head"><path d="${HEAD}"/></clipPath>${[RED,GRN].map(c=>`<radialGradient id="b-${c.slice(1)}"><stop offset="0" stop-color="${c}" stop-opacity=".68"/><stop offset=".6" stop-color="${c}" stop-opacity=".34"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}${[3,8,11,17,23,31].map(s=>`<filter id="rough${s}" x="-20%" y="-25%" width="140%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="${s}"/><feDisplacementMap in="SourceGraphic" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter>`).join('')}</defs>`;
const svg=(vb,w,h,inner)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${defs}${inner}</svg>`;
(async()=>{
const font=fs.readFileSync(process.argv[2]).toString('base64');
const css=`<style>@font-face{font-family:G;src:url(data:font/woff2;base64,${font})}body{margin:0;background:transparent}svg{display:block}text{font-family:G}</style>`;
const b=await chromium.launch();const keys=Object.keys(LOOKS);
const shot=async(s,w,h,f,t)=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(css+s);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:f,omitBackground:!!t});await p.close()};
const VB='-30 0 1080 1000';const jobs=[];
for(const k of keys){const s=svg(VB,1500,1500,char(k));fs.writeFileSync(k+'.svg',s);jobs.push(shot(s,1500,1500,k+'.png',true))}
const cols=['#fff','#c8ff3d','#ffd0d3','#c9f1ff','#ffe9a8','#ffd43b','#c8ff3d','#dfe2e6'];
jobs.push(shot(svg('0 0 2400 1340',2400,1340,keys.map((k,i)=>{const x=i%4*600,y=(i>>2)*670;return `<rect x="${x}" y="${y}" width="600" height="670" fill="${cols[i]}"/><svg x="${x+40}" y="${y+(k=='pump'||k=='rekt'?80:20)}" width="520" height="520" viewBox="${VB}">${char(k)}</svg><text x="${x+300}" y="${y+618}" font-size="60" text-anchor="middle" fill="${K}">${LOOKS[k].t}</text>`}).join('')),2400,1340,'sheet.png'));
jobs.push(shot(svg('0 0 1500 500',1500,500,`<rect width="1500" height="500" fill="#c8ff3d"/><svg x="860" y="0" width="560" height="498" viewBox="-30 40 1080 960">${char('shakes',8)}</svg><text x="90" y="270" font-size="210" fill="${K}">JITTERS</text><text x="98" y="350" font-size="58" fill="${K}">shaking. still holding.</text>`),1500,500,'banner.png'));
jobs.push(shot(svg('0 0 1000 1000',1000,1000,`<rect width="1000" height="1000" fill="#c8ff3d"/><svg x="30" y="10" width="940" height="940" viewBox="${VB}">${char('shakes')}</svg>`),1000,1000,'pfp.png'));
fs.mkdirSync('frames',{recursive:true});[3,8,11,17,23,31].forEach((sd,i)=>jobs.push(shot(svg('0 0 600 600',600,600,`<rect width="600" height="600" fill="#c8ff3d"/><svg x="${20+[0,7,-6,5,-7,3][i]}" y="${12+[0,-5,4,6,-3,-6][i]}" width="560" height="560" viewBox="${VB}">${char('shakes',sd)}</svg>`),600,600,`frames/${i}.png`)));
await Promise.all(jobs);await b.close()})();
