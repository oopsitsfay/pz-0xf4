# python3 gap_sound.py <out.wav>   quiet on purpose: a real room, small real sounds, one soft tune
from synth import *
import os
H=os.path.dirname(os.path.abspath(__file__));V=H+'/voices/'
D=61.8;N=int(D*SR);m=np.zeros(N);vo=np.zeros(N);
# same clock as gap.cjs: the office sounds keep their old times, O() moves them to where they sit now
O=lambda t:t if t<8.35 else t+12.05 if t<11.05 else t+16.55 if t<17.4 else t+18.75
Q=lambda t,x,g:put(m,t,x,g)
P=lambda t,x,g:Q(O(t),x,g)
P(0,fade(noise(8.35,70,260),.1,.05),.035);P(11.05,fade(noise(15.1,70,260),.05,.02),.035)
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
# the green candle
P(23.35,tone(1319,.6,5,(1,.2,.05)),.2);P(23.43,tone(1760,.7,5,(1,.2,.05)),.18)

# the sandwich shop
Q(8.35,fade(noise(5.25,200,900),.15,.1),.03)
for t,f in ((8.6,1047),(9.2,1175),(9.8,1319),(10.3,1568)):Q(t,tone(f,.35,7),.07)
Q(10.95,fade(noise(.25,1200,7000),.02,.15),.13)          # calendar page
Q(11.45,whoosh(.35,300,2600),.13);Q(11.85,thud(),.22)    # cap off, cap down
Q(12.2,tick(1500),.3);Q(12.28,tone(1568,.5,6),.07)       # glasses on
for t in np.arange(12.8,13.55,.35):Q(t,thud(),.1)
# dinner with mum
Q(13.6,fade(noise(3.6,120,500),.1,.05),.025)
for k in range(5):Q(14.93+k/2.6,fade(noise(.05,900,5200),.002,.04),.3) if 14.93+k/2.6<16.5 else 0
Q(14.95,tone(880,.5,5),.06)
# friday
Q(17.2,fade(noise(3.2,120,500),.1,.05),.025)
Q(17.5,fade(sweep(330,80,1.85),.3,.08),.1)
for i in range(9):Q(17.55+i*.2,tick(1300-90*i),.16)
Q(19.37,sweep(900,300,.18)*np.hanning(int(.18*SR)),.2);Q(19.53,tick(700),.35)
# her calls
Q(23.1,fade(noise(4.5,60,220),.05,.1),.035)
for c in (23.75,25.0,26.25):
    d=.7 if c<26 else .1;t=T(d);Q(c,fade(sum(np.sin(2*np.pi*148*k*t)/k for k in (1,2,3,4))*(.6+.4*np.sign(np.sin(2*np.pi*23*t))),.02,.03),.11)
Q(23.1,fade(sum(np.sin(2*np.pi*148*k*T(.1))/k for k in (1,2,3)),.02,.03),.1)
Q(26.45,whoosh(.35,200,1500),.12);Q(26.84,thud(),.42)
# she says it
Q(33.95,fade(noise(2.2,70,260),.1,.05),.03)
# walking home, the call
def steps(a,b):
    for t in np.arange(a,b,1/3):Q(t,thud(),.085);Q(t,fade(noise(.05,500,2200),.005,.03),.05)
for a,d in ((42.8,4.5),(50.6,3.6),(58.05,3.6)):Q(a,fade(noise(d,90,500),.2,.15),.05)
steps(43.0,47.2);steps(58.2,61.4)
Q(42.95,fade(np.sin(2*np.pi*400*T(.8))+np.sin(2*np.pi*450*T(.8)),.02,.03),.05);Q(44.0,tick(900),.2)
for a,d in ((47.3,3.3),(54.2,3.85)):Q(a,fade(noise(d,120,500),.1,.1),.025)
for t in np.arange(47.6,50.5,1):Q(t,tick(1700),.06)
for t in np.arange(54.5,58,1):Q(t,tick(1700),.06)
for t in (52.05,52.95):Q(t,tick(1200),.04)
Q(55.95,fade(noise(.58,500,3200),.08,.12),.1);Q(56.52,tone(1900,.25,14),.06);Q(56.52,thud(),.12)
Q(59.1,tone(1319,.6,5,(1,.2,.05)),.17);Q(59.18,tone(1760,.7,5,(1,.2,.05)),.15);Q(60.6,tick(600),.2)
# music: a light tune while he is winning, gone when it is friday, back when she trusts him
def song(f,ss,a,b,l,fi,fo):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(ss),'-i',H+'/long-01/music/'+f,'-t',str(b-a),'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
    x=x.copy();x*=l/np.sqrt(np.mean(x**2));Q(a,fade(x,fi,fo),1)
song('comedy.mp3',0,8.4,17.5,.045,.15,.35)
song('soft.mp3',0,33.7,61.7,.045,1.2,1.0)
voice(vo,V+'04b-boss.mp3',[(.25,.05,1.95,.16),(5.75,3.58,4.08,.15),(6.75,4.85,6.28,.155),(36.3,7.63,8.72,.14),(40.7,10.02,10.94,.155)])
voice(vo,V+'04b-bullgy.mp3',[(3.2,.13,2.22,.15),(28.5,3.97,5.4,.15),(38.7,6.78,7.8,.14)])
voice(vo,V+'04c-story.mp3',[(8.7,.2,1.72,.15),(10.85,2.44,4.15,.15),(14.05,5.05,6.85,.15),(18.25,8.15,9.2,.14),(23.5,10.4,11.1,.14),(24.55,11.47,13.24,.14)])
voice(vo,V+'04c-nob.mp3',[(34.55,.05,1.75,.13)])
voice(vo,V+'04c-call.mp3',[(44.3,.3,1.37,.14),(45.95,2.4,3.38,.15),(51.35,4.83,6.9,.14)])
voice(vo,V+'04c-mum.mp3',[(47.6,.05,2.72,.15),(54.8,3.7,5.14,.145),(56.7,5.76,6.9,.15)])
master(m,vo,sys.argv[1])
