"""Bazaar Gold'un sesleri ve müziği: python3 araclar/ses.py VCSL_KLASORU [efekt] [ortam] [muzik]
Kayıtlı çalgılar VCSL'den gelir (https://github.com/sgossner/VCSL, CC0 1.0, kamu malı). Metal, taş, bez ve ateş sesleri
burada fizikten hesaplanır. Ezgiler bu oyun için yazıldı (aşağıda nota nota durur). numpy ve scipy ister, ffmpeg ile yazar."""
import os,subprocess,sys
import numpy as np
from scipy.signal import fftconvolve,butter,sosfilt,resample_poly
SR=44100;VC=sys.argv[1];NE=sys.argv[2:] or ['efekt','ortam','muzik']
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));CIK=os.path.join(KOK,'ses');os.makedirs(CIK,exist_ok=True)
rng=np.random.default_rng(7)
Z=lambda sn:np.zeros(int(sn*SR));t_=lambda sn:np.arange(int(sn*SR))/SR
db=lambda v:10**(v/20)
def suz(x,tip,f,o=2):return sosfilt(butter(o,np.array(f)/(SR/2),tip,output='sos'),x)
_K={}
def kayit(yol):
    if yol not in _K:
        r=subprocess.run(['ffmpeg','-v','error','-i',os.path.join(VC,yol),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
        x=np.frombuffer(r,np.float32).astype(float);i=np.argmax(np.abs(x)>.06*np.abs(x).max());x=x[max(0,i-60):];_K[yol]=x/np.abs(x).max()
    return _K[yol]
def perde(x,yari):  # yarım ses kaydırma (yeniden örnekleme)
    if abs(yari)<1e-3:return x
    k=2**(yari/12);n=int(len(x)/k);return np.interp(np.arange(n)*k,np.arange(len(x)),x)
def ekle(h,x,sn,v=1.):
    i=int(sn*SR)
    if i<0:x=x[-i:];i=0
    n=min(len(x),len(h)-i)
    if n>0:h[i:i+n]+=x[:n]*v
def son(x,sn=.02):
    n=min(len(x),int(sn*SR));x=x.copy();x[-n:]*=np.linspace(1,0,n)**1.5;return x
def oda(sn=1.1,koyu=5200,erken=1.,tohum=3):  # atölyenin ve çarşının yankısı
    r=np.random.default_rng(tohum);n=int(sn*SR);o=[]
    for k in range(2):
        x=r.standard_normal(n)*np.exp(-6.2*np.arange(n)/n);x=suz(x,'low',koyu);x=suz(x,'high',180)
        for d,a in((.011,.7),(.019,.55),(.027,.5),(.041,.36)):
            i=int((d+.0016*k*(1 if d<.02 else -1))*SR);x[i]+=a*erken*3
        o.append(x/np.sqrt((x**2).sum()))
    return np.array(o)
def yanki(x,ir,m):
    if x.ndim==1:x=np.stack([x,x])
    y=np.stack([fftconvolve(x[k],ir[k]) for k in(0,1)]);y[:,:x.shape[1]]+=0
    o=y*m;o[:,:x.shape[1]]+=x;return o
def yaz(ad,x,tepe=.8,mp3=None):
    x=np.atleast_2d(x);x=x/np.abs(x).max()*tepe
    if not mp3:j=np.nonzero(np.abs(x[0])>.0022)[0][-1]+1;x=np.stack([son(c[:j],.03) for c in x]) # duyulmayan kuyruk kesilir
    ham=(np.clip(x,-1,1).T*32767).astype('<i2').tobytes();c=str(x.shape[0])
    yol=os.path.join(CIK,ad+('.mp3' if mp3 else '.wav'));a=['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac',c,'-i','-','-map_metadata','-1','-fflags','+bitexact']
    a+=['-b:a',mp3,yol] if mp3 else ['-c:a','pcm_s16le','-ar','44100',yol];subprocess.run(a,input=ham,check=True);print(ad,round(x.shape[1]/SR,2),'sn',os.path.getsize(yol)//1024,'KB')
# ---- metal: vurulan küçük altın parçanın titreşim kipleri ----
KIP=np.array([1,1.58,2.24,2.92,3.65,4.28,5.31,6.12,7.4])
def tin(f=3200,sure=.35,sert=1.,r=rng,yum=1.):
    """altın çınlaması. f temel ses, sure sönme, sert vuruşun sertliği. Altın ağır ve yumuşaktır: çeliğe göre pes ve çabuk söner."""
    t=t_(sure*2.6+.03);x=np.zeros_like(t)
    for i,k in enumerate(KIP):
        ff=f*k*(1+r.uniform(-.018,.018))
        if ff>17500:break
        a=(1/(1+i*.55*yum))*r.uniform(.45,1.);d=sure/(1+i*.62);x+=a*np.exp(-t/d*2.2)*np.sin(2*np.pi*ff*t+r.uniform(0,6.28))
        x+=a*.4*np.exp(-t/d*2.4)*np.sin(2*np.pi*ff*(1.0021+r.uniform(0,.002))*t) # iki yakın kip: hafif dalgalanma
    n=int(.0035*SR);x[:n]+=r.standard_normal(n)*np.linspace(1,0,n)**2*1.3*sert
    a=int(.0006*SR);x[:a]*=np.linspace(0,1,a);return x/np.abs(x).max()
def kadife(sn=.12,f=260,r=rng):
    x=suz(r.standard_normal(int(sn*SR)),'low',f)*np.exp(-t_(sn)/sn*5);return x/np.abs(x).max()
def sekme(f,sure,n,ilk,oran,r=rng,v=1.):  # düşüp seken parça
    h=Z(ilk/(1-oran)+sure*3+.2);s=0;a=v
    for i in range(n):ekle(h,tin(f*r.uniform(.96,1.05),sure*(1 if i<2 else .7),1,r),s,a);s+=ilk*oran**i;a*=.56
    return h
def tane(n,sn,f0,f1,v0,v1,sure,zar=None,r=rng):  # çok sayıda minik parçacık
    h=Z(sn+sure*3+.05);u=np.sort(r.random(n)) if zar is None else zar
    for q in u:ekle(h,tin(r.uniform(f0,f1),sure*r.uniform(.5,1.2),.8,r),q*sn,r.uniform(v0,v1))
    return h
IR=oda(.55,6500);IRC=oda(1.5,3600,tohum=5)
P='Chordophones/Zithers/Psaltery, Bowed and Plucked/Pluck/BowedPsaltery_%s_Main_Pluck_%s.wav'
KANUN={70:P%('A#3','rr1'),72:P%('C4','rr1'),74:P%('D4','rr1'),76:P%('E4','rr2'),78:P%('F#4','rr1'),80:P%('G#4','rr3'),82:P%('A#4','rr1'),84:P%('C5','rr1'),86:P%('D5','rr1'),88:P%('E5','rr1'),90:P%('F#5','rr3')}
Q='Chordophones/Composite Chordophones/Strumstick/Finger/Strumstick_Finger_%s_vl%d_%s.wav'
UD={50:'Str1_Main_D2',52:'Str1_Main_E2',54:'Str1_Main_F#2',55:'Str1_Main_G2',57:'Str2_Main_A2',59:'Str2_Main_B2',61:'Str2_Main_C#3',62:'Str2_Main_D3',64:'Str3_Main_E3',66:'Str3_Main_F#3',67:'Str3_Main_G3',69:'Str3_Main_A3',71:'Str3_Main_B3',73:'Str3_Main_C#4',74:'Str3_Main_D4',76:'Str3_Main_E4',78:'Str3_Main_F#4'}
N='Aerophones/Edge-blown Aerophones/Baroque Tenor Recorder/SusVib/TenRecorder_SusVib_%s_rr1_Main.wav'
NEY={60:'C3',62:'D3',64:'E3',66:'F#3',67:'G3',69:'A3',71:'B3',72:'C4',74:'D4',76:'E4',78:'F#4',79:'G4',81:'A4',83:'B4'}
def yakin(d,m):return min(d,key=lambda k:abs(k-m))
def kanun(m):k=yakin(KANUN,m);return perde(kayit(KANUN[k]),m-k)
def ud(m,vl=2):
    k=yakin(UD,m)
    for rr in('rr1','rr2'):
        y=Q%(UD[k],vl,rr)
        if os.path.exists(os.path.join(VC,y)):return perde(kayit(y),m-k)
def ney(m):k=yakin(NEY,m);return perde(kayit(N%NEY[k]),m-k)
SI='Idiophones/Struck Idiophones/'
zil=lambda:kayit(SI+'Finger Cymbals/Fing_Cymb.wav')
can=lambda i:kayit(SI+f'Hand Bells, Nepalese/HB_{i}.wav')
ors=lambda i,v:kayit(SI+f'Anvil/Anvil_Hit{i}_v{v}_rr1_Mid.wav')
DR='Membranophones/Struck Membranophones/'
darb=lambda i,v=2,r=1:kayit(DR+f'Darbuka/Darbuka_{i}_hit_vl{v}_rr{r}.wav')
defv=lambda s:kayit(DR+f'Frame Drum/{s}_Sum.wav')
# ================= EFEKTLER =================
def efektler():
    E={}
    # düğme: pirinç mandal
    x=Z(.14);ekle(x,tin(1450,.05,1.2),0,.5);ekle(x,kadife(.05,520),0,.8);ekle(x,tin(2300,.035),.032,.28);E['tikla']=(x,.42)
    for i in(1,2):x=Z(.08);ekle(x,tin(4200+500*i,.03,.6),0,.6);ekle(x,kadife(.03,900),0,.4);E[f'surgu{i}']=(x,.22)
    # takıyı eline almak: birbirine değen halkalar
    for i in(1,2,3):x=tane(6+i,.16,3000,5200,.25,.8,.10,np.sort(rng.random(6+i))**1.4);ekle(x,kadife(.08,700),0,.25);E[f'al{i}']=(yanki(x,IR,.10)[0],.40)
    # kadifeye koymak: tok ses, üstünde kısık şıngırtı
    for i in(1,2):x=Z(.45);ekle(x,kadife(.16,240),0,1.);ekle(x,suz(tane(4,.09,2500,3900,.3,.7,.07),'low',5200),.012,.38);E[f'koy{i}']=(x,.55)
    # pirinç kefeye bırakılan altın: çarpma, sekme, kefenin kendi çınlaması
    for i in(1,2):
        x=Z(1.5);ekle(x,sekme(2900+320*i,.20,5,.115,.62),0,.9);t=t_(1.4);kefe=sum(a*np.exp(-t/d)*np.sin(2*np.pi*f*t) for f,a,d in((588,.5,.34),(1493,.34,.42),(2741,.22,.30),(4177,.10,.2)));ekle(x,kefe,.001,.50);ekle(x,kadife(.10,330),0,.6);E[f'terazi{i}']=(yanki(x,IR,.12)[0],.62)
    # terazi durulunca: küçük iki sesli elektronik tartı
    x=Z(.24);
    for s,f in((0,1568),(.085,2093)):
        t=t_(.075);k=np.sin(2*np.pi*f*t)+.22*np.sin(2*np.pi*f*3*t);k*=np.minimum(1,np.minimum(t/.003,(.075-t)/.012));ekle(x,k,s,.5)
    E['bip']=(suz(x,'low',6500),.16)
    # mihenk taşına sürtmek: taşın pürüzünde takılıp kayan metal
    for i in(1,2,3):
        sn=.24;t=t_(sn);k=rng.standard_normal(len(t));g=np.zeros(len(t));u=0
        while u<sn-.002:j=int(u*SR);l=int(rng.uniform(.0012,.0034)*SR);g[j:j+l]+=np.exp(-np.arange(len(g[j:j+l]))/l*3)*rng.uniform(.3,1);u+=rng.uniform(.0018,.0052)
        x=suz(k*g,'band',[2100,7600])+.35*suz(k*g,'band',[700,1500]);x+=.10*suz(k*g,'band',[3350,3520])*4;x*=np.sin(np.pi*np.minimum(1,t/sn*1.02))**.5;E[f'surt{i}']=(x,.34)
    # bezle silmek: güderinin altında hafifçe inleyen altın
    for i in(1,2,3,4):
        sn=.30;t=t_(sn);z=np.sin(np.pi*t/sn)**1.3;k=rng.standard_normal(len(t));dal=1+.45*np.sin(2*np.pi*(26+4*i)*t+i)+.25*np.sin(2*np.pi*61*t);x=(suz(k,'band',[520,1900 if i%2 else 1500])*.9+suz(k,'band',[2600,5600])*.22)*z*dal
        f=(2350 if i%2 else 2120)*(1+.012*np.sin(2*np.pi*5*t));x+=.030*z**2*np.sin(2*np.pi*np.cumsum(f)/SR)*x.std()*20;E[f'ov{i}']=(x,.36)
    # pırıl pırıl: rüzgâr çanı ucu ve parmak zili
    x=Z(1.9);w=kayit(SI+'Mark Trees/Legacy/windchimes_fastAsc1.wav');ekle(x,son(w[int(.05*SR):int(1.25*SR)],.7),0,.55);ekle(x,son(zil()[:int(1.5*SR)],.8),.30,.42);ekle(x,son(kanun(86)[:int(1.3*SR)],.6),.28,.4);ekle(x,son(kanun(93)[:int(1.3*SR)],.6),.38,.34);E['parla']=(yanki(x,IR,.2)[0],.50)
    # asit: tek damla, ardından ince tıslama
    def baloncuk(f,sn=.05):t=t_(sn);return np.exp(-t/sn*4)*np.sin(2*np.pi*np.cumsum(f*(1+.9*t/sn))/SR)
    x=Z(.95);ekle(x,baloncuk(760,.07),0,1.);ekle(x,baloncuk(1240,.03),.055,.4);k=rng.standard_normal(int(.8*SR));t=t_(.8);ekle(x,suz(k,'band',[3800,9500])*np.exp(-t/.26)*np.minimum(1,t/.06),.07,.16);E['damla']=(x,.46)
    x=Z(1.5);k=rng.standard_normal(int(1.35*SR));t=t_(1.35);ekle(x,suz(k,'band',[2800,9000])*np.minimum(1,t/.05)*np.exp(-t/.55),0,.20)
    for s in np.sort(rng.random(90))**1.3*1.2:ekle(x,baloncuk(rng.uniform(700,2600),rng.uniform(.012,.035)),s,rng.uniform(.1,.55)*(1-s/1.5))
    E['kopur']=(x,.46)
    # büyüteç damgayı buldu: cama hafif vuruş
    x=Z(.6);t=t_(.55);ekle(x,sum(a*np.exp(-t/d)*np.sin(2*np.pi*f*t) for f,a,d in((2380,.6,.10),(5120,.35,.07),(8150,.18,.04))),0);ekle(x,son(kanun(81)[:int(.5*SR)],.3),.02,.55);E['cam']=(yanki(x,IR,.14)[0],.40)
    # mıknatıs: çat diye yapışma
    x=Z(.4);a=ors(2,1);ekle(x,son(suz(perde(a,3)[:int(.16*SR)],'high',500),.1),0,.8);ekle(x,tin(1900,.05,2.4),.028,.7);ekle(x,kadife(.06,420),0,.9);E['yapis']=(x,.60)
    # has altın dökülürken: ince taneler
    for i in range(1,7):x=tane(9,.085,3600,7400,.15,.8,.035);ekle(x,suz(rng.standard_normal(int(.09*SR)),'band',[3000,9000])*np.hanning(int(.09*SR)),0,.10);E[f'tane{i}']=(x,.26)
    # tanelerin kâseye boşalması
    x=tane(70,.55,2900,6600,.1,.8,.05,np.sort(rng.random(70))**1.5);t=t_(.7);ekle(x,suz(rng.standard_normal(len(t)),'band',[2500,8000])*np.exp(-t/.2),0,.10);E['bosalt']=(yanki(x,IR,.12)[0],.46)
    # eritme: şalomanın parlaması, uğultu, sonunda potaya dolan altın
    sn=1.75;t=t_(sn);k=rng.standard_normal(len(t));tb=1+.35*suz(rng.standard_normal(len(t)),'low',14,1)*30;z=np.minimum(1,t/.05)*np.minimum(1,(sn-t)/.35);x=(suz(k,'low',620)*1.1+suz(k,'band',[900,3400])*.30)*z*np.clip(tb,.3,1.9);h=Z(2.5);ekle(h,x,0,1.);ekle(h,suz(rng.standard_normal(int(.06*SR)),'low',1500)*np.exp(-t_(.06)/.015),0,1.6)
    for s in np.linspace(1.15,1.62,11):ekle(h,baloncuk(rng.uniform(240,420),.06),s,.35)
    ekle(h,tane(12,.4,3300,5600,.2,.6,.12),1.55,.30);E['erit']=(yanki(h,IR,.10)[0],.58)
    # alış: sayılan banknotlar
    def kagit(r=rng):
        sn=.075;t=t_(sn);k=r.standard_normal(len(t));z=np.exp(-t/.016)*np.minimum(1,t/.002)+.55*np.exp(-((t-.034)/.009)**2);return suz(k*z,'band',[1100,7800])
    x=Z(.75)
    for i,s in enumerate((0,.105,.20,.29,.375)):ekle(x,kagit(),s+rng.uniform(-.006,.006),.7+.08*i)
    ekle(x,kadife(.12,300),.50,.9);ekle(x,kagit(),.49,.4);E['alis']=(yanki(x,IR,.10)[0],.52)
    # satış: çekmece, dökülen altın sikkeler, küçük kasa çanı
    x=Z(2.3);ekle(x,suz(rng.standard_normal(int(.16*SR)),'band',[220,1300])*np.hanning(int(.16*SR)),0,.7);ekle(x,kadife(.10,230),.13,1.)
    for s,f in((.17,2500),(.25,2850),(.315,2650),(.40,3100),(.455,2750)):ekle(x,sekme(f,.26,3,.07,.55),s,.46)
    ekle(x,son(can(1)[:int(1.9*SR)],1.2),.20,.42);ekle(x,son(perde(can(1),7)[:int(1.2*SR)],.9),.33,.20);E['satis']=(yanki(x,IR,.16)[0],.62)
    # dükkânın çıngırağı
    x=Z(1.9);ekle(x,son(can(3),.8),0,.6);ekle(x,son(can(2),.6),.11,.42);ekle(x,son(can(3),.8),.23,.3);E['kapi']=(yanki(x,IRC,.22)[0],.36)
    # olmadı: udda inen iki ses, defe yumuşak vuruş
    x=Z(1.);ekle(x,son(ud(55)[:int(.5*SR)],.35),0,.8);ekle(x,son(ud(51)[:int(.75*SR)],.5),.15,.9);ekle(x,son(defv('HDrumL_HitMuted_v2_rr1')[:int(.4*SR)],.2),.15,.45);E['olmadi']=(yanki(x,IR,.16)[0],.50)
    # müşteri konuşunca: kanunda tek fiske, her seferinde başka perde
    for i,(a,b) in enumerate(((74,75),(78,79),(81,79),(79,78)),1):x=Z(.62);ekle(x,son(kanun(a)[:int(.09*SR)],.06),0,.42);ekle(x,son(kanun(b)[:int(.58*SR)],.45),.075,.8);E[f'soz{i}']=(yanki(x,IR,.18)[0],.24)
    # doğru bildin ve gün sonu: hicaz çıkışı, zil ve def
    x=Z(2.6)
    for i,m in enumerate((74,75,78,79,81,82,85,86)):ekle(x,son(kanun(m)[:int(1.6*SR)],.9),i*.062,.42+.05*i)
    ekle(x,son(kanun(78)[:int(1.7*SR)],.9),.52,.5);ekle(x,son(ud(62)[:int(1.8*SR)],.9),.50,.8);ekle(x,son(zil()[:int(1.8*SR)],1.),.50,.42);ekle(x,darb(1),.50,.42);E['gun']=(yanki(x,IRC,.22)[0],.58)
    # ustanın çekici, iki küçük vuruş (sabah dükkân açılırken)
    x=Z(1.7)
    for s,v in((0,.5),(.21,.36),(.42,.62)):ekle(x,son(suz(perde(ors(3,2),5)[:int(.5*SR)],'high',700),.35),s,v)
    ekle(x,son(can(1)[:int(1.1*SR)],.8),.60,.40);E['acilis']=(yanki(x,IRC,.20)[0],.42)
    for ad,(x,v) in E.items():yaz(ad,son(np.atleast_1d(x),.03),v)
# ================= ORTAM: Kapalıçarşı'nın uğultusu =================
def dongu(h,n):  # sondaki kuyruk başa katlanır
    k=h[...,n:];h=h[...,:n].copy();m=min(k.shape[-1],n);h[...,:m]+=k[...,:m];return h
def dongu_yaz(ad,h,tepe,hiz):  # mp3 payı: iki ucunda yarım saniyelik tekrar. Oyun loopStart=.5 ile çalar.
    p=int(.5*SR);yaz(ad,np.concatenate([h[...,-p:],h,h[...,:p]],-1),tepe,hiz)
def ortam():
    n=int(26*SR);h=np.zeros((2,n+3*SR));r=np.random.default_rng(21);t=np.arange(n)/SR
    unlu=[(730,1090,2440),(270,2290,3010),(300,870,2240),(530,1840,2480),(570,840,2410),(440,1020,2240)]
    for kisi in range(26): # her biri ağız, perde ve temposu ayrı bir ses; hepsi üst üste binince söz seçilmez
        f0=r.choice([r.uniform(95,140),r.uniform(170,240)]);x=np.zeros(n);u=r.uniform(0,2)
        while u<25.4:
            for _ in range(r.integers(3,10)):
                sn=r.uniform(.09,.22);m=int(sn*SR);j=int(u*SR)
                if j+m>=n:break
                f=f0*np.linspace(r.uniform(.92,1.15),r.uniform(.85,1.08),m);fz=np.cumsum(f)/SR;k=np.zeros(m);v=unlu[r.integers(6)]
                for a in range(1,int(3000/f0)):
                    ff=a*f0;k+=sum(g/(1+((ff-F)/B)**2) for F,B,g in((v[0],90,1),(v[1],120,.45),(v[2],170,.2)))*np.sin(2*np.pi*a*fz+a)
                k+=.05*r.standard_normal(m)*(r.random()<.4)*8;x[j:j+m]+=k*np.hanning(m);u+=sn*r.uniform(.8,1.15)
            u+=r.uniform(.3,2.2)
        x=suz(x,'low',r.uniform(700,1900));pan=r.uniform(.15,.85);g=r.uniform(.4,1.)/(x.std()+1e-9);h[0,:n]+=x*g*np.sqrt(1-pan);h[1,:n]+=x*g*np.sqrt(pan)
    h/=h.std()*7
    k=suz(np.random.default_rng(3).standard_normal(n),'band',[110,650]);h[:,:n]+=k/k.std()*.022
    ir=oda(2.4,2600,.4,9);y=np.stack([fftconvolve(h[c],ir[c]*1.)[:h.shape[1]] for c in(0,1)]);h=h*.35+y*.95
    # uzakta bakırcı çekici, çay kaşığı, bir iki ayak sesi
    d=np.zeros_like(h)
    for bas,ad,ar in((3.1,7,.34),(14.6,9,.31),(21.2,4,.36)):
        for i in range(ad):x=suz(son(perde(ors(1+i%3,2),r.uniform(1,3))[:int(.5*SR)],.3),'low',3800);ekle(d[0],x,bas+i*ar+r.uniform(-.012,.012),.10+.04*(i%2));ekle(d[1],x,bas+i*ar+.0006,.06+.03*(i%2))
    for bas in(8.3,17.9,24.0):
        for i in range(r.integers(4,7)):x=tin(r.uniform(3700,4300),.07,.4,r);ekle(d[1],x,bas+i*.145,.05);ekle(d[0],x,bas+i*.145,.02)
    y=np.stack([fftconvolve(d[c],ir[c])[:d.shape[1]] for c in(0,1)]);h+=d*.5+y*.8
    dongu_yaz('ortam',dongu(h,n),.42,'96k')
# ================= MÜZİK =================
NO={'C':0,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
def nota(s):  # 'D4:1 Eb4:1 -:2' -> [(midi, sekizlik)]
    o=[]
    for k in s.split():
        a,b=k.split(':');o.append((None if a=='-' else 12*(int(a[-1])+1)+NO[a[:-1]],float(b)))
    return o
# Hicaz (re): A bölümü. Çarşıda sabah telaşı.
A1='D4:1 Eb4:1 F#4:2 G4:1 F#4:1 Eb4:2  F#4:1 G4:1 A4:3 G4:1 F#4:2  G4:1 A4:1 Bb4:2 A4:1 G4:1 F#4:2  Eb4:1 F#4:1 G4:1 F#4:1 Eb4:2 D4:2'
A2='A4:2 D5:2 C5:1 Bb4:1 A4:2  Bb4:1 A4:1 G4:2 A4:1 G4:1 F#4:2  G4:1 F#4:1 Eb4:1 F#4:1 G4:2 F#4:1 Eb4:1  D4:3 C4:1 Eb4:1 D4:3'
A3='A4:2 D5:2 Eb5:1 D5:1 C5:2  Bb4:1 C5:1 Bb4:1 A4:1 G4:2 A4:2  F#4:1 G4:1 A4:1 G4:1 F#4:1 Eb4:1 F#4:2  Eb4:2 D4:6'
# Nihavent (sol): B bölümü. Seçkin müşteri içeri girer, ezgi açılır.
B1='D5:3 C5:1 Bb4:2 A4:2  Bb4:2 C5:1 Bb4:1 A4:2 G4:2  A4:1 Bb4:1 C5:2 Bb4:1 A4:1 G4:2  F#4:2 G4:1 A4:1 D4:4'
B2='G4:2 Bb4:2 D5:3 Eb5:1  D5:1 C5:1 Bb4:2 C5:1 Bb4:1 A4:2  Bb4:1 A4:1 G4:1 A4:1 F#4:2 Eb4:2  D4:8'
# C bölümü: ustanın sakin anı, ney uzun soluk alır.
C1='A4:8  Bb4:4 A4:4  G4:6 F#4:2  F#4:8  C5:6 Bb4:2  A4:4 G4:4  F#4:4 Eb4:4  D4:8'
KOK_A=['D','D','Gm','D','D','Gm','Cm','D'];KOK_B=['Gm','Gm','Cm','D','Gm','Cm','Eb','D'];KOK_C=['D','Gm','Cm','D','F','Cm','Eb','D']
AKOR={'D':(50,57,62,66),'Gm':(55,62,67,70),'Cm':(48,55,60,63),'Eb':(51,58,63,67),'F':(53,60,65,69)}
class Parca:
    def __init__(s,olcu,bpm):s.e=60/bpm/2;s.n=int(olcu*8*s.e*SR);s.k={k:np.zeros((2,s.n+5*SR)) for k in('kanun','ud','ney','vur')};s.r=np.random.default_rng(12)
    def koy(s,k,x,sek,v,pan):
        z=sek*s.e+s.r.normal(0,.0045);ekle(s.k[k][0],x,z,v*np.cos(pan*np.pi/2));ekle(s.k[k][1],x,z+.0004,v*np.sin(pan*np.pi/2))
    def kanunla(s,ol,ez,v=1.,ok=12,sus=True,alt=True,pan=.36):
        q=ol*8
        for m,l in nota(ez):
            if m is not None:
                a=v*s.r.uniform(.82,1.);x=lambda mm,sn:son(kanun(mm)[:int(sn*SR)],min(.35,sn*.5))
                if sus and l>=2 and s.r.random()<.5:s.koy('kanun',x(m+ok+(1 if m%12 in(2,6,9) else 2),.07),q-.16,a*.4,pan) # çarpma
                s.koy('kanun',x(m+ok,l*s.e+.9),q,a,pan)
                if alt:s.koy('kanun',x(m,l*s.e+.6),q+.015,a*.42,pan+.05)
                if sus and l>=3: # uzun ses mızrapla titretilir
                    for i in range(2,int(l*2)):s.koy('kanun',x(m+ok-(0 if i%2 else 12),.5),q+i*.5,a*(.34+.12*(i%2==0))*(1-.25*i/(l*2)),pan)
            q+=l
    def neyle(s,ol,ez,v=1.,ok=0,pan=.62):
        q=ol*8;L=nota(ez)
        for i,(m,l) in enumerate(L):
            if m is not None:
                sn=l*s.e;x=ney(m+ok)[:int((sn+.10)*SR)].copy();t=np.arange(len(x))/SR;x*=np.minimum(1,t/.045)*np.minimum(1,np.maximum(0,(sn+.10-t))/.10);nf=suz(s.r.standard_normal(len(x)),'band',[1500,5200])*np.exp(-t/.10)*.05
                on=L[i-1][0] if i else None
                if on and on!=m and abs(on-m)<=3: # komşu sesten kayarak gelir
                    j=int(.06*SR);w=np.interp(np.arange(j),[0,j],[0,1]);oran=2**((on-m)/12*(1-w));p=np.cumsum(oran);x[:j]=np.interp(p,np.arange(len(x)),x)
                s.koy('ney',x+nf,q,v*s.r.uniform(.88,1.),pan)
            q+=l
    def udla(s,ol,kok,bic='yuru',v=.8):
        yz={'yuru':[(0,0,1.),(1.5,1,.5),(2,2,.6),(3,3,.62),(4,0,.85),(5,2,.55),(6,1,.62),(7,2,.5)],'sakin':[(0,0,1.),(2,1,.6),(3,2,.55),(4,3,.7),(6,2,.55)],'tek':[(0,0,1.),(4,1,.7),(6,2,.5)]}[bic]
        for i,a in enumerate(kok):
            for z,n,g in yz:s.koy('ud',son(ud(AKOR[a][n],2)[:int(1.5*SR)],.5),(ol+i)*8+z,v*g*s.r.uniform(.85,1.),.5+.06*(n-1))
    def vurmali(s,ol,n,bic='duyek',v=1.):
        # düyek: düm tek . tek düm . tek .   araya ince tıkırtılar
        for i in range(n):
            q=(ol+i)*8;R=1+i%2
            if bic=='duyek':
                for z,k,g in((0,1,1.),(1,3,.42),(3,3,.46),(4,1,.86),(6,3,.5)):s.koy('vur',darb(k,2,R),q+z,g*v*(.62 if k==1 else .8),.52)
                for z in(2,2.5,5,5.5,7,7.5):s.koy('vur',darb(5,1,R),q+z,v*s.r.uniform(.10,.24),.47)
                if i%4==3:
                    for z,g in((7,.3),(7.33,.36),(7.66,.44)):s.koy('vur',darb(4,1,R),q+z,g*v,.5)
                s.koy('vur',son(zil()[:int(.9*SR)],.5),q+4,.05*v,.7)
            else:
                s.koy('vur',son(defv('HDrumL_Hit_v2_rr%d'%R)[:int(1.8*SR)],.8),q,.46*v,.45);s.koy('vur',son(defv('HDrumS_Hit_v2_rr%d'%R)[:int(1.*SR)],.5),q+5,.16*v,.55)
                if i%2==0:s.koy('vur',son(zil()[:int(2*SR)],1.),q+4,.07*v,.72)
    def bitir(s,ad,tepe,g):
        ir=oda(1.9,4600,.5,17);t=np.zeros((2,s.n+7*SR))
        for k,(sv,ya) in g.items():
            x=s.k[k]
            if not np.abs(x).max():continue
            x=x/np.sqrt((x[:, :s.n]**2).mean())*sv
            if k in('kanun','ud'):x=np.stack([suz(c,'high',70 if k=='ud' else 160) for c in x])
            y=yanki(x,ir,ya);m=min(y.shape[1],t.shape[1]);t[:,:m]+=y[:,:m]
        t=dongu(t,s.n);t/=np.abs(t).max();t=np.tanh(t*1.15)/np.tanh(1.15);print(ad,'ölçülen ses düzeyi',round(20*np.log10(np.sqrt((t**2).mean())),1));dongu_yaz(ad,t,tepe,'128k')
def muzik():
    # Çarşı: dükkân açıkken. 50 ölçü, giriş + A A' B B' C A
    p=Parca(50,98);A=A1+' '+A2;AA=A1+' '+A3;Bb=B1+' '+B2
    p.udla(0,['D','D']);p.vurmali(0,2)
    p.kanunla(2,A);p.udla(2,KOK_A);p.vurmali(2,8)
    p.kanunla(10,AA,.9);p.neyle(10,AA,.62);p.udla(10,KOK_A);p.vurmali(10,8)
    p.neyle(18,Bb,1.);p.udla(18,KOK_B,'sakin');p.vurmali(18,8,v=.8)
    for i,a in enumerate(KOK_B): # neyin altında kanun kırık akor
        for z,n in((1,1),(2,2),(3,3),(5,2),(6,3),(7,1)):p.koy('kanun',son(kanun(AKOR[a][n]+12)[:int(.9*SR)],.5),(18+i)*8+z,.30,.3)
    p.kanunla(26,Bb,.95);p.neyle(26,Bb,.5);p.udla(26,KOK_B);p.vurmali(26,8)
    p.neyle(34,C1,.95);p.udla(34,KOK_C,'sakin',.9);p.vurmali(34,8,'def')
    p.kanunla(35,'-:4 D5:1 C5:1 Bb4:1 A4:1  -:8  -:4 A4:1 G4:1 F#4:1 Eb4:1  -:8  -:4 C5:1 Bb4:1 A4:1 G4:1  -:8  -:4 F#4:1 Eb4:1 D4:2',.55,sus=False)
    p.kanunla(42,AA);p.neyle(46,A3,.6);p.udla(42,KOK_A);p.vurmali(42,8)
    p.bitir('muzik-carsi',.72,{'kanun':(.165,.20),'ud':(.125,.14),'ney':(.120,.34),'vur':(.078,.13)})
    # Atölye: giriş, sabah ve akşam ekranları. Aynı ezginin ağır, vurmalısız hâli
    p=Parca(18,66);p.udla(0,['D','D'],'sakin',.9);p.kanunla(2,A1,.9,alt=True);p.udla(2,KOK_A[:4],'sakin');p.neyle(6,A3,.95);p.udla(6,KOK_A[4:],'sakin');p.vurmali(6,4,'def',.7)
    p.neyle(10,C1.split('  C5:6')[0],.9);p.udla(10,KOK_C[:4],'sakin');p.kanunla(14,A3,.85);p.udla(14,KOK_A[4:],'sakin');p.vurmali(10,8,'def',.6)
    p.bitir('muzik-atolye',.72,{'kanun':(.15,.30),'ud':(.13,.22),'ney':(.12,.42),'vur':(.034,.3)})
if 'efekt' in NE:efektler()
if 'ortam' in NE:ortam()
if 'muzik' in NE:muzik()
