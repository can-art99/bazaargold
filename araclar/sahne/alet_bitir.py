# A-*.png -> gorsel/alet-*.webp: hafif firca dokusu, saydamlik korunur. python3 alet_bitir.py hedef_klasor
import cv2,numpy as np,sys
from PIL import Image
h=sys.argv[1]
def kuw(im,r):
    f=im.astype(np.float32);g=f[...,:3].mean(2)
    k=(r+1,r+1);en=None
    for a in((0,0),(r,0),(0,r),(r,r)):
        m=cv2.blur(f,k,anchor=a);q=cv2.blur(g,k,anchor=a);v=cv2.blur(g*g,k,anchor=a)-q*q
        if en is None:en=v;o=m
        else:t=v<en;en=np.where(t,v,en);o=np.where(t[...,None],m,o)
    return o
for a in('mercek','bez','miknatis','asit','canta','kalem','isik'):
    im=np.asarray(Image.open(f'A-{a}.png')).astype(np.float32);al=im[...,3:]/255;p=np.dstack([im[...,:3]*al,im[...,3]]);p=kuw(p,3)*.5+p*.5;A=np.clip(p[...,3:],0,255);rgb=np.where(A>1,p[...,:3]/np.maximum(A,1)*255,0)
    Image.fromarray(np.clip(np.dstack([rgb,A]),0,255).astype(np.uint8)).save(f'{h}/alet-{a}.webp',quality=86,method=6)
