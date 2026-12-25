"""Efektleri gerçek kayıtlardan hazırlar: python3 araclar/ses_kayit.py KUTUPHANE [ad...]
KUTUPHANE: https://github.com/Robj1925/free-sfx-library içindeki sounds/ klasörü. Kullanılan bütün kayıtlar CC0 1.0.
Her kayıt kesilir, dip gürültüsü alınır, aynı küçük atölye yankısına konur ve düzeyi ayarlanır. numpy, scipy, ffmpeg ister."""
import os,subprocess,sys
import numpy as np
from scipy.signal import fftconvolve,butter,sosfilt,stft,istft
SR=44100;KUT=sys.argv[1].rstrip('/')+'/';SEC=sys.argv[2:]
CIK=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'ses')
L='lavender-cc0-sounds/';BB=L+'BB_Retail Therapy Sample Pack/';SM=L+'bb - Smol Mechanisms (May 2021)/';RP=L+'kenney_rpgaudio/Audio/';IM=L+'kenney_impactsounds/Audio/';R8=L+'80-CC0-RPG-SFX/';BI=L+'Micro Pack - Kitchen Knives/'
kullan=set()
def suz(x,t,f,o=2):return sosfilt(butter(o,np.array(f)/(SR/2),t,output='sos'),x)
def temizle(x,k=1.6): # kaydın en sessiz yerinden gürültü izi çıkarılıp düşülür
    if len(x)<8192:return x
    f,t,Z=stft(x,SR,nperseg=1024,noverlap=768);A=np.abs(Z);e=A.sum(0);n=A[:,e<=np.percentile(e,8)].mean(1,keepdims=True);m=np.clip(1-k*n/(A+1e-9),.06,1);m=(m+np.roll(m,1,1)+np.roll(m,-1,1))/3;return istft(Z*m,SR,nperseg=1024,noverlap=768)[1][:len(x)]
