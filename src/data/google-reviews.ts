/**
 * Valódi Google-vélemények a Skinlab cégprofiljáról – egyetlen forrás.
 *
 * A szöveg SZÓ SZERINT a Google-ről (helyesírási hibákkal együtt): kitalált
 * vagy átfogalmazott mondat nem kerülhet ide. Csak szöveges véleményt
 * teszünk ki; a csak csillagos értékeléseket nem.
 * A `translations` a nem magyar oldalakra készült hű fordítás (a helyesírási
 * hibák nélkül); a kártya ilyenkor „Fordítás magyarból” jelzést kap.
 * Használja: sections/GoogleReviews.astro (főoldal) és category/ReviewCards.astro.
 */
import type { Locale } from '@/i18n/ui';

export interface GoogleReview {
  name: string;
  /** /public alatti profilkép, ha a Google-profilon van; különben monogram. */
  avatar?: string;
  text: string;
  translations: Record<Exclude<Locale, 'hu'>, string>;
  /**
   * Mely termékoldalakon jelenhet meg. CSAK olyan gép/termék, amelyet az
   * értékelő a véleményében maga megnevez (pl. „yag-lézert” → Nd:YAG kategória).
   * Cégről szóló vélemény: termékoldalon sem adhat Product-schema csillagot.
   */
  productMatch?: {
    categories?: string[];
    slugs?: string[];
    slugPrefixes?: string[];
  };
}

/** A vélemény szövege az oldal nyelvén (magyarul az eredeti). */
export function reviewText(review: GoogleReview, locale: Locale): string {
  return locale === 'hu' ? review.text : review.translations[locale];
}

