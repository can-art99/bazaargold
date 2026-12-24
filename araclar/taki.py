"""Takı resimlerini üretir: python3 araclar/taki.py [model...]
taki.c'yi derler, her modeli izler, gorsel/taki-N.webp olarak yazar.
Resmin solu parlaklık (çizgiler koyu), sağ üstü oyukların haritasıdır. Altın rengi oyunda verilir (js/takilar.js)."""
import os,subprocess,sys,tempfile
import numpy as np
from PIL import Image
kok=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
gecici=tempfile.mkdtemp();prog=os.path.join(gecici,'taki')
subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',os.path.join(kok,'araclar/taki.c'),'-o',prog,'-lm'])
os.makedirs(os.path.join(kok,'gorsel'),exist_ok=True)
for m in (sys.argv[1:] or [str(i) for i in range(15)]):
    ham=os.path.join(gecici,m+'.raw');subprocess.check_call([prog,m,ham,'4'])
    a=np.fromfile(ham,np.uint8).reshape(560,660,4).astype(float)
    L=a[...,0]*(1-a[...,2]/255);ao=Image.fromarray(a[...,1].astype(np.uint8)).resize((330,280),Image.BOX)
    o=np.zeros((560,990,4),np.uint8);o[:,:660,:3]=L[...,None];o[:,:660,3]=a[...,3];o[:280,660:,:3]=np.asarray(ao)[...,None];o[:280,660:,3]=255
    yol=os.path.join(kok,'gorsel',f'taki-{m}.webp');Image.fromarray(o,'RGBA').save(yol,quality=88,alpha_quality=95,method=6);print(yol,os.path.getsize(yol)//1024,'KB')
