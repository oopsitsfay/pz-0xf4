// Bullgy puppet: every part moves on its own. All functions return SVG for one moment in time.
const t=require('../nft/traits.cjs');const {K,GRN,RED,L,HEAD}=t;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ease={lin:x=>x,io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out:x=>1-Math.pow(1-x,3),in:x=>x*x*x,back:x=>1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2),el:x=>x<=0?0:x>=1?1:Math.pow(2,-9*x)*Math.sin((x*9-.75)*2.0944)+1};
// keyframes: [[time,value,easeIntoThisKey]]
const kf=(x,k)=>{if(x<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(x<=k[i][0])return lerp(k[i-1][1],k[i][1],ease[k[i][2]||'io']((x-k[i-1][0])/(k[i][0]-k[i-1][0])));return k[k.length-1][1]};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const mix=(a,b,k)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(k))).toString(16).padStart(2,'0')).join('')};
const f1=x=>x.toFixed(1);
const EY=[[376,420,140,88,10,12],[638,408,136,72,-12,-6]];
const star=(x,y,R,r,rot)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+rot+i*Math.PI/5,q=i%2?r:R;d+=(i?'L':'M')+f1(x+Math.cos(a)*q)+' '+f1(y+Math.sin(a)*q)}return L(d+'z',10,K,GRN)};
function eye(i,s,dark){const [x,y,r,pr,ox,oy]=EY[i],lid=clamp(Array.isArray(s.lid)?s.lid[i]:s.lid||0),st=clamp(s.star||0,0,1.4),W=dark?'#000':'#fff';let o='';
 const px=x+ox*(1-(s.tired||0))+s.look[0]*46,py=y+oy*(1-(s.tired||0))+s.look[1]*46,R=pr*s.pupil;
 o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><g clip-path="url(#eye${i})">`;
 if(s.tired)o+=`<g opacity="${s.tired}">`+[[-128,-24,-70,-10,-92,10],[-118,40,-66,24,-80,46],[126,-28,72,-14,90,8],[118,42,68,28,82,50],[-40,-124,-24,-78,-46,-70],[50,-118,34,-76,52,-66]].map(v=>L(`M${x+v[0]} ${y+v[1]}L${x+v[2]} ${y+v[3]}L${x+v[4]} ${y+v[5]}`,6,RED)).join('')+L(`M${x-54} ${y+72}Q${x} ${y+96} ${x+54} ${y+70}`,6)+'</g>';
 const k=Math.max(0,1-st);if(k>.02){o+=`<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(R*k)}" fill="${K}"/>`;const h=k*clamp((s.pupil-.3)*2.2);if(h>.05)o+=`<circle cx="${f1(px-R*.25)}" cy="${f1(py-R*.3)}" r="${f1(R*.36*h)}" fill="#fff"/><circle cx="${f1(px+R*.4)}" cy="${f1(py+R*.42)}" r="${f1(R*.13*h)}" fill="#fff"/>`}
 if(st>.02)o+=star(x+s.look[0]*20,y+s.look[1]*20,96*st,44*st,(s.starRot||0))+`<circle cx="${x-14*st}" cy="${y-16*st}" r="${12*st}" fill="#fff"/>`;
 if(lid>.01){const yl=lerp(y-r-26,y+r*.2,lid),sg=lerp(-46,58,lid);o+=`<path d="M${x-r-30} ${y-r-60}H${x+r+30}V${f1(yl)}Q${x} ${f1(yl+sg)} ${x-r-30} ${f1(yl)}z" fill="${W}" stroke="${K}" stroke-width="13"/>`;if(lid>.9&&!dark)o+=L(`M${x-62} ${y+58}l-10 24M${x} ${y+68}v26M${x+62} ${y+56}l10 24`,9)}
 if(s.squint)o+=`<path d="M${x-r-30} ${y+r+40}H${x+r+30}V${f1(y+r+16-s.squint*62)}Q${x} ${f1(y+r-s.squint*110)} ${x-r-30} ${f1(y+r+16-s.squint*62)}z" fill="${W}" stroke="${K}" stroke-width="12"/>`;
 return o+'</g>'+(dark?'':`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${K}" stroke-width="15"/>`)}
