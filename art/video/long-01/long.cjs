// node long.cjs <gochi.woff2> <luckiest.woff2> <outdir> [t1,t2 | from-to]
const Z=require('./sets.cjs');const {R,cam,TL,caption,wrap,render}=Z;const fs=require('fs');
let SH=[];for(const p of ['part1','part2','part3','part4'])if(fs.existsSync(`${__dirname}/${p}.cjs`))SH=SH.concat(require(`./${p}.cjs`));
const HIDE=new Set(['c1','d1','e1','f1','g1']);
const frame=(t,i)=>{let k=0;while(k<SH.length-1&&t>=SH[k+1][0])k++;const [a,f]=SH[k],u=t-a;let o=f(t,u,i);if(k&&u<.14)o=`<g transform="translate(960 540) scale(${(1+.05*(1-u/.14)).toFixed(4)}) translate(-960 -540)">${o}</g>`;return wrap(o,caption(t,HIDE),i)};
if(require.main===module)render(frame,TL.end,process.argv.slice(2));
module.exports={frame,SH};
