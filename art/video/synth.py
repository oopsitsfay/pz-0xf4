# Shared sound tools: every effect is synthesised. Shorts import this.
import numpy as np,subprocess,sys,wave
SR=44100;rng=np.random.default_rng(7)
def put(b,t,x,g=1):
    i=int(t*SR);n=min(len(x),len(b)-i)
    if n>0:b[i:i+n]+=x[:n]*g
T=lambda d:np.arange(int(d*SR))/SR
def env(d,a=.005,k=5):t=T(d);return np.minimum(t/a,1)*np.exp(-k*t/d)
def band(x,lo,hi):
    f=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(f*np.exp(-np.maximum(0,(lo-q)/(lo*.3+1))**2-np.maximum(0,(q-hi)/(hi*.3))**2),len(x))
noise=lambda d,lo,hi:(lambda y:y/np.abs(y).max())(band(rng.standard_normal(int(d*SR)),lo,hi))
def sweep(a,b,d,k=1):t=T(d);f=a*(b/a)**((t/d)**k);return np.sin(2*np.pi*np.cumsum(f)/SR)
tone=lambda f,d,k=5,h=(1,.3,.1):sum(v*np.sin(2*np.pi*f*(i+1)*T(d)) for i,v in enumerate(h))*env(d,k=k)
sq=lambda f,d,k=4:np.tanh(3*np.sin(2*np.pi*f*T(d)))*env(d,k=k)
tick=lambda f=2200:noise(.03,f*.7,f*1.5)*env(.03,.001,6)
def whoosh(d,lo,hi):return noise(d,lo,hi)*np.sin(np.pi*np.linspace(0,1,int(d*SR)))**2
thud=lambda:sweep(150,42,.32,.5)*env(.32,.002,5)
def fade(x,a,b):n=len(x);t=np.arange(n)/SR;return x*np.minimum(1,t/a)*np.minimum(1,(n/SR-t)/b)

def babble(f,d,n,r=1.12): # cartoon voice for the crew
    o=np.zeros(int(d*SR))
    for i in range(n):
        x=d/n*.92;t=T(x);ff=f*r**(rng.integers(-2,4));ph=2*np.pi*np.cumsum(ff*(1+.1*np.sin(np.pi*t/x)))/SR
        y=sum(np.sin(ph*k)/k for k in range(1,14));y=band(y,500+300*(i%3),1500+500*(i%2))+.4*band(y,100,700);put(o,i*d/n,y/np.abs(y).max()*np.sin(np.pi*t/x)**.5)
    return o
def voice(vo,path,clips): # clips: (at,start,end,loudness)
    d=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',path,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768;k=int(.05*SR)
    for p,a,b,g in clips:
        x=fade(d[int(a*SR):int(b*SR)].copy(),.012,.05);rm=np.sqrt(np.convolve(x*x,np.ones(k)/k,'same'));put(vo,p,x*g/np.sqrt(np.mean(x[rm>rm.max()*.2]**2)))
def master(mix,vo,out): # music and effects dip under the voice
    k=int(.08*SR);e=np.sqrt(np.convolve(vo*vo,np.ones(k)/k,'same'));o=np.tanh((vo+mix*(1-.55*np.clip(e/.1,0,1))*.8)*1.25);o*=.89/np.abs(o).max()
    w=wave.open(out,'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
    print(' '.join('%d:%.2f'%(t,np.sqrt(np.mean(o[t*SR:(t+1)*SR]**2))) for t in range(len(o)//SR)))
