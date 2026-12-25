/* ============ AYARLAR (dengeyi buradan değiştir) ============
   Bütün fiyatlar oyun parasıdır, gerçek altın fiyatıyla ilgisi yoktur. */
const AYAR={
 kasa:3000,itibar:50,has:20,          // başlangıç: para, itibar, eldeki gram altın
 taban:100,                           // 1 gram has altının ilk gün fiyatı
 gunFiyat:[1,1.04,.97,1.12,1.06,1.05,1.09,1.03,1.14,1.1], // ilk on günün fiyatı (tabana göre)
 musteri:[5,6,6,7,7,7,7,8,8,8],       // günlük müşteri sayısı
 sabir:[150,95,90,85,80],             // müşterinin bekleme süresi (saniye)
 sahteOran:[0,0,.4,.3,.35,.2,.2,.3,.3,.25], // satmaya gelenlerin sahte takı getirme oranı
 tasOran:.55,tasSahte:.36,tasKusur:.3, // 6. günden sonra: taşlı takı gelme, taşın sahte ve kusurlu çıkma oranı
 kusurPay:.5,                         // kusurlu taş değerinin ne kadarını tutar
 gramKar:1.06,                        // gram altın satış payı
 kasik:2.1,                           // kaşıktan saniyede dökülen gram
 ovma:900,                            // takıyı parlatmak için bezin gideceği yol
 toptan:1.02,                         // toptancının fiyat payı
 vitrin:8,sonGun:5,sonGun2:10};
// Ayarların has oranı. Damga: takının üstündeki sayı.
const AYARLAR={14:{o:.585,d:'585'},18:{o:.75,d:'750'},22:{o:.916,d:'916'}};
// Tezgâha hangi gün hangi alet gelir
const ALET={buyutec:{ad:'Büyüteç',gun:1},bez:{ad:'Bez',gun:1},mihenk:{ad:'Mihenk taşı',gun:2},miknatis:{ad:'Mıknatıs',gun:3},kalem:{ad:'Elmas kalemi',gun:6},isik:{ad:'Taş ışığı',gun:7}};
// ad, i hâli, "benim" hâli ve gram aralığı. resim: ilk modelin numarası (gorsel/taki-N.webp). d: damganın yeri (takının ortasına göre)
const TUR={
 bilezik:{ad:'bilezik',i:'bileziği',im:'bileziğim',g:[8,19],model:4,resim:0,d:[[-28,30],[0,-23],[0,27],[0,-21]]},
 yuzuk:{ad:'yüzük',i:'yüzüğü',im:'yüzüğüm',g:[2.6,7],model:3,resim:4,d:[[0,37],[2,33],[-18,14]]},
 kolye:{ad:'kolye',i:'kolyeyi',im:'kolyem',g:[5,13],model:3,resim:7,d:[[0,38],[0,21],[0,34]]},
 kupe:{ad:'küpe',i:'küpeyi',im:'küpem',g:[2.2,6],model:3,resim:10,d:[[-26,20],[-24,3],[-24,-3]]},
 kunye:{ad:'künye',i:'künyeyi',im:'künyem',g:[6,13],model:2,resim:13,d:[[0,29],[0,33]]},
 // taşlılar. kr: karat aralığı, t: ana taşın yeri
 tyuzuk:{ad:'yüzük',i:'yüzüğü',im:'yüzüğüm',g:[2.4,5],model:2,resim:15,d:[[6,32],[6,32]],kr:[.4,1.4],t:[[0,-16],[0,-15]]},
 tkolye:{ad:'kolye',i:'kolyeyi',im:'kolyem',g:[4,8],model:1,resim:17,d:[[-38,-8]],kr:[.6,1.5],t:[[0,27]]},
 tkupe:{ad:'küpe',i:'küpeyi',im:'küpem',g:[3,6],model:1,resim:18,d:[[24,30]],kr:[.5,1.2],t:[[-24,9]]},
 bros:{ad:'broş',i:'broşu',im:'broşum',g:[5,9],model:1,resim:19,d:[[-3,28]],kr:[.4,1],t:[[-2,-8]]},
 tbilek:{ad:'bileklik',i:'bilekliği',im:'bilekliğim',g:[8,14],model:1,resim:20,d:[[0,-22]],kr:[.8,1.8],t:[[0,28]]}};
const TASLI=Object.keys(TUR).filter(k=>TUR[k].kr);
// b: bir karatının fiyatı, s: sahtesinin adı, r: koyudan açığa renk basamakları
const TASLAR={
 elmas:{ad:'elmas',b:900,s:'zirkon',r:['#1b2530','#46586a','#8397a8','#bccbd6','#e4eef4','#f9fdff','#ffffff']},
 yakut:{ad:'yakut',b:520,s:'cam taşlı',r:['#2a0008','#5e0016','#a00a2a','#d3183c','#f0405c','#ff93a0','#fff0f0']},
 zumrut:{ad:'zümrüt',b:470,s:'cam taşlı',r:['#001f14','#00432b','#04724a','#12a06b','#46cc94','#a4f0cc','#f2fff9']},
 safir:{ad:'safir',b:420,s:'cam taşlı',r:['#040b2c','#0b1e5e','#17399c','#2b5bd0','#5d8cf0','#a9c8ff','#f4f9ff']}};
// "elmas yüzük", sahte olduğu anlaşılınca "zirkon yüzük". h: ad, i ya da im
const adi=(u,h='ad')=>(u.tas?(u.tasSahte&&u.bilinen?TASLAR[u.tas].s:TASLAR[u.tas].ad)+' ':'')+TUR[u.tur][h];
const olcu=u=>u.tas?grm(u.kr)+' karat':grm(u.gram)+' gram';
const MODEL_SAYI=21;
const tl=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+$)/g,'.'),grm=v=>(Math.round(v*10)/10).toFixed(1).replace('.',',').replace(',0','');
