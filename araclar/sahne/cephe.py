import sys;from ortak import *;from carsi import *
W0,H0,ORN=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3])
sifirla();kur(W0,H0,ORN,maruz=.62);dunya((1,.80,.58),.10)
FY=0.;CX,CW=4.15,3.0       # koridor
bo=mal('yesilB','#0f3029','#184238',rough=.42,olc=3,bump=.10,bolc=40,coat=.2);bo2=mal('yesilK','#0b231e','#12322a',rough=.5,olc=3)
zemin(-7.6,7.4,-6.6,.0);zemin(CX-CW/2,CX+CW/2,0,27)
koridor(CX,CW,.36,25.6,2.72,[],ph=1)
# on duvar: kemer agzi disinda sivali tas
S=siva();h=CW*.46;zt=2.72
kut(-7,2.28,.0,.40,2.95,5.4,S,0);kut(-7,-4.55,.0,.40,0,2.95,S,0);kut(2.28,CX-CW/2,.0,.40,0,5.4,S,0);kut(CX+CW/2,7,.0,.40,0,5.4,S,0)
vs=[];fs=[];n=32
for i in range(n+1):
    a=math.pi*i/n;vs+=[(CX-CW/2*math.cos(a),.0,zt+h*math.sin(a)),(CX-CW/2*math.cos(a),.0,5.4)]
for i in range(n):fs.append((2*i,2*i+2,2*i+3,2*i+1))
nes('ay',vs,fs,S);kemer(CX,CW,-.05,.40,zt,h,0,kal=.30,n=21)
for s in(-1,1):
    x=CX+s*(CW/2+.15);kut(x-.17,x+.17,-.07,.3,0,zt-.12,tas(),.02);kut(x-.22,x+.22,-.12,.3,zt-.14,zt+.0,tas(),.02);kut(x-.21,x+.21,-.11,.3,0,.42,tas(),.02)
# duvarin ustunde silme ve soluk kalem isi serit
kut(-7,CX-CW/2-.32,-.05,.02,3.62,3.72,tas(),.012)
o=nes('serit',[(-7,-.006,3.74),(CX-CW/2-.30,-.006,3.74),(CX-CW/2-.30,-.006,4.30),(-7,-.006,4.30)],[(0,1,2,3)],mal('seritM',rough=.95,resim='serit.png',rolc=(1.,1.)),[(0,.36),(9.4,.36),(9.4,.64),(0,.64)])
# sol ucta cinili ayak
o=nes('cn',[(-7,-.012,.55),(-4.72,-.012,.55),(-4.72,-.012,1.9),(-7,-.012,1.9)],[(0,1,2,3)],mal('ciniM',rough=.28,resim='cini.png',rolc=1.,coat=.3),[(0,0),(1.7,0),(1.7,1.0),(0,1.0)]);kut(-7,-4.7,-.05,.0,1.9,1.98,tas(),.01);kut(-7,-4.7,-.05,.0,.45,.55,tas(),.01)
# ---- dukkan cephesi ----
X0,X1=-4.6,2.30;D0=-.30
V=[(-4.36,-1.98),(-.62,2.06)];K=(-1.76,-.84);ZA,ZU=.74,2.42
def cer(x0,x1,z0,z1,y0=D0,y1=.02,m=bo,b=.012):return kut(x0,x1,y0,y1,z0,z1,m,b)
cer(X0,X1,ZU+.02,ZU+.14);cer(X0-.06,X1+.06,ZU+.80,ZU+.92,D0-.10);cer(X0-.03,X1+.03,ZU+.74,ZU+.80,D0-.05)
cer(X0,X1,ZU+.14,ZU+.74,D0+.03)                      # tabela zemini
for x0,x1 in[(X0,V[0][0]),(V[0][1],K[0]),(K[1],V[1][0]),(V[1][1],X1)]:
    cer(x0,x1,0,ZU+.02);
    if x1-x0>.15:cer(x0+.05,x1-.05,.80,ZU-.12,D0-.016,D0+.01,bo2,.01)
for x0,x1 in V:
    cer(x0,x1,.10,ZA);cer(x0-.02,x1+.02,ZA-.05,ZA+.01,D0-.07);n=3;w=(x1-x0)/n
    for i in range(n):cer(x0+w*i+.06,x0+w*(i+1)-.06,.20,ZA-.13,D0-.018,D0+.01,bo2,.014)
