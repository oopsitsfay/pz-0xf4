// Playlist cover "bullgy vs crypto". VW=1080 VH=1620 (tall), 1400x1400 (square) or 1920x1080 (wide). Same arguments as the Shorts, time 0.
const G=require('./gap.cjs');const {K,GRN,RED,tr,R,B,O,L,EL,tx,rep,act,st,wrap,render,f1,A0,X0,sin,cos,PI,rnd}=G;
const W=+process.env.VW,H=+process.env.VH,LIME='#c8ff3d',DK='#0d1f14';const tall=H>W,sq=H==W;
const ln=(d,w,c,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
// a boxing glove, thumb up, punching to the right. flip with a negative x scale
const glove=(x,y,s,r,c,hi)=>tr(x,y,s,r,B(-118,-52,74,112,'#fff',16,11)+ln('M-82 -44V52',7,'#c9c9c9')+L('M-56 -70C-20 -112 70 -112 104 -60C132 -10 122 62 66 82C20 96 -30 84 -56 66z',11,K,c)+L('M-34 -66C-44 -118 24 -130 40 -92C50 -62 22 -48 -4 -46',11,K,c)+ln('M70 -62Q96 -32 92 6',12,hi,.85));
const P=tall?{bx:318,by:1150,bs:.72,cx:800,cy:1060,cs:.98,t:[540,290,262],vs:[540,432,150],c:[540,640,262],sp:560}:sq?{bx:400,by:960,bs:.92,cx:1040,cy:930,cs:1,t:[470,215,200],vs:[905,215,140],c:[700,400,200],sp:700}:{bx:470,by:670,bs:.9,cx:1480,cy:620,cs:1.06,t:[960,235,190],vs:[960,500,250],c:[960,0,0],sp:960};
const bgL=`<defs><radialGradient id="lg" cx=".3" cy=".6" r=".9"><stop offset="0" stop-color="#e2ff8f"/><stop offset="1" stop-color="#a6e01c"/></radialGradient><radialGradient id="rg" cx=".75" cy=".6" r=".9"><stop offset="0" stop-color="#5a1420"/><stop offset="1" stop-color="#1c070c"/></radialGradient><radialGradient id="hot"><stop offset="0" stop-color="#ff3b46" stop-opacity=".75"/><stop offset="1" stop-color="#ff3b46" stop-opacity="0"/></radialGradient></defs>`;
const k=W*.13,sx=P.sp;const bolt=[[sx+k,-20],[sx+k*.25,H*.36],[sx+k*.62,H*.40],[sx-k*.3,H*.70],[sx+k*.05,H*.735],[sx-k*.9,H+20]];
const pts=bolt.map(p=>p.map(f1).join(' ')).join('L');
const back=R(0,0,W,H,'url(#lg)')+`<path d="M${pts}L${W+20} ${H+20}V-20z" fill="url(#rg)"/>`
 +rep(9,i=>{const x=sx+k+40+i*(W-sx)/7,h=90+150*rnd(i,4),y=H*.18+i*H*.07;return `<g opacity=".28">${R(x+17,y-50,6,h+110,RED)}${R(x,y,40,h,RED)}</g>`})
 +ln('M'+pts,34,K)+ln('M'+pts,16,'#fff');
const floorY=P.by+(tall?330:sq?330:300);
const floor=`<path d="M-20 ${floorY}H${W+20}V${H+20}H-20z" fill="${DK}"/>`+ln(`M-20 ${floorY}H${W+20}`,12,K)+(tall?[70]:[60]).map(d=>ln(`M-20 ${floorY+d}H${W+20}`,10,LIME,.9)).join('');
// the other corner: one very large red candle
const candle=(x,y,s)=>`<clipPath id="rt"><path d="M${pts}L${W+20} ${H+20}V-20z"/></clipPath><ellipse clip-path="url(#rt)" cx="${x}" cy="${y}" rx="${560*s}" ry="${640*s}" fill="url(#hot)"/>`+tr(x,y,s,5,R(-15,-500,30,980,K)+R(-7,-494,14,960,'#ff8088')+B(-190,-350,380,690,'#e5303c',26,13)+`<path d="M-160 -300V290" stroke="#ff8f96" stroke-width="20" stroke-linecap="round" opacity=".75"/>`
 +EL(-76,-108,62,50,'#fff',11)+EL(84,-108,62,50,'#fff',11)+O(-96,-104,22,K,0)+O(60,-104,22,K,0)+O(-104,-113,7,'#fff',0)+O(52,-113,7,'#fff',0)
 +L('M-160 -206L4 -140L-4 -110L-160 -160z',9,K,'#a31622')+L('M168 -206L4 -140L12 -110L168 -160z',9,K,'#a31622')
 +L('M-104 26Q0 -26 112 22Q116 96 4 100Q-106 96 -104 26z',11,K,'#3a060b')+L('M-96 24L-62 66L-34 8zM-20 4L4 54L30 4zM46 8L78 62L104 22z',5,K,'#fff'));
const cs=P.cs,bs=P.bs;const wx=h=>P.bx+(h-508)*bs,wy=h=>P.by+(h-435)*bs;
const bull=act(q=>st(q,'calm',0,{...A0,lid:0,pupil:.8,rest:'grit',blushA:.35,look:[.75,-.25],rot:-4,sweat:[[252,300,1],[300,560,1],[770,330,1]],L:{x:262,y:640,a:-60,bend:50,front:true},R:{x:800,y:560,a:-60,bend:-50,front:true}}),0,P.bx,P.by,bs,{});
const T=(x,y,z,s,c,r)=>`<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" font-family="T" font-size="${z}" text-anchor="middle" fill="${c}" stroke="${K}" stroke-width="${z*.17}" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const title=tall||sq?T(...P.t,'BULLGY','#fff',-3)+T(...P.c,'CRYPTO','#ff4a55',-3)+T(...P.vs,'VS',LIME,-3):T(430,210,210,'BULLGY','#fff',-3)+T(1480,210,210,'CRYPTO','#ff4a55',3)+T(960,590,270,'VS',LIME,-6);
const frame=(t,i)=>wrap(bgL+back+floor+`<ellipse cx="${P.bx}" cy="${floorY+10}" rx="${330*bs}" ry="26" fill="#000" opacity=".45"/>`+candle(P.cx,P.cy,cs)+bull+glove(wx(256),wy(618),1.16*bs,-62,'#3aa0ff','#bfe0ff')+glove(wx(812),wy(540),1.28*bs,-24,'#3aa0ff','#bfe0ff')
 +tr(P.cx-(tall?222:205)*cs,P.cy+(tall?-52:sq?60:150)*cs,[-1.02*cs,1.02*cs],18,glove(0,0,1,0,'#2a2f3a','#8b94a8'))+tr(P.cx+150*cs,P.cy+215*cs,[-.95*cs,.95*cs],38,glove(0,0,1,0,'#2a2f3a','#8b94a8'))+title,'',0,.3);
render(frame,.1,process.argv.slice(2));
