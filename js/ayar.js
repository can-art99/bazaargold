/* ============ AYARLAR (dengeyi buradan değiştir) ============
   Bütün fiyatlar oyun parasıdır, gerçek altın fiyatıyla ilgisi yoktur. */
const AYAR={
 kasa:3000,itibar:50,has:20,          // başlangıç: para, itibar, eldeki gram altın
 taban:100,                           // 1 gram has altının ilk gün fiyatı
 gunFiyat:[1,1.04,.97,1.12,1.06],     // ilk beş günün fiyatı (tabana göre)
 musteri:[5,6,6,7,7],                 // günlük müşteri sayısı
 sabir:[150,95,90,85,80],             // müşterinin bekleme süresi (saniye)
 sahteOran:[0,0,.4,.3,.35],           // satmaya gelenlerin sahte takı getirme oranı
 gramKar:1.06,                        // gram altın satış payı
 kasik:2.1,                           // kaşıktan saniyede dökülen gram
 ovma:900,                            // takıyı parlatmak için bezin gideceği yol
 toptan:1.02,                         // toptancının fiyat payı
 vitrin:8,sonGun:5};
// Ayarların has oranı. Damga: takının üstündeki sayı.
const AYARLAR={14:{o:.585,d:'585'},18:{o:.75,d:'750'},22:{o:.916,d:'916'}};
// Tezgâha hangi gün hangi alet gelir
const ALET={buyutec:{ad:'Büyüteç',gun:1},bez:{ad:'Bez',gun:1},mihenk:{ad:'Mihenk taşı',gun:2},miknatis:{ad:'Mıknatıs',gun:3}};
// ad, i hâli, "benim" hâli ve gram aralığı. resim: ilk modelin numarası (gorsel/taki-N.webp). d: damganın yeri (takının ortasına göre)
const TUR={
 bilezik:{ad:'bilezik',i:'bileziği',im:'bileziğim',g:[8,19],model:4,resim:0,d:[[-28,30],[0,-23],[0,27],[0,-21]]},
 yuzuk:{ad:'yüzük',i:'yüzüğü',im:'yüzüğüm',g:[2.6,7],model:3,resim:4,d:[[0,37],[2,33],[-18,14]]},
 kolye:{ad:'kolye',i:'kolyeyi',im:'kolyem',g:[5,13],model:3,resim:7,d:[[0,38],[0,21],[0,34]]},
 kupe:{ad:'küpe',i:'küpeyi',im:'küpem',g:[2.2,6],model:3,resim:10,d:[[-26,20],[-24,3],[-24,-3]]},
 kunye:{ad:'künye',i:'künyeyi',im:'künyem',g:[6,13],model:2,resim:13,d:[[0,29],[0,33]]}};
const MODEL_SAYI=15;
const tl=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+$)/g,'.'),grm=v=>(Math.round(v*10)/10).toFixed(1).replace('.',',').replace(',0','');
