/* Formda — içerik
   Yeni içerik eklemek için ilgili listeye aynı biçimde satır eklemen yeterli.

   Isınma satırı:      kimlik | hareket | emoji | nasıl yapılır (cümleler ; ile ayrılır)
   Güç satırı:         kimlik | hareket (Başlangıç/Orta/İleri adı ayrıysa / ile) | emoji | bölge | miktar B/O/İ | birim (r = tekrar, s = saniye) | nasıl yapılır
   Kardiyo satırı:     kimlik | hareket (B/O/İ adı ayrıysa / ile) | emoji | nasıl yapılır
   Alışkanlık satırı:  tür | görev | ipucu
   Bölgeler: bacak, ust (üst vücut), core (karın-bel) */

const WARMUPS_RAW = `kol|Kol çevirme|🔄|Kollarını yana aç.;Küçük daireler çiz, giderek büyüt.;Yarı sürede yön değiştir.
kalca|Kalça çevirme|⭕|Ellerini beline koy.;Kalçanla geniş daireler çiz.;Yarı sürede yön değiştir.
kedi|Kedi–deve|🐈|Dört ayak pozisyonuna geç.;Nefes alırken beli çukurlaştır, başını kaldır.;Nefes verirken sırtını kamburlaştır.
dunya|Dünyanın en iyi esnemesi|🌍|Öne geniş bir adım at, arka diz yere yakın.;Ayağının içine eli koy, diğer kolu tavana aç.;Her tekrarda taraf değiştir.
boyun|Boyun mobilitesi|🙆|Omuzlar rahat.;Başını yavaşça sağa, sola ve öne eğ.;Asla zorlama, yavaş hareket et.
bilek|Ayak bileği ve diz çevirme|🦶|Ayakta dur, dizlerini hafif bük.;Dizlerinle daireler çiz.;Sonra bileklerini sırayla çevir.
dizcek|Yerinde diz çekme|🦵|Dik dur.;Bir dizini göğsüne doğru çek, iki elinle sar.;Taraf değiştirerek devam et.
salinim|Bacak salınımı|🦿|Bir duvara tutun.;Bacağını öne ve arkaya rahatça salla.;Yarı sürede bacak değiştir.
gogus|Göğüs açma|🌬️|Kollarını önde birleştir.;Nefes alırken kollarını geriye aç, göğsünü öne it.;Kontrollü ve ritmik yap.
gecis|Omuz geçişi|🙌|Bir havlu ya da kemer tut, eller geniş.;Kollarını düz tutarak başının üstünden arkaya geçir.;Zorlanırsan tutuşunu genişlet.
yanegil|Yana eğilme|🌙|Ayaklar omuz genişliğinde.;Bir kolunu tavana uzat, karşı tarafa eğil.;Taraf değiştirerek devam et.
govde|Gövde döndürme|🌀|Kollarını göğüs hizasında tut.;Kalçan sabitken üst gövdeni sağa sola döndür.;Nefesini tutma.
hamstring|Ayak ucuna uzanma|🙇|Dizlerin hafif bükük, öne eğil.;Ellerini ayak uçlarına doğru sarkıt.;Yavaşça omur omur yukarı kalk.
ziplama|Hafif sekme|🪁|Ayak uçlarında yerinde hafifçe sek.;Omuzlarını ve kollarını gevşet.;Nefesini düzenli tut.`;

