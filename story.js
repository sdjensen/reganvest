// ============================================================
//  HISTORIEN – Ud af Regan Vest
//  Samme format som Ravnetårnets Hemmelighed og Nordlyspiloten (se
//  kommentaren øverst i sværd&trolddom/story.js for alle felter).
//  Nyt i dette spil:
//    udstyr.minder            – minder, man har med, når man starter i et senere kapitel
//    huskerMindst: { minder: [...], antal: N } på valg, ekstra og varianter:
//                               kun når spilleren husker mindst N af minderne
//
//  Stemninger (baggrundsfarve, se style.css):
//    bunker, skov, oedemark, ruin, vand, radio, borg, fare, sejr, død
//
//  Personer, grupper, minder og slutninger: se docs/verden.md
// ============================================================

window.STORY = {
  titel: "Ud af Regan Vest",
  undertitel: "Et eventyr fra ødemarken, hvor DU bestemmer",
  start: 1,
  startGuld: 0,
  startInventar: ["ArmPilot 3000", "Hvælvingsdragt"],
  forsidebillede: "assets/art/egne/forside.jpg",
  forsidestemning: "bunker",

  kapitler: [
    { titel: "Kapitel 1 · Døren under Rold Skov", start: 1 },
  ],

  genstande: {
    "ArmPilot 3000": { ikon: "📟", tekst: "Dybhvælv A/S' armcomputer med grøn skærm. Den kender klokken, din puls og dit navn, og den siger »God morgen, borger!« hver eneste morgen." },
    "Hvælvingsdragt": { ikon: "🦺", tekst: "En blå heldragt med gule striber og tallet 13 på ryggen. Den har været vasket fire hundrede gange." },
    "Bodils værktøjstaske": { ikon: "🧰", tekst: "Bodil Ravns gamle taske med skruenøgler, loddekolbe og en rulle sølvtape. »Alt kan repareres,« siger hun. »Undtagen dumhed.«" },
    "Krags forseglede brev": { ikon: "✉️", tekst: "Et tykt brev med rød lak og Rigsforstanderens segl. Udenpå står der: »Til Hans Majestæt Holger Danske. Personligt.« Du må ikke åbne det." },
    "Rustent jagtgevær": { ikon: "🔫", tekst: "Et jagtgevær fra bunkerens våbenkammer. Det er ældre end din oldefar, men det virker. For det meste." },
    "Algebrød": { ikon: "🍞", tekst: "Et grønligt brød fra bunkerens algetanke. Det smager af sø og pap, men det mætter.", brug: { udholdenhed: 3 } },
    "Jodtabletter": { ikon: "💊", tekst: "Gamle Gudruns lille glas med hvide piller. »Mod strålingen,« sagde hun. »Den kommer alligevel. Men langsommere.«", brug: { udholdenhed: 5 } },
  },

  foelgesvende: {
    "Pølse": { ikon: "🐕", tekst: "En stor, plettet ødemarkshund med ét øre. Han spiser alt, også ting, der ikke er mad, og han er ikke bange for noget, undtagen tordenvejr.", chance: 0.4, skade: 1, handling: "Pølse bider fjenden i benet" },
  },

  praestationer: [
    { id: "doeren", titel: "Døren går op", tekst: "Forlod Regan Vest gennem den store dør.", afsnit: 6 },
    { id: "himlen", titel: "Første gang under himlen", tekst: "Så himlen for første gang i dit liv.", afsnit: 7 },
    { id: "poelse", titel: "Menneskets bedste ven", tekst: "Fik Pølse med på rejsen.", nogenAfsnit: [12, 13] },
    { id: "rebild", titel: "Stjernebanneret", tekst: "Hjalp Rebildfolket.", nogenAfsnit: [14, 16] },
    { id: "gudrun", titel: "Suppe med en Forbrændt", tekst: "Spiste suppe med Gamle Gudrun.", afsnit: 21 },
    { id: "lakrids", titel: "Den smagte af lakrids", tekst: "Spiste en lysende svamp i Rold Skov.", afsnit: 20 },
  ],

  kort: {
    bredde: 800, hoejde: 700,
    steder: [
      { id: "regan", navn: "Regan Vest", ikon: "🚪", x: 235, y: 300, afsnit: [1, 2, 3, 4, 5, 6] },
      { id: "rold", navn: "Rold Skov", ikon: "🍄", x: 160, y: 345, afsnit: [7, 8, 9, 12, 13, 20] },
      { id: "rebild", navn: "Rebild Bakker", ikon: "⭐", x: 110, y: 255, afsnit: [10, 14, 15, 16] },
      { id: "himmerland", navn: "Himmerland", ikon: "⛽", x: 300, y: 225, afsnit: [11, 17, 18, 21, 22, 19] },
    ],
    terraen: [
      { type: "hav", punkter: [[300, 0], [800, 0], [800, 700], [735, 700], [712, 600], [716, 470], [712, 420], [690, 405], [640, 418], [570, 432], [505, 420], [440, 380], [385, 300], [350, 215], [335, 165], [315, 110]] },
      { type: "flod", punkter: [[0, 160], [90, 150], [170, 160], [240, 150], [300, 155], [336, 168]] },
      { type: "oe", x: 450, y: 300, r: 14 },
      { type: "skov", x: 190, y: 330, r: 55 },
      { type: "hede", x: 100, y: 290, r: 55 },
      { type: "hede", x: 290, y: 240, r: 40 },
      { type: "aske", x: 650, y: 560, r: 50 },
    ],
    veje: [["regan", "rold"], ["rold", "rebild"], ["rold", "himmerland"], ["rebild", "himmerland"]],
  },

  intro:
    "Under Rold Skov ligger Regan Vest: bunkeren, hvor rigets ledelse skulle overleve atomkrigen. Det gjorde de. Og deres børn. Og deres børnebørn.\n\n" +
    "Du er født dernede, i Dybhvælv A/S' Hvælving 13, og har aldrig set himlen. Men nu går et rygte gennem gangene: Holger Danske er vågnet i kælderen under Kronborg.\n\n" +
    "Slå dine evner med terningerne, og find ud af, hvad der venter ovenpå.",

  afsnit: {
    // ==========================================================
    //  KAPITEL 1 · DØREN UNDER ROLD SKOV
    // ==========================================================
    1: {
      kapitel: "Kapitel 1 · Døren under Rold Skov",
      stemning: "bunker",
      billede: "assets/art/egne/hvaelving13.jpg",
      billedtekst: "Morgen i Hvælving 13",
      tekst:
        "»God morgen, borger!« ArmPiloten på dit håndled lyser grønt. »Klokken er 06.00. Luftkvaliteten er fremragende. Husk: En glad borger er en sund borger!«\n\n" +
        "Lysstofrørene blinker op ét efter ét ned ad gangen. Fra plakaten over din køje smiler Muldvarpen Mads med sin gule hjelm og sin skovl. »Grav dig ned med Dybhvælv!« står der. Han har smilet til dig hver morgen, så længe du kan huske.\n\n" +
        "Men i dag står der en ny besked på skærmen: »Borger, De bedes give møde hos Rigsforstanderen kl. 07.00.« Ingen bliver kaldt til Rigsforstanderen. Ikke medmindre de har gjort noget forkert. Eller medmindre det har noget at gøre med rygtet.",
      valg: [
        { tekst: "Gå direkte til Rigsforstanderen", til: 3 },
        { tekst: "Kig forbi Bodil i maskinrummet først", til: 2 },
      ],
    },

    2: {
      stemning: "bunker",
      billede: "assets/art/egne/maskinrummet.jpg",
      billedtekst: "Bodil og luftrenseren",
      tekst:
        "Maskinrummet larmer som altid. Midt i det hele står luftrenseren, en kæmpe af rør og ventiler, der har holdt alle i live i to hundrede år. Men i dag lyder den forkert. Den hoster.\n\n" +
        "Bodil Ravn kigger frem bag et rør med olie på brillerne. Hun lærte dig at skrue, før du kunne læse. »Så han har kaldt på dig,« siger hun lavt. »Jeg vidste det.«\n\n" +
        "Hun trækker dig om bag maskinen, hvor ingen kan høre jer. »Hør godt efter. Luftrenseren dør. Et år, højst. Krag ved det. Han har forbudt mig at sige det til nogen.« Hun ser dig lige i øjnene. »Hvis du kommer op, så find nogen, der kan hjælpe os ud. Ikke en konge. Mennesker.«\n\n" +
        "Hun trykker sin gamle værktøjstaske i hænderne på dig. »Du får mere brug for den end mig.«",
      effekter: { husk: "Du ved, at luftrenseren dør", giv: "Bodils værktøjstaske" },
      valg: [
        { tekst: "Gå til Rigsforstanderen", til: 3 },
      ],
    },

    3: {
      stemning: "bunker",
      billede: "assets/art/egne/krag.jpg",
      billedtekst: "Rigsforstander Valdemar Krag",
      tekst:
        "Rigsforstanderens kontor er det eneste rum i bunkeren med tæppe på gulvet. På væggen hænger et maleri af Valdemar Krag selv, og under maleriet sidder han. Han er tynd og grå og har et rødt og hvidt bånd over brystet og en række medaljer, som ingen ved, hvad han har fået for.\n\n" +
        "»Borger.« Han smiler uden at vise tænderne. »De har sikkert hørt rygtet. Holger Danske er vågnet under Kronborg. Danmarks største helt, vågen, i Danmarks største nød.« Han lægger fingerspidserne mod hinanden. »Riget har brug for ham. Og han har brug for en konge at tjene. De skal finde ham og bringe ham hjem til Regan Vest.«\n\n" +
        "»Hvorfor mig?« spørger du.\n\n" +
        "»Fordi De er modig,« siger Krag. Det lyder, som om han har øvet sig på det.",
      ekstra: [
        { husker: "Du ved, at luftrenseren dør", tekst: "Bag ham hoster luftristen i loftet. Krag hører det også. Hans smil står helt stille et øjeblik." },
      ],
      valg: [
        { tekst: "Lov ham at bringe Holger hjem", til: 4 },
        { tekst: "Spørg ham ud om luftrenseren", husker: "Du ved, at luftrenseren dør", til: 5 },
      ],
    },

    4: {
      stemning: "bunker",
      tekst:
        "»Jeg lover det,« siger du.\n\n" +
        "»Glimrende.« Krag rejser sig og rækker dig et tykt brev med rød lak og hans segl. »Giv det til Holger. Kun til ham. De åbner det ikke.« Han lægger en kold hånd på din skulder. »Hele Hvælving 13 regner med Dem. Svigter De, så svigter De os alle.«\n\n" +
        "To vagter følger dig ud. Ingen af dem siger noget.",
      effekter: { husk: "Du lovede Krag at bringe Holger hjem", giv: "Krags forseglede brev" },
      valg: [
        { tekst: "Gå mod den store dør", til: 6 },
      ],
    },

    5: {
      stemning: "fare",
      tekst:
        "»Og luftrenseren?« spørger du. »Hvor længe har vi tilbage?«\n\n" +
        "Det bliver meget stille i rummet. Krag ser ikke vred ud. Han ser bange ud, og det er værre. Så glatter han sit bånd.\n\n" +
        "»Den, der siger den slags højt, går op ad trappen uden dragt,« siger han roligt. »Forstår vi hinanden?« Han rækker dig et tykt brev med rød lak. »Giv det til Holger. Lov mig at bringe ham hjem. Sig det.«\n\n" +
        "Vagterne ved døren har lagt hånden på deres stave. Du siger det.",
      effekter: { husk: "Du lovede Krag at bringe Holger hjem", giv: "Krags forseglede brev", udholdenhed: -1 },
      valg: [
        { tekst: "Gå mod den store dør", til: 6 },
      ],
    },

    6: {
      stemning: "bunker",
      billede: "assets/art/egne/doeren.jpg",
      billedtekst: "Den store dør",
      tekst:
        "Døren er rund som et tandhjul og stor som et hus, og der er malet et gult 13-tal midt på. Ingen har åbnet den, siden du blev født.\n\n" +
        "En gammel vagt giver dig et jagtgevær fra våbenkammeret og et brød fra algetankene. »Skyd først og spørg bagefter,« siger han. »Det sagde min bedstefar. Han var aldrig deroppe.«\n\n" +
        "Sirener hyler. Gule lamper drejer rundt. Med et brøl af gammelt metal ruller døren til side, og en lugt, du ikke kender, kommer ind: jord, regn og noget, der er rådnet. Bag dig står halvdelen af bunkeren og ser på. Foran dig er der lys.",
      effekter: { giv: ["Rustent jagtgevær", "Algebrød"] },
      ekstra: [
        { husker: "Du ved, at luftrenseren dør", tekst: "Helt bagerst ser du Bodil. Hun løfter sin skruenøgle til hilsen." },
      ],
      valg: [
        { tekst: "Gå ud i lyset", til: 7 },
      ],
    },

    7: {
      stemning: "skov",
      billede: "assets/art/egne/rold-skov.jpg",
      billedtekst: "Rold Skov",
      tekst:
        "Himlen er det største, du nogensinde har set. Den er gul som gammelt papir, og den bliver ved og ved. Du må tage fat i en trærod for ikke at falde.\n\n" +
        "Rold Skov står omkring dig, men ikke som på billederne i skolebøgerne. Træerne er grå og knudrede, og bladene sidder i klaser som hænder. Mellem rødderne vokser svampe så store som paraplyer, og de lyser svagt blåt. ArmPiloten tikker. »Stråling: let forhøjet. Husk at smile, borger!«\n\n" +
        "Bag dig glider døren i igen med et brag. Et sted i skoven piber en hund. Mod nord går en gammel vej, og mod vest stiger røg op bag bakkerne.",
      valg: [
        { tekst: "Følg den gamle vej mod nord", til: 8 },
        { tekst: "Gå efter lyden af hunden", til: 9 },
        { tekst: "Gå mod røgen bag bakkerne", til: 10 },
        { tekst: "Smag på en af de lysende svampe", til: 20 },
      ],
    },

    8: {
      stemning: "fare",
      tekst:
        "Vejen er fuld af huller, og langs den står gamle atombiler, runde og rustne, med træer voksende op gennem forruden. På et skilt smiler Muldvarpen Mads stadig. Nogen har malet hugtænder på ham.\n\n" +
        "Så bevæger jorden sig. Asfalten buler op, og ud af et hul kravler en muldvarp så stor som en gris. Dens hud er lyserød og nøgen, kløerne er lange som knive, og den er tydeligvis sulten.\n\n" +
        "Det er første gang, du ser en muldvarp uden hjelm, tænker du. Og den smiler ikke.",
      kamp: { navn: "Kæmpemuldvarp", evne: 6, udholdenhed: 6 },
      flygt: { tekst: "Løb ind i skoven", til: 9 },
      valg: [
        { tekst: "Følg vejen videre nordpå", til: 11 },
        { tekst: "Gå mod røgen bag bakkerne", til: 10 },
      ],
    },

    9: {
      stemning: "skov",
      billede: "assets/art/egne/poelse.jpg",
      billedtekst: "Hunden i fælden",
      tekst:
        "Lyden kommer fra en lysning. Der ligger en hund, stor og plettet, med kun ét øre. Hans bagben sidder fast i en rusten jernfælde, og jorden omkring ham er trampet op. Han har kæmpet længe.\n\n" +
        "Da han ser dig, holder han op med at pibe. Han knurrer ikke. Han ser bare på dig, som om han vil sige: Nå. Hvad skal det være?",
      valg: [
        { tekst: "Prøv at åbne fælden forsigtigt", test: "held", til: 12, ellers: 13 },
        { tekst: "Giv ham dit algebrød først", kraever: "Algebrød", til: 12 },
        { tekst: "Lad ham være og gå tilbage til vejen", til: 8 },
      ],
    },

    10: {
      stemning: "oedemark",
      billede: "assets/art/egne/rebild.jpg",
      billedtekst: "Rebildfolket under stjernebanneret",
      tekst:
        "Bag bakkerne ligger en lille by af blikskure og gamle campingvogne. På den højeste bakke vajer et kæmpe flag, falmet og lappet, med striber og små stjerner. Folk står under det og synger en sang, de ikke helt kan ordene til.\n\n" +
        "En gammel kvinde med en stok kommer dig i møde. »Mor Inger,« siger hun. »Vi er Rebildfolket. Vi har altid holdt fest under flaget om sommeren. Ingen ved hvorfor. Det har man bare.« Hun ser på din blå dragt. »Men i år bliver der ingen fest. Vandpumpen er gået i stykker, og i morgen kommer De Sorte Kapsler og vil have deres betaling. Vi har intet at give dem.«",
      valg: [
        { tekst: "Reparér vandpumpen med Bodils værktøj", kraever: "Bodils værktøjstaske", til: 14 },
        { tekst: "Bliv og hold vagt, til plyndrerne kommer", til: 15 },
        { tekst: "Tal med plyndrerne, når de kommer", test: "karisma", til: 16, ellers: 15 },
        { tekst: "Ønsk dem held og lykke, og gå videre", til: 11 },
      ],
    },

    11: {
      stemning: "radio",
      billede: "assets/art/egne/himmerland.jpg",
      billedtekst: "Radioen på heden",
      tekst:
        "Heden strækker sig ud foran dig, brun og lilla, med master og ruiner hist og her. Pludselig knitrer det i ArmPiloten. En hæs, varm stemme kommer frem mellem susen.\n\n" +
        "»Godaften, Danmark, eller hvad der er tilbage af dig! Det er Natteravnen på Radio Fri Danmark. Jeg gentager: Holger Danske er vågnet under Kronborg. Folk har set lys i kælderen. Folk har hørt ham synge. Og nu en lille sang fra dengang, vi havde sommer ...«\n\n" +
        "En gammel slager med violiner og en glad stemme fylder heden. Langt mod vest bliver himlen gul og tyk. En storm er på vej. Ved vejen ligger en gammel tankstation med et skilt, hvor der stadig står ATOMBENZIN.",
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Pølse lægger hovedet på skrå og hyler med på sangen. Falsk." },
      ],
      valg: [
        { tekst: "Søg ly på tankstationen", til: 17 },
        { tekst: "Gå videre gennem natten", til: 18 },
      ],
    },

    12: {
      stemning: "skov",
      tekst:
        "Fælden går op med et klik. Hunden trækker benet til sig, slikker det én gang og rejser sig. Han ryster sig, så skidt og blade flyver, og så sætter han sig ved siden af dig, som om han altid har siddet der.\n\n" +
        "På hans halsbånd af reb hænger et lille skilt af blik. Der står PØLSE. Nogen har kaldt ham det engang. Nu er det dig, han har valgt.",
      effekter: { foelge: "Pølse", husk: "Pølse fulgte med" },
      valg: [
        { tekst: "Gå mod røgen bag bakkerne", til: 10 },
        { tekst: "Følg den gamle vej nordpå", til: 8 },
      ],
    },

    13: {
      stemning: "skov",
      tekst:
        "Fælden smækker halvt i igen, og hunden bider dig i hånden. Ikke hårdt. Bare nok til, at du ved, at han kunne have gjort det hårdere. Med blod på fingrene får du fælden op til sidst.\n\n" +
        "Hunden slikker sit ben og så din hånd. Som en undskyldning. På halsbåndet af reb hænger et blikskilt, hvor der står PØLSE. Da du går, følger han efter.",
      effekter: { udholdenhed: -2, foelge: "Pølse", husk: "Pølse fulgte med" },
      valg: [
        { tekst: "Gå mod røgen bag bakkerne", til: 10 },
        { tekst: "Følg den gamle vej nordpå", til: 8 },
      ],
    },

    14: {
      stemning: "sejr",
      tekst:
        "Pumpen er en gammel Dybhvælv-model, og den har præcis de samme ventiler som dem i maskinrummet derhjemme. Med Bodils værktøj og en halv rulle sølvtape får du den til at hoste, spytte og til sidst pumpe. Klart vand løber ud i spanden.\n\n" +
        "Rebildfolket jubler. Børnene danser rundt om pumpen og sprøjter vand på hinanden. Da De Sorte Kapsler kommer næste morgen, står hele byen klar med skovle og rør, og plyndrerne vender om uden et ord.\n\n" +
        "Mor Inger trykker din hånd. »Når du får brug for os, så send bud til Rebild. Vi kommer.«",
      effekter: { husk: "Rebildfolket står med dig", guld: 3 },
      valg: [
        { tekst: "Tag afsked og gå nordpå", til: 11 },
      ],
    },

    15: {
      stemning: "fare",
      tekst:
        "De Sorte Kapsler kommer ved daggry: to mænd på en rusten motorcykel med en sidevogn fuld af tomme sække. De har læderveste med kronekapsler syet på, og den ene har en kæde om hånden.\n\n" +
        "»Betaling,« siger han. Så får han øje på dig. »Og hvad er du for en blå fugl?«",
      kamp: [
        { navn: "Plyndrer med kæde", evne: 7, udholdenhed: 6 },
        { navn: "Plyndrer med kniv", evne: 6, udholdenhed: 5 },
      ],
      flygt: { tekst: "Løb ud på heden", til: 11 },
      valg: [
        { tekst: "Gå tilbage til Rebildfolket", til: 16 },
      ],
    },

    16: {
      stemning: "sejr",
      tekst:
        "Da det er overstået, kommer Rebildfolket frem fra kirkekælderen, hvor de har gemt børnene. Ingen er kommet noget til. Mor Inger ser på plyndrernes motorcykel og nikker langsomt.\n\n" +
        "»De kommer igen,« siger hun. »Men nu ved de, at vi ikke er alene.« Hun fortæller, at banden har sin høvding i Aalborg: Kaptajn Grum. »Han har også hørt om kæmpen under Kronborg. Han vil sælge ham. Til hvem som helst.«\n\n" +
        "Hun trykker din hånd. »Når du får brug for os, så send bud til Rebild. Vi kommer.«",
      effekter: { husk: "Rebildfolket står med dig", guld: 3 },
      valg: [
        { tekst: "Tag afsked og gå nordpå", til: 11 },
      ],
    },

    17: {
      stemning: "oedemark",
      billede: "assets/art/egne/tankstationen.jpg",
      billedtekst: "Gamle Gudrun på tankstationen",
      tekst:
        "Inde på tankstationen brænder et lille bål i en olietønde. Over bålet hænger en gryde, og ved gryden sidder en gammel kvinde. Eller noget, der engang var en gammel kvinde. Hendes hud er brun og krøllet som pergament, og hun har intet hår. Hun er en af De Forbrændte.\n\n" +
        "»Kom bare ind, lille hvælving,« siger hun hæst. »Gudrun bider ikke. Det er stormen, der bider.« Hun rører i gryden. »Der er suppe. Rotte og nælder. Det smager bedre, end det lyder.«\n\n" +
        "Ude bag ruderne bliver himlen sort og gul.",
      valg: [
        { tekst: "Sæt dig og spis med hende", til: 21 },
        { tekst: "Spørg hende forsigtigt, hvad hun ved om vejen", test: "karisma", til: 21, ellers: 18 },
        { tekst: "Jag hende ud. Du stoler ikke på hende", hoejstKarisma: 8, til: 22 },
      ],
    },

    18: {
      stemning: "fare",
      tekst:
        "Stormen kommer som en gul væg. Sandet og asken fyger, så du ikke kan se din egen hånd, og ArmPiloten tikker hurtigere og hurtigere. »Stråling: forhøjet. Borger, søg ly! Husk at smile!«\n\n" +
        "Du går med armen for ansigtet i det, der føles som timer. Din hals brænder, og dine øjne løber i vand. Til sidst falder du om bag en væltet lastbil og venter, mens verden hyler.",
      effekter: { udholdenhed: -3 },
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Pølse kryber helt ind til dig og lægger sig over dine ben. Han ryster. Det gør du også. Men I er to." },
      ],
      valg: [
        { tekst: "Gå videre, da stormen lægger sig", til: 19 },
      ],
    },

    19: {
      stemning: "sejr",
      billede: "assets/art/egne/aalborg-fra-bakken.jpg",
      billedtekst: "Aalborg ved daggry",
      tekst:
        "Ved daggry står du på en bakke og ser Aalborg for første gang. Byen ligger halvt i ruiner langs Limfjorden, og vandet lyser svagt grønt. Røg stiger op fra hundrede skorstene. Der bor mennesker dernede. Mange.\n\n" +
        "Så bipper ArmPiloten, og Krags stemme kommer frem, tynd og knitrende. »Borger. Rapportér. Hvor er De? Husk Deres løfte. Hvælving 13 venter.« Forbindelsen dør.\n\n" +
        "Bag dig ligger Rold Skov og døren, som du aldrig havde set udefra før i går. Foran dig ligger resten af Danmark.",
      ekstra: [
        { husker: "Rebildfolket står med dig", tekst: "Langt mod syd ser du et lille bål på toppen af Rebild Bakker. Mor Inger sagde, at de ville tænde det for dig." },
        { husker: "Du ved, at luftrenseren dør", tekst: "Du tænker på luftrenseren, der hoster. Et år, sagde Bodil. Højst." },
        { husker: "Pølse fulgte med", tekst: "Pølse gør én gang mod byen. Som for at sige: Nu kommer vi." },
      ],
      slut: "sejr",
      slutnavn: "Under åben himmel",
      fortsaet: { til: 101, tekst: "Fortsæt til kapitel 2: Aalborg" },
    },

    20: {
      stemning: "død",
      tekst:
        "Svampen er blød og kølig og lyser blåt i din hånd. Du tager en bid. Den smager af lakrids.\n\n" +
        "Så begynder træerne at synge. Himlen bliver lilla og så grøn, og Muldvarpen Mads kommer gående mellem stammerne og vinker med sin skovl. »Grav dig ned,« siger han venligt. Det synes du lyder som en god idé.\n\n" +
        "Rebildfolket finder dig tre dage senere under en kæmpesvamp, med et stort smil på læben.",
      slut: "død",
      slutnavn: "Den smagte af lakrids",
    },

    21: {
      stemning: "oedemark",
      tekst:
        "Suppen er varm, og den smager faktisk bedre, end den lyder. Gudrun ser på dig, mens du spiser, og hun smiler med sin krøllede mund.\n\n" +
        "»Jeg sad i et kirsebærtræ, da bomberne faldt,« siger hun. »Det er snart to hundrede og tyve år siden.« Hun trækker på skuldrene. »Folk hader os, fordi vi ikke dør. Men det er ikke noget, vi har valgt.«\n\n" +
        "Da stormen har lagt sig, giver hun dig et lille glas med hvide piller. »Mod strålingen. Og pas på Kaptajn Grum i Aalborg. Han betaler godt for alt, der kan sælges. Også for mennesker.«",
      effekter: { giv: "Jodtabletter", udholdenhed: 2, karisma: 1 },
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Pølse får resten af suppen, og bagefter lægger han hovedet i Gudruns skød. Hun klapper ham længe." },
      ],
      valg: [
        { tekst: "Tak hende og gå mod Aalborg", til: 19 },
      ],
    },

    22: {
      stemning: "oedemark",
      tekst:
        "»Ud,« siger du og løfter geværet.\n\n" +
        "Gudrun ser på dig et øjeblik. Så rejser hun sig langsomt, tager sit tæppe og går ud i stormen uden et ord. Gryden lader hun stå.\n\n" +
        "Du spiser hendes suppe alene, mens stormen hyler. Den er god. ArmPiloten bipper: »Borger viste beslutsomhed. Godt gået!« Næste morgen ser du hendes fodspor i asken. De går mod vest og forsvinder.",
      effekter: { udholdenhed: 2, karisma: -1 },
      valg: [
        { tekst: "Gå mod Aalborg", til: 19 },
      ],
    },

    // ==========================================================
    //  KAPITEL 2 · AALBORG (skrives i næste opgave)
    // ==========================================================
    101: {
      kapitel: "Kapitel 2 · Aalborg",
      stemning: "ruin",
      tekst: "Kapitel 2 er ikke skrevet endnu. Kom snart tilbage!",
      slut: "sejr",
      slutnavn: "Fortsættes",
    },
  },
};
