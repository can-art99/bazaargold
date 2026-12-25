/* ============ OYUNUN KURALLARI ============ */
const G={ekran:'yukleme',sn:0,gun:1,para:0,itibar:0,has:0,vit:[],m:null,sira:[],ara:0,fis:null,gran:0,iz:null,pota:null,yazi:[],par:[],bil:null,ozet:null,toptan:[],dur:false,pen:null,ipuc:{}};
let d=null; // parmaktaki şey
const GF=(gun=G.gun)=>gun<=AYAR.gunFiyat.length?AYAR.gunFiyat[gun-1]:G.serbestF||1;
const has=()=>Math.round(AYAR.taban*GF()),fiyat=a=>Math.round(has()*AYARLAR[a].o);
const tasPay={temiz:1,kusurlu:AYAR.kusurPay,sahte:0},tasTam=u=>u.tas?u.kr*TASLAR[u.tas].b:0;
const deger=u=>u.gram*fiyat(u.ayar)+tasTam(u)*(u.tasSahte?0:tasPay[u.kalite]??1);
const yuv=v=>v<500?Math.round(v/5)*5:Math.round(v/10)*10;
const acik=k=>G.gun>=ALET[k].gun;
const stok=()=>G.vit.filter(Boolean),dukkanDeger=()=>G.para+(G.has+G.gran)*has()+stok().reduce((t,u)=>t+deger(u),0);
const musteriMal=()=>G.m&&G.m.u&&G.m.konan&&!G.m.bitti?G.m.u:null;
const hepsi=()=>{const l=stok(),u=musteriMal();if(u)l.push(u);return l};
const yerde=y=>hepsi().find(u=>u.yer===y);
/* ---- yerleşim ---- */
let TZ=330,B=262,PANY=430,YR={};
function yerlesim(){
 TZ=Math.round(330+DY*.52);B=H-TZ;PANY=Math.round(TZ+B*.41);
 const vh=(TZ-10-86-22)/2;
 YR={terazi:{x:14,y:TZ-26,w:232,h:B+26},tas:{x:258,y:TZ+Math.round(B*.16),w:150,h:Math.round(B*.72)},asit:{x:440,y:TZ+B*.56},
  tepsi:{x:474,y:TZ+24,w:318,h:B-44},musteri:{x:270,y:78,w:600,h:TZ-78},vitrin:{x:884,y:86,w:382,h:TZ-96},vh,
  pota:{x:986,y:TZ+B*.56},kase:{x:1166,y:TZ+B*.6},fis:{x:898,y:TZ+10,w:370,h:B-18},
  raf:k=>{const y=97+levhaBoy(),h=TZ-y-15,tek=!acik('isik');return k==='kalem'?{x:tek?134:75,y:y+h/2,w:tek?236:114,h}:{x:193,y:y+h/2,w:114,h}},
  alet:k=>{const l=['buyutec','bez','miknatis'],h=(B-34)/3;return{x:842,y:TZ+20+h*(l.indexOf(k)+.5),h}}};
}
const vitYer=i=>[YR.vitrin.x+14+88.5*(i%4+.5),YR.vitrin.y+12+YR.vh*((i>>2)+.5)-8];
function hedef(u){
 if(u.yer==='ter')return[130,PANY-30,.92];
 if(u.yer==='tep')return[YR.tepsi.x+YR.tepsi.w/2,YR.tepsi.y+YR.tepsi.h/2-4,Math.min(1.95,B/165)];
 const i=G.vit.indexOf(u);if(i<0)return[YR.tepsi.x+159,TZ,1];const q=vitYer(i);return[q[0],q[1]-8-DY*.03,Math.min(.76,.58+DY*.001)];
}
const icinde=(p,k,e=0)=>p.x>k.x-e&&p.x<k.x+k.w+e&&p.y>k.y-e&&p.y<k.y+k.h+e;
/* ---- bildirimler ---- */
const yazi=(s,x,y,r='#fff6da')=>G.yazi.push({s,x,y,r,o:1.7});
const bildir=(s,tur='iyi',sure=3.6)=>{G.bil={s,tur,o:sure,t:0}};
const sac=(tur,x,y,n,r)=>{for(let i=0;i<n;i++)G.par.push({tur,x:x+rnd(-14,14),y:y+rnd(-8,8),vx:rnd(-90,90),vy:rnd(-170,-30),o:rnd(.5,1),b:rnd(2.5,6),r})};
function itibar(v){if(!v)return;const e=G.itibar;G.itibar=cl(G.itibar+v,0,100);Bas.enAz('itibar',Math.round(G.itibar));if(G.itibar!==e)yazi((v>0?'+':'−')+Math.abs(v)+' itibar',G.m?450:640,170,v>0?'#ffe08a':'#ffb3a0')}
/* ---- gün ---- */
const PLAN={1:['sat','al','sat','gram','sat'],2:['sat','al','sat','gram','sat','al'],3:['sat','sat','al','sat','gram','sat'],4:['sat','sat','al','sat','gram','sat','sat'],5:['al','sat','al','gram','al','sat','al'],
 6:['sat','al','sat','gram','sat','al','sat'],7:['sat','sat','al','sat','gram','al','sat'],8:['sat','al','sat','sat','gram','sat','al','sat'],9:['al','sat','al','sat','al','gram','sat','al'],10:['al','al','sat','gram','al','sat','al','al']};