def al(yol,a=None,sn=None,once=.004,gur=True): # a: başlama sn, None ise ilk vuruş
    kullan.add(yol);r=subprocess.run(['ffmpeg','-v','error','-i',KUT+yol,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;x=np.frombuffer(r,np.float32).astype(float)
    if gur:x=temizle(x)
    if a is None:i=max(0,int(np.argmax(np.abs(x)>.18*np.abs(x).max())-once*SR))
    else:i=int(a*SR)
    x=x[i:i+int(sn*SR)] if sn else x[i:];x=x-x.mean();x=uc(x);return x/np.abs(x).max()
def uc(x,g=.0015,c=.02):
    x=x.copy();n=int(g*SR);x[:n]*=np.linspace(0,1,n);n=min(len(x)//2,int(c*SR));x[-n:]*=np.cos(np.linspace(0,np.pi/2,n));return x
def perde(x,y):k=2**(y/12);n=int(len(x)/k);return np.interp(np.arange(n)*k,np.arange(len(x)),x)
def kar(*p): # (ses, başlama sn, düzey)
    h=np.zeros(max(int(s*SR)+len(x) for x,s,v in p))
    for x,s,v in p:i=int(s*SR);h[i:i+len(x)]+=x*v
    return h
def oda():
    r=np.random.default_rng(3);n=int(.42*SR);o=[]
    for k in range(2):
        x=suz(suz(r.standard_normal(n)*np.exp(-6.5*np.arange(n)/n),'low',5200),'high',220)
        for d,a in((.009,.7),(.016,.5),(.026,.4)):x[int((d+.0013*k)*SR)]+=a*3
        o.append(x/np.sqrt((x**2).sum()))
    return o
IR=oda()
TEPE={'tikla':.36,'surgu':.2,'tane':.25,'surt':.3,'ov':.3,'al':.36,'koy':.42,'yapis':.6,'kopur':.3} # en yüksek uç: eli sık değen sesler kısık kalır
def yaz(ad,x,db=-17,m=.14): # db: en gür 60 ms'nin düzeyi
    if SEC and ad.rstrip('0123456789') not in SEC:return
    x=suz(x,'high',70);y=[fftconvolve(x,ir)*m for ir in IR]
    for c in y:c[:len(x)]+=x
    y=np.array(y);n=int(.06*SR);q=np.sqrt(np.convolve((y**2).mean(0),np.ones(n)/n,'same').max());y*=10**(db/20)/q;p=np.abs(y).max();t=TEPE.get(ad.rstrip('0123456789'),.62)
    if p>t:y*=max(t/p,.5) if p>2*t else t/p
    y=np.clip(y,-t,t)
    j=np.nonzero(np.abs(y).max(0)>.0025)[0][-1]+1;y=np.array([uc(c[:j],.0006,.03) for c in y]);ham=(np.clip(y,-1,1).T*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-map_metadata','-1','-fflags','+bitexact','-c:a','pcm_s16le',os.path.join(CIK,ad+'.wav')],input=ham,check=True);print(ad,round(j/SR,2),'sn')
tahta=lambda i:al(IM+f'impactWood_light_00{i}.ogg',gur=False)
# düğme: gerçek bir düğmenin tıkı, altında hafif ahşap
for i in(1,2,3):yaz(f'tikla{i}',kar((suz(al(SM+f'Click Button {i}.wav',sn=.07),'low',7500),0,.8),(tahta(i),0,.55)),-23,.06)
# teklif çubuğu: çevrilen kapağın tek tek dişleri
for i,a in enumerate((.06,.26,.44,.74)):yaz(f'surgu{i+1}',suz(al(L+'bb - Pill Bottles (Jun 2021)/Twist Cap 1.wav',a-.008,.045),'low',9000),-29,.04)
# takıyı eline al, bırak
for i,(f,p) in enumerate(((R8+'chain_01.ogg',-2),(R8+'chain_02.ogg',-1),(R8+'item_misc_05.ogg',-2))):yaz(f'al{i+1}',suz(perde(al(f,sn=.34,gur=False),p),'low',7500),-24)
for i,(f,s) in enumerate(((R8+'item_misc_04.ogg',.2),(R8+'chain_02.ogg',.16),(R8+'item_coins_01.ogg',.18))):yaz(f'koy{i+1}',kar((al(RP+'dropLeather.ogg',sn=.2),0,1.),(suz(al(f,sn=s,gur=False),'low',8000),.012,.34)),-20)
# çelik kefe
for i,f in enumerate((BB+'Metal Lid 6.wav',BB+'Metal Lid 1.wav')):yaz(f'terazi{i+1}',kar((suz(al(f,None if i else .2,.5),'low',8500),0,1.),(suz(al(R8+('chain_01.ogg' if i else 'item_misc_05.ogg'),sn=.3,gur=False),'low',9500),.02,.4)),-18)
# mihenk taşına sürtme, bezle ovma
for i,(n,a) in enumerate(((3,.24),(4,.24),(6,.16))):yaz(f'surt{i+1}',suz(uc(al(BI+f'Small Knife - Scrape {n}.wav',a,.25),.03,.08),'low',8500),-24,.08)
for i,(n,a) in enumerate(((6,.07),(6,.38),(7,.05),(7,.6))):yaz(f'ov{i+1}',suz(suz(uc(al(BB+f'Smooth Texture {n}.wav',a,.29),.045,.10),'low',6000),'high',220),-26,.06)
# asit: damla ve köpürme
yaz('damla',al(L+'40-cc0-water-splash-slime-sfx/bubble_02.ogg',gur=False),-20)
yaz('kopur',uc(suz(al(L+'bb - Bottle Plops (Apr 2021)/Plop - Viscous 5.wav',.95,1.3,gur=False),'band',(700,7500)),.08,.5),-26,.08)
yaz('cam',perde(al(IM+'impactGlass_light_000.ogg',gur=False),5),-23)
yaz('yapis',kar((al(RP+'metalLatch.ogg',sn=.14),0,1.),(al(IM+'impactMetal_light_001.ogg',gur=False),.004,.5)),-17,.10)
# altın taneleri
for i,(n,a) in enumerate(((5,.0),(5,.085),(5,.41),(1,.13),(1,.42),(1,.97))):yaz(f'tane{i+1}',suz(perde(al(BB+f'Shaking Box of Screws {n}.wav',a,.13),3),'high',1500),-28,.07)
yaz('bosalt',kar((suz(perde(al(BB+'Shaking Box of Screws 5.wav',0),2),'high',1100),0,1.),(al(RP+'handleCoins2.ogg'),.12,.5)),-20)
yaz('erit',uc(suz(al('redeclipse-ambience/fire_loop.ogg',.2,2.0,gur=False),'high',420),.12,.7),-20,.05)
# para: alırken banknot ve bozukluk, satarken çekmece, zil ve bozukluk
yaz('alis',kar((al(BB+'Shoofing Papers 1.wav',sn=.32),0,.55),(al(RP+'handleCoins.ogg'),.26,1.)),-19)
yaz('satis',kar((al(RP+'metalLatch.ogg',sn=.2),0,.7),(al(L+'100-CC0-SFX/bell_02.ogg',gur=False),.07,.55),(al(RP+'handleCoins.ogg'),.22,.9)),-18)
yaz('kapi',kar((al(RP+'doorOpen_1.ogg'),0,.8),(al(L+'100-CC0-SFX/bell_03.ogg',gur=False),.34,.5)),-21,.2)
yaz('olmadi',kar((perde(al(IM+'impactWood_medium_001.ogg',gur=False),6),0,.9),(perde(al(IM+'impactWood_medium_002.ogg',gur=False),2),.15,1.)),-20)
if not SEC:open('/tmp/kullanilan.txt','w').write('\n'.join(sorted(kullan)))