const STRENGTH_RAW = `squat|Sandalyeye otur-kalk/Squat/Duraklamalı squat|🏋️|bacak|8/12/15|r|Ayaklar omuz genişliğinde.;Kalçanı geriye it, sandalyeye oturur gibi in.;Dizler ayak uçlarıyla aynı yöne baksın.;Topuklardan iterek kalk.
sinav|Duvar şınavı/Diz şınavı/Şınav|💪|ust|8/8/12|r|Eller omuz hizasında, gövde tek çizgi.;Göğsünü kontrollü şekilde indir.;Karnını sıkı tut, belini çukurlaştırma.
lunge|Destekli geri adım/Geri lunge/Yürüyen lunge|🚶|bacak|6/10/12|r|Bir bacakla geriye adım at.;İki diz de yaklaşık 90 derece bükülsün.;Öndeki topuktan iterek geri gel. Sayı her bacak için.
kopru|Kalça köprüsü/Kalça köprüsü/Tek bacak köprü|🌉|bacak|10/15/10|r|Sırtüstü yat, dizler bükülü.;Topuklarından iterek kalçanı kaldır.;Üstte kalçanı 1 saniye sık.
superman|Superman|🦸|core|8/12/15|r|Yüzüstü yat, kollar önde.;Kolları ve bacakları aynı anda hafifçe kaldır.;Başını nötr tut, yere bak.
dips|Sandalye dips (dizler bükülü)/Sandalye dips/Bacaklar düz dips|🪑|ust|6/10/12|r|Sağlam bir sandalyenin kenarına ellerini koy.;Dirseklerini geriye doğru bükerek alçal.;Omuzlarını kulaklarından uzak tut.
baldir|Baldır kaldırma/Baldır kaldırma/Tek ayak baldır|🦶|bacak|12/18/12|r|Bir duvara hafifçe tutun.;Ayak uçlarına yüksel, üstte 1 saniye bekle.;Yavaşça in.
sumo|Sumo squat|🤼|bacak|8/12/16|r|Ayakları geniş aç, uçlar dışa baksın.;Gövde dik, dizleri dışa doğru iterek in.;Kalçanı sıkarak kalk.
plank|Diz plank/Plank/Plank (kol uzatmalı)|🧱|core|20/35/45|s|Dirsekler omuzların altında.;Baştan topuğa düz bir çizgi oluştur.;Karnını ve kalçanı sık, nefes almaya devam et.
yanplank|Diz yan plank/Yan plank/Yan plank|📐|core|15/20/30|s|Yan yat, dirsek omzun altında.;Kalçanı kaldırıp düz bir çizgi yap.;Süre her taraf için.
duvar|Duvarda oturma|🧍|bacak|20/35/50|s|Sırtını duvara yasla.;Dizler 90 derece olana kadar kay.;Ağırlığın topuklarında olsun.
birddog|Bird dog (kuş-köpek)|🐕|core|8/10/12|r|Dört ayak pozisyonuna geç.;Bir kolu ve karşı bacağı aynı anda uzat.;Belini sabit tut. Sayı her taraf için.
deadbug|Dead bug (ölü böcek)|🐞|core|8/10/14|r|Sırtüstü yat, kollar tavana, dizler 90 derece.;Bir kolu ve karşı bacağı yere doğru uzat.;Belin yere değsin. Sayı her taraf için.
crunch|Mekik/Mekik/Bisiklet mekik|🚲|core|10/15/20|r|Sırtüstü yat, dizler bükülü.;Omuzlarını yerden kaldırırken karnını sık.;Boynunu çekme, çenen göğsünden uzak.
bacakkaldir|Tek bacak kaldırma/Bacak kaldırma/Bacak kaldırma|🦵|core|8/10/14|r|Sırtüstü yat, ellerin kalçanın altında.;Bacakları düz tutarak kaldır ve yavaşça indir.;Belin yerden kalkmasın.
stepup|Basamak çıkma|📶|bacak|8/12/15|r|Sağlam bir basamak ya da alçak bir sehpa kullan.;Topuğundan iterek yukarı çık.;Kontrollü in. Sayı her bacak için.
pike|Eğimli şınav/Pike şınav/Ayaklar yüksekte pike|🔺|ust|6/8/10|r|Kalçanı yukarı kaldırıp ters V yap.;Başını ellerinin arasına doğru indir.;Omuzlarınla iterek yukarı çık.
hollow|Diz bükülü hollow/Hollow tutuş/Hollow sallanma|🥣|core|15/20/30|s|Sırtüstü yat, belin yere yapışık.;Omuzları ve bacakları yerden hafifçe kaldır.;Zorlanırsan dizlerini bük.
ters|Masa altı çekiş/Havlulu kapı çekişi/Ters çekiş|🧲|ust|6/10/12|r|Sağlam bir masanın kenarını ya da kapıya sabitlenmiş havluyu tut.;Göğsünü ellerine doğru çek.;Kürek kemiklerini sıkıştır, yavaşça bırak.`;

