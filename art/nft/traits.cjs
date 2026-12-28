// All artwork for the collection. Canvas: x -40..1060, y -130..970. Head is centred near (508,420).
const K='#111',GOLD='#ffc933',GRN='#19c24a',RED='#e5484d';
const L=(d,w=9,c=K,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const S=(d,f,w=10)=>L(d,w,K,f);
const C=(x,y,r,f='#fff',w=9,c=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const E=(x,y,a,b,f='#fff',w=9)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`;
const T=(x,y,s,t,f=K,r=0)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${f}" transform="rotate(${r} ${x} ${y})">${t}</text>`;
const at=(x,y,s,r='')=>`<g transform="translate(${x} ${y}) ${r}">${s}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const star=(x,y,R,r,f,w=8)=>{let d='';for(let i=0;i<10;i++){const t=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;d+=(i?'L':'M')+(x+Math.cos(t)*q).toFixed(1)+' '+(y+Math.sin(t)*q).toFixed(1)}return S(d+'z',f,w)};
const heart=(x,y,s,f,w=9)=>S(`M${x} ${y+62*s}C${x-120*s} ${y-20*s} ${x-60*s} ${y-90*s} ${x} ${y-34*s}C${x+60*s} ${y-90*s} ${x+120*s} ${y-20*s} ${x} ${y+62*s}z`,f,w);
const flame=(x,y,s,a='#ff6b1a',b='#ffd43b')=>S(`M${x} ${y+60*s}C${x-70*s} ${y+50*s} ${x-60*s} ${y-10*s} ${x-28*s} ${y-36*s}C${x-26*s} ${y-8*s} ${x-8*s} ${y-8*s} ${x-10*s} ${y-80*s}C${x+30*s} ${y-50*s} ${x+30*s} ${y-20*s} ${x+34*s} ${y-30*s}C${x+70*s} ${y+10*s} ${x+60*s} ${y+54*s} ${x} ${y+60*s}z`,a,8)+`<ellipse cx="${x}" cy="${y+28*s}" rx="${22*s}" ry="${28*s}" fill="${b}"/>`;
const bill=(x,y,r,s=1)=>at(x,y,S('M-62 -32H62V32H-62z','#7ddc8a',8)+C(0,0,17,'#d6f7da',6),`rotate(${r}) scale(${s})`);
const coin=(x,y,r=34,t='$')=>C(x,y,r,GOLD,8)+T(x,y+r*.42,r*1.25,t);
const HEAD='M236 440C190 270 330 190 506 188C700 186 826 270 780 440C776 560 660 648 512 650C360 652 246 570 236 440z';
const EY=[[376,420,140],[638,408,136]];
const both=f=>EY.map(([x,y,r],i)=>f(x,y,r,i)).join('');
const ball=(x,y,r,f='#fff')=>C(x,y,r,f,15);
const pupil=(x,y,r,i,dx=0,dy=0,c=K)=>`<circle cx="${x+dx}" cy="${y+dy}" r="${r}" fill="${c}"/><circle cx="${x+dx-r*.25}" cy="${y+dy-r*.3}" r="${r*.36}" fill="#fff"/><circle cx="${x+dx+r*.4}" cy="${y+dy+r*.42}" r="${r*.13}" fill="#fff"/>`;
const wild=()=>both((x,y,r,i)=>ball(x,y,r)+pupil(x,y,i?72:88,i,i?-12:10,i?-6:12));

const EYES={
 // base
 'Wide':{s:wild},
 'No Sleep':{s:()=>both((x,y,r)=>ball(x,y,r)+[[-112,-20,-64,-8,-82,8],[-104,34,-60,22,-72,42],[110,-26,66,-14,80,6],[104,38,62,26,74,46]].map(v=>L(`M${x+v[0]} ${y+v[1]}L${x+v[2]} ${y+v[3]}L${x+v[4]} ${y+v[5]}`,6,RED)).join('')+`<circle cx="${x}" cy="${y+4}" r="18" fill="${K}"/>`+L(`M${x-50} ${y+58}Q${x} ${y+82} ${x+50} ${y+56}`,6))},
 'Locked In':{s:(sk)=>both((x,y,r,i)=>ball(x,y,r)+pupil(x,y,50,i,i?-26:26,30)+`<path d="M${x-r} ${y-(i?14:44)}L${x+r} ${y-(i?44:14)}A${r} ${r} 0 0 0 ${x-r} ${y-(i?14:44)}z" fill="${sk}" stroke="${K}" stroke-width="14" stroke-linejoin="round"/>`)},
 'Side Eye':{s:(sk)=>both((x,y,r,i)=>ball(x,y,r)+pupil(x,y,54,i,64,18)+`<path d="M${x-r} ${y-20}H${x+r}A${r} ${r} 0 0 0 ${x-r} ${y-20}z" fill="${sk}" stroke="${K}" stroke-width="14"/>`)},
 'Cooked':{s:(sk)=>both((x,y,r,i)=>ball(x,y,r,sk)+L(`M${x-86} ${y+14}Q${x} ${y+74} ${x+86} ${y+10}`,14)+L(`M${x-60} ${y+48}l-10 24M${x} ${y+62}v26M${x+60} ${y+44}l10 24`,9))},
 // meme
 'Star Struck':{m:1,s:()=>both((x,y,r)=>ball(x,y,r)+star(x,y,92,42,GRN,10)+`<circle cx="${x-14}" cy="${y-16}" r="12" fill="#fff"/>`)},
 'Rekt Spirals':{m:1,s:()=>both((x,y,r,i)=>{let d='';for(let t=0;t<20;t+=.25){const q=t*5.2,a=i?-t:t;d+=(t?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return ball(x,y,r)+L(d,10)})},
 'Dollar Eyes':{m:1,s:()=>both((x,y,r)=>ball(x,y,r)+coin(x,y,88))},
 'Big Shades':{m:1,s:()=>S('M226 340L790 326L786 390Q776 520 654 520Q552 516 526 408L490 410Q464 532 352 532Q240 524 230 405z',K,16)+L('M300 392L352 482M344 388L390 468M590 384L640 474M634 382L676 454',11,'#fff')},
 'Pixel Shades':{m:1,s:()=>{let d='';const R=(x,y,w,h,f=K)=>d+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;R(196,340,630,48);R(244,388,240,48);R(268,436,192,48);R(292,484,120,40);R(536,388,240,48);R(560,436,192,48);R(584,484,120,40);for(const x of [292,584]){R(x,388,44,48,'#fff');R(x+44,436,44,48,'#fff')}return d}},
 'Heart Eyes':{m:1,s:()=>both((x,y,r)=>ball(x,y,r)+heart(x,y+8,1.15,'#ff4d6d'))},
 'X Eyes':{m:1,s:()=>both((x,y,r)=>ball(x,y,r)+L(`M${x-56} ${y-56}L${x+56} ${y+56}M${x+56} ${y-56}L${x-56} ${y+56}`,24))},
 'Candle Eyes':{m:1,s:()=>both((x,y,r,i)=>ball(x,y,r)+L(`M${x} ${y-96}V${y+96}`,11)+S(`M${x-34} ${y-56}H${x+34}V${y+56}H${x-34}z`,i?RED:GRN))},
 '3D Glasses':{m:1,s:()=>S('M206 300L812 286L800 512L562 520L526 450L488 452L456 528L222 526z','#fff',14)+S('M244 336L462 330L444 490L252 490z','#ff4d5e')+S('M556 328L774 322L766 478L574 484z','#35c4ff')},
 'Monocle':{m:1,s:()=>both((x,y,r,i)=>ball(x,y,r)+pupil(x,y,60,i,i?-20:20,16))+`<circle cx="638" cy="408" r="136" fill="#bdeeff" fill-opacity=".35" stroke="${K}" stroke-width="34"/><circle cx="638" cy="408" r="136" fill="none" stroke="${GOLD}" stroke-width="18"/>`+L('M740 500Q800 600 752 700',12)+L('M740 500Q800 600 752 700',5,GOLD)},
 // rare
 'Red Lasers':{r:1,s:()=>both((x,y,r)=>ball(x,y,r,'#ffd3d3')+C(x,y,66,'#ff2a2a',8)),top:()=>beam('#ff2a2a')},
 'Green Lasers':{r:1,s:()=>both((x,y,r)=>ball(x,y,r,'#d6ffd9')+C(x,y,66,'#1fe05a',8)),top:()=>beam('#1fe05a')},
 'Burning Eyes':{r:1,s:()=>both((x,y,r)=>ball(x,y,r,'#2a0d05')+flame(x,y+14,1.3))},
 'Galaxy Eyes':{r:1,s:()=>both((x,y,r,i)=>ball(x,y,r,'#2b1463')+`<circle cx="${x+20}" cy="${y+30}" r="70" fill="#a63bd1" opacity=".55"/><circle cx="${x-34}" cy="${y-20}" r="52" fill="#3f6bff" opacity=".55"/>`+star(x-30,y-34,34,12,'#fff',0)+star(x+46,y+30,22,8,'#fff',0)+[[20,-70],[-70,30],[66,-26],[-10,74],[10,0]].map(p=>`<circle cx="${x+p[0]}" cy="${y+p[1]}" r="6" fill="#fff"/>`).join(''))},
 'Third Eye':{r:1,s:()=>wild()+`<g transform="translate(508 252)">${S('M-84 0Q0 -84 84 0Q0 66 -84 0z','#fff',12)}${C(0,-6,30,'#8a3ffc',8)}<circle cx="-8" cy="-14" r="9" fill="#fff"/></g>`},
};
const beam=c=>EY.map(([x,y])=>L(`M${x} ${y}L${x+1100} ${y+300}`,74,c).replace('/>',' opacity=".35"/>')+L(`M${x} ${y}L${x+1100} ${y+300}`,40,c)+L(`M${x} ${y}L${x+1100} ${y+300}`,14,'#fff')).join('');

const M=s=>`<g transform="translate(512 575) scale(.84) translate(-512 -590)">${s}</g>`;
const flat=L('M456 590L566 582',11),wob=L('M440 572q18 -20 34 0t34 0t34 0t34 -4',10);
const grin=(teeth='#fff')=>S('M408 556Q510 590 618 548Q606 668 512 670Q418 668 408 556z',K)+`<path d="M428 566Q512 592 600 558L594 590Q512 618 436 596z" fill="${teeth}"/><path d="M460 646Q512 606 566 644Q512 680 460 646z" fill="${RED}"/>`;
const MOUTHS={
 'Wobbly':{s:M(wob)},'Flat':{s:M(flat)},'Smirk':{s:M(L('M446 584Q520 616 584 562M574 548L596 570',11))},'Big Grin':{s:M(grin())},
 'Screaming':{s:M(S('M446 600Q510 530 578 596Q580 668 512 662Q444 668 446 600z',K)+`<path d="M474 640Q512 612 552 638Q512 660 474 640z" fill="${RED}"/>`)},
 'Gritted':{s:M(S('M426 562L598 554L588 616L438 622z','#fff')+L('M468 562L472 618M512 560L514 618M556 558L552 616M432 592L592 586',7))},
 'Tongue Out':{s:M(L('M428 562Q512 600 600 552',11)+S('M500 580Q498 660 536 660Q574 654 562 572','#ff8fa3')+L('M532 584L535 626',6))},
 'Cigar':{m:1,s:M(flat),top:()=>S('M546 566L694 606L684 646L538 602z','#8a5a33')+S('M664 598L694 606L684 646L654 636z','#ff7a1a',8)+L('M600 582L592 620',12,GOLD)+L('M716 596q36 -30 10 -64t20 -66',10,'#8f969c')},
 'Gold Grill':{m:1,s:M(grin(GOLD)+L('M470 578V606M512 584V612M556 578V602',6))},
 'Drooling':{m:1,s:M(S('M430 566Q512 596 596 556Q590 628 512 632Q440 628 430 566z',K)),top:()=>S('M452 584Q444 660 458 720Q474 752 490 716Q494 650 486 596z','#8fdcff',8)},
 'Bubble Gum':{m:1,s:M(flat),top:()=>C(516,612,72,'#ff8fc7',10)+L('M476 590Q484 564 508 560',9,'#fff')},
 'Rose':{m:1,s:M(flat),top:()=>L('M400 612L616 566',18)+L('M400 612L616 566',8,'#2fa84f')+S('M470 596Q450 636 494 640Q510 616 470 596z','#2fa84f',7)+C(646,558,44,'#e5284d',9)+L('M626 560Q640 530 662 548Q672 572 646 576Q634 566 648 556',7)},
 'Pacifier':{m:1,s:'',top:()=>E(512,584,74,42,'#ffb3d1',10)+C(512,584,22,'#fff',8)+L('M486 616Q512 690 540 614',20)+L('M486 616Q512 690 540 614',8,'#6fd3ff')},
};

// c: vertical offset for the signature curl poking out of the hat (null hides it)
const HATS={
 'Just The Curl':{c:0,s:()=>''},
 'Top Hat':{m:1,c:-176,s:()=>S('M372 214L356 22Q508 -10 660 18L648 214z','#222')+S('M370 188L366 138Q510 158 653 134L650 188Q510 214 370 188z',GRN)+E(510,214,232,34,'#222',10)+L('M392 50V110',10,'#fff')},
 'HODL Cap':{m:1,c:-76,s:()=>S('M282 284Q286 110 508 108Q718 108 732 272Q510 222 282 284z','#2f6bff')+S('M520 236Q740 216 880 292Q880 324 830 318Q680 270 516 276z','#1e4cc0')+T(466,212,86,'HODL','#fff',-4)},
 'Beanie':{m:1,c:null,s:()=>C(508,64,46,'#fff')+S('M284 270Q296 88 508 88Q720 88 734 262z','#ff7a3d')+S('M268 236Q508 176 748 228L752 294Q508 236 270 304z','#ffb48a')+rep(8,i=>L(`M${318+i*56} ${222-Math.sin(i/7*3.1)*20}v52`,7))},
 'Party Cone':{m:1,c:null,s:()=>S('M388 220L516 -70L634 214Q510 244 388 220z','#ff5fa2')+L('M430 128L602 178M462 54L592 96',20,'#ffe14d')+star(516,-76,46,20,'#ffe14d')},
 'Propeller Cap':{m:1,c:null,s:()=>S('M286 278Q292 100 508 98Q724 98 732 270Q508 214 286 278z','#ff4d5e')+S('M410 246Q420 120 508 98Q600 120 614 242Q510 226 410 246z','#ffe14d')+L('M508 98V52',14)+S('M508 50Q400 0 372 44Q420 80 508 50z','#35c4ff')+S('M508 50Q616 0 644 44Q596 80 508 50z','#35c4ff')+C(508,50,14,K)},
 'Cowboy Hat':{m:1,c:-150,s:()=>S('M352 226Q360 40 440 40Q508 76 576 38Q660 40 670 220z','#b9763a')+S('M160 164Q220 236 510 226Q800 232 860 156Q850 290 510 286Q180 290 160 164z','#c98847')+S('M352 222L354 176Q510 204 666 172L670 218Q510 246 352 222z','#5a3216',8)},
 'Bucket Hat':{m:1,c:-90,s:()=>S('M350 214L382 92Q508 66 636 90L668 210z','#9be15d')+S('M350 202Q508 236 668 198L772 292Q508 226 244 304z','#7bc93f')+L('M396 122Q508 98 624 120',6)},
 'BULL Headband':{m:1,c:0,s:()=>S('M738 216L860 160L836 226L884 260L744 262z','#e5284d')+S('M268 300Q280 230 330 214Q510 160 690 208Q738 226 750 286Q508 206 268 300z','#e5284d')+T(506,246,62,'BULL','#fff')},
 'Hard Hat':{m:1,c:-88,s:()=>S('M290 262Q296 92 508 92Q722 92 730 254z','#ffd43b')+S('M462 246Q460 100 508 84Q560 100 558 244z','#ffe88a')+S('M232 270Q508 196 792 260L796 292Q508 232 232 304z','#f2b705')},
 'Frog Hat':{m:1,c:null,s:()=>C(380,92,58,'#5fd35f')+C(640,88,58,'#5fd35f')+C(384,90,26,K)+C(636,86,26,K)+S('M272 292Q276 104 508 104Q740 104 744 280Q508 214 272 292z','#5fd35f')+L('M424 176Q510 216 598 172',10)+`<circle cx="376" cy="80" r="9" fill="#fff"/><circle cx="628" cy="76" r="9" fill="#fff"/>`},
 'Cat Ears':{m:1,c:0,s:()=>S('M268 268L282 82L434 192z','#444')+S('M298 226L306 132L386 190z','#ff9ab8',7)+S('M748 262L738 76L582 188z','#444')+S('M716 218L712 126L632 184z','#ff9ab8',7)},
 'Bull Horns':{m:1,c:0,s:()=>S('M296 292Q140 262 150 120Q158 50 214 18Q206 86 232 130Q270 186 392 202z','#f4e3c1')+S('M720 286Q876 256 866 112Q858 42 802 10Q810 78 784 124Q746 180 624 196z','#f4e3c1')+S('M151 112Q160 48 214 18Q207 74 222 108Q188 92 151 112z','#4a3a2c',8)+S('M865 104Q856 40 802 10Q809 66 794 102Q828 84 865 104z','#4a3a2c',8)+L('M176 176Q206 160 244 160M840 168Q810 152 772 154',7)},
 'Headphones':{m:1,c:null,s:()=>L('M236 380Q220 130 508 128Q798 126 782 370',52)+L('M236 380Q220 130 508 128Q798 126 782 370',32,'#8a5cff')+S('M176 350Q180 316 246 326V490Q180 498 176 464z','#5b2be0')+S('M842 340Q838 306 772 316V480Q838 488 842 454z','#5b2be0')},
 'Tinfoil Hat':{m:1,c:null,s:()=>S('M268 282L340 206L380 130L446 96L510 -40L566 90L640 126L676 202L750 270L640 246L560 262L450 244L360 270z','#cfd6db')+L('M340 206L446 184L510 -40M446 184L450 244M446 184L566 90M560 262L586 176L676 202M380 130L446 184L586 176L640 126',6,'#7d878e')},
 'Rain Cloud':{m:1,c:null,s:()=>at(0,-6,S('M340 60C250 40 250 -40 330 -40C350 -100 460 -110 490 -60C560 -110 680 -80 680 -20C760 -10 750 70 670 64C560 74 440 74 340 60z','#9aa0a6')+L('M360 94L346 140M440 96L426 146M600 96L586 146M676 94L662 140',10,'#4aa8ff'))},
 'Traffic Cone':{m:1,c:null,s:()=>S('M388 210L476 -70H546L630 206Q510 236 388 210z','#ff7a1a')+S('M424 102L446 30H574L600 100Q510 124 424 102z','#fff')+S('M296 206L724 198L750 246Q510 206 268 258z','#ff7a1a')},
 'Crown':{r:1,c:null,s:()=>S('M310 246L280 40L400 130L506 0L616 126L734 34L708 240Q510 188 310 246z',GOLD,12)+C(280,36,20,'#ff4d5e')+C(506,-4,22,'#35c4ff')+C(734,30,20,'#ff4d5e')+C(420,178,17,GRN,7)+C(510,164,20,'#ff4d5e',7)+C(602,176,17,GRN,7)},
 'Halo':{r:1,c:0,s:()=>`<ellipse cx="508" cy="42" rx="190" ry="44" fill="none" stroke="${K}" stroke-width="46"/><ellipse cx="508" cy="42" rx="190" ry="44" fill="none" stroke="#ffe14d" stroke-width="26"/>`+L('M250 40l-50 -10M766 40l50 -10M360 -30l-20 -40M656 -30l20 -40',9,'#ffb700')},
 'Devil Horns':{r:1,c:0,s:()=>S('M316 238Q250 160 292 50Q330 130 426 188z','#e5162d')+S('M702 232Q768 154 726 44Q688 126 592 184z','#e5162d'),back:()=>L('M560 610Q700 860 900 610',34)+L('M560 610Q700 860 900 610',16,'#e5162d')+S('M900 640L846 590L930 520L962 626z','#e5162d')},
 'Wizard Hat':{r:1,c:null,s:()=>S('M350 220Q440 60 440 -60Q520 -130 640 -60Q560 -60 580 20Q640 120 670 212z','#5b2be0')+S('M180 236Q510 140 838 226Q820 292 510 256Q210 300 180 236z','#6f3cff')+star(490,120,36,15,'#ffe14d',7)+star(590,170,24,10,'#ffe14d',6)+star(512,10,22,9,'#ffe14d',6)},
 'Space Helmet':{r:1,c:0,s:()=>'',over:()=>`<ellipse cx="508" cy="400" rx="372" ry="330" fill="#bfeaff" fill-opacity=".28" stroke="${K}" stroke-width="44"/><ellipse cx="508" cy="400" rx="372" ry="330" fill="none" stroke="#f4f6f8" stroke-width="24"/>`+L('M212 300Q260 180 360 134',20,'#fff')+S('M326 688Q508 752 694 684L704 742Q508 806 316 746z','#f4f6f8')+C(508,748,16,'#ff4d5e',7)},
 'Golden Laurel':{r:1,c:0,s:()=>rep(7,i=>{const f=(x,y,r)=>at(x,y,S('M0 0Q-34 -44 0 -92Q34 -44 0 0z',GOLD,8),`rotate(${r})`);const a=[[250,370],[252,320],[272,276],[304,240],[344,214],[388,198],[434,190]][i];return f(a[0],a[1],-62+i*15)+f(1014-a[0],a[1]-6,62-i*15)})},
 'Head On Fire':{r:1,c:null,s:()=>'',back:()=>S('M210 420C120 260 220 190 230 70C290 110 300 150 306 180C330 60 420 20 440 -110C520 -40 520 40 540 90C580 50 590 10 590 -30C680 40 690 120 700 170C730 140 740 110 750 70C830 170 890 270 806 420z','#ff6b1a')+S('M280 420C230 290 310 260 330 180C370 210 370 230 384 250C400 160 470 130 480 50C550 120 540 190 566 220C590 200 600 180 606 150C680 220 680 250 700 270C780 330 760 400 720 420z','#ffd43b',7)},
};

// held in the right hand; drawn around the grip (0,0)
const stick=(a,b,c='#8a5a33')=>L(`M0 ${a}V${b}`,26)+L(`M0 ${a}V${b}`,10,c);
const candle=(c,d)=>L('M0 -330V120',12)+S('M-48 -266H48V64H-48z',c)+L('M-26 -236V-150',10,'#fff');
const HELD={
 'Empty Hands':{s:null},
 'Green Candle':{m:1,s:()=>candle(GRN)},
 'Red Candle':{m:1,s:()=>candle(RED)},
 'Coffee':{m:1,s:()=>S('M-80 -100L80 -100L64 100L-64 100z','#fff')+S('M-74 -30L74 -30L68 40L-68 40z',GRN,7)+L('M-90 -100H90',20)+L('M-26 -136q-20 -24 0 -48t0 -40M30 -136q-20 -24 0 -48t0 -40',7)},
 'Diamond':{m:1,s:()=>at(0,-90,S('M-130 -50L-70 -114L70 -114L130 -50L0 118z','#8fe3ff')+L('M-130 -50H130M-70 -114L-42 -50L0 118L42 -50L70 -114M-42 -50L0 -114L42 -50',7))},
 'Cash Stack':{m:1,s:()=>[-56,-32,-8,16,40].map(r=>at(0,0,S('M-40 -210H40V10H-40z','#7ddc8a',8)+C(0,-120,22,'#d6f7da',6)+T(0,-108,34,'$'),`rotate(${r})`)).join('')},
 'Phone Chart':{m:1,s:()=>at(0,-40,S('M-84 -160Q-84 -176 -66 -176H66Q84 -176 84 -160V120Q84 136 66 136H-66Q-84 136 -84 120z','#222')+`<rect x="-66" y="-148" width="132" height="250" fill="#eafff0"/>`+L('M-52 60L-26 10L-4 36L22 -50L36 -30L54 -116',11,GRN),'rotate(8)')},
 'Money Bag':{m:1,s:()=>at(6,-104,S('M-40 -110Q-150 20 -104 110Q0 150 104 110Q150 20 40 -110z','#d9a45b')+S('M-40 -110L-66 -164Q0 -140 66 -164L40 -110z','#d9a45b')+L('M-46 -108H46',16,'#8a5a33')+T(0,62,140,'$'))},
 'Rocket':{m:1,s:()=>at(0,-90,flame(0,150,.9)+S('M-56 60L-100 130L-50 112zM56 60L100 130L50 112z','#ff4d5e')+S('M0 -180Q86 -80 56 112H-56Q-86 -80 0 -180z','#fff')+S('M0 -180Q46 -130 56 -86H-56Q-46 -130 0 -180z','#ff4d5e')+C(0,-20,28,'#8fe3ff'),'rotate(12)')},
 'Protest Sign':{m:1,s:(t)=>stick(-120,120)+at(56,-196,S('M-126 -84L128 -92L122 78L-122 84z','#fff')+t.split('|').map((w,i,a)=>T(0,16+(i-(a.length-1)/2)*56,a.length>1?56:78,w)).join(''),'rotate(5)')},
 'Instant Noodles':{m:1,s:()=>L('M20 -90L76 -250M46 -84L112 -236',12,'#c98847')+L('M-50 -104q14 -40 30 0t30 0t30 0t20 -4',12,'#ffd43b')+S('M-88 -90H88L62 100H-62z','#ff5a3c')+S('M-80 -36H80L74 24H-74z','#fff',7)+T(0,10,44,'ramen')+L('M-96 -90H96',16)},
 'Champagne':{m:1,s:()=>S('M-26 -210H26V-120Q60 -80 60 -20V110H-60V-20Q-60 -80 -26 -120z','#2f8f4e')+S('M-30 -214H30V-140H-30z',GOLD)+S('M-60 -4H60V64H-60z','#fff',7)+T(0,48,50,'gm')+[[-20,-250],[24,-272],[-50,-290],[56,-240]].map(p=>C(p[0],p[1],12,'#fff6cf',6)).join('')},
 'Gold Bars':{m:1,s:()=>{const b=(x,y)=>at(x,y,S('M-70 30L-50 -26H50L70 30z',GOLD)+L('M-34 -8H20',8,'#fff3c0'));return b(-70,-66)+b(76,-66)+b(4,-124)}},
 'Briefcase':{m:1,s:()=>L('M-40 40V0H40V40',22)+S('M-112 34H112V172H-112z','#8a4b22')+L('M-112 92H112',8)+S('M-20 76H20V112H-20z',GOLD,7)},
 'Moon Balloon':{m:1,s:()=>L('M0 100Q-20 -60 20 -200',7)+C(24,-296,98,'#ffe88a')+`<circle cx="-10" cy="-320" r="18" fill="#e6c44f"/><circle cx="60" cy="-270" r="24" fill="#e6c44f"/><circle cx="40" cy="-346" r="11" fill="#e6c44f"/>`+S('M10 -200L38 -200L24 -218z','#ffe88a',7)},
 'Trident':{r:1,s:()=>L('M0 -300V160',26)+L('M0 -300V160',10,'#e5162d')+S('M-92 -330L-62 -300V-220Q-62 -190 -14 -190V-300L-34 -300L0 -372L34 -300L14 -300V-190Q62 -190 62 -220V-300L92 -330V-210Q92 -150 0 -150Q-92 -150 -92 -210z','#e5162d')},
 'God Candle Sword':{r:1,s:()=>L('M0 -360V-60',86,'#19ff5a').replace('/>',' opacity=".35"/>')+S('M-30 -64V-350L0 -390L30 -350V-64z','#3dff74')+L('M-8 -330V-90',9,'#fff')+S('M-84 -66H84V-34H-84z',GOLD)+S('M-18 -34H18V90H-18z','#5a3216')+C(0,100,22,GOLD)},
 'Money Gun':{r:1,s:()=>bill(-190,-250,-30)+bill(-60,-300,14)+bill(-250,-150,10,.9)+S('M-110 -150H90V-60H40L56 90H-24L-30 -60H-110z','#ff4d5e')+S('M-146 -138H-104V-72H-146z','#ffe14d')+T(-6,-86,54,'$','#fff')},
 'Golden Bull':{r:1,s:()=>at(0,-140,S('M-70 -50Q-150 -60 -140 -150Q-100 -96 -40 -92zM70 -50Q150 -60 140 -150Q100 -96 40 -92z','#fff3c0')+S('M-84 -70Q0 -120 84 -70Q90 20 50 96Q0 130 -50 96Q-90 20 -84 -70z',GOLD)+E(0,70,52,36,'#ffe48a')+C(-18,70,7,K,0)+C(18,70,7,K,0)+L('M-52 -24L-22 -10M52 -24L22 -10',11)+C(-32,8,9,K,0)+C(32,8,9,K,0)+L('M-20 88Q0 124 20 88',9))},
 'Lightning Bolt':{r:1,s:()=>S('M40 -350L-80 -120H-10L-50 110L96 -170H20L90 -350z','#ffe14d',12)+L('M-110 -250l-40 -20M-120 -180h-44M130 -260l40 -24M136 -120l44 10',9,'#ffb700')},
};
const NECK={
 'Bare':{s:()=>''},
 'Gold Chain':{m:1,s:()=>L('M380 612Q512 880 650 608',22)+L('M380 612Q512 880 650 608',10,GOLD)+coin(514,764,46)},
 'Red Tie':{m:1,s:()=>S('M478 652L552 650L536 700L584 860L520 914L464 864L498 702z','#e5284d')+L('M498 702L536 700M490 770L556 750M478 826L572 806',8)},
 'Bow Tie':{m:1,s:()=>S('M512 676L404 626Q386 680 408 736z','#8a5cff')+S('M512 676L620 622Q640 676 618 732z','#8a5cff')+C(512,677,24,'#ffe14d')},
 'Scarf':{m:1,s:()=>S('M590 664L664 640L700 850L624 868z','#ff7a3d')+S('M306 584Q508 730 716 578L734 640Q510 784 290 648z','#ff7a3d')+L('M390 640L382 700M470 668L468 726M560 666L566 724M640 632L654 690',14,'#fff')},
};
const stars=(n,f)=>rep(n,i=>{const x=(i*377)%1080-30,y=(i*593)%1080-120;return i%4?`<circle cx="${x}" cy="${y}" r="${4+i%3*2}" fill="${f}"/>`:star(x,y,20,7,f,0)});
const BG={
 'Money Rain':{r:1,s:()=>`<rect x="-40" y="-130" width="1100" height="1100" fill="#c9f7d0"/>`+[[60,-40,20],[240,60,-30],[900,-60,40],[980,150,-15],[40,240,-50],[30,500,30],[1000,480,60],[90,760,-20],[960,700,-40],[340,-90,10],[700,-80,-20],[440,900,25],[1000,920,10],[180,930,-60],[700,930,-12]].map(p=>bill(p[0],p[1],p[2],1.05)).join('')},
 'On The Moon':{r:1,s:()=>`<rect x="-40" y="-130" width="1100" height="1100" fill="#141a3c"/>`+stars(36,'#fff6cf')+C(920,40,80,'#4aa8ff')+S('M860 20Q900 -20 940 10Q920 50 880 50z','#5fd35f',6)+S('M-60 760Q500 640 1080 760V990H-60z','#cfd3dc',12)+E(120,850,70,20,'#aeb4c0',7)+E(860,880,90,24,'#aeb4c0',7)+E(500,930,60,16,'#aeb4c0',7)},
 'God Candle':{r:1,s:()=>`<rect x="-40" y="-130" width="1100" height="1100" fill="#0f2417"/>`+[[40,700,140,0],[170,640,120,1],[300,690,150,0],[430,560,180,1],[560,600,110,0],[690,420,220,1]].map(([x,y,h,g])=>L(`M${x} ${y-50}V${y+h+50}`,8,g?GRN:RED)+`<rect x="${x-36}" y="${y}" width="72" height="${h}" fill="${g?GRN:RED}"/>`).join('')+`<rect x="780" y="-140" width="230" height="760" fill="#19ff5a" opacity=".3"/><rect x="820" y="-140" width="150" height="740" fill="#3dff74"/>`+L('M895 600V680',10,'#3dff74')},
 'Matrix Code':{r:1,s:()=>`<rect x="-40" y="-130" width="1100" height="1100" fill="#04140a"/>`+rep(15,c=>rep(14,r=>(c*7+r*5+c*r)%4?`<text x="${-20+c*74}" y="${-80+r*80}" font-size="60" fill="${(c+r*3)%7?'#128a3c':'#5dff8f'}">${'$01gmWAGMI?+'[(c*5+r*3)%12]}</text>`:''))},
 'World On Fire':{r:1,s:()=>`<rect x="-40" y="-130" width="1100" height="1100" fill="#3a0f08"/>`+rep(6,i=>flame(20+i*204,690,3.1,'#c22a10','#ff6b1a'))+rep(7,i=>flame(-50+i*190,860,2.6))},
};
// skin fills. userSpaceOnUse gradients keep limbs and head continuous
const G=(id,st,v='0 0 0 1')=>{const [a,b,c,d]=v.split(' ').map(Number);return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${100+a*800}" y1="${180+b*720}" x2="${100+c*800}" y2="${180+d*720}">${st.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`};
const SKINS={
 'Paper':{f:'#fff'},'Mint':{f:'#c9f7d8'},'Bubble':{f:'#ffd3e4'},'Sky':{f:'#cfeaff'},'Butter':{f:'#fff0b0'},'Lilac':{f:'#e2d6ff'},'Peach':{f:'#ffd9bd'},
 'Solid Gold':{r:1,f:'url(#sg)',d:G('sg',[[0,'#fff1a8'],[.3,'#ffc933'],[.55,'#e79a0c'],[.75,'#ffd95e'],[1,'#c97b00']],'0 0 1 1'),x:()=>star(300,250,26,8,'#fff',0)+star(700,570,22,7,'#fff',0)},
 'Diamond Skin':{r:1,f:'url(#dm)',d:G('dm',[[0,'#f2fdff'],[.4,'#a8ecff'],[.7,'#5cc9f5'],[1,'#d8f8ff']],'0 0 1 1'),x:()=>L('M236 440L330 230L506 188L690 232L780 440M330 230L506 280L690 232M250 510L400 640M770 510L620 640',6,'#3aa5d1')},
 'Zombie':{r:1,f:'#8fbf5a',x:()=>L('M600 214L676 262M616 250l22 -26M640 266l20 -26',8,'#3c5a1e')+`<ellipse cx="306" cy="586" rx="26" ry="16" fill="#5f8a35"/><ellipse cx="690" cy="580" rx="20" ry="13" fill="#5f8a35"/>`},
 'Galaxy':{r:1,f:'url(#gx)',d:G('gx',[[0,'#1b1452'],[.4,'#5a2bb8'],[.7,'#d04bb8'],[1,'#2b2f8f']],'0 0 1 1'),x:()=>[[300,260],[420,222],[600,230],[720,280],[290,580],[400,622],[630,620],[730,540],[510,214]].map((p,i)=>i%3?`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff"/>`:star(p[0],p[1],18,6,'#fff',0)).join('')},
 'Chrome':{r:1,f:'url(#cr)',d:G('cr',[[0,'#fff'],[.25,'#aeb8c2'],[.42,'#eef3f7'],[.52,'#6b7680'],[.7,'#dfe7ec'],[1,'#8b97a1']])},
 'Lava':{r:1,f:'#3a1a16',x:()=>L('M250 380L300 300L280 250M300 300L380 250L370 214M560 200L590 240L680 250L740 330M590 240L570 270M270 540L340 590L400 580L440 640M600 630L640 590L720 560L760 480M640 590L600 570',12,'#ff5a1f')+L('M300 300L380 250M590 240L680 250M340 590L400 580M640 590L720 560',5,'#ffd43b')},
 'Ghost':{r:1,f:'#eaf4ff',o:.62},
 'Rainbow':{r:1,f:'url(#rb)',d:G('rb',[[0,'#ff5d6c'],[.2,'#ffa14d'],[.36,'#ffe14d'],[.52,'#63dd74'],[.7,'#4dbdff'],[1,'#a273ff']])},
};
module.exports={K,GOLD,GRN,RED,L,S,C,T,at,rep,HEAD,EYES,MOUTHS,HATS,HELD,NECK,BG,SKINS};
