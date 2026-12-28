// node brand.cjs <gochi-hand.woff2> <outdir> : official Bullgy logo, banner and GIF frames
const {chromium}=require('playwright');const fs=require('fs');const {draw}=require('./generate.cjs');
const [,,font,out]=process.argv;
const base={eyes:'Wide',mouth:'Wobbly',hat:'Bull Horns',held:'Empty Hands',neck:'Bare',skin:'Paper',bg:'None',pattern:'Plain',blush:'Red',left:'Grab',shaking:false};
const ch=(o,n)=>'data:image/svg+xml;base64,'+Buffer.from(draw({...base,...o},n).replace('<rect x="-40" y="-130" width="1100" height="1100" fill="undefined"/>','').replace('<defs>',`<defs><style>@font-face{font-family:G;src:url(data:font/woff2;base64,${fs.readFileSync(font).toString('base64')})}text{font-family:G}</style>`)).toString('base64');
const img=(o,n,x,y,s,r=0)=>`<img src="${ch(o,n)}" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;transform:rotate(${r}deg)">`;
const css=`<style>@font-face{font-family:G;src:url(data:font/woff2;base64,${fs.readFileSync(font).toString('base64')})}body{margin:0;font-family:G;color:#111;overflow:hidden}.t{position:absolute;white-space:nowrap;line-height:1}</style>`;
const crew=[{eyes:'Monocle',hat:'Top Hat',mouth:'Cigar',held:'Money Bag',neck:'Gold Chain',left:'Down'},{eyes:'Rekt Spirals',hat:'Rain Cloud',mouth:'Screaming',held:'Red Candle',left:'Down'},{eyes:'Star Struck',hat:'HODL Cap',mouth:'Big Grin',held:'Green Candle',blush:'Green',left:'Wave'},{eyes:'Locked In',hat:'BULL Headband',mouth:'Gritted',held:'Diamond',left:'Down'}];
(async()=>{const b=await chromium.launch();const shot=async(h,w,ht,f,bg='#c8ff3d')=>{const p=await b.newPage({viewport:{width:w,height:ht}});await p.setContent(css+`<style>body{background:${bg}}</style>`+h);await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));await p.screenshot({path:out+'/'+f,omitBackground:bg=='transparent'});await p.close()};
await Promise.all([
 shot(img({},3,45,35,930),1000,1000,'pfp.png'),
 shot(img({},3,0,0,1500),1500,1500,'bullgy.png','transparent'),
 shot(`<div class="t" style="left:64px;top:96px;font-size:225px">Bullgy</div><div class="t" style="left:78px;top:322px;font-size:38px">eyes wide. hands shaking. still bullish.</div>`+img(crew[1],5,1240,0,245,3)+img(crew[0],7,690,0,245,-3)+img(crew[2],9,1240,250,245,3)+img(crew[3],11,690,250,245,-3)+img({},3,890,55,400),1500,500,'banner.png'),
 ...[3,8,11,17,23,31].map((s,i)=>shot(img({},s,25+[0,7,-6,5,-7,3][i],20+[0,-5,4,6,-3,-6][i],560),600,600,`f${i}.png`))]);await b.close()})();
