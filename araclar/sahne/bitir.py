# hafif firca dokusu (Kuwahara) + tane; musteri cizimleriyle uyussun diye
import cv2,numpy as np,sys
def kuw(im,r):
    f=im.astype(np.float32);g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32);k=(r+1,r+1);en=None;o=None
    for ax,ay in((0,0),(r,0),(0,r),(r,r)):
        m=cv2.blur(f,k,anchor=(ax,ay));a=cv2.blur(g,k,anchor=(ax,ay));v=cv2.blur(g*g,k,anchor=(ax,ay))-a*a
        if en is None:en=v;o=m
        else:q=v<en;en=np.where(q,v,en);o=np.where(q[...,None],m,o)
    return o
a,b,r,k=sys.argv[1],sys.argv[2],int(sys.argv[3]),float(sys.argv[4]);im=cv2.imread(a);o=kuw(im,r)*k+im*(1-k);h,w=im.shape[:2];rs=np.random.default_rng(3);t=cv2.GaussianBlur(rs.normal(0,1,(h,w)).astype(np.float32),(0,0),1.1)*5.;o+=t[...,None];cv2.imwrite(b,np.clip(o,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
