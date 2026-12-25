/* Takıların çizimi: her takı üç boyutlu tarif edilir, ışık altında izlenip resme dönüştürülür.
   gcc -O3 -march=native -ffast-math -fopenmp taki.c -o taki -lm ;  ./taki MODEL cikti.raw
   Çıktı: 660x560, piksel başına 4 bayt: parlaklık, oyuk, çizgi, örtü. taki.py bunu webp yapar. */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V a={x,y,z};return a;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float k){return v(a.x*k,a.y*k,a.z*k);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline float len(V a){return sqrtf(dot(a,a));}
static inline V norm(V a){return mul(a,1.f/(len(a)+1e-9f));}
static inline float mn(float a,float b){return a<b?a:b;}
static inline float mx(float a,float b){return a>b?a:b;}
static inline float cl(float a,float l,float h){return a<l?l:a>h?h:a;}
static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline float smin(float a,float b,float k){float h=mx(k-fabsf(a-b),0)/k;return mn(a,b)-h*h*k*.25f;}
static inline float l2(float a,float b){return sqrtf(a*a+b*b);}
static inline float kat(float a,float p){return a-p*roundf(a/p);} /* tekrar */
static inline V ry(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
static inline V rx(V p,float a){float c=cosf(a),s=sinf(a);return v(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
static inline V rz(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
static const float PI=3.14159265f;
static inline float kutu(float x,float y,float a,float b,float r){float qx=fabsf(x)-a+r,qy=fabsf(y)-b+r;return l2(mx(qx,0),mx(qy,0))+mn(mx(qx,qy),0)-r;}
static inline float disk(V p,float r,float h,float q){/* ekseni z */float dx=l2(p.x,p.y)-r+q,dz=fabsf(p.z)-h+q;return mn(mx(dx,dz),0)+l2(mx(dx,0),mx(dz,0))-q;}
static inline float elp(V p,float a,float b,float c){V q=v(p.x/a,p.y/b,p.z/c);float k0=len(q),k1=len(v(p.x/(a*a),p.y/(b*b),p.z/(c*c)));return k0*(k0-1)/(k1+1e-6f);}
static inline float boru(V p,V a,V b,float r){V pa=sub(p,a),ba=sub(b,a);float h=cl(dot(pa,ba)/dot(ba,ba),0,1);return len(sub(pa,mul(ba,h)))-r;}
/* ---- zincir: baklalar bir eğri boyunca ---- */
typedef struct{V c,t,n,b;}Bakla;
static Bakla BK[200];static int NB=0;static float BR=2.6f,BL=1.7f,BT=.85f;
static void bakla(V c,V t,V up,float tw){t=norm(t);V s=norm(v(t.y*up.z-t.z*up.y,t.z*up.x-t.x*up.z,t.x*up.y-t.y*up.x));V u=v(s.y*t.z-s.z*t.y,s.z*t.x-s.x*t.z,s.x*t.y-s.y*t.x);
 float c1=cosf(tw),s1=sinf(tw);Bakla k;k.c=c;k.t=t;k.n=add(mul(s,c1),mul(u,s1));k.b=sub(mul(u,c1),mul(s,s1));BK[NB++]=k;}
static float zincir(V p){float d=1e9;for(int i=0;i<NB;i++){V q=sub(p,BK[i].c);float R=BR+BL+BT;float u=len(q)-R;if(u>d||u>14){d=mn(d,mx(u,1.f));continue;}
  float x=dot(q,BK[i].t),y=dot(q,BK[i].n),z=dot(q,BK[i].b);x=mx(fabsf(x)-BL,0);d=mn(d,l2(l2(x,y)-BR,z)-BT);}return d;}
typedef V(*Egri)(float);
static void diz(Egri f,int n,V up,float t0,float t1,int kivir){/* eşit aralıkla */float L[2001];V o=f(t0);L[0]=0;for(int i=1;i<=2000;i++){V q=f(t0+(t1-t0)*i/2000.f);L[i]=L[i-1]+len(sub(q,o));o=q;}
 int j=0;for(int i=0;i<n;i++){float h=L[2000]*(i+.5f)/n;while(j<1999&&L[j+1]<h)j++;float t=t0+(t1-t0)*(j+(h-L[j])/(L[j+1]-L[j]+1e-6f))/2000.f;V c=f(t),e=sub(f(t+.002f),f(t-.002f));bakla(c,e,up,kivir?PI/2-.62f:(i&1)*PI/2);}}
/* ---- modeller ---- */
static float EA=0,EB=0; /* bakış */
static V kolyeE(float t){float a=PI*(1.f-t);return v(cosf(a)*49,28-sinf(a)*36+8*(fabsf(cosf(a))>.0?powf(fabsf(cosf(a)),6):0),sinf(t*9)*.4f);}
static V kunyeE(float t){float a=PI/2+.60f+t*(2*PI-1.20f);return v(cosf(a)*46.5f,0,sinf(a)*46.5f);}
static V bilekE(float t){float a=t*2*PI;return v(cosf(a)*46,0,sinf(a)*46);}
static inline float cicek(V p,float r,int n,float kal){/* taç yapraklar, z öne */float a=atan2f(p.y,p.x),w=2*PI/n;float k=roundf(a/w)*w;V q=rz(p,-k);q.x-=r*.6f;q.z-=q.x*q.x*.02f;float d=elp(q,r*.46f,r*.31f,kal);
 float cz=fabsf(q.y)-.18f;(void)cz;d+=.5f*expf(-q.y*q.y*3.f)*ss(r*.42f,r*.1f,fabsf(q.x))*.8f;return d;}
static inline float boncuk(V p,float R,int n,float r){float a=atan2f(p.y,p.x),w=2*PI/n;a=kat(a,w);float h=l2(p.x,p.y);return len(v(h*cosf(a)-R,h*sinf(a),p.z))-r;}
/* ---- taşlar: düz yüzlü kesimler. q: taşın kendi uzayı, z tablaya bakar ---- */
static inline float pirlanta(V q,float R){float a=atan2f(q.y,q.x),r=l2(q.x,q.y),w=2*PI/8;float c1=r*cosf(kat(a,w)),c2=r*cosf(kat(a+w/4,w/2)),c3=r*cosf(kat(a+w/2,w));
 float d=mx(q.z-.31f*R,r-R);d=mx(d,(c1-R)*.566f+(q.z-.03f*R)*.824f);d=mx(d,(c2-R)*.70f+(q.z-.03f*R)*.714f);d=mx(d,(c3-R*.80f)*.42f+(q.z-.215f*R)*.907f);
 d=mx(d,(c1-R)*.653f-(q.z+.03f*R)*.757f);d=mx(d,(c2-R)*.69f-(q.z+.03f*R)*.724f);return d;}
static inline float basamak(V q,float a,float b,float c){/* zümrüt kesim */float x=fabsf(q.x),y=fabsf(q.y),o=mx(mx(x-a,y-b),(x+y-a-b+c)*.707f),z=q.z,R=mn(a,b);float d=mx(o,z-.34f*R);
 d=mx(d,o*.80f+(z-.03f*R)*.60f);d=mx(d,(o+.20f*R)*.60f+(z-.18f*R)*.80f);d=mx(d,o*.80f-(z+.03f*R)*.60f);d=mx(d,(o+.28f*R)*.68f-(z+.38f*R)*.733f);d=mx(d,(o+.62f*R)*.52f-(z+.70f*R)*.854f);return d;}
static inline float damlaK(V q,float R){/* damla kesim: üstü sivrilen pırlanta */float y=q.y;float t=y>0?1.f+.55f*y/R:1.f;V e=v(q.x*(y>0?1.f+.30f*(y/R)*(y/R):1),y>0?y/1.45f:y,q.z);(void)t;return pirlanta(e,R)*.72f;}
static V yuzukB(V p){/* yüzük başı: taş yukarı bakar */return v(p.x,-(p.z),p.y);}
static int M;
static float tas(V p,int*yan){float d=1e9,e;*yan=0;
 #define ANA(x) {e=(x);if(e<d){d=e;*yan=0;}}
 #define YAN(x) {e=(x);if(e<d){d=e;*yan=1;}}
 switch(M){
 case 15:ANA(pirlanta(yuzukB(sub(p,v(0,21.5f,0))),12.2f));break;
 case 16:ANA(basamak(yuzukB(sub(p,v(0,19.5f,0))),12.2f,9.0f,3.2f));for(int s=-1;s<=1;s+=2){V q=rz(sub(p,v(s*17.4f,14.4f,0)),s*.62f);YAN(pirlanta(yuzukB(q),4.5f));}break;
 case 17:{V q=sub(p,v(0,-27,3.f));ANA(pirlanta(q,10.2f));float a=atan2f(q.y,q.x),h=l2(q.x,q.y),w=2*PI/18;a=kat(a,w);YAN(pirlanta(v(h*cosf(a)-13.9f,h*sinf(a),q.z+.6f),2.15f));YAN(pirlanta(sub(p,v(0,-8.4f,2.6f)),2.7f));}break;
 case 18:for(int s=-1;s<=1;s+=2){V q=sub(p,v(s*24,0,0));YAN(pirlanta(sub(q,v(0,25,2.5f)),5.4f));ANA(damlaK(sub(q,v(0,-11,3)),10.6f));}break;
 case 19:{V q=sub(p,v(-3,7,0));ANA(pirlanta(sub(q,v(0,0,6.6f)),7.6f));float a=atan2f(q.y,q.x),h=l2(q.x,q.y),w=2*PI/6;a=kat(a-PI/6,w);YAN(pirlanta(v(h*cosf(a)-17.f,h*sinf(a),q.z-3.9f),2.5f));}break;
 case 20:{float a=atan2f(p.z,p.x),h=l2(p.x,p.z),w=2*PI/32,k=kat(a,w);float x=h*cosf(k)-47.f,t=h*sinf(k);int i=(int)roundf(a/w);V q=v(t,p.y,x-.9f);if(((i%2)+2)%2==0){ANA(pirlanta(q,4.35f))}else YAN(pirlanta(q,4.35f));}break;
 }return d;}
static float metal(V p);
static float harita(V p){float d=metal(p);if(M>=15){int y;d=mn(d,tas(p,&y)*.9f);}return d;}
static float metal(V p){
 float a,h,d=1e9;
 switch(M){
 case 0:{/* burma bilezik */a=atan2f(p.z,p.x);h=l2(p.x,p.z)-45;float q=atan2f(p.y,h)+a*9;/* üç kol */float r=l2(h,p.y);q=kat(q,2*PI/3);d=l2(r*cosf(q)-4.1f,r*sinf(q))-4.5f;
  /* kolların üstünde ince teller */float ince=atan2f(r*sinf(q),r*cosf(q)-4.1f);d-=.16f*cosf(ince*7);return d*.62f;}
 case 1:{/* ajda: elmas kesim geniş bilezik */a=atan2f(p.z,p.x);h=l2(p.x,p.z);float w=2*PI/34;float u=kat(a,w)/w*2,y=p.y;/* -1..1 */
  float dal=(1-fabsf(u))*1.f;float s1=1-fabsf(kat(y/5.2f+(floorf(a/w+.5f))*.5f,1))*2;float kab=1.05f*mn(dal,1)*s1+.4f;
  float ic=kutu(h-47,y,1.5f,13.4f,1.1f);float dis=kutu(h-48-kab*.5f,y,1.1f+kab*.9f,11,.5f);d=mn(ic,dis);d=mn(d,l2(h-49.2f,fabsf(y)-12.6f)-1.5f);return d*.55f;}
 case 2:{/* hasır bilezik */a=atan2f(p.z,p.x);h=l2(p.x,p.z);float ha=a*47;float y=p.y;float P=4.35f*2*PI*47/(roundf(2*PI*47/4.35f)*4.35f);
  float row=roundf(y/2.9f);row=cl(row,-3,3);float yy=y-row*2.9f;float fx=kat(ha+((int)fabsf(row)&1)*P/2,P);/* balık sırtı bakla */float e=yy*.0f+fx*.75f+yy*.9f,f=-fx*.6f+yy*.8f;d=l2(l2(mx(fabsf(e)-1.3f,0),h-48.3f),f)-1.45f;
  d=smin(d,kutu(h-47,y,.8f,10.2f,.5f),.8f);d=mn(d,l2(h-48.4f,fabsf(y)-11.2f)-1.15f);
  /* kilit, önde */float k=a-PI/2;if(k>PI)k-=2*PI;if(k<-PI)k+=2*PI;float kx=k*48;float kl=l2(mx(kutu(kx,y,7.5f,12.4f,1.6f),0),mx(fabsf(h-49)-2.f,0))-.5f;d=mn(d,kl);d=mn(d,mx(-(kutu(kx,y,9.f,13,1.6f)),d));return d*.62f;}
 case 3:{/* çiçek kabartmalı telkâri bilezik */a=atan2f(p.z,p.x);h=l2(p.x,p.z);float y=p.y,n=9,w=2*PI/n;float u=kat(a+PI/2+PI,w)*48;d=kutu(h-47.2f,y,1.0f,11.4f,.8f);
  for(int s=-1;s<=1;s+=2){d=mn(d,l2(h-48.6f,y-s*11.8f)-1.3f);float uu=kat(a*48,2.2f);d=mn(d,len(v(h-49,y-s*9.4f,uu))-.95f);}
  float r=l2(u,y);float q=atan2f(y,u);float yap=5.4f+1.5f*cosf(q*6);/* yaprak */float kab=ss(yap+.7f,yap-1.f,r)*2.1f*(1-.35f*ss(1,5,r))-.9f*expf(-powf(sinf(q*3+PI/2)*r,2)*2.2f)*ss(1.6f,3,r)*ss(6.5f,5,r);
  d=mn(d,l2(mx(r-7,0),0)*.7f+mx(h-48.f-kab,-(h-46)));d=mn(d,len(v(h-49.6f,u,y))-1.8f);
  float u2=kat(a+PI/2+PI+w/2,w)*48;float sp=l2(u2,fabsf(y)-4.2f);d=mn(d,l2(sp-2.7f,h-48.4f)-.75f);d=mn(d,len(v(h-48.8f,u2,y))-1.3f);return d*.6f;}
 case 4:{/* çiçekli yüzük: halka xy düzleminde, baş yukarıda öne bakar */float r=l2(p.x,p.y+13);a=atan2f(p.y+13,p.x);float kal=2.3f+1.5f*ss(.2f,1.2f,sinf(a));d=l2((r-24)*.95f,p.z*.62f)-kal*.9f-.6f;/* omuz yaprakları */
  for(int s=-1;s<=1;s+=2){V q=sub(p,v(s*12.5f,8.8f,3.0f));q=rz(q,s*.75f);d=smin(d,elp(q,7.6f,3.1f,1.8f),1.2f);}
  V q=rx(sub(p,v(0,17,4.5f)),.35f);d=smin(d,elp(sub(q,v(0,0,-2.6f)),8,8,3.4f),1.5f);d=mn(d,cicek(q,17.2f,8,2.0f));V q2=rz(sub(q,v(0,0,1.8f)),PI/8);d=mn(d,cicek(q2,11.2f,8,1.7f));d=mn(d,boncuk(sub(q,v(0,0,3.2f)),3.8f,8,1.15f));d=mn(d,len(sub(q,v(0,0,3.4f)))-2.3f);return d*.6f;}
 case 5:{/* şövalye */float r=l2(p.x,p.y+13);a=atan2f(p.y+13,p.x);float o=ss(.15f,1.35f,sinf(a));float en=3.4f+8.6f*o*o,ka=2.0f+1.8f*o;float hx=(r-24.5f-o*1.2f),hz=p.z;d=l2(mx(fabsf(hx)-ka+1.8f,0),mx(fabsf(hz)-en+1.8f,0))-1.8f;
  /* yassı mühür yüzü */V q=rx(sub(p,v(0,14.6f,2)),-.0f);q=rx(q,PI/2-1.02f);float pl=elp(v(q.x,q.y,q.z*1.0f),19.5f,14.5f,1);(void)pl;float e=(l2(q.x/19.f,q.y/13.6f)-1)*13.6f;float dz=fabsf(q.z)-3.0f;float ta=mn(mx(e,dz),0)+l2(mx(e+1.2f,0),mx(dz+1.2f,0))-1.2f+.0f;ta=mx(ta,-1e3f);d=smin(d,ta,5);
  float e2=(l2(q.x/15.2f,q.y/10.2f)-1)*10.2f;float oy=fabsf(e2)-.55f;d=mx(d,-mx(oy,fabsf(q.z-3.4f)-.9f));/* mühürde lale */
  if(q.z>1.8f&&e2<-1.f){float lx=fabsf(q.x),ly=q.y+.6f;float g=mx(l2(lx-3.2f,ly-1.4f)-5.6f,-(l2(lx-7.2f,ly-5.4f)-4.9f));g=mn(g,mx(lx-.5f,fabsf(ly+5.6f)-2.8f));g=mn(g,l2(lx-3.4f,ly+5.6f)-1.1f);d=mx(d,-mx(g,-(q.z-2.3f)));}
  return d*.55f;}
 case 6:{/* alyans çifti: boncuk kenarlı */V q=sub(p,v(-9,3,-7));q=ry(q,.55f);for(int i=0;i<2;i++){float R=i?20.5f:24;float r=l2(q.x,q.y);float hx=r-R,hz=q.z;float g=kutu(hx,hz,1.6f,5.2f,1.4f);g=mx(g,-(l2(hx-3.6f,hz)-2.6f));a=atan2f(q.y,q.x);float n=roundf(2*PI*R/2.1f),u=kat(a,2*PI/n)*R;g=mn(g,len(v(hx-1.3f,fabsf(hz)-4.f,u))-1.0f);
   if(i==0){float u2=kat(a,2*PI/22)*R;g=mx(g,-(len(v(hx-2.4f,hz,u2))-1.4f));}
   d=mn(d,g);q=sub(p,v(15,-8.5f,9));q=ry(q,-.5f);q=rx(q,-.12f);}return d*.62f;}
 case 7:case 8:case 9:{/* kolyeler */d=zincir(p);
  if(M==7){/* güneş madalyon */V q=sub(p,v(0,-27,1.5f));d=mn(d,l2(l2(q.x,q.y-18.6f)-2.6f,q.z*.9f)-.9f);d=mn(d,disk(q,15.4f,1.6f,.9f));d=mn(d,l2(l2(q.x,q.y)-15.2f,q.z-1.4f)-1.3f);d=mn(d,boncuk(sub(q,v(0,0,1.8f)),12.4f,34,.85f));
   a=atan2f(q.y,q.x);float r=l2(q.x,q.y);float w=2*PI/16,k=kat(a,w);float en=1.35f*(1-ss(4.5f,11,r));float is=mx(fabsf(k*r)-en,mx(r-10.8f,4.2f-r));d=mn(d,mx(is,fabsf(q.z-1.6f)-.9f)*.8f);d=mn(d,cicek(sub(q,v(0,0,2.2f)),6.4f,6,1.3f));d=mn(d,len(sub(q,v(0,0,2.9f)))-1.5f);}
  if(M==8){/* lale kolye */V q=sub(p,v(0,-26,1.5f));d=mn(d,l2(l2(q.x,q.y-18.2f)-2.4f,q.z*.9f)-.9f);float x=fabsf(q.x);
   /* üç sivri yaprak: ortadaki önde, yandakiler dışa kıvrık */V o=v(x-5.2f-.022f*(q.y+12)*(q.y+12)*(q.y>-12?1:0)*.55f,q.y+1.f,q.z);float w=5.6f,H=15.5f,Rr=(H*H+w*w)/(2*w),e=l2(fabsf(o.x)+Rr-w,o.y)-Rr;float yp=l2(mx(e+2.2f,0),o.z*1.05f)-2.2f+.5f*expf(-o.x*o.x*4)*ss(12,3,fabsf(o.y));d=mn(d,yp*.8f);
   V o2=sub(q,v(0,1.f,1.9f));w=6.4f;H=14.5f;Rr=(H*H+w*w)/(2*w);e=l2(fabsf(o2.x)+Rr-w,o2.y)-Rr;float ort=l2(mx(e+2.4f,0),o2.z*1.05f)-2.4f;float da=fabsf(fabsf(o2.x)-2.4f*(1-fabsf(o2.y)/13));ort+=.45f*expf(-da*da*6)*ss(12,8,fabsf(o2.y));d=mn(d,ort*.85f);
   d=mn(d,boncuk(rx(sub(q,v(0,-15.6f,.5f)),PI/2),2.6f,9,1.0f));d=mn(d,len(sub(q,v(0,-18.4f,.5f)))-2.0f);d=mn(d,len(sub(q,v(0,-21.8f,.5f)))-1.3f);
   d=mn(d,boru(v(x,q.y,q.z),v(0,16.2f,1),v(0,12,1),1.3f));}
  if(M==9){/* beşli altın kolye */for(int i=-2;i<=2;i++){float t=.5f+i*.125f;V c=kolyeE(t);float R=i==0?11.6f:abs(i)==1?9.2f:7.8f;V e=norm(sub(kolyeE(t+.01f),kolyeE(t-.01f)));float b=atan2f(e.y,e.x);V q=rz(sub(p,c),-b);q.y+=R+3.4f;q.z-=1.2f;float u=len(q)-R-5;if(u>d)continue;
    d=mn(d,l2(l2(q.x,q.y-R-1.6f)-2.0f,q.z)-.8f);d=mn(d,disk(q,R,1.2f,.6f));a=atan2f(q.y,q.x);float r=l2(q.x,q.y);int n=(int)(2*PI*R/1.7f);float tr=fabsf(r-R+.6f)-.8f+.18f*cosf(a*n);d=mn(d,mx(tr,fabsf(q.z)-2.0f)*.8f);d=mn(d,boncuk(sub(q,v(0,0,1.3f)),R-2.4f,(int)(R*2.4f),.55f));
    /* kıvrımlı süs */d=mn(d,cicek(sub(q,v(0,0,1.5f)),R*.56f,8,1.0f));d=mn(d,len(sub(q,v(0,0,2.1f)))-R*.13f);}}
  return d*.66f;}
 case 10:{/* burgu halka küpe */for(int s=-1;s<=1;s+=2){V q=sub(p,v(s*26,-2,0));q=ry(q,s*.42f);float r=l2(q.x,q.y);a=atan2f(q.y,q.x);float kal=2.2f+3.3f*ss(1.f,-1.f,sinf(a));float hx=r-19,rr=l2(hx,q.z);float b=atan2f(q.z,hx)+a*6;b=kat(b,PI/2);float g=l2(rr*cosf(b)-kal*.52f,rr*sinf(b))-kal*.62f;if(sinf(a)>.93f)g=mx(g,-(q.x*0+1));d=mn(d,g);
   /* üst kapsül ve iğne */d=mn(d,len(sub(q,v(0,20.5f,0)))-3.1f);d=mn(d,boru(q,v(0,21,0),v(0,27,0),.9f));d=mn(d,l2(l2(q.x-2.2f,q.y-28.2f)-3.0f,q.z)-.8f);}return d*.55f;}
 case 11:{/* damla küpe */for(int s=-1;s<=1;s+=2){V q=sub(p,v(s*24,0,0));d=mn(d,cicek(sub(q,v(0,26,0)),9.6f,6,1.9f));d=mn(d,len(sub(q,v(0,26,1.8f)))-2.3f);d=mn(d,l2(l2(q.x,q.y-14.6f)-1.9f,q.z)-.7f);d=mn(d,l2(l2(q.y-11.2f,q.z)-1.9f,q.x)-.7f);
   V o=sub(q,v(0,-11,0));float t=cl((o.y+17)/26.f,0,1);float R=11.6f*sqrtf(mx(1-powf((o.y+5.5f)/12.f,2),0))*(o.y<-5.5f?1:0)+ (o.y>=-5.5f?11.6f*powf(mx(1-(o.y+5.5f)/25.5f,0),.86f):0);(void)t;float r=l2(o.x,o.z*2.1f);float g=(r-R)*.42f;g=mx(g,mx(o.y-20.2f,-17.8f-o.y));
   /* damlanın içi oyuk, içinde küçük damla */float R2=R-3.2f;if(R2>0){float cuk=mx(l2(o.x,0)-R2,0);if(cuk<=0&&o.z>0)g=mx(g,-(1.6f-o.z)*.6f);}d=mn(d,g);V k=sub(o,v(0,-6.6f,1.6f));d=mn(d,elp(k,4.4f,5.6f,2.2f));d=mn(d,boncuk(v(o.x,o.y+6.6f,o.z-1.9f),6.8f,14,.7f)+(o.y>4?2:0));d=mn(d,len(sub(o,v(0,-19.4f,0)))-1.9f);}return d*.55f;}
 case 12:{/* çan küpe */for(int s=-1;s<=1;s+=2){V q=sub(p,v(s*24,0,0));d=mn(d,l2(l2(q.x-1.6f,q.y-34)-4.2f,q.z)-.85f);d=mn(d,disk(sub(q,v(0,22,0)),7.8f,1.4f,.8f));d=mn(d,boncuk(sub(q,v(0,22,1.2f)),6.1f,14,1.0f));d=mn(d,len(sub(q,v(0,22,1.2f)))-2.7f);d=mn(d,l2(l2(q.x,q.y-12.6f)-1.9f,q.z)-.7f);
   float h2=l2(q.x,q.z),y=q.y;/* kubbe */float dd=l2(h2,mx(y+4.5f,0)*1.0f)-14.2f;dd=mx(fabsf(dd)-.9f,-(y+4.5f));float w=2*PI/18,k=kat(atan2f(q.z,q.x),w)*mx(h2,1);dd-=.34f*cosf(k/mx(h2,1)/w*2*PI)*ss(3,9,h2);d=mn(d,dd*.8f);d=mn(d,l2(h2-14.2f,y+4.6f)-1.35f);float n=2*PI/16,kk=kat(atan2f(q.z,q.x)+PI/2,n);V c=v(h2*cosf(kk)-14.0f,y,h2*sinf(kk));
   d=mn(d,boru(c,v(0,-5.5f,0),v(0,-9.8f,0),.5f));d=mn(d,len(sub(c,v(0,-11.4f,0)))-1.9f);d=mn(d,len(sub(q,v(0,10,0)))-2.1f);d=mn(d,boru(q,v(0,-2,0),v(0,-12,0),.7f));d=mn(d,elp(sub(q,v(0,-14.5f,0)),2.6f,4,2.6f));}return d*.6f;}
 case 13:{/* künye */d=zincir(p);a=atan2f(p.z,p.x);h=l2(p.x,p.z);float k=a-PI/2;float kx=k*47,y=p.y;float g=kutu(kx,y,25,7.6f,3.0f);float pl=l2(mx(g+.8f,0),mx(fabsf(h-47)-.9f,0))-.8f;d=mn(d,pl);float g2=kutu(kx,y,22.6f,5.4f,1.8f);d=mn(d,l2(g2,h-48.5f)-.55f);
  for(int s=-1;s<=1;s+=2)d=mn(d,l2(l2(kx-s*25.8f,y)-2.6f,h-47)-.95f);return d*.62f;}
 case 14:{/* kalın zincir bileklik, kilitli */d=zincir(p);a=atan2f(p.z,p.x);h=l2(p.x,p.z);float kx=(a-PI/2)*47,y=p.y;float g=l2(mx(kutu(kx,y,8.2f,6.4f,2.2f),0),mx(fabsf(h-47)-1.8f,0))-1.2f;d=mn(d,g);d=mn(d,l2(kutu(kx,y,6.2f,4.4f,1.4f),h-50.f)-.5f);return d*.62f;}
 case 15:case 16:{/* tek taş ve üç taş yüzük: halka xy düzleminde, taş yukarı bakar */float r=l2(p.x,p.y+13);a=atan2f(p.y+13,p.x);float o=ss(.35f,1.35f,sinf(a));float en=2.7f+(M==16?1.4f:-.5f)*o;d=l2(mx(fabsf(r-24)-.7f,0),mx(fabsf(p.z)-en+1.3f,0))-1.5f;
  float n=M==15?6:4;V t=v(0,M==15?21.5f:19.5f,0);if(M==15){V q=yuzukB(sub(p,t));float b=atan2f(q.y,q.x),hh=l2(q.x,q.y);b=kat(b,2*PI/n);V c=v(hh*cosf(b),hh*sinf(b),q.z);d=smin(d,boru(c,v(3.2f,0,-10.5f),v(11.6f,0,-1.5f),1.15f),1.2f);d=mn(d,boru(c,v(11.8f,0,-1.5f),v(12.1f,0,1.3f),1.25f));d=mn(d,boru(c,v(12.1f,0,1.4f),v(10.6f,0,2.6f),1.05f));d=mn(d,l2(hh-7.4f,q.z+6.2f)-.95f);}
  else{V q=yuzukB(sub(p,t));float x=fabsf(q.x),y=fabsf(q.y);V c=v(x,y,q.z);d=smin(d,boru(c,v(5,3,-9.5f),v(10.9f,7.7f,-1),1.2f),1.2f);d=mn(d,boru(c,v(10.9f,7.7f,-1),v(10.9f,7.7f,1.6f),1.35f));d=mn(d,boru(c,v(10.9f,7.7f,1.8f),v(9.6f,6.6f,2.8f),1.15f));d=mn(d,l2(kutu(q.x,q.y,8.6f,6.2f,2),q.z+5)-.9f);
   for(int s=-1;s<=1;s+=2){V e=yuzukB(rz(sub(p,v(s*17.4f,14.4f,0)),s*.62f));float hh=l2(e.x,e.y);float cup=mx(fabsf(hh-(3.9f+.25f*(e.z+1)))-.75f,fabsf(e.z+1.8f)-2.2f);d=mn(d,cup);float b=kat(atan2f(e.y,e.x),PI/2);d=mn(d,len(v(hh*cosf(b)-4.5f,hh*sinf(b),e.z-.5f))-1.0f);}}return d*.62f;}
 case 17:{d=zincir(p);V q=sub(p,v(0,-27,3));h=l2(q.x,q.y);a=atan2f(q.y,q.x);d=mn(d,mx(fabsf(h-10.9f)-.75f,fabsf(q.z+.8f)-1.6f));d=mn(d,mx(fabsf(h-13.9f)-2.5f,fabsf(q.z+2.1f)-1.3f));d=mn(d,l2(h-16.6f,q.z+1.0f)-.85f);
  float b=kat(a+PI/4,PI/2);d=mn(d,len(v(h*cosf(b)-10.3f,h*sinf(b),q.z-1.3f))-1.25f);float w=2*PI/18;b=kat(a+w/2,w);d=mn(d,len(v(h*cosf(b)-13.9f,h*sinf(b),q.z+.2f))-.62f);
  V k=sub(p,v(0,-8.4f,2.6f));d=mn(d,mx(l2(k.x,k.y)-3.6f,fabsf(k.z+1.2f)-1.2f));d=mn(d,l2(l2(k.x,k.y-4.6f)-2.0f,k.z*.8f+1)-.8f);return d*.62f;}
 case 18:{for(int s=-1;s<=1;s+=2){V q=sub(p,v(s*24,0,0));V k=sub(q,v(0,25,2.5f));float hh=l2(k.x,k.y);d=mn(d,mx(hh-6.4f,fabsf(k.z+1.6f)-1.3f));float b=kat(atan2f(k.y,k.x)+PI/4,PI/2);d=mn(d,len(v(hh*cosf(b)-5.3f,hh*sinf(b),k.z-.7f))-1.05f);d=mn(d,l2(l2(q.x,q.y-16.2f)-2.1f,q.z-.6f)-.75f);d=mn(d,l2(l2(q.y-11.f,q.z-.8f)-1.9f,q.x)-.7f);
   V e=sub(q,v(0,-11,3));float y=e.y>0?e.y/1.45f:e.y,x=e.x*(e.y>0?1+.30f*(e.y/10.6f)*(e.y/10.6f):1);float o=(l2(x,y)-11.6f)*.72f;d=mn(d,l2(mx(fabsf(o)-.35f,0),mx(fabsf(e.z+.6f)-.9f,0))-.7f);d=mn(d,mx(o,fabsf(e.z+6)-.8f));float al=atan2f(y,x),n=2*PI/30,kk=kat(al,n)*13.2f;d=mn(d,len(v((l2(x,y)-13.4f)*.8f,kk,e.z+.8f))-1.05f);d=mn(d,len(sub(e,v(0,-15.4f,-.4f)))-1.6f);}return d*.55f;}
 case 19:{/* çiçek broş: altı yaprak, sap ve iki yaprakçık */V q=sub(p,v(-3,7,0));for(int kat_=0;kat_<2;kat_++){V u=rz(q,kat_?PI/6:0);u.z-=kat_?0:2.2f;float r=kat_?25:20,w=2*PI/6;float aa=atan2f(u.y,u.x),k=roundf(aa/w)*w;V e=rz(u,-k);e.x-=r*.58f;float cuk=.030f*e.y*e.y+.012f*e.x*e.x;e.z-=cuk;float g=elp(e,r*.44f,r*.30f,1.5f);g+=.35f*cosf(e.y*2.3f+(e.y>0?1:-1)*e.x*.28f)*ss(r*.44f,r*.2f,fabsf(e.x));d=mn(d,g);d=mn(d,boru(e,v(-r*.4f,0,.6f),v(r*.33f,0,1.4f),.55f));}
  h=l2(q.x,q.y);d=mn(d,mx(h-8.6f,fabsf(q.z-4.6f)-1.5f));d=mn(d,boncuk(sub(q,v(0,0,6.2f)),9.2f,20,1.05f));float b=kat(atan2f(q.y,q.x)-PI/6,2*PI/6);V c=v(h*cosf(b)-17,h*sinf(b),q.z-3.6f);d=mn(d,mx(l2(c.x,c.y)-3.1f,fabsf(c.z+.5f)-.9f));
  V f=p;f.x-=.018f*(p.y+16)*(p.y+16)*(p.y<-10?1:0)-0;d=mn(d,mx(l2(f.x-1.f,f.z+1.f)-1.35f,fabsf(p.y+22)-19));for(int s=-1;s<=1;s+=2){V e=sub(p,v(s*10.5f+5,-29.f+s*2,0));e=rz(e,s>0?.75f:2.35f);float g=elp(e,10.5f,4.6f,1.5f)+.3f*cosf(e.x*1.5f+fabsf(e.y)*1.4f);d=mn(d,g);d=mn(d,boru(e,v(-10,0,1),v(8,0,1.2f),.5f));}return d*.55f;}
 case 20:{/* su yolu bileklik */a=atan2f(p.z,p.x);h=l2(p.x,p.z);float w=2*PI/32,k=kat(a,w),x=h*cosf(k)-47.f,t=h*sinf(k);d=mx(kutu(t,p.y,4.3f,4.6f,1.f),fabsf(x+2.f)-1.5f)*.9f;d=mn(d,mx(kutu(fabsf(t)-4.6f,p.y,1.3f,2.2f,.6f),fabsf(x+1.8f)-1.1f)*.9f);d=mn(d,len(v(x-.7f,fabsf(t)-3.5f,fabsf(p.y)-3.5f))-1.15f);return d*.62f;}
 }
 return d;
}
/* sınır küresi yerine kaba kutu uzaklığı kullanılmaz; ışınlar dik iner */
static V U,Wy,D; /* kameranın eksenleri nesne uzayında */
static V dondur(V p){p=rx(p,EA);p=ry(p,EB);return p;}
static float yuru(V o,V d,float uz,float *son){float t=0,e=1e9;for(int i=0;i<220;i++){float h=harita(add(o,mul(d,t)));if(h<e)e=h;if(h<.012f){*son=e;return t;}t+=h;if(t>uz)break;}*son=e;return -1;}
static V normal(V p){float e=.035f;float a=harita(add(p,v(e,-e,-e))),b=harita(add(p,v(-e,-e,e))),c=harita(add(p,v(-e,e,-e))),d=harita(add(p,v(e,e,e)));return norm(v(a-b-c+d,-a-b+c+d,-a+b-c+d));}
/* kuyumcu ışığı: sol üstte büyük yumuşak ışık, sağda şerit, arada koyu bant */
static float ortam(V r){/* kamera uzayı */
 float y=r.y,L=y>0?.30f+.30f*y:.34f+.10f*(1+y);L-=.22f*expf(-powf((y+.02f)*5.5f,2))*(1-.6f*ss(.75f,1,r.z));
 V k=norm(v(-.55f,.62f,.56f));float u=dot(r,norm(v(.72f,.0f,.70f))),w=dot(r,norm(v(-.35f,-.78f,.5f)));float q=dot(r,k);if(q>0){float s=ss(.52f,.40f,fabsf(u))*ss(.42f,.30f,fabsf(w));L=L*(1-s)+1.38f*s;}
 float s2=ss(.62f,.74f,r.x)*ss(.98f,.9f,r.x)*ss(-.55f,-.2f,y)*ss(.8f,.5f,y);L=L*(1-s2)+1.05f*s2;
 float s3=ss(-.86f,-.92f,y);L+=.25f*s3;
 L+=.16f*ss(.55f,1,r.z);return L;}
static inline V kam(V d){return v(dot(d,U),dot(d,Wy),-dot(d,D));}
static float rast(unsigned *s){*s=*s*1664525u+1013904223u;return (*s>>8)/16777216.f;}
/* taşın içi: ışın kırılıp girer, yüzlerde yansır, çıkınca kuyumcu ışığını görür */
static V tasN(V p){float e=.012f;int y;float a=tas(add(p,v(e,-e,-e)),&y),b=tas(add(p,v(-e,-e,e)),&y),c=tas(add(p,v(-e,e,-e)),&y),d=tas(add(p,v(e,e,e)),&y);return norm(v(a-b-c+d,-a-b+c+d,-a+b-c+d));}
static int kir(V d,V n,float e,V*o){float c=-dot(d,n),k=1-e*e*(1-c*c);if(k<0)return 0;*o=norm(add(mul(d,e),mul(n,e*c-sqrtf(k))));return 1;}
static float parlak(V p,V D0){V n=tasN(p);float c=mx(-dot(D0,n),0),F=.15f+.85f*powf(1-c,5);V r=sub(D0,mul(n,2*dot(D0,n)));float L=F*ortam(kam(norm(r)))*1.25f;V d;if(!kir(D0,n,1/2.2f,&d))return L;V q=sub(p,mul(n,.05f));float kuv=1-F,ic=0;
 for(int s=0;s<7;s++){float t=0;int y;for(int i=0;i<90;i++){float h=-tas(add(q,mul(d,t)),&y);if(h<.004f)break;t+=mx(h,.01f);if(t>60)break;}V u=add(q,mul(d,t));V m=mul(tasN(u),-1);V o;if(kir(d,m,2.2f,&o)){float w=ortam(kam(o));w=w*w*1.15f;float g=1-powf(1-fabsf(dot(d,m)),3);ic+=kuv*w*g;kuv*=1-g*.85f;if(kuv<.06f)break;}d=norm(sub(d,mul(m,2*dot(d,m))));q=add(u,mul(m,.03f));kuv*=.95f;}
 return L+ic+.05f;}
int main(int c,char**ar){
 M=atoi(ar[1]);int N=c>3?atoi(ar[3]):4;/* N*N örnek */const int GW=660,GH=560;const float O=5;
 float yk=0;
 if(M<=3){EA=M==1||M==3?-.50f:M==2?-.58f:-.92f;EB=0;yk=M==1||M==3||M==2?0:0;}
 if(M==4||M==5){EA=.10f;EB=-.42f;if(M==5){EA=.42f;EB=-.35f;}}
 if(M==6){EA=.22f;EB=0;}
 if(M>=7&&M<=9){BR=1.95f;BL=1.25f;BT=.78f;if(M==9){BR=1.7f;BL=1.f;BT=.7f;}diz(kolyeE,M==9?53:46,v(0,0,1),0,1,0);}
 if(M==12)EA=.12f;
 if(M==15||M==16){EA=-.66f;EB=-.42f;yk=1;}
 if(M==17){BR=1.7f;BL=1.f;BT=.68f;diz(kolyeE,54,v(0,0,1),0,1,0);}
 if(M==19){EA=.16f;EB=-.14f;}
 if(M==20)EA=-.62f;
 if(M==13){EA=-.72f;BR=2.9f;BL=1.6f;BT=1.25f;diz(kunyeE,37,v(0,1,0),0,1,1);}
 if(M==14){EA=-.80f;BR=3.9f;BL=1.5f;BT=1.75f;diz(bilekE,35,v(0,1,0),.25f+.034f,1.25f-.034f,1);}
 U=dondur(v(1,0,0));Wy=dondur(v(0,1,0));D=dondur(v(0,0,-1));
 int SW=GW*N,SH=GH*N;float*L=calloc(SW*SH,4),*A=calloc(SW*SH,4),*Z=malloc(SW*SH*4);unsigned char*TM=calloc(SW*SH,1);
 #pragma omp parallel for schedule(dynamic,8)
 for(int y=0;y<SH;y++)for(int x=0;x<SW;x++){unsigned sd=(y*7919u+x)*2654435761u+12345u;rast(&sd);
  float X=((x+.5f)/N-GW/2.f)/O,Y=-((y+.5f)/N-GH/2.f)/O+yk;V o=add(add(mul(U,X),mul(Wy,Y)),mul(D,-90));float e,t=yuru(o,D,180,&e);int i=y*SW+x;Z[i]=1e6;if(t<0)continue;Z[i]=t;
  V p=add(o,mul(D,t));if(M>=15){int yn;if(tas(p,&yn)<metal(p)+.004f){L[i]=parlak(p,D);A[i]=1;TM[i]=yn?2:1;continue;}}V n=normal(p);
  /* oyuk: yakın çevre ne kadar kapalı */float ao=0,k=1;for(int j=1;j<=5;j++){float h=j*.75f;ao+=k*mx(h*.6f-harita(add(p,mul(n,h))),0)/(h*.6f);k*=.72f;}ao=1-cl(ao/2.9f,0,1);
  V d=D;float isik=0,kuv=1;V q=p,m=n;for(int s=0;s<3;s++){V r=sub(d,mul(m,2*dot(d,m)));float pr=s==0?.055f:.10f;r=norm(add(r,v((rast(&sd)-.5f)*pr,(rast(&sd)-.5f)*pr,(rast(&sd)-.5f)*pr)));V b=add(q,mul(m,.09f));float ee,tt=yuru(b,r,70,&ee);if(tt<0){isik=ortam(kam(r))*kuv;break;}q=add(b,mul(r,tt));m=normal(q);d=r;kuv*=.80f;isik=.12f*kuv;}
  V nk=kam(n);float yay=mx(dot(nk,norm(v(-.45f,.7f,.55f))),0);isik=isik*.80f+.20f*(yay*.8f+.15f);isik*=.45f+.55f*ao;L[i]=isik;A[i]=ao;}
 unsigned char*out=malloc(GW*GH*4);float cz=N*O*.17f;int R=(int)ceilf(cz)+1;
 #pragma omp parallel for schedule(dynamic,8)
 for(int y=0;y<GH;y++)for(int x=0;x<GW;x++){float l=0,a=0,k=0,w=0;for(int j=0;j<N;j++)for(int i=0;i<N;i++){int X=x*N+i,Y=y*N+j,q=Y*SW+X;float z=Z[q];
   /* kontur: dış kenar ve derinlik sıçraması */float nz=1e6,fz=0;for(int b=-R;b<=R;b+=mx(1,R/3))for(int aa=-R;aa<=R;aa+=mx(1,R/3)){if(aa*aa+b*b>R*R)continue;int xx=X+aa,yy=Y+b;if(xx<0||yy<0||xx>=SW||yy>=SH)continue;float zz=Z[yy*SW+xx];if(zz<nz)nz=zz;if(zz>fz)fz=zz;}
   if(z>1e5){if(nz<1e5){k+=1;w+=1;}}else{w+=1;float s=ss(2.4f,6,z-nz)*.85f;k+=s;l+=L[q];a+=A[q];}}
  float n=N*N;unsigned char*o=out+(y*GW+x)*4;float ic=mx(w-0,1e-3);float dolu=0;for(int j=0;j<N;j++)for(int i=0;i<N;i++)dolu+=Z[(y*N+j)*SW+x*N+i]<1e5;o[0]=dolu?cl(l/dolu*205,0,255):0;o[1]=dolu?cl(a/dolu*255,0,255):0;o[2]=cl(k/ic*255,0,255);o[3]=cl(w/n*255,0,255);}
 FILE*f=fopen(ar[2],"wb");fwrite(out,1,GW*GH*4,f);
 /* taş örtüsü: ana taş, yan taşlar */if(M>=15)for(int t=1;t<=2;t++)for(int y=0;y<GH;y++)for(int x=0;x<GW;x++){int k=0;for(int j=0;j<N;j++)for(int i=0;i<N;i++)k+=TM[(y*N+j)*SW+x*N+i]==t;fputc(k*255/(N*N),f);}fclose(f);return 0;}
