/* ============ SÖZLER ============ {i} bileziği, {im} bileziğim, {ad} bilezik, {f} fiyat, {g} gram, {a} ayar */
const SOZ={
 // elindekini satmaya gelen
 satar:[
  'Bu {im} yıllardır çekmecede. Kaç eder?','Şu {i} bozdurmak istiyorum.','Annemden kalma bir {ad}. Değerini merak ettim.',
  'Ev taşıyoruz, bu {i} satacağım.','Bu {im} artık bana olmuyor. Alır mısın?','Bir bakıver şuna, kaç para verirsin?',
  'Kızın okul taksiti geldi, {i} satıyorum.','Eski bir {ad} işte. Sen anlarsın.','Çarşıyı gezdim, bir de sana sorayım dedim.',
  'Sandıktan bu çıktı. Altın mı sence?','Tek kaldı, takmıyorum. Ne verirsin?','Şu {i} bozdurup araba tamir ettireceğim.'],
 satarKisi:{
  gulizar:['Evladım, bu {im} gelinlikten kalma. Güzel bak.','Yavrum gözüm seçmiyor, damgasını sen oku.','Pazardan geliyorum, kolum koptu. Şu {i} bir tartıver.'],
  dursun:['Usta, belim çekmiyor artık. Şu {i} bozduralım.','Yengenin {ad} bu. Haberi var, merak etme.','Yükü bıraktım geldim. Çabuk bakarsan sevinirim.'],
  veysel:['Çayını bıraktım ustam! Bir de şu {ad} var...','Han içinde sordum, sen en dürüstüymüşsün.','Bu {i} satıp ocağı büyüteceğim.'],
  nejat:['Kırk yıl öğretmenlik yaptım, hesabı ben de yaparım.','Kitaplığı yeniletiyorum, bu {i} feda ettim.','Acele etme, doğru tart. Beklerim.'],
  zeliha:['Merhaba, daha önce hiç altın bozdurmadım.','Atölye açıyorum, bu {i} satsam ne olur?','Anneannemin {ad} bu. Hakkını verirsin, değil mi?'],
  bayram:['Taksiyi iki sıra bıraktım, çabuk olalım.','Şu {i} tart bakalım. Lastik alacağız.','Üç dükkân gezdim, hepsi başka söyledi.'],
  sureyya:['Kasada durmaktan yoruldu bu {ad}, şekerim.','Modası geçti canım, yerine yenisini bakacağım.','Rahmetlinin hediyesi. İyi ellere gitsin isterim.'],
  selim:['Bu {i} değerlendirmek istiyorum. Net konuşalım.','Toplantım var, on dakikada bitirelim.','Koleksiyonu sadeleştiriyorum.'],
  leyla:['Bu {ad} hiç benim tarzım değil.','Hediye geldi, kutusunu bile açmamıştım.','Bozdurup daha sade bir şey alacağım.'],
  feyyaz:['Şuna bir bak evlat. Ben yaşını bilirim, sen ayarını söyle.','Sandal Bedesteni\'nden kalma bu {ad}.','Eskiyi severim ama dükkân doldu taştı.'],
  cemre:['Nişanlıyız, ev düzüyoruz. Bu {i} satacağım.','Heyecandan elim titriyor, sen tart lütfen.','Bu {ad} teyzemin hediyesi, bana büyük geldi.'],
  perihan:['Düğün masrafı bitmiyor ki! Şu {i} al bakalım.','Kız evi olmak kolay değil. İyi fiyat isterim.','Bu {im} sandıktan. Pazarlıksız olmaz, bilirsin.'],
  riza:['Şşt, ustam... Bu {ad} temiz mal, vallahi.','Fazla kurcalama, hemen satıp gideceğim.','Bir arkadaştan kaldı bu {ad}. Hesaplı bırakırım.','Bakmaya gerek yok, damgası üstünde işte.'],
  thomas:['Merhaba! Bu {i} satmak istiyorum, lütfen.','İstanbul çok güzel! Yolda para bitti, bu {i} vereyim.','Türkçem az. Bu {ad}, kaç lira?'],
  kadir:['Koleksiyonumda bundan iki tane var. Bir bakın.','Bu {ad} üzerine konuşalım, işin ehlini severim.','Ben değerini biliyorum, bakalım siz bilecek misiniz.']},
 // taşlı takı satmaya gelen
 satarTas:['Bu {im} babaannemden kaldı. Taşı çok değerli dediler.','Şu {i} bir incele. Taşı gerçek mi, bilmiyorum.','Taşına bak, nasıl parlıyor! Bu {ad} kaç eder?','Bu {i} satacağım. Hem altını hem taşı var, ona göre.','Kutusunda duruyor bu {ad}. Alır mısın?'],
 tasSahteDuydu:['Cam mı? Eyvah... Altınına {f} ₺ ver bari.','Nasıl sahte olur! Peki, {f} ₺ de, kapatalım.','Bana gerçek diye verdiler... {f} ₺ olsun o zaman.'],
 tasSahteRiza:['Tamam tamam, bağırma... {f} ₺ ver, gideyim.','Hay Allah, karıştırmışım. {f} ₺ olsun.'],
 tasIftira:['Sahte mi? Olur mu öyle şey! Bir daha bak.','Ayıp ediyorsun, bu taş gerçek!','Sertifikası bile var bunun. İyi bak.'],
 // vitrinden takı isteyen
 alir:['Bir {ad} bakıyordum, {t}.','{T} bir {ad} var mı?','Hediye alacağım. {T} bir {ad} olsun.','Vitrinde gözüme çarptı, {t} bir {ad} lazım.','Yıldönümümüz var. {T} bir {ad} arıyorum.','Kendime bir {ad} alacağım, {t}.'],
 alirLuks:['Özel bir parça arıyorum. {T} bir {ad}.','Davete gidiyorum, {t} bir {ad} rica edeyim.','İşçiliği güzel, {t} bir {ad} var mı?','Vitrininiz pek şık. {T} bir {ad} bakayım.','Sade ama iyi bir şey olsun: {t} bir {ad}.'],
 alirDugun:['Düğüne gidiyoruz, {t} bir {ad} takacağız.','Gelinimize {t} bir {ad} alacağız.','Kına bu akşam! {T} bir {ad} lazım.'],
 // gram altın isteyen
 gram:['Bana {g} gram altın tartar mısın?','{g} gram altın alacağım, kenara koyacağım.','Çeyrek değil, {g} gram altın istiyorum.','Torun için {g} gram altın ver bakalım.','Birikim yapıyorum, {g} gram alayım.'],
 // alırken pazarlık
 anlas:['Tamam, anlaştık.','Olur, hayrını gör.','Hadi, sende kalsın.','İyi fiyat bu, verdim.','Elini sıkayım, oldu bu iş.','Tamamdır, güvendim sana.'],
 artir:['{f} ₺ de, vereyim.','Az oldu. {f} ₺ olsun.','Biraz daha çık, {f} ₺ iyi.','Şuna {f} ₺ diyelim.','Yok yok, en az {f} ₺.'],
 kizdi:['O fiyata kendim takarım!','Benimle dalga mı geçiyorsun?','Bu ne böyle, bedava mı alacaksın?','Yan dükkân iki katını verdi!'],
 // satarken pazarlık
 aldi:['Çok güzel, paketle lütfen.','Bayıldım, alıyorum.','Tamam, eline sağlık.','İşçiliği de pek hoş, aldım.','Güle güle takarız inşallah.'],
 indir:['{f} ₺ olmaz mı?','Pahalı geldi, {f} ₺ yapalım.','{f} ₺ de, hemen alayım.','Bütçem {f} ₺.'],
 pahali:['O paraya iki tane alırım!','Yok artık, bu kadar da olmaz!','Çok uçtun ustam.'],
 yanlis:['Bu değil, {t} demiştim.','Güzel ama ben {t} arıyorum.','Yok, tam istediğim bu değil.'],
 mat:['Biraz mat duruyor, parlatsan?','Pek donuk bu, ışığı yok.'],
 gramAz:['Eksik bu, {g} gram demiştim.','Terazi daha {g} göstermiyor ki.'],gramCok:['Fazla olmuş, {g} gram yeter bana.'],
 gramTam:['Tam tamına! Elin terazi gibi.','Kuruşu kuruşuna, helal olsun.'],gramIyi:['Oldu, teşekkür ederim.','Tamamdır, bereket versin.'],
 // geri çevirince
 sahteGeri:['Nasıl sahte? Bana altın diye sattılar!','Ya, öyle mi? İyi ki sana sormuşum.','Of, kandırmışlar beni.'],
 sahteKacar:['Neyse, ben başka yere bakayım...','Hadi canım... Eyvallah o zaman.'],
 gercekGeri:['Peki, başka yere sorarım.','Almıyor musun? Yazık oldu.','İyi, sen bilirsin.'],
 sabir:['Çok bekledim, gidiyorum.','Akşam oldu, kalsın.','Başka dükkâna bakayım ben.'],
 vazgec:['Anlaşamadık, kalsın.','Yok, bu iş olmayacak.'],
 yokki:['Bugün yok demek, sonra uğrarım.','Peki, başka zaman.']};
