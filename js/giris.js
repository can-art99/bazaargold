/* ============ DOKUNMA, BOYUT VE DÖNGÜ ============ */
// Çentik ya da dinamik ada: iPhone iki yana da aynı payı bildirir, oyun yalnız adanın olduğu yanı boş bırakır.
// Öbür yanda köşe yuvarlaklığına yetecek kadar kalır. Boş yanlara duvar ve tezgâh uzanır.
// Adanın yanını iPhone uygulaması adaYeri ile söyler, tarayıcıda ekranın dönüşünden bulunur.
let adaYani=null;
function adaYeri(yan){if(yan===adaYani)return;adaYani=yan;boyut()}
function adaPayi(){
 const c=getComputedStyle(document.getElementById('guvenli')),p=k=>parseFloat(c['padding'+k])||0,b=rot?Math.max(p('Top'),p('Bottom')):Math.max(p('Left'),p('Right'));
 if(b<30)return{sol:0,sag:0};const sag=!rot&&(adaYani||(window.orientation===-90?'sag':'sol'))==='sag',k=Math.min(16,b);return sag?{sol:k,sag:b}:{sol:b,sag:k};
}
function boyut(){
 const iw=innerWidth,ih=innerHeight;rot=ih>iw&&matchMedia('(pointer:coarse)').matches;const vw=rot?ih:iw,vh=rot?iw:ih;ADA=adaPayi();const aw=vw-ADA.sol-ADA.sag;
 H=cl(Math.round(W*vh/aw),592,790);DY=H-592;dpr=Math.min(3,devicePixelRatio||1);cv.width=iw*dpr;cv.height=ih*dpr;S=Math.min(aw/W,vh/H);ox=ADA.sol+(aw-W*S)/2;oy=(vh-H*S)/2;ex=Math.max(ox,vw-ox-W*S)/S;ey=oy/S;
 yerlesim();bg={};HAZIR.clear();TAKIB.clear();kisiBuf={};for(const u of G.vit||[])if(u)delete u.x;ciz();
}
const yerel=e=>{const[x,y]=rot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];return{x:(x-ox)/S,y:(y-oy)/S}};
function ciz(){
 g=g0;g.setTransform(dpr,0,0,dpr,0,0);if(rot){g.translate(innerWidth,0);g.rotate(Math.PI/2)}g.translate(ox,oy);g.scale(S,S);olc=1;BTN=[];
 ({yukleme:yuklemeCiz,giris,sabah:sabahCiz,aksam:aksamCiz,son:sonCiz,oyun(){sahne();ust();ustYazi()}})[G.ekran]();
 if(G.pen)penCiz();else if(G.dur)molaCiz();else muhurHaber();
}
const dugmeBul=p=>{for(let i=BTN.length-1;i>=0;i--){const b=BTN[i];if(icinde(p,b))return b}};
cv.addEventListener('pointerdown',e=>{
 e.preventDefault?.();Ses.basla();if(d)return;const p=yerel(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}
 const b=dugmeBul(p),n={id:e.pointerId,bx:p.x,by:p.y,x:p.x,y:p.y};
 if(b){d={...n,ne:b.sur?'surgu':'dugme',b,x0:b.x0,y0:b.y0};b.sur?.(p.x);return}
 if(G.ekran!=='oyun'||G.dur||G.pen)return;tut(p,n);
});
// Parmağın altında ne var: önce aletler, sonra takılar
function tut(p,n){
 const m=G.m;
 for(const k of['buyutec','bez','miknatis'])if(acik(k)){const q=YR.alet(k);if(Math.abs(p.x-q.x)<42&&Math.abs(p.y-q.y)<q.h/2){d={...n,ne:'alet',alet:k};Ses.cal('al');return}}
 for(const k of['kalem','isik'])if(acik(k)){const q=YR.raf(k);if(Math.abs(p.x-q.x)<q.w/2+4&&Math.abs(p.y-q.y)<q.h/2+6){d={...n,ne:'alet',alet:k};Ses.cal('al');return}}
 if(acik('mihenk')&&Math.hypot(p.x-YR.asit.x,p.y-YR.asit.y)<48){d={...n,ne:'asit'};Ses.cal('al');return}
 if(G.gran>.05&&!yerde('ter')&&Math.abs(p.x-130)<108&&p.y>PANY-60&&p.y<PANY+36){d={...n,ne:'kese'};Ses.cal('al');return}
 if(!G.fis&&Math.hypot(p.x-YR.kase.x-10,p.y-YR.kase.y)<96){if(G.has<.1){bildir('Has altın kalmadı. Bir takıyı potada erit.','kotu');return}d={...n,ne:'kasik'};Ses.cal('al');return}
 let u=null,k=1;for(const q of hepsi()){if(q.x===undefined)continue;const r=q.yer==='vit'?Math.max(Math.abs(p.x-q.x)/45,Math.abs(p.y-q.y-6)/(YR.vh*.52)):q.yer==='ter'?Math.max(Math.abs(p.x-130)/104,Math.abs(p.y-PANY+22)/62):Math.max(Math.abs(p.x-q.x)/(74*q.o),Math.abs(p.y-q.y)/(58*q.o));if(r<k){k=r;u=q}}
 if(u&&!(m&&m.bitti&&u===m.u)){d={...n,ne:'taki',u,nerden:u.yer};u.o0=u.o;Ses.cal('al')}
}
cv.addEventListener('pointermove',e=>{
 if(!d||e.pointerId!==d.id)return;const p=yerel(e),l=Math.hypot(p.x-d.x,p.y-d.y);d.x=p.x;d.y=p.y;
 if(d.ne==='surgu')d.b.sur(p.x);else if(d.ne==='taki'){const u=d.u;u.x=p.x;u.y=p.y-20;u.o=lerp(u.o,icinde({x:p.x,y:p.y-20},YR.tas,8)&&acik('mihenk')?.85:1.15,.25);if(Math.hypot(p.x-d.bx,p.y-d.by)>10)d.oynadi=true}
 if(d.ne==='taki'||d.ne==='alet'||d.ne==='asit')yolIsle(l);
});
function birak(e){
 if(!d||e.pointerId!==d.id)return;const k=d,p=yerel(e);d=null;G.yapisan=null;if(e.type==='pointercancel')return;
 if(k.ne==='dugme'){if(icinde(p,k.b,16)){if(k.b.f){const f=G.fis;k.b.f();if(f&&G.m?.bitti)G.ipuc[f.mod==='al'?'teklif':'satis']=1}}return}
 if(k.ne==='kese'){if(G.m&&icinde(p,YR.musteri))keseVer();else if(Math.hypot(p.x-YR.kase.x,p.y-YR.kase.y)<120){granBosalt()}if(!G.gran)G.ipuc.gram=G.gun>1;return}
 if(k.ne==='asit'){G.iz?.asit&&(G.ipuc.mihenk=(G.ipuc.mihenk||0)+1);return}
 if(k.ne==='alet'&&k.alet==='miknatis'){if(G.fis?.mik)G.ipuc.mik=1;return}
 if(k.ne==='taki'&&G.ekran==='oyun')takiBirak(k,p);
}
function takiBirak(k,p){
 const u=k.u,m=G.m,onun=u===musteriMal(),y={x:p.x,y:p.y-12};if(!hepsi().includes(u))return;
 if(!k.oynadi){if(u.yer==='ter')u.yer=onun||G.fis?.u===u?'tep':'vit';else if(onun&&u.yer==='tep')teraziyeKoy(u);else if(m?.is==='al'&&!m.bitti&&m.gir>=1&&u.yer==='vit'&&!G.fis)bildir('Müşteriye göstermek için takıyı ona sürükle.');return}
 if(icinde(y,YR.terazi)){teraziyeKoy(u);return}
 if(Math.hypot(p.x-YR.pota.x,p.y-YR.pota.y+20)<82&&!G.fis){if(onun){bildir('Önce satın al, sonra erit.','kotu');return}if(u.tas&&!u.tasSahte){bildir('Taşlı takı potaya girmez, taşı yanar.','kotu');return}if(!G.pota){erit(u);return}}
 if(icinde(y,YR.musteri)&&m&&m.gir>=1&&!m.bitti){
  if(onun){geriVer();return}
  if(m.is==='al'){if(G.fis?.u===u){u.yer='tep';return}goster(u);return}}
 if(icinde(y,YR.vitrin,10)&&!onun){ // vitrinde yer değiştir
  let b=0,s=1e9;for(let i=0;i<8;i++){const q=vitYer(i),l=Math.hypot(q[0]-p.x,q[1]-p.y);if(l<s){s=l;b=i}}const i=G.vit.indexOf(u);[G.vit[i],G.vit[b]]=[G.vit[b],u];if(i===b)G.vit[b]=u;if(G.fis?.u===u){G.fis=null;musteriSoz(soz(SOZ.yanlis,istekSoz(m)))}u.yer='vit';Ses.cal('koy');return}
 if(icinde(y,YR.tepsi,14)){
  if(onun){u.yer='tep';Ses.cal('koy');return}
  if(m?.is==='al'&&!m.bitti&&m.gir>=1){if(G.fis?.u!==u)goster(u);else u.yer='tep';return}
  const e=yerde('tep');if(!e||e===u){u.yer='tep';Ses.cal('koy');return}if(e!==musteriMal()){e.yer='vit';u.yer='tep';return}}
 // boşa bırakılan yerine döner
 if(k.nerden==='ter')u.yer=onun||G.fis?.u===u?'tep':'vit';
}
cv.addEventListener('pointerup',birak);cv.addEventListener('pointercancel',birak);
cv.addEventListener('lostpointercapture',e=>{if(d?.id===e.pointerId)setTimeout(()=>{if(d?.id===e.pointerId)d=null},0)});
addEventListener('blur',()=>{d=null;G.yapisan=null});
for(const o of['touchstart','touchmove','gesturestart','contextmenu'])document.addEventListener(o,e=>e.cancelable&&e.preventDefault(),{passive:false});
let sonT=0,bz;
function kare(t){const dt=Math.min(.05,(t-sonT)/1000||0);sonT=t;if(!G.dur){G.sn+=dt;guncel(dt);Bas.kare(dt)}Ses.kare(dt);ciz();requestAnimationFrame(kare)}
addEventListener('resize',()=>{clearTimeout(bz);bz=setTimeout(boyut,80)});
addEventListener('pagehide',()=>sakla());
document.addEventListener('visibilitychange',()=>{d=null;if(document.hidden){sakla();if(G.ekran==='oyun')G.dur=true;Ses.sus()}else Ses.devam()});
/* Açılış: yazı tipleri ve takı resimleri gelene kadar ince bir altın çizgi dolar */
let yuklenen=0;const YUK=20+MODEL_SAYI;
function yuklemeCiz(){g.fillStyle='#0a332b';g.fillRect(-ex,-ey,W+2*ex,H+2*ey);const w=360,x=(W-w)/2,y=H/2;R(x,y-3,w,6,3,'#08251f');R(x,y-3,Math.max(6,w*yuklenen/YUK),6,3,'#e0ac4a')}
const say=p=>p.catch(()=>{}).then(()=>{yuklenen++;if(G.ekran==='yukleme')ciz()});
const yaziGelsin=Promise.race([Promise.all([...['500','700','800'].flatMap(w=>[['ABC',w],['ğşİ₺',w]]).map(([s,w])=>say(document.fonts.load(w+' 30px "BG Metin"',s))),say(document.fonts.load('30px "BG Baslik"','ABC')),say(document.fonts.load('30px "BG Baslik"','ğşİ')),say(Promise.resolve())]),new Promise(r=>setTimeout(r,4000))]);
boyut();
Promise.all([yaziGelsin,...['cephe','duvar','tezgah','tezgah-uzun','alet-mercek','alet-bez','alet-miknatis','alet-asit','alet-canta','alet-kalem','alet-isik'].map(a=>say(sahneYukle(a))),...Array.from({length:MODEL_SAYI},(_,i)=>say(resimYukle(i).catch(()=>resimYukle(i))))]).then(()=>{
 boyut();G.ekran='giris';requestAnimationFrame(kare);
 // Oyun çizimleri girişte sırayla hazırlanır, ilk müşteri gelince takılmaz
 const is=[()=>bg[oyunAd()]||kat(oyunAd(),arkaOyun),...KISILER.map(k=>()=>kisiGovde(k))];const s=()=>{const f=is.shift();if(f){f();setTimeout(s,60)}};setTimeout(s,300);
});
