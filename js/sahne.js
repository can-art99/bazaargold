/* ============ OYUN EKRANI ============ */
let BTN=[];const US=9,UH=54;
/* ---- düğme: pirinç çerçeveli mine levha ---- */
const MINE={ana:['#1f5a4b','#17493d','#0c2c25','#f7efdd'],altin:['#e3bd74','#cfa253','#8f6828','#33200c'],ikincil:['#f1e8d5','#e2d5ba','#a8977a','#3d2a1c'],kirmizi:['#a33a48','#8a2a38','#4d1220','#fbeee4']};
function dugme(x,y,w,h,s,f,o={}){
 const bas=d?.ne==='dugme'&&d.x0===x&&d.y0===y,t=o.t||'ana',c=MINE[t],k=o.kapali;g.save();if(k)g.globalAlpha*=.45;
 hazir(`dg${w|0}_${h|0}_${t}${bas?1:0}`,x,y,[-8,-4,w+16,h+18],()=>{const p=kutu(0,bas?1.5:0,w,h,7);dusGolge(p,0,bas?1:4,bas?3:7,'rgba(14,5,0,.5)');g.fillStyle=c[2];g.fill(kutu(0,bas?2:3,w,h,7));g.fillStyle=bas?c[1]:dikey(0,h,c[0],c[1]);g.fill(p);g.save();g.clip(p);g.fillStyle=tuy();g.globalAlpha=.5;g.fillRect(0,0,w,h);g.restore();icGolge(p,0,1,1,`rgba(255,248,230,${t==='ikincil'?.8:.3})`)});
 if(s)sigdir(s,x+w/2,y+h/2+(bas?1:0),o.b||25,w-20,c[3]);o.ic?.(x+w/2,y+h/2);g.restore();
 if(!k)BTN.push({x:x-3,y:y-3,w:w+6,h:h+6,f,x0:x,y0:y});
}
// üst bandın mine göstergesi
const plaka=(x,w)=>hazir('plk'+w,x,US,[-6,-4,w+12,UH+12],()=>{const p=kutu(0,0,w,UH,7);g.fillStyle='rgba(12,7,4,.5)';g.fill(p);icGolge(p,0,2,5,'rgba(0,0,0,.5)');icGolge(p,0,-1,1,'rgba(255,230,190,.12)')});
const altinPul=(x,y,r=13)=>hazir('pul'+r,x,y,[-r-4,-r-4,2*r+8,2*r+9],()=>{const p=elips(0,0,r,r);dusGolge(p,.6,1.8,2.4,'rgba(0,0,0,.5)');g.fillStyle=capraz(-r,-r,r,r,'#fff0b4','#f1bd3f','#b87516','#f3c95c');g.fill(p);kontur(p,1,'#6b3f0a');kontur(elips(0,0,r*.78,r*.78),.9,'#9a6014');g.save();g.translate(.5,.7);Y('₺',0,0,r*1.15,'#fff3bf');g.restore();Y('₺',0,0,r*1.15,'#7a4608')});
// itibar: mühür yıldızı
const muhur=(x,y,o=1)=>hazir('muhur'+o,x,y,[-20*o,-20*o,40*o,42*o],()=>{g.scale(o,o);const yl=(r,r2,n)=>{const p=new Path2D();for(let i=0;i<n*2;i++){const a=T*i/n/2-Math.PI/2,k=i%2?r2:r;p[i?'lineTo':'moveTo'](Math.cos(a)*k,Math.sin(a)*k)}p.closePath();return p};const a=yl(15.5,12.6,14);dusGolge(a,.6,2,3);g.fillStyle=capraz(-14,-14,14,14,'#e2566c','#a8263f','#6b1127');g.fill(a);icGolge(a,1,1.4,1.5,'rgba(255,230,220,.7)');kontur(a,1,'#4a0a18');const b=yl(8.6,3.8,5);g.fillStyle=dikey(-9,9,'#fff3c0','#e5b355');g.fill(b);kontur(b,.8,'#7a4608')});
function ust(){
 const w=W+2*ex+20;hazir('band',-ex-10,-ey-6,[0,0,w,100+ey],()=>{const y=84+ey;dusGolge(kutu(0,-10,w,y+10,0),0,4,9,'rgba(0,0,0,.6)');ahsap(kutu(0,-6,w,y+6,0),0,-6,w,y+6,{k:0,c:'#39210f',c2:'#4d2f1a'});g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,y-3,w,3);g.fillStyle='rgba(255,226,180,.18)';g.fillRect(0,y-4,w,1)});
 const o=US+UH/2;plaka(14,300);
 altinPul(44,o,14);sigdir(tl(G.para),66,o,28,96,'#ffe9ad','left');
 muhur(194,o,1);Y(Math.round(G.itibar)+'',217,o,26,'#ffe9ad','left');
 // günün müşterileri: sedef baklavalar
 Y(G.gun+'. gün',334,o,29,'#fbe6b4','left');const n=G.toplam,k=G.gelen-(G.m?1:0);
 for(let i=0;i<n;i++){const x=452+i*28,h=i<k?'altin':i===k&&G.m?'simdi':'bos';hazir('bk'+h,x,o,[-13,-14,26,29],()=>{const p=P2('M0,-11L10,0L0,11L-10,0Z');g.fillStyle=h==='altin'?dikey(-11,11,'#ffe9a0','#d8a340','#a86c1e'):h==='simdi'?dikey(-11,11,'#ffffff','#e6efe9','#cfe0da'):'#331b0e';if(h!=='bos')dusGolge(p,0,1.6,2.4);g.fill(p);if(h==='bos')icGolge(p,1,2,3,'rgba(0,0,0,.8)');kontur(p,1.2,h==='bos'?'#a9793a':'#5e3a10');if(h==='altin')cizgi('M-4,0l3,3.4 5,-6.4',2,'#5a3208')})}
 if(!G.m&&!G.sira.length&&!G.pota){const z=1+.02*Math.sin(G.sn*5);g.save();g.translate(1070,o);g.scale(z,z);g.translate(-1070,-o);dugme(966,US,208,UH,'Günü bitir',gunBitir,{b:26,t:'kirmizi'});g.restore()}
 else if(G.m||G.sira.length)Y(G.ozet&&G.ozet.nAl+G.ozet.nSat?`Alış ${G.ozet.nAl}, satış ${G.ozet.nSat}`:'',1168,o,21,'#e7cf9c','right',700);
 plaka(1194,62);BTN.push({x:1190,y:4,w:72,h:66,f:()=>{G.dur=true;Ses.cal('tikla')}});for(const s of[-1,1]){g.fillStyle='#ffe9ad';g.fill(kutu(1225+s*7.5-3.6,o-12,7.2,24,2))}
}
/* ---- kur tabelası: ışıklı rakamlar ---- */
function levha(){
 const L=levhaBoy(),F=has(),e=G.gun>1?Math.round(AYAR.taban*GF(G.gun-1)):F,h=(L-54)/4;
 Y('BUGÜN 1 GRAM',36,115,15.5,'#e9dcc0','left');Y('oyun ₺',232,115,14,'#8f8676','right',500);cizgi('M32,127H236',1,'#4a4034');
 [[22,'916'],[18,'750'],[14,'585']].forEach(([a,m],i)=>{const y=129+h*(i+.5);Y(a+' ayar',36,y,20,'#f6ecd6','left',800);led(m,154,y,h*.44,'#3fd08a');led(fiyat(a),232,y,h*.66,'#ff9d2a','right',3)});
 const y=129+h*3.5;Y('Has altın',36,y,20,'#ffd45e','left',800);led(F,232,y,h*.66,'#ffd23a','right',3);
 if(e!==F){g.fillStyle=F>e?'#3fd08a':'#ff5a4a';g.fill(P2(F>e?`M136,${y+6}l8,-13 8,13Z`:`M136,${y-6}l8,13 8,-13Z`))}
}
function balon(m){
 if(m.gir<.95||m.cik>.6)return;const x=582,w=284,y=92,l=sar(m.soz,21,w-34),is=!m.bitti&&m.is!=='sat';
 const h=30+l.length*26+(is?46:0)+(m.bitti?-2:22),t=y+44,a=az?1:Math.min(1,(m.yaz||0)*6+.4);
 g.save();g.translate(x,t);g.scale(a,a);g.translate(-x,-t);
 hazir(`bln${h|0}`,x,y,[-46,-6,w+58,h+24],()=>{const p=P2(`M14,0H${w-14}q14,0 14,14V${h-14}q0,14 -14,14H14q-14,0 -14,-14V56C-12,54 -26,46 -36,34C-22,38 -10,36 0,28V14q0,-14 14,-14Z`);dusGolge(p,2,6,10,'rgba(14,5,0,.5)');g.fillStyle='#f6eedd';g.fill(p);icGolge(p,0,1,1,'rgba(255,255,255,.9)')});
 l.forEach((s,i)=>Y(s,x+w/2,y+29+i*26,21,INK,'center',600));let Y0=y+24+l.length*26;
 if(is){const yy=Y0+18;hazir('istek',x+13,Y0-2,[-2,-2,w-22,46],()=>{const p=levhaYol(0,0,w-26,40,6);g.fillStyle=RK.zumrut;g.fill(p);icGolge(p,1,2,4,'rgba(0,0,0,.45)');});
  if(m.is==='gram'){altinTane(x+40,yy,8);altinTane(x+31,yy+5,6);altinTane(x+48,yy+5,6);sigdir(m.gr+' gram altın',x+64,yy,22,w-94,'#ffe9ad','left')}
  else{taki({id:0,tur:m.ist.tur,model:m.ist.model,ayar:m.ist.ayar,tas:m.ist.tas,kir:0.001},x+42,yy,.32,false);sigdir(`${m.ist.ayar} ayar, ${m.ist.tas?grm(m.ist.kr)+' kr':m.ist.gram+' g'} ${adi(m.ist)}`,x+68,yy,20,w-96,'#ffe9ad','left')}Y0+=46}
 if(!m.bitti){const o=m.kal/m.sab,q=kutu(x+18,Y0+2,w-36,9,4.5);g.fillStyle='#dccaa4';g.fill(q);g.save();g.clip(q);g.fillStyle=o>.5?RK.zumrut2:o>.25?'#e0a030':RK.yakut;g.fillRect(x+18,Y0+2,(w-36)*cl(o),9);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(x+18,Y0+3,(w-36)*cl(o),2.6);g.restore();kontur(q,1.2,'#7d5a2c')}
 g.restore();
 if(is&&!G.fis&&m.yaz>.5)dugme(x+w-116,y+h+8,112,42,'Bizde yok',yokDe,{t:'ikincil',b:19});
}
/* ---- terazi: fildişi mineli kuyumcu terazisi ---- */
function teraziCiz(){
 const x=130,y=PANY,b=H-16,yuk=teraziYuk(),inme=yuk?Math.min(5,2+yuk*.12):0,v=G.terG||0,gh=Math.min(52,b-y-58);
 const oy=(yuk&&G.terT<.75)?Math.sin(G.terT*24)*(.75-G.terT)*v*.1:0,cy=tezY(tezUzun()?581:560)-2;
 led((Math.round(Math.max(0,v+oy)*10)/10).toFixed(1),x+22,cy,25,'#5df0a8','right',5);Y('gram',x+29,cy+4,13.5,'#8fd8b4','left',700);
 // kefe
 if(G.gran>.02&&d?.ne!=='kese')yigin(x,y-14+inme,G.gran);
 return inme;
}
// parlak altın tanesi
const altinTane=(x,y,r)=>{E(x,y,r,r*.84,'#7a4308');E(x-r*.06,y-r*.06,r*.88,r*.74,'#d8932a');E(x-r*.16,y-r*.2,r*.62,r*.5,'#f8c84a');E(x-r*.3,y-r*.34,r*.24,r*.18,'#fffbe0')};
// Altın taneleri yığını
function yigin(x,y,gr,gen=1){const w=Math.min(72,18+Math.sqrt(gr)*15)*gen,h=Math.min(34,4+gr*1.9);
 hazir(`yig${Math.round(gr*6)}_${gen}`,x,y,[-w-10,-h-12,2*w+20,h+34],()=>{const n=Math.min(230,Math.ceil(gr*14)+4);let s=17;const z=()=>(s=(s*16807)%2147483647)/2147483647,p=P2(`M${-w},2Q${-w*.5},${-h*1.1} 0,${-h}Q${w*.5},${-h*1.1} ${w},2Q0,13 ${-w},2Z`);dusGolge(p,2,3,4,'rgba(40,18,0,.6)');g.fillStyle='#8a4e0e';g.fill(p);
  const l=[];for(let i=0;i<n;i++){const X=(z()*2-1)*w,ust=-h*Math.pow(1-(X/w)**2,.7)*.95,al=2+8*(1-(X/w)**2);l.push([X,lerp(ust,al,z())])}l.sort((a,b)=>a[1]-b[1]);for(const[X,Y0]of l)altinTane(X,Y0,3+z()*1.5)})}
