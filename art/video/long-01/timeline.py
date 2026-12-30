# script.txt + word times -> timeline.json (where every line, word and mouth shape sits in the video)
import json,re,subprocess,numpy as np
W=json.load(open('voices/words.json'));FILE={'S':'boss','C':'mum','T':'monty','G':'topp','M':'march'}
# extra silence before a line (seconds); default .28 inside a scene
PRE=dict(a1=1.6,a2=.55,a3=.45,a4=.5,b1=4.6,b2=.4,b4=.35,b5=.2,b7=.7,b8=.9,b9=.7,b10=.9,c1=3.0,c4=.45,c5=.5,c6=.5,c7=.9,d1=3.0,d2=1.1,d3=.45,d4=.5,d5=.4,d6=.45,d7=.6,d8=.8,d9=.7,
 e1=3.0,e2=.5,e3=.7,e4=.45,e5=.6,e6=.6,e7=.8,f1=3.0,f2=.5,f4=.7,f5=.6,f6=1.1,f7=2.3,f8=.9,g1=3.0,g2=.6,g3=.6,g5=.8,h1=1.8,h2=.6,h3=.6,h4=.8,h5=.8,h6=.9,i1=1.4,i2=.5,i3=1.2,i4=.9,i5=.8,i6=.9,i7=1.0,i8=.8,
 j1=1.5,j2=.9,j3=1.0,j4=.7,j5=1.4,k1=1.6,k2=.5,k3=.8,k4=.6,k5=1.0,l1=1.2,l2=.6,l3=1.1,l4=1.1,m1=1.4,m2=.5,m3=.5,m4=1.0,m5=.9,m6=.9,m7=1.2,m8=2.4)
TAIL=11.0;norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
lines=[];g=None;pos={}
for l in open('script.txt'):
    l=l.rstrip('\n')
    if l.startswith('== '):g=l[3:]
    elif '|' in l and l[0]!='#':
        i,w,t=l.split('|',2);f=g if w=='B' else FILE[w];ws=W[f];p=pos.get(f,0);out=[]
        for tok in re.sub(r'\[.*?\]','',t).split():
            if not norm(tok):continue
            while True: # skip tag words and spacing entries
                x=ws[p];p+=1
                if norm(x['text'])==norm(tok):break
                if p>=len(ws):raise SystemExit(f'lost {tok} in {i}')
            out.append([tok,x['start'],x['end']])
        pos[f]=p;lines.append(dict(id=i,who=w,file=f,words=out))
def pcm(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'voices/{f}.mp3','-ac','1','-ar','24000','-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
A={l['file']:pcm(l['file']) for l in lines};t=0
for l in lines:l['raw']=l['words']
for k,l in enumerate(lines):
    x=A[l['file']];s=l['words'][0][1];e=l['words'][-1][2];same=[m for m in lines if m['file']==l['file']];j=same.index(l)
    lo=(same[j-1]['raw'][-1][2]+s)/2 if j else 0;hi=(same[j+1]['raw'][0][1]+e)/2 if j<len(same)-1 else len(x)/24000
    l['a']=round(max(lo,s-.12),3);l['b']=round(min(hi,e+.3),3);t+=PRE.get(l['id'],.28);l['t']=round(t,3);l['e']=round(t+l['b']-l['a'],3)
    l['words']=[[w,round(t+a-l['a'],3),round(t+b-l['a'],3)] for w,a,b in l['words']];t=l['e']
END=round(t+TAIL,2);env={}
for l in lines:
    x=A[l['file']];n=800;q=[np.sqrt(np.mean(x[i:i+n]**2)) for i in range(0,len(x)-n+1,n)];p=np.percentile([v for v in q if v>.006],93)
    v=env.setdefault(l['who'],np.zeros(int(END*30)+2))
    for i in range(int(l['t']*30),int(l['e']*30)+1):
        k=int((i/30-l['t']+l['a'])*24000)
        if 0<=k<len(x)-n:v[i]=max(v[i],min(1,np.sqrt(np.mean(x[k:k+n]**2))/p)**.75)
for w,v in env.items():y=.25*np.roll(v,1)+.6*v+.15*np.roll(v,-1);y[y<.12]=0;env[w]=[round(float(z),2) for z in y]
for l in lines:del l['raw']
json.dump(dict(end=END,lines=lines,env=env),open('timeline.json','w'),separators=(',',':'))
for l in lines:print(l['id'],l['t'],l['e'],' '.join(w[0] for w in l['words'])[:50])
print('END',END)