kut(X0-.05,X1+.05,D0-.05,.02,0,.12,tas(),.012)
# pirinc ince citalar yalniz camlarin cevresinde
P=pirinc()
for x0,x1 in V:
    for a in[(x0,x1,ZA+.01,ZA+.028),(x0,x1,ZU-.0,ZU+.018),(x0,x0+.018,ZA,ZU),(x1-.018,x1,ZA,ZU)]:kut(a[0],a[1],D0-.012,D0+.01,a[2],a[3],P,.003)
# vitrin ici
ic1=mal('kumasK','#e2cfa8','#f0e2c2',rough=.95,olc=30,sheen=.4,bump=.1);ic2=mal('kumasY','#4a1219','#661c26',rough=.95,olc=30,sheen=.8,bump=.12)
for (x0,x1),mm in zip(V,(ic1,ic2)):
    kut(x0,x1,.36,.40,ZA,ZU+.02,mm,0);kut(x0,x1,D0+.02,.40,ZA-.02,ZA+.012,mm,0);kut(x0-.02,x0,D0,.4,ZA,ZU,ceviz(),0);kut(x1,x1+.02,D0,.4,ZA,ZU,ceviz(),0);kut(x0,x1,D0,.4,ZU,ZU+.02,ceviz(),0)
    alan(((x0+x1)/2,D0+.07,ZU-.02),((x0+x1)/2,.26,1.35),x1-x0-.1,.05,46,(1,.83,.58));alan(((x0+x1)/2,-.05,ZU-.01),((x0+x1)/2,.12,ZA),x1-x0-.1,.10,22,(1,.83,.58))
    for x in np.linspace(x0+.25,x1-.25,5):c=torna([(0,-.004),(.026,-.004),(.03,.01)],mal('spot','#ffe6bc',emis=14),16);c.location=(x,D0+.10,ZU-.006)
    nes('cam',[(x0,D0+.005,ZA),(x1,D0+.005,ZA),(x1,D0+.005,ZU),(x0,D0+.005,ZU)],[(0,1,2,3)],cam())
# sol vitrin: bilezik askilari
x0,x1=V[0];ah=mal('aski','#5a3520','#74482a',rough=.5,olc=6,coat=.3);B=[bilezik(.122,t,altin(22)) for t in(0,1,2)]+[bilezik(.122,2,altin(18))]
for b in B:b.location=(0,0,-60)
for r,(z,y) in enumerate([(2.29,.20),(1.90,.13),(1.51,.06)]):
    o=boruY([(x0+.05,y,z),(x1-.05,y,z)],.026,ah,16);x=x0+.13;t=int(rs.integers(0,4));k=int(rs.integers(5,9))
    for xx in(x0+.05,x1-.05):kut(xx-.02,xx+.02,y,.38,z-.03,z+.03,ah,.006)
    while x<x1-.12:
        if k==0:
            t=(t+int(rs.integers(1,4)))%4;k=int(rs.integers(4,9));x+=.05
            if rs.random()<.25:x+=.07
        s=.94+.14*rs.random();kopya(B[t],(x,y,z-.122*s+.030),(rs.normal(0,.05),math.pi/2+rs.normal(0,.10),-.80+rs.normal(0,.10)),s);x+=.066+.010*rs.random();k-=1
# altta: egik kadife tablalarda zincir ve yuzukler
kd=mal('kadifeK','#5a1620','#741f2b',rough=.95,sheen=.9,olc=40)
for i in range(4):
    cx=x0+.31+i*.587;o=kut(cx-.25,cx+.25,-.12,.12,.0,.03,kd if i%2 else mal('kadifeL','#1d2b48','#2a3b60',rough=.95,sheen=.9,olc=40),.008);o.location=(cx,.0,ZA+.12);o.rotation_euler=(.62,0,rs.normal(0,.02));bpy.context.view_layer.update();Mx=o.matrix_world
    a=altin([22,18,22,14][i])
    if i%2==0:
        for j in range(7):
            u=-.21+j*.07;o2=boruY([Mx@Vector((u+.010*math.sin(k*1.1),-.10+.20*k/11,.024)) for k in range(12)],.0065,a,7)
    else:
        for j in range(6):
            for q in range(3):
                rr=boruY([(.020*math.cos(t),0,.020*math.sin(t)) for t in np.linspace(0,math.tau,20,endpoint=False)],.0045,a,7,kap=True);rr.location=Mx@Vector((-.2+j*.08,-.07+q*.07,.028));rr.rotation_euler=(.3,0,rs.normal(0,.2));to=torna([(0,.012),(.010,.006),(.012,-.004),(0,-.008)],a,10);to.location=rr.location+Vector((0,-.004,.022))