function kese(x,y,gr){hazir('kese',x,y,[-50,-46,100,92],()=>{const p=P2('M-22,-18C-46,6 -38,34 0,35C38,34 46,6 22,-18Q0,-10 -22,-18Z');dusGolge(p,3,6,8);kadife(p,-46,-20,92,58,RK.yakut);kontur(p,1.3,'#3d0815');const u=P2('M-22,-18L-29,-35Q-14,-27 0,-36Q14,-27 29,-35L22,-18Q0,-10 -22,-18Z');boya(u,'#c23a54',{d:4});cizgi('M-23,-17Q0,-8 23,-17',4.6,'#6b4016');cizgi('M-23,-17Q0,-8 23,-17',2.8,'#f0c260');cizgi('M14,-13C24,-8 22,4 27,10',2,'#e0ac4a');percin(27,12,3)});kagit(x-27,y,54,24,5);sigdir(grm(gr)+' g',x,y+12,18,48,INK)}
/* ---- mihenk ---- */
function mihenkCiz(){
 if(!acik('mihenk'))return;const q=YR.tas,i=G.iz,y=q.y+q.h*.57;
 if(!i){if(!d||d.ne!=='asit')Y(d?.ne==='taki'?'Buraya sürt':'Mihenk taşı',q.x+q.w/2,q.y+q.h*.75,18,d?.ne==='taki'?'#ffe08a':'#a49a88','center',700)}
 else{const a=i.asit?cl(i.at/1.3):0,w=26+84*i.l,tip=i.u.sahte?'sahte':i.u.ayar;cizikIz(q.x+q.w/2,y,w,q.h*.27,tip,a,3);
  if(i.asit&&i.at<2.4){const o=cl(2.4-i.at),s=!!i.u.sahte;g.save();g.globalAlpha=o*.45;const p=kutu(q.x+18,y-4,q.w-36,q.h*.33+8,14);g.fillStyle=s?'#7fc85a':'#e8f3e0';g.fill(p);g.restore();
   for(let k=0;k<(s?16:6);k++){const v=(i.at*1.3+k*.137)%1,X=q.x+26+(k*37)%(q.w-52),Y1=y+q.h*.3-v*q.h*.34,r=2.5+k%3*1.6;g.save();g.globalAlpha=o*(1-v);E(X,Y1,r,r,s?'rgba(190,240,130,.55)':'rgba(244,250,240,.5)');kontur(elips(X,Y1,r,r),.9,s?'#4f8a2a':'#c8d8c8');E(X-r*.3,Y1-r*.35,r*.28,r*.22,'#ffffff');g.restore()}}
  if(!i.asit&&i.l>.3)Y('Asit damlat',q.x+q.w/2,q.y+q.h-16,16.5,'#ffe08a','center',700)}
 if(d?.ne!=='asit')asitSise(YR.asit.x,YR.asit.y);
}
// kehribar camlı damlalık şişe (gorsel/alet-asit.webp)
const aletRes=(ad,x,y,w,h,gol=1)=>{g.save();if(gol)golgeAyar(2,4,6,'rgba(14,5,0,.55)');g.drawImage(SAHNE['alet-'+ad],x,y,w,h);g.restore()};
function asitSise(x,y,a=0){g.save();g.translate(x,y);if(a)g.rotate(a);hazir('asit',0,0,[-34,-78,72,130],()=>{if(!a)yerGolge(3,40,28,7,.5);aletRes('asit',-30,-74,60,124,!a);Y('Asit',0,20.5,14,'#6b1127')},a?1.6:1);g.restore()}
/* ---- aletler ---- */
function buyutecCiz(x,y,o=1){hazir('byt',x,y,[-34,-34,82,86],()=>{const p=elips(0,0,22,22),q=g.createRadialGradient(-7,-8,1,0,0,22);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(.5,'rgba(214,234,228,.5)');q.addColorStop(1,'rgba(120,160,150,.45)');g.fillStyle=q;g.fill(p);aletRes('mercek',-44,-44,88,88);cizgi('M-13,-5Q-10,-14 -1,-15',2.6,'rgba(255,255,255,.85)')},o)}
function bezCiz(x,y,o=1){hazir('bez',x,y,[-42,-37,86,78],()=>aletRes('bez',-38,-33,76,66),o)}
function miknatisCiz(x,y,o=1,a=0){g.save();g.translate(x,y);if(a)g.rotate(a);hazir('mik',0,0,[-38,-40,78,84],()=>aletRes('miknatis',-34,-36,68,72),o);g.restore()}
// Elmas kalemi: ucu (x,y) noktasında. n: yanan ışık, r: rengi
function kalemCiz(x,y,o=1,a=0,n=0,r='#58f09a'){g.save();g.translate(x,y);if(a)g.rotate(a);hazir('kalem',0,0,[-4,-22,162,48],()=>aletRes('kalem',-2,-17,150,34),o);for(let i=0;i<n;i++){const X=(56.5+i*8.7)*o;isikHale(X,0,8*o,rgb(r).join(','),.8);E(X,0,2*o,2*o,r);E(X-.5*o,-.6*o,.8*o,.8*o,'#ffffff')}g.restore()}
const isikCiz=(x,y,o=1)=>hazir('isikk',x,y,[-30,-30,72,76],()=>{E(0,0,19,19,'rgba(255,240,205,.35)');aletRes('isik',-39,-39,78,78)},o);
/* Taşın içi: ışığın altında büyür. Camda yuvarlak kabarcık, gerçek taşta ince iğne, kusurluda çatlak görünür */
function tasIci(u){const t=TASLAR[u.tas].r,tur=u.tasSahte?u.tas==='elmas'?'bos':'cam':u.kalite;hazir('ici'+u.id+tur,0,0,[-72,-72,144,144],()=>{
 let s=u.id*7919+13;const z=()=>(s=(s*16807)%2147483647)/2147483647,R0=62,nk=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r],p=new Path2D();for(let i=0;i<16;i++){const q=nk(T*i/16,R0);p[i?'lineTo':'moveTo'](...q)}p.closePath();
 const q=g.createRadialGradient(-14,-18,4,0,0,R0);q.addColorStop(0,t[5]);q.addColorStop(.4,t[4]);q.addColorStop(.8,t[3]);q.addColorStop(1,t[2]);g.fillStyle=q;g.fill(p);g.save();g.clip(p);
 for(let i=0;i<16;i++){const a=T*i/16,b=T*(i+1)/16,m=(a+b)/2,k=z();g.fillStyle=sf(k<.5?t[1]:t[6],.10+.22*z());g.beginPath();g.moveTo(...nk(a,R0));g.lineTo(...nk(b,R0));g.lineTo(...nk(m,36));g.fill();if(i%2)continue;g.fillStyle=sf(z()<.5?t[2]:t[6],.10+.16*z());g.beginPath();g.moveTo(...nk(a-T/16,36));g.lineTo(...nk(a+T/16,36));g.lineTo(0,0);g.fill()}
 const tb=new Path2D();for(let i=0;i<8;i++)tb[i?'lineTo':'moveTo'](...nk(T*(i+.5)/8,37));tb.closePath();kontur(tb,1,sf(t[6],.5));for(let i=0;i<8;i++){const a=T*(i+.5)/8;g.beginPath();g.moveTo(...nk(a,37));g.lineTo(...nk(a-T/16,R0));g.moveTo(...nk(a,37));g.lineTo(...nk(a+T/16,R0));g.lineWidth=.8;g.strokeStyle=sf(t[6],.36);g.stroke()}
 if(tur==='cam'){for(let i=0;i<3;i++){const y=-30+i*26+z()*10;cizgi(`M-60,${y}Q-20,${y-16-z()*10} 8,${y+4}T62,${y-6}`,2.2,sf(t[1],.28))}for(let i=0;i<13;i++){const[x,y]=nk(z()*T,Math.sqrt(z())*48),r=2+z()*4.6;E(x,y,r,r,sf(t[1],.4));kontur(elips(x,y,r,r),1.1,sf(t[0],.8));E(x-r*.3,y-r*.35,r*.36,r*.3,'#ffffff')}}
 else if(tur==='temiz'){for(let i=0;i<4;i++){const[x,y]=nk(z()*T,z()*40),a=z()*T;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*7,y+Math.sin(a)*7);g.lineWidth=.8;g.strokeStyle=sf(t[0],.5);g.stroke()}}
 else if(tur==='kusurlu'){for(let k=0;k<2;k++){let[x,y]=nk(z()*T,46),a=Math.atan2(-y,-x)+z()*.6-.3;const n=[[x,y]];for(let i=0;i<8;i++){a+=(z()-.5)*1.3;x+=Math.cos(a)*9;y+=Math.sin(a)*9;n.push([x,y]);if(z()<.55){const c=a+(z()<.5?1:-1)*.9;cizgi(`M${x},${y}l${Math.cos(c)*9},${Math.sin(c)*9}`,1.2,'rgba(255,255,255,.75)')}}const s2='M'+n.map(v=>v.join(',')).join('L');cizgi(s2,4,sf(t[0],.45));cizgi(s2,1.9,'#ffffff')}for(let i=0;i<26;i++)E(12+z()*26,-30+z()*24,.9+z(),.9+z(),sf(t[0],.5))}
 g.restore();kontur(p,1.6,t[1])});}
