import bpy,bmesh,math,numpy as np,os
from mathutils import Vector,Matrix
rs=np.random.default_rng(11)
D='/home/claude/sahne/'
def sifirla():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def kur(w,h,orn=64,maruz=0.,look='AgX - Medium High Contrast'):
    s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='CPU';c.samples=orn;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=6;c.diffuse_bounces=3;c.glossy_bounces=3;c.transparent_max_bounces=8;c.caustics_reflective=False;c.caustics_refractive=False;c.sample_clamp_indirect=4
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=100;s.render.threads_mode='AUTO';s.view_settings.view_transform='AgX'
    try:s.view_settings.look=look
    except Exception as e:print(e)
    s.view_settings.exposure=maruz;s.render.image_settings.file_format='PNG';return s
def dunya(c,g):
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(*c,1);b.inputs[1].default_value=g
def hx(h):
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v)
_M={}
def mal(ad,c='#808080',c2=None,rough=.6,metal=0,olc=6.,germe=(1,1,1),bump=0.,bolc=None,emis=0,sheen=0,coat=0,resim=None,rolc=1.,spec=.5):
    if ad in _M:return _M[ad]
    m=bpy.data.materials.new(ad);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;p=n['Principled BSDF'];_M[ad]=m
    tc=n.new('ShaderNodeTexCoord');gp=n.new('ShaderNodeNewGeometry');mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=germe;l.new(gp.outputs['Position'] if ad in('siva','tasP') else tc.outputs['Object'],mp.inputs[0])
    nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=olc;nz.inputs['Detail'].default_value=8;nz.inputs['Roughness'].default_value=.62;l.new(mp.outputs[0],nz.inputs['Vector'])
    p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;p.inputs['Specular IOR Level'].default_value=spec
    if sheen:p.inputs['Sheen Weight'].default_value=sheen;p.inputs['Sheen Roughness'].default_value=.4
    if coat:p.inputs['Coat Weight'].default_value=coat;p.inputs['Coat Roughness'].default_value=.18
    if resim:
        t=n.new('ShaderNodeTexImage');t.image=bpy.data.images.load(D+resim,check_existing=True);mm=n.new('ShaderNodeMapping');mm.inputs['Scale'].default_value=(rolc,rolc,rolc) if np.isscalar(rolc) else (*rolc,1);l.new(tc.outputs['UV'],mm.inputs[0]);l.new(mm.outputs[0],t.inputs[0]);l.new(t.outputs[0],p.inputs['Base Color'])
    else:
        r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.32;r.color_ramp.elements[1].position=.70;r.color_ramp.elements[0].color=(*hx(c),1);r.color_ramp.elements[1].color=(*hx(c2 or c),1);l.new(nz.outputs['Fac' if 'Fac' in nz.outputs else 0],r.inputs[0]);l.new(r.outputs[0],p.inputs['Base Color'])
    if bump:
        b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.02
        z=nz
        if bolc:z=n.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=bolc;z.inputs['Detail'].default_value=6;l.new(mp.outputs[0],z.inputs['Vector'])
        l.new(z.outputs[0],b.inputs['Height']);l.new(b.outputs[0],p.inputs['Normal'])
    if emis:p.inputs['Emission Color'].default_value=(*hx(c),1);p.inputs['Emission Strength'].default_value=emis
    return m
def cam(ad='cam'):
    if ad in _M:return _M[ad]
    m=bpy.data.materials.new(ad);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear();o=n.new('ShaderNodeOutputMaterial');mx=n.new('ShaderNodeMixShader');t=n.new('ShaderNodeBsdfTransparent');gl=n.new('ShaderNodeBsdfGlossy');gl.inputs['Roughness'].default_value=.02;f=n.new('ShaderNodeFresnel');f.inputs[0].default_value=1.35
    l.new(f.outputs[0],mx.inputs[0]);l.new(t.outputs[0],mx.inputs[1]);l.new(gl.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],o.inputs[0]);_M[ad]=m;return m
def nes(ad,vs,fs,m,uv=None,yum=False):
    me=bpy.data.meshes.new(ad);me.from_pydata([tuple(v) for v in vs],[],[tuple(f) for f in fs]);me.update()
    if uv is not None:
        u=me.uv_layers.new()
        for lp in me.loops:u.data[lp.index].uv=uv[lp.vertex_index]
    if yum:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    o=bpy.data.objects.new(ad,me);bpy.context.collection.objects.link(o);
    if m:me.materials.append(m)
    return o
