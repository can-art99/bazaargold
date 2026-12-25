# Tezgahtaki aletler ve toptancinin cantasi: tepeden bakis, saydam zemin. 100 birim = oyunda 100 birim. python3 alet.py ad
import sys;from ortak import *
import cv2
ad=sys.argv[1];sifirla()
OL={'mercek':(300,300,900),'bez':(76,66,456),'miknatis':(68,72,408),'asit':(60,124,480),'canta':(490,380,1470),'kalem':(150,34,900),'isik':(300,300,900)}[ad]
w,h,px=OL;s=kur(px,round(px*h/w),48,maruz={'miknatis':-1.0,'canta':-.95,'asit':-.75,'isik':-.7,'kalem':-.6}.get(ad,-.45));s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA';dunya((1,.90,.76),.55)
K=100. if ad in('mercek','canta','isik') else 30.
def kap(pts,z0,z1,m,bev=.03,n=3):  # duz sekli kalinlastir
    b=bmesh.new();vs=[b.verts.new((x,y,z0)) for x,y in pts];f=b.faces.new(vs);r=bmesh.ops.extrude_face_region(b,geom=[f]);bmesh.ops.translate(b,vec=(0,0,z1-z0),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(b,faces=b.faces);me=bpy.data.meshes.new('k');b.to_mesh(me);b.free();me.materials.append(m);o=bpy.data.objects.new('k',me);bpy.context.collection.objects.link(o)
    if bev:k=o.modifiers.new('b','BEVEL');k.width=bev;k.segments=n;k.limit_method='ANGLE';k.angle_limit=.6
    return o
def yk(x0,x1,y0,y1,r,n=8):
    P=[]
    for cx,cy,a in((x1-r,y1-r,0),(x0+r,y1-r,1),(x0+r,y0+r,2),(x1-r,y0+r,3)):
        for i in range(n+1):q=(a+i/n)*math.pi/2;P.append((cx+r*math.cos(q),cy+r*math.sin(q)))
    return P
U=w/K
if ad=='mercek':
    pr=mal('pr','#a87430','#d8a850',rough=.26,metal=1,olc=5)
    o=torna([(.74,-.05),(.745,.02),(.77,.07),(.81,.085),(.85,.07),(.875,.02),(.87,-.05)],pr,120)
    boruY([(.755*math.cos(a),.755*math.sin(a),.06) for a in np.linspace(0,math.tau,120,endpoint=False)],.012,mal('ip','#5e3a10',rough=.5,metal=1),8,kap=True)
    a=-math.pi/2+.62;R=Matrix.Rotation(a-math.pi/2,4,'Z')@Matrix.Rotation(-math.pi/2,4,'X')
    for P,m in(([(.0,.84),(.05,.84),(.055,.90),(.085,.92),(.085,.97),(.06,.99),(.065,1.04)],pr),([(.066,1.04),(.075,1.1),(.095,1.25),(.10,1.42),(.085,1.56),(.075,1.60)],mal('sap','#3a1a0c','#74401f',rough=.32,olc=9,germe=(5,5,.7),coat=.6)),([(.078,1.60),(.085,1.62),(.08,1.66),(.05,1.69),(0,1.70)],pr)):
        o=torna([(a*1.5,b) for a,b in P],m,40);o.matrix_world=R
elif ad=='bez':
    m=mal('gud','#c79a4e','#e6c27e',rough=.95,sheen=.5,olc=3,bump=.35,bolc=60);dk=mal('dikis','#7a4a1c',rough=.9)
    N=120;vs=[];fs=[];rg=np.random.default_rng(4);kv=[(rg.uniform(-1,1),rg.uniform(-1,1),rg.uniform(0,math.pi),rg.uniform(.05,.10)) for _ in range(11)]
    def z(u,v):
        q=.10
        for cx,cy,a,g in kv:
            t=(u-cx)*math.cos(a)+(v-cy)*math.sin(a)+.10*math.sin(3*((v-cy)*math.cos(a)-(u-cx)*math.sin(a)));q+=.13*math.exp(-(t/g)**2)*math.exp(-((u-cx)**2+(v-cy)**2)/.7)
        e=max(abs(u),abs(v));return q*(1-max(0,(e-.8)/.2)**2)
    f=lambda u,v:(.93*u*(1+.05*math.sin(5*v+1))+.05*v,.68*v*(1+.07*math.sin(4*u))+.06*math.sin(3.2*u),z(u,v))
    for j in range(N+1):
        for i in range(N+1):vs.append(f(i/N*2-1,j/N*2-1))
    for j in range(N):
        for i in range(N):a=j*(N+1)+i;fs.append((a,a+1,a+N+2,a+N+1))
    o=nes('bez',vs,fs,m,yum=True);k=o.modifiers.new('s','SOLIDIFY');k.thickness=.05
    c=[f(t,-.88) for t in np.linspace(-.88,.88,60)]+[f(.88,t) for t in np.linspace(-.88,.88,44)][1:]+[f(t,.88) for t in np.linspace(.88,-.88,60)][1:]+[f(-.88,t) for t in np.linspace(.88,-.88,44)][1:-1]
    for i in range(0,len(c)-1,3):boruY([Vector(c[i])+Vector((0,0,.022)),Vector(c[i+1])+Vector((0,0,.022)),Vector(c[(i+2)%len(c)])+Vector((0,0,.022))],.012,dk,6)
elif ad=='miknatis':
    kr=mal('kr','#8e1a22','#b52a30',rough=.30,olc=3,coat=.7,bump=.05,bolc=14);ce=mal('ce','#9a9da0','#c6c9ca',rough=.34,metal=1,olc=14);R,r,c=.82,.37,.18
    ark=lambda q,a,b:[(q*math.cos(t),c+q*math.sin(t)) for t in np.linspace(a,b,40)]
    kap(ark(R,0,math.pi)+[(-R,-.36),(-r,-.36)]+ark(r,math.pi,0)+[(r,-.36),(R,-.36)],0,.30,kr,.05)
    for x in(-1,1):kap(yk(min(x*R,x*r),max(x*R,x*r),-.80,-.37,.03),0,.29,ce,.035)
elif ad=='asit':
    cm=mal('cm','#5a2206','#a8500f',rough=.12,olc=1.2,coat=1.);et=mal('et','#efe3c8','#fbf3df',rough=.85,olc=5);lk=mal('lk','#17120f','#2c221c',rough=.55,olc=5,coat=.2);pr=mal('pr','#a87430','#d8a850',rough=.3,metal=1)
    R=Matrix.Rotation(-math.pi/2,4,'X')
    def t(P,m,sy=1):o=torna([(a,-b) for a,b in P],m,72);o.matrix_world=Matrix.Rotation(math.pi/2,4,'X')@Matrix.Rotation(0,4,'Z');o.location=(0,0,0);return o
    # y yukari: torna z -> y
    def t(P,m):
        o=torna(P,m,72);o.rotation_euler=(-math.pi/2,0,0);return o
    t([(0,-1.36),(.60,-1.36),(.70,-1.32),(.735,-1.24),(.735,.05),(.728,.14),(.71,.22),(.68,.30),(.635,.37),(.575,.435),(.50,.49),(.42,.535),(.36,.58),(.325,.63),(.31,.68),(.31,.95),(.35,.97),(.35,1.05)],cm)
    t([(.742,-1.02),(.742,-.32)],et);t([(.745,-1.0),(.745,-.975)],mal('ck','#7a1b30',rough=.8));t([(.745,-.365),(.745,-.34)],mal('ck','#7a1b30'))
    t([(.0,1.0),(.37,1.0),(.39,1.03),(.39,1.36),(.37,1.40),(0,1.40)],pr)
    for i in range(36):
        a=math.tau*i/36;o=kut(-.012,.012,1.05,1.35,-.012,.012,pr,0);o.location=(.392*math.cos(a),1.2,.392*math.sin(a))
    t([(.22,1.40),(.245,1.45),(.262,1.53),(.27,1.62),(.27,1.74),(.262,1.84),(.242,1.93),(.21,2.0),(.165,2.055),(.10,2.10),(.05,2.117),(0,2.12)],lk)
elif ad=='kalem': # elmas kalemi: ucu solda, gostergesi ustte
    gv=mal('gv','#1b1d22','#2c2f36',rough=.35,olc=4,coat=.5);pr=mal('pr','#a87430','#d8a850',rough=.28,metal=1,olc=6);ce=mal('ce','#b4b8bb','#dfe2e3',rough=.2,metal=1,olc=8)
    def t(P,m):o=torna(P,m,64);o.rotation_euler=(0,math.pi/2,0);return o
    t([(.0,-2.42),(.035,-2.40),(.05,-2.1),(.06,-1.95)],ce);t([(.06,-1.95),(.17,-1.72),(.24,-1.5)],ce);t([(.24,-1.5),(.30,-1.46),(.30,-1.36),(.27,-1.32)],pr)
    t([(.27,-1.32),(.34,-1.1),(.38,-.6),(.38,1.5),(.36,1.62)],gv);t([(.38,1.62),(.40,1.66),(.40,1.80),(.37,1.84)],pr);t([(.36,1.84),(.36,2.2),(.30,2.32),(.14,2.38),(0,2.39)],gv)
    kap(yk(-.72,1.1,-.13,.13,.12),.30,.40,mal('ek','#0a0d10',rough=.25,coat=.8),.015)
    for i in range(6):o=torna([(.055,0),(.05,.02),(0,.03)],mal('ld','#26332c','#30413a',rough=.3),20);o.location=(-.55+i*.29,0,.40)
elif ad=='isik': # tas isigi: siyah halka, icinde kucuk isiklar
    gv=mal('gv','#16181c','#2a2d33',rough=.38,olc=4,coat=.45);pr=mal('pr','#a87430','#d8a850',rough=.28,metal=1,olc=6);lb=mal('lb','#fff2d0',emis=7)
    torna([(.715,-.05),(.72,.05),(.75,.10),(.90,.12),(.955,.09),(.97,.0),(.96,-.06)],gv,120);torna([(.955,.07),(.985,.06),(.99,.0),(.985,-.05)],pr,120);torna([(.705,.03),(.715,.07),(.735,.08)],pr,120)
    for i in range(20):
        a=math.tau*(i+.5)/20;o=torna([(.034,0),(.03,.022),(0,.03)],lb,16);o.location=(.83*math.cos(a),.83*math.sin(a),.115)
    a=-math.pi/2+.62;R=Matrix.Rotation(a-math.pi/2,4,'Z')@Matrix.Rotation(-math.pi/2,4,'X')
    for P,m in(([(0,.94),(.11,.94),(.12,1.0),(.11,1.05)],pr),([(.11,1.05),(.13,1.12),(.14,1.5),(.13,1.62)],gv),([(.13,1.62),(.135,1.64),(.12,1.69),(0,1.70)],pr)):
        o=torna(P,m,40);o.matrix_world=R
else: # canta: govde 458x328, oyundaki gozlerle ayni yerde uc yuva
    dr=mal('dr','#5a2c14','#8a4f2a',rough=.52,olc=2.4,bump=.45,bolc=26,coat=.25);dk2=mal('dk2','#4a2410','#6e3c1e',rough=.5,olc=3,bump=.4,bolc=26,coat=.3);pr=mal('pr','#a87430','#d8a850',rough=.3,metal=1,olc=5);ip=mal('ip','#d9b87c',rough=.9);kd=mal('kd','#14254a','#1e3560',rough=.95,olc=4,sheen=.5,bump=.12,bolc=80)
    G,Y=2.29,1.64;oy=-.12
    X=lambda x:x/100-G;Yy=lambda y:Y-y/100+oy
    kap([(a,b+oy) for a,b in yk(-G,G,-Y,Y,.13)],0,.16,dr,.05,4)
    cw=(458-36)/3
    for i in range(3):
        x0=X(22+cw*i);x1=x0+(cw-8)/100;y1=Yy(48);y0=y1-2.16
        kap(yk(x0-.035,x1+.035,y0-.035,y1+.035,.07),.1,.19,pr,.015);kap(yk(x0-.005,x1+.005,y0-.005,y1+.005,.05),.1,.193,kd,0)
        for a,b,c,e in((x0-.02,x1+.02,y1-.02,y1+.03),(x0-.03,x0+.02,y0,y1)):pass
        # yuva kenari: icte golge veren yuksek cita
        for q in((x0-.045,x1+.045,y1,y1+.045),(x0-.045,x1+.045,y0-.045,y0),(x0-.045,x0,y0,y1),(x1,x1+.045,y0,y1)):kut(*q,.12,.30,pr,.012)
    P=[Vector((a,b+oy,.163)) for a,b in yk(-G+.075,G-.075,-Y+.075,Y-.075,.09,10)];D=[]
    for i in range(len(P)):
        a,b=P[i],P[(i+1)%len(P)];n=max(1,int((b-a).length/.02));D+=[a.lerp(b,k/n) for k in range(n)]
    for i in range(0,len(D)-3,5):boruY([D[i],D[i+1]+Vector((0,0,.004)),D[i+3]],.011,ip,6)
    for sx in(-1,1):
        for sy in(-1,1):
            q=[(0,0),(.30,0),(.27,-.05),(.12,-.12),(.05,-.27),(0,-.30)];q=[(sx*(G+.012-a),sy*(Y+.012+b)+oy) for a,b in q];o=kap(q if sx*sy>0 else q[::-1],.1,.20,pr,.012)
            for a,b in((.055,.055),(.2,.045),(.045,.2)):o=torna([(.022,.0),(.018,.012),(0,.016)],pr,16);o.location=(sx*(G-a),sy*(Y-b)+oy,.20)
    # sap
    y=Y+oy;boruY([(-.52,y+.0,.12),(-.52,y+.10,.14),(-.47,y+.17,.15),(-.38,y+.20,.16),(0,y+.215,.17),(.38,y+.20,.16),(.47,y+.17,.15),(.52,y+.10,.14),(.52,y,.12)],.052,dk2,14)
    for x in(-.52,.52):kap(yk(x-.10,x+.10,y-.10,y+.035,.03),.12,.22,pr,.015)
alan((-3*U/3,3.2*U/3,4.2*U/3),(0,0,0),1.2*U/2,1*U/2,42*U*U*1.5,(1,.90,.74));alan((3*U/3,-1.5*U/3,3*U/3),(0,0,0),1.5*U/2,1*U/2,12*U*U,(1,.82,.62));alan((0,2.8*U/3,1.2*U/3),(0,0,0),2*U/2,.4*U/2,8*U*U,(1,.92,.8))
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=max(w,h)/K;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);s.camera=o
o.location=(0,0,14) if ad!='asit' else (0,.4,14);yaz('A-'+ad+'.png')
