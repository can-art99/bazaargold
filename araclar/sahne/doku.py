# Tonoz kalem isi, cini, kilim dokulari (PIL)
from PIL import Image,ImageDraw,ImageFilter
import numpy as np,math
rng=np.random.default_rng(4)
def gurultu(n,s,a):
    q=rng.normal(0,1,(max(2,n//s),max(2,n//s)));im=Image.fromarray(((q-q.min())/(np.ptp(q))*255).astype('uint8')).resize((n,n),Image.BICUBIC);return (np.asarray(im)/255.-.5)*a
def yaslandir(im,k=1.):
    n=im.size[0];a=np.asarray(im.convert('RGB')).astype(float)/255;l=gurultu(n,170,.20)+gurultu(n,40,.10)+gurultu(n,6,.06);a=a*(1+l[...,None]*k)
    sol=np.clip(gurultu(n,60,1.6)+gurultu(n,9,.7)-.52,0,1)[...,None]*k;a=a*(1-sol)+np.array([.80,.64,.40])*sol
    return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))
def yaprak(d,cx,cy,r0,r1,w,a,c):
    p=[]
    for t in np.linspace(0,1,24):p.append((r0+(r1-r0)*t,w*math.sin(math.pi*t)**.8))
    p=p+[(x,-y) for x,y in p[::-1]];d.polygon([(cx+x*math.cos(a)-y*math.sin(a),cy+x*math.sin(a)+y*math.cos(a)) for x,y in p],fill=c)
def tonoz():
    n=1536;im=Image.new('RGB',(n,n),(214,166,86));d=ImageDraw.Draw(im);KR=(150,58,40);MV=(52,84,122);KRM=(236,212,160);YS=(86,112,88)
    for cx,cy,R in[(n/2,n/2,430),(0,0,430),(n,0,430),(0,n,430),(n,n,430)]:
        for i in range(16):yaprak(d,cx,cy,R*.55,R*1.02,R*.085,math.tau*i/16,KR if i%2 else MV)
        d.ellipse([cx-R*.6,cy-R*.6,cx+R*.6,cy+R*.6],fill=KRM);d.ellipse([cx-R*.55,cy-R*.55,cx+R*.55,cy+R*.55],fill=KR)
        for i in range(12):yaprak(d,cx,cy,R*.1,R*.5,R*.08,math.tau*i/12,KRM if i%2 else (206,150,70))
        d.ellipse([cx-R*.15,cy-R*.15,cx+R*.15,cy+R*.15],fill=MV);d.ellipse([cx-R*.07,cy-R*.07,cx+R*.07,cy+R*.07],fill=KRM)
    for cx,cy in[(n/2,0),(n/2,n),(0,n/2),(n,n/2)]:
        for i in range(8):yaprak(d,cx,cy,20,170,26,math.tau*i/8,YS if i%2 else KR)
        d.ellipse([cx-30,cy-30,cx+30,cy+30],fill=KRM)
    im=im.filter(ImageFilter.GaussianBlur(1.6));yaslandir(im,.8).save('tonoz.png')
def cini():
    N=8;s=192;im=Image.new('RGB',(N*s,N*s));
    for j in range(N):
        for i in range(N):
            k=rng.uniform(.93,1.04);t=Image.new('RGB',(s*2,s*2),tuple(int(v*k) for v in(222,216,198)));d=ImageDraw.Draw(t);c=s;MV=tuple(int(v*k) for v in(48,78,118));FR=tuple(int(v*k) for v in(84,134,136));KR=(142,62,48)
            for q in range(4):
                a=math.pi/2*q;yaprak(d,c,c,26,150,30,a,MV);yaprak(d,c,c,50,128,12,a,(222,216,198))
                a2=a+math.pi/4;yaprak(d,c,c,70,226,34,a2,FR);yaprak(d,c,c,100,196,13,a2,KR)
            d.ellipse([c-26,c-26,c+26,c+26],fill=KR);d.ellipse([c-10,c-10,c+10,c+10],fill=(222,216,198))
            for x,y in[(0,0),(2*s,0),(0,2*s),(2*s,2*s)]:d.ellipse([x-44,y-44,x+44,y+44],fill=MV);d.ellipse([x-22,y-22,x+22,y+22],fill=(222,216,198))
            t=t.resize((s-5,s-5),Image.LANCZOS).rotate(float(rng.normal(0,.35)),Image.BICUBIC,fillcolor=(222,216,198));im.paste((150,138,116),(i*s,j*s,i*s+s,j*s+s));im.paste(t,(i*s+2,j*s+3))
    yaslandir(im,.45).save('cini.png')
def kilim():
    w,h=1024,512;im=Image.new('RGB',(w,h),(122,38,32));d=ImageDraw.Draw(im)
    R=[(30,42,66),(196,150,84),(222,204,168),(74,88,64)]
    for k in range(5):
        cx=102+k*205
        for j,(r,c) in enumerate(zip((170,132,96,58,24),(R[0],R[1],R[0],R[2],(122,38,32)))):
            p=[];
            for q in range(-6,7):p.append((cx+(6-abs(q))/6*r*.62//12*12,h/2+q/6*r))
            for q in range(6,-7,-1):p.append((cx-(6-abs(q))/6*r*.62//12*12,h/2+q/6*r))
            d.polygon(p,fill=c)
    for y in(18,h-42):
        for x in range(0,w,48):d.polygon([(x,y+24),(x+24,y),(x+48,y+24)],fill=R[(x//48)%3])
    a=np.asarray(im).astype(float);a*=(1+.10*np.sin(np.arange(h)*1.6))[:,None,None];a*=1+rng.normal(0,.07,(h,w,1));Image.fromarray(np.clip(a,0,255).astype('uint8')).save('kilim.png')
tonoz();cini();kilim()
