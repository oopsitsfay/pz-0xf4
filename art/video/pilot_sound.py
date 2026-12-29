# All effects and music are synthesised here. python3 pilot_sound.py <voice.mp3> <out.wav>
import numpy as np,subprocess,sys,wave
SR=44100;N=int(18*SR);mix=np.zeros(N);vo=np.zeros(N);rng=np.random.default_rng(7)
T=lambda d:np.arange(int(d*SR))/SR
def put(b,t,x,g=1):
    i=int(t*SR);n=min(len(x),N-i)
    if n>0:b[i:i+n]+=x[:n]*g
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
# night room: hum, crickets, clock
put(mix,0,fade(noise(7.9,60,220),1,.4),.05)
for t in np.arange(2.8,7.5,.62):
    for j in range(3):put(mix,t+j*.045,np.sin(2*np.pi*4300*T(.03))*np.hanning(int(.03*SR)),.022)
for i,t in enumerate(np.arange(2.75,5,.5)):put(mix,t,tick(2600 if i%2 else 1900),.16)
for t in np.arange(5.15,5.78,.07):put(mix,t,tick(2900),.22)
for t,g in [(5.98,.1),(6.35,.13),(6.7,.15),(7.0,.17),(7.25,.2),(7.45,.22)]: # heartbeat
    put(mix,t,thud(),g*1.6);put(mix,t+.12,thud(),g)
# eyes open, blinks, light flicker
for t in [.2,.24]:put(mix,t,sweep(500,1100,.07)*env(.07),.22)
for t in [1.7,2.98,4.78,7.18,10.04]:put(mix,t,tick(900),.18)
for t in [2.6,2.72,2.86]:put(mix,t,noise(.05,1500,7000)*env(.05,.001),.16)
for t in [2.4,3.66,6.15]:put(mix,t,whoosh(.16,500,2200),.13)
put(mix,4.98,whoosh(.26,400,3500),.4);put(mix,5.68,whoosh(.28,500,4500),.42)
rat=noise(.9,2500,6500)*(.5+.5*np.sign(np.sin(2*np.pi*11*T(.9))));put(mix,6.85,fade(rat,.1,.1),.05) # hands rattling
# sunrise
put(mix,7.45,whoosh(1.1,200,1400),.2)
for i,f in enumerate([262,330,392,523]):put(mix,7.85+i*.13,tone(f,1.2,4),.1)
for t in [8.5,8.95,10.75]:
    for j in range(3):put(mix,t+j*.09,sweep(3000+300*j,4200,.06)*np.hanning(int(.06*SR)),.05)
for t in [6.18,8.23,8.53]:put(mix,t,tone(620,.09,6,(1,.5,.4)),.22);put(mix,t+.21,tone(700,.06,6),.09)
sl=noise(.34,1800,5200)*(.55+.45*np.sin(2*np.pi*27*T(.34)));put(mix,8.72,fade(sl,.1,.08),.13);put(mix,9.18,sweep(260,130,.1)*env(.1),.2)
put(mix,9.22,whoosh(.14,600,3000),.25);put(mix,10.0,whoosh(.14,600,3000),.22)
for i,f in enumerate([220,208,196]):put(mix,9.32+i*.0,sq(f,.12)*.3,.12)
# phone: anxious buzz, then the tiniest ding
bz=np.sign(np.sin(2*np.pi*92*T(.75)))*(.6+.4*np.sin(2*np.pi*9*T(.75)));put(mix,11.38,fade(band(bz,80,900),.05,.03),.07)
put(mix,11.35,whoosh(.16,500,3000),.25)
put(mix,12.22,tone(1568,.7,5,(1,.2,.05)),.32);put(mix,12.3,tone(2093,.8,5,(1,.2,.05)),.26)
# eyes turn to stars, riser
for i in range(6):put(mix,13.08+i*.05,tone(1047*2**(i*2/12),.2,5),.09)
r=sweep(110,900,.62,1.6)*np.linspace(0,1,int(.62*SR))**2+.8*noise(.62,700,6000)*np.linspace(0,1,int(.62*SR))**3;put(mix,13.1,fade(r,.02,.012),.3)
# party: boom, confetti, bouncing chip tune (bounce every .44 s)
put(mix,13.75,thud(),.8);put(mix,13.75,noise(.5,800,9000)*env(.5,.001,7),.4)
B=.22
for i in range(8):
    t=13.75+i*B
    if t>15.42:break
    put(mix,t,thud() if i%2==0 else noise(.09,1500,8000)*env(.09,.001),.42 if i%2==0 else .16)
    put(mix,t,sq([131,131,175,175,196,196,262,262][i],.2),.12)
    for j in range(2):put(mix,t+j*B/2,sq([523,659,784,1047,698,880,1047,1397,784,988,1175,1568,1047,1319,1568,2093][i*2+j],.13),.1)
# fall, flop, morning lullaby
put(mix,15.46,sweep(1900,380,.25)*np.hanning(int(.25*SR))**.4,.13);put(mix,15.7,thud(),.75);put(mix,15.7,noise(.3,200,1500)*env(.3,.002),.35)
for j in range(4):put(mix,15.76+j*.1,sweep(300+60*j,520,.07)*env(.07),.11-.022*j)
for t in [15.98]:
    for j in range(3):put(mix,t+j*.03,tone(640+40*j,.06,6),.13)
for i,f in enumerate([1047,784,659,523]):put(mix,16.35+i*.33,tone(f,.9,5,(1,.15,.05)),.09)
put(mix,17.35,sweep(700,120,.4)*np.hanning(int(.4*SR)),.13)
# voice
d=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
for (p,a,b),g in zip([[.55,.05,2.1],[3.75,2.15,3.55],[6.1,3.6,4.6],[9.15,4.68,6.7],[13.72,6.74,8.1],[15.95,8.5,9.84]],[.13,.14,.16,.17,.21,.15]):
    x=fade(d[int(a*SR):int(b*SR)].copy(),.012,.05);k=int(.05*SR);rm=np.sqrt(np.convolve(x*x,np.ones(k)/k,'same'));x*=g/np.sqrt(np.mean(x[rm>rm.max()*.2]**2));put(vo,p,x)
k=int(.08*SR);e=np.sqrt(np.convolve(vo*vo,np.ones(k)/k,'same'));mix*=1-.5*np.clip(e/.1,0,1)
o=np.tanh((vo+mix*.8)*1.25);o*=.89/np.abs(o).max()
w=wave.open(sys.argv[2],'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
for t in range(0,18):print(t,round(float(np.sqrt(np.mean(o[t*SR:(t+1)*SR]**2))),3),end=' | ')
