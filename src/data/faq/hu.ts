// GYIK - a hu.json 19 alapkérdésén felüli kérdések, magyarul.
//
// Forrás: a 2026. június-decemberi ügyfélkérdések elemzése. Minden válasz az ÁSZF-re,
// a katalógusra (docs/katalogus) vagy a weboldal meglévő szövegeire épül.
//
// `pending: true` = a válasz csak levelezésből ismert, a tulajdonos még nem hagyta jóvá.
// Az ilyen kérdés éles buildbe NEM kerül be (lásd index.ts), csak `astro dev` alatt látszik.
// Jóváhagyás után a `pending` sort törölni kell.
//
// Helyettesítők: {phone}, {email}, {showroom}, {frostPrice}. Bekezdéshatár: üres sor (\n\n).
import type { FaqExtras } from './index';

export const faqExtrasHu: FaqExtras = {
  // ---------- Rendelés és szállítás
  stock: {
    q: 'Van raktáron a gép, a kezelőfej vagy a tartozék, és mikor vehetem át?',
    a: 'A gépek jellemzően rendelésre érkeznek, a raktáron tartott kellékek és tartozékok pedig 1–4 munkanap alatt szállíthatók. Az aktuális készletet a termékoldalon látod.\n\nA raktáron lévő tételt előre egyeztetett időpontban díjmentesen átveheted a bemutatóteremben, futárral pedig a GLS házhozszállítás jellemzően következő munkanapos. Hogy aznap vagy másnap át tudod-e venni, az a készlettől függ.\n\nHa egy tartozékot (például eszközkocsit vagy kezelőfej-tartót) rendelésre érkező géppel együtt kérsz, a gép határideje a mérvadó, ezt a visszaigazoláskor írásban rögzítjük. Ha egy tétel nincs raktáron, a várható határidőről szintén a visszaigazoláskor tájékoztatunk.',
  },
  afterOrder: {
    q: 'Mi történik a megrendelés leadása után, kell azonnal fizetnem?',
    a: 'Nem kell azonnal fizetned. A megrendelés után munkatársunk visszahív, egyeztetjük a részleteket, és díjbekérőt küldünk. A gyártás a fizetés beérkezése után indul.\n\nKülön előszerződés nincs: a megrendelésre az ÁSZF vonatkozik, a szerződés az írásbeli visszaigazolásunkkal jön létre, és ebben rögzítjük a határidőt is.',
  },
  quote: {
    q: 'Hogyan kérhetek árajánlatot, és melyik ár érvényes?',
    a: 'Ajánlatot a termékoldalak „Kérj egyedi ajánlatot” gombjával vagy ingyenes konzultáción kérhetsz, akár több termékre egyszerre. Az ajánlatot egyeztetés után írásban küldjük.\n\nA weboldalon és a katalógusban szereplő árak tájékoztató jellegűek, változhatnak: mindig a megrendelés visszaigazolásakor érvényes ár az irányadó. Ha máshol más árat láttál, az aktuális árról írásos ajánlatot adunk.',
  },
  accessories: {
    pending: true,
    q: 'A tartozékok a géppel együtt érkeznek?',
    a: 'A kezelőcsomag elemei általában a géppel együtt érkeznek. Előfordul, hogy egy-egy tartozék külön csomagban, futárral követi a gépet. A pontos tartalmat a visszaigazoláskor egyeztetjük, átvételkor pedig együtt átnézzük a beüzemelést és a dokumentációt.',
  },
  color: {
    q: 'Kérhetem a gépet más színben?',
    a: 'Egyes gépek több színben kaphatók, ilyen például a NyxQueen diódalézer. Egyedi színű vagy konfigurációjú gépnél a szállítási idő akár a duplájára nőhet.',
  },

  // ---------- Fizetés és finanszírozás
  installment: {
    q: 'Milyen feltételekkel kérhetek kamatmentes részletfizetést?',
    a: 'A vételár 50%-a előleg, a fennmaradó összeget kamatmentesen, kezelési díj nélkül fizetheted részletekben. Részletfizetés a 100 000 Ft feletti készülékekre érhető el, hitelt igényelned és bankba menned nem kell.\n\nA futamidő a vételártól függ: 100 000 Ft felett 3 hónap, 1 millió Ft felett 3 vagy 6 hónap, 3 millió Ft felett vagy két gép együttes vásárlásánál 3, 6 vagy 12 hónap.\n\nA feltételeket egyedi elbírálás után, írásbeli megállapodásban rögzítjük, a részleteket a telefonos egyeztetéskor véglegesítjük.',
  },
  discount: {
    q: 'Jár kedvezmény, ha egy összegben fizetek vagy több gépet veszek?',
    a: 'Egyösszegű fizetésnél (átutalással vagy bankkártyával) extra kedvezményt adunk. A mértéke a gép típusától és a konfigurációtól függ, ezt a konzultáción egyeztetjük.\n\nKét gép együttes vásárlásánál hosszabb kamatmentes futamidő érhető el. Egyes gépekhez ajándék is jár: a THE FROST mellé hajkezelő fej, a HydraScan PRO+ mellé induló szérumcsomag. Az aktuális ajándékokról és akciókról az ajánlatkéréskor tájékoztatunk.',
  },
  plasmaPrice: {
    q: 'Mennyibe kerül a hidegplazma készülék, és van viszonteladói kedvezmény?',
    a: 'A THE FROST hidegplazma készülék bruttó ára {frostPrice}. Viszonteladói kedvezményt nem hirdetünk; egyösszegű fizetésnél extra kedvezményt adunk, a mértékét a konzultáción egyeztetjük.',
  },
  invoice: {
    q: 'Kérhetek számlát cégnévre, és milyen adatokat kell megadnom?',
    a: 'Igen, a számlát a megadott adatokra állítjuk ki. A pénztárban a „Céges adatok” résznél megadhatod a cégnevet és az adószámot.\n\nA díjbekérőt a megadott számlázási adatok alapján, e-mailben küldjük.',
  },
  transfer: {
    q: 'Hová és mennyit utaljak, meg kell várnom a díjbekérőt?',
    a: 'Igen, a díjbekérőt érdemes megvárnod: az utalandó összeg és a bankszámlaszám azon szerepel. A díjbekérőt a megrendelés visszaigazolása után, e-mailben küldjük.\n\nEgyedi rendelésű gépnél az előleg a vételár 50%-a, a többi a gép megérkezésekor, átadás előtt esedékes. Az utalás beérkezése után a gyártás azonnal indul.',
  },
  depositConfirm: {
    pending: true,
    q: 'Kapok visszaigazolást az előleg beérkezéséről?',
    a: 'Igen, az előleg beérkezését visszaigazoljuk, és az előlegszámlát e-mailben elküldjük.',
  },
  euro: {
    pending: true,
    q: 'Fizethetek euróban?',
    a: 'Igen, euróban is fizethetsz. A forintárat a fizetés napján érvényes MNB-középárfolyamon számoljuk át.',
  },

  // ---------- Bemutatóterem
  saturday: {
    q: 'Szombaton is mehetek gépbemutatóra?',
    a: 'Igen, előzetes egyeztetéssel szombatra is kérhetsz időpontot. A bemutatóterem csak előre egyeztetett időpontban látogatható, ezért kérjük, jelezd előre a {phone} számon vagy a {email} címen, mikor jönnél.',
  },
  whichDevices: {
    q: 'Mely gépeket tudom megnézni és kipróbálni?',
    a: 'A bemutatóteremben élőben kipróbálhatod a készülékeket, és szakértőinktől személyre szabott tanácsot kapsz. Hogy az a gép, amelyik érdekel, éppen megtekinthető-e, azt az időpont-egyeztetéskor megerősítjük, ezért foglaláskor írd meg, melyik készülékre vagy kíváncsi.',
  },
  onlineDemo: {
    q: 'Kérhetek vásárlás előtt online bemutatót a gépről?',
    a: 'Igen, vásárlás előtt ingyenes, 20 perces online konzultációt vagy személyes bemutatót kérhetsz.',
  },
  reschedule: {
    pending: true,
    q: 'Módosíthatom a lefoglalt bemutató, gépátvétel vagy oktatás időpontját?',
    a: 'Igen, az időpont egyeztetéssel módosítható. Jelezd minél előbb az ügyfélszolgálatnak, új időpontot egyeztetünk, és visszaigazoljuk.\n\nKépzést legkésőbb 48 órával a kezdés előtt mondhatsz le díjmentesen, későbbi lemondásnál pótdíjat számíthatunk fel.',
  },
  companion: {
    pending: true,
    q: 'Elkísérhet valaki a gépbemutatóra?',
    a: 'Igen, kísérőt szívesen látunk a bemutatón. A kísérőnek külön regisztrációs űrlapot kell kitöltenie.',
  },
  ownModel: {
    pending: true,
    q: 'Kipróbálhatom a gépet saját modellen?',
    a: 'Igen, előre egyeztetett időpontban a bemutatóteremben saját modellen is végigvesszük a gépet.',
  },

  // ---------- Garancia és szerviz
  toService: {
    pending: true,
    q: 'Hogyan jut el a hibás gép a szervizbe?',
    a: 'A hibát először telefonon vagy e-mailben jelezd, mert a távdiagnosztika sok esetben megoldja. Ha a gépet be kell hozni, személyesen vagy biztosított futárral juttathatod el a szervizbe; helyszíni kiszállás egyedi egyeztetéssel kérhető.\n\nA leadás és az átvétel előre egyeztetett időpontban történik, ezt az ügyfélszolgálattal tudod megbeszélni (hétfőtől péntekig 10:00–18:00, szombaton 10:00–14:00). Cím: {showroom}.',
  },
  maintenance: {
    q: 'Kell rendszeres karbantartás a gépekhez?',
    a: 'Igen, a gépek átvizsgálását 6–12 havonta ajánljuk: rendszeres karbantartás mellett a használat biztonságos és hosszú távon megbízható. Átvételkor részletes használati és karbantartási útmutatót kapsz.',
  },
  wearParts: {
    q: 'Garanciális a kezelőfej és a kopóalkatrész, és mennyibe kerül a csere?',
    a: 'A kopóalkatrészekre a garancia nem terjed ki. Ide tartoznak a tűmodulok és tűpatronok, a kezelőfejek és aplikátorok külső borítása, az optikai elemek és lámpák, a szűrők és tömítések, valamint a hűtőfolyadékok és kezelőanyagok.\n\nAz élettartamuk a használat intenzitásától függ, az utánpótlásukat folyamatosan biztosítjuk. A lézerfejek cseréjét a szervizcsapatunk végzi; az aktuális árat kérésre megadjuk.',
  },

  // ---------- Oktatások és képzések
  trainingPrice: {
    q: 'Mennyibe kerül a képzés, és hogyan kell fizetni?',
    a: 'A gépvásárláshoz járó gépkezelői képzés ingyenes, a gép árában van. Az önállóan, gépvásárlás nélkül is elvégezhető képzések díjasak, az aktuális díjat a képzés oldalán találod.\n\nAz élő modelles hidegplazma képzést Skinlab-gép vásárlása mellé 50% kedvezménnyel veheted igénybe, a jelentkezés véglegesítéséhez 50% előleg szükséges. A többi képzésnél a fizetés módját a jelentkezéskor egyeztetjük.',
  },
  trainingPlace: {
    q: 'Elvégezhetem a gépkezelői képzést online vagy a saját szalonomban?',
    a: 'Nem, a gépkezelői képzés személyesen, a bemutatótermünkben ({showroom}) zajlik, élő modellen. A képzések helyszíne minden esetben a bemutatóterem.\n\nOnline az ingyenes, 20 perces konzultáció és a gépbemutató érhető el.',
  },
  groupSize: {
    q: 'Hányan vehetünk részt a képzésen?',
    a: 'A hidrodermabrázió, az Nd:YAG és a diódalézer képzésen legfeljebb 4 fő vehet részt, a hidegplazma képzés egyéni oktatás. Gépvásárlásnál az oktatást egyéni, előre egyeztetett időpontban tartjuk.\n\nMinden oktatásunk FAR-ban jegyzett, B-számos tanúsítvánnyal zárul. Ha ketten jönnétek, jelezd előre, hogy az időpontot ehhez igazítsuk.',
  },

  // ---------- Termékek és technológia
  fluids: {
    q: 'Használhatok más gyártótól származó folyadékot a hidrodermabráziós gépben?',
    a: 'A készülékhez a gyártó által ajánlott folyadékokat használd, a savas és az olajos anyagokat pedig kerüld.',
  },
  starter: {
    q: 'Melyik géppel érdemes indulnia egy új szalonnak?',
    a: 'Első lézernek, induló szalonba a katalógusunk az ATHENA diódalézert ajánlja. Hogy a te szalonodba és vendégkörödhöz milyen gépek illenek, azt ingyenes konzultáción, egyénileg állítjuk össze.',
  },
  electro: {
    q: 'Foglalkoztok elektroepilációval?',
    a: 'Nem, elektroepilációs készülék nincs a kínálatunkban. Tartós szőrtelenítésre diódalézereket forgalmazunk: ATHENA, OLYMPIA, HELIOS és EMPIRE 4WAVE.',
  },
  argon: {
    pending: true,
    q: 'Hol szerezzem be az argongázt a hidegplazma készülékhez?',
    a: 'Az argongáz forrását te választod, nem kötünk egyetlen forgalmazóhoz sem. A gyártó legalább 99,6% tisztaságú argont javasol.',
  },
  skinSubscription: {
    pending: true,
    q: 'Van előfizetési vagy licencdíja a bőrdiagnosztikai készüléknek?',
    a: 'Nincs: a bőrdiagnosztikai készülékhez nem tartozik havi vagy éves előfizetési díj, és rendszeres licencdíj sem.',
  },
  skinMeasure: {
    pending: true,
    q: 'A bőranalízis méri a hidratáltságot és a faggyútermelést, vagy képből becsüli?',
    a: 'A képalapú bőranalizáló rendszereknél a víz-olaj és a faggyú értékeket a szoftver a felvételből becsüli, ez nem közvetlen hidratáltság- vagy faggyúmérés.',
  },
  ledDome: {
    pending: true,
    q: 'Használható a HydraMIST Elite LED-oxigénkupolája a HydraScan PRO+ géppel?',
    a: 'Nem: a LED-oxigénkupola a HydraMIST Elite saját kezelőfeje, a HydraScan PRO+ géphez nem csatlakoztatható.',
  },

  // ---------- Biztonság és dokumentáció
  ce: {
    q: 'Van CE-jelölés és megfelelőségi dokumentáció a gépekhez, és elkülditek?',
    a: 'Igen, minden gép CE-minősítéssel és biztonsági dokumentációval érkezik. A dokumentációs csomagot átvételkor adjuk át, vásárlás előtt pedig megtekintheted; kérésre a vonatkozó megfelelőségi dokumentációt el is küldjük.',
  },
  documents: {
    q: 'Milyen dokumentumokat kapok a géphez?',
    a: 'A gép adatlapját és specifikációját a termékoldalon találod, a csomagban magyar nyelvű használati útmutató van, a garancia feltételeit pedig a Garancia oldalon olvashatod. A géphez jogi dokumentáció is jár.\n\nRészletes tájékoztatót kérésre küldünk, típusspecifikus gyártói biztonsági dokumentációt pedig kérésre bekérünk a gyártótól.',
  },
  medical: {
    q: 'Kozmetikai berendezésnek vagy orvostechnikai eszköznek számítanak a gépek?',
    a: 'Kozmetikai és esztétikai célú, professzionális készülékekről van szó, nem orvostechnikai eszközökről. Minden gép CE-minősítéssel és biztonsági dokumentációval érkezik, a dokumentációt vásárlás előtt megtekintheted.',
  },
  ndyagScope: {
    q: 'Milyen kezeléseket végezhetek kozmetikusként Nd:YAG lézerrel?',
    a: 'Az Nd:YAG kozmetikai célú lézer, kozmetikusként is dolgozhatsz vele. Amit kozmetikusként nem diagnosztizálhatsz, azt nem is kezelheted: az anyajegyek, az éreredetű elváltozások (például a hajszálerek) és a gyanús pigmentek nem tartoznak a kozmetikai kompetenciába, ilyenkor orvoshoz kell irányítani a vendéget.\n\nA gépkezelői tanúsítvány nem helyettesíti a szakmai végzettséget, a jogosultságodat ettől külön kell tisztáznod.',
  },
  plasmaSafety: {
    q: 'Mit kell tudnom a hidegplazma készülék biztonságos használatához?',
    a: 'A gépeink CE-minősítésűek, és biztonsági dokumentáció jár hozzájuk. A THE FROST argongázzal működik, a gyártó legalább 99,6% tisztaságú argont javasol. A technológia korlátait és a biztonságos alkalmazás feltételeit a képzésen tanítjuk.',
  },
  plasmaTemp: {
    q: 'Éget a hidegplazma, mennyire meleg?',
    a: 'Nem éget: a hidegplazma nem termikus technológia, a plazmanyaláb hőmérséklete 40 °C alatt marad. Konkrét bőrfelszíni mérési adatot nem közlünk.',
  },
  biopen: {
    q: 'Hogyan biztosított a higiénia a BioPen Q2 microneedling tollnál?',
    a: 'A BioPen Q2 steril, egyszer használatos patronokkal dolgozik: minden vendéghez új patron kell, és a készülék fertőtlenítése is ajánlott. Külön visszaszennyeződés-gátló szerkezetről nincs adatunk.',
  },
  plasmaAfter: {
    pending: true,
    q: 'Mi számít normális reakciónak hidegplazma kezelés után?',
    a: 'Enyhe melegérzet és bizsergés jellemző; hámlás, seb vagy vérzés nem. Ha erős bőrpírt vagy viszketést tapasztalsz, kerüld az irritáló hatóanyagokat, a dörzsölést és a további kezelést, és jelezd nekünk.',
  },
  plasmaParams: {
    pending: true,
    q: 'Mi a biztonságos maximális beállítás a hidegplazma kezelőfejeknél?',
    a: 'Nincs minden esetre érvényes maximum: a beállítást a kezelőfej protokollja határozza meg, érzékeny bőrön kíméletesebb szint javasolt. A paramétereket a képzésen részletesen átvesszük.',
  },
};