def kopya(o,loc,rot=(0,0,0),s=1):
    q=bpy.data.objects.new(o.name,o.data);q.location=loc;q.rotation_euler=rot;q.scale=(s,s,s) if np.isscalar(s) else s;bpy.context.collection.objects.link(q);return q
def kut(x0,x1,y0,y1,z0,z1,m,bev=.008,ad='kut'):
    x,y,z=(x0+x1)/2,(y0+y1)/2,(z0+z1)/2;a,b,c=(x1-x0)/2,(y1-y0)/2,(z1-z0)/2
    vs=[(sx*a,sy*b,sz*c) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)];fs=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=nes(ad,vs,fs,m);o.location=(x,y,z)
    if bev:k=o.modifiers.new('b','BEVEL');k.width=min(bev,a*.45,b*.45,c*.45);k.segments=2;k.harden_normals=False
    return o
def torna(pr,m,n=40,ad='torna',sy=1.,yum=True):
    vs=[];fs=[]
    for r,z in pr:
        for i in range(n):a=math.tau*i/n;vs.append((r*math.cos(a),r*math.sin(a)*sy,z))
    for j in range(len(pr)-1):
        for i in range(n):k=(i+1)%n;fs.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
    return nes(ad,vs,fs,m,yum=yum)
def boruY(pts,r,m,n=10,ad='boru',kap=False,burma=0,yiv=0):
    P=[Vector(p) for p in pts];vs=[];fs=[];N=len(P);T=[((P[(i+1)%N] if kap or i<N-1 else P[i])-(P[i-1] if kap or i else P[i])).normalized() for i in range(N)];up=Vector((0,0,1)) if abs(T[0].z)<.9 else Vector((0,1,0));u=(up-T[0]*up.dot(T[0])).normalized()
    for i in range(N):
        u=(u-T[i]*u.dot(T[i])).normalized();v=T[i].cross(u)
        for j in range(n):a=math.tau*j/n;q=r*(1+yiv*math.cos(3*(a)+burma*i/N*math.tau)) if yiv else r;vs.append(P[i]+u*math.cos(a)*q+v*math.sin(a)*q)
    for i in range(N if kap else N-1):
        for j in range(n):k=(j+1)%n;ii=(i+1)%N;fs.append((i*n+j,i*n+k,ii*n+k,ii*n+j))
    return nes(ad,vs,fs,m,yum=True)
def yazi(s,x,y,z,b,m,font,kal=.012,al='CENTER'):
    c=bpy.data.curves.new('y','FONT');c.body=s;c.font=bpy.data.fonts.load(D+font,check_existing=True);c.size=b;c.extrude=kal;c.bevel_depth=kal*.35;c.align_x=al;c.align_y='CENTER';o=bpy.data.objects.new('y',c);o.location=(x,y,z);o.rotation_euler=(math.pi/2,0,0);c.materials.append(m);bpy.context.collection.objects.link(o);return o
