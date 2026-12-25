/* ============ TAKILAR ============ Birim: tepside 1 ölçekte yaklaşık 110x90.
   Biçimler gorsel/taki-N.webp içindedir (araclar/taki.c ile üretilir), rengi ve kiri burada verilir. */
const ALTIN={ // parlaklığa göre renk basamakları
 14:['#24170c','#61442a','#a07a4c','#cfa873','#e8cb9b','#f7e9cb','#fffdf6'],
 18:['#251605','#644514','#a3792c','#d0a44c','#e9c678','#f9e7b6','#fffdf2'],
 22:['#2a1702','#6e4408','#b57c14','#e2a828','#f6cb46','#ffe88f','#fffbe2']};
const KIRLI=['#1d140c','#3f2f1c','#665030','#846a42','#9a7f54','#b89d70','#d2bc92'],BASAMAK=[0,.17,.35,.53,.69,.85,1];
const renkYolu=r=>{const o=new Uint8ClampedArray(768);for(let i=0;i<256;i++){const v=i/255;let k=0;while(k<5&&v>BASAMAK[k+1])k++;const t=(v-BASAMAK[k])/(BASAMAK[k+1]-BASAMAK[k]),a=rgb(r[k]),b=rgb(r[k+1]);for(let j=0;j<3;j++)o[i*3+j]=lerp(a[j],b[j],t)}return o};
const YOL={14:renkYolu(ALTIN[14]),18:renkYolu(ALTIN[18]),22:renkYolu(ALTIN[22]),kir:renkYolu(KIRLI)};
const TASYOL=Object.fromEntries(Object.entries(TASLAR).map(([k,t])=>[k,renkYolu(t.r)]));
const HAM=[]; // t1,t2: ana ve yan taşların örtüsü. çözülmüş resimler: {l:parlaklık, a:örtü, o:oyuk}
const RW=660,RH=560;
const SAHNE={};
const sahneYukle=ad=>new Promise((r,h)=>{const q=new Image();q.onload=()=>{SAHNE[ad]=q;r()};q.onerror=h;q.src='gorsel/'+ad+'.webp'});
async function resimYukle(i){
 const b=await(await fetch(`gorsel/taki-${i}.webp`)).blob();let im;
 try{im=await createImageBitmap(b)}catch(_){im=await new Promise((r,h)=>{const q=new Image();q.onload=()=>r(q);q.onerror=h;q.src=URL.createObjectURL(b)})}
 const c=document.createElement('canvas');c.width=im.width;c.height=RH;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0);
 const d=q.getImageData(0,0,RW,RH).data,o=q.getImageData(RW,0,330,280).data,l=new Uint8Array(RW*RH),a=new Uint8Array(RW*RH),k=new Uint8Array(330*280);
 for(let j=0;j<l.length;j++){l[j]=d[j*4];a[j]=d[j*4+3]}for(let j=0;j<k.length;j++)k[j]=o[j*4];HAM[i]={l,a,o:k};
 if(im.width>990){const oku=(x,y)=>{const e=q.getImageData(x,y,330,280).data,m=new Uint8Array(330*280);for(let j=0;j<m.length;j++)m[j]=e[j*4];return m};HAM[i].t1=oku(RW,280);HAM[i].t2=oku(990,0)}
}
// yumuşak leke haritası: kir önce burada kalkar
const LEKE=(()=>{const N=96,o=new Float32Array(N*N);let s=23;const u=()=>(s=(s*16807)%2147483647)/2147483647;for(let k=0;k<70;k++){const x=u()*N,y=u()*N,r=5+u()*15,v=u();for(let j=0;j<N;j++)for(let i=0;i<N;i++){let a=Math.abs(i-x),b=Math.abs(j-y);a=Math.min(a,N-a);b=Math.min(b,N-b);const m=a*a+b*b;if(m<r*r)o[j*N+i]+=v*(1-m/r/r)**2}}const e=Math.max(...o);return o.map(v=>v/e)})();
const BOYALI=new Map();
function boyali(no,ayar,kir,id,tas){
 const k=no+'_'+ayar+'_'+kir+(kir?'_'+id:'')+(tas||'');let c=BOYALI.get(k);if(c)return c;const h=HAM[no];if(!h)return null;
 c=document.createElement('canvas');c.width=RW;c.height=RH;const q=c.getContext('2d'),im=q.createImageData(RW,RH),D=im.data,y1=YOL[ayar],y2=YOL.kir,ka=id*31%96,kb=id*57%96;
 for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const i=y*RW+x,a=h.a[i];if(!a)continue;let l=Math.min(255,h.l[i]*1.13|0),t=0;const j=i*4,o=h.o[(y>>1)*330+(x>>1)]/255;
  if(kir){const n=LEKE[((y/7+kb|0)%96)*96+(x/7+ka|0)%96];t=cl((kir*1.5-n*.9-(o-.75)*1.1)*1.7);t=t*.93}
  const p=l*3,r=(l*.80+10|0)*3;D[j]=y1[p]+(y2[r]-y1[p])*t;D[j+1]=y1[p+1]+(y2[r+1]-y1[p+1])*t;D[j+2]=y1[p+2]+(y2[r+2]-y1[p+2])*t;D[j+3]=a;
  if(h.t1){const z=(y>>1)*330+(x>>1),A=h.t1[z],B=h.t2[z];if(A+B>8){const y3=TASYOL[A>=B&&tas||'elmas'],w=Math.min(1,(A+B)/255),s=Math.min(255,l*(1-t*.45)|0)*3;for(let n=0;n<3;n++)D[j+n]+=(y3[s+n]*(1-t*.3)-D[j+n])*w}}}
 q.putImageData(im,0,0);if(BOYALI.size>14)BOYALI.delete(BOYALI.keys().next().value);BOYALI.set(k,c);return c;
}
const TAKIB=new Map();
function takiResim(u,o){ // hazır resim: model, ayar, kir kademesi ve boya göre saklanır
 const f=Math.max(.5,Math.min(5,Math.ceil(o*S*dpr*4)/4)),kir=Math.ceil(cl(u.kir)*8)/8,no=TUR[u.tur].resim+u.model,k=no+'_'+u.ayar+'_'+kir+'_'+f+(kir?'_'+u.id:'')+(u.tas||'');
 let c=TAKIB.get(k);if(c)return c;const b=boyali(no,u.ayar,kir,u.id||0,u.tas);if(!b)return null;
 c=document.createElement('canvas');c.width=148*f;c.height=128*f;const q=c.getContext('2d');q.imageSmoothingQuality='high';q.scale(f,f);
 q.shadowColor='rgba(8,3,0,.55)';q.shadowOffsetX=1.5*f;q.shadowOffsetY=3.4*f;q.shadowBlur=4.5*f;q.drawImage(b,8,8,132,112);
 if(TAKIB.size>140)TAKIB.clear();TAKIB.set(k,c);return c;
}
function taki(u,x,y,o=1,golge=true,a=0){
 const r=takiResim(u,o);if(!r)return;g.save();g.translate(x,y);if(a)g.rotate(a);
 if(golge&&g===g0)yerGolge(4*o,12*o,66*o,40*o,.3);
 g.drawImage(r,-74*o,-64*o,148*o,128*o);
 if(u.kir<=0&&!az&&g===g0){const n=(G.sn*.42+u.id*.37)%1.7;if(n<1)yildiz((Math.sin(u.id*5)*.6-.1)*42*o,-24*o,Math.sin(n*Math.PI)*11*Math.max(.7,o))}
 g.restore();
}
// ışık çakması: ince dört kollu
function yildiz(x,y,r,c='#fffdf0'){if(r<.6)return;g.save();g.translate(x,y);g.globalCompositeOperation='lighter';isikHale(0,0,r*1.1,'255,226,150',.5);g.globalCompositeOperation='source-over';g.fillStyle=c;for(const[a,b]of[[r,r*.09],[r*.09,r*1.15]]){g.beginPath();g.moveTo(-a,0);g.quadraticCurveTo(0,0,0,-b);g.quadraticCurveTo(0,0,a,0);g.quadraticCurveTo(0,0,0,b);g.quadraticCurveTo(0,0,-a,0);g.fill()}E(0,0,r*.13,r*.13,c);g.restore()}
// Damga yalnız büyüteçte görünür
function damgaCiz(u){if(!u.damga)return;const[x,y]=TUR[u.tur].d[u.model]||TUR[u.tur].d[0],r=ALTIN[u.ayar];g.save();g.translate(x,y);const p=kutu(-9.2,-5,18.4,10,1.6);g.fillStyle=dikey(-5,5,r[5],r[4],r[5]);g.fill(p);g.lineWidth=.7;g.strokeStyle=r[1];g.stroke(p);Y(u.damga,.25,.35,8.4,r[5]);Y(u.damga,0,0,8.4,'#4a2608');g.restore()}
let kimlik=1;
function takiYap(o={}){
 const tur=o.tur||o.tas&&pick(TASLI)||pick(['bilezik','bilezik','bilezik','yuzuk','yuzuk','kolye','kolye','kupe','kunye']),t=TUR[tur],ayar=o.ayar||pick([14,14,18,22,22]);
 const u={id:kimlik++,tur,model:o.model??(Math.random()*t.model|0),ayar,gram:Math.round((o.gram||rnd(...t.g))*10)/10,damga:AYARLAR[ayar].d,sahte:null,kir:o.kir??rnd(.55,1),odenen:0};
 if('damga' in o)u.damga=o.damga;if(o.sahte)u.sahte=o.sahte;
 if(t.kr){u.tas=o.tas||pick(Object.keys(TASLAR));u.kr=Math.round((o.kr||rnd(...t.kr))*10)/10;u.tasSahte=!!o.tasSahte;u.kalite=o.kalite||'temiz';u.bilinen=!!o.bilinen}return u;
}
