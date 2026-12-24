/* ============ MÜŞTERİLER ============ Çarşının halkı ve seçkinleri. s: halk ya da lüks. y=0 tezgâh kenarıdır, çene -126'da.
   t: ten, w: yüz yarı eni, j: çene eni, c: çene ucu, goz: iris, kas: kaş, dudak, yas: çizgiler, k: kadın */
const KISI={
 gulizar:{s:'halk',ad:'Gülizar Teyze',t:'#eebf9b',w:35,j:27,c:-124,goz:'#5a3a22',kas:'#8a7466',dudak:'#b8604f',yas:2,k:1},
 dursun:{s:'halk',ad:'Hamal Dursun',t:'#c98a5e',w:35,j:29,c:-122,goz:'#3a2416',kas:'#1f1612',dudak:'#a3604a',yas:1,kk:1},
 veysel:{s:'halk',ad:'Çaycı Veysel',t:'#e0a980',w:31,j:20,c:-126,goz:'#4a3018',kas:'#2a1c16',dudak:'#b8705a',yas:0},
 nejat:{s:'halk',ad:'Nejat Hoca',t:'#efc5a4',w:32,j:22,c:-124,goz:'#5a7486',kas:'#b8b0a6',dudak:'#b8705f',yas:2},
 zeliha:{s:'halk',ad:'Zeliha',t:'#f3cba8',w:31,j:18,c:-127,goz:'#4f6a3a',kas:'#6b3f24',dudak:'#c8604f',yas:0,k:1,cil:1},
 bayram:{s:'halk',ad:'Taksici Bayram',t:'#dba077',w:36,j:30,c:-122,goz:'#3f2a1a',kas:'#5a5048',dudak:'#a8604f',yas:1,kk:1},
 sureyya:{s:'luks',ad:'Süreyya Hanım',t:'#f6d5bd',w:31,j:19,c:-126,goz:'#3f6a78',kas:'#8f8078',dudak:'#a81f38',yas:1,k:1,far:'#7a6a9a'},
 selim:{s:'luks',ad:'Selim Bey',t:'#dda67e',w:32,j:25,c:-123,goz:'#3a2a1c',kas:'#1d1512',dudak:'#a8685a',yas:0},
 leyla:{s:'luks',ad:'Leyla',t:'#eab994',w:30.5,j:17,c:-127,goz:'#3a2416',kas:'#1a1212',dudak:'#b3203a',yas:0,k:1,far:'#a8704a'},
 feyyaz:{s:'luks',ad:'Antikacı Feyyaz',t:'#f0c6a6',w:31,j:20,c:-124,goz:'#54708a',kas:'#dcd6cc',dudak:'#b06a5c',yas:2}};
const KISILER=Object.keys(KISI);
const KK=[-160,-292,320,376]; // hazır resmin kutusu
/* ---- yardımcılar ---- */
const yuzYol=k=>{const{w,j,c}=k;return P2(`M${-w},-184C${-w-1},-233 ${w+1},-233 ${w},-184C${w+.6},-166 ${w-1},-153 ${j+1},-140C${j-2},-131 ${j*.52},${c} 0,${c}C${-j*.52},${c} ${-j+2},-131 ${-j-1},-140C${-w+1},-153 ${-w-.6},-166 ${-w},-184Z`)};
const gd=(p,c,d=9,a=.4,i=.3)=>boya(p,c,{d,a,i,w:1.4}); // giysi parçası
const kivrim=(l,c='rgba(20,6,0,.26)',w=2.4)=>{for(const s of l){g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.stroke(P2(s))}};
const ici=(p,f)=>{g.save();g.clip(p);f();g.restore()};
// saç: koyudan açığa geçiş ve tel tel çizgiler. tel: kılavuz çizgiler, her biri n kez kaydırılarak çizilir
function sacla(p,c,tel=[],n=7,yay=2.2,o={}){
 g.fillStyle=o.dolgu||dikey(-240,-120,mix(c,'#ffffff',.16),c,mix(c,'#000000',.32));g.fill(p);
 ici(p,()=>{let s=5;const u=()=>(s=(s*16807)%2147483647)/2147483647;for(const t of tel){const q=P2(t);for(let i=0;i<n;i++){g.save();g.translate((i-n/2)*yay+u(),u()*2);g.lineWidth=.7+u()*1.1;g.strokeStyle=i%3?sf(mix(c,'#000000',.5),.34):sf(mix(c,'#ffffff',.55),.42);g.stroke(q);g.restore()}}});
 icGolge(p,-2.4,-3,6,'rgba(10,2,0,.34)');kontur(p,1.3,mix(c,'#0c0402',.6))}
const inci=(x,y,r=3.4,c='#fbf4ea')=>{const q=g.createRadialGradient(x-r*.35,y-r*.4,.2,x,y,r);q.addColorStop(0,'#ffffff');q.addColorStop(.45,c);q.addColorStop(1,mix(c,'#6b4f5a',.5));E(x,y,r,r,q);kontur(elips(x,y,r,r),.6,'#8a6f64')};
const altinP=(p,w=1)=>{g.fillStyle=capraz(-60,-260,60,20,'#fff0b0','#e0a83e','#a86c1c','#f0c65c','#a86c1c');g.fill(p);kontur(p,w,'#6b3f0a')};
const altinCizgi=(d,w=2.4)=>{cizgi(d,w+1.3,'#6b3f0a');cizgi(d,w,'#e3ad42');cizgi(d,w*.35,'#fff1b8')};
const dugmeK=(x,y,c='#d8a340',r=3.2)=>{percinRenk(x,y,r,c)};
const percinRenk=(x,y,r,c)=>{const q=g.createRadialGradient(x-r*.4,y-r*.4,.2,x,y,r);q.addColorStop(0,mix(c,'#ffffff',.7));q.addColorStop(.6,c);q.addColorStop(1,mix(c,'#000000',.5));E(x,y,r,r,q);kontur(elips(x,y,r,r),.7,mix(c,'#000000',.65))};
// el: bir şeyi kavramış yumruk. yon 1 sağa, -1 sola bakar
function el(x,y,t,yon=1,a=0,o=1){g.save();g.translate(x,y);g.rotate(a);g.scale(yon*o,o);const kt=mix(t,'#6b2414',.55),pa=(X,Y0,w,h,q,c)=>{g.save();g.translate(X,Y0);g.rotate(q);const p=kutu(-w/2,-h/2,w,h,h/2);g.fillStyle=dikey(-h/2,h/2,mix(c,'#fff2e0',.28),c,mix(c,'#7a2f1c',.32));g.fill(p);kontur(p,1.1,kt);g.restore()};
 const s=P2('M-15,-8C-10,-15 4,-15 8,-10L9,11C2,16 -9,15 -15,9Z');g.fillStyle=capraz(-14,-14,8,14,mix(t,'#fff2e0',.22),t,mix(t,'#7a2f1c',.3));g.fill(s);kontur(s,1.2,kt);
 for(let i=0;i<4;i++)pa(6-(i===3?1.4:i===0?.6:0),-8.6+i*5.7,17-(i===3?3:0),6.4,.04*(i-1),t);pa(0,-11.6,17,6.6,.42,mix(t,'#fff2e0',.06));g.restore()}