def alan(loc,hedef,w,h,g,c=(1,.78,.5),yay=math.pi):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=w;l.size_y=h;l.energy=g;l.color=c;l.spread=yay;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(Vector(hedef)-Vector(loc)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;bpy.context.collection.objects.link(o);return o
def nokta(loc,g,r=.05,c=(1,.74,.42)):
    l=bpy.data.lights.new('n','POINT');l.energy=g;l.shadow_soft_size=r;l.color=c;o=bpy.data.objects.new('n',l);o.location=loc;o.visible_camera=False;bpy.context.collection.objects.link(o);return o
def kamera(loc,hedef,lens,sx=0,sy=0,dof=None,f=2.):
    c=bpy.data.cameras.new('c');c.lens=lens;c.shift_x=sx;c.shift_y=sy;o=bpy.data.objects.new('c',c);o.location=loc;o.rotation_euler=(Vector(hedef)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);bpy.context.scene.camera=o
    if dof:c.dof.use_dof=True;c.dof.focus_distance=dof;c.dof.aperture_fstop=f
    return o
def yaz(ad):bpy.context.scene.render.filepath=D+ad;bpy.ops.render.render(write_still=True)
# ---- ortak malzeme ----
def altin(a=22):
    c={22:('#f2b33a','#ffc94f'),18:('#e6b65a','#f3cb77'),14:('#d9bd84','#ead3a2')}[a];return mal(f'altin{a}',c[0],c[1],rough=.24,metal=1,olc=30)
ceviz=lambda:mal('ceviz','#2c170c','#5a3520',rough=.48,olc=5,germe=(1,8,8),bump=.25,coat=.25)
cevizD=lambda:mal('cevizD','#2c170c','#5a3520',rough=.48,olc=5,germe=(8,8,1),bump=.25,coat=.25)
siva=lambda:mal('siva','#a98a5e','#d2b88c',rough=.94,olc=1.5,bump=.45,bolc=9)
tas=lambda:mal('tas','#8e7a60','#b7a384',rough=.8,olc=3,bump=.5,bolc=22)
pirinc=lambda:mal('pirinc','#9a6c2c','#c29448',rough=.36,metal=1,olc=9)
# ---- takilar ----
def bilezik(R,tur,m):
    if tur==0:return boruY([(R*math.cos(a),R*math.sin(a),0) for a in np.linspace(0,math.tau,96,endpoint=False)],R*.115,m,14,kap=True,burma=16,yiv=.24)
    vs=[];fs=[];N=120;w=R*(.26 if tur==1 else .16);pr=[(-w,-.02),(-w,.05),(-w*.8,.07 if tur==1 else .09),(0,.055 if tur==1 else .12),(w*.8,.07 if tur==1 else .09),(w,.05),(w,-.02)];n=len(pr)
    for i in range(N):
        a=math.tau*i/N;d=.028*((i%4)<2) if tur==1 else 0
        for z,r in pr:q=R*(1+r+(d if abs(z)<w*.9 else 0));vs.append((q*math.cos(a),q*math.sin(a),z))
    for i in range(N):
        for j in range(n):k=(j+1)%n;ii=(i+1)%N;fs.append((i*n+j,i*n+k,ii*n+k,ii*n+j))
    return nes('bil',vs,fs,m,yum=tur!=1)
def bust(m,s=1):
    # bogazdan omuza elips kesitler
    K=[(.046,.046,.275,.004),(.045,.045,.27,.0),(.041,.042,.23,.0),(.043,.045,.19,-.002),(.060,.054,.160,-.008),(.100,.064,.138,-.014),(.136,.072,.110,-.022),(.150,.080,.070,-.030),(.148,.090,.020,-.038),(.146,.096,-.025,-.040),(.143,.098,-.055,-.040)]
    vs=[];fs=[];n=48;P=[]
    for i in range(len(K)-1):
        for t in np.linspace(0,1,6,endpoint=False):
            a=np.array(K[max(0,i-1)]);b=np.array(K[i]);c=np.array(K[i+1]);d=np.array(K[min(len(K)-1,i+2)]);P.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    P.append(K[-1])
    for a,b,z,y in P:
        for i in range(n):q=math.tau*i/n;vs.append((a*math.cos(q),y+b*math.sin(q),z))
    for j in range(len(P)-1):
        for i in range(n):k=(i+1)%n;fs.append((j*n+i,(j+1)*n+i,(j+1)*n+k,j*n+k))
    fs.append(tuple(range(n)));return nes('bust',vs,fs,m,yum=True)
def gerdan(b,en,boy,ust,m,r=.0042,uc=None,adet=64):
    bpy.context.view_layer.update();ic=b.matrix_world.inverted();P=[]
    for t in np.linspace(-1,1,adet):
        x=en*math.sin(t*math.pi/2);z=ust-boy*(1-abs(math.sin(t*math.pi/2))**2.2);h,p,n,_=b.ray_cast(Vector((x,-1,z)),Vector((0,1,0)))
        if h:P.append(b.matrix_world@(p+n*r*.8))
    ic=None
    k=bpy.data.meshes.new('t');bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r);bm.to_mesh(k);bm.free();k.polygons.foreach_set('use_smooth',[True]*len(k.polygons));k.materials.append(m)
    for p in P:o=bpy.data.objects.new('t',k);o.location=p;bpy.context.collection.objects.link(o)
    return P
def disk(loc,r,m,kal=.004,rot=(math.pi/2,0,0)):
    o=torna([(0,kal*1.4),(r*.35,kal*1.5),(r*.4,kal),(r*.8,kal),(r*.86,kal*1.8),(r*.97,kal*1.7),(r,kal),(r,-kal),(0,-kal)],m,36);o.location=loc;o.rotation_euler=rot;return o