/* Taş ışığı: karanlık alanda taşın içi. Taşın üstünde değilse altındakini büyütür */
function isikli(x,y){const r=74,u=tasBul(x,y,40);g.save();g.translate(x,y);g.save();g.clip(elips(0,0,r,r));g.fillStyle='#0b0d12';g.fillRect(-r,-r,2*r,2*r);
 if(u){isikHale(0,0,r,'255,240,205',.28);const b=az?0:Math.sin(G.sn*2)*.05;g.save();g.rotate(b);tasIci(u);g.restore();yildiz(-20+Math.sin(G.sn*1.7)*8,-26,9+4*Math.sin(G.sn*4))}
 else{const k=1.7;for(const u of hepsi()){if(u.x===undefined||Math.hypot(u.x-x,u.y-y)>r/k+75*u.o)continue;taki(u,(u.x-x)*k,(u.y-y)*k,u.o*k,false)}}
 g.restore();hazir('isikUst',0,0,[-152,-152,306,310],()=>aletRes('isik',-150,-150,300,300));g.restore()}
const ALETC={buyutec:buyutecCiz,bez:bezCiz,miknatis:miknatisCiz,kalem:(x,y,o=1)=>kalemCiz(x-37*o,y+16*o,o*.62,-.42,0),isik:isikCiz};
function aletler(){for(const k of['buyutec','bez','miknatis'])if(acik(k)){const q=YR.alet(k),el=d?.ne==='alet'&&d.alet===k;if(!el)ALETC[k](q.x,q.y-10,q.h<84?.86:1.04);sigdir({buyutec:'Büyüteç',bez:'Bez',miknatis:'Mıknatıs'}[k],q.x,q.y+q.h/2-(q.h<84?13:12),15,64,'#fff3d8')}
 for(const k of['kalem','isik'])if(acik(k)){const q=YR.raf(k),el=d?.ne==='alet'&&d.alet===k,o=Math.min(1,q.h/74);if(!el)k==='kalem'?kalemCiz(q.x-73*.68,q.y-7*o,.68):isikCiz(q.x-3,q.y-8*o,.74*o);Y(ALET[k].ad,q.x,q.y+q.h/2-15,14.5,'#fff3d8')}}
