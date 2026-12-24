/* Tuval, ölçek ve küçük yardımcılar */
const W=1280,T=Math.PI*2;
// H telefonun oranına göre 592 ile 790 arasında değişir. DY artan boy.
// ADA oyunun iki yanında boş bırakılan pay (ekran pikseli): çentik ya da dinamik ada, öbür yanda yuvarlak köşe. boyut() doldurur.
let H=592,DY=0;
const cv=document.getElementById('c'),g0=cv.getContext('2d');
let g=g0,rot=false,S=1,ox=0,oy=0,ex=0,ey=0,ADA={sol:0,sag:0},dpr=1,bg={};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sd=7;const sr=()=>(sd=(sd*16807)%2147483647)/2147483647;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function mix(a,b,t){const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(lerp(v,y[i],cl(t))).toString(16).padStart(2,'0')).join('')}
const sf=(c,a)=>`rgba(${rgb(c).join(',')},${a})`; // rengin saydamı