const NOT={
 1:['Hoş geldin!','Önce tart, sonra büyüteçle damgayı bul. Damga ayarı söyler: 916, 22 ayardır.','Ucuza al, bezle parlat, vitrinden sat.'],
 2:['Mihenk taşı geldi','Damgası olmayan takılar gelecek. Takıyı taşa sürt, üstüne asit damlat.','Çizgi hangi örneğe benziyorsa ayarı odur.'],
 3:['Dikkat, sahte var!','Çarşıda kaplama takı dolaşıyor. Mıknatıs demiri çeker, pirinci çekmez.','Pirinci mihenkte yakalarsın: asitte yeşil köpürür.'],
 4:['Altın fırladı','Bugün herkes altın bozdurmak istiyor. Kasana dikkat et.','Elindeki has altın da değerlendi.'],
 5:['Düğün günü','Bugün takı alan çok olacak. Vitrini dolu ve parlak tut.','Haftanın son günü, bakalım dükkân ne olmuş.'],
 6:['Elmas geldi','Elmas gibi parlayan her taş elmas değil, zirkon da çok. Kalemi taşa dokundur.','Gerçek elmasta bütün ışıklar yeşil yanar.'],
 7:['Yakut, zümrüt, safir','Renkli taşa ışıkla bak. İçinde yuvarlak kabarcık varsa camdır.','Çatlak varsa taş gerçektir ama yarı fiyat eder.'],
 8:['Çarşı karışık','Bugün kaplama da var, sahte taş da. Acele etme, her aleti kullan.','Taşa sahte dersen haklı ol, yoksa müşteri küser.'],
 9:['Koleksiyoncular geliyor','Altın yükseldi, taşlı takı arayan çok.','Vitrine birkaç taşlı parça koy.'],
 10:['Büyük düğün','Gelin evi, damat evi, herkes çarşıda.','İkinci haftanın son günü. Vitrini boş bırakma.']};
const SERBEST=['Yeni gün','Alış da satış da var bugün. Gözün terazide olsun.','Altında damgaya, taşta ışığa güven.'];
let sonSoz=[];
function soz(liste,v={}){
 let l=liste.filter(s=>!sonSoz.includes(s));if(!l.length)l=liste;const s=pick(l);sonSoz.push(s);if(sonSoz.length>14)sonSoz.shift();
 return s.replace(/\{(\w+)\}/g,(_,k)=>v[k]??'');
}