/* Büyüteç: altındakini büyütür, damga yalnız burada görünür */
function mercek(x,y){
 const r=78,k=2.1;g.save();g.translate(x,y);
 g.save();const p=elips(0,0,r,r);g.clip(p);g.fillStyle='#1c3266';g.fillRect(-r,-r,2*r,2*r);isikHale(-14,-16,r*1.2,'150,180,240',.35);
 for(const u of hepsi()){if(u.x===undefined||Math.hypot(u.x-x,u.y-y)>r/k+75*u.o)continue;const o=u.o*k;g.save();g.translate((u.x-x)*k,(u.y-y)*k);const e=olc;taki(u,0,0,o,false);g.scale(o,o);olc=o;damgaCiz(u);g.restore();olc=e}
 g.restore();hazir('mercekUst',0,0,[-152,-152,306,310],()=>{const p=elips(0,0,r,r);const q=g.createRadialGradient(0,0,r*.7,0,0,r);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,10,30,.55)');g.fillStyle=q;g.fill(p);aletRes('mercek',-150,-150,300,300);g.fillStyle='rgba(255,255,255,.26)';g.fill(P2(`M${-r*.78},${-r*.18}Q${-r*.6},${-r*.76} ${-r*.02},${-r*.84}Q${-r*.42},${-r*.56} ${-r*.52},${-r*.08}Z`))});g.restore();
}
function kasik(x,y){g.save();g.translate(x,y);hazir('kasikSap',0,0,[-26,-62,96,54],()=>{const p=P2('M-20,-27L50,-52Q62,-55 61,-46Q60,-42 52,-40L-12,-15Z');dusGolge(p,2,5,6);ahsap(p,-22,-56,86,44,{c:'#5a2f16',c2:'#8a5732',d:3});percin(53,-47,2.6)});g.translate(-46,-24);g.rotate(d?.dok?-.42:-.08);
 hazir('kasik',0,0,[-42,-34,84,64],()=>{const p=P2('M-33,-8Q0,-14 33,-8Q31,18 0,21Q-31,18 -33,-8Z');dusGolge(p,2,5,6);g.fillStyle=yatay(-33,33,'#7d4e16','#f0c866','#fff0bc','#c8913a','#7d4e16');g.fill(p);icGolge(p,-1,-3,5,'rgba(70,34,0,.5)');kontur(p,1.2,'#5e3a10');let s=29;const z=()=>(s=(s*16807)%2147483647)/2147483647,l=[];for(let i=0;i<54;i++){const X=z()*58-29;l.push([X,-7-z()*12*(1-(X/31)**2)])}l.sort((a,b)=>a[1]-b[1]);for(const[a,b]of l)altinTane(a,b,3.1+z());cizgi('M-33,-7Q0,-1 33,-7',2.2,'#e9bd5f')});g.restore()}
/* ---- fiş: değer biçme ve teklif ---- */
function fisCiz(){
 const f=G.fis;if(!f||!G.m)return;f.t=Math.min(1,f.t+.07);const TS=f.mod==='al'&&f.u.tas?50:0,q=YR.fis,k=1-(1-(az?1:f.t))**3,{x,w}=q,y=q.y-TS+(1-k)*(B+20+TS),h=q.h+TS,al=f.mod==='al',u=f.u,s=(h-TS-244)/5;
 g.save();hazir('fis'+TS,x,y,[-12,-10,w+24,h+30],()=>{let p='M0,0';for(let i=0;i<w/10;i++)p+=`Q${i*10+5},5 ${Math.min(w,i*10+10)},0`;p=P2(p+`V${h+14}H0Z`);dusGolge(p,1,6,12,'rgba(0,0,0,.6)');g.fillStyle='#f5eddc';g.fill(p);g.save();g.clip(p);g.fillStyle=tuy();g.globalAlpha=.5;g.fillRect(0,0,w,h+14);g.restore();icGolge(p,0,0,14,'rgba(150,96,30,.18)');});
 // satır 1: bulgular
 const y1=y+28+s*.5;sigdir(u.tart||!al?u.tas?grm(u.gram)+' g, '+grm(u.kr)+' karat':grm(u.gram)+' gram':'Tartılmadı',x+20,y1,u.tart||!al?25:20,u.tas?168:300,u.tart||!al?INK:'#9a7a58','left');
 const nt=al?[u.okundu?(u.damga?'Damga '+u.damga:'Damgasız'):'',f.mik==='ceker'?'Mıknatıs çekti!':f.mik?'Mıknatıs çekmedi':''].filter(Boolean):[u.kir>.3?'Mat':'Parlak'];
 if(TS){const a=nt.join(', '),b=[{elmas:'Gerçek elmas',degil:'Elmas değil'}[u.kalem],{temiz:'İçi temiz',kabarcik:'Kabarcıklı',catlak:'İçi çatlak'}[u.isik]].filter(Boolean);nt.length=0;if(a){nt.push(a);if(b.length)nt.push(b.join(', '))}else nt.push(...b)}
 nt.forEach((t,i)=>sigdir(t,x+w-20,y1+(nt.length>1?-9+i*20:0),nt.length>1?17:20,TS?164:180,/çekti!|değil|Kabarcık|çatlak/.test(t)?'#b3203a':'#17695a','right',800));
 cizgi(`M${x+18},${y1+20}H${x+w-18}`,1,'#d8b98a');
 // satır 2: ayar
 const y2=y1+48+s;Y('Ayar',x+20,y2,22,INK,'left');
 [14,18,22].forEach((a,i)=>{const X=x+92+i*88,sec=f.ayar===a;if(al)dugme(X,y2-22,80,44,a+'',()=>{f.ayar=a;Ses.cal('tikla');fisHesap()},{t:sec?'altin':'ikincil',b:25});else if(sec)dugme(X,y2-22,80,44,a+'',()=>{},{t:'altin',b:25})});
 // taşlı takıda: taş kararı
 if(TS){Y('Taş',x+20,y2+TS,22,INK,'left');[['temiz','Temiz'],['kusurlu','Çatlak'],['sahte','Sahte']].forEach(([a,ad],i)=>dugme(x+92+i*88,y2+TS-22,80,44,ad,()=>{f.tas=a;Ses.cal('tikla');G.ipuc.tas=1;fisHesap()},{t:f.tas===a?a==='sahte'?'kirmizi':'altin':'ikincil',b:19}))}
 // satır 3: değer ve teklif
 const y3=y2+TS+47+s;Y((f.u.tas?'Değeri ':'Altın değeri ')+(f.deger?tl(f.deger)+' ₺':'?'),x+20,y3-1,18.5,'#7d5a34','left',700);Y(tl(f.teklif)+' ₺',x+w-20,y3-2,30,al?RK.yakut:RK.zumrut,'right');
 // satır 4: çubuk
 const y4=y3+33+s,x0=x+66,x1=x+w-66,o=cl((f.teklif-f.alt)/(f.ust-f.alt)),X=lerp(x0,x1,o),ad=()=>f.teklif<500?5:10;
 for(const[i,X2]of[[-1,x+34],[1,x+w-34]]){hazir('artieksi'+i,X2,y4,[-22,-20,44,44],()=>{const p=elips(0,0,17,17);dusGolge(p,0,2.4,3);g.fillStyle=pirincD(-17,17);g.fill(p);kontur(p,1,'#5e3a10');const q=elips(0,0,13.6,13.6);g.fillStyle='#fbf4e3';g.fill(q);icGolge(q,1,2,3,'rgba(90,50,10,.4)');cizgi(i<0?'M-6,0h12':'M-6,0h12M0,-6v12',2.8,'#4a2f1c')});BTN.push({x:X2-27,y:y4-25,w:52,h:50,f:()=>{f.teklif=cl(f.teklif+i*ad(),5,99999);Ses.cal('tikla')}})}
 {const r=kutu(x0,y4-5,x1-x0,10,5);g.fillStyle='#d9c59c';g.fill(r);g.save();g.clip(r);g.fillStyle=al?RK.yakut:RK.zumrut2;g.fillRect(x0,y4-5,X-x0,10);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x0,y4-4,X-x0,3);g.restore();kontur(r,1.2,'#7d5a2c')}
 if(f.deger){const n=lerp(x0,x1,cl((f.deger-f.alt)/(f.ust-f.alt)));cizgi(`M${n},${y4-13}v26`,2.4,'#b9781f')}
 altinPul(X,y4,17);BTN.push({x:x0-14,y:y4-26,w:x1-x0+28,h:52,sur:v=>{const t=yuv(lerp(f.alt,f.ust,cl((v-x0)/(x1-x0))));if(t!==f.teklif){f.teklif=t;Ses.cal('surgu',.045)}}});
 // satır 5: düğmeler
 const y5=y+h-60,kr=f.karsi;dugme(x+14,y5,kr?92:112,52,al?'Alma':'Vazgeç',vazgec,{t:'ikincil',b:21});
 if(kr)dugme(x+112,y5,116,52,tl(kr)+' ₺ olur',()=>teklifEt(kr),{t:'altin',b:20});
 dugme(x+(kr?234:134),y5,kr?w-248:w-148,52,al?'Teklif et':'Fiyat söyle',()=>teklifEt(),{b:kr?21:26});
 g.restore();
}
/* ---- pota, şaloma ve kâsenin üstü ---- */
function potaCanli(){
 const{x,y}=YR.pota,p=G.pota,n=G.sn,uz=p?1:.55;
 // şaloma
 hazir('saloma',x+40,y-22,[-10,-56,70,66],()=>{g.rotate(-.62);const b=kutu(8,-6,34,12,4);dusGolge(b,2,6,6);g.fillStyle=pirincD(-6,6);g.fill(b);kontur(b,1,'#5e3a10');const c=P2('M-6,-3L10,-4.6L10,4.6L-6,3Z');g.fillStyle=dikey(-5,5,'#f0c8a0','#b06434','#7a3a18');g.fill(c);kontur(c,1,'#431a08');boya(kutu(38,-7.5,18,15,5),'#7a1b30',{d:4});percin(24,-8,2.6)});
 // alev: mavi çekirdek, turuncu yalım
 g.save();g.translate(x+33,y-17);g.rotate(Math.PI-.62);const t1=Math.sin(n*31)*2+Math.sin(n*47)*1.4;g.globalCompositeOperation='lighter';for(const[L,k,c]of[[46*uz+t1*2,10,'rgba(255,120,20,.55)'],[36*uz+t1,7,'rgba(255,190,70,.6)'],[24*uz+t1*.5,4.6,'rgba(90,150,255,.8)'],[13*uz,2.6,'rgba(220,240,255,.95)']]){g.fillStyle=c;g.fill(P2(`M0,${-k*.5}C${L*.35},${-k*1.25} ${L*.7},${-k*.5+t1*.5} ${L},${t1*.7}C${L*.7},${k*.5+t1*.5} ${L*.35},${k*1.25} 0,${k*.5}Z`))}g.restore();
 if(p){const t=cl(p.t/1.2);g.save();g.beginPath();g.ellipse(x,y-50,29,7,0,0,T);g.clip();const q=g.createRadialGradient(x-6,y-52,1,x,y-50,30);q.addColorStop(0,'#fffbe0');q.addColorStop(.35,'#ffd24a');q.addColorStop(1,'#e8750e');g.fillStyle=q;g.globalAlpha=t;g.fillRect(x-30,y-60,60,20);g.globalAlpha=1;g.restore();isikHale(x,y-52,92*t,'255,170,60',.75*t);if(t<.75)taki(p.u,x,y-70+t*24,.62*(1-t*.9),false)}
 else isikHale(x,y-20,34,'255,130,40',.22+.05*Math.sin(n*9));
 const k=YR.kase,v=G.has;
 hazir('kaseEtk',k.x,k.y+27,[-52,-34,104,58],()=>{const p=kutu(-42,-20,84,41,2);dusGolge(p,1,3,4);g.fillStyle='#f1e8d5';g.fill(p);Y('Has altın',0,10,14,'#8a5a24','center',700)});sigdir(grm(v)+' g',k.x,k.y+20,21,74,INK,'center',700);
 if(d?.ne!=='kasik'&&v>.05)kasik(k.x+36,k.y-32);
}
/* ---- ipuçları: ilk gün adım adım, sonra yeni alet gelince ---- */
// yon: ok 1 aşağı, -1 yukarı, 2 sağa bakar
function ipucu(s,x,y,yon){g.font=yaziTipi(20,700);const w=Math.round(g.measureText(s).width+40);const X0=x;x=cl(x,w/2+10,W-w/2-10);const k=az?0:Math.sin(G.sn*4)*3,u0=cl(X0-x,28-w/2,w/2-28)|0;hazir(`ip${w}_${yon}_${u0}`,x,y+k,[-w/2-6,-34,w+24,74],()=>{let p=levhaYol(-w/2,-19,w,38,7);const u=P2(yon===2?`M${w/2-2},-9L${w/2+13},0L${w/2-2},9Z`:yon>0?`M${u0-10},17L${u0+10},17L${u0},31Z`:`M${u0-10},-17L${u0+10},-17L${u0},-31Z`);dusGolge(p,0,4,7,'rgba(0,0,0,.6)');g.fillStyle=pirincD(18,31);if(yon<0)g.fillStyle='#e6b754';g.fill(u);kontur(u,1,'#5e3a10');g.fillStyle=pirincD(-19,19);g.fill(p);kontur(p,1,'#5e3a10');p=levhaYol(-w/2+3,-16,w-6,32,7);g.fillStyle=dikey(-16,16,'#5a3018','#3a1c0c');g.fill(p);icGolge(p,0,2,4,'rgba(0,0,0,.5)')});Y(s,x,y+k,20,'#ffeab8','center',700)}
function ipuclari(){
 const m=G.m,f=G.fis,i=G.ipuc;if(d&&d.ne!=='dugme'&&d.ne!=='surgu')return;const tx=YR.tepsi.x+159;
 if(m&&!m.bitti&&m.gir>=1){
  if(m.is==='sat'&&f){const u=m.u;
   if(G.gun===1){if(!u.tart)return ipucu(u.yer==='ter'?'Tartılıyor':'Takıyı teraziye sürükle',u.yer==='ter'?130:tx,u.yer==='ter'?TZ+24:YR.tepsi.y+16,1);
    if(!u.okundu)return ipucu('Büyüteci takının üstünde gezdir, damgayı bul',700,YR.alet('buyutec').y-48,1);
    if(!f.ayar)return ipucu(`Damga ${u.damga}. Tabeladan bak, fişte ayarı seç`,1060,TZ-16,1);
    if(!i.teklif)return ipucu('Teklifini çubukla ayarla, sonra Teklif et',1050,TZ-16,1)}
   else if(G.gun===2&&acik('mihenk')&&!f.ayar&&u.tart&&(u.okundu&&!u.damga||!i.mihenk)){const q=YR.tas,z=G.iz?.u===u?G.iz:null;if(!z)return ipucu('Takıyı taşa sürt',q.x+q.w/2,q.y-24,1);if(!z.asit)return ipucu('Asiti çizginin üstüne sürükle',q.x+q.w/2+30,q.y-24,1);if(z.at>1.2){return ipucu('Çizgi hangi örneğe benziyor? Fişte seç',1050,TZ-16,1)}}
   else if(G.gun===3&&!f.mik&&!i.mik)return ipucu('Mıknatısı takıya yaklaştır',664,H-30,2);
   else if(u.tas&&acik('kalem')){if(u.tas==='elmas'&&!u.kalem&&(!i.kalem||G.gun===6&&G.gelen<4))return ipucu('Elmas kalemini taşa dokundur',YR.raf('kalem').x,TZ+26,-1);
    if(acik('isik')&&!u.isik&&(!i.isik||G.gun===7&&G.gelen<3))return ipucu('Taş ışığını taşın üstünde tut',YR.raf('isik').x,TZ+26,-1);
    if(!i.tas&&!f.tas&&(u.kalem||u.isik))return ipucu(u.kalem==='degil'&&u.tas==='elmas'||u.isik==='kabarcik'?'Bu taş sahte. Fişte işaretle':'Taşı fişte işaretle',1060,TZ-68,1)}
  }
  if(m.is==='al'&&!f&&(G.gun===1||m.kal/m.sab<.6))return ipucu('Vitrinden uygun takıyı müşteriye sürükle',1074,TZ+12,-1);
  if(m.is==='al'&&f&&G.gun===1&&!i.satis)return ipucu('Kârını ekle, Fiyat söyle',1080,TZ-16,1);
  if(m.is==='gram'&&(G.gun===1||!i.gram)){if(G.gran<m.gr-.5)return ipucu(`Kaşığı terazinin üstünde tut, ${m.gr} gramda bırak`,G.gran?300:1010,G.gran?TZ+26:YR.kase.y-100,1);return ipucu(G.gran>m.gr+.8?'Fazla oldu, altını kâseye geri dök':'Keseyi müşteriye sürükle',150,TZ+22,1)}
 }
 const mat=stok().findIndex(u=>u.kir>.3);
 if(!i.parlat&&(!m||m.bitti)&&mat>=0){return ipucu('Bezle mat takıyı ov, daha pahalıya satılır',1074,TZ+12,-1)}
}
/* ---- çarşıdan geçenler ---- */
const GECEN=[['#6b2a34','#2a1a14',.9,0],['#2f4a6b','#5a3a24',1.05,.37],['#4f6b4a','#1d1410',.86,.71],['#8a6a3a','#e9dcc8',1,.55]];
function gecenler(){
 if(az)return;const o=(TZ-60)/298;g.save();g.beginPath();g.rect(KAPI.x+18,84,KAPI.w-36,TZ-84);g.clip();
 GECEN.forEach(([c,s,hiz,f],i)=>{const v=(G.sn*.016*hiz+f)%1,ic=i%2,uz=ic?lerp(4,26,v):lerp(26,4,v),k=8/(8+uz),X=590+((ic?1:-1)*(.35+i*.22)+.25)*200*k,Y0=60+(298-200*(.74-1.76*k))*o,b=330*k*o,n=Math.sin(G.sn*5*hiz+i)*.5;g.globalAlpha=Math.min(1,v*7,(1-v)*7)*.9;const u=cl((uz-4)/26),z=a=>mix(mix(a,'#6b4a2a',.25),'#c89a5c',u*.6);
  g.save();g.translate(X,Y0+Math.abs(n)*-2*k);yerGolge(0,0,b*.2,b*.04,.35);g.fillStyle=z('#2b1c14');for(const q of[-1,1])g.fill(P2(`M${q*b*.045-b*.04},${-b*.42}h${b*.08}l${q*n*b*.05},${b*.41}h${-b*.08}Z`));g.fillStyle=z(c);g.fill(P2(`M${-b*.1},${-b*.84}Q0,${-b*.9} ${b*.1},${-b*.84}Q${b*.16},${-b*.6} ${b*.12},${-b*.3}H${-b*.12}Q${-b*.16},${-b*.6} ${-b*.1},${-b*.84}Z`));E(0,-b*.94,b*.062,b*.075,z('#d9a27a'));g.fillStyle=z(s);g.beginPath();g.ellipse(0,-b*.965,b*.07,b*.06,0,Math.PI*(ic?0:1),Math.PI*(ic?2:2));g.fill();if(ic)E(0,-b*.95,b*.066,b*.075,z(s));g.restore()});g.restore()}
