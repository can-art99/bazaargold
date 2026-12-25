import sys;from ortak import *
# ust: x -110..1390, y 346..656 (telefon, B=288) ya da 346..806 (uzun ekran, B=340); ortografik, 40 derece. B: tezgahin oyundaki boyu
B=float(sys.argv[4]) if len(sys.argv)>4 else 288;UZ=B>300;BOY=460 if UZ else 310;F=lambda o:358+B*o
W0=int(sys.argv[1]);H0=round(W0*BOY/1500);sifirla();kur(W0,H0,int(sys.argv[2]),maruz=.42);dunya((1,.84,.64),.22)
e=math.radians(40);sn,cs=math.sin(e),math.cos(e)
def P(u,v,z=0):return Vector(((u-640)/200,((501-v)/200-z*cs)/sn,z))
yy=lambda v,z=0:P(0,v,z).y;X=lambda u:(u-640)/200
def lev(u0,u1,v0,v1,z0,z1,m,b=.01):  # ust yuzu ekranda u,v dikdortgeni
    return kut(X(u0),X(u1),yy(v1,z1),yy(v0,z1),z0,z1,m,b)
kc=ceviz()
v=330
while v<(900 if UZ else 760):h=46+10*rs.random();o=lev(-140,1420,v,v+h-.8,-.1,0,kc,.006);o.data=o.data.copy();v+=h
kc2=mal('cev2','#3a2013','#6b4128',rough=.42,olc=5,germe=(1,8,8),bump=.2,coat=.35)
lev(-140,1420,346,365,-.1,.07,mal('mermerT','#b8ab96','#d8cdb9',rough=.35,olc=2.4,coat=.3),.016)
deri=mal('deri','#14342b','#1d4639',rough=.62,olc=7,bump=.5,bolc=120,coat=.05);lev(240,890,374,354+B,0,.012,deri,.006)
bk=mal('bkenar','#0d231d',rough=.6);
# tepsi
t0,t1,v0,v1=474,792,382,338+B;z=.085
for q in[(t0,t1,v0,v0+17),(t0,t1,v1-17,v1),(t0,t0+17,v0+10,v1-10),(t1-17,t1,v0+10,v1-10)]:lev(*q,.0,z,kc2 if q[1]-q[0]>50 else mal('cev2D','#3a2013','#6b4128',rough=.42,olc=5,germe=(8,1,8),bump=.2,coat=.35),.014)
lev(t0+12,t1-12,v0+12,v1-6,0,.03,mal('kadT','#16264a','#203763',rough=.95,olc=5,sheen=.45,bump=.10,bolc=90),.004)
# mihenk
lev(251,415,397,(330+B if UZ else 618),0,.045,kc2,.014);lev(263,403,409,(318+B if UZ else 606),.03,.075,mal('arduvaz','#17181a','#26282c',rough=.42,olc=5,bump=.10,bolc=30),.012)
lev(279,387,F(.16)+107.,F(.16)+108.2,.07,.0765,pirinc(),0)
# alet rulosu
lev(803,881,378,346+B,0,.03,mal('deriK','#6a371b','#8a4f2b',rough=.6,olc=9,bump=.5,bolc=90,coat=.1),.012)
# terazi
em=mal('emaye','#f1ead9','#fffaf0',rough=.34,olc=4,coat=.5);H=.86 if not UZ else 1.0;d=.40;y0=yy(342+B);VP=F(.41)-20 if UZ else 456;VE=F(.41)+84 if UZ else 560
vs=[];b=(.46,0,d+.06);u=(.36,.07,d)
for (w,f,a),zz in((b,0.),(b,.10),(u,H)):vs+=[(-w,y0+f,zz),(w,y0+f,zz),(w,y0+a,zz),(-w,y0+a,zz)]
fs=[(8,9,10,11)]+[(4*j+i,4*j+(i+1)%4,4*(j+1)+(i+1)%4,4*(j+1)+i) for j in range(2) for i in range(4)];o=nes('tz',vs,fs,em);o.location.x=X(130);k=o.modifiers.new('b','BEVEL');k.width=.035;k.segments=4;o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
o=kut(-.345,.345,-.03,.03,-.135,.135,mal('ekranK','#17181a','#202226',rough=.35,coat=.4),.02);o.location=(X(130),yy(538,.55)+.0,.55);o.rotation_euler=(-.10,0,0)
o.location=P(130,VE,.40);o.location.y=y0+.02;o.location.z=((501-VE)/200-o.location.y*sn)/cs
cl=mal('celik','#5c5d5b','#737470',rough=.42,metal=1,olc=30);pz=H+.09;pc=P(130,VP,pz)
o=torna([(.05,-.09),(.05,.0)],cl,20);o.location=pc
o=torna([(0,.0),(.34,.0),(.40,.012),(.435,.045),(.445,.045),(.42,-.005),(.36,-.022),(0,-.022)],cl,72);o.location=pc
for sx in(-1,1):o=torna([(0,0),(.05,0),(.05,.04),(0,.04)],mal('lastik','#1b1a19',rough=.8),16);o.location=(X(130)+sx*.38,y0+.06,-.0)
# bakir kase, icinde altin tanesi
bak=mal('bakir','#8a4526','#c0714a',rough=.34,metal=1,olc=11,bump=.35,bolc=17);kc_=P(1166,F(.6)-15,.34);o=torna([(0,-.34),(.17,-.34),(.24,-.30),(.33,-.17),(.375,0),(.39,.012),(.375,.02),(.36,0),(.31,-.16),(.2,-.26),(0,-.28)],bak,64);o.location=kc_
g1=nes('tane',*[[],[]],altin(22)) if 0 else None
me=bpy.data.meshes.new('tn');bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=.021);bm.to_mesh(me);bm.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(altin(22))
o=torna([(.352,-.05),(.2,.0),(0,.045)],altin(22),40);o.location=kc_
for i in range(900):
    r=.350*math.sqrt(rs.random());a=rs.random()*math.tau;o=bpy.data.objects.new('t',me);o.location=kc_+Vector((r*math.cos(a),r*math.sin(a),.050-.085*(r/.35)**2+rs.normal(0,.008)));o.scale=(rs.uniform(.7,1.25),rs.uniform(.7,1.2),rs.uniform(.6,1.));o.rotation_euler=rs.random(3)*6;bpy.context.collection.objects.link(o)
