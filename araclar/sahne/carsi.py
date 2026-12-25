from ortak import *
def tonoz(cx,w,y0,y1,z0,h,m,n=28):
    vs=[];uv=[];fs=[];M=max(2,int((y1-y0)/.8))
    for j in range(M+1):
        y=y0+(y1-y0)*j/M
        for i in range(n+1):a=math.pi*i/n;vs.append((cx-w/2*math.cos(a),y,z0+h*math.sin(a)));uv.append((i/n*2,(y-y0)/3.2))
    for j in range(M):
        for i in range(n):k=j*(n+1)+i;fs.append((k,k+n+1,k+n+2,k+1))
    return nes('tonoz',vs,fs,m,uv,yum=True)
def kemer(cx,w,y,d,z0,h,t,kal=.16,n=17,renk=None):
    renk=renk or [mal('tasK','#b9a27a','#d3bf97',rough=.9,olc=6,bump=.4),mal('tasR','#7d3a2b','#96503c',rough=.9,olc=6,bump=.4)]
    for i in range(n):
        a0=math.pi*(i+.03)/n;a1=math.pi*(i+.97)/n;vs=[]
        for yy in(y,y+d):
            for a in(a0,(a0+a1)/2,a1):
                for k in(0,kal):vs.append((cx-(w/2+k)*math.cos(a),yy,z0+(h+k)*math.sin(a)))
        f=[(0,1,3,2),(2,3,5,4),(6,8,9,7),(8,10,11,9),(0,2,8,6),(2,4,10,8),(1,7,9,3),(3,9,11,5),(0,6,7,1),(4,5,11,10)];nes('kt',vs,f,renk[i%2])
def lamba(x,y,z,s=1.,ip=1.,g=18):
    # pirinc kubbeli, cam kureli cars lambasi
    p=pirinc();o=torna([(.012,.30),(.03,.27),(.05,.21),(.10,.16),(.17,.10),(.175,.085),(.0,.10)],p,32);o.location=(x,y,z);o.scale=(s,)*3
    c=torna([(0,-.075)]+[(.085*math.sin(a),-.075*math.cos(a)+.03) for a in np.linspace(.2,2.7,12)],mal('ampul','#ffd9a0',emis=9),24);c.location=(x,y,z+.02);c.scale=(s,)*3
    boruY([(x,y,z+.3*s),(x,y,z+.3*s+ip)],.006,mal('demir','#17130f',rough=.5,metal=.6),6)
    nokta((x,y,z-.10*s),g,.09)
def insan(x,y,h,c,yon=0,m2=None):
    k=mal('ku'+c,c,rough=.95);o=torna([(.09,.0),(.12,.05),(.13,.45),(.17,.75),(.20,1.0),(.215,1.25),(.20,1.38),(.10,1.46),(.06,1.5)],k,24,sy=.62);o.location=(x,y,0);o.scale=(h/1.72,)*3;o.rotation_euler=(0,0,yon)
    b=torna([(0,1.47)]+[(.085*math.sin(a),1.60-.115*math.cos(a)) for a in np.linspace(.3,3.1,12)],mal('sac','#241710',rough=.8),20);b.location=(x,y,0);b.scale=(h/1.72,)*3
