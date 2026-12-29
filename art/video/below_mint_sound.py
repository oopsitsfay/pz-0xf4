# python3 below_mint_sound.py <out.wav>
from synth import *
import os
V=os.path.dirname(os.path.abspath(__file__))+'/voices/'
END=22.1;N=int(END*SR);m=np.zeros(N);vo=np.zeros(N);P=lambda t,x,g:put(m,t,x,g)
wh=lambda t,g=.32:P(t,whoosh(.24,500,4200),g)
def sting(t,notes,g=.12,d=.5):
    for i,f in enumerate(notes):P(t+i*.09,tone(f,d,5),g)
# minted: sparkle, bouncy tune that loses a note each time the floor drops
P(0,thud(),.5);sting(.02,[784,988,1175,1568],.13)
B=.2275
for i in range(int(5.2/B)):
    t=.1+i*B;st=0 if t<1.95 else 1 if t<3.45 else 2;k=[1,.944,.841][st]
    P(t,sq([131,196,165,196,175,220,196,247][i%8]*k,.17),.07)
    if i%2:P(t,noise(.06,3000,9000)*env(.06,.001),.07)
for t in (1.95,3.45):wh(t-.08);P(t,thud(),.55);P(t+.02,sq(311,.12,2),.1);P(t+.14,sq(233,.3,3),.1)
# night: only a clock and a tap
wh(5.2,.2);P(5.3,fade(noise(2,150,420),.3,.3),.03)
for i,t in enumerate(np.arange(5.4,7.0,.4)):P(t,tick(1700 if i%2 else 1300),.12)
P(7.05,thud(),.35);P(7.07,tone(988,.3,5),.16)
# stairs: every hop is a lower note, faster and faster
SC=[784,740,659,587,554,494,440,392,370,330,294,277]
P(7.4,sweep(300,900,.2)*np.hanning(int(.2*SR)),.12)
for k in range(1,25):
    t=7.75+3.75*(k/24)**.62;f=SC[k//2%12] if k<24 else 131
    f=1046*(131/1046)**(k/24);P(t,sweep(f*.8,f*1.5,.11)*np.hanning(int(.11*SR)),.15 if k%2 else .2);P(t+.08,sq(f/2,.12,4),.08);P(t+.1,thud(),.16+.008*k)
dr=noise(4,60,180)*np.linspace(0,1,int(4*SR))**2;P(7.8,fade(dr,.1,.02),.14)
# sold: silence, one bell, birds
P(11.95,thud(),.7);P(11.95,tone(1319,1.2,4),.18);P(12.03,tone(1760,1.2,4),.14)
for t in (12.6,12.75,13.5,13.62):P(t,sweep(2600,3400,.07)*np.hanning(int(.07*SR)),.05)
for i,f in enumerate([392,494,587]):P(12.0+.0*i,fade(tone(f,1.9,1.2,(1,.1)),.2,.6),.05)
# the bar
wh(13.92,.28);mu=fade(noise(3.3,180,600)*(.6+.4*np.sin(2*np.pi*3.1*T(3.3))),.2,.1);P(14,mu,.03)
P(14.98,sweep(900,500,.09)*env(.09),.08);P(16.1,whoosh(.3,600,3000),.2);P(16.45,tone(330,.25,5),.2);P(16.62,thud(),.35)
for t in (16.85,17.05):P(t,tick(1500),.12)
# the floor is 400
P(17.42,thud(),.7);sting(17.42,[1047,1319,1568,2093],.15,.7);P(17.5,noise(.4,2500,9000)*env(.4,.002,6),.14)
P(17.62,babble(430,.5,2,1.05),.12);P(17.66,babble(300,.5,2,1.05),.12);P(18.0,sweep(620,180,.6)*np.hanning(int(.6*SR)),.13)
# March: lazy lounge bass
wh(18.68,.26)
for i,f in enumerate([98,147,123,147,110,165,98]):P(18.8+i*.42,tone(f,.4,4,(1,.4,.1)),.16);P(18.8+i*.42+.21,noise(.05,4000,10000)*env(.05,.001),.05)
P(18.85,tone(1175,.12,5),.08);P(18.95,tone(1480,.2,5),.08);P(21.5,sweep(700,160,.45)*np.hanning(int(.45*SR)),.14)
voice(vo,V+'03-bullgy.mp3',[(.2,.05,1.7,.16),(2.1,2.35,3.6,.16),(3.55,4.15,5.9,.16),(5.4,6.4,8.3,.15),(12.05,8.85,10.55,.13),(14.3,11.1,12.7,.18)])
voice(vo,V+'03-march.mp3',[(19.2,.12,.95,.16),(20.2,1.84,3.05,.17)])
master(m,vo,sys.argv[1])
