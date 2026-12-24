/* ============ DÜKKÂN ============ Kapalıçarşı'daki atölye: bir kez çizilen arka planlar */
function kat(ad,f){const c=document.createElement('canvas');c.width=Math.ceil((W+2*ex)*S*dpr);c.height=Math.ceil((H+2*ey)*S*dpr);const o=g;g=c.getContext('2d');g.scale(S*dpr,S*dpr);g.translate(ex,ey);sd=7;olc=1;f();g=o;bg[ad]=c}
const ser=(ad,f)=>{if(!bg[ad])kat(ad,f);g.drawImage(bg[ad],-ex,-ey,W+2*ex,H+2*ey)};
/* ---- çini: laleli, rumili kare karo ---- */
let CINI=null;
function cini(){
 if(!CINI){const N=52,q=3;CINI=document.createElement('canvas');CINI.width=CINI.height=N*q;const e=g;g=CINI.getContext('2d');g.scale(q,q);
  g.fillStyle='#f3efe2';g.fillRect(0,0,N,N);g.save();g.translate(N/2,N/2);
  for(let i=0;i<4;i++){g.save();g.rotate(Math.PI/2*i);
   g.strokeStyle='#2b56a0';g.lineWidth=1.5;g.stroke(P2('M0,6C8,10 16,6 26,0M6,8C8,16 14,18 18,14'));
   g.fillStyle='#2b56a0';g.fill(P2('M26,0C18,-6 10,-7 5,-2C12,-1 18,3 26,0Z'));g.fillStyle='#3a9aa3';g.fill(P2('M18,14C15,8 9,9 7,14C11,12 14,17 18,14Z'));
   g.save();g.translate(19,19);g.rotate(-Math.PI/4);g.fillStyle='#b8322c';g.fill(P2('M0,9C-7,6 -6,-2 -5,-8L-2,-3L0,-9L2,-3L5,-8C6,-2 7,6 0,9Z'));g.restore();g.restore()}
  for(let i=0;i<8;i++){g.save();g.rotate(T*i/8);g.fillStyle=i%2?'#3a9aa3':'#2b56a0';g.beginPath();g.ellipse(6,0,4,2,0,0,T);g.fill();g.restore()}E(0,0,2.8,2.8,'#b8322c');g.restore();
  g.strokeStyle='rgba(120,100,80,.55)';g.lineWidth=1;g.strokeRect(0,0,N,N);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.8;g.strokeRect(1.2,1.2,N-2.4,N-2.4);g=e}
 const p=g.createPattern(CINI,'repeat');p.setTransform(new DOMMatrix().scale(1/3));return p}
