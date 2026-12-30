// node thumb.cjs <gochi.woff2> <luckiest.woff2> <outdir>  -> f00000.jpg (1920x1080)
const Z=require('./sets.cjs');const {R,rays,act,st,tx,tr,B,L,K,RED,LIME,DARK,grid,walk,candles,cup,can,wrap,render,Z:_}=Z;
const big=(x,y,s,w,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${tx(0,0,100,w,c,{st:24})}</g>`;
render(()=>wrap(R(0,0,1920,1080,'#3a1018')+rays('#54161f',.1,620,560)+tr(980,430,1,R(0,0,940,440,DARK,'rx="26" stroke="#111" stroke-width="16"')+L('M40 80L180 60L270 130L380 110L500 230L620 210L760 350L890 400',44)+L('M40 80L180 60L270 130L380 110L500 230L620 210L760 350L890 400',26,RED))
+act(q=>st(q,'tired',0,{look:[0,.02],lid:.2,pupil:.62,rest:'wob',L:{x:210,y:830,a:95},R:{x:810,y:830,a:85}}),2.2,590,610,1.42)
+cup(1150,1040,1.7,'#ff5a3c')+can(1330,1040,1.5)+can(1450,1040,1.5)
+big(1445,250,2.6,'-$1.80','#ff4b50',-4)+big(1420,395,1.35,'per hour','#fff',-4),'',3),0.03,process.argv.slice(2));
