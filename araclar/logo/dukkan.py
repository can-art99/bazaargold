# Logo denemeleri: tepeden bakis, kare 10x10. python3 logo.py no boy ornek
import sys;from ortak import *
no=sys.argv[1];px=int(sys.argv[2]);sifirla();s=kur(px,px,int(sys.argv[3]),maruz=-.1);c=s.cycles;c.max_bounces=18;c.transmission_bounces=18;c.glossy_bounces=8;s.view_settings.look='AgX - High Contrast'
dunya((1,.90,.74),.6)
au=mal('au','#ffb52a','#ffcb4d',rough=.17,metal=1,olc=1.2,bump=.05,bolc=5);au2=mal('au2','#f0a21c','#ffba38',rough=.30,metal=1,olc=2)
def zemin(a,b,rough=.75,**k):
    o=nes('z',[(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[(0,1,2,3)],mal('zem',a,b,rough=rough,olc=.25,**k));return o
def cam(renk,ior=2.1):
    m=bpy.data.materials.new('g');m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(*hx(renk),1);p.inputs['Transmission Weight'].default_value=1;p.inputs['Roughness'].default_value=0;p.inputs['IOR'].default_value=ior;return m
def pirlanta(R,renk,loc,rot=(0,0,0),alt=True):
    b=bmesh.new();P=[]
    for i in range(8):
        a=math.tau*i/8;P.append((.56*math.cos(a),.56*math.sin(a),.33));e=a+math.tau/16;P.append((.80*math.cos(e),.80*math.sin(e),.215))
    for i in range(16):
        a=math.tau*i/16;P+=[(math.cos(a),math.sin(a),.03),(math.cos(a),math.sin(a),-.03)]
        P.append((.5*math.cos(a+math.tau/32),.5*math.sin(a+math.tau/32),-.455))
    P.append((0,0,-.86))
    for p in P:b.verts.new([q*R for q in p])
    bmesh.ops.convex_hull(b,input=b.verts);bmesh.ops.dissolve_limit(b,angle_limit=.02,verts=b.verts,edges=b.edges);me=bpy.data.meshes.new('p');b.to_mesh(me);b.free();me.materials.append(cam(renk));o=bpy.data.objects.new('p',me);o.location=loc;o.rotation_euler=rot;bpy.context.collection.objects.link(o);return o
def top(loc,r,m,sc=(1,1,1)):
    o=torna([(r*math.sin(t),-r*math.cos(t)) for t in np.linspace(0,math.pi,18)],m,32);o.location=loc;o.scale=sc;return o
def yz(t,x,y,z,b,m,kal=.1,bev=.05):
    k=bpy.data.curves.new('y','FONT');k.body=t;k.font=bpy.data.fonts.load(D+'baslik.ttf',check_existing=True);k.size=b;k.extrude=kal;k.bevel_depth=bev;k.bevel_resolution=4;k.align_x='CENTER';k.align_y='CENTER';o=bpy.data.objects.new('y',k);o.location=(x,y,z);k.materials.append(m);bpy.context.collection.objects.link(o);return o
def tirnak(cx,cy,z,R,n=6,fa=0):
    for i in range(n):
        a=math.tau*i/n+fa;u=Vector((math.cos(a),math.sin(a),0));o=Vector((cx,cy,z));boruY([o+u*R*.5+Vector((0,0,-R*.8)),o+u*R*1.04+Vector((0,0,-.1*R)),o+u*R*1.05+Vector((0,0,.10*R)),o+u*R*.86+Vector((0,0,.27*R))],R*.085,au,12);top(o+u*R*.86+Vector((0,0,.26*R)),R*.10,au)
def kemer(w,h,z,m,al=-6):
    P=[(-w,al),(w,al),(w,h)];r=w*1.25
    t=math.acos((r-w)/r);P+=[(w-r+r*math.cos(a),h+r*math.sin(a)) for a in np.linspace(0,t,30)][1:];P+=[(-x,y) for x,y in P[::-1] if y>al and x>1e-3]
    b=bmesh.new();f=b.faces.new([b.verts.new((x,y,0)) for x,y in P]);r_=bmesh.ops.extrude_face_region(b,geom=[f]);bmesh.ops.translate(b,vec=(0,0,.5),verts=[v for v in r_['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(b,faces=b.faces);me=bpy.data.meshes.new('k');b.to_mesh(me);b.free();me.materials.append(m);o=bpy.data.objects.new('k',me);o.location=(0,0,z);bpy.context.collection.objects.link(o);k=o.modifiers.new('b','BEVEL');k.width=.06;k.segments=3;k.limit_method='ANGLE'
    return P


koyu=mal('koyu','#7a3d08','#96560f',rough=.4,metal=1,olc=2)
kd=lambda c:mal('kd'+c,c,c,rough=.9,sheen=.3)
def duz(ad,c,y=None):
    o=nes('z',[(-60,-60,0),(60,-60,0),(60,60,0),(-60,60,0)],[(0,1,2,3)],mal('zem',c[0],c[1],rough=.9,olc=.2));o.visible_glossy=False
    o=nes('ar',[(-60,14,-1),(60,14,-1),(60,14,60),(-60,14,60)],[(0,1,2,3)],mal('dv',c[0],c[1],rough=.95,olc=.2));o.visible_glossy=False
def halka(x,y,z,r,k=.2,tas_='#ffffff'):
    boruY([(x+r*math.cos(a),y,z+r*math.sin(a)) for a in np.linspace(0,math.tau,60,endpoint=False)],r*k,au,16,kap=True);pirlanta(r*.55,tas_,(x,y-.05,z+r*1.45),(math.pi/2-.5,0,0))
def kemerli(x,w,z0,z1,y,m,kal=.1,cer=True): # kemerli panel
    P=[(-w,z0),(w,z0)]+[(w*math.cos(a),z1-w+w*1.15*math.sin(a)) for a in np.linspace(0,math.pi,24)];nes('k',[(x+a,y,b) for a,b in P],[tuple(range(len(P)))],m)
    if cer:boruY([(x+a,y-.02,b) for a,b in P],kal,au,12,kap=True)
def sutun(x,y,z0,z1,r=.26):
    o=torna([(r*1.6,0),(r*1.6,.18),(r*1.25,.28),(r,.36),(r*.92,(z1-z0)-.45),(r*1.2,(z1-z0)-.35),(r*1.6,(z1-z0)-.2),(r*1.6,z1-z0)],au,32);o.location=(x,y,z0)
def tente(x0,x1,z0,z1,y0,y1,n,c1,c2):
    b=(x1-x0)/n;L=[]
    for i in range(n):
        m=mal('t'+(c1 if i%2 else c2),c1 if i%2 else c2,c1 if i%2 else c2,rough=.7,sheen=.3);a=x0+i*b
        o=nes('t',[(a,y0,z1),(a+b,y0,z1),(a+b,y1,z0),(a,y1,z0)],[(0,1,2,3)],m);o.modifiers.new('s','SOLIDIFY').thickness=.09;L.append(o)
        P=[(a+b/2+b/2*math.cos(q),y1,z0-b*.62*math.sin(q)) for q in np.linspace(0,math.pi,14)];o=nes('t',P,[tuple(range(14))],m);o.modifiers.new('s','SOLIDIFY').thickness=.09;L.append(o)
    L.append(boruY([(x0-.1,y1,z0+.03),(x1+.1,y1,z0+.03)],.09,au,10));L.append(boruY([(x0-.1,y0,z1),(x1+.1,y0,z1)],.12,au,10));return L
def vitrin(x,w,z0,z1,y,c,ur):
    kemerli(x,w,z0,z1,y,kd(c));nokta((x,y-.8,z1-.6),60,.2,(1,.85,.6));kut(x-w*.95,x+w*.95,y-.35,y,z0,z0+.14,au,.03)
    if ur=='y':halka(x,y-.25,z0+.95,.5)
    if ur=='k':
        boruY([(x+w*.62*math.sin(t*math.pi/2),y-.2,z0+.85+1.5*abs(math.sin(t*math.pi/2))**2.2) for t in np.linspace(-1,1,40)],.075,au,10);pirlanta(.36,'#c00828',(x,y-.28,z0+.62),(math.pi/2-.3,0,0))
    if ur=='z':halka(x,y-.25,z0+.95,.5,.2,'#0aa468')
def tac(z,y,r=1.15,c='#ffffff'): # cephe taci ve tepesinde tas
    P=[(-2.5,z),(2.5,z),(2.5,z+.3)]+[(2.5*math.cos(a),z+.3+1.25*math.sin(a)**1.4) for a in np.linspace(.0,math.pi,40)][1:]+[(-2.5,z)]
    b=bmesh.new();f=b.faces.new([b.verts.new((x,y,q)) for x,q in P[:-1]]);e=bmesh.ops.extrude_face_region(b,geom=[f]);bmesh.ops.translate(b,vec=(0,.5,0),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(b,faces=b.faces);me=bpy.data.meshes.new('t');b.to_mesh(me);b.free();me.materials.append(au);o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o)
    boruY([(x,y-.02,q) for x,q in P[:-1]],.09,au,10,kap=True)
    if r:pirlanta(r,c,(0,y-.1,z+1.7+r*.62),(math.pi/2-1.25,0,0))
def govde(w=3.,h=4.6,d=3,ac=False):
    kut(-w-.45,w+.45,-.75,d+.2,0,.22,au,.05);kut(-w-.25,w+.25,-.5,d+.1,.22,.42,au,.05)
    if ac: # onu acik kiosk
        kut(-w,w,1.6,d,.42,h,kd('#7a0d24'),0);kut(-w,-w+.5,0,d,.42,h,au,.05);kut(w-.5,w,0,d,.42,h,au,.05);kut(-w,w,0,d,h-.7,h,au,.05)
    else:kut(-w,w,0,d,.42,h,au,.05)
    for x in(-w+.12,w-.12):sutun(x,-.18,.42,h)
    kut(-w-.25,w+.25,-.5,d+.1,h,h+.22,au,.05);kut(-w-.42,w+.42,-.68,d+.2,h+.22,h+.44,au,.07)
    for i in range(15):kut(-w+.06+i*(2*w-.32)/14,-w+.26+i*(2*w-.32)/14,-.55,-.4,h-.24,h-.02,au,.02)
on=[]
if no=='1': # kapinin onunde, kollar kavusuk
    duz('e',('#0a5a45','#0f7058'));govde();vitrin(-1.72,.78,1.1,3.95,-.03,'#7a0d24','k');vitrin(1.72,.78,1.1,3.95,-.03,'#7a0d24','z');kemerli(0,.72,.42,3.9,-.03,kd('#3a0a14'));tac(5.04,-.3,1.0)
    kamera((0,-19,4.6),(0,0,3.85),76)
elif no=='2': # tentenin altinda, tezgahin arkasinda
    duz('e',('#0f3a63','#164b7c'));govde(h=5.7,ac=True);L=tente(-3.35,3.35,4.75,5.95,-.2,-1.6,8,'#c21f2c','#fff3dc')
    q=kut(-3.05,3.05,-.55,.35,.42,1.45,au,.05);on.append(q);on.append(kut(-3.3,3.3,-.8,.45,1.45,1.7,au,.06))
    for x in(-1.9,0,1.9):on.append(kut(x-.75,x+.75,-.62,-.5,.6,1.3,kd('#7a0d24'),.05));on.append(boruY([(x-.75,-.63,.6),(x+.75,-.63,.6),(x+.75,-.63,1.3),(x-.75,-.63,1.3)],.05,au,8,kap=True));on.append(pirlanta(.27,('#ffffff','#c00828','#0aa468')[int((x+1.9)/1.9)],(x,-.75,.95),(math.pi/2-.2,0,0)))
    nokta((0,-.2,3.4),170,.4,(1,.85,.62));tac(6.14,-.3,.95);kamera((0,-19,4.7),(0,0,4.32),70)
elif no=='3': # avucta tasinan minik dukkan, saydam zemin
    s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA'
    G=set(bpy.data.objects);govde(h=4.2);tente(-2.6,2.6,2.75,3.6,-.1,-1.2,9,'#c21f2c','#fff3dc');vitrin(-1.6,.85,.8,3.0,-.03,'#7a0d24','y');vitrin(1.6,.85,.8,3.0,-.03,'#7a0d24','z');kemerli(0,.55,.42,2.85,-.03,kd('#3a0a14'));tac(4.64,-.3,1.05)
    E=Matrix.Rotation(-.42,4,'Z')
    for o in set(bpy.data.objects)-G:o.matrix_world=E@o.matrix_basis
    kamera((0,-19,6.6),(0,0,3.35),64)
elif no=='4': # gece carsisi, yandan bakis
    duz('e',('#33207a','#46309c'));G=set(bpy.data.objects);govde(w=3.1,h=4.7);vitrin(-1.75,.82,1.1,4.0,-.03,'#0f5a4a','k');vitrin(1.75,.82,1.1,4.0,-.03,'#0f5a4a','y');kemerli(0,.72,.42,3.95,-.03,kd('#ffcf70'))
    boruY([(1.35*math.cos(a),1.2,6.45+1.35*math.sin(a)) for a in np.linspace(0,math.tau,120,endpoint=False)],.27,au,28,kap=True);pirlanta(1.15,'#ffffff',(0,1.0,8.35),(math.pi/2-1.2,0,0))
    E=Matrix.Rotation(.5,4,'Z')
    for o in set(bpy.data.objects)-G:o.matrix_world=E@o.matrix_basis
    nokta((0,-2.6,2.6),120,.3,(1,.75,.42));kamera((.3,-21,3.9),(-.75,0,4.45),68)
s.render.use_freestyle=True;vl=bpy.context.view_layer;vl.use_freestyle=True;fs=vl.freestyle_settings
ls=fs.linesets[0] if len(fs.linesets) else fs.linesets.new('l')
if not ls.linestyle:ls.linestyle=bpy.data.linestyles.new('l')
ls.select_silhouette=True;ls.select_border=False;ls.select_crease=True;fs.crease_angle=math.radians(125);ls.linestyle.color=(.12,.045,.01);ls.linestyle.thickness=px/420
alan((-6,-3,10),(0,0,1),5,5,1300,(1,.95,.86));alan((8,-5,6),(0,0,1),2,6,600,(1,.80,.58));alan((0,8,8),(0,0,1.5),9,2,700,(1,.97,.9));alan((-7,-9,4),(0,0,1),2,5,300,(1,.9,.75))
yaz('D'+no+'.png')
if on: # ondeki parcalarin ortusu
    for o in bpy.data.objects:
        if o.type=='MESH' and o not in on:o.visible_camera=False
    s.render.use_freestyle=False;s.cycles.samples=4;s.cycles.use_denoising=False;s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA';yaz('D'+no+'m.png')