/* ---- çarşının içi: iç içe kalem işi tonozlar, iki yanda ışıklı dükkânlar ---- */
function carsi(x,y,w,h,o={}){
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 const cx=x+w*(o.cx??.5),vy=y+h*(o.vy??.66),aw=o.aw??w*.60,sp=h*.10,ar=o.ar??h*.70,fl=h*.52,K=[.10,.155,.235,.35,.52,.77,1.12,1.6];
 const n=(q,k)=>[cx-Math.cos(q)*aw*k,vy-sp*k-Math.sin(q)*ar*k],PI=Math.PI;
 // uçtaki aydınlık kapı
 g.fillStyle='#fff6da';g.fillRect(x,y,w,h);
 for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1],uz=cl(1-(a-.1)/.75),sis=c=>mix(c,'#fff0c4',uz*.62);
  const yol=(k0,k1,q0=0,q1=PI)=>{g.beginPath();for(let s=0;s<=30;s++){const p=n(lerp(q0,q1,s/30),k1);g[s?'lineTo':'moveTo'](...p)}for(let s=30;s>=0;s--)g.lineTo(...n(lerp(q0,q1,s/30),k0));g.closePath()};
  // tonoz sıvası
  yol(a,b);const gr=g.createLinearGradient(cx-aw*b,0,cx+aw*b,0);gr.addColorStop(0,sis('#c98f38'));gr.addColorStop(.5,sis('#f3cf7c'));gr.addColorStop(1,sis('#bf8330'));g.fillStyle=gr;g.fill();
  // yandan yana ince bordürler
  for(const[q0,q1,c]of[[.10,.16,'#8f2a2a'],[.175,.19,'#2b56a0'],[PI-.16,PI-.10,'#8f2a2a'],[PI-.19,PI-.175,'#2b56a0']]){yol(a,b,q0,q1);g.fillStyle=sis(c);g.fill()}
  // kalem işi göbekler
  const km=Math.sqrt(a*b)*1.0,dk=(b-a)/km*.36;
  if(a>.14)for(let j=1;j<=7;j++){const q=PI*j/8,bu=j%2===0||j===4,gul=(r,yp,c,d=0)=>{g.beginPath();for(let s=0;s<=48;s++){const t=T*s/48,z=r*(1+d*Math.cos(t*yp)),p=n(q+Math.cos(t)*z*.115,km*(1+Math.sin(t)*z*dk));g[s?'lineTo':'moveTo'](...p)}g.closePath();g.fillStyle=c;g.fill()};
   if(bu){gul(1.12,8,sis('#7c2a22'),.14);gul(.92,8,sis('#f6e3b4'),.12);gul(.74,8,sis('#2b56a0'),.2);gul(.38,6,sis('#c4452f'),.22);gul(.13,1,sis('#f7e2a0'))}
   else{gul(.62,4,sis('#3f7f6f'),.34);gul(.32,4,sis('#f6e3b4'),.3);gul(.15,1,sis('#b8322c'))}}
  // yan duvarlar ve dükkânlar
  for(const s of[-1,1]){const X=k=>cx+s*aw*k,U=(k,t)=>[X(k),lerp(vy-sp*k,vy+fl*k,t)],dort=(k0,k1,t0,t1,c)=>{g.beginPath();g.moveTo(...U(k0,t0));g.lineTo(...U(k1,t0));g.lineTo(...U(k1,t1));g.lineTo(...U(k0,t1));g.closePath();g.fillStyle=c;g.fill()};
   dort(a,b,0,1,sis(s<0?'#a8713a':'#9c6632'));const a1=lerp(a,b,.12),b1=lerp(a,b,.86);
   const tab=[['#0f4a40','#8f1f35','#1b2e58'],['#7a1f33','#14503f','#5a3416']][s<0?0:1][i%3];
   dort(a1,b1,.02,.2,sis(tab));dort(a1,b1,.20,.225,sis('#e5b355'));dort(a1,b1,.24,.80,sis('#fbdc93'));dort(a1,b1,.24,.33,sis('#fff3cf'));
   // vitrindeki sıra sıra altın, bakır, kumaş
   if(a>.15)for(let r=0;r<4;r++)for(let c=0;c<7;c++){const kk=lerp(a1,b1,(c+.5)/7),[px,py]=U(kk,.36+r*.115),z=kk*(i%2?4.6:5.2);if(i%2){g.strokeStyle=sis('#b8741a');g.lineWidth=z*.42;g.beginPath();g.ellipse(px,py,z*.55,z*.95,0,0,T);g.stroke()}else{g.fillStyle=sis(['#b8322c','#2b56a0','#d08a2a','#3a7f6f'][(c+r*3)%4]);g.fillRect(px-z*.55,py-z*1.4,z*1.1,z*2.6)}}
   dort(a1,b1,.80,1,sis('#6b4024'));dort(a1,b1,.80,.82,sis('#d8a340'))}
  // zemin
  g.beginPath();g.moveTo(cx-aw*a,vy+fl*a);g.lineTo(cx-aw*b,vy+fl*b);g.lineTo(cx+aw*b,vy+fl*b);g.lineTo(cx+aw*a,vy+fl*a);g.closePath();g.fillStyle=sis(i%2?'#cdb48d':'#bda27a');g.fill();
  // kemer: taş sırası
  const kb=b*.945;for(let j=0;j<22;j++){yol(kb,b,PI*j/22,PI*(j+1)/22);g.fillStyle=sis(j%2?'#f3e2b8':'#a8392f');g.fill()}
  yol(kb*.985,kb);g.fillStyle=sis('#1f3f7a');g.fill();
  for(const s of[-1,1]){const X0=cx+s*aw*kb,X1=cx+s*aw*b;g.fillStyle=sis('#e9d3a4');g.fillRect(Math.min(X0,X1),vy-sp*b,Math.abs(X1-X0),(sp+fl)*b);g.fillStyle=sis('#b58a4a');g.fillRect(Math.min(X0,X1),vy-sp*b-3*b,Math.abs(X1-X0),8*b)}
 }
 isikHale(cx,vy+fl*.05,h*.62,'255,246,214',.85);
 // zeminde ışık yolu
 {const q=g.createLinearGradient(0,vy,0,y+h);q.addColorStop(0,'rgba(255,240,200,.7)');q.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=q;g.beginPath();g.moveTo(cx-aw*.05,vy);g.lineTo(cx+aw*.05,vy);g.lineTo(cx+aw*.42,y+h);g.lineTo(cx-aw*.42,y+h);g.fill()}
 // sıra sıra fenerler
 for(const[k,s]of o.fener||[[.2,0],[.31,0],[.62,-.55],[.62,.55],[.95,-.62],[.95,.62]]){const X=cx+s*aw*k,Y0=vy-sp*k-ar*k*(s?.42:.60);isikHale(X,Y0,70*k+16,'255,214,120',.55);fener(X,Y0,Math.max(.2,k*.86),undefined,s?70:46)}
 g.fillStyle=dikey(y,y+h,'rgba(52,22,6,.46)','rgba(52,22,6,.16)','rgba(52,22,6,.34)');g.fillRect(x,y,w,h);icGolge(kutu(x,y,w,h,0),0,6,30,'rgba(40,14,0,.7)');g.restore();
}
/* ---- oyun ekranının arkası ---- */
const KAPI={x:278,w:584};
const levhaBoy=()=>Math.round((TZ-104)*.76);
function arkaOyun(){
 // çini duvar
 g.fillStyle=cini();g.fillRect(-ex,-ey,W+2*ex,TZ+ey);g.fillStyle=dikey(60,TZ,'rgba(20,12,8,.55)','rgba(20,12,8,.12)','rgba(20,12,8,.45)');g.fillRect(-ex,-ey,W+2*ex,TZ+ey);
 // çarşıya açılan kemerli kapı
 const{x,w}=KAPI;carsi(x,72,w,TZ-68);
 for(const s of[0,1]){const X=s?x+w-4:x-22,p=kutu(X,70,26,TZ-60,0);ahsap(p,X,70,26,TZ-60,{yon:1,s:[s?-3:3,2,9]});sedefSerit(X+7,112,12,TZ-150,1);pirincCubuk(X-3,72,32,7,2);pirincCubuk(X-2,98,30,5,2);pirincCubuk(X-2,TZ-30,30,5,2)}
 // kapının üstünde kemer köşelikleri
 {const p=P2(`M${x+4},74H${x+w-4}V150C${x+w-20},104 ${x+w-70},88 ${x+w*.5+150},86Q${x+w*.5+60},85 ${x+w*.5},98Q${x+w*.5-60},85 ${x+w*.5-150},86C${x+70},88 ${x+20},104 ${x+4},150Z`);ahsap(p,x,70,w,90,{s:[0,5,9]});g.save();g.clip(p);for(const s of[-1,1]){g.save();g.translate(x+w/2+s*w/2,78);g.scale(-s,1);rumi(10,4,1.05,'#d8a340');g.restore()}g.restore();kontur(P2(`M${x+4},150C${x+20},104 ${x+70},88 ${x+w*.5-150},86Q${x+w*.5-60},85 ${x+w*.5},98Q${x+w*.5+60},85 ${x+w*.5+150},86C${x+w-70},88 ${x+w-20},104 ${x+w-4},150`),2.2,'#d8a340')}
 // kur tabelası
 const L=levhaBoy();cizgi('M62,74L62,96M206,74L206,96',2.4,'#8a591b');{const p=kutu(16,92,236,L,9);dusGolge(p,2,6,10);g.fillStyle=pirincD(92,92+L);g.fill(p);kontur(p,1.2,'#5e3a10');const q=kutu(22,98,224,L-12,5);g.fillStyle=dikey(98,86+L,'#16120f','#0b0908');g.fill(q);icGolge(q,2,3,6,'rgba(0,0,0,.9)');g.save();g.clip(q);g.globalAlpha=.07;g.fillStyle='#fff';g.fill(P2(`M22,98H150L70,${92+L}H22Z`));g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.035)';g.lineWidth=1;for(let i=0;i<60;i++)g.strokeRect(22+i*4,98,0,L);g.restore();for(const[a,b]of[[27,103],[241,103],[27,81+L],[241,81+L]])percin(a,b,2)}
 // altında ustanın takım rafı
 takimRafi(16,98+L,236,TZ-L-112);
 vitrinCiz();
}
/* Usta takımları: çekiç, pense, eğe, yüzük ölçüsü, cımbız */
function takimRafi(x,y,w,h){
 const p=kutu(x,y,w,h,4);ahsap(p,x,y,w,h,{s:[2,4,7],c:'#5a3420',c2:'#74482a'});pirincCubuk(x+5,y+6,w-10,4,2);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const k=h/52;
 const as=(X,f)=>{g.save();g.translate(x+X,y+8);g.scale(k,k);dusGolge(P2('M-2,0h4v30h-4Z'),3,3,4,'rgba(0,0,0,.35)');f();g.restore()};
 as(24,()=>{boya(kutu(-2.6,2,5.2,38,2),'#c08a4c',{d:3});boya(P2('M-13,0L8,0Q14,0 15,5L13,10L-13,10Z'),'#9aa2a8',{d:4})});
 as(58,()=>{for(const s of[-1,1])boya(P2(`M${s*1},12C${s*10},16 ${s*11},30 ${s*8},40L${s*4},40C${s*6},30 ${s*4},20 ${-s*1},16Z`),RK.yakut,{d:3});boya(P2('M-5,-2L0,-4L5,-2L4,14L-4,14Z'),'#aab1b6',{d:3});cizgi('M0,-3L0,12',1,'#4b4f55');percin(0,14,2.4)});
 as(88,()=>{boya(P2('M-2.5,16L2.5,16L1.4,42L-1.4,42Z'),'#8d9298',{d:2});boya(kutu(-4,-1,8,18,3.6),RK.zumrut2,{d:3})});
 as(106,()=>{boya(P2('M-2,16L2,16L.8,42L-.8,42Z'),'#a3a8ad',{d:2});boya(kutu(-3.6,-1,7.2,18,3.4),'#d08a2a',{d:3})});
 as(140,()=>{boya(P2('M-5,0L5,0L10,42L-10,42Z'),'#d9dde0',{d:5});for(let i=1;i<7;i++)cizgi(`M${-4.4-i*.72},${i*6}h${8.8+i*1.44}`,.9,'#7d8388')});
 as(172,()=>{cizgi('M-3,0C-8,16 -4,30 -1,41M3,0C8,16 4,30 1,41',2.6,'#6d737a');cizgi('M-3.4,0C-8.4,16 -4.4,30 -1.4,41',1,'#dfe4e8')});
 as(206,()=>{for(let i=0;i<4;i++){const q=T*i/4+.4;g.lineWidth=3;g.strokeStyle='#8a591b';g.stroke(elips(Math.cos(q)*8,20+Math.sin(q)*9,7.4,7.4));g.lineWidth=1.6;g.strokeStyle='#e9bd5f';g.stroke(elips(Math.cos(q)*8,20+Math.sin(q)*9,7.4,7.4))}});
 g.restore();
}
/* Işıklı vitrin: siyah lake, pirinç çerçeve, gece mavisi kadife */
function vitrinCiz(){
 const V=YR.vitrin,x=V.x-8,y=V.y-10,w=V.w+14,h=V.h+16,d=kutu(x,y,w,h,8);dusGolge(d,2,6,12);g.fillStyle=dikey(y,y+h,'#3a2214','#1d0f07');g.fill(d);icGolge(d,1,2,3,'rgba(255,220,170,.4)');kontur(d,1.4,'#120804');
 sedefSerit(x+12,y+3,w-24,9);pirincCubuk(x+6,y+13,w-12,4,1.5);
 const ic=kutu(V.x+4,V.y+8,V.w-10,V.h-10,4);kadife(ic,V.x+4,V.y+8,V.w-10,V.h-10,RK.gece,{x:.5,y:.1});
 g.save();g.clip(ic);// raf ışıkları
 for(const r of[0,1]){const yy=V.y+10+YR.vh*r;g.fillStyle=dikey(yy,yy+YR.vh*.8,'rgba(255,228,160,.42)','rgba(255,214,130,.10)','rgba(255,214,130,0)');g.fillRect(V.x,yy,V.w,YR.vh*.8);for(let i=0;i<4;i++){const X=V.x+14+88.5*(i+.5);g.fillStyle=(()=>{const q=g.createLinearGradient(0,yy,0,yy+YR.vh*.75);q.addColorStop(0,'rgba(255,240,200,.38)');q.addColorStop(1,'rgba(255,240,200,0)');return q})();g.beginPath();g.moveTo(X-7,yy);g.lineTo(X+7,yy);g.lineTo(X+40,yy+YR.vh*.75);g.lineTo(X-40,yy+YR.vh*.75);g.fill();E(X,yy+2,8,2.6,'#fff8dc')}}
 g.restore();
 for(let i=0;i<8;i++){const[X,Y0]=vitYer(i);yastik(X,Y0+YR.vh*.24)}
 for(const r of[0,1]){const yy=V.y+12+YR.vh*(r+1)-3,p=kutu(V.x+4,yy,V.w-10,7,1);g.fillStyle=dikey(yy,yy+7,'rgba(226,246,240,.95)','rgba(120,176,170,.75)','rgba(40,86,88,.85)');g.fill(p);cizgi(`M${V.x+5},${yy+.8}H${V.x+V.w-7}`,1,'#ffffff')}
 kontur(ic,2,'#d8a340');kontur(ic,.8,'#5e3a10');
 g.save();g.clip(ic);g.globalAlpha=.09;g.fillStyle='#fff';g.fill(P2(`M${V.x+60},${V.y+5}h40l-76,${V.h}h-40Z`));g.fill(P2(`M${V.x+262},${V.y+5}h16l-76,${V.h}h-16Z`));g.restore();
 for(const[a,b]of[[x+7,y+8],[x+w-7,y+8],[x+7,y+h-6],[x+w-7,y+h-6]])percin(a,b,3);
}
const yastik=(x,y)=>{const p=P2(`M${x-37},${y+12}Q${x-41},${y-7} ${x-29},${y-9}Q${x},${y-13} ${x+29},${y-9}Q${x+41},${y-7} ${x+37},${y+12}Q${x},${y+17} ${x-37},${y+12}Z`);dusGolge(p,1,3,6,'rgba(0,0,0,.6)');g.fillStyle=dikey(y-12,y+16,'#e9dcc2','#cdb994','#a8916a');g.fill(p);icGolge(p,-2,-3,5,'rgba(70,40,10,.45)');icGolge(p,1,1.6,1.6,'rgba(255,255,245,.8)');kontur(p,1,'#6b4f2c')};
/* ---- tezgâh: mermer kenar, ceviz çerçeve, yaldız bordürlü zümrüt deri ---- */
function arkaTezgah(){
 const y=TZ+10,h=H+ey-y+4,x0=-ex-6,w=W+2*ex+12;g.fillStyle=dikey(TZ-20,TZ,'rgba(20,8,0,0)','rgba(20,8,0,.4)');g.fillRect(-ex,TZ-26,W+2*ex,18);
 ahsap(kutu(x0,y,w,h,0),x0,y,w,h,{k:0});
 const d=kutu(-ex+8,y+7,W+2*ex-16,h-12-ey,10);g.save();g.clip(d);g.fillStyle=RK.zumrut;g.fillRect(-ex,y,W+2*ex,h);{const q=g.createRadialGradient(630,y+40,30,630,y+80,760);q.addColorStop(0,'rgba(96,190,160,.42)');q.addColorStop(.5,'rgba(40,120,100,.14)');q.addColorStop(1,'rgba(0,18,14,.62)');g.fillStyle=q;g.fillRect(-ex,y,W+2*ex,h)}
 // deri taneleri
 for(let i=0;i<2600;i++){g.fillStyle=sr()<.5?'rgba(0,20,14,.13)':'rgba(190,240,220,.05)';const a=1+sr()*2.6;g.fillRect(-ex+sr()*(W+2*ex),y+sr()*h,a,a*.7)}
 g.restore();icGolge(d,2,4,9,'rgba(0,0,0,.6)');kontur(d,1.6,'#0a241d');
 // yaldız bordür
 const bx=-ex+18,by=y+16,bw=W+2*ex-36,bh=h-30-ey;kontur(kutu(bx,by,bw,bh,5),1.5,'#c79436');kontur(kutu(bx+8,by+8,bw-16,bh-16,4),.8,'#c79436');for(let X=bx+16;X<bx+bw-10;X+=12){E(X,by+4,1.3,1.3,'#c79436');E(X,by+bh-4,1.3,1.3,'#c79436')}
 // mermer kenar ve pirinç şerit
 const m=kutu(x0,TZ-10,w,17,2);dusGolge(m,0,4,8);mermer(m,x0,TZ-10,w,17);pirincCubuk(x0,TZ+7,w,4.5,0);
 tepsiCiz();aletRulo();if(acik('mihenk'))tasAltligi();potaOcak();kaseCiz();
}
/* Sedef kakma çerçeveli kadife tepsi */
function tepsiCiz(){
 const t=YR.tepsi,p=kutu(t.x,t.y,t.w,t.h,12);dusGolge(p,3,8,14,'rgba(0,0,0,.6)');ahsap(p,t.x,t.y,t.w,t.h);
 sedefSerit(t.x+14,t.y+4,t.w-28,11);sedefSerit(t.x+14,t.y+t.h-15,t.w-28,11);sedefSerit(t.x+4,t.y+14,11,t.h-28,1);sedefSerit(t.x+t.w-15,t.y+14,11,t.h-28,1);
 for(const[a,b]of[[9.5,9.5],[t.w-9.5,9.5],[9.5,t.h-9.5],[t.w-9.5,t.h-9.5]])percin(t.x+a,t.y+b,4);
 const q=kutu(t.x+19,t.y+19,t.w-38,t.h-38,7);kadife(q,t.x+19,t.y+19,t.w-38,t.h-38,'#1c3266');kontur(q,2,'#d8a340');kontur(q,.7,'#5e3a10');
}
/* Deri takım rulosu */
function aletRulo(){
 const a0=YR.alet('buyutec'),n=acik('miknatis')?3:2,y0=TZ+20,h=a0.h*n,p=kutu(803,y0,78,h,10);dusGolge(p,3,6,10,'rgba(0,0,0,.5)');g.fillStyle=yatay(803,881,'#8a4a26','#c07c46','#a8622f','#7c4020');g.fill(p);g.save();g.clip(p);g.fillStyle=tuy();g.globalAlpha=.8;g.fillRect(803,y0,78,h);g.restore();icGolge(p,-2,-3,6,'rgba(40,14,0,.5)');icGolge(p,1.4,1.8,2,'rgba(255,224,180,.6)');kontur(p,1.2,'#3d1b08');
 g.save();g.setLineDash([5,3.6]);kontur(kutu(808.5,y0+5.5,67,h-11,7),1.3,'#f0d3a0');for(let i=1;i<n;i++)cizgi(`M809,${y0+a0.h*i}h66`,1.3,'#f0d3a0');g.restore();
}
/* ---- mihenk taşı: üstte üç örnek, altta deneme yeri ---- */
function tasAltligi(){
 const q=YR.tas,k=kutu(q.x-7,q.y-7,q.w+14,q.h+14,7);dusGolge(k,3,7,11,'rgba(0,0,0,.55)');ahsap(k,q.x-7,q.y-7,q.w+14,q.h+14,{c:'#7a4a28',c2:'#9a6438'});
 for(const[a,b]of[[-7,-7],[q.w-7,-7],[-7,q.h-7],[q.w-7,q.h-7]]){pirincCubuk(q.x+a,q.y+b,14,14,2);percin(q.x+a+7,q.y+b+7,1.8)}
 const p=kutu(q.x+4,q.y+4,q.w-8,q.h-8,5);g.fillStyle=capraz(q.x,q.y,q.x+q.w,q.y+q.h,'#3b3d42','#1c1d21','#2c2e33');g.fill(p);g.save();g.clip(p);for(let i=0;i<520;i++){g.fillStyle=sr()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.2)';g.fillRect(q.x+sr()*q.w,q.y+sr()*q.h,1+sr()*3,1)}g.restore();icGolge(p,-2,-3,6,'rgba(0,0,0,.7)');icGolge(p,1.4,1.8,2,'rgba(255,255,255,.34)');kontur(p,1.2,'#0a0a0c');
 [14,18,22].forEach((a,i)=>{const x=q.x+q.w*(.21+i*.29);Y(a+'',x,q.y+22,18,'#f0dcae');cizikIz(x,q.y+35,24,q.h*.26,a,1,i)});
 cizgi(`M${q.x+14},${q.y+q.h*.52}H${q.x+q.w-14}`,1.2,'#b98a3a');
}
/* Taştaki altın izi. asit 0: ham iz, 1: asitten sonra. Ayar düştükçe iz solar, kaplama yeşil köpürüp silinir. */
function cizikIz(x,y,w,h,tip,asit,toh=0){
 let s=toh*91+13;const z=()=>(s=(s*16807)%2147483647)/2147483647,c={14:'#b08a5c',18:'#e0a940',22:'#ffc62e',sahte:'#7d9a6a'}[tip],ham='#f3bd4a',r=mix(ham,c,asit),kal={14:.42,18:.72,22:1,sahte:.12}[tip],k=lerp(1,kal,asit);
 g.save();g.lineCap='round';const n=Math.round(w*1.7);for(let i=0;i<n;i++){const X=x-w/2+w*i/n+z()*2,a=y+z()*h*.14,b=y+h*(.86+z()*.14),v=z();if(v>k+.05)continue;g.globalAlpha=(.5+z()*.5)*lerp(1,.55+.45*kal,asit);g.strokeStyle=z()<.28?mix(r,'#fff6d4',.55*k):z()<.3?mix(r,'#7a4408',.4):r;g.lineWidth=.8+z()*1.2;g.beginPath();g.moveTo(X,a);let yy=a;while(yy<b){const l=3+z()*9;yy+=l;z()<.9*k+.08?g.lineTo(X+z()-.5,Math.min(b,yy)):g.moveTo(X,Math.min(b,yy))}g.stroke()}g.restore();
}
/* ---- ateş tuğlası, pota yatağı ve şaloma ---- */
function potaOcak(){
 const{x,y}=YR.pota;yerGolge(x+6,y+60,96,20,.6);
 // tuğla
 const p=P2(`M${x-66},${y+8}L${x-52},${y-8}L${x+58},${y-8}L${x+68},${y+8}L${x+68},${y+60}Q${x+68},${y+64} ${x+64},${y+64}L${x-62},${y+64}Q${x-66},${y+64} ${x-66},${y+60}Z`);dusGolge(p,3,5,9);g.fillStyle=dikey(y-8,y+64,'#f0dcc0','#d9b48c','#b9875c');g.fill(p);
 g.save();g.clip(p);g.fillStyle='rgba(255,244,222,.55)';g.fill(P2(`M${x-66},${y+8}L${x-52},${y-8}L${x+58},${y-8}L${x+68},${y+8}Z`));for(let i=0;i<150;i++){E(x-66+sr()*134,y-8+sr()*72,.7+sr()*1.5,.6+sr(),sr()<.6?'rgba(110,60,30,.35)':'rgba(255,250,235,.5)')}const q=g.createRadialGradient(x,y-2,4,x,y,54);q.addColorStop(0,'rgba(40,14,4,.75)');q.addColorStop(1,'rgba(60,24,8,0)');g.fillStyle=q;g.fillRect(x-70,y-10,140,60);g.restore();cizgi(`M${x-66},${y+8}H${x+68}`,1,'#8f6238');icGolge(p,-2,-4,7,'rgba(70,26,6,.5)');kontur(p,1.3,'#5a3216');
 const l=kutu(x-31,y+36,62,20,3);g.fillStyle=pirincD(y+36,y+56);g.fill(l);kontur(l,1,'#5e3a10');Y('Pota',x,y+46.5,15,'#4a2608');
}
/* Dövme bakır kâse */
function kaseCiz(){const{x,y}=YR.kase;yerGolge(x+6,y+56,92,20,.6);const p=P2(`M${x-80},${y-16}C${x-80},${y+34} ${x-44},${y+58} ${x-26},${y+60}L${x+26},${y+60}C${x+44},${y+58} ${x+80},${y+34} ${x+80},${y-16}Z`);
 g.fillStyle=yatay(x-80,x+80,'#6d2f14','#c86f3c','#f3b080','#c06432','#8a3f1c','#5a240e');g.fill(p);g.save();g.clip(p);
 for(let r=0;r<6;r++)for(let i=-9;i<10;i++){const X=x+Math.sin((i+(r&1)*.5)*.19)*82,Y0=y-6+r*12,a=5.6*Math.max(.3,Math.cos(i*.19));const q=g.createRadialGradient(X-a*.3,Y0-2,.3,X,Y0,6);q.addColorStop(0,'rgba(255,226,190,.42)');q.addColorStop(.6,'rgba(120,50,18,.10)');q.addColorStop(1,'rgba(80,28,8,.26)');E(X,Y0,a,5.6,q)}
 g.restore();icGolge(p,-3,-5,9,'rgba(50,12,0,.55)');kontur(p,1.3,'#431a08');
 E(x,y-16,81,21,'#f0b283');kontur(elips(x,y-16,81,21),1.2,'#431a08');E(x,y-15,75,17.5,dikey(y-32,y+2,'#8d8f92','#d9dcdd'));kontur(elips(x,y-15,75,17.5),1,'#431a08')}
