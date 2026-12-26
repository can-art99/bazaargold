# Uygulama logosu: dukkan.py altin dukkani cizer (python3 dukkan.py 1 1024 36), birlestir.py ustayi (usta.js) onune koyar. Secilen: 1
import asyncio,base64
from playwright.async_api import async_playwright
S='/home/claude/sahne/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1100,'height':1030});e=[];pg.on('pageerror',lambda x:e.append(str(x)))
    await pg.goto('http://localhost:8126/');await pg.wait_for_function("G.ekran!=='yukleme'",timeout=60000)
    await pg.add_script_tag(content=open('/home/claude/son/usta.js').read()+';window.kollar=kollar;window.avuc=avuc;')
    im={k:'data:image/png;base64,'+base64.b64encode(open(S+f'D{k}.png','rb').read()).decode() for k in('1','2','2m','3','4')}
    for n in '1234':
      await pg.evaluate("""async([im,n])=>{document.getElementById('tk')?.remove();const I={};for(const k in im){const i=new Image();i.src=im[k];await i.decode();I[k]=i}
       const c=document.createElement('canvas');c.id='tk';c.width=c.height=1024;c.style='position:fixed;left:0;top:0;z-index:99;width:1024px;height:1024px';document.body.append(c);const e=g;S=4;dpr=1;kisiBuf={};HAZIR.clear();g=c.getContext('2d');
       const us=(x,y,o,poz,gol=1)=>{if(gol){g.shadowColor='rgba(20,5,0,.55)';g.shadowBlur=34;g.shadowOffsetY=8}kisi({tip:'usta',f:1,gir:1,cik:0,ruh:1,kal:9,sab:9},x,y,o);g.shadowColor='transparent';g.save();g.translate(x,y);g.scale(o,o);kollar(poz);g.restore()};
       if(n==='1'){g.drawImage(I[1],0,0);us(512,900,2.35,'kavus')}
       if(n==='2'){g.drawImage(I[2],0,0);g.save();g.beginPath();g.rect(0,0,1024,830);g.clip();us(498,820,2.1,'tezgah');g.restore();const t=document.createElement('canvas');t.width=t.height=1024;const q=t.getContext('2d');q.drawImage(I['2m'],0,0);q.globalCompositeOperation='source-in';q.drawImage(I[2],0,0);g.drawImage(t,0,0)}
       if(n==='3'){const q=g.createRadialGradient(512,420,60,512,512,740);q.addColorStop(0,'#c8283a');q.addColorStop(.6,'#8f1024');q.addColorStop(1,'#4a0614');g.fillStyle=q;g.fillRect(0,0,1024,1024);
        us(512,800,2.95,'tut');g.shadowColor='rgba(20,5,0,.6)';g.shadowBlur=26;g.shadowOffsetY=10;const w=690;g.drawImage(I[3],512-w/2-8,412,w,w);g.shadowColor='transparent';for(const s of[-1,1]){g.save();g.translate(512+s*285,972);g.scale(3.4,3.4);g.rotate(s*-.12);avuc(0,0,-s,KISI.usta.t);g.restore()}}
       if(n==='4'){g.drawImage(I[4],0,0);us(285,985,2.5,'elmas')}
       g=e}""",[im,n])
      await (await pg.query_selector('#tk')).screenshot(path=S+f'M{n}.png')
    print(e);await b.close()
asyncio.run(main())
