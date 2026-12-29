# python3 loading_sound.py <out.wav>
from synth import *
import os
V=os.path.dirname(os.path.abspath(__file__))+'/voices/'
N=int(20.4*SR);m=np.zeros(N);vo=np.zeros(N);P=lambda t,x,g:put(m,t,x,g)
wh=lambda t,g=.35:P(t,whoosh(.24,500,4200),g)
ding=lambda t,f=1568,g=.2:(P(t,tone(f,.6,5,(1,.2,.05)),g),P(t+.07,tone(f*4/3,.6,5,(1,.2,.05)),g*.8))
# bar: low chatter, sizzle
murm=fade(noise(20.3,180,600)*(.6+.4*np.sin(2*np.pi*3.1*T(20.3))*np.sin(2*np.pi*.7*T(20.3))),.3,.5);murm[int(1.6*SR):int(3.5*SR)]*=.0;murm[int(10.4*SR):]*=.25;P(0,murm,.035)
P(0,whoosh(.3,300,1500),.2);P(.98,sweep(500,1000,.08)*env(.08),.16)
# montage: tap tap tap, page flips, one bouncy bass line
for i in range(4):
    t=1.65+i*.4625;P(t-.03,noise(.12,900,6000)*env(.12,.004,4),.4);P(t,thud(),.35);P(t,sq([131,147,165,196][i],.2),.11);P(t+.23,sq([196,220,247,294][i],.18),.09)
for t in np.arange(1.75,3.5,1/5.2):P(t,tick(1500),.2);P(t+.01,tone(880,.06,6),.05)
P(2.2,noise(.16,900,6500)*env(.16,.02,5),.28)
for i,f in enumerate([523,523,587,523]):P(2.6+i*.1,tone(f,.2,5),.09)
# countdown, then every phone at once
for t in (3.5,3.98):P(t,tone(740,.12,5),.16)
P(3.6,fade(sweep(140,760,.88,1.5)*np.linspace(0,1,int(.88*SR))**2,.02,.01),.17)
P(4.5,thud(),.8);P(4.5,noise(.4,900,9000)*env(.4,.001,7),.28)
for i,f in enumerate([1047,1319,1568,2093,1175,1760]):ding(4.52+i*.06,f,.09)
P(4.62,babble(420,.42,4),.14);P(4.6,babble(270,.42,3),.11)
# the reveals: each number lands higher
for t in (5.03,5.85,6.76,7.78):wh(t)
for i,(t,n) in enumerate([(5.36,392),(6.2,494),(7.4,587),(8.12,784)]):
    P(t,thud(),.6)
    for q in (1,1.25,1.5):P(t,tone(n*q,.7,4),.09)
    P(t,noise(.25,2500,9000)*env(.25,.001),.12)
P(5.44,babble(300,.4,4),.17);P(6.24,babble(640,.5,5,1.18),.16)
for i in range(3):P(6.12+i*.3125,sweep(260,620,.16)*np.hanning(int(.16*SR)),.13)
P(7.62,babble(120,.16,1),.2)
sl=noise(.26,1800,5200)*(.55+.45*np.sin(2*np.pi*27*T(.26)));P(7.92,fade(sl,.05,.08),.14)
B=.2275
for i in range(int((10.2-5.05)/B)):
    t=5.05+i*B;g=1 if t<7.0 or t>8.05 else .35
    if t>8.3:g=.4
    P(t,sq([131,196,165,196,175,220,196,247][i%8],.18),.08*g)
    if i%2:P(t,noise(.06,3000,9000)*env(.06,.001),.08*g)
# record scratch: everyone looks at Bullgy
sc=noise(.34,600,3500)*np.sin(2*np.pi*np.cumsum(9+20*np.linspace(1,0,int(.34*SR)))/SR);P(10.42,fade(sc,.01,.05),.3)
for t in (10.8,11.0,11.2):P(t,tone(620,.05,6),.1)
# his phone
wh(11.36,.22)
for t in np.arange(11.5,11.95,.09):P(t,tone(1175,.05,6),.07)
P(11.98,tone(330,.3,5),.28);P(11.98,thud(),.3)
for t in np.arange(12.1,12.6,.25):P(t,tick(1900),.14)
horn=np.tanh(2*np.sin(2*np.pi*np.cumsum(np.interp(T(.75),[0,.12,.5,.75],[330,392,370,190]))/SR));P(12.62,fade(band(horn,250,2400),.02,.25)*np.interp(T(.75),[0,.5,.75],[1,.8,.2]),.17)
P(12.62,noise(.12,1500,8000)*env(.12,.001),.12)
# friends lean in, he heats up
P(13.72,sweep(1400,500,.12)*env(.12),.1)
for t,f in ((14.6,300),(14.98,360),(15.45,240)):P(t,sweep(f,f*2.2,.16)*np.hanning(int(.16*SR)),.24);P(t,whoosh(.18,400,2000),.16)
P(15.62,babble(430,.3,2),.07)
for i,t in enumerate([14.7,15.25,15.72,16.12,16.45,16.75,17.0,17.25,17.45,17.65,17.85]):P(t,thud(),.16+.014*i)
kt=sweep(700,2300,1.35,1.4)*(1+.0*T(1.35))+.5*noise(1.35,2500,7000);P(16.68,kt*np.linspace(0,1,len(kt))**1.8*np.minimum(1,(1.35-T(1.35))/.02),.13)
# claim: the fee is bigger than the airdrop
wh(17.98,.25);P(18.42,tone(247,.35,5,(1,.5,.3)),.28);P(18.52,tone(208,.4,5,(1,.5,.3)),.26)
P(19.02,tone(180,.08,6),.4);P(19.05,tick(1300),.35)
P(19.2,tone(1319,.1,4),.14);P(19.27,tone(1760,.3,5),.14)
for i,f in enumerate([392,370,349,262]):P(19.42+i*.17,sq(f,.17 if i<3 else .5,2 if i<3 else 4),.1)
voice(vo,V+'02-bullgy.mp3',[(.3,.05,1.5,.14),(1.75,1.55,3.3,.15),(3.55,3.35,4.25,.17),(13.75,5.55,6.65,.17),(16.35,7.75,9.15,.17)])
voice(vo,V+'02-march.mp3',[(8.35,.05,2.1,.17)])
master(m,vo,sys.argv[1])