const CARDIO_RAW = `jacks|Adım açma-kapama/Jumping jack/Jumping jack|⭐|Kollar ve bacaklar aynı anda açılıp kapansın.;Ayak uçlarına yumuşak bas.
diz|Yerinde yürüyüş/Yüksek diz/Hızlı yüksek diz|🏃|Dizlerini kalça hizasına doğru kaldır.;Kollarını ritimle salla.
topuk|Topuk dokundurma/Topukları kalçaya/Hızlı topuk|👟|Topuklarını kalçana doğru getir.;Gövdeni dik tut.
climber|Yavaş dağcı/Dağcı (mountain climber)/Hızlı dağcı|⛰️|Şınav pozisyonunda dizleri sırayla göğse çek.;Kalçan çok yükselmesin.
skater|Yana adım/Patenci/Zıplamalı patenci|⛸️|Yana adım ya da sıçrayış yap.;Karşı kolunu önde salla.
burpee|Yürüyen burpee/Yarım burpee/Burpee|💥|Çömel, ellerini yere koy.;Ayaklarını geriye at, geri getir, kalk.;Kendi temponda kal.
boks|Gölge boksu|🥊|Hafif dizler bükülü, gard al.;Düz yumrukları sırayla at.;Omuzların gevşek kalsın.
squatjump|Hızlı squat/Squat zıplama/Squat zıplama|🦘|Squat pozisyonuna in.;Patlayıcı şekilde kalk ya da zıpla.;Yumuşak iniş yap.
ayak|Hızlı ayak|⚡|Ayak uçlarında, dizler hafif bükük.;Ayaklarını çok hızlı ve küçük adımlarla değiştir.
ip|Hayali ip atlama|➰|Bilekleri ip çeviriyormuş gibi döndür.;Ayak uçlarında hafifçe sek.`;

const HABITS_RAW = `su|Bugün en az 8 bardak su iç.|Yanında bir şişe taşı, her bitirişte not et.
su|Güne bir büyük bardak suyla başla.|Kahveden ya da çaydan önce.
su|Her öğünden önce bir bardak su iç.|Tokluk hissine de yardım eder.
hareket|Bugün en az 6.000 adım at.|Telefonun adım sayarını kontrol et.
hareket|Bugün asansör yerine merdiveni kullan.|Kaç kat çıktığını not et.
hareket|Yemekten sonra 10 dakika yürüyüş yap.|Hazmı da kolaylaştırır.
hareket|Her saat başı kalk ve 2 dakika hareket et.|Telefona saatlik hatırlatıcı kur.
hareket|Telefonla konuşurken ayakta yürü.|Küçük hareketler günün sonunda büyür.
hareket|Bir durak erken in ya da arabanı uzağa park et.|Fazladan 5–10 dakika yürüyüş.
hareket|Bugün 20 dakikalık tempolu bir yürüyüş yap.|Hafif terleyeceğin bir hız.
hareket|Diş fırçalarken 20 baldır kaldırma yap.|Alışkanlığı mevcut bir rutine bağla.
hareket|Kahve demlenirken 10 squat yap.|Mikro hareket atıştırmalığı.
durus|Bugün oturuşunu 3 kez kontrol et: omuzlar geride, ekran göz hizasında.|Hatırlatıcı kur.
durus|Akşam 5 dakika esneme yap.|Kalça ve göğüs bölgesine odaklan.
durus|Yatmadan önce 2 dakika duvara dayanıp duruş çalışması yap.|Topuk, kalça, sırt ve baş duvara değsin.
durus|30 dakikadan uzun oturma; kalkıp gerin.|Gün içinde kaç kez yaptığını say.
beslenme|Her öğüne bir avuç protein ekle.|Yumurta, yoğurt, baklagil, tavuk, peynir…
beslenme|Bugün en az 3 porsiyon sebze ye.|Tabağının yarısı sebze olsun.
beslenme|Bugün şekerli içecek içme.|Yerine su, maden suyu ya da şekersiz çay.
beslenme|Bugün paketli atıştırmalık yerine meyve ya da kuruyemiş seç.|Bir avuç yeterli.
beslenme|Yemeğini yavaş ye, her lokmayı iyice çiğne.|Doyduğunu fark etmen kolaylaşır.
beslenme|Kahvaltını protein ağırlıklı yap.|Örn: yumurta + peynir + domates.
beslenme|Akşam yemeğinden sonra atıştırma.|Canın çekerse bir bardak su ya da bitki çayı.
beslenme|Bugün bir öğününü evde, kendin hazırla.|Ne yediğini bilmek en büyük avantaj.
beslenme|Tabağını küçük seç, ikinci porsiyonu 10 dakika bekle.|Açlık sinyali gecikmeli gelir.
uyku|Bu gece 7–8 saat uyumayı planla.|Kalkış saatinden geriye say.
uyku|Yatmadan 1 saat önce ekranları bırak.|Kitap, esneme ya da sohbet.
uyku|Yarın sabah her zamanki saatte kalk.|Düzenli saatler daha kaliteli uyku demek.
uyku|Öğleden sonra kafein alma.|Kafein saatlerce vücutta kalır.
uyku|Yatak odanı serin, karanlık ve sessiz yap.|Uyku toparlanmanın yarısıdır.
zihin|Bugün 5 dakika derin nefes çalış: 4 sn al, 6 sn ver.|Stres toparlanmayı yavaşlatır.
zihin|Bugün kendine bir fitness hedefi yaz.|Ölçülebilir olsun: “3 ay sonra 15 şınav” gibi.
zihin|Neden daha fit olmak istediğini 3 maddeyle yaz.|Zor günlerde bu listeye dönersin.
zihin|Yarın için antrenman saatini şimdiden belirle.|Takvime yazılan iş yapılır.
zihin|Bugün spor kıyafetlerini görünür bir yere hazırla.|Başlamayı kolaylaştır.
zihin|Bugün bir arkadaşını birlikte yürüyüşe davet et.|Birlikte yapılan alışkanlık kalıcı olur.
zihin|Bugün aynada kendine bir güçlü yanını söyle.|Motivasyon da bir kas.
toparlanma|Bugün 10 dakika köpük rulo ya da hafif esneme yap.|Ağrıyan bölgelere nazikçe.
toparlanma|Bugün 15 dakika güneş ışığı al.|Sabah ışığı uyku düzenine de iyi gelir.
toparlanma|Ilık bir duşla günü kapat.|Kasların gevşesin.`;