function yeniOyun(gun=1){
 kimlik=1;Object.assign(G,{gun,para:AYAR.kasa,itibar:AYAR.itibar,has:AYAR.has,gran:0,vit:Array(AYAR.vitrin).fill(null),serbestF:1.06,ipuc:{},bitti:false});
 [['bilezik',0,22,11.8],['bilezik',1,18,14.2],['yuzuk',1,14,4.6],['kolye',0,22,7.4]].forEach(([tur,model,ayar,gram],i)=>{G.vit[i]=takiYap({tur,model,ayar,gram,kir:0});G.vit[i].yer='vit'});
 if(gun>1){G.para=3600;G.itibar=60;for(let i=4;i<6;i++){G.vit[i]=takiYap({kir:0});G.vit[i].yer='vit'}}
 if(gun>=ALET.kalem.gun){G.para=6500;for(const[i,t]of[[4,'elmas'],[5,gun>6?'yakut':'elmas'],[6,gun>6?'safir':'elmas']]){G.vit[i]=takiYap({tas:t,kir:0,bilinen:true,kr:.6});G.vit[i].yer='vit'}}
 G.basDeger=dukkanDeger();sabah();
}
const tasSec=()=>acik('isik')?pick(['elmas','yakut','zumrut','safir']):'elmas';
function sabah(){
 if(G.gun>AYAR.gunFiyat.length)G.serbestF=cl(G.serbestF*rnd(.94,1.07),.8,1.4);
 G.ekran='sabah';G.sn=0;G.m=null;G.fis=null;G.iz=null;d=null;
 G.toptan=G.gun<2?[]:[0,1,2].map(i=>{const u=takiYap(i===2&&acik('kalem')?{kir:0,tas:tasSec(),bilinen:true}:{kir:0,tur:i?undefined:'bilezik'});u.fiyat=yuv(deger(u)*AYAR.toptan);return u});
 sakla();
}
function dukkanAc(){
 const n=AYAR.musteri[G.gun-1]||7;
 G.sira=(PLAN[G.gun]||Array.from({length:n},()=>pick(['sat','sat','al','al','gram']))).slice(0,n);G.toplam=G.sira.length;G.gelen=0;G.sahteler=0;
 G.ozet={alis:0,satis:0,nAl:0,nSat:0,kacan:0,yakalanan:0,yutulan:0,deger:dukkanDeger(),itibar:G.itibar,para:G.para,not:[]};
 G.ekran='oyun';G.ara=1;G.kisiler=KISILER.filter(k=>(KISI[k].gun||1)<=G.gun).sort(()=>Math.random()-.5);if(G.gun===1)G.kisiler=['gulizar',...G.kisiler.filter(k=>k!=='gulizar')];Ses.cal('acilis');
}
function gunBitir(){
 if(G.m)return;for(const u of stok())u.yer='vit';G.has+=G.gran;G.gran=0;G.fis=null;d=null;
 Bas.ekle('gun');if(!G.ozet.kacan&&G.ozet.nAl+G.ozet.nSat)Bas.ekle('kusursuz');
 G.ozet.kar=dukkanDeger()-G.ozet.deger;G.ekran='aksam';G.sn=0;Ses.cal('gun');sakla();
}
function ertesi(){const s=G.gun===AYAR.sonGun&&!G.bitti?1:G.gun===AYAR.sonGun2&&G.bitti!==2?2:0;if(s){G.ekran='son';G.sn=0;G.bitti=s;Ses.cal('gun');sakla();return}G.gun++;sabah()}
/* ---- müşteri ---- */
function yeniMusteri(){
 let is=G.sira.shift();const no=G.gelen++,ilk=G.gun===1&&no===0;
 const uygun=stok().filter(u=>u.yer==='vit'),gmax=Math.floor(Math.min(12,G.has-1));
 if(is==='gram'&&gmax<3)is=uygun.length?'al':'sat';if(is==='al'&&!uygun.length)is=gmax>=3?'gram':'sat';
 // gram altını daha çok halk, vitrindeki takıyı daha çok seçkin müşteri ister
 const kes=is==='gram'?'halk':is==='al'?'luks':0;if(kes&&Math.random()<.75){const j=G.kisiler.findIndex((k,i)=>i>=no&&KISI[k].s===kes);if(j>no)[G.kisiler[no],G.kisiler[j]]=[G.kisiler[j],G.kisiler[no]]}
 let tip=G.kisiler[no%G.kisiler.length];if(ilk)tip='gulizar';
 const huy=KISI[tip].huy||{},sab=AYAR.sabir[Math.min(G.gun,AYAR.sabir.length)-1]*(huy.sab||1);
 const m=G.m={tip,is,f:rnd(9),gir:0,cik:0,ruh:0,sab,kal:sab,tur:0,x:462};
 if(is==='sat'){
  let o={};
  if(ilk)o={tur:'yuzuk',model:0,ayar:18,gram:5.2,kir:.8};
  else if(G.gun===1)o={tur:no===2?'bilezik':undefined,ayar:no===2?22:14,gram:no===2?10.6:undefined};
  else{
   // 6. gün ilk gelen gerçek, üçüncü gelen zirkon; 7. gün ilk gelen camdır
   if(acik('kalem')&&(no===0||G.gun===6&&no===2||Math.random()<AYAR.tasOran)){
    o.tas=G.gun===7&&no===0?pick(['yakut','zumrut','safir']):tasSec();
    o.tasSahte=G.gun<8&&no===0?G.gun===7:G.gun===6&&no===2||Math.random()<(huy.sahte||AYAR.tasSahte);
    if(acik('isik')&&!o.tasSahte&&Math.random()<AYAR.tasKusur)o.kalite='kusurlu'}
   else{const s3=G.gun===3&&(no===0||no===3),sahte=s3||(G.gun>3||huy.sahte)&&Math.random()<(huy.sahte||(AYAR.sahteOran[G.gun-1]??.3))||G.gun===3&&no===5&&Math.random()<.3;
   if(sahte)o.sahte=G.gun===3?(no===3?'pirinc':'celik'):pick(['celik','celik','pirinc']);
   if(Math.random()<(sahte?.4:.5)||G.gun===2&&no===0)o.damga=null;
   if(sahte){o.ayar=pick([18,22]);if(s3&&no===0)o.damga='916',o.ayar=22}}
  }
  const u=m.u=takiYap(o);u.yer='tep';m.saf=!u.sahte&&!u.tasSahte&&!ilk&&Math.random()<.22;
  // sahte taşı gerçek sanan müşteri, taşın da parasını ister
  const v=deger(u)+(u.tasSahte?tasTam(u)*rnd(.4,.65):0);m.alt=yuv((huy.ver||1)*v*(u.sahte?rnd(.45,.62):m.saf?rnd(.5,.66):ilk?.7:rnd(.72,.9)));
  const l=[...(u.tas?[...SOZ.satarTas,...SOZ.satarTas]:SOZ.satar),...(SOZ.satarKisi[tip]||[]),...(SOZ.satarKisi[tip]||[]),...(SOZ.satarKisi[tip]||[])];
  m.soz=ilk?'Evladım, bu yüzüğüm yıllardır çekmecede. Kaç eder?':soz(l,{ad:adi(u),i:adi(u,'i'),im:adi(u,'im')});
 }else if(is==='al'){
  const u=pick(uygun);m.ist={tur:u.tur,ayar:u.ayar,gram:Math.round(u.gram),model:u.model,tas:u.tas,tasSahte:u.tasSahte,kr:u.kr,bilinen:true};
  m.soz=soz(G.gun===5||G.gun===10?SOZ.alirDugun:KISI[tip].s==='luks'?SOZ.alirLuks:SOZ.alir,istekSoz(m));
 }else{m.gr=G.gun===1?6:3+(Math.random()*(gmax-2)|0);m.soz=soz(SOZ.gram,{g:m.gr})}
 G.fis=null;G.iz=null;G.degisti=true;Ses.cal('kapi');
}
const istekSoz=m=>{const i=m.ist,t=i.ayar+' ayar, '+(i.tas?grm(i.kr)+' karat':i.gram+' gram')+' civarı';return{ad:adi(i),t,T:t}};
const fisAc=(u,mod)=>{G.fis={u,mod,ayar:mod==='sat'?u.ayar:null,teklif:400,alt:50,ust:u.tas?4000:2400,tas:null,karsi:null,damga:null,mik:null,elle:false,t:0};fisHesap()};
// Değer belli olunca teklif çubuğunun aralığı ona göre kurulur
function fisHesap(){
 const f=G.fis;if(!f)return;f.deger=(f.u.tart||f.mod==='sat')&&f.ayar?f.mod==='sat'?deger(f.u):f.u.tas&&!f.tas?0:f.u.gram*fiyat(f.ayar)+tasTam(f.u)*(tasPay[f.tas]||0):0;
 if(!f.deger)return;const v=f.deger;
 if(f.mod==='al'){f.alt=yuv(v*.4);f.ust=yuv(v*1.15);f.teklif=yuv(v*.8)}else{f.alt=yuv(v*.9);f.ust=yuv(v*1.6);f.teklif=yuv(v*1.2)}
}
function musteriSoz(s,ruh=0){G.m.soz=s;G.m.ruh=ruh;G.m.yaz=0;Ses.cal('soz')}
function musteriGit(s,ruh=0,sure=1.9){const m=G.m;musteriSoz(s,ruh);m.bitti=true;m.bit=sure;G.fis=null;G.iz=null;G.degisti=true}
/* ---- pazarlık ---- */
function teklifEt(tutar){
 const f=G.fis,m=G.m;if(!f||!m||m.bitti)return;const t=tutar??f.teklif;
 f.mod==='al'?alisTeklif(f,m,t):satisTeklif(f,m,t);
}
function alisTeklif(f,m,t){
 if(t>G.para){bildir('Kasada o kadar para yok.','kotu');Ses.cal('olmadi');return}
 // "Sahte" demek müşteriye söylemektir: haklıysan yalnız altının parasını ister, haksızsan küser
 if(m.u.tas&&f.tas==='sahte'&&!m.dedi){
  if(!m.u.tasSahte){f.tas=null;fisHesap();m.kal-=m.sab*.2;itibar(-2);musteriSoz(soz(SOZ.tasIftira),-1);m.ofke=1.6;Ses.cal('olmadi');return}
  m.dedi=true;m.u.bilinen=true;m.alt=yuv(deger(m.u)*rnd(.7,.86));f.karsi=null;m.ilkFark=undefined;m.tur=0;G.ozet.yakalanan++;Bas.ekle('sahte');itibar(2);
  if(t<m.alt){f.karsi=m.alt;musteriSoz(soz(m.tip==='riza'?SOZ.tasSahteRiza:SOZ.tasSahteDuydu,{f:tl(m.alt)}));return}}
 if(t>=m.alt||f.karsi&&t>=f.karsi){satinAl(f,m,t);return}
 m.tur++;
 if(t<m.alt*.72){m.kal-=m.sab*.28;musteriSoz(soz(SOZ.kizdi),-1);m.ofke=1.6;itibar(-1);Ses.cal('olmadi')}
 else{
  // Her turda biraz iner, ama alt sınırının altına inmez
  const ist=Math.max(m.alt,yuv(m.alt+(m.ilkFark??=Math.max(m.alt*.14,(m.alt-t)*.8))*Math.pow(.45,m.tur-1)));
  f.karsi=ist;m.kal-=m.sab*.1;musteriSoz(soz(SOZ.artir,{f:tl(ist)}));
 }
 if(m.tur>=5||m.kal<=0){m.u.yer='tep';kacti(SOZ.vazgec)}
}
function satinAl(f,m,t){
 const u=m.u,o=G.ozet,v=deger(u);G.para-=t;o.alis+=t;o.nAl++;u.odenen=t;Ses.cal('alis');yazi('−'+tl(t)+' ₺',YR.fis.x+185,TZ+60,'#ffd9c9');
 musteriGit(soz(SOZ.anlas),1);m.u=null;const ad=adi(u);u.bilinen=true;
 if(u.sahte){o.yutulan++;o.not.push(['kotu','Kaplama '+ad+' aldın: '+tl(t)+' ₺ gitti']);bildir('Bu '+ad+' altın değil, kaplama! '+tl(t)+' ₺ boşa gitti.','kotu',5);sac('toz',u.x,u.y,16,'#8f8a86');setTimeout(()=>{Ses.cal('olmadi');Titre.cal('kandin')},500);return}
 Bas.ekle('alis');if(m.tur)Bas.ekle('pazarlik');if(f.ayar===u.ayar)Bas.ekle('ayar');
 const r=t/v;if(r>=.88)Bas.ekle('adil');itibar(r>=.88?2:r>=.72?1:r<.62?-3:0);
 if(r<.62){o.not.push(['kotu','Bir '+ad+' için çok az verdin, duyuldu']);}
 if(u.tasSahte&&!m.dedi){o.yutulan++;o.not.push(['kotu',ad+' sahte taşlı çıktı']);bildir('Taşı gerçek değil, '+(u.tas==='elmas'?'zirkon':'cam')+'! Bu parça yalnız '+tl(v)+' ₺ eder.','kotu',5);setTimeout(()=>{Ses.cal('olmadi');Titre.cal('kandin')},500)}
 else if(u.kalite==='kusurlu'&&f.tas==='temiz'){o.not.push(['kotu',ad+' çatlak taşla alındı']);bildir('Taşın içi çatlakmış, yarı fiyat eder. Değeri '+tl(v)+' ₺.','kotu',5)}
 else if(f.ayar&&f.ayar!==u.ayar){bildir('Bu '+ad+' '+u.ayar+' ayarmış, sen '+f.ayar+' dedin.',f.ayar>u.ayar?'kotu':'iyi',5);if(f.ayar>u.ayar)o.not.push(['kotu',u.ayar+' ayar '+ad+' '+f.ayar+' diye alındı'])}
 else bildir(u.ayar+' ayar, '+olcu(u)+' '+adi(u)+' senin. Değeri '+tl(v)+' ₺.');
 if(v-t>(o.enIyi||0))o.enIyi=v-t;
 koyVitrin(u);
}
function koyVitrin(u){
 const i=G.vit.indexOf(null);
 if(i<0&&u.tas&&!u.tasSahte){const p=yuv(deger(u)*.9);G.para+=p;bildir('Vitrin dolu, '+adi(u)+' toptancıya gitti: +'+tl(p)+' ₺');return}
 if(i<0){const g=u.gram*AYARLAR[u.ayar].o;G.has+=g;bildir('Vitrin dolu, '+adi(u)+' eritildi: '+grm(g)+' gram has altın.');Ses.cal('erit');return}
 G.vit[i]=u;u.yer='vit';
}
const uyar=(u,i)=>u.tur===i.tur&&(u.tas||0)===(i.tas||0)&&!!u.tasSahte===!!i.tasSahte&&u.ayar===i.ayar&&Math.abs(u.gram-i.gram)<=1.7;
function goster(u){ // müşteriye vitrinden takı göster
 const m=G.m;u.yer='tep';for(const q of stok())if(q!==u&&q.yer==='tep')q.yer='vit';
 if(!uyar(u,m.ist)){m.kal-=m.sab*.08;musteriSoz(soz(SOZ.yanlis,istekSoz(m)));u.yer='vit';Ses.cal('olmadi');return}
 const v=deger(u);m.ust=yuv((KISI[m.tip].huy?.al||1)*v*(rnd(1.16,1.34)+(G.itibar-50)*.0012)*(1-.13*u.kir));fisAc(u,'sat');
 if(u.kir>.3){musteriSoz(soz(SOZ.mat))}else musteriSoz(pick(['Hah, tam bunu arıyordum! Ne kadar?','Pek güzelmiş. Fiyatı ne?','Işıl ışıl! Kaça olur?']),0);
}
function satisTeklif(f,m,t){
 const u=f.u,v=deger(u);m.ust=Math.max(m.ust,yuv(v*1.02));
 if(t<=m.ust||f.karsi&&t<=f.karsi){
  const o=G.ozet;G.para+=t;o.satis+=t;o.nSat++;Bas.ekle('satis');Bas.ekle('kazanc',t);if(m.tur)Bas.ekle('pazarlik');Ses.cal('satis');yazi('+'+tl(t)+' ₺',YR.fis.x+185,TZ+60);sac('altin',YR.tepsi.x+159,TZ+90,10,'#ffd45e');
  itibar(t<=v*1.18?2:1);G.vit[G.vit.indexOf(u)]=null;musteriGit(soz(SOZ.aldi),1);return}
 m.tur++;
 if(t>m.ust*1.24){m.kal-=m.sab*.25;musteriSoz(soz(SOZ.pahali),-1);m.ofke=1.6;Ses.cal('olmadi')}
 else{const ist=Math.min(m.ust,yuv(m.ust-(m.ilkFark??=Math.max(v*.07,(t-m.ust)*.7))*Math.pow(.45,m.tur-1)));f.karsi=Math.max(ist,yuv(v*.97));m.kal-=m.sab*.1;musteriSoz(soz(SOZ.indir,{f:tl(f.karsi)}))}
 if(m.tur>=5||m.kal<=0){u.yer='vit';kacti(SOZ.vazgec)}
}
function kacti(l){G.ozet.kacan++;itibar(-2);musteriGit(soz(l),-1);Ses.cal('olmadi')}
// Müşterinin takısını geri çevir
function geriVer(){
 const m=G.m,u=m?.u;if(!u||m.bitti)return;
 if(u.sahte){G.ozet.yakalanan++;Bas.ekle('sahte');itibar(3);bildir(u.sahte==='celik'?'Doğru bildin, içi demirmiş!':'Doğru bildin, pirinç kaplamaymış!');Ses.cal('gun');musteriGit(soz(Math.random()<.35?SOZ.sahteKacar:SOZ.sahteGeri),0,2.4)}
 else if(u.tasSahte){const g=u.kalem==='degil'&&u.tas==='elmas'||u.isik==='kabarcik';if(g&&!m.dedi){G.ozet.yakalanan++;Bas.ekle('sahte');itibar(2)}bildir((g?'Doğru gördün, taşı sahteydi.':'Taşı sahteymiş.')+' Yalnız altını '+tl(deger(u))+' ₺ ederdi.',g?'iyi':'kotu',4.5);musteriGit(soz(SOZ.gercekGeri),0)}
 else{G.ozet.kacan++;itibar(m.tur?-1:-2);bildir('Bu gerçekti: '+u.ayar+' ayar'+(u.tas?', '+olcu(u):'')+', '+tl(deger(u))+' ₺ ederdi.','kotu',4.5);musteriGit(soz(SOZ.gercekGeri),0)}
}
function yokDe(){const m=G.m;if(!m||m.bitti||m.is==='sat')return;for(const u of stok())u.yer='vit';G.ozet.kacan++;itibar(-1);musteriGit(soz(SOZ.yokki),0)}
function vazgec(){const f=G.fis;if(!f)return;Ses.cal('tikla');if(f.mod==='al')geriVer();else{f.u.yer='vit';G.fis=null;musteriSoz(soz(SOZ.yanlis,istekSoz(G.m)))}}
/* ---- gram altın ---- */
function keseVer(){
 const m=G.m;if(!m||m.is!=='gram'||m.bitti)return;const e=G.gran-m.gr;
 if(e<-.5){m.kal-=m.sab*.1;musteriSoz(soz(SOZ.gramAz,{g:m.gr}));Ses.cal('olmadi');return}
 if(e>.8){m.kal-=m.sab*.06;musteriSoz(soz(SOZ.gramCok,{g:m.gr}));Ses.cal('olmadi');return}
 const tam=Math.abs(e)<=.15,t=Math.round(Math.min(G.gran,m.gr)*has()*AYAR.gramKar*(tam?1.05:1));
 G.gran=0;G.para+=t;G.ozet.satis+=t;G.ozet.nSat++;Bas.ekle('kazanc',t);if(tam)Bas.ekle('tam');Ses.cal('satis');yazi('+'+tl(t)+' ₺',560,TZ+40);itibar(tam?2:1);musteriGit(soz(tam?SOZ.gramTam:SOZ.gramIyi),1);
}
function granBosalt(){if(G.gran){G.has+=G.gran;G.gran=0;Ses.cal('bosalt')}}
/* ---- eritme ---- */
function erit(u){
 G.vit[G.vit.indexOf(u)]=null;G.pota={u,t:0,g:u.gram*AYARLAR[u.ayar].o};Ses.cal('erit');
}
/* ---- tartı ---- */
function teraziyeKoy(u){const e=yerde('ter');if(e&&e!==u)e.yer=e===musteriMal()?'tep':'vit';granBosalt();u.yer='ter';G.terT=0;Ses.cal('terazi')}
const teraziYuk=()=>{const u=yerde('ter');return u&&!(d?.ne==='taki'&&d.u===u)?u.gram:G.gran&&d?.ne!=='kese'?G.gran:0};
/* ---- her kare ---- */
function guncel(dt){
 const m=G.m;
 for(const y of G.yazi)y.o-=dt;G.yazi=G.yazi.filter(y=>y.o>0);
 if(G.bil){G.bil.o-=dt;G.bil.t+=dt;if(G.bil.o<=0)G.bil=null}
 for(const p of G.par){p.o-=dt*(p.tur==='tane'?1.6:1.1);p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt}G.par=G.par.filter(p=>p.o>0&&!(p.tur==='tane'&&p.y>PANY));
 if(G.ekran!=='oyun')return;
 if(G.degisti)sakla();
 // takılar yerine kayar
 for(const u of hepsi()){const q=hedef(u);if(u.x===undefined){[u.x,u.y,u.o]=q}if(d?.ne==='taki'&&d.u===u||G.yapisan===u)continue;const e=1-Math.exp(-dt*13);u.x=lerp(u.x,q[0],e);u.y=lerp(u.y,q[1],e);u.o=lerp(u.o,q[2],e)}
 const yuk=teraziYuk();G.terT=(G.terT||0)+dt;const fark=yuk-(G.terG||0);G.terG=Math.abs(fark)<.02?yuk:(G.terG||0)+fark*(1-Math.exp(-dt*7));
 const t=yerde('ter');if(t&&!t.tart&&G.terT>.75&&d?.u!==t){t.tart=true;Ses.cal('bip');fisHesap()}
 if(G.pota){G.pota.t+=dt;if(G.pota.t>1.5){G.has+=G.pota.g;yazi('+'+grm(G.pota.g)+' g has',YR.kase.x,YR.kase.y-70);G.pota=null;G.degisti=true}}
 if(G.iz?.asit)G.iz.at+=dt;
 aletIsle(dt);
 if(!m){
  if(G.sira.length){const mesgul=d||stok().some(u=>u.yer!=='vit')||G.pota;G.bekle=(G.bekle||0)+dt;if(!mesgul||G.bekle>22)G.ara-=dt;if(G.ara<=0){G.bekle=0;yeniMusteri()}}
  return}
 if(m.gir<1){m.gir=Math.min(1,m.gir+dt*1.5);return}
 if(m.u&&!m.konan&&!m.bitti){
  for(const u of stok())if(u.yer==='tep')u.yer='vit';m.konan=true;m.u.x=450;m.u.y=TZ-40;m.u.o=.7;m.u.yer='tep';fisAc(m.u,'al');Ses.cal('koy')}
 if(m.ofke){m.ofke-=dt;if(m.ofke<=0){m.ofke=0;if(!m.bitti)m.ruh=0}}
 m.yaz=(m.yaz||0)+dt;
 if(m.bit){m.bit-=dt;if(m.bit<=0){m.bit=0;m.cik=.01}}
 else if(m.cik){m.cik+=dt*1.7;if(m.cik>1.3){G.m=null;G.ara=G.gun===1?2.4:1.7}}
 else{m.kal-=dt*(G.gun===1?.5:1);if(m.kal<=0){for(const u of stok())u.yer='vit';kacti(SOZ.sabir)}}
}
// Aletlerin etkisi: parmaktaki alet takının üstündeyken çalışır
const ucNok=()=>d.alet==='kalem'?[d.x-34,d.y-62]:d.alet==='buyutec'||d.alet==='isik'?[d.x,d.y-64]:[d.x,d.y-34];
const enYakin=(x,y,r)=>{let b=null,k=r;for(const u of hepsi()){const q=Math.hypot(u.x-x,(u.y-y)*1.1)/Math.max(.72,u.o);if(q<k){k=q;b=u}}return b};
// taşı ucun altında olan takı
const tasBul=(x,y,r)=>{let b=null,k=r;for(const u of hepsi()){if(!u.tas||u.x===undefined)continue;const t=TUR[u.tur].t[u.model],q=Math.hypot(u.x+t[0]*u.o-x,u.y+t[1]*u.o-y)/Math.max(.8,u.o);if(q<k){k=q;b=u}}return b};
function aletIsle(dt){
 if(d?.ne==='taki')d.tasT=icinde({x:d.x,y:d.y-20},YR.tas,8)?(d.tasT||0)+dt:0;
 G.yapisan&&d?.alet!=='miknatis'&&(G.yapisan=null);
 if(d?.ne==='kasik'){
  const x=d.x-46,y=d.y-40,ust=x>18&&x<244&&y<PANY+34&&y>TZ-90;d.dok=ust&&G.has>.05;
  if(d.dok){const e=yerde('ter');if(e){e.yer=e===musteriMal()?'tep':'vit'}
   const g=Math.min(G.has,AYAR.kasik*dt);G.has-=g;G.gran+=g;Ses.cal('tane',.075);if(!az&&Math.random()<dt*50)G.par.push({tur:'tane',x:x+rnd(-7,7),y:y+6,vx:rnd(-12,12),vy:rnd(20,60),o:1,b:rnd(2,3.4),r:pick(['#ffd45e','#f3b02f','#ffe9a0'])})}
  return}
 if(d?.ne!=='alet')return;
 const [x,y]=ucNok(),f=G.fis;
 if(d.alet==='kalem'||d.alet==='isik'){
  const u=tasBul(x,y,d.alet==='kalem'?26:40);if(d.hed!==u){d.hed=u;d.sure=0}if(!u)return;d.sure+=dt;
  if(d.alet==='kalem'){if(d.sure>.75&&!d.okudu){d.okudu=u;u.kalem=u.tas==='elmas'&&!u.tasSahte?'elmas':'degil';G.ipuc.kalem=1;yazi(u.kalem==='elmas'?'Gerçek elmas!':'Elmas değil',x,y-46,u.kalem==='elmas'?'#a8f5c8':'#ffb3a0');Ses.cal(u.kalem==='elmas'?'parla':'bip')}}
  else if(d.sure>.9&&!u.isik){u.isik=u.tasSahte?u.tas==='elmas'?'temiz':'kabarcik':u.kalite==='kusurlu'?'catlak':'temiz';G.ipuc.isik=1;Ses.cal('cam')}
 }else if(d.alet==='buyutec'){
  const u=enYakin(x,y,72);if(!u){d.sure=0;return}
  const [a,b]=TUR[u.tur].d[u.model],m=Math.hypot(u.x+a*u.o-x,u.y+b*u.o-y);
  if(u.damga){if(m<26){d.sure=(d.sure||0)+dt;if(d.sure>.22&&!u.okundu){u.okundu=true;Ses.cal('cam')}}else d.sure=0}
  else{d.sure=(d.sure||0)+dt;if(d.sure>1.5&&!u.okundu){u.okundu=true;Ses.cal('cam');yazi('Damga yok',x,y-90)}}
 }else if(d.alet==='miknatis'){
  if(G.yapisan){G.yapisan.x=x;G.yapisan.y=y-34*G.yapisan.o;return}
  const u=enYakin(x,y,56);if(!u){d.sure=0;return}
  if(u.sahte==='celik'){G.yapisan=u;Ses.cal('yapis');yazi('Yapıştı!',x,y-80,'#ffb3a0');if(f?.u===u)f.mik='ceker'}
  else{d.sure=(d.sure||0)+dt;if(d.sure>.5&&u.mikBak!==1){u.mikBak=1;yazi('Çekmedi',x,y-70);Ses.cal('tikla');if(f?.u===u)f.mik='cekmez'}}
 }
}
// Parmak yol aldıkça işleyenler: bezle ovma, taşa sürtme, asit damlatma
function yolIsle(l){
 if(d.ne==='alet'&&d.alet==='bez'){
  const [x,y]=ucNok(),u=enYakin(x,y,60);if(!u||u.kir<=0)return;u.kir=Math.max(0,u.kir-l/AYAR.ovma);Ses.cal('ov',.24);
  if(u.kir<=0){Ses.cal('parla');Bas.ekle('parlat');yazi('Pırıl pırıl!',u.x,u.y-60);sac('altin',u.x,u.y,9,'#fff0b8');G.ipuc.parlat=1}
 }else if(d.ne==='taki'&&acik('mihenk')&&icinde({x:d.x,y:d.y-20},YR.tas,8)){
  if(!(d.tasT>.2))return; // yalnız üstünden geçerken iz bırakmaz
  if(G.iz?.u!==d.u||G.iz.asit)G.iz={u:d.u,l:0,asit:0,at:0};if(G.iz.l<1){G.iz.l=Math.min(1,G.iz.l+l/210);Ses.cal('surt',.19)}
 }else if(d.ne==='asit'&&G.iz&&G.iz.l>.3&&!G.iz.asit&&icinde({x:d.x,y:d.y-20},YR.tas,14)){G.iz.asit=1;G.iz.at=0;Ses.cal(G.iz.u.sahte?'kopur':'damla')}
}
/* ---- kayıt ----
   Yalnız sabah değil, gün ortasında ve akşam da yazılır: her müşteri gelip gidince, gün bitince, uygulama arkaya geçince.
   Tezgâhtaki müşteri de saklanır. Dönünce aynı takıyla yeniden içeri girer, tartılan ve okunan damga durur. */
