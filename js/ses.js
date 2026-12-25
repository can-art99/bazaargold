/* ============ SES ============ Dosyalar ses/ klasöründe (efektler gerçek kayıtlardan araclar/ses_kayit.py ile, müzik araclar/ses.py ile hazırlanır, kaynaklar ses/KAYNAKLAR.md içinde).
   Bir adın birkaç kaydı varsa her seferinde başkası çalar. */
const SES_SAYI={tikla:3,surgu:4,al:3,koy:3,terazi:2,bip:1,surt:3,ov:4,parla:1,damla:1,kopur:1,cam:1,yapis:1,tane:6,bosalt:1,erit:1,alis:1,satis:1,kapi:1,olmadi:1,soz:4,gun:1,acilis:1};
const SES_DUZEY={efekt:.95,'muzik-atolye':.34,'muzik-carsi':.27,ortam:.42}; // genel düzeyler
const Ses={ac:null,acik:true,muzikAcik:true,buf:{},son:{},sira:{},dongu:{},
 oku(){try{const k=JSON.parse(localStorage.getItem('bazaar-gold-ses')||'{}');this.acik=k.ses!==false;this.muzikAcik=k.muzik!==false;Titre.acik=k.titre!==false}catch(_){}},
 yazAyar(){try{localStorage.setItem('bazaar-gold-ses',JSON.stringify({ses:this.acik,muzik:this.muzikAcik,titre:Titre.acik}))}catch(_){}},
 // iOS sesi ancak dokunuşta ve bir ses çalınınca açar: duyulmayan kısa bir ses çalınır
 devam(){const a=this.ac;if(!a||a.state==='running')return;try{a.resume()?.catch(()=>{});const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(_){}},
 sus(){try{this.ac?.suspend()?.catch(()=>{})}catch(_){}},
 basla(){if(this.ac){this.devam();return}if(this.bozuk)return;try{this.kur()}catch(_){this.ac=null;this.bozuk=true}},
 kur(){
  const A=window.AudioContext||window.webkitAudioContext;if(!A){this.bozuk=true;return}
  const a=this.ac=new A();this.devam();const co=a.createDynamicsCompressor();co.threshold.value=-14;co.ratio.value=3;co.connect(a.destination);
  this.ef=a.createGain();this.ef.gain.value=this.acik?SES_DUZEY.efekt:0;this.ef.connect(co);this.mz=a.createGain();this.mz.connect(co);
  for(const k in SES_SAYI)for(let i=1;i<=SES_SAYI[k];i++){const ad=k+(SES_SAYI[k]>1?i:'');this.getir(ad+'.wav').then(b=>this.buf[ad]=b).catch(()=>console.warn('Ses yüklenemedi: '+ad))}
 },
 getir(d){return fetch('ses/'+d).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((t,h)=>{const s=this.ac.decodeAudioData(b,t,h);s?.then?.(t,h)}))},
 cal(k,ara=0){Titre.cal(k);if(!this.ac||!this.acik)return;const t=this.ac.currentTime;if(ara&&t-(this.son[k]??-9)<ara)return;this.son[k]=t;
  const n=SES_SAYI[k];if(!n)return;let i=1;if(n>1){do i=1+(Math.random()*n|0);while(i===this.sira[k]);this.sira[k]=i}const b=this.buf[n>1?k+i:k];if(!b)return;
  try{const s=this.ac.createBufferSource();s.buffer=b;s.playbackRate.value=k==='bip'||k==='gun'||k==='soz'?1:rnd(.97,1.035);s.connect(this.ef);s.start()}catch(_){}},
 // müzik ve çarşı uğultusu: ekrana göre yumuşak geçiş. Dosyaların iki ucunda yarım saniyelik tekrar vardır, döngü oradan dikişsiz döner
 calsin(ad,v){let q=this.dongu[ad];if(!q){if(!v)return;q=this.dongu[ad]={v:0};this.getir(ad+'.mp3').then(b=>{const s=this.ac.createBufferSource(),w=this.ac.createGain();w.gain.value=0;s.buffer=b;s.loop=true;s.loopStart=.5;s.loopEnd=b.duration-.5;s.connect(w);w.connect(this.mz);s.start(0,.5);q.w=w;q.v=-1}).catch(()=>{})}
  if(q.w&&q.v!==v){q.v=v;q.w.gain.setTargetAtTime(v,this.ac.currentTime,v?.9:.45)}},
 kare(){if(!this.ac)return;const o=G.ekran==='oyun',D=SES_DUZEY,k=G.dur&&!G.pen?.4:1;this.calsin('muzik-atolye',this.muzikAcik&&!o?D['muzik-atolye']*k:0);this.calsin('muzik-carsi',this.muzikAcik&&o?D['muzik-carsi']*k:0);this.calsin('ortam',this.acik?D.ortam*k*(o?1:.55):0)},
 sesAyar(v){this.acik=v;if(this.ef)this.ef.gain.value=v?SES_DUZEY.efekt:0;this.yazAyar()},
 muzikAyar(v){this.muzikAcik=v;this.yazAyar()}
};
Ses.oku();
for(const o of['touchend','click','pointerup','keydown'])addEventListener(o,()=>Ses.basla(),{capture:true,passive:true});
