# python3 sound.py <out.wav>  voices + music + synthesised effects, all placed by the word times in timeline.json
import os,sys,json,subprocess
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/..')
import synth
from scipy.fft import next_fast_len
_b=synth.band;synth.band=lambda x,lo,hi:_b(np.pad(x,(0,next_fast_len(len(x),True)-len(x))),lo,hi)[:len(x)] # fast sizes
from synth import *
TL=json.load(open(H+'/timeline.json'));END=TL['end'];N=int(END*SR)+SR//10;m=np.zeros(N);vo=np.zeros(N);LN={l['id']:l for l in TL['lines']}
S=lambda i:LN[i]['t'];E=lambda i:LN[i]['e']
nm=lambda s:''.join(c for c in s.lower() if c.isalnum())
def wd(i,w,n=0):return [x[1] for x in LN[i]['words'] if nm(x[0]).startswith(w)][n]
P=lambda t,x,g:put(m,max(0,t),x,g)
wh=lambda t,g=.2:P(t-.1,whoosh(.26,500,4200),g)
hw=lambda d:np.hanning(int(d*SR))
pop=lambda t,g=.16,f=420:P(t,sweep(f,f*2.2,.09)*hw(.09),g)
slam=lambda t,g=.4:(P(t,thud(),g),P(t,noise(.09,900,5000)*env(.09,.001,6),g*.25))
ding=lambda t,g=.12,f=1319:(P(t,tone(f,.8,5),g),P(t+.07,tone(f*1.335,.8,5),g*.7))
def sting(t,ns,g=.1,d=.45,s=.09):
    for i,f in enumerate(ns):P(t+i*s,tone(f,d,5),g)
def buzz(t,d=.35,g=.12):x=T(d);P(t,np.tanh(3*np.sin(2*np.pi*155*x))*(np.sin(2*np.pi*24*x)>-.3)*hw(d)**.3,g*.6)
def bell(t,g=.2,d=1.6):P(t,sum(a*np.sin(2*np.pi*f*T(d))*np.exp(-k*T(d)) for f,a,k in((880,1,3),(1760*1.01,.6,4),(2640*1.03,.35,6),(3700,.2,9))),g*.5)
cash=lambda t,g=.14:(P(t,noise(.06,3000,9000)*env(.06,.001),g),P(t+.09,tone(1976,.5,5),g),P(t+.09,tone(2637,.5,5),g*.7))
sad=lambda t,g=.1:[P(t+i*.3,sweep(f,f*.94,.34)*env(.34,.02,2),g) for i,f in enumerate((311,294,277,247))]
def drum(a,b,g=.08):
    for i,t in enumerate(np.arange(a,b,.055)):P(t,noise(.05,250,2500)*env(.05,.001,6),g*(.35+.65*(t-a)/(b-a)))
def steps(a,b,hz,g=.09):
    for i,t in enumerate(np.arange(a,b,1/(2*hz))):P(t,noise(.06,120,700 if i%2 else 900)*env(.06,.002,6),g)