function mouth(s){const o=clamp(s.open||0),w=s.wide??1,sm=s.smile||0;let b;
 if(o<.07){const A=62*w;b=s.rest=='grit'?L('M430 566L596 558L586 616L442 622z',10,K,'#fff')+L('M470 564L474 620M513 562L515 618M556 560L552 617M436 593L590 587',7)
  :s.rest=='smirk'?L('M446 580Q520 622 584 562M572 546L598 570',11):s.rest=='flat'?L('M460 588L564 582',11)
  :L(`M${512-A} 582`+[0,1,2,3].map(i=>`q${A*.25} ${(i%2?1:-1)*(15+4*Math.sin((s.ph||0)+i))} ${A*.5} 0`).join(''),10)}
 else{const A=lerp(48,96,clamp(w-.5))*(1+.12*o),H=lerp(16,104,o),y=572-sm*8;const d=`M${f1(512-A)} ${f1(y)}Q512 ${f1(y+sm*26-H*.22*(1-sm))} ${f1(512+A)} ${f1(y)}C${f1(512+A)} ${f1(y+H*.8)} ${f1(512+A*.5)} ${f1(y+H)} 512 ${f1(y+H)}C${f1(512-A*.5)} ${f1(y+H)} ${f1(512-A)} ${f1(y+H*.8)} ${f1(512-A)} ${f1(y)}z`;
  b=`<clipPath id="mo"><path d="${d}"/></clipPath><path d="${d}" fill="${K}"/><g clip-path="url(#mo)"><ellipse cx="516" cy="${f1(y+H*1.02)}" rx="${f1(A*.62)}" ry="${f1(H*.42)}" fill="${RED}"/>${w>.8&&o>.25?`<path d="M${512-A} ${y-30}H${512+A}V${f1(y+4+H*.1)}Q512 ${f1(y+sm*26+H*.2)} ${512-A} ${f1(y+4+H*.1)}z" fill="#fff"/>`:''}</g>`+L(d,11)}
 return `<g transform="translate(512 577) scale(.86) translate(-512 -590)">${b}</g>`}
