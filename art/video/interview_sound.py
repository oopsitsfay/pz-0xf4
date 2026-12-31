# python3 interview_sound.py <out.wav>
from synth import *
import os
V=os.path.dirname(os.path.abspath(__file__))+'/voices/';L1=os.path.dirname(os.path.abspath(__file__))+'/long-01/voices/'
N=int(25*SR);m=np.zeros(N);vo=np.zeros(N);P=lambda t,x,g:put(m,t,x,g)
wh=lambda t,g=.3:P(t,whoosh(.24,500,4200),g)
tk=lambda t,g:(P(t,tick(2400),g),P(t+.5,tick(1900),g*.8))
# the office: air con, one clock, a heart that speeds up
P(0,fade(noise(3.3,90,320),.05,.1),.035)
tk(.6,.12);tk(1.6,.14);tk(2.6,.16)
for i,t in enumerate([1.5,1.95,2.35,2.7,3.0,3.2]):P(t,thud(),.16+.05*i);P(t+.12,thud(),.1+.03*i)
P(.77,tone(900,.05,6),.06);P(2.74,tone(900,.05,6),.06)
P(3.15,sweep(160,1500,.5,1.8)*np.linspace(0,1,int(.5*SR))**1.5,.16);P(3.2,whoosh(.5,300,5000),.4);P(3.7,thud(),.6)
# in his head: panicky bass, little feet, a moth
B=.17
for i in range(int((6.35-3.75)/B)):
    t=3.75+i*B;P(t,sq([147,147,220,147,139,139,208,139][i%8],.14),.075);P(t,noise(.05,2500,8000)*env(.05,.001),.05)
    P(t+.05,tone(300 if i%2 else 260,.05,6),.1)
P(3.9,fade(noise(2.4,1800,3200)*np.abs(np.sin(2*np.pi*19*T(2.4))),.2,.2),.018)
# drawers: slide, clunk, wrong-answer honk
for t in (6.36,7.82,9.06):
    P(t,fade(noise(.24,300,2600)*(.6+.4*np.sin(2*np.pi*40*T(.24))),.03,.05),.34);P(t+.2,thud(),.6);P(t+.2,noise(.08,900,5000)*env(.08,.001),.25)
for i,f in enumerate([523,659,784,659,880,784]):P(6.62+i*.11,tone(f,.22,4),.1)
for t in (7.45,8.92):P(t,sq(110,.2,2),.09)
for i in range(6):P(7.98+i*.055,tick(2600),.14)
P(8.32,tone(1319,.1,5),.1)
# the waiter: restaurant bell, happy tune, then his soul leaves
P(9.42,tone(1568,.7,5,(1,.2,.05)),.12);P(9.5,babble(330,.32,4),.12);P(9.9,babble(520,.26,2,1.2),.17)
P(9.95,noise(.3,600,3500)*np.sin(2*np.pi*np.cumsum(9+20*np.linspace(1,0,int(.3*SR)))/SR)*env(.3,.01,2),.26)
P(10.05,fade(sum(np.sin(2*np.pi*f*T(2.2)*(1+.004*np.sin(2*np.pi*5*T(2.2)))) for f in (131,139,196))/3,.3,.3),.09)
P(12.05,whoosh(.35,300,4200),.35)
# silence. that is the joke
P(12.25,fade(noise(9,90,320),.05,.2),.03)
tk(12.3,.3);P(12.95,tone(620,.04,6),.05)
for t in (14.4,15.4,17.2):P(t,tick(2300),.14)
P(13.05,sweep(330,250,.22)*np.hanning(int(.22*SR)),.1)
P(14.5,sweep(420,300,.16)*np.hanning(int(.16*SR)),.1);P(15.5,sweep(300,240,.16)*np.hanning(int(.16*SR)),.07)
P(17.95,fade(band(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(T(.4),[0,.4],[210,340]))/SR)),500,2600),.05,.08),.07)
P(18.35,thud(),.35)
for t in (18.3,18.45,18.6):P(t,tone(240,.05,6),.1)
P(21.02,fade(noise(.2,1800,5200)*(.55+.45*np.sin(2*np.pi*27*T(.2))),.04,.06),.14)
# angels for March
for i,f in enumerate([523,659,784,1047]):P(21.25+i*.03,fade(sum(np.sin(2*np.pi*f*T(1.45)*k)/k**2 for k in (1,2,3)),.06,.6),.05)
P(21.45,noise(.5,4000,11000)*env(.5,.002,5),.1);P(21.55,thud(),.7);P(21.57,noise(.2,900,7000)*env(.2,.001),.2)
# badge
wh(22.85,.35);P(23.15,thud(),1);P(23.15,noise(.12,700,6000)*env(.12,.001),.5)
P(23.3,sweep(300,220,.3)*np.exp(-6*T(.3))*np.sin(2*np.pi*13*T(.3)),.14)
P(24.02,fade(noise(.26,1800,5200)*(.55+.45*np.sin(2*np.pi*27*T(.26))),.05,.08),.16)
for i,f in enumerate([392,370,349]):P(23.95+i*.2,sq(f/2,.18 if i<2 else .5,3),.08)
voice(vo,L1+'boss.mp3',[(.15,3.1,6.3,.16)])
hd=np.zeros(N);voice(hd,V+'04-bullgy-head.mp3',[(3.95,.2,2.4,.15),(6.95,3.15,3.9,.17),(8.4,4.2,4.75,.18),(10.15,5.3,7.1,.17)])
vo+=hd
for d,g in ((.09,.3),(.19,.18),(.31,.1)):k=int(d*SR);vo[k:]+=hd[:-k]*g # his head is an empty room
voice(vo,V+'04-bullgy-chair.mp3',[(13.75,.65,1.25,.14),(14.65,1.55,2.45,.15),(15.75,2.9,4.8,.15)])
voice(vo,V+'04-march-coffee.mp3',[(18.75,.05,.55,.16),(19.4,.95,2.8,.17)])
voice(vo,V+'04-boss-hired.mp3',[(21.5,1.45,2.7,.17)])
master(m,vo,sys.argv[1])