# ates tuglasi ve pota
tg=mal('tugla','#b08a62','#cfae86',rough=.95,olc=12,bump=.7,bolc=34);o=kut(-.33,.33,-.24,.24,0,.17,tg,.02);o.location=(X(986),yy(F(.56),.17),.085)
o=torna([(0,0),(.115,0),(.13,.03),(.175,.24),(.18,.255),(.165,.255),(.12,.06),(0,.05)],mal('pota','#4a4644','#6e6965',rough=.85,olc=9,bump=.4),40);o.location=(X(986),yy(F(.56),.17),.17)
# isik: sol ustten masa lambasi, hafif sag dolgu
alan((-2.6,1.2,3.6),(-.6,0,0),1.1,.8,165,(1,.86,.66));alan((3.2,-1.6,3.2),(1.4,0,0),1.6,1.2,70,(1,.80,.58));alan((.3,3.2,1.6),(.2,0,.1),2.4,.5,20,(1,.82,.6))
alan((-2.7,-3.4,1.3),(-2.55,-.8,.4),1.0,.6,60,(1,.90,.76))
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=7.5;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);bpy.context.scene.camera=o
o.location=Vector((0,-12*cs,12*sn))-Vector((0,sn,cs))*((346+BOY/2-501)/200);o.rotation_euler=(math.pi/2-e,0,0);yaz(sys.argv[3])
