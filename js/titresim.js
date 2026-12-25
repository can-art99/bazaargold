/* ============ TİTREŞİM ============ Yalnız iPhone uygulamasında çalışır, Safari titreşime izin vermez.
   Adlar ses adlarıyla aynıdır: Ses.cal bir sesi çalarken aynı adlı deseni de buraya yollar, ses kapalıyken de.
   Her vuruş: [başlama sn, süre sn (0 tek tık), güç 0-1, keskinlik 0-1]. ara: iki titreşim arasındaki en az süre. */
const DESEN={
 tikla:{v:[[0,0,.42,.55]]},
 surgu:{v:[[0,0,.28,.8]],ara:.05},                          // teklif çubuğunun dişleri
 al:{v:[[0,0,.35,.35]]},
 koy:{v:[[0,0,.6,.3]]},
 terazi:{v:[[0,0,.75,.35],[.09,0,.35,.3],[.17,0,.2,.3]]},   // kefe iner, salınır
 bip:{v:[[0,0,.4,.95]],uzak:1},                             // terazi okudu
 surt:{v:[[0,.08,.45,.95]],ara:.1},                         // mihenk taşı: sert, pütürlü
 ov:{v:[[0,.12,.2,.05]],ara:.2},                            // bez: yumuşak
 parla:{v:[[0,0,.4,.8],[.09,0,.65,1]]},
 damla:{v:[[0,0,.35,.2]]},
 kopur:{v:[[0,.45,.35,.7]]},
 cam:{v:[[0,0,.5,.9]]},                                     // büyüteç damgayı buldu
 yapis:{v:[[0,0,1,.7],[.05,.1,.5,.4]]},                     // mıknatıs yapıştı
 tane:{v:[[0,0,.22,.75]],ara:.07},                          // altın taneleri dökülürken
 bosalt:{v:[[0,.12,.4,.6]]},
 erit:{v:[[0,0,.6,.2],[.08,.35,.3,.05]]},
 alis:{v:[[0,0,.5,.35],[.1,0,.6,.4]]},
 satis:{v:[[0,0,.4,.5],[.08,0,.5,.6],[.16,0,.7,.7]]},
 olmadi:{v:[[0,0,.6,.15],[.12,0,.6,.15]]},
 kandin:{v:[[0,.22,.8,.1]],uzak:1},                         // kaplama takı alındı
 muhur:{v:[[0,0,.5,.5],[.12,0,.9,.4]],uzak:1}               // başarım
};
const Titre={acik:true,son:{},el:-9,
 var:()=>!!window.webkit?.messageHandlers?.titre,
 cal(k){
  const a=DESEN[k];if(!a||!this.acik||!this.var())return;const t=performance.now()/1000;
  // Parmak değmeden olan şeyler (müşterinin gelmesi, sabrının bitmesi) titretmez
  if(!a.uzak&&!d&&t-this.el>.08||a.ara&&t-(this.son[k]??-9)<a.ara)return;
  this.son[k]=t;try{window.webkit.messageHandlers.titre.postMessage(a.v)}catch(_){}
 },
 ayar(v){this.acik=v;Ses.yazAyar()}
};
for(const o of['pointerdown','pointermove','pointerup'])addEventListener(o,()=>{Titre.el=performance.now()/1000},true);