/* ---- bütün sahne ---- */
function sahne(){
 ser(oyunAd(),arkaOyun);gecenler();levha();const m=G.m;if(m){const x=m.x+(1-m.gir)*-150+(m.cik>.4?(m.cik-.4)*-110:0);g.save();g.beginPath();g.rect(KAPI.x+4,60,KAPI.w-8,TZ);g.clip();kisi(m,x,TZ+2,.98+DY*.0012);g.restore()}
 if(d?.ne==='taki'&&m&&(d.u===m.u||m.is==='al')||d?.ne==='kese'&&m?.is==='gram')hedefIsik(m.x,TZ-120,110);
 ser('tezgah'+(acik('mihenk')?1:0)+(acik('miknatis')?1:0),()=>arkaTezgah());
 // vitrindekiler
 G.vit.forEach((u,i)=>{const[x,y]=vitYer(i);if(!u){Y('boş',x,y+YR.vh*.32,14,'#7a6748','center',700);return}
  if(u.yer==='vit'&&u.x!==undefined&&d?.u!==u&&G.yapisan!==u&&Math.hypot(u.x-x,u.y-y)<60)taki(u,u.x,u.y,u.o,false);
  const Yy=y+YR.vh*.5-9,uy=uyarMi(u);hazir('etk'+(uy?1:0),x,Yy,[-40,-26,80,46],()=>{const p=kutu(-34,-21,68,35,2);dusGolge(p,1,2.5,4);g.fillStyle=uy?dikey(-22,14,'#ffe9a0','#f0c050'):'#f1e8d5';g.fill(p)});Y(u.ayar+' ayar',x,Yy-12.5,15,'#8a4a1c','center',700);Y(u.tas?grm(u.kr)+' kr':grm(u.gram)+' g',x,Yy+4,17.5,INK)});
 potaCanli();const inme=teraziCiz();mihenkCiz();aletler();
 if(d?.ne==='taki'){if(d.u!==G.m?.u)hedefIsik(YR.pota.x,YR.pota.y-46,44);if(yerde('ter')!==d.u)hedefIsik(130,PANY,104,24)}
 for(const u of hepsi()){if(u.x===undefined||d?.u===u||G.yapisan===u)continue;const q=hedef(u),uz=u.yer==='vit'&&Math.hypot(u.x-q[0],u.y-q[1])>=60;if(u.yer!=='vit'||uz)u.yer==='ter'?kefede(u,inme):taki(u,u.x,u.y,u.o,false)}
 if(m)balon(m);fisCiz();
 for(const p of G.par){g.globalAlpha=cl(p.o*2);if(p.tur==='altin')yildiz(p.x,p.y,p.b*2);else if(p.tur==='tane')altinTane(p.x,p.y,p.b);else E(p.x,p.y,p.b*2,p.b*1.7,p.r);g.globalAlpha=1}
 ipuclari();eldeki();
}
// kefedeki takı pirincin üstüne yatar: asılı duranlar (kolye, küpe) perspektifle basılır
const YATIK={kolye:.46,kupe:.5,yuzuk:.8};
function kefede(u,inme){const k=YATIK[u.tur]||1,t=cl(1-Math.hypot(u.x-130,u.y-PANY+30)/60),q=lerp(1,k,t);g.save();g.translate(u.x,u.y+inme+(1-q)*44);g.scale(1,q);taki(u,0,0,u.o,false);g.restore()}
const uyarMi=u=>G.m?.is==='al'&&!G.m.bitti&&u.tur===G.m.ist.tur&&(G.gun===1&&uyar(u,G.m.ist));
function hedefIsik(x,y,r,r2=r){g.save();g.globalAlpha=.6+.3*Math.sin(G.sn*5);g.setLineDash([10,9]);g.lineDashOffset=-G.sn*22;g.lineWidth=3.4;g.strokeStyle='#ffe08a';g.stroke(elips(x,y,r,r2));g.setLineDash([]);g.restore()}
function eldeki(){
 if(G.yapisan&&d?.alet==='miknatis')taki(G.yapisan,G.yapisan.x,G.yapisan.y,G.yapisan.o,false);
 if(!d)return;
 if(d.ne==='taki'){const u=d.u;yerGolge(d.x+6,d.y+26*u.o,56*u.o,20*u.o,.45);taki(u,u.x,u.y,u.o,false,Math.sin(G.sn*9)*.03)}
 else if(d.ne==='alet'){const[x,y]=ucNok();if(d.alet==='buyutec')mercek(x,y);else if(d.alet==='isik')isikli(x,y);else if(d.alet==='kalem'){const u=d.hed,k=d.okudu&&u===d.okudu?u.kalem:0;kalemCiz(x,y,1.3,.86,k?k==='elmas'?6:2:u?Math.min(5,d.sure*7|0):0,k==='degil'?'#ff5a4a':k?'#58f09a':'#ffcf5a')}else if(d.alet==='bez')bezCiz(x,y,1.5);else miknatisCiz(x,y-26,1.6,0)}
 else if(d.ne==='asit')asitSise(d.x,d.y-52,2.5);else if(d.ne==='kasik')kasik(d.x,d.y-16);else if(d.ne==='kese')kese(d.x,d.y-24,G.gran);
}
function ustYazi(){
 for(const y of G.yazi){g.save();g.globalAlpha=cl(y.o*1.6);const yy=y.y-(1.7-y.o)*26;g.font=yaziTipi(28);g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=7;g.lineJoin='round';g.strokeStyle='#2b1408';g.strokeText(y.s,y.x,yy+yaziOrta(28));Y(y.s,y.x,yy,28,y.r);g.restore()}
 if(G.bil){const b=G.bil,k=cl(Math.min(b.t*5,b.o*4)),kt=b.tur==='kotu';g.font=yaziTipi(21,700);const w=Math.min(620,Math.round(g.measureText(b.s).width+78)),x=570-w/2,y=TZ-58;g.save();g.globalAlpha=k;g.translate(0,(1-k)*16);hazir(`bil${w}${b.tur}`,x,y,[-8,-6,w+16,62],()=>{const p=levhaYol(0,0,w,44,8);dusGolge(p,0,5,9,'rgba(0,0,0,.6)');g.fillStyle=pirincD(0,44);g.fill(p);kontur(p,1,'#5e3a10');const q=levhaYol(3,3,w-6,38,8);g.fillStyle=kt?dikey(0,44,'#8f1f35','#5a0c1e'):dikey(0,44,'#17604f','#0b3a30');g.fill(q);icGolge(q,0,2,5,'rgba(0,0,0,.4)');E(28,22,11.5,11.5,'#ffe9ad');if(kt)Y('!',28,22,20,'#6b1127','center',700);else cizgi('M22,22l5,5 8,-10',3,'#0b3a30')});sigdir(b.s,x+50,y+22,21,w-68,'#fff3d6','left',700);g.restore()}
}
