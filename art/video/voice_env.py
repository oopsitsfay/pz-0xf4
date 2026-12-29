# python3 voice_env.py out.json name=file.mp3:start-end,start-end ...   loudness per frame (30 fps), drives the mouths
import subprocess,json,sys,numpy as np
o={}
for a in sys.argv[2:]:
    name,r=a.split('=');f,segs=r.split(':')
    d=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','24000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(float);n=800
    e=np.sqrt([np.mean(d[i:i+n]**2) for i in range(0,len(d)-n+1,n)]);y=np.zeros(len(e))
    for s in segs.split(','):
        i,j=[int(float(x)*30) for x in s.split('-')];y[i:j]=np.minimum(1,e[i:j]/np.percentile(e[i:j],93))**.75
    y=.25*np.roll(y,1)+.6*y+.15*np.roll(y,-1);y[y<.12]=0;o[name]=[round(float(v),3) for v in y]
json.dump(o,open(sys.argv[1],'w'))