function hand(x,y,a,{s=1.25,spread=38,n=4,len=74,thumb=0,wig=0}={}){const p=[];const pt=(q,l)=>p.push([x+Math.cos(q*Math.PI/180)*l,y+Math.sin(q*Math.PI/180)*l]);for(let i=0;i<n;i++)pt(a+(i-(n-1)/2)*spread+wig*Math.sin(i*2.1+wig),len*(i==0||i==n-1?.92:1.08)*s);if(thumb)pt(a+thumb,56*s);const g=(e,f)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${36*s+e}" fill="${f}"/>`+p.map(q=>L(`M${f1(x)} ${f1(y)}L${f1(q[0])} ${f1(q[1])}`,33*s+2*e,f)).join('');return g(9,K)+g(0,'#fff')}
const phone=(tt)=>{let d='';for(let i=0;i<=9;i++){const n=Math.floor(tt*5)+i;d+=(i?'L':'M')+f1(-60+i*13.3-(tt*5%1)*13.3)+' '+f1(-20+i*0+34*Math.sin(n*1.7)+18*Math.sin(n*.63))}return L('M-84 -160Q-84 -176 -66 -176H66Q84 -176 84 -160V120Q84 136 66 136H-66Q-84 136 -84 120z',10,K,'#222')+`<clipPath id="ps"><rect x="-66" y="-148" width="132" height="250"/></clipPath><rect x="-66" y="-148" width="132" height="250" fill="#eafff0"/><g clip-path="url(#ps)">${L(d,10,RED)}</g>`};
const coffee=tt=>L('M-80 -100L80 -100L64 100L-64 100z',10,K,'#fff')+L('M-74 -30L74 -30L68 40L-68 40z',7,K,GRN)+L('M-90 -100H90',20)+[-28,28].map((x,i)=>{let d='';for(let j=0;j<=8;j++)d+=(j?'L':'M')+f1(x+Math.sin(j*.9-tt*6+i*2)*(4+j*2))+' '+(-128-j*13);return `<g opacity=".7">${L(d,7)}</g>`}).join('');
const candle=()=>L('M0 -170V170',12)+L('M-44 -108H44V108H-44z',10,K,GRN)+L('M-24 -84V-10',9,'#fff');
const ITEM={phone,coffee,candle};
function arm(s,side,tp){const a=side?s.R:s.L;if(!a)return'';const [sx,sy]=tp(side?700:340,side?584:592);const mx=(sx+a.x)/2,my=(sy+a.y)/2,dx=a.x-sx,dy=a.y-sy,l=Math.hypot(dx,dy)||1,b=(a.bend??60)*(side?-1:1);const d=`M${f1(sx)} ${f1(sy)}Q${f1(mx-dy/l*b*-1)} ${f1(my-dx/l*b)} ${f1(a.x)} ${f1(a.y)}`;
 const h=hand(a.x,a.y,a.a??95,a.h||{});const it=a.item?`<g transform="translate(${f1(a.x+(a.ix||0))} ${f1(a.y+(a.iy??-14))}) rotate(${f1(a.ir||0)}) scale(${a.is||1})">${ITEM[a.item](s.t)}</g>`:'';
 return L(d,80)+L(d,62,'#fff')+it+h}
// s: dx,dy,rot,sx,sy,look[x,y],pupil,lid,star,tired,squint,open,wide,smile,rest,blush,blushA,horn,curl,L,R,sweat,t
function bullgy(s,{eyesOnly=false}={}){s={dx:0,dy:0,rot:0,sx:1,sy:1,look:[0,0],pupil:1,blush:RED,blushA:1,horn:0,curl:0,t:0,...s};
 const P=[508,650],c=Math.cos(s.rot*Math.PI/180),n=Math.sin(s.rot*Math.PI/180);const tp=(x,y)=>{const X=(x-P[0])*s.sx,Y=(y-P[1])*s.sy;return[P[0]+s.dx+X*c-Y*n,P[1]+s.dy+X*n+Y*c]};
 const T=`translate(${f1(P[0]+s.dx)} ${f1(P[1]+s.dy)}) rotate(${f1(s.rot)}) scale(${s.sx.toFixed(3)} ${s.sy.toFixed(3)}) translate(${-P[0]} ${-P[1]})`;
 const clips=EY.map(([x,y,r],i)=>`<clipPath id="eye${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>`).join('')+`<clipPath id="hd"><path d="${HEAD}"/></clipPath><radialGradient id="bl"><stop offset="0" stop-color="${s.blush}" stop-opacity="${.7*s.blushA}"/><stop offset=".6" stop-color="${s.blush}" stop-opacity="${.36*s.blushA}"/><stop offset="1" stop-color="${s.blush}" stop-opacity="0"/></radialGradient>`;
 if(eyesOnly)return `<defs>${clips}</defs><g transform="${T}">${eye(0,s,1)}${eye(1,s,1)}</g>`;
 const horn=(r,px,py,a,b)=>`<g transform="rotate(${f1(r)} ${px} ${py})">${a}${b}</g>`;const cream='#f4e3c1',dk='#4a3a2c';
 const horns=horn(-s.horn,345,235,L('M296 292Q140 262 150 120Q158 50 214 18Q206 86 232 130Q270 186 392 202z',10,K,cream)+L('M151 112Q160 48 214 18Q207 74 222 108Q188 92 151 112z',8,K,dk),L('M176 176Q206 160 244 160',7))+horn(s.horn,670,228,L('M720 286Q876 256 866 112Q858 42 802 10Q810 78 784 124Q746 180 624 196z',10,K,cream)+L('M865 104Q856 40 802 10Q809 66 794 102Q828 84 865 104z',8,K,dk),L('M840 168Q810 152 772 154',7));
 const curl=`<g transform="rotate(${f1(s.curl)} 512 190)">${L('M512 192C500 120 566 80 594 118C616 154 556 170 552 136',11)}</g>`;
 const sweat=(s.sweat||[]).map(([x,y,a])=>`<g opacity="${a}">${L(`M${x} ${y-30}q22 32 0 46q-22 -14 0 -46z`,7,K,'#8fdcff')}</g>`).join('');
 const back=[0,1].map(i=>{const a=i?s.R:s.L;return a&&!a.front?arm(s,i,tp):''}).join(''),front=[0,1].map(i=>{const a=i?s.R:s.L;return a&&a.front?arm(s,i,tp):''}).join('');
 return `<defs>${clips}</defs>${back}<g transform="${T}">${L(HEAD,11,K,'#fff')}${curl}${eye(0,s)}${eye(1,s)}<g clip-path="url(#hd)"><ellipse cx="508" cy="530" rx="275" ry="86" fill="url(#bl)"/></g>${mouth(s)}${horns}${sweat}</g>${front}`}
module.exports={bullgy,kf,lerp,clamp,ease,mix,f1,L,hand,candle,K,GRN,RED};