/* Kur tabelasının rakamları: yedi parçalı ışıklı gösterge */
const LED={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg','-':'g',' ':''};
function led(s,x,y,b,c='#ffb52e',al='right',kap=0){ // b: boy. kap: en az hane, boşlar sönük durur
 s=String(s).padStart(kap,' ');const en=b*.56,ar=b*.2,ad=[...s].reduce((t,k)=>t+(k==='.'||k===','?ar*.9:en+ar),-ar),X0=al==='right'?x-ad:al==='center'?x-ad/2:x;
 hazir(`led${s}_${b|0}_${c}`,X0,y-b/2,[-8,-8,ad+16,b+16],()=>{let X=0;const k=b*.115,parca={a:[k,0,en-2*k,0],g:[k,b/2,en-2*k,0],d:[k,b,en-2*k,0],f:[0,k,0,b/2-2*k],b:[en,k,0,b/2-2*k],e:[0,b/2+k,0,b/2-2*k],c:[en,b/2+k,0,b/2-2*k]};
  g.lineCap='butt';for(const h of s){if(h==='.'||h===','){g.save();golgeAyar(0,0,5,c);E(X-ar*.1,b-1,k*.8,k*.8,c);g.restore();X+=ar*.9;continue}
   for(const p in parca){const[a,q,w,z]=parca[p],on=LED[h]?.includes(p),i=b*.022;g.save();g.transform(1,0,-.08,1,b*.05,0);g.beginPath();if(w){g.moveTo(X+a-k*.5+i,q);g.lineTo(X+a+i,q-k*.5);g.lineTo(X+a+w-i,q-k*.5);g.lineTo(X+a+w+k*.5-i,q);g.lineTo(X+a+w-i,q+k*.5);g.lineTo(X+a+i,q+k*.5)}else{g.moveTo(X+a,q-k*.5+i);g.lineTo(X+a+k*.5,q+i);g.lineTo(X+a+k*.5,q+z-i);g.lineTo(X+a,q+z+k*.5-i);g.lineTo(X+a-k*.5,q+z-i);g.lineTo(X+a-k*.5,q+i)}g.closePath();if(on){golgeAyar(0,0,b*.2,c);g.fillStyle=c;g.fill();g.shadowColor='transparent';g.fillStyle='rgba(255,255,230,.35)';g.fill()}else{g.fillStyle='rgba(255,200,140,.055)';g.fill()}g.restore()}X+=en+ar}});
 return ad;
}
