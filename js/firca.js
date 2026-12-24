/* ============ ÇİZİM ============ Yumuşak ışıklı yüzeyler, kendi renginden ince kenar çizgisi */
const INK='#33211a';let olc=1; // olc: o an çizilen nesnenin ölçeği, çizgi inceliği değişmesin diye
const RK={ceviz:'#6b4024',ceviz2:'#8a5732',cevizK:'#351c0e',zumrut:'#125246',zumrut2:'#1d7362',zumrutK:'#0a332b',gece:'#1b2e58',gece2:'#2c4680',geceK:'#0d1836',fildis:'#fbf4e3',fildis2:'#efe2c4',pirinc:'#d8a340',pirincA:'#fbe2a0',pirincK:'#8a591b',yakut:'#a8263f',yakutK:'#6b1127',hardal:'#e5b355',kobalt:'#2b56a0',firuze:'#3a9aa3',mercan:'#c4452f'};
/* ---- yazı: başlık ve rakamlar Yeseva One, küçük yazılar Alegreya Sans ---- */
const yaziTipi=(b,w=800)=>w>=800&&b>=22?`400 ${b}px "BG Baslik","BG Metin",serif`:`${w>=800?800:w>=700?700:500} ${b*1.08}px "BG Metin",sans-serif`;
const yaziOrta=(b,w=800)=>w>=800&&b>=22?b*.35:b*.348; // büyük harf yüksekliğinin yarısı
const Y=(s,x,y,b,c,al='center',w=800)=>{g.font=yaziTipi(b,w);g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y+yaziOrta(b,w))};
const sigdir=(s,x,y,b,gen,c,al='center',w=800)=>{g.font=yaziTipi(b,w);const m=g.measureText(s).width;if(m>gen){const k=gen/m;g.font=g.font.replace(/([\d.]+)px/,(_,v)=>v*k+'px')}g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y+yaziOrta(b,w)*(m>gen?gen/m:1))};
function sar(s,b,gen,w=600){g.font=yaziTipi(b,w);const o=[];let l='';for(const k of s.split(' ')){if(l&&g.measureText(l+' '+k).width>gen){o.push(l);l=k}else l=l?l+' '+k:k}o.push(l);return o}
/* ---- şekiller ---- */
const P2=s=>new Path2D(s);
const R=(x,y,w,h,r,c)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}};
const E=(x,y,a,b,c,q=0)=>{g.beginPath();g.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),q,0,T);if(c){g.fillStyle=c;g.fill()}};
const elips=(x,y,a,b,q=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,q,0,T);return p};
const kutu=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
// köşeleri içe oyuk levha: oyunun tabela ve kart biçimi
const levhaYol=(x,y,w,h,r)=>P2(`M${x+r},${y}H${x+w-r}A${r},${r} 0 0 0 ${x+w},${y+r}V${y+h-r}A${r},${r} 0 0 0 ${x+w-r},${y+h}H${x+r}A${r},${r} 0 0 0 ${x},${y+h-r}V${y+r}A${r},${r} 0 0 0 ${x+r},${y}Z`);
const dikey=(y0,y1,...r)=>{const q=g.createLinearGradient(0,y0,0,y1);r.forEach((c,i)=>q.addColorStop(i/(r.length-1),c));return q};
const yatay=(x0,x1,...r)=>{const q=g.createLinearGradient(x0,0,x1,0);r.forEach((c,i)=>q.addColorStop(i/(r.length-1),c));return q};
const capraz=(x0,y0,x1,y1,...r)=>{const q=g.createLinearGradient(x0,y0,x1,y1);r.forEach((c,i)=>q.addColorStop(i/(r.length-1),c));return q};
const pirincD=(y0,y1)=>dikey(y0,y1,'#fbe6a8','#e6b754','#b47c2c','#e3b352','#94611f');
const pirincY=(x0,x1)=>yatay(x0,x1,'#a06b25','#f4d182','#c8913a','#f8dd97','#96631f');
const isikHale=(x,y,r,c='255,214,130',a=.55)=>{const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.45,`rgba(${c},${a*.32})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
/* ---- ışık ve gölge ---- */
const golgeAyar=(dx,dy,b,c)=>{const m=g.getTransform();g.shadowColor=c;g.shadowOffsetX=m.a*dx+m.c*dy;g.shadowOffsetY=m.b*dx+m.d*dy;g.shadowBlur=b*Math.hypot(m.a,m.b)};
/* Yumuşak gölgeler tarayıcının gölgesiyle değil, üst üste saydam çizgilerle yapılır: her telefonda aynı görünür ve hızlıdır. */
// yolun içine kenardan düşen yumuşak ışık ya da gölge. (dx,dy) hangi kenardan geldiğini, b yumuşaklığını verir
function icGolge(p,dx,dy,b,c){
 const n=b<4?3:6,q=new Path2D();q.rect(-3000,-3000,6000,6000);q.addPath(p);g.save();g.clip(p);g.translate(dx,dy);const A=g.globalAlpha;g.fillStyle=g.strokeStyle=c;g.lineJoin='round';
 g.globalAlpha=A*.5;g.fill(q,'evenodd');g.globalAlpha=A*.72/n;for(let i=1;i<=n;i++){g.lineWidth=1.5*b*(i-.3)/n;g.stroke(p)}g.restore()}
// yolun altına düşen gölge
function dusGolge(p,dx=2,dy=5,b=9,c='rgba(20,8,2,.42)'){const n=b<5?3:6;g.save();g.translate(dx,dy);g.fillStyle=g.strokeStyle=c;g.lineJoin='round';g.save();g.globalAlpha*=.6;g.fill(p);g.restore();g.globalAlpha*=1/n;for(let i=1;i<=n;i++){g.lineWidth=1.5*b*i/n;g.stroke(p)}g.restore()}
const koyu=c=>typeof c==='string'&&c[0]==='#'&&c.length===7?mix(c,'#1c0d06',.6):'#33200f';
const kontur=(p,w=1.6,c=INK)=>{g.strokeStyle=c;g.lineJoin=g.lineCap='round';g.lineWidth=w/olc;g.stroke(p)};
/* renk ya da geçiş + yumuşak hacim + ince kenar. o: d hacim kalınlığı, a gölge, i ışık, g:0 düz, c:0 kenarsız, w kenar, r kenar rengi, s altına gölge */
function boya(p,c,o={}){
 if(o.s)dusGolge(p,...(o.s===true?[]:o.s));
 g.fillStyle=c;g.fill(p);
 if(o.g!==0&&g!==g0){const d=o.d||6;icGolge(p,-d*.6,-d*.7,d*1.9,`rgba(24,8,2,${(o.a??.42)*.9})`);icGolge(p,d*.24,d*.3,d*.42,`rgba(255,246,220,${(o.i??.42)*.72})`)}
 if(o.c!==0)kontur(p,o.w||1.5,o.r||koyu(c))}
const cizgi=(d,w=1.7,c=INK)=>{g.strokeStyle=c;g.lineCap=g.lineJoin='round';g.lineWidth=w/olc;g.stroke(typeof d==='string'?P2(d):d)};
const yerGolge=(x,y,a,b,al=.34)=>{g.save();g.translate(x,y);g.scale(1,b/a);const q=g.createRadialGradient(0,0,a*.2,0,0,a);q.addColorStop(0,`rgba(12,5,2,${al})`);q.addColorStop(.6,`rgba(12,5,2,${al*.55})`);q.addColorStop(1,'rgba(12,5,2,0)');g.fillStyle=q;g.fillRect(-a,-a,2*a,2*a);g.restore()};
/* ---- hazır resim: ağır çizimler bir kez çizilir. f yerel çizer, kutu [sol,üst,en,boy] ---- */
let HAZIR=new Map();
function hazir(ad,x,y,[l,t,w,h],f,o=1){
 const q=S*dpr*Math.min(2.4,Math.max(1,o)),k=ad+(o>1?'@'+Math.round(o*4):'');let c=HAZIR.get(k);
 if(!c){c=document.createElement('canvas');c.width=Math.ceil(w*q);c.height=Math.ceil(h*q);const e=g,oo=olc;g=c.getContext('2d');g.scale(q,q);g.translate(-l,-t);olc=1;f();g=e;olc=oo;if(HAZIR.size>260)HAZIR.clear();HAZIR.set(k,c)}
 g.drawImage(c,x+l*o,y+t*o,w*o,h*o);
}
/* ---- yüzeyler ---- */
// ceviz: yolun içine damarlı, cilalı ahşap. yon 0 yatay, 1 dikey
function ahsap(p,x,y,w,h,o={}){
 const c=o.c||RK.ceviz,c2=o.c2||RK.ceviz2,ck=o.ck||RK.cevizK;if(o.s)dusGolge(p,...(o.s===true?[]:o.s));
 g.save();g.clip(p);g.fillStyle=o.yon?yatay(x,x+w,c,c2,c,mix(c,ck,.35)):dikey(y,y+h,c2,c,mix(c,ck,.3));g.fillRect(x,y,w,h);
 const u=o.yon?h:w,v=o.yon?w:h,n=Math.max(4,v/2.6|0);
 for(let i=0;i<n;i++){const q=v*(i+sr())/n,a=sr()*4,f=.004+sr()*.006;g.beginPath();for(let s=-10;s<=u+10;s+=14){const k=q+Math.sin(s*f+a)*3+Math.sin(s*f*3.1+a*2)*1.1;o.yon?g[s<0?'moveTo':'lineTo'](x+k,y+s):g[s<0?'moveTo':'lineTo'](x+s,y+k)}g.strokeStyle=sr()<.72?sf(ck,.10+sr()*.24):`rgba(255,214,160,${.05+sr()*.1})`;g.lineWidth=.5+sr()*1.5;g.stroke()}
 g.restore();const d=o.d||5;icGolge(p,-d*.5,-d*.6,d*1.6,'rgba(16,5,0,.5)');icGolge(p,d*.25,d*.35,d*.5,'rgba(255,226,180,.36)');if(o.k!==0)kontur(p,1.4,ck)}
// mermer
function mermer(p,x,y,w,h,o={}){
 g.save();g.clip(p);g.fillStyle=dikey(y,y+h,'#fdf9f0','#efe7d8','#d9cdb8');g.fillRect(x,y,w,h);
 for(let i=0;i<w/38;i++){let X=x+sr()*w,Y0=y-4;g.beginPath();g.moveTo(X,Y0);while(Y0<y+h+6){X+=(sr()-.3)*22;Y0+=3+sr()*8;g.lineTo(X,Y0)}g.strokeStyle=`rgba(120,100,84,${.07+sr()*.2})`;g.lineWidth=.6+sr()*1.8;g.stroke()}
 g.restore();icGolge(p,-1,-3,5,'rgba(60,40,20,.4)');icGolge(p,0,1.6,1.4,'rgba(255,255,255,.9)');if(o.k!==0)kontur(p,1.2,'#7d6a56')}
// kadife: yumuşak ışık düşen tüylü kumaş
function kadife(p,x,y,w,h,c=RK.gece,o={}){
 g.save();g.clip(p);g.fillStyle=c;g.fillRect(x,y,w,h);g.save();g.translate(x+w*(o.x??.42),y+h*(o.y??.36));g.scale(1,h/w);const q=g.createRadialGradient(0,0,2,0,0,w*.72);q.addColorStop(0,sf(mix(c,'#ffffff',.3),.75));q.addColorStop(.5,sf(mix(c,'#ffffff',.12),.35));q.addColorStop(1,sf(mix(c,'#000000',.6),.55));g.fillStyle=q;g.fillRect(-w,-w*2,2*w,w*4);g.restore();
 g.fillStyle=tuy();g.globalAlpha=.55;g.fillRect(x,y,w,h);g.restore();
 icGolge(p,-3,-4,10,'rgba(0,0,0,.55)');icGolge(p,3,5,9,'rgba(0,0,0,.5)')}
// ince tüy dokusu, bir kez üretilir
let TUY=null;function tuy(){
 if(!TUY){const N=160;TUY=document.createElement('canvas');TUY.width=TUY.height=N;const q=TUY.getContext('2d'),im=q.createImageData(N,N);let s=11;const u=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<N*N;i++){const v=u();im.data.set(v<.5?[0,0,0,(.5-v)*70]:[255,255,255,(v-.5)*46],i*4)}q.putImageData(im,0,0)}
 const p=g.createPattern(TUY,'repeat');p.setTransform(new DOMMatrix().scale(.5));return p}
// pirinç çubuk, köşebent, perçin
const pirincCubuk=(x,y,w,h,r=2)=>{const p=kutu(x,y,w,h,r);g.fillStyle=w>h?pirincD(y,y+h):pirincY(x,x+w);g.fill(p);kontur(p,1,'#5e3a10')};
const percin=(x,y,r=3)=>{const q=g.createRadialGradient(x-r*.4,y-r*.4,.2,x,y,r);q.addColorStop(0,'#fff6d0');q.addColorStop(.45,'#dba645');q.addColorStop(1,'#7d4e16');E(x,y,r,r,q);kontur(elips(x,y,r,r),.8,'#5e3a10')};
// sedef kakma şerit: ceviz üstünde baklava ve yıldızlar
function sedefSerit(x,y,w,h,yon=0){
 g.save();g.translate(x,y);if(yon){g.translate(w,0);g.rotate(Math.PI/2);[w,h]=[h,w]}g.beginPath();g.rect(0,0,w,h);g.clip();g.fillStyle='#24120a';g.fillRect(0,0,w,h);
 const n=Math.max(1,Math.round(w/(h*1.5))),a=w/n;const inci=i=>['#fdf6ec','#e3eee9','#f6e4e4','#e9e6f4','#f7f1d6'][i%5];
 for(let i=0;i<n;i++){const X=a*(i+.5),r=h*.42;g.fillStyle=inci(i*3+(yon?1:0));g.beginPath();for(let j=0;j<16;j++){const q=T*j/16+T/32,k=j%2?r*.56:r;g[j?'lineTo':'moveTo'](X+Math.cos(q)*k,h/2+Math.sin(q)*k)}g.fill();E(X,h/2,r*.26,r*.26,'#8a4a20');
  g.fillStyle=inci(i*2+2);for(const s of[-1,1]){g.beginPath();g.moveTo(X+a/2,h/2+s*h*.06);g.lineTo(X+a/2+h*.17,h/2+s*h*.26);g.lineTo(X+a/2,h/2+s*h*.45);g.lineTo(X+a/2-h*.17,h/2+s*h*.26);g.fill()}}
 g.strokeStyle='#e8d9ae';g.lineWidth=.9;g.strokeRect(.5,.5,w-1,h-1);g.restore()}
/* ---- kart ---- */
function kagit(x,y,w,h,r,c=RK.fildis){const p=kutu(x,y,w,h,r);if(g===g0){R(x+1,y+4,w,h,r,'rgba(18,8,2,.28)');g.fillStyle=c;g.fill(p)}else{dusGolge(p,1,4,7);g.fillStyle=c;g.fill(p)}kontur(p,1.5,'#9a6c2c')}
// büyük kart: içe oyuk köşeli, çift yaldız çizgili
function kart(x,y,w,h,r=18){hazir(`kart${w|0}_${h|0}_${r}`,x,y,[-14,-10,w+28,h+34],()=>{const p=levhaYol(0,0,w,h,r);dusGolge(p,0,8,16,'rgba(10,4,0,.6)');g.fillStyle=dikey(0,h,'#fffaf0','#f8eed8','#f1e3c4');g.fill(p);g.save();g.clip(p);g.fillStyle=tuy();g.globalAlpha=.4;g.fillRect(0,0,w,h);g.restore();icGolge(p,0,0,22,'rgba(170,110,40,.38)');kontur(p,2.4,'#8a5a1c');kontur(levhaYol(9,9,w-18,h-18,r),1.6,'#cf9a3c');kontur(levhaYol(13.5,13.5,w-27,h-27,r),.7,'#cf9a3c');
 if(h>200)for(const[a,b]of[[0,0],[w,0],[0,h],[w,h]]){const sx=a?-1:1,sy=b?-1:1;g.save();g.translate(a+sx*(r+9),b+sy*(r+9));g.scale(sx,sy);rumi(0,0,.8,'#cf9a3c');g.restore()}})}
// köşe süsü: kıvrık dal ve lale
function rumi(x,y,o,c){g.save();g.translate(x,y);g.scale(o,o);g.strokeStyle=c;g.fillStyle=c;g.lineWidth=1.5;g.lineCap='round';g.stroke(P2('M2,2C14,2 22,4 30,0M2,2C2,14 4,22 0,30M4,4C12,12 12,18 20,17C24,16 23,10 19,11M4,4C12,12 18,12 17,20C16,24 10,23 11,19'));g.fill(P2('M30,0C34,-3 38,-2 42,2C37,3 34,4 30,0ZM0,30C-3,34 -2,38 2,42C3,37 4,34 0,30Z'));E(5,5,2.4,2.4,c);g.restore()}
/* Kapalıçarşı feneri: renkli cam mozaik küre */
function fener(x,y,o,c=['#c4452f','#e5b355','#2b56a0','#3a9aa3'],ip=60){g.save();g.translate(x,y);g.scale(o,o);const e=olc;olc=o;cizgi(`M0,${-ip}L0,-30`,1.6,'#4a2f14');
 g.fillStyle=pirincD(-32,-18);g.fill(P2('M-4,-32L4,-32L11,-19L-11,-19Z'));kontur(P2('M-4,-32L4,-32L11,-19L-11,-19Z'),1,'#5e3a10');
 const p=elips(0,2,24,23),q=g.createRadialGradient(-4,2,2,0,2,25);q.addColorStop(0,'#fff6cf');q.addColorStop(.5,'#ffd98a');q.addColorStop(1,'#c9782c');g.fillStyle=q;g.fill(p);g.save();g.clip(p);
 for(let r=-2;r<=2;r++)for(let i=-3;i<=3;i++){const X=Math.sin(i*.42+(r&1)*.21)*24*Math.cos(r*.46),Y0=2+Math.sin(r*.46)*24;g.globalAlpha=.86;g.fillStyle=c[(i+r*2+20)%c.length];g.beginPath();const a=4.6*Math.max(.35,Math.cos(i*.42)),b=5;g.moveTo(X,Y0-b);g.lineTo(X+a,Y0);g.lineTo(X,Y0+b);g.lineTo(X-a,Y0);g.fill();g.globalAlpha=1;E(X,Y0,1.3,1.5,'#fff3c4')}
 g.restore();icGolge(p,-3,-4,7,'rgba(60,20,0,.5)');isikHale(-3,0,17,'255,246,205',.6);kontur(p,1.4,'#6b4016');
 g.fillStyle=pirincD(24,32);g.fill(P2('M-9,23L9,23L4,31L-4,31Z'));cizgi('M0,31l0,11',2,RK.pirinc);percin(0,43,2.6);g.restore();olc=e}