/* ---- baş: ten, kulak, burun, yaş çizgileri ---- */
function boyun(k,x=13,alt=-88){const t=k.t,p=P2(`M${-x},-142L${-x-1},-108Q${-x-3},-98 ${-x-12},${alt}Q0,${alt+22} ${x+12},${alt}Q${x+3},-98 ${x+1},-108L${x},-142Z`);g.fillStyle=mix(t,'#a8543a',.16);g.fill(p);ici(p,()=>{const q=g.createLinearGradient(0,-134,0,-98);q.addColorStop(0,sf(mix(t,'#5a1c10',.62),.75));q.addColorStop(1,sf(mix(t,'#5a1c10',.62),0));g.fillStyle=q;g.fillRect(-50,-140,100,60)});kontur(p,1.2,mix(t,'#4a1a0c',.6))}
function bas(k,o={}){
 const{t,w,yas}=k,gol=mix(t,'#8f3a24',.42),cz=mix(t,'#5a1f10',.6),p=yuzYol(k);
 if(!o.kulaksiz)for(const s of[-1,1]){const e=P2(`M${s*(w-2)},-186C${s*(w+9)},-192 ${s*(w+10)},-172 ${s*(w+5)},-162C${s*(w+2)},-158 ${s*(w-3)},-160 ${s*(w-3)},-164Z`);g.fillStyle=mix(t,'#c05a40',.18);g.fill(e);kontur(e,1.2,cz);cizgi(`M${s*(w+4)},-182C${s*(w+7)},-178 ${s*(w+4)},-172 ${s*(w+1)},-170`,1,cz)}
 g.fillStyle=t;g.fill(p);ici(p,()=>{
  let q=g.createRadialGradient(-10,-196,4,-4,-178,62);q.addColorStop(0,sf(mix(t,'#fff6e4',.62),.8));q.addColorStop(.5,sf(t,0));q.addColorStop(1,sf(gol,.85));g.fillStyle=q;g.fillRect(-60,-240,120,130);
  // sağ yanak gölgesi ve allık
  g.fillStyle=(()=>{const q=g.createLinearGradient(w*.35,0,w+2,0);q.addColorStop(0,sf(gol,0));q.addColorStop(1,sf(gol,.62));return q})();g.fillRect(0,-240,60,130);
  for(const s of[-1,1]){q=g.createRadialGradient(s*w*.62,-159,1,s*w*.62,-159,14);q.addColorStop(0,`rgba(214,84,64,${k.k?.34:.24})`);q.addColorStop(1,'rgba(214,84,64,0)');g.fillStyle=q;g.fillRect(-60,-190,120,60)
   // göz çukuru
   q=g.createRadialGradient(s*14.5,-179,2,s*14.5,-179,14);q.addColorStop(0,sf(k.far||gol,k.far?.55:.34));q.addColorStop(1,sf(k.far||gol,0));g.fillStyle=q;g.fillRect(-60,-200,120,40)}});
 // burun
 const kb=k.kk?1.25:k.k?.86:1;g.save();g.translate(0,-157);g.scale(kb,1);g.fillStyle=sf(gol,.42);g.fill(P2('M3,-19C5,-10 9,-5 9,-1C9,3 5,5 0,5C3,1 2,-9 3,-19Z'));g.fillStyle='rgba(255,246,228,.5)';g.fill(P2('M-1.6,-18C-1,-10 -2.6,-5 -2,-1.4C0,-2 1,-8 .6,-18Z'));E(-1,-1.4,2.6,2,'rgba(255,248,232,.55)');cizgi('M-7.6,-1C-9.4,3 -5,5.4 -3,3.4M7.6,-1C9.4,3 5,5.4 3,3.4M-3,3.6Q0,6 3,3.6',1.35,cz);cizgi('M4.4,-17C5,-11 6.4,-7 7.6,-3',1,sf(cz,.5));g.restore();
 if(yas){const c=sf(cz,.5);cizgi(`M-11,-155C-15,-150 -16,-145 -15,-141M11,-155C15,-150 16,-145 15,-141`,1.1,c);if(yas>1){cizgi(`M-24,-172l-6,-2M-24,-169l-6,2M24,-172l6,-2M24,-169l6,2M-20,-167Q-14,-164 -9,-167M20,-167Q14,-164 9,-167`,.9,c);cizgi('M-14,-206Q0,-209 14,-206M-11,-200Q0,-203 11,-200',.9,sf(cz,.36))}}
 if(k.cil)for(const[x,y]of[[-15,-161],[-19,-158],[-11,-158],[-16,-155],[14,-161],[18,-158],[10,-157],[15,-155],[-4,-161],[5,-161]])E(x,y,.9,.8,'rgba(160,84,44,.55)');
 kontur(p,1.4,cz)}