const HABIT_KINDS = {
  su:["💧","Su"], hareket:["👟","Hareket"], durus:["🧘","Duruş"], beslenme:["🥗","Beslenme"],
  uyku:["😴","Uyku"], zihin:["🧠","Zihin"], toparlanma:["🛁","Toparlanma"]
};

/* Seviyeler: [ad, açıklama, set sayısı, set arası dinlenme (sn), kardiyo turu, çalış (sn), dinlen (sn)] */
const LEVEL_INFO = {
  1:["Başlangıç","Uzun süredir spor yapmıyorum",2,45,4,20,25],
  2:["Orta","Ara sıra hareket ediyorum",3,35,5,30,20],
  3:["İleri","Düzenli spor yapıyorum",3,30,6,40,15]
};

/* Kendini ölç testleri: kimlik | ad | emoji | birim | nasıl */
const TESTS_RAW = `sinav|Maksimum şınav|💪|tekrar|Formunu bozmadan arka arkaya yapabildiğin kadar şınav yap. Seviyene uygun şınav türünü seç ve hep aynısını kullan.
plank|Plank süresi|🧱|sn|Düz bir çizgide tutabildiğin kadar plank yap. Formun bozulunca dur.
squat|1 dakikada squat|🏋️|tekrar|60 saniyede yapabildiğin kadar düzgün squat yap.
kilo|Kilo|⚖️|kg|Sabah, kahvaltıdan önce, aynı terazide tartıl.
bel|Bel çevresi|📏|cm|Göbek deliği hizasından, nefes verdikten sonra ölç.`;

/* ---- Ayrıştırma (dokunma) ---- */
function parseRows(raw) { return raw.trim().split("\n").map(l => l.split("|").map(s => s.trim())); }
function lvNames(s) { const p = s.split("/"); return [p[0], p[1] || p[0], p[2] || p[1] || p[0]]; }
const WARMUPS = parseRows(WARMUPS_RAW).map(r => ({ id: r[0], name: r[1], e: r[2], how: r[3].split(";") }));
const STRENGTH = parseRows(STRENGTH_RAW).map(r => ({ id: r[0], names: lvNames(r[1]), e: r[2], zone: r[3], amt: r[4].split("/").map(Number), unit: r[5], how: r[6].split(";") }));
const CARDIO = parseRows(CARDIO_RAW).map(r => ({ id: r[0], names: lvNames(r[1]), e: r[2], how: r[3].split(";") }));
const HABITS = parseRows(HABITS_RAW).map(r => ({ kind: r[0], text: r[1], hint: r[2] || "" }));
const TESTS = parseRows(TESTS_RAW).map(r => ({ id: r[0], name: r[1], e: r[2], unit: r[3], how: r[4] }));