/** Az adott termékoldalhoz illő Google-vélemények (lásd `productMatch`). */
export function googleReviewsForProduct(slug: string, categorySlug: string): GoogleReview[] {
  return GOOGLE_REVIEWS.filter(({ productMatch: m }) =>
    !!m && (
      (m.categories?.includes(categorySlug) ?? false) ||
      (m.slugs?.includes(slug) ?? false) ||
      (m.slugPrefixes?.some((prefix) => slug.startsWith(prefix)) ?? false)
    ));
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: 'Hajnalka Török',
    avatar: '/images/reviews/torok-hajnalka.webp',
    // „egy yag-lézert és egy Frost Cold plazma gépet vásároltam”
    productMatch: { categories: ['nd-yag-lezerek', 'hidegplazma'] },
    text: 'Szívből ajánlom a Skinlab csapatát! Számomra egyértelműen az egyik legmegbízhatóbb választás a professzionális gépek terén. Én is tőlük választottam a gépeimet, és maximálisan elégedett vagyok velük. A gépeik magas minőségűek, megbízhatóak, professzionálisak, és a mindennapi munkában is abszolút hozzák azt a színvonalat, amit egy szakember elvár.\nÉn szemelyszerint egy yag-lézert és egy Frost Cold plazma gépet vásároltam tőlük, de tervben vannak további gépek beszerzése is… Ha egyszer valaki itt jár “megfertőződik” 👌🏻\nAmi számomra különösen fontos, hogy náluk nem ér véget a történet a gép megvásárlásával. Az oktatásuk nagyon átfogó és alapos, minden szükséges tudást átadnak ahhoz, hogy az ember magabiztosan és biztonságosan tudjon dolgozni. Ha pedig később merül fel kérdés, akkor is segítőkészek és elérhetőek.\nNekem fontos, hogy ne csak egy jó minőségű gépet vásároljak, hanem valódi szakmai hátteret és támogatást is kapjak mellé. A Skinlabnál ezt mind megtaláltam, ezért nem véletlen, hogy nálam is minden gép tőlük van. Jó szívvel ajánlom őket! 🤍',
    translations: {
      en: "I wholeheartedly recommend the Skinlab team! For me, they are clearly one of the most reliable choices when it comes to professional machines. I chose my machines from them too, and I am completely satisfied. Their machines are high quality, reliable and professional, and in everyday work they deliver exactly the standard a professional expects.\nPersonally, I bought a YAG laser and a Frost Cold Plasma machine from them, and I am planning to buy more… Once you've been here, you get \"hooked\" 👌🏻\nWhat matters most to me is that with them the story doesn't end when you buy the machine. Their training is very comprehensive and thorough; they pass on all the knowledge you need to work confidently and safely. And if questions come up later, they are still helpful and available.\nIt's important to me not just to buy a high-quality machine, but also to get real professional background and support with it. I found all of this at Skinlab, so it's no coincidence that all my machines come from them. I recommend them with all my heart! 🤍",
      de: "Ich empfehle das Skinlab-Team von Herzen! Für mich sind sie eindeutig eine der zuverlässigsten Adressen für professionelle Geräte. Auch ich habe meine Geräte bei ihnen gekauft und bin rundum zufrieden. Ihre Geräte sind hochwertig, zuverlässig und professionell und erfüllen auch im Arbeitsalltag genau den Standard, den man als Fachkraft erwartet.\nIch persönlich habe einen YAG-Laser und ein Frost-Cold-Plasma-Gerät bei ihnen gekauft, und weitere Geräte sind schon geplant… Wer einmal hier war, ist „angesteckt“ 👌🏻\nBesonders wichtig ist mir, dass die Geschichte bei ihnen nicht mit dem Kauf des Geräts endet. Die Schulung ist sehr umfassend und gründlich; sie vermitteln alles Wissen, das man braucht, um sicher und selbstbewusst zu arbeiten. Und wenn später Fragen auftauchen, sind sie ebenfalls hilfsbereit und erreichbar.\nMir ist wichtig, nicht nur ein hochwertiges Gerät zu kaufen, sondern auch echten fachlichen Rückhalt und Unterstützung zu bekommen. Bei Skinlab habe ich all das gefunden – kein Zufall also, dass alle meine Geräte von ihnen sind. Ich kann sie nur wärmstens empfehlen! 🤍",
      cs: "Tým Skinlab doporučuji z celého srdce! Pro mě je jednoznačně jednou z nejspolehlivějších voleb v oblasti profesionálních přístrojů. I já jsem si u nich vybrala své přístroje a jsem maximálně spokojená. Jejich přístroje jsou kvalitní, spolehlivé a profesionální a i v každodenní práci přinášejí přesně tu úroveň, jakou odborník očekává.\nOsobně jsem si od nich koupila YAG laser a přístroj Frost Cold Plasma a plánuji pořídit i další… Kdo sem jednou zavítá, toho to „chytne“ 👌🏻\nPro mě je obzvlášť důležité, že u nich příběh nekončí koupí přístroje. Jejich školení je velmi komplexní a důkladné, předají všechny potřebné znalosti, aby člověk mohl pracovat sebejistě a bezpečně. A když se později objeví otázka, jsou stále ochotní a k dispozici.\nJe pro mě důležité nekoupit jen kvalitní přístroj, ale získat k němu i skutečné odborné zázemí a podporu. To vše jsem našla u Skinlabu, a proto není náhoda, že všechny mé přístroje jsou od nich. Vřele je doporučuji! 🤍",
      sk: "Tím Skinlab odporúčam z celého srdca! Pre mňa je jednoznačne jednou z najspoľahlivejších volieb v oblasti profesionálnych prístrojov. Aj ja som si u nich vybrala svoje prístroje a som maximálne spokojná. Ich prístroje sú kvalitné, spoľahlivé a profesionálne a aj v každodennej práci prinášajú presne tú úroveň, akú odborník očakáva.\nOsobne som si od nich kúpila YAG laser a prístroj Frost Cold Plasma a plánujem kúpiť aj ďalšie… Kto sem raz zavíta, toho to „chytí“ 👌🏻\nPre mňa je obzvlášť dôležité, že u nich sa príbeh nekončí kúpou prístroja. Ich školenie je veľmi komplexné a dôkladné, odovzdajú všetky potrebné vedomosti, aby človek mohol pracovať sebaisto a bezpečne. A keď sa neskôr objaví otázka, sú stále ochotní a dostupní.\nJe pre mňa dôležité nekúpiť len kvalitný prístroj, ale získať k nemu aj skutočné odborné zázemie a podporu. To všetko som našla v Skinlabe, a preto nie je náhoda, že všetky moje prístroje sú od nich. Vrelo ich odporúčam! 🤍",
      ro: "Recomand din tot sufletul echipa Skinlab! Pentru mine sunt, fără îndoială, una dintre cele mai de încredere alegeri când vine vorba de aparate profesionale. Și eu mi-am ales aparatele de la ei și sunt pe deplin mulțumită. Aparatele lor sunt de înaltă calitate, fiabile și profesionale, iar în munca de zi cu zi oferă exact nivelul pe care îl așteaptă un specialist.\nPersonal, am cumpărat de la ei un laser YAG și un aparat Frost Cold Plasma, și plănuiesc să mai cumpăr și altele… Cine ajunge o dată aici, „se molipsește” 👌🏻\nPentru mine contează mai ales faptul că la ei povestea nu se încheie odată cu cumpărarea aparatului. Instruirea lor este foarte cuprinzătoare și temeinică, îți transmit toate cunoștințele necesare ca să lucrezi sigur și cu încredere. Iar dacă apar întrebări mai târziu, sunt la fel de săritori și disponibili.\nPentru mine e important nu doar să cumpăr un aparat de calitate, ci să primesc și un sprijin profesional real. Am găsit toate acestea la Skinlab, așa că nu e o întâmplare că toate aparatele mele sunt de la ei. Îi recomand cu toată căldura! 🤍",
      hr: "Od srca preporučujem Skinlab tim! Za mene su definitivno jedan od najpouzdanijih izbora kada su u pitanju profesionalni uređaji. I ja sam od njih odabrala svoje uređaje i maksimalno sam zadovoljna. Njihovi uređaji su visoke kvalitete, pouzdani i profesionalni, a i u svakodnevnom radu pružaju upravo onu razinu koju stručnjak očekuje.\nOsobno sam od njih kupila YAG laser i Frost Cold Plasma uređaj, a planiram nabaviti i druge… Tko jednom dođe ovamo, „zarazi se“ 👌🏻\nMeni je posebno važno što kod njih priča ne završava kupnjom uređaja. Njihova edukacija je vrlo opsežna i temeljita, prenesu sve potrebno znanje da možeš raditi samouvjereno i sigurno. A ako se kasnije pojavi pitanje, i tada su susretljivi i dostupni.\nMeni je važno ne samo kupiti kvalitetan uređaj, nego uz njega dobiti i pravu stručnu podršku. Sve sam to pronašla u Skinlabu, pa nije slučajno da su svi moji uređaji od njih. Toplo ih preporučujem! 🤍",
      sl: "Ekipo Skinlab iz srca priporočam! Zame so nedvomno ena najzanesljivejših izbir, ko gre za profesionalne naprave. Tudi jaz sem svoje naprave izbrala pri njih in sem popolnoma zadovoljna. Njihove naprave so kakovostne, zanesljive in profesionalne ter tudi pri vsakdanjem delu zagotavljajo prav tisto raven, ki jo strokovnjak pričakuje.\nOsebno sem pri njih kupila YAG laser in napravo Frost Cold Plasma, načrtujem pa še nakup drugih… Kdor pride sem enkrat, se »okuži« 👌🏻\nZame je še posebej pomembno, da se pri njih zgodba ne konča z nakupom naprave. Njihovo usposabljanje je zelo celovito in temeljito, predajo vse potrebno znanje, da lahko delaš samozavestno in varno. Če se kasneje pojavi vprašanje, so še vedno ustrežljivi in dosegljivi.\nZame je pomembno, da ne kupim le kakovostne naprave, ampak zraven dobim tudi pravo strokovno podporo. Vse to sem našla pri Skinlabu, zato ni naključje, da so vse moje naprave od njih. Toplo jih priporočam! 🤍",
      sr: "Od srca preporučujem Skinlab tim! Za mene su definitivno jedan od najpouzdanijih izbora kada su u pitanju profesionalni uređaji. I ja sam od njih izabrala svoje uređaje i maksimalno sam zadovoljna. Njihovi uređaji su visokog kvaliteta, pouzdani i profesionalni, a i u svakodnevnom radu pružaju upravo onaj nivo koji stručnjak očekuje.\nLično sam od njih kupila YAG laser i Frost Cold Plasma uređaj, a planiram da nabavim i druge… Ko jednom dođe ovde, „zarazi se“ 👌🏻\nMeni je posebno važno što se kod njih priča ne završava kupovinom uređaja. Njihova obuka je veoma sveobuhvatna i temeljna, prenesu svo potrebno znanje da možeš da radiš samouvereno i bezbedno. A ako se kasnije pojavi pitanje, i tada su predusretljivi i dostupni.\nMeni je važno ne samo da kupim kvalitetan uređaj, već da uz njega dobijem i pravu stručnu podršku. Sve to sam pronašla u Skinlabu, pa nije slučajno što su svi moji uređaji od njih. Toplo ih preporučujem! 🤍",
    },
  },
  {
    name: 'Dora Racz',
    // „Diódalézer, Yag Lèzer, …, Elite Pod system arckezelő, Mezo, …, Tetovalógépek
    // illetve pigmentek, tetovàlótűk ès … Monduniq termékeket is tőlük szereztem be”
    productMatch: {
      categories: ['diodalezerek', 'nd-yag-lezerek', 'mezoterapia', 'sminktetovalas'],
      slugs: ['elitepod', 'faviamo-tumodul', 'mast-oceanheart-tumodul-030mm-1rl'],
      slugPrefixes: ['monduniq-'],
    },
    text: '❤️❤️❤️❤️ Legjobb\nDiódalézer,Yag Lèzer, Fusion Plasma,Elite Pod system arckezelő,Mezo,Motoros kezelőàgy,Tetovalógépek illetve pigmentek , tetovàlótűk ès még a professzionális Monduniq termékeket is tőlük szereztem be!! Szerintem ez mindent elàrul :)) Èvek óta visszatérő vàsàrlójuk vagyok :) Bàtran ajànlom őket :)',
    translations: {
      en: "❤️❤️❤️❤️ The best\nDiode laser, YAG laser, Fusion Plasma, Elite Pod system facial device, mesotherapy, motorized treatment bed, tattoo machines and pigments, tattoo needles and even the professional M'onduniq products – I got them all from them!! I think that says it all :)) I've been a returning customer for years :) I can recommend them without hesitation :)",
      de: "❤️❤️❤️❤️ Die Besten\nDiodenlaser, YAG-Laser, Fusion Plasma, Elite-Pod-System-Gesichtsgerät, Mesotherapie, motorisierte Behandlungsliege, Tattoomaschinen und Pigmente, Tattoonadeln und sogar die professionellen M'onduniq-Produkte – alles habe ich bei ihnen gekauft!! Ich glaube, das sagt alles :)) Ich bin seit Jahren Stammkundin :) Ich kann sie nur empfehlen :)",
      cs: "❤️❤️❤️❤️ Nejlepší\nDiodový laser, YAG laser, Fusion Plasma, pleťový přístroj Elite Pod system, mezoterapie, motorové ošetřovací lehátko, tetovací strojky a pigmenty, tetovací jehly a dokonce i profesionální produkty M'onduniq – to vše jsem pořídila u nich!! Myslím, že to mluví za vše :)) Už roky se k nim vracím :) Klidně je doporučuji :)",
      sk: "❤️❤️❤️❤️ Najlepší\nDiódový laser, YAG laser, Fusion Plasma, pleťový prístroj Elite Pod system, mezoterapia, motorové ošetrovacie lôžko, tetovacie strojčeky a pigmenty, tetovacie ihly a dokonca aj profesionálne produkty M'onduniq – to všetko som kúpila u nich!! Myslím, že to hovorí za všetko :)) Už roky sa k nim vraciam :) Pokojne ich odporúčam :)",
      ro: "❤️❤️❤️❤️ Cei mai buni\nLaser cu diodă, laser YAG, Fusion Plasma, aparatul facial Elite Pod system, mezoterapie, pat de tratament motorizat, aparate de tatuaj și pigmenți, ace de tatuaj și chiar produsele profesionale M'onduniq – pe toate le-am cumpărat de la ei!! Cred că asta spune totul :)) Sunt clientă fidelă de ani de zile :) Îi recomand cu încredere :)",
      hr: "❤️❤️❤️❤️ Najbolji\nDiodni laser, YAG laser, Fusion Plasma, uređaj za lice Elite Pod system, mezoterapija, motorizirani krevet za tretmane, strojevi za tetoviranje i pigmenti, igle za tetoviranje, pa čak i profesionalni M'onduniq proizvodi – sve sam nabavila kod njih!! Mislim da to sve govori :)) Godinama sam njihova vjerna mušterija :) Slobodno ih preporučujem :)",
      sl: "❤️❤️❤️❤️ Najboljši\nDiodni laser, YAG laser, Fusion Plasma, naprava za obraz Elite Pod system, mezoterapija, motorizirana terapevtska postelja, tetovirni stroji in pigmenti, tetovirne igle in celo profesionalni izdelki M'onduniq – vse sem kupila pri njih!! Mislim, da to pove vse :)) Že leta se vračam k njim :) Brez zadržkov jih priporočam :)",
      sr: "❤️❤️❤️❤️ Najbolji\nDiodni laser, YAG laser, Fusion Plasma, uređaj za lice Elite Pod system, mezoterapija, motorizovani krevet za tretmane, mašine za tetoviranje i pigmenti, igle za tetoviranje, pa čak i profesionalni M'onduniq proizvodi – sve sam nabavila kod njih!! Mislim da to sve govori :)) Godinama sam njihova verna mušterija :) Slobodno ih preporučujem :)",
    },
  },
  {
    name: 'Tímea Virga',
    avatar: '/images/reviews/virga-timea.webp',
    text: 'Szuper gépek, a képzéseket pedig imádom,jó hangulatban telnek, türelmesek, kedvesek. Utolsó szempont, de az ellátás egyedi és különleges minden alkalommal.',
    translations: {
      en: "Great machines, and I love the trainings: the atmosphere is good, and they're patient and kind. Last but not least, the hospitality is unique and special every time.",
      de: "Super Geräte, und die Schulungen liebe ich: Die Stimmung ist gut, sie sind geduldig und freundlich. Last but not least ist die Betreuung jedes Mal einzigartig und besonders.",
      cs: "Super přístroje a školení prostě miluji: probíhají v dobré atmosféře, jsou trpěliví a milí. V neposlední řadě je péče pokaždé jedinečná a výjimečná.",
      sk: "Super prístroje a školenia jednoducho milujem: prebiehajú v dobrej atmosfére, sú trpezliví a milí. V neposlednom rade je starostlivosť zakaždým jedinečná a výnimočná.",
      ro: "Aparate super, iar cursurile le ador: atmosfera e plăcută, sunt răbdători și amabili. Nu în ultimul rând, felul în care ești primit este de fiecare dată unic și special.",
      hr: "Super uređaji, a edukacije obožavam: protječu u dobrom raspoloženju, strpljivi su i ljubazni. I na kraju, ali ne manje važno, ugođaj je svaki put jedinstven i poseban.",
      sl: "Super naprave, usposabljanja pa obožujem: vzdušje je dobro, so potrpežljivi in prijazni. Nenazadnje je gostoljubje vsakič edinstveno in posebno.",
      sr: "Super uređaji, a obuke obožavam: protiču u dobrom raspoloženju, strpljivi su i ljubazni. I na kraju, ali ne manje važno, ugođaj je svaki put jedinstven i poseban.",
    },
  },
  {
    name: 'Claudia Horváth',
    text: 'Szuper gépek, professzionális oktatás . Nagyon szépen köszönöm ! Szívből ajánlom',
    translations: {
      en: 'Great machines, professional training. Thank you very much! I recommend them wholeheartedly',
      de: 'Super Geräte, professionelle Schulung. Vielen herzlichen Dank! Ich empfehle sie von Herzen',
      cs: 'Super přístroje, profesionální školení. Moc děkuji! Z celého srdce doporučuji',
      sk: 'Super prístroje, profesionálne školenie. Veľmi pekne ďakujem! Z celého srdca odporúčam',
      ro: 'Aparate super, instruire profesionistă. Vă mulțumesc din suflet! Recomand din toată inima',
      hr: 'Super uređaji, profesionalna edukacija. Hvala vam puno! Od srca preporučujem',
      sl: 'Super naprave, profesionalno usposabljanje. Najlepša hvala! Iz srca priporočam',
      sr: 'Super uređaji, profesionalna obuka. Hvala vam puno! Od srca preporučujem',
    },
  },
  {
    // A név a Google-profilon is így, kisbetűvel szerepel.
    name: 'zsalkovics adél',
    text: 'Profi, kedves csapat!☺️',
    translations: {
      en: 'Professional, kind team!☺️',
      de: 'Ein professionelles, herzliches Team!☺️',
      cs: 'Profesionální, milý tým!☺️',
      sk: 'Profesionálny, milý tím!☺️',
      ro: 'O echipă profesionistă și amabilă!☺️',
      hr: 'Profesionalan, ljubazan tim!☺️',
      sl: 'Profesionalna, prijazna ekipa!☺️',
      sr: 'Profesionalan, ljubazan tim!☺️',
    },
  },
];