const KAYIT='bazaar-gold-1',EKRANLAR=['sabah','oyun','aksam','son'];
const GUNLUK=['sira','toplam','gelen','sahteler','ozet','kisiler']; // yalnız gün sürerken ve akşam gerekenler
function sakla(){
 if(!EKRANLAR.includes(G.ekran))return;G.degisti=false;
 const k={ekran:G.ekran,gun:G.gun,para:G.para,itibar:G.itibar,has:G.has+G.gran+(G.pota?G.pota.g:0),vit:G.vit,kimlik,basDeger:G.basDeger,serbestF:G.serbestF,bitti:G.bitti,toptan:G.toptan,ipuc:G.ipuc};
 if(G.ekran==='oyun'||G.ekran==='aksam')for(const a of GUNLUK)k[a]=G[a];
 if(G.ekran==='oyun'&&G.m&&!G.m.bitti)k.m=G.m;
 try{localStorage.setItem(KAYIT,JSON.stringify(k))}catch(_){}
}
function kayitVar(){try{const k=JSON.parse(localStorage.getItem(KAYIT));return k&&(k.gun>1||k.ekran&&k.ekran!=='sabah')&&Array.isArray(k.vit)?k:null}catch(_){return null}}
function devamEt(){
 const k=kayitVar();if(!k)return yeniOyun();
 // eski kayıtta ekran yoktur, gün bilgisi eksikse de sabahtan başlanır
 const gunVar=Array.isArray(k.sira)&&k.ozet&&Array.isArray(k.kisiler)&&k.kisiler.every(a=>KISI[a])&&(!k.m||KISI[k.m.tip]);
 let ekran=EKRANLAR.includes(k.ekran)?k.ekran:'sabah';if((ekran==='oyun'||ekran==='aksam')&&!gunVar)ekran='sabah';
 const m=ekran==='oyun'&&k.m||null;delete k.m;delete k.ekran;
 kimlik=k.kimlik||99;Object.assign(G,{ipuc:{},...k,gran:0,ekran,sn:0,m,fis:null,iz:null,pota:null,yazi:[],par:[],bil:null,dur:false,ara:1,bekle:0,terG:0});d=null;G.yapisan=null;
 for(const u of stok()){u.yer='vit';delete u.x}
 if(m){Object.assign(m,{gir:0,cik:0,bit:0,ofke:0,ruh:0,yaz:0,konan:false,kal:Math.max(m.kal,m.sab*.35)});if(m.u){m.u.yer='tep';delete m.u.x;delete m.u.mikBak}}
}
