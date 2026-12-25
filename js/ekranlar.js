/* ============ DİĞER EKRANLAR: giriş, sabah, akşam, hafta sonu, mola ============ */
const OYUN_ADI='Bazaar Gold';
function perde(a=.5){g.fillStyle=`rgba(16,7,3,${a})`;g.fillRect(-ex,-ey,W+2*ex,H+2*ey)}
/* ---- Giriş: Kapalıçarşı'da dükkânın önü. Solda halkın bilezik askıları, sağda ışıklı gerdanlık vitrini ---- */
const CEPHE={x:150,w:980},CAM=[[186,360],[734,360]];
const camY=()=>{const t=100+DY*.3,y=t+82;return[y,H-58-y-62]};
function tonozTavan(yb){ // önden görünen kalem işi kemerler
 g.fillStyle=dikey(-ey,yb,'#8a5a24','#d9a548','#f0c970');g.fillRect(-ex,-ey,W+2*ex,yb+ey);
 const n=3,a=(W+2*ex)/n;for(let i=0;i<n;i++){const x=-ex+a*(i+.5),r=a*.5,y0=yb+a*.10;
  const yy=(q,k)=>[x-Math.cos(q)*r*k,y0-Math.sin(q)*(y0+ey-4)*(1-(1-k)*1.5)];
  g.save();g.beginPath();g.moveTo(x-r,y0);for(let s=0;s<=40;s++)g.lineTo(...yy(Math.PI*s/40,1));g.closePath();g.clip();g.fillStyle=(()=>{const q=g.createRadialGradient(x,y0,10,x,y0,r);q.addColorStop(0,'#fff0bd');q.addColorStop(.6,'#efc466');q.addColorStop(1,'#b87c2a');return q})();g.fillRect(x-r,-ey-20,2*r,y0+ey+40);
  for(const[k,c]of[[.9,'#2b56a0'],[.87,'#f6e3b4'],[.85,'#a8392f']]){g.beginPath();for(let s=0;s<=40;s++)g[s?'lineTo':'moveTo'](...yy(Math.PI*s/40,k));g.lineWidth=k>.88?9:4;g.strokeStyle=c;g.stroke()}
  for(let j=1;j<10;j++){const[X,Y0]=yy(Math.PI*j/10,.67);g.save();g.translate(X,Y0);g.rotate(-Math.PI/2+Math.PI*j/10);const b=j%2;for(let p=0;p<8;p++){g.save();g.rotate(T*p/8);g.fillStyle=p%2?(b?'#2b56a0':'#a8392f'):(b?'#3a9aa3':'#d9772f');g.fill(P2(b?'M0,0C-7,-8 -5,-18 0,-24C5,-18 7,-8 0,0Z':'M0,0C-4,-5 -3,-11 0,-14C3,-11 4,-5 0,0Z'));g.restore()}E(0,0,b?5:3.4,b?5:3.4,'#f6e3b4');E(0,0,b?2.6:1.6,b?2.6:1.6,'#a8392f');g.restore()}
  g.restore();
  for(let j=0;j<26;j++){const q0=Math.PI*j/26,q1=Math.PI*(j+1)/26;g.beginPath();g.moveTo(...yy(q0,1));g.lineTo(...yy(q1,1));g.lineTo(...yy(q1,.93));g.lineTo(...yy(q0,.93));g.closePath();g.fillStyle=j%2?'#f3e2b8':'#a8392f';g.fill();g.lineWidth=.8;g.strokeStyle='#6b3a16';g.stroke()}}
}
function arkaGiris(){
 const al=H-58,t=100+DY*.3;tonozTavan(t+60);
 // yan ayaklar: taş, altında çini
 for(const s of[0,1]){const x=s?CEPHE.x+CEPHE.w-6:-ex-4,w=CEPHE.x+10+(s?ex:ex),p=kutu(x,t-14,w,al-t+14,0);g.fillStyle=yatay(x,x+w,'#c9a878','#ecd9b4','#d2b486');g.fill(p);g.save();g.clip(p);for(let r=0,y=t-14;y<al;y+=40,r++){cizgi(`M${x},${y}h${w}`,1,'rgba(110,70,30,.4)');for(let X=x+(r%2?30:0);X<x+w;X+=62)cizgi(`M${X},${y}v40`,1,'rgba(110,70,30,.32)')}g.fillStyle=cini();g.fillRect(x,al-150,w,150);g.fillStyle=dikey(al-150,al,'rgba(30,14,4,.05)','rgba(30,14,4,.4)');g.fillRect(x,al-150,w,150);g.restore();pirincCubuk(x,al-155,w,6,0);icGolge(p,s?14:-14,0,20,'rgba(30,12,2,.55)');pirincCubuk(x-6,t-20,w+12,9,2)}
 // cephe
 const c=kutu(CEPHE.x,t+30,CEPHE.w,al-t-30,3);ahsap(c,CEPHE.x,t+30,CEPHE.w,al-t-30,{s:[0,8,18],c:'#4f2c17',c2:'#6d4022'});
 // tabela
 const tb=levhaYol(CEPHE.x-22,t-34,CEPHE.w+44,98,16);dusGolge(tb,0,8,14,'rgba(0,0,0,.6)');g.fillStyle=pirincD(t-34,t+64);g.fill(tb);kontur(tb,1.4,'#5e3a10');const t2=levhaYol(CEPHE.x-17,t-29,CEPHE.w+34,88,16);g.fillStyle=dikey(t-29,t+59,'#1a6a59','#0f4a40','#08302a');g.fill(t2);icGolge(t2,0,5,10,'rgba(0,0,0,.5)');kontur(t2,1,'#5e3a10');kontur(levhaYol(CEPHE.x-8,t-20,CEPHE.w+16,70,14),1.4,'#d8a340');
 for(const s of[-1,1]){g.save();g.translate(640+s*(CEPHE.w/2-10),t-10);g.scale(-s,1);rumi(0,0,1.25,'#d8a340');g.restore();g.save();g.translate(640+s*300,t+15);for(let p=0;p<8;p++){g.save();g.rotate(T*p/8);g.fillStyle=p%2?'#d8a340':'#f3d078';g.fill(P2('M0,0C-5,-6 -4,-14 0,-19C4,-14 5,-6 0,0Z'));g.restore()}E(0,0,3.6,3.6,'#a8263f');g.restore()}
 // vitrin camları
 const[cy,ch]=camY();CAM.forEach(([x,w],q)=>{const d1=kutu(x-11,cy-11,w+22,ch+22,4);dusGolge(d1,0,4,9);g.fillStyle=pirincD(cy-11,cy+ch+11);g.fill(d1);kontur(d1,1.2,'#5e3a10');const p=kutu(x-5,cy-5,w+10,ch+10,2);kadife(p,x-5,cy-5,w+10,ch+10,q?'#1b2e58':'#6d1a2e',{x:.5,y:.05});g.save();g.clip(p);g.fillStyle=dikey(cy,cy+ch,'rgba(255,232,170,.5)','rgba(255,214,130,.08)','rgba(0,0,0,.2)');g.fillRect(x-6,cy-6,w+12,ch+12);for(let i=0;i<5;i++){const X=x+w*(i+.5)/5;E(X,cy-1,13,4,'#fffbe6');isikHale(X,cy,70,'255,240,190',.5)}q?luksVitrin(x,cy,w,ch):halkVitrin(x,cy,w,ch);
  g.globalAlpha=.10;g.fillStyle='#fff';g.fill(P2(`M${x+w*.2},${cy-5}h54l-90,${ch+10}h-54Z`));g.fill(P2(`M${x+w*.72},${cy-5}h20l-90,${ch+10}h-20Z`));g.restore();kontur(p,1.6,'#2b1408')});
 // kapı: camında sıcak atölye
 const kx=572,kw=136,ky=cy-11,kh=al-ky;const kp=kutu(kx,ky,kw,kh,3);ahsap(kp,kx,ky,kw,kh,{yon:1,s:[0,3,8],c:'#6d1a2e',c2:'#8f2a42',ck:'#3a0a16'});pirincCubuk(kx,al-12,kw,12,0);
 const cam=P2(`M${kx+18},${al-66}V${ky+56}C${kx+18},${ky+34} ${kx+42},${ky+28} ${kx+kw/2},${ky+12}C${kx+kw-42},${ky+28} ${kx+kw-18},${ky+34} ${kx+kw-18},${ky+56}V${al-66}Z`);g.fillStyle=(()=>{const q=g.createRadialGradient(kx+kw/2,ky+kh*.4,4,kx+kw/2,ky+kh*.45,kh*.6);q.addColorStop(0,'#fff0c0');q.addColorStop(.5,'#eeb45a');q.addColorStop(1,'#7a3d14');return q})();g.fill(cam);g.save();g.clip(cam);
 g.fillStyle='rgba(60,24,8,.75)';g.fillRect(kx,al-104,kw,60);g.fill(P2(`M${kx+34},${al-104}v-26h22v26Z`));g.fill(P2(`M${kx+72},${al-104}q0,-34 16,-34q16,0 16,34Z`));E(kx+88,al-148,10,12,'rgba(60,24,8,.75)');cizgi(`M${kx+66},${ky}V${ky+62}`,1.6,'#3a1c0c');E(kx+66,ky+66,16,8,'#0f4a40');isikHale(kx+66,ky+76,44,'255,240,180',.8);g.restore();kontur(cam,4,'#5e3a10');kontur(cam,2.4,'#e6b754');percin(kx+kw-10,al-86,4.5);pirincCubuk(kx+kw-13,al-120,6,30,3);
 // zemin
 g.fillStyle=dikey(al,H+ey,'#e6d6bb','#b79a70');g.fillRect(-ex,al,W+2*ex,70+ey);for(let i=-14;i<=14;i++)cizgi(`M${640+i*70},${al}L${640+i*130},${H+ey+10}`,1.2,'rgba(110,76,36,.45)');cizgi(`M${-ex},${al+24}H${W+ex}`,1.2,'rgba(110,76,36,.45)');g.fillStyle=dikey(al,al+22,'rgba(40,18,4,.55)','rgba(40,18,4,0)');g.fillRect(-ex,al,W+2*ex,22);mermer(kutu(CEPHE.x-14,al-9,CEPHE.w+28,12,1),CEPHE.x-14,al-9,CEPHE.w+28,12);
 for(const[x,o]of[[52,1.05],[1228,1.05]]){isikHale(x,t+66,120,'255,206,110',.55);fener(x,t+66,o*1.05,undefined,130)}
}
// yatay kadife çubuklara dizili bilezikler, altta zincirler
function halkVitrin(x,y,w,h){
 const n=h>250?3:2,a=(h-78)/n;for(let r=0;r<n;r++){const yy=y+16+a*(r+.42),k=Math.min(.62,a/120);const c=kutu(x-6,yy-9,w+12,16,8);dusGolge(c,0,5,7);g.fillStyle=dikey(yy-9,yy+7,'#f7ecd2','#d9c39a','#9c7c4c');g.fill(c);kontur(c,1,'#5e3a10');
  const m=11;for(let i=0;i<m;i++)taki({id:i,tur:'bilezik',model:(r*2+(i>>2))%4,ayar:22,kir:0},x+26+i*(w-52)/(m-1),yy+13*k,k,false,Math.PI/2*.86)}
 const yb=y+h-34;for(let i=0;i<5;i++)taki({id:i,tur:i%2?'kunye':'kolye',model:i%2,ayar:i%3?22:18,kir:0},x+38+i*(w-76)/4,yb-4,.52,false);
 etiketLevha(x+w/2,y+h-7,'Bilezik, zincir, gram');
}
function bust(x,y,o){g.save();g.translate(x,y);g.scale(o,o);const p=P2('M-15,-62C-14,-46 -18,-38 -34,-30C-52,-22 -56,-6 -50,16C-44,34 -26,46 0,48C26,46 44,34 50,16C56,-6 52,-22 34,-30C18,-38 14,-46 15,-62Q0,-68 -15,-62Z');dusGolge(p,3,6,10);g.fillStyle=capraz(-50,-60,50,50,'#fff8e8','#e6d6b4','#a98f62');g.fill(p);icGolge(p,-5,-6,14,'rgba(90,56,16,.5)');kontur(p,1.2,'#6b4f2c');g.restore()}
function luksVitrin(x,y,w,h){
 const o=Math.min(1.14,(h-96)/112),yy=y+14+66*o+Math.max(0,(h-96-118*o)*.5);[[.18,0,22],[.5,2,22],[.82,1,18]].forEach(([k,m,a],i)=>{const X=x+w*k,q=i===1?o*1.06:o*.94;bust(X,yy+(i===1?-4:4),q);taki({id:i+3,tur:'kolye',model:m,ayar:a,kir:0},X,yy+(i===1?-4:4)+2*q,q*.80,false)});
 const yb=y+h-44,r=kutu(x-6,yb+17,w+12,7,1);g.fillStyle=dikey(yb+17,yb+24,'#e6f6f0','#5f9a96');g.fill(r);
 [['yuzuk',0,22],['kupe',2,18],['yuzuk',2,18],['kupe',1,22],['yuzuk',1,22]].forEach(([tur,model,ayar],i)=>{const X=x+36+i*(w-72)/4;const p=P2(`M${X-30},${yb+17}Q${X-28},${yb-3} ${X},${yb-5}Q${X+28},${yb-3} ${X+30},${yb+17}Z`);g.fillStyle=dikey(yb-5,yb+17,'#2f4a86','#14234a');g.fill(p);kontur(p,1,'#0a1430');taki({id:i+8,tur,model,ayar,kir:0},X,yb-13,.64,false)});
 etiketLevha(x+w/2,y+h-9,'Özel tasarım');
}
const etiketLevha=(x,y,s)=>{g.font=yaziTipi(14,700);const w=g.measureText(s).width+30,p=levhaYol(x-w/2,y-11,w,21,5);dusGolge(p,0,2,4);g.fillStyle=pirincD(y-11,y+10);g.fill(p);kontur(p,1,'#5e3a10');Y(s,x,y-.5,14,'#4a2608','center',700)};
function giris(){
 ser('giris',arkaGiris);const t=100+DY*.3;
 hazir('ad',640,t+4,[-360,-50,720,96],()=>{g.font='400 55px "BG Baslik","BG Metin",serif';g.textAlign='center';g.textBaseline='alphabetic';g.save();golgeAyar(0,4,5,'rgba(0,0,0,.65)');g.fillStyle='#5e3a10';g.fillText(OYUN_ADI,0,18);g.restore();g.lineWidth=3;g.strokeStyle='#5e3a10';g.lineJoin='round';g.strokeText(OYUN_ADI,0,18);g.fillStyle=dikey(-28,20,'#fff8d8','#f8d877','#d8982c','#fbe08a');g.fillText(OYUN_ADI,0,18);Y('Kapalıçarşı Atölyesi',0,38,17,'#f0d79a','center',700)});
 const[cy,ch]=camY();for(let i=0;i<7&&!az;i++){const n=(G.sn*.36+i*.39)%2;if(n<1){const c=CAM[i%2];yildiz(c[0]+((i*97)%100)/100*c[1],cy+20+((i*53)%100)/100*(ch-60),Math.sin(n*Math.PI)*15)}}
 const k=kayitVar(),by=H-94;kart(268,by-18,744,104,14);
 if(k){dugme(294,by+2,206,64,'Devam et',()=>{Ses.cal('tikla');devamEt()},{b:27});dugme(512,by+2,154,64,'Yeni oyun',()=>{Ses.cal('tikla');yeniOyun()},{t:'ikincil',b:21})}
 else dugme(294,by+2,372,64,'Dükkânı aç',()=>{Ses.cal('tikla');yeniOyun()},{b:31});
 Y('Deneme: güne atla',834,by+6,16,'#8a5a24','center',700);for(let q=1;q<6;q++)dugme(692+(q-1)*58,by+18,50,48,q+'',()=>{Ses.cal('tikla');yeniOyun(q)},{t:'altin',b:23});
 for(const[x,s,k,ic]of[[166,'Başarımlar','basarim',(X,Y0)=>ayarMuhru(X,Y0-13,3,.8)],[1026,'Ayarlar','ayar',(X,Y0)=>cark(X,Y0-13,20,'#4a2608')]])dugme(x,by-10,88,88,'',penAc(k),{t:'altin',ic:(X,Y0)=>{ic(X,Y0);sigdir(s,X,Y0+23,14.5,70,'#4a2608')}});
}
/* ---- Sabah: günün notu, altın fiyatı ve toptancının çantası ---- */
const kurdele=(x,y,s)=>hazir('kur'+s,x,y,[-10,-8,206,120],()=>{const p=P2('M0,0H184V74L92,98L0,74Z');dusGolge(p,2,6,9,'rgba(0,0,0,.5)');kadife(p,0,0,184,98,RK.yakut);kontur(p,1.2,'#3d0815');kontur(P2('M7,-2V69L92,91L177,69V-2'),1.5,'#e0ac4a');pirincCubuk(-6,-4,196,8,3);Y(s,92,44,34,'#ffe9ad')});
function sabahCiz(){
 ser('oyun',arkaOyun);levha();ser('tezgah'+(acik('mihenk')?1:0)+(acik('miknatis')?1:0),()=>arkaTezgah());perde(.5);
 const N=NOT[G.gun]||SERBEST,top=G.toptan.length,h=Math.min(H-60,top?520:450),y=(H-h)/2-4,x=110,w=1060;
 kart(x,y,w,h);kurdele(x+36,y-10,G.gun+'. gün');
 Y(N[0],x+248,y+50,36,INK,'left');
 // sol: not ve yeni alet
 const sol=x+46,ns=top?468:556;let yy=y+118;for(const s of N.slice(1))for(const l of sar(s,23,ns,500)){Y(l,sol,yy,23,'#5d3d24','left',500);yy+=30}
 const yeni={1:['buyutec','bez'],2:['mihenk'],3:['miknatis']}[G.gun];
 if(yeni){yy+=16;const bh=112;hazir('yeni'+ns+yeni.length,sol,yy,[-6,-4,ns+12,bh+16],()=>{const p=levhaYol(0,0,ns,bh,10);dusGolge(p,0,3,6,'rgba(60,26,4,.4)');g.fillStyle=RK.zumrut;g.fill(p);icGolge(p,1,4,10,'rgba(0,0,0,.45)');kontur(p,1.6,'#d8a340');for(let i=0;i<yeni.length;i++){const c=elips(66+i*(ns/2),bh/2,41,41);kadife(c,25+i*(ns/2),bh/2-41,82,82,'#1c3266');kontur(c,2,'#d8a340')}});yeni.forEach((k,i)=>{const X=sol+66+i*(ns/2),Y0=yy+bh/2;if(k==='mihenk'){hazir('mihkucuk',X,Y0,[-34,-26,68,58],()=>{const p=kutu(-27,-18,54,36,4);dusGolge(p,2,4,5);g.fillStyle=capraz(-27,-18,27,18,'#47494f','#1c1d21');g.fill(p);icGolge(p,1.2,1.6,2,'rgba(255,255,255,.4)');kontur(p,1,'#0a0a0c');cizikIz(-11,-11,15,22,22,1,1);cizikIz(11,-11,15,22,14,1,2)})}else ALETC[k](X,Y0-(k==='buyutec'?8:0),1.02);
   Y(ALET[k].ad,X+56,Y0-13,24,'#ffe9ad','left');sigdir({buyutec:'Damgayı okur',bez:'Matı parlatır',mihenk:'Damgasız takının ayarını, kaplamayı bulur',miknatis:'Demir kaplamayı yakalar'}[k],X+56,Y0+15,18,yeni.length>1?ns/2-126:ns-142,'#cfe6d8','left',500)});yy+=bh}
 // sağ: fiyat ya da toptancı
 const X=x+w-(top?502:402),gw=top?458:358,ph=h-192;
 if(!top){hazir('sabfiyat'+ph,X,y+92,[-8,-6,gw+16,ph+18],()=>{const p=kutu(0,0,gw,ph,9);dusGolge(p,1,5,8);g.fillStyle=pirincD(0,ph);g.fill(p);kontur(p,1.1,'#5e3a10');const q=kutu(6,6,gw-12,ph-12,5);g.fillStyle='#110e0c';g.fill(q);icGolge(q,2,3,6,'rgba(0,0,0,.9)')});
  Y('BUGÜN 1 GRAM',X+26,y+122,18,'#e9dcc0','left');const s=(ph-88)/3;[22,18,14].forEach((a,i)=>{const q=y+142+s*(i+.5);Y(a+' ayar',X+26,q,23,'#f6ecd6','left');led(AYARLAR[a].d,X+206,q,s*.4,'#3fd08a');led(fiyat(a),X+gw-30,q,s*.62,'#ff9d2a','right',3)});Y('Oyun parası, gerçek fiyat değil',X+gw/2,y+92+ph-24,15,'#a3957c','center',500)}
 else{hazir('canta'+ph,X,y+92,[-10,-24,gw+20,ph+38],()=>{const k=P2(`M${gw/2-46},2V-6Q${gw/2-46},-18 ${gw/2-34},-18H${gw/2+34}Q${gw/2+46},-18 ${gw/2+46},-6V2`);cizgi(k,7,'#3d1b08');cizgi(k,3.4,'#a8622f');const p=kutu(0,0,gw,ph,12);dusGolge(p,2,6,10,'rgba(40,16,0,.6)');g.fillStyle=dikey(0,ph,'#b06a36','#8a4a24','#6b3416');g.fill(p);g.save();g.clip(p);g.fillStyle=tuy();g.fillRect(0,0,gw,ph);g.restore();icGolge(p,1.4,2,2,'rgba(255,224,180,.6)');icGolge(p,-2,-4,8,'rgba(40,14,0,.5)');kontur(p,1.3,'#3d1b08');g.save();g.setLineDash([6,4]);kontur(kutu(7,7,gw-14,ph-14,8),1.3,'#f0d3a0');g.restore();for(const a of[0,1])for(const b of[0,1]){const s=P2('M0,0H24Q10,6 0,24Z');g.save();g.translate(a?gw:0,b?ph:0);g.scale(a?-1:1,b?-1:1);g.fillStyle=pirincD(0,24);g.fill(s);kontur(s,1,'#5e3a10');g.restore()}});
  const F=has(),E0=Math.round(AYAR.taban*GF(G.gun-1));Y('Toptancının çantası',X+26,y+120,23,'#ffeec6','left');Y('Has '+F+' ₺',X+gw-28,y+120,22,'#ffe08a','right');if(F!==E0){g.fillStyle=F>E0?'#7fe0a8':'#ff9a86';g.fill(P2(F>E0?`M${X+gw-154},${y+126}l7,-12 7,12Z`:`M${X+gw-154},${y+114}l7,12 7,-12Z`))}
  const bh=ph-46;G.toptan.forEach((u,i)=>{const cw=(gw-36)/3,cx=X+18+cw*i,q=y+140;hazir('goz'+(bh|0),cx+4,q,[-4,-4,cw,bh-58],()=>{const p=kutu(0,0,cw-8,bh-66,7);kadife(p,0,0,cw-8,bh-66,'#1c3266');kontur(p,1.6,'#d8a340')});if(u.alindi)Y('Alındı',cx+cw/2,q+(bh-66)/2,24,'#ffe9ad');else{taki(u,cx+cw/2,q+(bh-66)*.42,Math.min(1.05,(bh-66)/112),false);sigdir(u.ayar+' ayar '+grm(u.gram)+' g',cx+cw/2,q+bh-82,17,cw-20,'#ffeec6','center',700)}
   const bos=G.vit.includes(null);dugme(cx+4,q+bh-60,cw-8,50,u.alindi?'✓':tl(u.fiyat)+' ₺',()=>toptanAl(u),{b:22,t:'altin',kapali:u.alindi||u.fiyat>G.para||!bos})})}
 const by=y+h-80;altinPul(x+66,by+28,17);Y(tl(G.para),x+94,by+29,31,INK,'left');Y('Vitrin '+stok().length+'/'+AYAR.vitrin,x+236,by+29,21,'#8a5a24','left',700);if(G.has)Y('Has '+grm(G.has)+' g',x+366,by+29,21,'#8a5a24','left',700);
 dugme(x+w-334,by-4,290,62,'Dükkânı aç',()=>{Ses.cal('tikla');sakla();dukkanAc()},{b:29});carkDugme();
}
function toptanAl(u){if(u.alindi||u.fiyat>G.para||!G.vit.includes(null))return;G.para-=u.fiyat;const q={...u};delete q.fiyat;q.tart=true;G.vit[G.vit.indexOf(null)]=q;q.yer='vit';u.alindi=true;Ses.cal('alis');sakla()}
/* ---- Akşam: iki kefeli terazi. Kefeler günün kârına göre eğilir ---- */
const AKSAM=[['bilezik',0,22],['yuzuk',0,18],['bilezik',3,18],['kupe',1,22]];
function aksamCiz(){
 ser('oyun',arkaOyun);ser('tezgah'+(acik('mihenk')?1:0)+(acik('miknatis')?1:0),()=>arkaTezgah());perde(.66);
 const o=G.ozet,n=G.sn,cx=410,cy=130+DY*.3,kar=Math.round(o.kar),ak=az?1:cl(n/1.4),sal=az?0:Math.sin(n*5)*Math.exp(-n*1.6)*.12,a=cl(kar/500,-1,1)*.17*ak+sal,L=230,ay=Math.min(150,H*.24);
 isikHale(cx,cy+90,380,'255,206,120',.34);
 hazir('direk',cx,cy,[-110,-70,220,H-cy+20],()=>{const b=H-cy-64;const t=P2(`M-92,${b}Q-84,${b-34} -22,${b-44}H22Q84,${b-34} 92,${b}Q0,${b+14} -92,${b}Z`);dusGolge(t,3,6,12,'rgba(0,0,0,.6)');g.fillStyle=pirincY(-92,92);g.fill(t);kontur(t,1.2,'#5e3a10');const s=kutu(-7,0,14,b-40,4);g.fillStyle=pirincY(-7,7);g.fill(s);kontur(s,1,'#5e3a10');for(const y of[40,b*.5,b-56]){const e=elips(0,y,13,7);g.fillStyle=pirincY(-13,13);g.fill(e);kontur(e,1,'#5e3a10')}});
 g.save();g.translate(cx,cy);g.rotate(a);hazir('kol',0,0,[-L-14,-24,2*L+28,48],()=>{const p=P2(`M${-L-6},-4C${-L*.6},-15 ${-L*.3},-6 0,-13C${L*.3},-6 ${L*.6},-15 ${L+6},-4L${L+6},4C${L*.6},-3 ${L*.3},6 0,13C${-L*.3},6 ${-L*.6},-3 ${-L-6},4Z`);dusGolge(p,2,5,8);g.fillStyle=pirincD(-15,14);g.fill(p);kontur(p,1.2,'#5e3a10');percin(-L,0,5);percin(L,0,5)});g.restore();
 hazir('tepe',cx,cy,[-24,-60,48,84],()=>{const p=P2('M-8,-14Q-14,-30 0,-50Q14,-30 8,-14Z');g.fillStyle=pirincY(-10,10);g.fill(p);kontur(p,1,'#5e3a10');const e=elips(0,0,17,17);dusGolge(e,1,3,5);g.fillStyle=pirincD(-17,17);g.fill(e);kontur(e,1.1,'#5e3a10');const q=elips(0,0,10,10);kadife(q,-10,-10,20,20,RK.yakut);kontur(q,1,'#3d0815')});
 for(const s of[-1,1]){const x=cx+Math.cos(a)*L*s,y=cy+Math.sin(a)*L*s,p=y+ay;cizgi(`M${x},${y}L${x-80},${p}M${x},${y}L${x+80},${p}M${x},${y}L${x},${p}`,3,'#5e3a10');cizgi(`M${x},${y}L${x-80},${p}M${x},${y}L${x+80},${p}M${x},${y}L${x},${p}`,1.6,'#f0cd78');
  if(s<0)[...Array(Math.min(4,o.nAl))].forEach((_,i)=>{const[tur,model,ayar]=AKSAM[i];taki({id:i,tur,model,ayar,kir:0},x+(i-(Math.min(4,o.nAl)-1)/2)*34,p-22-(i%2)*8,.58,false)});
  else{const k=Math.min(12,Math.ceil(o.satis/220));for(let i=0;i<k;i++)altinPul(x-42+(i%4)*28+(i>>2)*6,p-10-(i>>2)*13,14)}
  hazir('kefe2',x,p,[-98,-14,196,56],()=>{const p=P2('M-91,-5Q0,8 91,-5C84,22 40,32 0,32C-40,32 -84,22 -91,-5Z');dusGolge(p,2,6,9);g.fillStyle=yatay(-91,91,'#7d4e16','#e6b754','#fbe6a8','#c8913a','#e3b352','#7d4e16');g.fill(p);icGolge(p,0,-4,7,'rgba(70,34,0,.5)');kontur(p,1.2,'#5e3a10')});
  Y(s<0?'Alışlar':'Satışlar',x,p+54,20,'#e9cf9c','center',700);Y(tl(s<0?o.alis:o.satis)+' ₺',x,p+83,30,'#fff3d6')}
 // sağda günün hesabı
 const x=730,w=470,h=Math.min(H-44,560),y=(H-h)/2;kart(x,y,w,h);
 Y(G.gun+'. gün bitti',x+w/2,y+48,33,INK);
 Y(kar>=0?'Dükkân büyüdü':'Dükkân küçüldü',x+38,y+98,21,'#7d5a34','left',700);Y((kar>=0?'+':'−')+tl(Math.abs(kar))+' ₺',x+w-38,y+97,35,kar>=0?RK.zumrut2:RK.yakut,'right');
 cizgi(`M${x+38},${y+124}H${x+w-38}`,1.2,'#cf9a3c');
 const l=[['Müşteri',`${o.nAl} alış, ${o.nSat} satış`]],di=Math.round(G.itibar-o.itibar);if(o.kacan)l.push(['Eli boş giden',o.kacan+'']);l.push(['İtibar',Math.round(G.itibar)+(di?` (${di>0?'+':'−'}${Math.abs(di)})`:'')]);l.push(['Kasa',tl(G.para)+' ₺'],['Vitrin',stok().length+' takı'],['Has altın',grm(G.has)+' g']);if(o.yakalanan)l.push(['Yakalanan sahte',o.yakalanan+'']);if(o.yutulan)l.push(['Alınan sahte',o.yutulan+'']);
 let q=y+149;const ar=h>510?35:31;for(const[a1,b1]of l){Y(a1,x+38,q,21,'#7d5a34','left',500);Y(b1,x+w-38,q,21,INK,'right',700);q+=ar}
 const sn=o.not.slice(0,Math.max(1,Math.floor((y+h-102-q)/30)));q+=6;for(const[,s]of sn){percin(x+48,q,6);sigdir(s,x+64,q,19,w-104,RK.yakut,'left',700);q+=29}
 if(!sn.length&&o.nAl+o.nSat){muhur(x+48,q,.5);Y(o.enIyi?`En iyi alışın ${tl(o.enIyi)} ₺ kazandırdı`:'Temiz bir gün oldu',x+64,q,19,RK.zumrut2,'left',700)}
 dugme(x+w/2-150,y+h-84,300,60,G.gun===AYAR.sonGun&&!G.bitti?'Haftayı gör':'Ertesi gün',()=>{Ses.cal('tikla');ertesi()},{b:27});carkDugme();
}
/* ---- Beşinci günün sonu ---- */
function sonCiz(){
 ser('giris',arkaGiris);perde(.66);const v=dukkanDeger(),b=G.basDeger||v,k=v-b,yl=k>b*.28?3:k>b*.12?2:k>0?1:0,w=760,h=Math.min(H-50,500),x=(W-w)/2,y=(H-h)/2;
 kart(x,y,w,h);
 Y('İlk haftan bitti',x+w/2,y+56,39,INK);
 for(let i=0;i<3;i++){const X=x+w/2+(i-1)*122,o=i<yl,z=az?1:cl(G.sn*1.6-i*.4);g.save();g.translate(X,y+136);g.scale(.8+.2*z,.8+.2*z);if(o)taki({id:i+2,tur:'bilezik',model:0,ayar:22,kir:0},0,0,.95,false);else{g.setLineDash([9,8]);cizgi(elips(0,0,45,36),2.6,'#c9a27c');g.setLineDash([])}g.restore()}
 Y(['Zor bir hafta oldu. Bir daha dene, elin alışır.','Dükkân ayakta kaldı. Eli iyi bir kuyumcu olacaksın.','Çarşı seni konuşuyor. Güzel iş çıkardın.','Çarşının en iyi terazisi sende!'][yl],x+w/2,y+212,23,'#7d5a34','center',500);
 [['Dükkânın değeri',tl(v)+' ₺'],['İlk günden beri',(k>=0?'+':'−')+tl(Math.abs(k))+' ₺'],['İtibar',Math.round(G.itibar)+'']].forEach(([a,c],i)=>{const X=x+w*(i+.5)/3;Y(a,X,y+260,18,'#8a5a24','center',700);Y(c,X,y+294,31,i===1?(k>=0?RK.zumrut2:RK.yakut):INK)});
 Y('Sırada elmas ve yakut var.',x+w/2,y+342,20,RK.yakut,'center',700);
 dugme(x+90,y+h-92,320,62,'Dükkâna devam et',()=>{Ses.cal('tikla');G.gun++;sabah()},{b:26});dugme(x+430,y+h-92,240,62,'Baştan başla',()=>{Ses.cal('tikla');yeniOyun()},{t:'ikincil',b:23});carkDugme();
}
function molaCiz(){
 BTN=[];perde(.55);const w=450,h=410,x=(W-w)/2,y=(H-h)/2;kart(x,y,w,h);Y('Mola',x+w/2,y+50,35,INK);
 dugme(x+50,y+84,w-100,64,'Devam et',()=>{G.dur=false;Ses.cal('tikla')},{b:27});
 dugme(x+50,y+160,w-100,58,'Ayarlar',penAc('ayar'),{t:'altin',b:23});
 dugme(x+50,y+230,w-100,58,'Başarımlar',penAc('basarim'),{t:'altin',b:23});
 dugme(x+50,y+300,w-100,58,'Giriş ekranı',()=>{sakla();G.dur=false;G.ekran='giris';G.m=null;G.fis=null;G.bil=null;d=null;Ses.cal('tikla')},{t:'ikincil',b:23});
}
