# python3 gap_sound.py <out.wav>   quiet on purpose: a real room, small real sounds, one soft tune
from synth import *
import os
H=os.path.dirname(os.path.abspath(__file__));V=H+'/voices/'
D=24.4;N=int(D*SR);m=np.zeros(N);vo=np.zeros(N);P=lambda t,x,g:put(m,t,x,g)
P(0,fade(noise(8.35,70,260),.1,.05),.035);P(11.05,fade(noise(13.1,70,260),.05,.02),.035)
for t in np.arange(.5,8.3,1):P(t,tick(1900),.045)
for t in (11.5,12.5,13.5,14.5,15.5):P(t,tick(1900),.06)
# pen on paper, paper put down
sc=noise(.8,1800,6500)*(.6+.4*np.sin(2*np.pi*7*T(.8)));P(.52,fade(sc,.05,.1),.13)
P(1.62,fade(noise(.35,900,7000),.03,.2),.15);P(1.93,thud(),.12)
P(2.72,sweep(260,120,.14)*np.hanning(int(.14*SR)),.2) # he swallows
P(2.6,fade(noise(.3,1200,4500),.08,.15),.05)
P(6.45,fade(noise(.45,150,700),.1,.2),.09) # her chair
# two years: days tick by, the glow goes from good to bad
wv=lambda f,d:sum(np.sin(2*np.pi*f*k*T(d))/k**2 for k in (1,2,3))
P(8.35,whoosh(.35,200,2200),.25)
for i in range(14):P(8.42+i*.168,tick(1500-50*i),.16)
for i,f in enumerate([523,587,659,587,523,466,415,392,349,311,277,262]):P(8.45+i*.19,tone(f,.4,4),.085)
P(9.2,fade(wv(73,1.85),.9,.12),.09);P(11.0,thud(),.35)
P(12.0,fade(noise(.1,300,900),.02,.05),0)
P(11.35,fade(noise(.5,500,2600),.3,.18),.035) # a breath
# the phone crosses the desk
P(15.45,fade(noise(.78,250,1500),.1,.2)*(.7+.3*np.sin(2*np.pi*11*T(.78))),.19);P(16.22,thud(),.14)
P(16.55,thud(),.3);P(16.57,fade(wv(98,.9),.02,.6),.1)
# one soft tune from here to the end
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',H+'/long-01/music/soft.mp3','-t','8','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
x=x[:int(7.0*SR)].copy();x*=.05/np.sqrt(np.mean(x**2));P(17.15,fade(x,1.0,.05),1)
# the green candle
P(23.35,tone(1319,.6,5,(1,.2,.05)),.2);P(23.43,tone(1760,.7,5,(1,.2,.05)),.18)
m[int(24.15*SR):]=0
voice(vo,V+'04b-boss.mp3',[(.25,.05,1.95,.16),(5.75,3.58,4.08,.15),(6.75,4.85,6.28,.155),(17.55,7.63,8.72,.13),(21.95,10.02,10.94,.155)])
voice(vo,V+'04b-bullgy.mp3',[(3.2,.13,2.22,.15),(11.95,3.97,5.4,.15),(19.95,6.78,7.8,.13)])
master(m,vo,sys.argv[1])
