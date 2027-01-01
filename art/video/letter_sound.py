# python3 letter_sound.py <out.wav>   loud and golden for the letter, quiet and real for the room
from synth import *
import os,json
H=os.path.dirname(os.path.abspath(__file__));V=H+'/voices/'
D=64.6;m=np.zeros(int(D*SR));vo=np.zeros(int(D*SR));Q=lambda t,x,g:put(m,t,x,g)
def room(a,b,g=.03):Q(a,fade(noise(b-a,70,260),.05,.05),g)
def chord(t,fs,g,d=.9):
    for i,f in enumerate(fs):Q(t+i*.02,tone(f,d,4,(1,.45,.25,.12)),g)
def paper(t,d=.3,g=.13):Q(t,fade(noise(d,1000,7000),.03,d*.6),g)
def pen(a,b,g=.1,f=6.5):
    x=noise(b-a,1800,6500);Q(a,fade(x*(.55+.45*np.sin(2*np.pi*f*T(b-a)[:len(x)])),.04,.08),g)
# cuts into the golden man: a bright hit. cuts out of him: everything stops
for t in (0,6,10.05,21,22.6):chord(t,[262,330,392,523],.085);Q(t,thud(),.3)
for t in (3.1,7.85,12.1):Q(t,sweep(420,150,.3)*np.hanning(int(.3*SR)),.16)
room(3.1,6);room(7.85,10.05);room(12.1,19.5);room(19.5,21);room(25.3,31.3,.035);room(31.3,41.1,.045);room(41.1,64.4,.03)
Q(4.3,fade(noise(.45,900,4200)*(.5+.5*np.sin(2*np.pi*15*T(.45))),.05,.1),.13);Q(5.2,tick(1700),.1) # slurp, the bill
for k in range(9):Q(6+k*.192,thud(),.11)
for t in (8.0,8.35,8.7,9.05):Q(t,sweep(900,760,.16)*np.hanning(int(.16*SR)),.05)
Q(9.1,tone(1100,.3,8),.05)
for k in range(19):Q(12.78+k*.071,tick(1500+250*(k%3)),.15)
Q(15.25,sweep(500,1300,.2)*np.hanning(int(.2*SR)),.2);Q(15.6,tick(900),.12)
Q(16.35,thud(),.25);paper(17.3)
paper(20.0,.25);Q(20.15,thud(),.12);paper(20.4,.5,.12)
Q(25.3,fade(noise(.3,300,1500),.02,.2),.06);Q(27.35,tick(900),.1);paper(27.6,.6,.09);paper(28.75,.5,.12)
# the night he wrote it: clock, pen, nothing else
for t in np.arange(31.5,41,1):Q(t,tick(1700),.07)
pen(32.3,34.8,.045);pen(35.7,36.7,.04);pen(38.4,40.2,.12,5)
Q(37.3,fade(noise(.5,600,2400),.3,.15),.03)
# the door
Q(45.0,sweep(300,210,.4)*np.hanning(int(.4*SR)),.07);Q(45.05,tick(700),.3)
for t in (45.25,45.5,45.72):Q(t,thud(),.12)
Q(45.1,fade(noise(4.2,300,1400),.5,.6),.018)
pen(53.35,53.85,.2,3);chord(53.9,[523,659,784],.06,1.2)
Q(56.6,fade(noise(.45,150,900),.08,.25),.16)
for t in (57.0,57.3,57.6):Q(t,thud(),.14)
# midnight
def boom(t,g):Q(t-.35 if t>58.3 else t-.05,whoosh(.35,500,2500),g*.25);Q(t,thud(),g);Q(t+.05,fade(noise(.9,300,3500)*np.exp(-4*T(.9)),.01,.3),g*.3)
for t,g in ((58,.5),(58.7,.35),(59.6,.25),(60.9,.28),(61.4,.2)):boom(t,g)
buz=lambda d:fade(sum(np.sin(2*np.pi*148*k*T(d))/k for k in (1,2,3)),.02,.03)
Q(59.5,buz(.25),.1);Q(59.5,tone(1319,.5,5),.14);Q(60.6,tone(1319,.5,5),.1);Q(60.68,tone(1760,.6,5),.1)
def song(f,ss,a,b,l,fi,fo):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(ss),'-i',H+'/long-01/music/'+f,'-t',str(b-a),'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
    x=x.copy();x*=l/np.sqrt(np.mean(x**2));Q(a,fade(x,fi,fo),1)
# the tune only plays while he is golden; it picks up where it stopped
ss=0
for a,b in ((0,3.1),(6,7.85),(10.05,12.1),(21,25.3)):song('comedy.mp3',ss,a,b,.06,.03,.04);ss+=b-a
song('soft.mp3',0,38.2,64.5,.05,2.5,1.4)
L=json.load(open(H+'/letter_vo.json'));G=dict(smug=.16,now=.15,quiet=.135,march=.15)
for k,c in L.items():voice(vo,V+f'05-{k}.mp3',[(*x,G[k]) for x in c])
master(m,vo,sys.argv[1])
