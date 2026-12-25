/* ============ BAŞARIMLAR ============ Her birinin üç basamağı var: 14, 18 ve 22 ayar mühür.
   Oyun kaydından ayrı durur, "Yeni oyun" silmez. k: sayaç, b: basamaklar, is: açıklama */
const BASARIM=[
 {k:'alis',ad:'Alıcı',b:[10,50,200],is:n=>n+' takı satın al'},
 {k:'satis',ad:'Vitrin Ustası',b:[10,50,200],is:n=>'Vitrinden '+n+' takı sat'},
 {k:'sahte',ad:'Keskin Göz',b:[1,10,40],is:n=>n+' sahte takı ya da taş yakala'},
 {k:'ayar',ad:'Mihenk Ustası',b:[5,40,150],is:n=>n+' takının ayarını doğru bil'},
 {k:'tam',ad:'Eli Terazi',b:[2,15,60],is:n=>n+' kez gramı tam tuttur'},
 {k:'parlat',ad:'Pırıl Pırıl',b:[5,30,100],is:n=>n+' takıyı bezle parlat'},
 {k:'pazarlik',ad:'Çetin Pazarlık',b:[5,30,100],is:n=>'Pazarlıkla '+n+' anlaşma yap'},
 {k:'adil',ad:'Hakkını Veren',b:[3,20,75],is:n=>n+' takıya tam değerine yakın öde'},
 {k:'gun',ad:'Kepenk',b:[1,10,30],is:n=>n+' gün tamamla'},
 {k:'kusursuz',ad:'Kapıdan Dönen Yok',b:[1,5,20],is:n=>n+' günü müşteri kaçırmadan bitir'},
 {k:'kazanc',ad:'Dolu Kasa',b:[5000,40000,150000],is:n=>'Toplam '+tl(n)+' ₺ satış yap'},
 {k:'itibar',ad:'Çarşının Gözdesi',b:[65,85,100],is:n=>'İtibarını '+n+' yap'}
];
const MUHUR=[14,18,22];
const Bas={top:{},kuyruk:[],t:0,YER:'bazaar-gold-basarim',
 oku(){try{const k=JSON.parse(localStorage.getItem(this.YER)||'{}');for(const b of BASARIM)if(Number.isFinite(k[b.k]))this.top[b.k]=k[b.k]}catch(_){}},
 basamak:b=>b.b.filter(n=>(Bas.top[b.k]||0)>=n).length,
 toplam(){return BASARIM.reduce((t,b)=>t+this.basamak(b),0)},
 yaz(k,v){const b=BASARIM.find(b=>b.k===k),e=this.basamak(b);this.top[k]=v;const y=this.basamak(b);if(y>e)this.kuyruk.push({b,y});try{localStorage.setItem(this.YER,JSON.stringify(this.top))}catch(_){}},
 ekle(k,n=1){this.yaz(k,(this.top[k]||0)+n)},
 enAz(k,v){if(v>(this.top[k]||0))this.yaz(k,v)},
 // kazanılan mühür ekranın üstünde sırayla görünür
 kare(dt){if(!this.kuyruk.length||G.pen||G.ekran==='giris')return;if(!this.t){Ses.cal('parla');Titre.cal('muhur')}this.t+=dt;if(this.t>3.4){this.t=0;this.kuyruk.shift()}}
};
Bas.oku();
// Mühür: t 0 boş, 1-3 ayarı
const MUHURC=[null,['#ffe0c4','#d99a6c','#8f4f2c'],['#fff0b8','#e6b048','#96601a'],['#fff8cc','#ffcb35','#c07a08']];
const ayarMuhru=(x,y,t,o=1)=>hazir('ayarm'+t+'_'+o,x,y,[-32*o,-32*o,64*o,68*o],()=>{g.scale(o,o);const p=new Path2D();for(let i=0;i<36;i++){const a=T*i/36-Math.PI/2,r=i%2?24:27;p[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}p.closePath();
 if(!t){g.setLineDash([5,4]);kontur(elips(0,0,24,24),1.8,'#c4a070');g.setLineDash([]);return}
 const c=MUHURC[t];dusGolge(p,1,3,4,'rgba(60,26,4,.5)');g.fillStyle=capraz(-24,-24,24,24,...c);g.fill(p);icGolge(p,1,1.6,2,'rgba(255,255,255,.7)');kontur(p,1,'#5e3a10');kontur(elips(0,0,19,19),1,'#7a4a14');Y(MUHUR[t-1]+'',0,-3,21,'#4a2608');Y('AYAR',0,11,8.5,'#4a2608')});
/* ---- pencereler: ayarlar ve başarımlar. Giriş, sabah, akşam ve moladan açılır ---- */
const penAc=k=>()=>{Ses.cal('tikla');G.pen=k};
const penKapa=()=>{Ses.cal('tikla');G.pen=null};
function cark(x,y,r=13,c='#ffe9ad'){const p=new Path2D();for(let i=0;i<32;i++){const a=T*(i+.5)/32,k=(i>>1)%2?r*.74:r;p[i?'lineTo':'moveTo'](x+Math.cos(a)*k,y+Math.sin(a)*k)}p.closePath();p.moveTo(x+r*.34,y);p.arc(x,y,r*.34,0,T);g.fillStyle=c;g.fill(p,'evenodd')}
// sabah, akşam ve hafta sonunda sağ üstte, oyundaki mola düğmesinin yerinde
function carkDugme(){plaka(1204,62);cark(1235,US+UH/2,15);BTN.push({x:1198,y:4,w:76,h:66,f:penAc('ayar')})}
function salter(x,y,v){hazir('salter'+(v?1:0),x,y,[-6,-4,100,52],()=>{const p=kutu(0,0,86,40,20);g.fillStyle=pirincD(0,40);g.fill(p);kontur(p,1,'#5e3a10');const q=kutu(3.5,3.5,79,33,16.5);g.fillStyle=v?dikey(0,40,'#0f4a40','#23907a'):dikey(0,40,'#a8957a','#d3c2a4');g.fill(q);icGolge(q,0,3,5,'rgba(0,0,0,.45)');const e=elips(v?64:22,20,14.5,14.5);dusGolge(e,0,2,3,'rgba(0,0,0,.5)');g.fillStyle=capraz(-10,4,90,36,'#fff6d0','#e6b754');g.fill(e);kontur(e,1,'#5e3a10')})}
function ayarCiz(){
 const l=[['Sesler',Ses.acik,v=>Ses.sesAyar(v)],['Müzik',Ses.muzikAcik,v=>Ses.muzikAyar(v)]];if(Titre.var())l.push(['Titreşim',Titre.acik,v=>Titre.ayar(v)]);
 const w=520,not=Titre.var(),h=184+l.length*76+(not?26:0),x=(W-w)/2,y=(H-h)/2;kart(x,y,w,h);Y('Ayarlar',x+w/2,y+48,35,INK);
 l.forEach(([ad,v,f],i)=>{const q=y+84+i*76;if(i)cizgi(`M${x+44},${q}H${x+w-44}`,1,'#d8b98a');Y(ad,x+48,q+38,27,INK,'left');Y(v?'Açık':'Kapalı',x+w-152,q+38,19,v?RK.zumrut2:'#9a7a58','right',700);salter(x+w-136,q+18,v);BTN.push({x:x+30,y:q+2,w:w-60,h:72,f:()=>{f(!v);Ses.cal('tikla')}})});
 if(not)Y('Telefon sessizdeyken oyun da susar.',x+w/2,y+h-106,16.5,'#8a5a24','center',500);
 dugme(x+w/2-110,y+h-84,220,54,'Tamam',penKapa,{b:25});
}
function basarimCiz(){
 const w=1130,h=Math.min(H-28,680),x=(W-w)/2,y=(H-h)/2,n=Bas.toplam();kart(x,y,w,h);
 Y('Başarımlar',x+66,y+43,33,INK,'left');Y(n+' / '+BASARIM.length*3+' mühür',x+w-196,y+44,21,'#8a5a24','right',700);dugme(x+w-176,y+16,144,52,'Tamam',penKapa,{b:23});
 const cw=(w-64)/3,ch=(h-100)/4;
 BASARIM.forEach((b,i)=>{const X=x+32+cw*(i%3),Y0=y+82+ch*(i/3|0),t=Bas.basamak(b),son=t>=3,hd=b.b[Math.min(t,2)],v=Math.min(hd,Math.floor(Bas.top[b.k]||0)),my=Y0+(ch-10)/2;
  hazir(`bash${cw|0}_${ch|0}_${t?1:0}`,X+5,Y0,[-4,-4,cw-2,ch+4],()=>{const p=levhaYol(0,0,cw-10,ch-10,8);g.fillStyle=t?dikey(0,ch,'#fff6da','#f3e0b2'):'rgba(200,170,120,.18)';g.fill(p);kontur(p,1.1,t?'#c79436':'#d8b98a')});
  ayarMuhru(X+47,my,t,ch>120?1.1:1);const tx=X+88,tw=cw-108;
  sigdir(b.ad,tx,my-27,21.5,tw,INK,'left');sigdir(b.is(hd),tx,my-3,17,tw,'#7d5a34','left',500);
  const s=son?'Tamamlandı':tl(v)+' / '+tl(hd);g.font=yaziTipi(15,700);const sw=son?0:g.measureText(s).width+12,bw=tw-sw,q=kutu(tx,my+16,bw,11,5.5);
  if(son)Y(s,tx,my+22,17,RK.zumrut2,'left',700);else{g.fillStyle='#dccaa4';g.fill(q);g.save();g.clip(q);g.fillStyle=RK.zumrut2;g.fillRect(tx,my+16,bw*v/hd,11);g.restore();kontur(q,1,'#7d5a2c');Y(s,tx+tw,my+22,15,'#5d3d24','right',700)}
 });
}
function penCiz(){BTN=[];perde(.6);G.pen==='ayar'?ayarCiz():basarimCiz()}
// Yeni mühür: üst bandın ortasına iner
function muhurHaber(){
 const q=Bas.kuyruk[0];if(!q||!Bas.t||G.pen||G.dur)return;const k=az?1:1-(1-cl(Math.min(Bas.t*3.4,(3.4-Bas.t)*4)))**3,w=400,x=650-w/2,y=lerp(-96,8,k);
 hazir('muhhab',x,y,[-10,-8,w+20,98],()=>{const p=levhaYol(0,0,w,76,12);dusGolge(p,0,6,10,'rgba(0,0,0,.65)');g.fillStyle=pirincD(0,76);g.fill(p);kontur(p,1.1,'#5e3a10');const r=levhaYol(4,4,w-8,68,12);kadife(r,4,4,w-8,68,RK.yakut);kontur(r,1,'#3d0815')});
 ayarMuhru(x+48,y+38,q.y,1);Y('Yeni mühür: '+MUHUR[q.y-1]+' ayar',x+90,y+24,16.5,'#f3cf8a','left',700);sigdir(q.b.ad,x+90,y+51,27,w-110,'#fff3d6','left');
}
