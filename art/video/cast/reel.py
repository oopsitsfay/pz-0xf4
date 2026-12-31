# python3 reel.py -> reel.json + reel.wav : one line per character, cast voices first, then the A/B options
import sys,json,os,numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/..')
import subprocess
SR=44100;L=H+'/../long-01/voices/'
C=[('bullgy','',L+'M.mp3',27.96,30.84,"and tomorrow, i've got a job interview."),('march','',L+'march.mp3',.088,1.6,'is that still on?'),('topp','',L+'topp.mp3',.04,1.28,'you want the egg?'),('monty','',L+'monty.mp3',.04,3.92,'rule number one, dear boy. never be poor.'),('mum','',L+'mum.mp3',.2,3.18,'so, sweetheart. what do you sell?'),('boss','',L+'boss.mp3',3.16,6.32,'so. where do you see yourself in five years?')]
T=dict(wick="okay, look at the toast. that's a head. those are the shoulders. we're going up.",soon="we're going to the beach! i already bought the hat! wait. who booked it?",stone="no. ... i still have the sofa. it's a good sofa.",barnaby="hello. sorry. i'm the bear. everybody always leaves when i say that.")
for w in T:
    for k in 'ab':C.append((w,k,f'{H}/{w}-{k}.mp3',0,99,T[w]))
o=[];t=.4;buf=[]
for w,k,f,a,b,tx in C:
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
    x=x[int(a*SR):int(b*SR)].copy();n=SR//30;r=np.array([np.sqrt(np.mean(x[i:i+n]**2)) for i in range(0,len(x)-n,n)]);loud=r[r>r.max()*.2];x*=.14/np.sqrt(np.mean(loud**2))
    e=np.minimum(1,r/np.percentile(loud,93))**.75;e[e<.12]=0;q=300;x[:q]*=np.linspace(0,1,q);x[-q:]*=np.linspace(1,0,q)
    s=t;t+=.55;o.append(dict(who=w,opt=k,s=s,t=t,e=t+len(x)/SR,text=tx,env=[round(float(v),2) for v in e]));buf.append((t,x));t+=len(x)/SR+.55
y=np.zeros(int((t+.4)*SR))
for a,x in buf:i=int(a*SR);y[i:i+len(x)]+=x
import wave;w=wave.open(sys.argv[1],'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((np.tanh(y*1.2)*32000).astype('<i2').tobytes())
json.dump(dict(end=t+.4,c=o),open(H+'/reel.json','w'));print(t,[(c['who']+c['opt'],round(c['t'],1)) for c in o])