# sag vitrin: bustler, setler
x0,x1=V[1];bm_=mal('bustM','#d9c9aa','#e9dcc2',rough=.85,olc=20,sheen=.3)
for i,(x,y,z,s,a,uc) in enumerate([(x0+.42,.10,1.42,2.15,22,0),(x0+1.16,.17,1.66,2.35,22,1),(x0+1.98,.08,1.40,2.05,18,2)]):
    kut(x-.22,x+.22,y-.02,.38,ZA,z-.10*s+.0,ic2,.006);b=bust(bm_,s);b.location=(x,y,z-.045*s);b.scale=(s,)*3;b.rotation_euler=(0,0,[.12,0,-.16][i])
    m=altin(a);pt=gerdan(b,.100,[.10,.115,.095][i],.125,m,.0105,adet=46)
    mid=pt[len(pt)//2]
    if uc==0:disk(mid+Vector((0,-.012,-.085)),.092,m,.007,(math.pi/2-.25,0,0))
    if uc==1:
        n=len(pt)
        for k in range(-4,5):q=pt[n//2+k*4];R=.056-.005*abs(k);disk(q+Vector((0,-.012,-R*1.15)),R,m,.005,(math.pi/2-.2,0,k*.05))
    if uc==2:
        for k in(-1,0,1):o=torna([(0,.11),(.012,.09),(.026,.04),(.02,.01),(0,0)],m,16,sy=.4);o.location=mid+Vector((k*.03,-.014,-.12+.012*abs(k)));o.rotation_euler=(0,-k*.35,0)
    if i==1:gerdan(b,.062,.055,.165,m,.0065,adet=36)
# mahfazalar ve kupe standi
for x,c in[(x0+.80,'#1d2b48'),(x0+1.60,'#143c34'),(x0+2.40,'#5a1c22')]:
    k=mal('mah'+c,c,rough=.7,sheen=.4);kut(x-.12,x+.12,-.16,.06,ZA+.012,ZA+.06,k,.008);q=kut(x-.12,x+.12,-.012,.012,0,.2,k,.008);q.location=(x,.09,ZA+.15);q.rotation_euler=(-.28,0,0)
    kut(x-.10,x+.10,-.14,.045,ZA+.055,ZA+.066,mal('ipek','#e9dcc2',rough=.6,sheen=.6),.004);a=altin(22 if c!='#143c34' else 14)
    boruY([(x+.066*math.cos(t),-.05+.058*math.sin(t),ZA+.074) for t in np.linspace(0,math.tau,40,endpoint=False)],.0075,a,8,kap=True,burma=12,yiv=.2)
# kapi: icerisi aydinlik
kx0,kx1=K;kp=mal('kapiM','#3b1f12','#6a3f26',rough=.42,olc=5,germe=(8,8,1),bump=.2,coat=.3)
for a in[(kx0,kx0+.10,.12,ZU),(kx1-.10,kx1,.12,ZU),(kx0+.1,kx1-.1,.12,.86),(kx0+.1,kx1-.1,ZU-.13,ZU)]:kut(a[0],a[1],-.20,-.14,a[2],a[3],kp,.01)
kut(kx0+.17,kx1-.17,-.215,-.19,.24,.74,kp,.02);nes('cam',[(kx0+.1,-.17,.86),(kx1-.1,-.17,.86),(kx1-.1,-.17,ZU-.13),(kx0+.1,-.17,ZU-.13)],[(0,1,2,3)],cam())
boruY([(kx1-.05,-.25,1.02),(kx1-.05,-.265,1.08),(kx1-.05,-.265,1.32),(kx1-.05,-.25,1.38)],.012,P,10)
# iceri: raf duvari
kut(-3.6,1.6,2.6,2.66,0,3.2,mal('icduvar','#a77c48','#c29a63',rough=.9),0);kut(kx0-.8,kx1+.9,1.5,1.95,0,1.02,ceviz(),.02);nokta((-1.3,.9,2.35),46,.12)
for z in(1.35,1.75,2.15):
    kut(-2.4,.2,2.35,2.6,z-.02,z,ceviz(),0)
    for x in np.arange(-2.3,.1,.13):
        if rs.random()<.8:kut(x,x+.09,2.4,2.55,z,z+.08+.16*rs.random(),mal('kt%d'%rs.integers(0,4),['#5a1c22','#1d2b48','#d9c9a6','#143c34'][rs.integers(0,4)],rough=.8),.004)
insan(-1.12,2.0,1.7,'#4a4238',0);lamba(-1.45,1.2,2.12,.8,.6,10)
# tabela: yaldizli harf, isikla aydinlanan
yl=mal('yaldizH','#c8963e','#e3b75e',rough=.32,metal=1,olc=14);yazi('Bazaar Gold',(X0+X1)/2,D0+.022,ZU+.44,.52,yl,'baslik-latin.ttf',.016)
yazi('KUYUMCU   ·   KAPALIÇARŞI',(X0+X1)/2,D0+.024,ZU+.205,.105,yl,'metin-latin-ext-700.ttf',.004) if 0 else None
for x in(-3.9,-1.15,1.6):
    boruY([(x,D0+.0,ZU+.92),(x,D0-.10,ZU+1.10),(x,D0-.32,ZU+1.12),(x,D0-.42,ZU+1.02)],.012,mal('demir','#17130f',rough=.5,metal=.6),8);o=torna([(.02,.07),(.05,.05),(.085,0),(.08,0),(.0,.04)],mal('demir'),24);o.location=(x,D0-.44,ZU+.95);o.rotation_euler=(-.5,0,0)
    c=torna([(0,-.01),(.03,.0),(.03,.02)],mal('spot'),12);c.location=(x,D0-.43,ZU+.962);l=alan((x,D0-.46,ZU+.93),(x,D0,ZU+.40),.10,.10,17,(1,.78,.48),2.4)
# kapinin yaninda tabure ve cay tepsisi, yerde kilim
kl=nes('kilim',[(kx0-.18,-1.18,.008),(kx1+.22,-1.24,.008),(kx1+.26,-.42,.008),(kx0-.14,-.38,.008)],[(0,1,2,3)],mal('kilimM',rough=1,resim='kilim.png',rolc=1.),[(0,0),(.62,0),(.62,1),(0,1)])
tx,ty=2.62,-.62
for a in range(3):q=a*2.094+.4;boruY([(tx+.14*math.cos(q),ty+.14*math.sin(q),0),(tx+.09*math.cos(q),ty+.09*math.sin(q),.44)],.017,ceviz(),8)
o=torna([(0,.47),(.17,.47),(.18,.455),(.17,.435),(0,.435)],ceviz(),36);o.location=(tx,ty,0);o=torna([(0,.478),(.125,.478),(.135,.495),(.14,.495),(.128,.472),(0,.472)],mal('kalay','#b9b4a8','#d8d4ca',rough=.25,metal=1),36);o.location=(tx,ty,0)
for dx,dy in((-.045,-.02),(.05,.025)):
    c=torna([(0,.482),(.022,.484),(.024,.50),(.017,.53),(.021,.556),(.019,.556),(.0,.55)],mal('cay','#7a1f08','#8f2a0c',rough=.08,coat=1.),20);c.location=(tx+dx,ty+dy,0)
# isiklar: soldan ve yukaridan gelen gun isigi yumusak, koridordan sicak
alan((-3.5,-6.5,5.6),(-.5,0,1.4),3.0,1.6,150,(1,.90,.76));alan((5.5,-5,4.6),(3.6,0,1.6),1.6,1.2,46,(1,.80,.56))
lamba(2.52,-1.5,3.10,1.15,2.0,30)
kamera((2.9,-12.6,1.62),(2.9,0,1.62),40,-3.0/11.34,.020,dof=12.4,f=1.6)
yaz(sys.argv[4])