const cizgili=(p,c,a=9,w=3,aci=0)=>ici(p,()=>{g.rotate(aci);g.fillStyle=c;for(let x=-200;x<200;x+=a)g.fillRect(x,-300,w,520)});
const kareli=(p,c1,c2,a=14)=>ici(p,()=>{g.globalAlpha=.55;g.fillStyle=c1;for(let x=-200;x<200;x+=a)g.fillRect(x,-300,a*.42,520);for(let y=-300;y<200;y+=a)g.fillRect(-200,y,400,a*.42);g.globalAlpha=.7;g.fillStyle=c2;for(let x=-200;x<200;x+=a)g.fillRect(x+a*.68,-300,1.2,520);for(let y=-300;y<200;y+=a)g.fillRect(-200,y+a*.68,400,1.2)});
const benek=(p,f,a=17)=>ici(p,()=>{for(let r=0,y=-250;y<90;y+=a*.8,r++)for(let x=-150+(r%2?a/2:0);x<150;x+=a){g.save();g.translate(x,y);f(r);g.restore()}});
const ufakCicek=(c1,c2,r=3)=>{for(let i=0;i<5;i++){const a=T*i/5;E(Math.cos(a)*r*.62,Math.sin(a)*r*.62,r*.5,r*.5,c1)}E(0,0,r*.36,r*.36,c2)};
/* ---- kişiler: arka saç, gövde, baş, ön saç, takı ---- */
const GIY={
 gulizar(k){
  const b=P2('M-98,80C-104,10 -100,-52 -66,-78C-44,-92 -26,-94 -20,-98L20,-98C26,-94 44,-92 66,-78C100,-52 104,10 98,80Z');gd(b,'#5b7f8f');benek(b,r=>ufakCicek(r%2?'#f6e6c8':'#e58a5a','#c4452f',3.4),15);kivrim(['M-30,-60C-26,-20 -34,30 -28,80','M30,-60C26,-20 34,30 28,80']);
  // örgü hırka
  for(const s of[-1,1]){const h=P2(`M${s*100},80C${s*106},10 ${s*102},-54 ${s*66},-80C${s*50},-90 ${s*36},-92 ${s*30},-94C${s*22},-60 ${s*16},0 ${s*20},80Z`);gd(h,'#8f2b3f',10);ici(h,()=>{for(let x=-110;x<112;x+=7)for(let y=-100;y<84;y+=6)cizgi(`M${x},${y}l3.2,4 3.2,-4`,1.1,'rgba(255,190,190,.20)')});cizgi(`M${s*30},-93C${s*22},-60 ${s*16},0 ${s*20},80`,6.5,'#6d1a2e');cizgi(`M${s*30},-93C${s*22},-60 ${s*16},0 ${s*20},80`,4.6,'#a8374f')}
  kivrim(['M-70,-46C-62,-20 -68,10 -64,60','M70,-46C62,-20 68,10 64,60'],'rgba(40,0,10,.5)',2.2);for(const y of[-40,-8,24])dugmeK(15,y,'#e9dcc0',3.4);
  boyun(k,13,-92);bas(k,{kulaksiz:1});
  // yazma: oyalı başörtüsü
  const y=P2('M-41,-150C-52,-214 -36,-246 0,-246C36,-246 52,-214 41,-150C38,-132 26,-116 10,-106L26,-74C10,-66 -12,-66 -28,-76L-10,-106C-26,-116 -38,-132 -41,-150ZM-33,-160C-32,-136 -16,-120 0,-120C16,-120 32,-136 33,-160C36,-200 20,-219 0,-219C-20,-219 -36,-200 -33,-160Z');
  dusGolge(P2('M-30,-168C-30,-206 -18,-216 0,-216C18,-216 30,-206 30,-168'),0,0,1,'rgba(0,0,0,0)');g.fillStyle=dikey(-246,-70,'#f3c75c','#e0a02e','#b87418');g.fill(y,'evenodd');g.save();g.clip(y,'evenodd');for(let r=0,Y0=-244;Y0<-64;Y0+=15,r++)for(let x=-54+(r%2?9:0);x<56;x+=18){g.save();g.translate(x,Y0);ufakCicek(r%2?'#b3263a':'#fff4dc',r%2?'#fff0c0':'#2f7a6a',4);g.restore()}g.restore();kontur(y,1.4,'#6b3f0a');
  kivrim(['M-38,-190C-44,-170 -40,-140 -24,-120','M38,-190C44,-170 40,-140 24,-120','M-8,-104C-14,-92 -20,-82 -26,-78','M8,-104C14,-94 20,-82 24,-76'],'rgba(90,44,0,.4)',1.8);
  for(let i=0;i<=22;i++){const a=Math.PI*(1.13-1.26*i/22),X=Math.cos(a)*34.5,Y0=-176-Math.sin(a)*43;E(X,Y0,2.3,2.3,'#fffaf0');kontur(elips(X,Y0,2.3,2.3),.7,'#a8683a')}
  altinCizgi('M-24,-62Q0,-44 24,-62',2.2);altinP(elips(0,-50,6.5,6.5),1);
  // pazar filesi
  cizgi('M-86,-62C-96,-20 -92,30 -88,80',5,'#5a3a1c');cizgi('M-86,-62C-96,-20 -92,30 -88,80',3,'#c79a5c')},
 dursun(k){
  const b=P2('M-112,80C-116,4 -112,-58 -76,-80C-52,-94 -30,-96 -22,-102L22,-102C30,-96 52,-94 76,-80C112,-58 116,4 112,80Z');gd(b,'#e6dcc6',11);cizgili(b,'rgba(60,84,120,.55)',11,2.6);kivrim(['M-78,-50C-70,-10 -80,30 -74,80','M78,-50C70,-10 80,30 74,80','M-92,-10q16,8 24,2']);
  boyun(k,17,-90);cizgi('M-20,-94C-14,-78 14,-78 20,-94',5,'#cfc3aa');cizgi('M0,-80V-40',1.6,'#8a7a62');for(const y of[-70,-54])dugmeK(0,y,'#f4ecdc',2.2);
  for(const s of[-1,1]){const y=P2(`M${s*70},80C${s*74},10 ${s*76},-50 ${s*54},-86L${s*30},-95C${s*26},-60 ${s*10},-36 ${s*4},-22L${s*5},80Z`);gd(y,'#4a4036',9);kivrim([`M${s*30},-90C${s*28},-60 ${s*14},-34 ${s*6},-20`],'rgba(255,230,190,.20)',1.6);const c=P2(`M${s*22},14h${s*32}v5h${-s*32}Z`);gd(c,'#3a3128',2)}
  for(const y of[-6,22,50])dugmeK(3,y,'#8a6a3a',3.4);altinCizgi('M10,24C24,40 36,36 44,20',1.7);
  bas(k);ici(yuzYol(k),()=>{let s=9;const u=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<420;i++){const x=u()*70-35,y=-152+u()*30;if(y<-146&&Math.abs(x)<20)continue;E(x,y,.6,.7,'rgba(30,20,16,.42)')}});
  sacla(P2('M-37,-176C-41,-196 -38,-210 -34,-214L-29,-196L-31,-172ZM37,-176C41,-196 38,-210 34,-214L29,-196L31,-172Z'),'#2a1d18');
  sacla(P2('M0,-150C-8,-155 -20,-153 -25,-144C-29,-138 -33,-139 -34,-142C-34,-132 -24,-131 -16,-136C-8,-139 -4,-141 0,-141C4,-141 8,-139 16,-136C24,-131 34,-132 34,-142C33,-139 29,-138 25,-144C20,-153 8,-155 0,-150Z'),'#241814',['M0,-150C-10,-150 -22,-146 -32,-138','M0,-150C10,-150 22,-146 32,-138'],5,1.4);
  // kasket
  const s=P2('M-42,-202C-50,-232 -28,-252 4,-250C34,-250 50,-232 43,-203C24,-214 -22,-214 -42,-202Z');gd(s,'#6b6458',8);kareli(s,'#544d42','#a89a80',11);kontur(s,1.4,'#241d16');const v=P2('M-43,-203C-26,-216 26,-216 43,-203C46,-196 40,-192 34,-194C14,-203 -14,-203 -34,-194C-40,-192 -46,-196 -43,-203Z');gd(v,'#4a443a',4);dugmeK(2,-250,'#544d42',3.4);
  // omuzdaki urgan ve onu tutan el
  const u='M-62,-84C-40,-50 -30,0 -34,80';cizgi(u,15,'#4a2f12');cizgi(u,12.4,'#c99c5a');g.save();g.setLineDash([2.5,6]);cizgi(u,12,'rgba(90,54,16,.55)');g.restore();const u2='M-78,-74C-60,-36 -54,10 -58,80';cizgi(u2,14,'#4a2f12');cizgi(u2,11.4,'#b98a4a');g.save();g.setLineDash([2.5,6]);cizgi(u2,11,'rgba(90,54,16,.55)');g.restore();
  g.save();g.translate(0,-36);const kol=P2('M-116,130C-118,40 -108,-2 -84,-14L-58,-4C-70,18 -74,46 -72,130Z');gd(kol,'#e6dcc6',8);cizgili(kol,'rgba(60,84,120,.5)',11,2.6,.3);el(-46,-16,k.t,1,-.5,1.12);g.restore();},
 veysel(k){
  const b=P2('M-82,80C-88,16 -86,-46 -58,-74C-42,-88 -24,-92 -18,-98L18,-98C24,-92 42,-88 58,-74C86,-46 88,16 82,80Z');gd(b,'#d9e2dc');kareli(b,'#3f8f86','#a8322f',17);kontur(b,1.4,'#26443f');boyun(k,12,-86);
  for(const s of[-1,1]){const y=P2(`M${s*12},-102L${s*28},-95L${s*20},-66L${s*2},-80Z`);gd(y,'#e6ece6',3);kareli(y,'#3f8f86','#a8322f',17);kontur(y,1.2,'#26443f')}
  const o=P2('M-46,80L-44,-34Q0,-22 44,-34L46,80Z');gd(o,'#a8263f',7);cizgi('M-44,-34C-40,-60 -30,-84 -22,-94M44,-34C40,-60 30,-84 22,-94',5,'#6b1127');cizgi('M-44,-34C-40,-60 -30,-84 -22,-94M44,-34C40,-60 30,-84 22,-94',3.4,'#b8324c');g.save();g.translate(0,2);g.scale(.9,.9);cizgi('M-8,-12C-10,-2 -6,2 -7,10H7C6,2 10,-2 8,-12Z',2,'#ffe2b0');cizgi('M-12,13H12',2,'#ffe2b0');g.restore();
  bas(k);
  sacla(P2('M-33,-172C-42,-190 -46,-214 -34,-226C-32,-242 -14,-248 -4,-243C8,-252 28,-246 32,-232C46,-226 46,-196 34,-172C34,-186 30,-196 24,-200C12,-206 -8,-206 -20,-200C-28,-196 -32,-186 -33,-172Z'),'#3a241a',[],0);
  {let s=3;const u=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const a=Math.PI*(1.05-1.1*u()),r=.62+u()*.42,X=Math.cos(a)*38*r,Y0=-200-Math.sin(a)*42*r;if(Y0>-202&&Math.abs(X)<26)continue;cizgi(`M${X-5},${Y0}q1,-7 7,-5q5,3 0,7q-4,1 -4,-3`,1.3,i%3?'#1f120c':'#7a5038')}}
  g.save();g.translate(-2,-58);
  // askılı çay tepsisi
  const tx=74,ty=20;const kol=P2('M56,84C86,78 102,36 93,-2L70,-4C72,18 66,34 46,42Z');gd(kol,'#d9e2dc',7);kareli(kol,'#3f8f86','#a8322f',17);kontur(kol,1.4,'#26443f');
  for(const s of[-1,0,1])cizgi(`M${tx+8},-24L${tx+s*36},${ty+22}`,1.8,'#c99a45');altinP(elips(tx+8,-27,5,5),1);el(tx+6,-10,k.t,-1,.3,.9);
  const tp=elips(tx,ty+26,44,11);dusGolge(tp,0,4,6);g.fillStyle=yatay(tx-44,tx+44,'#8d9298','#f4f7f8','#a9afb4','#e4e9eb','#7d8389');g.fill(tp);kontur(tp,1.3,'#4a4f55');
  for(const[X,Y0]of[[tx-22,ty+22],[tx+2,ty+27],[tx+24,ty+22]]){E(X,Y0+3,10,3.4,'#fff');kontur(elips(X,Y0+3,10,3.4),.9,RK.yakut);const c=P2(`M${X-6},${Y0-21}C${X-6.6},${Y0-13} ${X-3.6},${Y0-11} ${X-4.6},${Y0-6}C${X-6.6},${Y0-2} ${X-5},${Y0+2} ${X},${Y0+2}C${X+5},${Y0+2} ${X+6.6},${Y0-2} ${X+4.6},${Y0-6}C${X+3.6},${Y0-11} ${X+6.6},${Y0-13} ${X+6},${Y0-21}Z`);g.fillStyle=dikey(Y0-21,Y0+2,'rgba(255,255,255,.75)','#d8601c','#8f2408');g.fill(c);kontur(c,.9,'#6b2a14');cizgi(`M${X-3},${Y0-16}v13`,1.1,'rgba(255,255,255,.75)')};g.restore()},
 nejat(k){
  const b=P2('M-88,80C-94,14 -92,-48 -62,-76C-44,-90 -26,-94 -19,-100L19,-100C26,-94 44,-90 62,-76C92,-48 94,14 88,80Z');gd(b,'#8a7350',11);ici(b,()=>{let s=3;const u=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<900;i++){const x=u()*200-100,y=u()*190-105;cizgi(`M${x},${y}l2,2.6`,1,u()<.5?'rgba(50,30,8,.35)':'rgba(255,230,180,.3)')}});
  const yl=P2('M-34,-92L0,-14L34,-92L18,-101L-18,-101Z');gd(yl,'#fbf7ee',4);boyun(k,12,-90);const g1=P2('M-19,-102L-28,-92L-9,-70L0,-84ZM19,-102L28,-92L9,-70L0,-84Z');gd(g1,'#ffffff',2.4,.28);
  const kr=P2('M-6,-84L6,-84L9,-20L0,-6L-9,-20Z');gd(kr,'#2f6a5c',4);cizgili(kr,'#e0b04a',9,2,.7);kontur(kr,1.2,'#123a30');
  const yk=P2('M-34,-90C-30,-50 -14,-22 0,-12C14,-22 30,-50 34,-90L42,-86C46,-20 42,40 40,80H-40C-42,40 -46,-20 -42,-86Z');gd(yk,'#a8443a',7);ici(yk,()=>{for(let y=-80;y<84;y+=11)for(let x=-48;x<52;x+=14){g.fillStyle='rgba(255,226,170,.5)';g.fill(P2(`M${x},${y}l4,-4 4,4 -4,4Z`))}});kontur(yk,1.3,'#4a1610');
  for(const s of[-1,1]){const y=P2(`M${s*62},-76C${s*48},-88 ${s*36},-91 ${s*32},-94C${s*38},-40 ${s*26},20 ${s*30},80H${s*88}C${s*94},14 ${s*92},-48 ${s*62},-76Z`);gd(y,'#8a7350',9);const r=P2(`M${s*31},-95L${s*50},-86L${s*56},-50L${s*44},-46L${s*47},-36L${s*30},20C${s*34},-30 ${s*36},-60 ${s*31},-95Z`);gd(r,'#9a825c',4)}
  kivrim(['M-66,-46C-58,-20 -64,10 -60,60','M66,-46C58,-20 64,10 60,60'],'rgba(40,22,4,.5)',2.2);const dr=P2('M60,-10C70,-14 80,-12 84,-6L82,8C74,2 66,2 60,6Z');gd(dr,'#6b4a24',3);
  bas(k);
  sacla(P2('M-33,-163C-45,-168 -45,-192 -37,-203C-32,-203 -30,-190 -30,-176ZM33,-163C45,-168 45,-192 37,-203C32,-203 30,-190 30,-176Z'),'#d9d4ca',['M-36,-212C-40,-196 -38,-180 -34,-168','M36,-212C40,-196 38,-180 34,-168'],5,1.6);
  sacla(P2('M-35,-200C-33,-226 -8,-240 10,-237C28,-234 37,-218 35,-200C30,-212 22,-219 8,-222C-8,-225 -26,-216 -35,-200Z'),'#e2ddd4',['M-32,-208C-20,-226 6,-232 32,-210'],8,.4);
  sacla(P2('M0,-149C-7,-153 -16,-151 -20,-143C-13,-139 -6,-141 0,-144C6,-141 13,-139 20,-143C16,-151 7,-153 0,-149Z'),'#d6d0c6',['M0,-149C-8,-150 -14,-147 -19,-143','M0,-149C8,-150 14,-147 19,-143'],4,1.2)},
 zeliha(k){
  sacla(P2('M-35,-160C-48,-214 -24,-242 0,-242C26,-242 48,-214 36,-160C44,-130 42,-110 34,-98L-34,-98C-42,-112 -42,-134 -35,-160Z'),'#7a4526',['M-34,-200C-40,-170 -38,-130 -34,-100','M34,-200C40,-170 38,-130 34,-100'],9,1.8);
  const b=P2('M-80,80C-86,14 -82,-48 -56,-74C-40,-88 -22,-92 -17,-98L17,-98C22,-92 40,-88 56,-74C82,-48 86,14 80,80Z');gd(b,'#f7e8d4');benek(b,r=>ufakCicek(r%2?'#d8604f':'#4f8f7a','#f3c04a',3),16);boyun(k,11,-84);
  for(const s of[-1,1]){const c=P2(`M${s*84},80C${s*90},14 ${s*86},-50 ${s*56},-76C${s*44},-85 ${s*32},-89 ${s*26},-92C${s*30},-40 ${s*22},20 ${s*24},80Z`);gd(c,'#4f7396',9);const y=P2(`M${s*26},-94L${s*46},-84L${s*44},-54L${s*22},-62Z`);gd(y,'#6b8fb0',4);g.save();g.setLineDash([3,2.6]);cizgi(`M${s*28},-60C${s*30},-20 ${s*26},30 ${s*28},80M${s*58},-70C${s*70},-40 ${s*72},20 ${s*70},80M${s*36},-14H${s*62}`,1.2,'#e0b04a');g.restore();const cp=P2(`M${s*36},-18h${s*28}l${s*-2},8 ${s*-12},6 ${s*-12},-6Z`);gd(cp,'#5a80a4',3);dugmeK(s*50,-11,'#c99a45',2.2)}
  kivrim(['M-62,-46C-54,-20 -60,10 -56,60','M62,-46C54,-20 60,10 56,60'],'rgba(8,24,44,.5)',2.2);bas(k);altinCizgi('M-15,-88Q0,-66 15,-88',1.6);altinP(P2('M0,-72C-5,-79 -9,-72 0,-63C9,-72 5,-79 0,-72Z'),.9);
  sacla(P2('M-33,-166C-46,-206 -26,-242 2,-242C30,-242 46,-206 34,-166C34,-186 28,-204 8,-216C-2,-202 -30,-200 -33,-166Z'),'#8a5230',['M8,-238C-10,-230 -28,-208 -34,-176','M8,-238C24,-228 34,-206 35,-176'],8,1.7);
  // omuzdan inen örgü
  for(let i=0;i<8;i++){const x=34+Math.sin(i*.5)*4,y=-112+i*15,o=1-i*.05;for(const s of[-1,1]){sacla(P2(`M${x},${y-6}C${x+s*13*o},${y-8} ${x+s*13*o},${y+7} ${x+s*2},${y+11}C${x-s*4},${y+4} ${x-s*3},${y-2} ${x},${y-6}Z`),s>0?'#7a4526':'#8f5532',[`M${x},${y-4}C${x+s*9},${y-4} ${x+s*8},${y+5} ${x+s*2},${y+9}`],3,1.4)}}
  gd(P2('M30,8h13l2,7h-17Z'),'#c4452f',3);sacla(P2('M31,15C28,28 32,38 37,44C42,38 46,28 43,15Z'),'#8f5532',['M37,16C36,26 37,34 37,42'],5,2);
  for(const s of[-1,1])altinP(elips(s*33,-158,2.6,2.6),.8)},
 bayram(k){
  const b=P2('M-108,80C-112,8 -108,-56 -72,-80C-50,-93 -28,-96 -22,-101L22,-101C28,-96 50,-93 72,-80C108,-56 112,8 108,80Z');gd(b,'#e8e0d0',11);kareli(b,'#a8683a','#3f3a34',20);kontur(b,1.4,'#4a3420');boyun(k,18,-90);
  for(const s of[-1,1]){const y=P2(`M${s*14},-104L${s*34},-96L${s*28},-62L${s*3},-80Z`);gd(y,'#efe8da',4);kareli(y,'#a8683a','#3f3a34',20);kontur(y,1.2,'#4a3420')}
  for(const s of[-1,1]){const y=P2(`M${s*72},80C${s*76},10 ${s*78},-52 ${s*58},-86L${s*34},-94C${s*32},-54 ${s*18},-26 ${s*8},-12L${s*8},80Z`);gd(y,'#5a3722',10,.5,.5);kivrim([`M${s*54},-70C${s*50},-30 ${s*56},20 ${s*50},76`,`M${s*30},-40C${s*34},0 ${s*28},40 ${s*32},78`],'rgba(255,210,160,.16)',2);const c=P2(`M${s*22},16L${s*56},10L${s*57},16L${s*22},22Z`);gd(c,'#3f2414',2)}
  cizgi('M0,-80V80',1.4,'#6b5a44');for(const y of[-52,-24])dugmeK(0,y,'#f4ecdc',2.6);
  kivrim(['M-84,-46C-76,-20 -82,10 -78,60','M84,-46C76,-20 82,10 78,60'],'rgba(70,40,14,.4)',2.2);bas(k);
  sacla(P2('M-35,-163C-47,-169 -46,-190 -39,-200C-33,-200 -32,-186 -32,-172ZM35,-163C47,-169 46,-190 39,-200C33,-200 32,-186 32,-172Z'),'#7a726a',['M-38,-202C-41,-190 -38,-178 -35,-170','M38,-202C41,-190 38,-178 35,-170'],4,1.6);
  isikHale(-10,-219,16,'255,250,236',.55);
  sacla(P2('M0,-150C-9,-155 -24,-152 -28,-140C-30,-130 -26,-124 -22,-122C-20,-130 -18,-137 -13,-138C-6,-139 6,-139 13,-138C18,-137 20,-130 22,-122C26,-124 30,-130 28,-140C24,-152 9,-155 0,-150Z'),'#6b635b',['M0,-150C-12,-150 -22,-146 -26,-128','M0,-150C12,-150 22,-146 26,-128'],5,1.4);
  // alnına kaldırılmış gözlük
  for(const s of[-1,1]){const c=P2(`M${s*4},-224C${s*10},-230 ${s*26},-228 ${s*30},-220C${s*30},-210 ${s*22},-205 ${s*14},-207C${s*7},-209 ${s*4},-216 ${s*4},-224Z`);g.fillStyle=capraz(-20,-230,20,-205,'#3a2c24','#8a5a34','#241a16');g.fill(c);cizgi(`M${s*10},-222l${s*8},-3`,1.6,'rgba(255,255,255,.6)');kontur(c,2.2,'#c99a45');kontur(c,.7,'#4a2a0a')}cizgi('M-4,-221Q0,-224 4,-221',2.2,'#c99a45');
  // elinde tespih
  g.save();g.translate(0,-46);const kol=P2('M112,140C114,36 104,-4 80,-14L54,-2C66,18 70,48 68,140Z');gd(kol,'#e8e0d0',8);kareli(kol,'#a8683a','#3f3a34',20);kontur(kol,1.4,'#4a3420');for(let i=0;i<17;i++){const a=T*i/17,X=40+Math.cos(a)*13,Y0=22+Math.sin(a)*24;percinRenk(X,Y0,3.5,'#c9761c')}cizgi('M40,46v14',2.4,'#8a1f30');percinRenk(40,48,3,'#e5b355');cizgi('M37,60v9M40,60v11M43,60v9',1.6,'#a8263f');el(44,-6,k.t,-1,.4,1.1);g.restore();},
 sureyya(k){
  sacla(P2('M-34,-172C-46,-206 -40,-240 -10,-246C0,-262 34,-260 38,-240C50,-226 46,-196 34,-172Z'),'#e4e0dc',['M-30,-180C-34,-210 -20,-236 4,-246'],8,2);
  const b=P2('M-82,80C-88,14 -86,-44 -56,-72C-42,-84 -24,-90 -17,-97L17,-97C24,-90 42,-84 56,-72C86,-44 88,14 82,80Z');gd(b,'#4a1f4f',11);kivrim(['M-24,-40C-18,0 -30,40 -22,80','M24,-40C18,0 30,40 22,80','M0,-50C4,0 -4,40 0,80'],'rgba(255,200,255,.13)',3);boyun(k,11,-82);
  const dk=P2('M-24,-92C-18,-52 -8,-40 0,-36C8,-40 18,-52 24,-92C10,-80 -10,-80 -24,-92Z');g.fillStyle=mix(k.t,'#a8543a',.1);g.fill(dk);kontur(dk,1.1,'#6b2f24');
  // kürk etol
  for(const s of[-1,1]){const e=P2(`M${s*26},-100C${s*60},-98 ${s*104},-66 ${s*106},-14C${s*108},20 ${s*88},44 ${s*62},36C${s*40},30 ${s*34},0 ${s*24},-24C${s*14},-46 ${s*18},-80 ${s*26},-100Z`);dusGolge(e,0,4,8,'rgba(0,0,0,.35)');g.fillStyle=capraz(s*20,-100,s*100,40,'#fffdf8','#ece2d2','#bfa98a');g.fill(e);ici(e,()=>{let q=7+s;const u=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<520;i++){const x=s*(10+u()*100),y=-104+u()*150,a=Math.atan2(y+30,x-s*30)+u()-.5,l=6+u()*8;cizgi(`M${x},${y}l${Math.cos(a)*l*s},${Math.abs(Math.sin(a))*l}`,1,u()<.5?'rgba(120,90,56,.30)':'rgba(255,255,255,.75)')}});icGolge(e,-3,-5,9,'rgba(90,56,20,.4)');kontur(e,1.2,'#8a7050')}
  bas(k);
  sacla(P2('M-32,-170C-44,-206 -34,-240 2,-240C34,-240 46,-208 33,-170C34,-190 26,-208 10,-212C-10,-214 -30,-196 -32,-170Z'),'#eeeae6',['M10,-236C-14,-230 -30,-208 -33,-180','M8,-236C28,-228 36,-204 34,-180'],9,1.6);
  sacla(P2('M-6,-240C-10,-258 6,-268 22,-264C38,-260 40,-244 30,-236C18,-232 4,-232 -6,-240Z'),'#e4e0dc',['M-2,-242C4,-258 20,-262 32,-248'],7,1.4);
  altinP(P2('M26,-246l5,-9 5,9 -5,9Z'),.9);percinRenk(31,-246,2.4,'#1d8a6a');
  for(const s of[-1,1]){altinP(elips(s*35,-160,3,3),.8);const d=P2(`M${s*35},-157l5,8 -5,9 -5,-9Z`);g.fillStyle=capraz(-40,-157,40,-140,'#7af0c0','#128a62','#064a34');g.fill(d);kontur(d,1.2,'#a86c1c')}
  for(let i=0;i<=12;i++){const a=Math.PI*(1-i/12);inci(Math.cos(a)*17,-92+Math.sin(a)*17,2.9)}for(let i=0;i<=16;i++){const a=Math.PI*(1-i/16);inci(Math.cos(a)*22,-90+Math.sin(a)*34,3.3)}
  // broş
  g.save();g.translate(-48,-34);for(let i=0;i<8;i++){const a=T*i/8;altinP(elips(Math.cos(a)*8,Math.sin(a)*8,4,2.4,a),.8)}percinRenk(0,0,5.4,'#b3203a');g.restore()},
 selim(k){
  const b=P2('M-92,80C-98,10 -96,-54 -66,-80C-46,-93 -26,-96 -19,-101L19,-101C26,-96 46,-93 66,-80C96,-54 98,10 92,80Z');gd(b,'#1f2c4a',11);
  const gm=P2('M-32,-94L0,-30L32,-94L18,-103L-18,-103Z');gd(gm,'#ffffff',4,.22);boyun(k,13,-92);const ya=P2('M-19,-105L-29,-93L-9,-72L0,-86ZM19,-105L29,-93L9,-72L0,-86Z');gd(ya,'#ffffff',2.4,.26);
  const yk=P2('M-32,-92L0,-28L32,-92L40,-88L38,80H-38L-40,-88Z');gd(yk,'#2a3a5e',6);for(const y of[-14,10,34,58])dugmeK(0,y,'#c99a45',2.7);
  const kr=P2('M-6,-86L6,-86L10,-36L0,-24L-10,-36Z');g.fillStyle=capraz(-10,-86,10,-24,'#c43350','#8f1a34','#5a0c1e');g.fill(kr);cizgili(kr,'rgba(255,220,170,.5)',7,1.2,.6);kontur(kr,1.1,'#3d0815');gd(P2('M-7,-90L7,-90L5,-78L-5,-78Z'),'#a8263f',2.4);altinCizgi('M-8,-52H8',1.8);
  for(const s of[-1,1]){const y=P2(`M${s*66},-80C${s*50},-91 ${s*38},-94 ${s*32},-97C${s*40},-40 ${s*16},-10 ${s*12},10L${s*20},80H${s*92}C${s*98},10 ${s*96},-54 ${s*66},-80Z`);gd(y,'#1f2c4a',10);cizgili(y,'rgba(190,210,255,.16)',10,1.1,s*.04);kontur(y,1.4,'#0a1122');const r=P2(`M${s*31},-98L${s*54},-87L${s*62},-54L${s*44},-48L${s*47},-36L${s*13},10C${s*28},-30 ${s*36},-60 ${s*31},-98Z`);gd(r,'#26365a',5)}
  kivrim(['M-70,-46C-62,-20 -68,10 -64,60','M70,-46C62,-20 68,10 64,60'],'rgba(4,8,20,.7)',2.2);const md=P2('M50,-46L56,-60L63,-48L70,-58L76,-42L74,-36L50,-34Z');gd(md,'#c43350',3);cizgi('M48,-34L76,-36',2.2,'#0f1830');
  bas(k);ici(yuzYol(k),()=>{const q=P2('M-34,-168C-31,-154 -27,-146 -18,-145C-10,-149 10,-149 18,-145C27,-146 31,-154 34,-168L36,-110H-36Z');g.fillStyle='rgba(28,18,14,.62)';g.fill(q);let s=9;const u=()=>(s=(s*16807)%2147483647)/2147483647;g.save();g.clip(q);for(let i=0;i<300;i++){const x=u()*70-35,y=-168+u()*50;cizgi(`M${x},${y}l${x*.02},2.4`,.8,'rgba(20,12,8,.5)')}g.restore();const m=elips(0,-139,9,4.4);g.fillStyle=mix(k.t,'#a8543a',.2);g.fill(m)});
  sacla(P2('M-34,-168C-44,-206 -32,-240 2,-242C34,-242 44,-208 34,-168C35,-186 32,-200 26,-206C8,-214 -14,-212 -27,-204C-32,-198 -34,-186 -34,-168Z'),'#201613',['M-26,-208C-16,-226 10,-236 30,-214','M-30,-204C-22,-228 6,-240 32,-220'],9,.9);cizgi('M-20,-222C-6,-234 14,-234 26,-224',2.4,'rgba(255,240,220,.28)')},
 leyla(k){
  sacla(P2('M-37,-126C-46,-170 -48,-242 0,-243C48,-242 46,-170 37,-126C30,-120 22,-124 20,-130L-20,-130C-22,-124 -30,-120 -37,-126Z'),'#15100f',['M-36,-200C-42,-170 -40,-145 -34,-128','M36,-200C42,-170 40,-145 34,-128'],8,1.7);
  const b=P2('M-80,80C-86,14 -84,-46 -56,-73C-40,-86 -22,-92 -16,-98L16,-98C22,-92 40,-86 56,-73C84,-46 86,14 80,80Z');gd(b,'#1c1a1d',10);boyun(k,11,-84);const by=P2('M-16,-114C-10,-108 10,-108 16,-114L20,-90C10,-80 -10,-80 -20,-90Z');gd(by,'#26232a',4);cizgi('M-15,-104Q0,-97 15,-104',1,'rgba(255,255,255,.2)');
  for(const s of[-1,1]){const c=P2(`M${s*88},80C${s*94},10 ${s*90},-52 ${s*58},-77C${s*44},-87 ${s*32},-91 ${s*25},-94C${s*32},-40 ${s*18},10 ${s*16},80Z`);gd(c,'#c9995f',11);const y=P2(`M${s*24},-97C${s*40},-96 ${s*56},-88 ${s*62},-72L${s*54},-34L${s*40},-40L${s*22},22C${s*30},-30 ${s*32},-60 ${s*24},-97Z`);gd(y,'#d8ab72',6);kivrim([`M${s*70},-40C${s*66},0 ${s*74},40 ${s*70},78`],'rgba(90,50,10,.28)')}
  kivrim(['M-64,-46C-56,-20 -62,10 -58,60','M64,-46C56,-20 62,10 58,60'],'rgba(80,44,8,.45)',2.2);bas(k,{kulaksiz:1});
  altinCizgi('M-17,-84Q0,-58 17,-84',2.6);altinCizgi('M-20,-80Q0,-36 20,-80',1.6);altinP(elips(0,-49,6,6),1);g.save();g.translate(0,-49);kontur(elips(0,0,3.4,3.4),1,'#7a4608');E(0,0,1.3,1.3,'#7a4608');g.restore();
  sacla(P2('M-36,-128C-46,-172 -46,-240 0,-242C46,-240 46,-172 36,-128C31,-124 27,-128 28,-136C33,-160 32,-190 24,-204C8,-198 -18,-200 -28,-206C-32,-188 -33,-160 -28,-136C-27,-128 -31,-124 -36,-128Z'),'#1d1615',['M-2,-240C-26,-232 -38,-190 -33,-132','M2,-240C26,-232 38,-190 33,-132'],8,1.6);cizgi('M-28,-214C-14,-226 14,-226 28,-214',3,'rgba(255,235,220,.22)');
  // saçına takılı iri gözlük
  for(const s of[-1,1]){const c=P2(`M${s*3},-228C${s*10},-236 ${s*28},-233 ${s*31},-223C${s*30},-211 ${s*21},-206 ${s*13},-208C${s*6},-210 ${s*3},-218 ${s*3},-228Z`);g.fillStyle=dikey(-234,-206,'#4a2430','#1a0f14');g.fill(c);cizgi(`M${s*9},-226l${s*9},-3`,1.8,'rgba(255,255,255,.55)');kontur(c,2.6,'#120b0d');cizgi(`M${s*30},-226l${s*3},6`,2.2,'#d8a340')}cizgi('M-3,-226h6',2.4,'#120b0d');
  for(const s of[-1,1]){g.lineWidth=4.6;g.strokeStyle='#6b3f0a';g.stroke(elips(s*34,-140,8.6,10.4));g.lineWidth=3.2;g.strokeStyle='#eab84c';g.stroke(elips(s*34,-140,8.6,10.4));g.lineWidth=1;g.strokeStyle='#fff3c0';g.beginPath();g.ellipse(s*34,-140,8.6,10.4,0,2.4,4.2);g.stroke()}},
 feyyaz(k){
  sacla(P2('M-33,-170C-50,-196 -46,-236 -14,-244C20,-254 50,-232 42,-190C46,-164 50,-140 42,-120C34,-116 28,-128 32,-146L-32,-146C-28,-128 -36,-116 -44,-122C-50,-142 -42,-158 -33,-170Z'),'#f0ece6',['M-36,-200C-46,-170 -44,-140 -40,-122','M38,-200C46,-170 44,-140 40,-122'],7,1.8);
  const b=P2('M-90,80C-96,12 -94,-52 -64,-78C-46,-91 -26,-95 -18,-100L18,-100C26,-95 46,-91 64,-78C94,-52 96,12 90,80Z');gd(b,'#fbf4e6',6);boyun(k,12,-92);
  for(const s of[-1,1]){const c=P2(`M${s*64},-78C${s*50},-90 ${s*38},-93 ${s*28},-96C${s*36},-40 ${s*18},0 ${s*14},22L${s*18},80H${s*90}C${s*96},12 ${s*94},-52 ${s*64},-78Z`);dusGolge(c,0,2,4,'rgba(0,0,0,.2)');kadife(c,-100,-100,200,182,'#125246',{x:.35,y:.3});kontur(c,1.4,'#04211a');const r=P2(`M${s*27},-98C${s*44},-96 ${s*58},-84 ${s*60},-66C${s*56},-30 ${s*30},4 ${s*14},24C${s*24},-20 ${s*34},-60 ${s*27},-98Z`);g.fillStyle=capraz(s*20,-90,s*60,10,'#2f8a76','#0c3f35','#1d6f5e');g.fill(r);icGolge(r,1,1.4,2,'rgba(220,255,240,.5)');kontur(r,1.2,'#04211a')}
  kivrim(['M-70,-46C-62,-20 -68,10 -64,60','M70,-46C62,-20 68,10 64,60'],'rgba(0,20,14,.6)',2.2);// şal desenli fular
  const f=P2('M-26,-104C-34,-78 -20,-58 0,-50C20,-58 34,-78 26,-104C14,-92 -14,-92 -26,-104Z');g.fillStyle=dikey(-104,-50,'#b8324c','#7a1628');g.fill(f);benek(f,()=>{g.fillStyle='#f0c25a';g.fill(P2('M0,-4C4,-3 4,3 0,4C-4,4 -4,0 -1,-1C-2,-3 -1,-4 0,-4Z'));E(-.6,1.4,1,1,'#7a1628')},12);icGolge(f,-2,-3,5,'rgba(30,0,6,.5)');kontur(f,1.3,'#3d0815');kivrim(['M-18,-92C-14,-76 -6,-62 0,-54','M18,-92C14,-76 6,-62 0,-54'],'rgba(40,0,10,.45)',1.8);
  bas(k,{kulaksiz:1});
  sacla(P2('M-33,-172C-46,-206 -34,-242 4,-243C38,-243 48,-206 34,-172C36,-190 32,-206 22,-214C4,-206 -22,-206 -29,-196C-32,-188 -33,-180 -33,-172Z'),'#f6f2ec',['M22,-234C-4,-236 -30,-220 -34,-184','M20,-234C34,-222 40,-200 35,-180'],9,1.5);
  sacla(P2('M0,-150C-7,-154 -17,-152 -23,-142C-26,-138 -29,-138 -30,-141C-29,-132 -20,-131 -13,-137C-14,-126 -8,-108 0,-98C8,-108 14,-126 13,-137C20,-131 29,-132 30,-141C29,-138 26,-138 23,-142C17,-152 7,-154 0,-150ZM-7,-139C-3,-141 3,-141 7,-139C5,-135 -5,-135 -7,-139Z'),'#f3efe8',['M0,-136C-4,-124 -3,-112 0,-100','M0,-149C-10,-150 -18,-146 -26,-138','M0,-149C10,-150 18,-146 26,-138'],5,1.6);
  // zincirli büyüteç
  g.save();g.translate(0,-42);altinCizgi('M44,-60C36,-20 20,10 -20,16',1.7);g.save();g.translate(-24,20);const m=elips(0,0,11,11);g.fillStyle='rgba(214,240,236,.75)';g.fill(m);cizgi('M-6,-3q2,-5 7,-5',1.6,'#fff');kontur(m,4.6,'#6b3f0a');kontur(m,3,'#e3ad42');g.restore();const el1=P2('M-94,140C-96,40 -84,10 -62,6L-40,24C-54,36 -58,58 -58,140Z');kadife(el1,-100,0,70,142,'#125246');kontur(el1,1.4,'#04211a');gd(P2('M-60,6L-42,22L-36,16L-52,0Z'),'#fffaf0',3);el(-38,14,k.t,1,-.1,.96);percinRenk(-29,7,3.4,'#b3203a');g.restore();}
};
let kisiBuf={};
function kisiGovde(tip){
 if(kisiBuf[tip])return kisiBuf[tip];const c=document.createElement('canvas'),e=g,oo=olc,q=S*dpr*1.05;c.width=KK[2]*q;c.height=KK[3]*q;g=c.getContext('2d');g.scale(q,q);g.translate(-KK[0],-KK[1]);olc=1;
 GIY[tip](KISI[tip]);g=e;olc=oo;return kisiBuf[tip]=c}