def yanDukkan(x,y0,y1,s,i):
    """s: -1 soldaki duvar (yuzu +x), 1 sagdaki"""
    c=['#143c34','#5a1c22','#1d2b48','#4a2f1a'][i%4];b=mal('boyaD'+c,c,rough=.45,olc=4,bump=.12,coat=.15);w=.10
    def K(a0,a1,z0,z1,d0,d1,m,bev=.01):x0,x1=(x-d1,x-d0) if s>0 else (x+d0,x+d1);return kut(x0,x1,a0,a1,z0,z1,m,bev)
    K(y0,y1,2.45,2.98,0,.16,b);K(y0,y1,0,.62,0,.10,b);K(y0,y0+w,.62,2.45,0,.13,b);K(y1-w,y1,.62,2.45,0,.13,b);K((y0+y1)/2-.03,(y0+y1)/2+.03,.62,2.45,0,.09,b)
    K(y0+w,y1-w,.62,2.45,-.02,.0,mal('arkaV','#e9c58c','#f5ddb0',rough=.9,emis=.55),0)
    a=altin(22);r=rs
    for z in(.98,1.32,1.66,2.0):
        K(y0+w,y1-w,z-.012,z,0,.10,ceviz(),0)
        for yy in np.arange(y0+w+.07,y1-w-.03,.085):
            if r.random()<.86:
                t=r.integers(0,3);X=x-s*.055
                if t<2:o=kopya(_bz(),(X,yy,z+.075),(0,math.pi/2,0),(1.1,1.1,1.1))
                else:K(yy-.028,yy+.028,z,z+.09+.05*r.random(),.03,.07,mal('kutuK'+str(r.integers(0,3)),['#5a1c22','#1d2b48','#d9c9a6'][r.integers(0,3)],rough=.8),.004)
    # tabela yazisi yerine yaldiz serit
    K(y0+.35,y1-.35,2.66,2.78,.16,.168,mal('yaldiz','#a8803c','#c9a055',rough=.5,metal=.7),.003)
    alan((x-s*.16,(y0+y1)/2,2.40),(x-s*.05,(y0+y1)/2,1.2),.05,y1-y0-.2,16,(1,.80,.52))
_z=[None]
def _bz():
    if _z[0] is None:_z[0]=bilezik(.062,1,altin(22));_z[0].location=(0,0,-50)
    return _z[0]
def zemin(x0,x1,y0,y1):
    # tek tek asinmis taslar
    kut(x0,x1,y0,y1,-.2,-.03,mal('derz','#3a3026',rough=1),0);y=y0;j=0
    ms=[mal('zt%d'%i,a,b,rough=.42,olc=5,bump=.35,bolc=16,spec=.6) for i,(a,b) in enumerate([('#8c7b63','#a59377'),('#7d6c55','#978467'),('#988871','#b3a285')])]
    while y<y1:
        d=.42+.1*rs.random();x=x0-rs.random()*.6
        while x<x1:
            w=.55+.4*rs.random();o=kut(x+.008,x+w-.008,y+.008,y+d-.008,-.08,rs.normal(0,.003),ms[rs.integers(0,3)],.014);o.rotation_euler=(rs.normal(0,.003),rs.normal(0,.003),0);x+=w
        y+=d
def koridor(cx,w,y0,uz,z0=2.98,insanlar=(),lam=True,ph=0):
    h=w*.46;tonoz(cx,w,y0,y0+uz,z0,h,mal('tonozM',rough=.93,resim='tonoz2.png',rolc=(1.,1.)))
    a=3.2;n=int(uz/a)
    for i in range(n+1):
        y=y0+i*a;kemer(cx,w-.02,y,.34,z0,h-.02,0,kal=-.17,n=19)
        for s in(-1,1):
            x=cx+s*w/2;kut(min(x,x-s*.17),max(x,x-s*.17),y,y+.34,0,z0+.02,siva(),.02);kut(min(x,x-s*.22),max(x,x-s*.22),y-.04,y+.38,z0-.10,z0+.03,tas(),.015);kut(min(x,x-s*.2),max(x,x-s*.2),y-.02,y+.36,0,.35,tas(),.015)
        if i<n:
            for s in(-1,1):yanDukkan(cx+s*w/2,y+.38,y+a-.04,s,i*2+(s>0)+ph)
            if lam:lamba(cx,y+a/2+.17,z0+.12,1.15,h-.5,26)
    # uctaki aydinlik cikis
    kut(cx-w/2,cx+w/2,y0+uz,y0+uz+.05,0,z0+h,mal('uc','#d9a866',emis=.42),0)
    for q in insanlar:insan(*q)