def fall(t,d,g=.13):P(t,sweep(1500,260,d)*np.minimum(1,T(d)/.03),g)
def heart(t,g=.4):P(t,sweep(90,45,.14)*env(.14,.004,4),g);P(t+.17,sweep(80,42,.16)*env(.16,.004,4),g*.8)
crick=lambda a,b,g=.03:[P(t+j*.06,np.sin(2*np.pi*4300*T(.035))*hw(.035),g) for t in np.arange(a,b,.8) for j in range(3)]
room=lambda a,b,g=.02,lo=60,hi=260:P(a,fade(noise(b-a,lo,hi),.5,.5),g)
clockt=lambda a,b,s=.5,g=.09:[P(t,tick(1700 if i%2 else 1300),g) for i,t in enumerate(np.arange(a,b,s))]
# ---- music ----
def load(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',H+f'/music/{f}.mp3','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
MU={k:(lambda x:x/np.sqrt(np.mean(x*x)))(load(k)) for k in('comedy','soft')}
def mus(k,a,b,off,g,fi=.05,fo=.12):
    x=MU[k][int(off*SR):int((off+b-a)*SR)]
    if len(x)<int((b-a)*SR)-10:print('SHORT',k,a,b)
    P(a,fade(x.copy(),fi,fo),g)
C=.065;Q=.062
mus('comedy',E('a4')+.2,S('b7')-.4,22,C)
mus('comedy',S('b10')-.2,wd('c5','selling')-.3,36,C)
mus('comedy',S('c6')-.2,E('c7')+.2,70,C*.8,.3)
mus('comedy',E('c7')+.4,S('d9')-.6,87,C)
mus('comedy',E('d9')+.4,S('e3')-.6,110,C)
mus('comedy',S('e4')-.2,wd('e7','lost')-.55,17,C)
mus('comedy',E('e7')+.4,wd('f5','goes')-.25,20,C)
mus('comedy',S('f7')-.2,S('f8')-.25,50,C)
mus('comedy',E('f8')+.4,S('g5')-.4,61,C)
mus('soft',S('h1')-.6,S('i3')-.7,0,Q,1.2,.8)
mus('soft',S('i5')-.2,S('i8')-.4,48,Q*.9,1.5,.5)
mus('soft',S('j1')-.8,E('j5')+.8,68,Q,1,.8)
mus('soft',S('k1')-.6,S('k3')-.5,97,Q,.5,.15)
mus('soft',S('k4')-.2,E('k5')+.6,112,Q,.5,.4)
mus('comedy',S('l1')-.6,E('l2')+.05,84,C)
mus('soft',S('m1')-.8,S('m7')-.8,132,Q,.8,.4)
mus('soft',E('m7')+2.2,E('m8')+.3,90,Q*.7,.8,.25)
mus('comedy',E('m8')+3.2,END,22,C*1.1,.05,1.5)
# ---- cold open ----
room(0,13,.022);slam(.55,.25);ding(.05,.06,988);P(1.05,tick(),.15);clockt(1.2,4.4,.5)
t=wd('a2','forty')-.12;slam(t,.45);cash(t+.1);clockt(7.4,10,.26,.07)
P(wd('a4','chose')-.15,whoosh(.5,300,2500),.14);t=E('a4')+.2
slam(t,.6);sting(t,[523,659,784,1047],.14);slam(t+.5,.35)
# ---- the office ----
wh(S('b1')-.45);P(S('b1')-.4,sweep(1400,300,wd('b1','six')-S('b1')+.2)*.7,.05);pop(wd('b1','six')-.1);bell(wd('b1','six'),.07,.6)
P(wd('b2','went'),sweep(300,700,.3)*hw(.3),.1);P(wd('b2','down')-.1,sweep(700,300,.3)*hw(.3),.1);pop(wd('b2','little')-.35);ding(wd('b2','gary')-.1,.1)
wh(S('b3')-.15);pop(wd('b3','two')-.1);P(wd('b3','frog'),sq(130,.12,2)*np.sin(2*np.pi*30*T(.12)),.1);P(wd('b3','frog')+.16,sq(115,.16,2)*np.sin(2*np.pi*28*T(.16)),.1)
for i in range(3):P(S('b4')+.5+i*.65,noise(.12,700,4000)*env(.12,.003,5),.14)
drum(wd('b4','it'),wd('b4','nine')-.12);slam(wd('b4','nine')-.1,.45);cash(wd('b4','nine'))
sting(S('b5')-.1,[659,784,988,1319,1568],.14,.6,.07);[cash(S('b5')+.4+i*.35,.07) for i in range(6)]
for w in('one','seven','three'):pop(wd('b6',w)-.1)
[P(t,tick(2600),.08) for t in np.arange(wd('b6','day'),wd('b6','day')+.8,.09)]
P(S('b7')-.4,thud(),.3);room(S('b7')-.3,S('b8')-.3,.02,90,140);wh(S('b8')-.4,.15);clockt(E('b8')+.1,S('b9'),.4,.1);crick(E('b8')+.2,S('b9')+.2);pop(S('b9')-.1,.12)
steps(S('b10')-.6,E('b10')+2,1.8);P(E('b10')+.2,noise(.2,80,600)*env(.2,.002,5),.3)
# ---- problem cards ----
for a,b in(('b10','c1'),('c7','d1'),('d9','e1'),('e7','f1'),('f8','g1')):
    t=E(a)+(2.1 if b=='c1' else .4);wh(t+.05,.25);slam(S(b)-.02,.45);sting(S(b)+.5,[392,523],.08)
# ---- 1 never closes ----
r=wd('c2','rings')-.1;[bell(r+i*.42,.2) for i in range(3)];wh(wd('c2','goes')-.2);pop(wd('c2','children')-.1)
pop(wd('c3','night')-.2);ding(wd('c3','sunday')-.25,.08);[P(wd('c3','christmas')-.2+i*.13,tone(2637,.25,6),.07) for i in range(6)]
bell(S('c4')-.1,.08,2);wh(wd('c4','because')-.25);buzz(wd('c4','under'))
[P(t,tick(2500),.05) for t in np.arange(S('c5'),wd('c5','selling')-.2,.31)];slam(wd('c5','selling')-.15,.5);P(wd('c5','selling')-.1,sweep(500,90,.7)*env(.7,.01,3),.2)
buzz(wd('c6','wakes')-.35,.7,.2);[heart(wd('c6','heart')-.1+i*.5) for i in range(3)]
[heart(S('c7')-.4+i/1.7,.25) for i in range(6)];sting(wd('c7','bullish')-.1,[784,988,1175],.1)
# ---- 2 dinner ----
for t in(S('d2')-.5,S('d3')+.5,S('d4')-.1,S('d6')+.2):P(t,tone(2900+400*(t%1),.2,7),.05)
P(S('d5'),sweep(500,250,1.4)*hw(1.4),.05);P(S('d7')+.6,tone(180,.3,4),.1);sting(wd('d8','dentist')-.1,[1047,1319,1568,2093],.12,.8,.06);sad(E('d9')+.2)
# ---- 3 good days ----
t=wd('e2','eleven')-.1;slam(t,.3);cash(t);t=wd('e2','eleven',1)-.12;slam(t,.5);P(t,sweep(300,1400,.7)*env(.7,.02,2),.09);sting(wd('e2','genius')-.4,[784,988,1175,1568],.12)
pop(wd('e2','sunglasses'),.2);P(wd('e2','sunglasses')+.1,tone(98,.5,3,(1,.5,.2)),.2);wh(wd('e2','called')-.3);[P(wd('e2','chief')+i*.2,tick(1500),.12) for i in range(2)]
wh(S('e3')-.55);P(S('e3')-.3,tone(262,.7,3),.08);P(S('e3')-.3,tone(392,.7,3),.06);P(E('e3')+.05,tone(2300,.5,5),.08)
t=wd('e5','nine')-.1;slam(t,.4);P(t,sweep(600,150,.5)*env(.5,.01,3),.16);t=wd('e5','other')-.1;slam(t,.4);P(t,sweep(450,100,.5)*env(.5,.01,3),.16)
cash(wd('e6','forty')-.1);t=wd('e7','lost')-.5;sting(t-.5,[523,659,784],.09);slam(wd('e7','lost')-.05,.35);sad(E('e7')-.1)
# ---- 4 ladder ----
pop(wd('f1','ladder')-.2);pop(S('f2'));slam(wd('f2','hundred')-.1,.2);t=wd('f2','fall')-.05;P(t,sweep(700,300,.35)*hw(.35),.1);slam(t+.35,.4)
P(S('f3')-.1,tone(1175,.15,5),.1);t=wd('f3','ten')-.2;[P(t+i*.05,sq(220*1.07**i,.06,3),.07) for i in range(18)];slam(wd('f3','thousand'),.35);P(wd('f3','here'),tick(1600),.3)
P(S('f4')-.1,sweep(180,1300,E('f4')-S('f4'))*.8,.05);room(S('f4'),S('f6'),.05,250,900);sting(wd('f4','money')-.1,[1047,1319,1568],.1)
P(wd('f5','goes')-.2,tone(170,.35,2,(1,.6,.4)),.12);[P(E('f5')+.2+i*.35,noise(.1,500,1500)*env(.1,.003,4),.1) for i in range(5)];crick(E('f5')+.4,S('f6'),.025)
FALL=E('f6')+.35;fall(FALL,.74,.2);t=FALL+.76;slam(t,.9);P(t,noise(.7,60,500)*env(.7,.002,5),.4);[P(t+.5+i*.17,tick(900+i*200),.08) for i in range(4)]
P(wd('f7','sneezes')-.05,np.concatenate([noise(.12,900,5000)*np.linspace(0,.4,int(.12*SR)),noise(.35,500,6000)*env(.35,.002,6)]),.35);P(wd('f7','sneezes')+.3,sweep(500,120,.4)*env(.4,.01,4),.15)
ding(wd('f8','email')-.2,.14,1568);wh(wd('f8','closed')-.1);ding(wd('f8','like')-.1,.1,2093)
# ---- 5 experts ----
for i in range(3):pop(wd('g1','expert')+.05+i*.3,.16,360+i*80)
d=wd('g2','nine')-.3
for i in range(9):P(d+i*.2,noise(.16,1800,5200)*hw(.16)*(.6+.4*np.sin(2*np.pi*40*T(.16))),.09)
ding(wd('g2','right')-.15,.14)
a,b=S('g3')-.2,wd('g3','never')-.3;x=T(b-a);P(a,fade(np.tanh(2*np.sin(2*np.pi*72*x+.6*np.sin(2*np.pi*5*x))),.3,.12),.045);room(a,b,.03,200,900)
P(b,sweep(400,60,.5)*env(.5,.01,3),.18);slam(wd('g3','move')-.1,.4);crick(E('g3')-.3,S('g4'),.03)
wh(S('g4')-.2);slam(wd('g4','four')-.15,.4);cash(wd('g4','four')-.1);room(S('g5')-.3,S('h1')-.6,.02);sting(wd('g5','what')-.2,[1319,1568,2093],.05,.8,.12);sting(E('g5')+.1,[1568,2093],.07,.9)
# ---- the numbers: music and very little else ----
P(S('h2')-.1,whoosh(.2,900,5000),.12);[P(t,tick(1200+400*(i%3)),.05) for i,t in enumerate(np.arange(wd('h2','thousands')-.4,wd('h2','thousands')+1.1,.05))]
bell(wd('h2','bell')-.1,.06);[P(t,tick(1500),.05) for t in np.arange(S('h3'),wd('h3','days'),.1)]
t=wd('h3','ninetyseven')-.1;slam(t,.5);P(t,sweep(300,60,1.2)*env(1.2,.01,3),.2);[P(t+i*.022,sweep(500-6*(i%40),200,.05)*hw(.05),.05) for i in range(48)]
sting(S('h4'),[784,1175],.07,1);[pop(wd('h5','thinks')-.35+i*.09,.05,400+37*(i*7%9)) for i in range(8)]
# ---- tuesday ----
pop(wd('i1','tuesday')-.1,.14);slam(wd('i2','four')-.1,.2);P(wd('i2','alarm'),tick(1400),.3);room(wd('i2','alarm')+.3,S('i4')-.3,.02);clockt(E('i2')+.3,S('i4')-.45,.25,.12);slam(S('i3'),.35)
room(S('i4')-.35,E('i4')+.4,.03,45,140);f=wd('i4','fell')-.35;h=wd('i4','took')+.05
P(f,sweep(900,55,h-f)*np.minimum(1,T(h-f)/.05),.2);P(f,noise(h-f,100,1200)*np.linspace(0,1,int((h-f)*SR))**2,.15);slam(h,.9);P(h,noise(.8,40,300)*env(.8,.002,4),.4);P(h+.02,tone(2700,.4,6),.1)
g=wd('i4','straight')-.1;P(g,sweep(90,1300,.45)*hw(.45)**.5,.18);P(g+.45,tick(),.12)
P(S('i5')+.2,fade(noise(2.6,150,800),1,1),.03);pop(wd('i5','one')-.1,.08);P(S('i6')-.5,noise(.15,900,4000)*env(.15,.004,5),.08);P(S('i6')-.4,tone(65,1.6,2),.12)
q=wd('i7','which')-.2;[P(S('i7')+i*.55,noise(.09,1500,6000)*env(.09,.002,5),.08) for i in range(6)];wh(q);clockt(q+.2,S('i8')-.4,.5,.09)
cash(wd('i7','up',1)-.15,.07);P(S('i8')-.3,tone(740,.2,5),.1);sad(E('i8')+.05,.08)
# ---- topp ----
room(S('j1')-.6,S('j2')-.4,.015);[P(t,tone(f,.16,5),.07) for t,f in((S('j1')+.2,1175),(S('j1')+1.3,880),(wd('j1','never')-.1,1175),(wd('j1','good')-.1,880),(wd('j1','busy')-.35,880))]
[P(wd('j2','lost')-.3+i*.12,sweep(200,320+i*30,.4)*hw(.4),.05) for i in range(4)]
for i in range(2):[P(wd('j2','he')-.05+i*.25+j*.1,sweep(210,120,.08)*env(.08,.002,5),.4) for j in range(2)]
t=wd('j2','turned')-.3;P(t,sweep(260,420,.4)*(1+.5*np.sign(np.sin(2*np.pi*34*T(.4))))*hw(.4),.05);sting(t+.3,[523,659,784],.05,1)
P(E('j3')+.1,sweep(500,700,.1)*hw(.1),.08);P(E('j4')+.25,noise(.4,900,3500)*hw(.4)*(.6+.4*np.sin(2*np.pi*11*T(.4))),.08)
for t in np.arange(S('j5')-.4,E('j5')+.8,1.3):[P(t+j*.12,sweep(2700+200*j,3500,.07)*hw(.07),.035) for j in range(2)]
pop(wd('j5','best')-.1,.1)
# ---- the maths ----
[P(t,tick(2000),.1) for t in np.arange(wd('k1','added'),E('k1')+.3,.11)];slam(S('k2'),.3);slam(wd('k2','fourteen')-.1,.3);pop(wd('k2','fourteen')+.7,.1)
[P(t,noise(.08,1200,5500)*env(.08,.003,5),.05) for t in np.arange(wd('k2','every'),E('k2')+.3,.07)]
a,b=wd('k3','four')-.1,E('k3')-.3;[P(t,tick(1000+900*(t-a)/(b-a)),.1) for t in np.arange(a,b,.05)];slam(b,.7);P(b,tone(55,1.2,3),.2)
t=wd('k4','paying')-.1
for i in range(3):cash(t+.4+i/1.1,.12);P(t+.55+i/1.1,noise(.1,200,1500)*env(.1,.002,5),.12)
slam(t,.25);[P(wd('k5','grew')-.2+i*.45,sweep(400,1100+200*i,.2)*hw(.2),.14) for i in range(2)];sting(wd('k5','grew')+.6,[1047,1319,1568],.09)
# ---- march ----
for a,b in((S('l1')-.6,wd('l1','bought')-.2),(wd('l1','then',1)-.2,S('l4')-.8)):
    x=T(b-a);P(a,fade(noise(b-a,250,2200)*(.55+.45*np.sin(2*np.pi*.28*x)),.3,.2),.035)
P(wd('l1','liked')+.35,tick(1500),.25);ding(wd('l1','liked')+.45,.08);[P(wd('l1','then',1)+i*.16,noise(.1,1500,6000)*env(.1,.004,5),.06) for i in range(7)]
P(S('l3')-.4,sweep(500,800,.2)*hw(.2),.08);t=wd('l4','three')-.15;slam(t,.35);sting(t,[784,988,1175,1568],.12);[P(E('l4')+.45+i*.14,tick(900),.08) for i in range(2)]
# ---- why it sucks ----
steps(S('m1')-.7,wd('m2','bit')-.5,1.25,.06);P(wd('m2','bit')-.4,sweep(300,600,.15)*hw(.15),.09);P(wd('m2','bit')-.2,np.sin(2*np.pi*190*T(1.4)+3*np.sin(2*np.pi*7*T(1.4)))*hw(1.4),.03)
steps(S('m3')-.2,wd('m3','dinner')-.55,1.25,.06);P(wd('m3','dinner'),tone(3000,.2,7),.05);buzz(wd('m3','not')-.1,.3,.08);buzz(wd('m3','not',1)-.1,.3,.08)
t=wd('m3','worse')-.6;slam(t,.5);P(t,tone(58,2.4,2),.18);P(wd('m3','good')-.25,sq(70,.35,2),.12)
for t in np.arange(S('m4')-.6,E('m4'),.9):[P(t+j*.1,sweep(2900,3700-300*j,.06)*hw(.06),.035) for j in range(3)]
P(wd('m5','second')-.45,whoosh(.35,800,4000),.15);ding(wd('m5','second')+.1,.09,1760);P(S('m6')+.1,noise(.2,1500,5000)*hw(.2),.07);slam(wd('m6','job')-.25,.35);slam(wd('m6','job')-.1,.25)
clockt(S('m7')-.6,E('m7')+1.3,.5,.1);pop(E('m7')+.9,.14);crick(E('m7')+.3,E('m7')+1.3,.025)
P(E('m8')+.35,tick(1100),.5);crick(E('m8')+.9,E('m8')+3,.025);pop(E('m8')+3.3,.14);slam(E('m8')+3.25,.3)
# ---- voices ----
G=dict(B=.16,S=.15,C=.15,T=.155,G=.15,M=.155);G2=dict(h6=.13,i6=.13,j4=.125,m8=.115,d9=.145,b9=.14)
fl={}
for l in TL['lines']:fl.setdefault(l['file'],[]).append((l['t'],l['a'],l['b'],G2.get(l['id'],G[l['who']])))
for f,c in fl.items():voice(vo,H+f'/voices/{f}.mp3',c)
k=int(.12*SR);e=np.sqrt(np.convolve(vo*vo,np.ones(k)/k,'same'));m*=1-.35*np.clip(e/.08,0,1)
master(m,vo,sys.argv[1])