/* ---- yüz ifadesi: her karede çizilir ---- */
// m: müşteri. ruh: >0 sevinç, <0 kızgın. kal/sab: kalan sabır
const halBul=m=>m.ruh>0?'sevinc':m.ruh<0||m.kal/m.sab<.15?'kizgin':m.kal/m.sab<.4?'sabirsiz':'sakin';
function yuz(k,hal,n){
 const kiz=hal==='kizgin',sab=hal==='sabirsiz',sv=hal==='sevinc',cz=mix(k.t,'#4a170a',.72),kp=(n%4.4)<.13,bx=Math.sin(n*.7)>.55?1.1:Math.sin(n*.43)<-.7?-1.2:0,by=sab&&Math.sin(n*1.3)>.2?-1.4:0;
 for(const s of[-1,1]){g.save();g.translate(s*14.5,-177);g.scale(1.14,1.16);g.translate(-s*14.5,177);
  const x=s*14.5,y=-177;
  if(kp||sv&&!k.goz0){// kapalı ya da gülen göz
   sv?cizgi(`M${x-7.4},${y+2.4}Q${x},${y-6.4} ${x+7.4},${y+2.4}`,2.5,'#2a140c'):cizgi(`M${x-7.4},${y}Q${x},${y+4} ${x+7.4},${y}`,2.2,'#2a140c');if(sv)cizgi(`M${x-6},${y+6}Q${x},${y+3.6} ${x+6},${y+6}`,1,sf(cz,.5))}
  else{const a=kiz?4:sab?4.4:5.6,al=4.2,p=P2(`M${x-8},${y+.8}C${x-5},${y-a} ${x+4},${y-a-.4} ${x+8},${y-(k.k?1:.2)}C${x+4.6},${y+al} ${x-4},${y+al+.2} ${x-8},${y+.8}Z`);g.fillStyle='#fffaf2';g.fill(p);g.save();g.clip(p);const X=x+bx,Y0=y+by-.2;E(X,Y0,4.3,4.5,mix(k.goz,'#000000',.45));E(X,Y0+.4,3.5,3.7,k.goz);E(X,Y0+1.6,2.4,1.8,mix(k.goz,'#ffe0a0',.4));E(X,Y0,1.9,2,'#120806');E(X-1.3,Y0-1.7,1.25,1.25,'#ffffff');g.fillStyle='rgba(60,20,10,.28)';g.fillRect(x-9,y-8,18,4.6);g.restore();
   cizgi(`M${x-8.2},${y+1}C${x-5},${y-a-.2} ${x+4},${y-a-.6} ${x+8.2},${y-(k.k?1.4:.2)}`,k.k?2.5:2,'#24110a');cizgi(`M${x-5},${y+al-.6}Q${x},${y+al+1.2} ${x+5.4},${y+al-1.4}`,.9,sf(cz,.6));
   if(k.k)cizgi(s>0?`M${x+7.6},${y-1.6}l3.6,-2.8M${x+5.4},${y-3.6}l2.4,-3`:`M${x-7.8},${y+.6}l-3.4,-2.8M${x-6},${y-2.6}l-2.4,-3`,1.5,'#24110a');
   cizgi(`M${x-7},${y-a-1.6}Q${x},${y-a-4.4} ${x+7.4},${y-a-1.8}`,1,sf(cz,.55))}
  g.restore();
  // kaş: uca incelen
  const kl=k.k?1.7:k.kk?3.4:2.7,d=s*(k.k?25:26),i=s*5.4,yo=kiz?-192:sv?-196:-191,yi=kiz?-185.5:sab&&s<0?-196:sv?-194.5:sab?-188:-191.5,ym=kiz?-191:sv?-202:sab&&s<0?-201:-197.5;
  const q=P2(`M${i},${yi-kl*.5}Q${s*16},${ym-kl} ${d},${yo}Q${s*16},${ym+kl*.7} ${i},${yi+kl}Q${i-s*1.4},${yi} ${i},${yi-kl*.5}Z`);g.fillStyle=k.kas;g.fill(q);kontur(q,.6,mix(k.kas,'#000000',.4))}
 if(kiz)cizgi('M-2.4,-187l-.8,6M2.4,-187l.8,6',1.2,sf(cz,.7));
 // ağız
 const dk=k.dudak,y=-141.5,b=!!k.kk;
 if(sv){const p=P2(`M-12,${y-3}Q0,${y+1} 12,${y-3}Q9,${y+9} 0,${y+9.4}Q-9,${y+9} -12,${y-3}Z`);g.fillStyle='#5a1218';g.fill(p);g.save();g.clip(p);g.fillStyle='#fffaf2';g.fill(P2(`M-13,${y-5}H13V${y+.6}Q0,${y+3.8} -13,${y+.6}Z`));E(0,y+10,7,4.6,'#d86a62');g.restore();kontur(p,k.k?2:1.4,k.k?dk:mix(dk,'#3a0c08',.4));cizgi(`M-14.6,${y-5.4}q1,2.4 2.6,2.6M14.6,${y-5.4}q-1,2.4 -2.6,2.6`,1.2,sf(cz,.7))}
 else if(k.k){const u=kiz?2.4:sab?0:-2.8,p=P2(`M-9.6,${y+u}C-6,${y-3.4} -2.6,${y-4} 0,${y-2.6}C2.6,${y-4} 6,${y-3.4} 9.6,${y+u}C6,${y+5} -6,${y+5} -9.6,${y+u}Z`);g.fillStyle=dikey(y-4,y+5,mix(dk,'#000000',.14),dk,mix(dk,'#ffd8c8',.28));g.fill(p);cizgi(`M-9.6,${y+u}Q0,${y+(kiz?-2.4:sab?.6:3)} 9.6,${y+u}`,1.3,mix(dk,'#2a0408',.6));cizgi(`M-3,${y+2.6}h5`,1.1,'rgba(255,240,232,.6)')}
 else{cizgi(kiz?`M-9.4,${y+3}Q0,${y-3.6} 9.4,${y+3}`:sab?`M-8.6,${y+.8}Q0,${y-1} 9,${y-.6}`:`M-10.4,${y-2.6}Q0,${y+4.4} 10.4,${y-2.6}`,2,mix(dk,'#2a0a06',.55));if(!b)cizgi(`M-4.4,${y+5}Q0,${y+6.4} 4.4,${y+5}`,2.4,sf(dk,.55))}
}
function kisi(m,x,y,o){
 const k=KISI[m.tip],hal=halBul(m),n=G.sn+m.f,yur=m.cik>.45||m.gir<1;
 x+=hal==='sabirsiz'&&!az?Math.sin(n*3)*2.4:0;
 const ner=az?0:Math.sin(n*1.6)*.006,zip=yur?Math.abs(Math.sin(n*8))*-5:hal==='sevinc'&&!az?Math.abs(Math.sin(n*6))*-4:0,egim=az?0:(yur?Math.sin(n*8)*.018:Math.sin(n*.8)*.008)+(hal==='kizgin'?Math.sin(n*22)*.004:0);
 g.save();g.globalAlpha=cl(m.gir*2)*cl((1.3-m.cik)*3);g.translate(x,y+zip+6);g.rotate(egim);g.scale(o,o*(1+ner));
 g.drawImage(kisiGovde(m.tip),KK[0],KK[1],KK[2],KK[3]);const e=olc;olc=1;
 if(hal==='sevinc'||hal==='kizgin')for(const s of[-1,1]){const q=g.createRadialGradient(s*k.w*.62,-158,1,s*k.w*.62,-158,13);q.addColorStop(0,hal==='kizgin'?'rgba(206,40,24,.24)':'rgba(230,96,80,.34)');q.addColorStop(1,'rgba(206,40,24,0)');g.fillStyle=q;g.fillRect(s*k.w*.62-13,-171,26,26)}
 yuz(k,hal,n);
 // gözlükler gözün üstünde durur
 if(m.tip==='nejat'){for(const s of[-1,1]){const p=elips(s*14.5,-176,11.4,10.6);g.fillStyle='rgba(235,246,250,.16)';g.fill(p);kontur(p,2.2,'#5a3a1c');cizgi(`M${s*14.5-6},-180l5,-4`,1.5,'rgba(255,255,255,.75)');cizgi(`M${s*26},-178L${s*33},-181`,2,'#5a3a1c')}cizgi('M-3.4,-177Q0,-180 3.4,-177',2.2,'#5a3a1c')}
 if(m.tip==='sureyya'){for(const s of[-1,1]){const p=P2(`M${s*3.4},-181C${s*8},-187 ${s*20},-188 ${s*28},-189C${s*28},-176 ${s*22},-166 ${s*14},-166C${s*7},-166 ${s*3.6},-173 ${s*3.4},-181Z`);g.fillStyle='rgba(250,236,246,.13)';g.fill(p);kontur(p,2,'#6b1127');percinRenk(s*25.4,-186.6,1.4,'#f0c65c')}cizgi('M-3.4,-180Q0,-183 3.4,-180',2,'#6b1127')}
 olc=e;g.restore();
}
