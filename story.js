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
    {
      titel: "Kapitel 2 · Aalborg", start: 101,
      udstyr: { inventar: ["ArmPilot 3000", "Hvælvingsdragt", "Rustent jagtgevær", "Krags forseglede brev"], guld: 5, loeft: { evne: 1, udholdenhed: 2 }, minder: ["Du lovede Krag at bringe Holger hjem"] },
    },
  ],

  genstande: {
    "ArmPilot 3000": { ikon: "📟", tekst: "Dybhvælv A/S' armcomputer med grøn skærm. Den kender klokken, din puls og dit navn, og den siger »God morgen, borger!« hver eneste morgen." },
    "Hvælvingsdragt": { ikon: "🦺", tekst: "En blå heldragt med gule striber og tallet 13 på ryggen. Den har været vasket fire hundrede gange." },
    "Bodils værktøjstaske": { ikon: "🧰", tekst: "Bodil Ravns gamle taske med skruenøgler, loddekolbe og en rulle sølvtape. »Alt kan repareres,« siger hun. »Undtagen dumhed.«" },
    "Krags forseglede brev": { ikon: "✉️", tekst: "Et tykt brev med rød lak og Rigsforstanderens segl. Udenpå står der: »Til Hans Majestæt Holger Danske. Personligt.« Du må ikke åbne det." },
    "Rustent jagtgevær": { ikon: "🔫", tekst: "Et jagtgevær fra bunkerens våbenkammer. Det er ældre end din oldefar, men det virker. For det meste." },
    "Algebrød": { ikon: "🍞", tekst: "Et grønligt brød fra bunkerens algetanke. Det smager af sø og pap, men det mætter.", brug: { udholdenhed: 3 } },
    "Andelens kapselpung": { ikon: "👝", tekst: "En tung læderpung fra Andelen i Aalborg med et lille kornaks brændt ind i læderet. »Vi deler lige,« sagde Ulla Strand." },
    "Jodtabletter": { ikon: "💊", tekst: "Gamle Gudruns lille glas med hvide piller. »Mod strålingen,« sagde hun. »Den kommer alligevel. Men langsommere.«", brug: { udholdenhed: 5 } },
  },

  foelgesvende: {
    "Pølse": { ikon: "🐕", tekst: "En stor, plettet ødemarkshund med ét øre. Han spiser alt, også ting, der ikke er mad, og han er ikke bange for noget, undtagen tordenvejr.", chance: 0.4, skade: 1, handling: "Pølse bider fjenden i benet" },
    "Hr. Jespersen": { ikon: "🤖", tekst: "Dybhvælvs servicerobot fra Aalborg-afdelingen. Tre arme, to lamper som øjne og en bowlerhat, der er svejset fast. Ekstremt høflig, også når han slår.", chance: 0.3, skade: 2, handling: "Hr. Jespersen slår med alle tre arme. »Undskyld!«" },
    "Sigrid": { ikon: "🎣", tekst: "Sigrid Mudderfod, smugler fra Limfjorden. Barberet hoved, fiskekroge tatoveret på armene og en harpun, hun aldrig går uden.", chance: 0.35, skade: 2, handling: "Sigrid skyder med sin harpun" },
  },

  praestationer: [
    { id: "doeren", titel: "Døren går op", tekst: "Forlod Regan Vest gennem den store dør.", afsnit: 6 },
    { id: "himlen", titel: "Første gang under himlen", tekst: "Så himlen for første gang i dit liv.", afsnit: 7 },
    { id: "poelse", titel: "Menneskets bedste ven", tekst: "Fik Pølse med på rejsen.", nogenAfsnit: [12, 13] },
    { id: "rebild", titel: "Stjernebanneret", tekst: "Hjalp Rebildfolket.", nogenAfsnit: [14, 16] },
    { id: "gudrun", titel: "Suppe med en Forbrændt", tekst: "Spiste suppe med Gamle Gudrun.", afsnit: 21 },
    { id: "lakrids", titel: "Den smagte af lakrids", tekst: "Spiste en lysende svamp i Rold Skov.", afsnit: 20 },
    { id: "jespersen", titel: "Til Deres tjeneste", tekst: "Fik Hr. Jespersen med fra Dybhvælv-butikken.", afsnit: 105 },
    { id: "sigrid", titel: "Mudderfod", tekst: "Fik Sigrid Mudderfod med i båden.", afsnit: 108 },
    { id: "andelen", titel: "Lige deling", tekst: "Bragte frøene tilbage til Andelen i Aalborg.", afsnit: 119 },
    { id: "grum", titel: "Kapslernes fald", tekst: "Besejrede Kaptajn Grum på hans eget skib.", afsnit: 123 },
    { id: "solgt", titel: "Kapslernes mand", tekst: "Tog imod Kaptajn Grums handel.", afsnit: 110 },
    { id: "spyt", titel: "Modig, men ikke klog", tekst: "Spyttede Kaptajn Grum i ansigtet.", afsnit: 122 },
  ],

  kort: {
    bredde: 800, hoejde: 700,
    steder: [
      { id: "regan", navn: "Regan Vest", ikon: "🚪", x: 235, y: 300, afsnit: [1, 2, 3, 4, 5, 6] },
      { id: "rold", navn: "Rold Skov", ikon: "🍄", x: 160, y: 345, afsnit: [7, 8, 9, 12, 13, 20] },
      { id: "rebild", navn: "Rebild Bakker", ikon: "⭐", x: 110, y: 255, afsnit: [10, 14, 15, 16] },
      { id: "himmerland", navn: "Himmerland", ikon: "⛽", x: 300, y: 225, afsnit: [11, 17, 18, 21, 22, 19] },
      { id: "aalborg", navn: "Aalborg", ikon: "🏭", x: 230, y: 140, afsnit: [101, 102, 103, 105, 106, 119] },
      { id: "havnen", navn: "Grums færge", ikon: "⚓", x: 290, y: 125, afsnit: [104, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 122, 123] },
      { id: "hals", navn: "Hals", ikon: "⛵", x: 345, y: 175, afsnit: [120, 121] },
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
    veje: [["regan", "rold"], ["rold", "rebild"], ["rold", "himmerland"], ["rebild", "himmerland"], ["himmerland", "aalborg"], ["aalborg", "havnen"], ["havnen", "hals"]],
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
    //  KAPITEL 2 · AALBORG
    // ==========================================================
    101: {
      kapitel: "Kapitel 2 · Aalborg",
      stemning: "ruin",
      billede: "assets/art/egne/aalborg-marked.jpg",
      billedtekst: "Markedet i Jomfru Ane Gade",
      tekst:
        "Jomfru Ane Gade var engang Danmarks mest larmende gade. Det er den stadig. Mellem de sodsorte gavle står boder af bølgeblik, og der bliver solgt alt: rustne skruer, tørrede rotter, gamle bøger, kogt fjordvand og noget, der kaldes »kød«.\n\n" +
        "Folk stirrer på din blå dragt. En sælger med tre fingre på den ene hånd råber: »Hvælvingsbarn! Jeg giver fem kapsler for dragten. Seks, hvis du stadig er i den!« Alle griner.\n\n" +
        "Overalt hænger plakater med en mand med barberet hoved og en halskæde af kronekapsler. Under ham er der malet et stort, sort kapsel-mærke. Han ser ud, som om han ejer byen. Det gør han måske også.\n\n" +
        "En kone ved en vandbod giver dig gode råd gratis: Andelen i den gamle spritfabrik deler rent vand ud. Havnen tilhører De Sorte Kapsler. Og nede for enden af gaden ligger en gammel Dybhvælv-butik, hvor ingen tør gå ind, fordi »noget derinde stadig taler«.",
      ekstra: [
        { husker: "Rebildfolket står med dig", tekst: "En mand i en lappet jakke får øje på dig og løfter hånden. »Du er den fra Rebild, ikke? Mor Inger har fortalt om dig. Pas på dig selv her.«" },
        { husker: "Pølse fulgte med", tekst: "Pølse stjæler en tørret rotte fra en bod, før nogen opdager det. Du lader, som om du intet har set." },
      ],
      valg: [
        { tekst: "Gå til Andelen i spritfabrikken", til: 103 },
        { tekst: "Gå ned til havnen", til: 104 },
        { tekst: "Gå ind i den gamle Dybhvælv-butik", til: 102 },
      ],
    },

    102: {
      stemning: "bunker",
      billede: "assets/art/egne/jespersen.jpg",
      billedtekst: "Hr. Jespersen i Dybhvælv-butikken",
      tekst:
        "Butikken er mørk og støvet. På hylderne står modeller af beskyttelsesrum, og en papfigur af Muldvarpen Mads byder dig velkommen med skovlen. Hans ansigt er gnavet halvt væk af noget.\n\n" +
        "Så tænder to runde lamper sig bag disken. En robot af blank krom svæver frem på en enkelt lille jetmotor. Den har tre arme, og på toppen sidder en bowlerhat, der er svejset fast.\n\n" +
        "»Velkommen til Dybhvælv A/S, Aalborg-afdelingen! Jespersen er mit navn, til Deres tjeneste.« Den ser på din dragt, og lamperne blinker. »En kunde fra Hvælving 13! Endelig! Jeg har ventet i to hundrede og nitten år. Hvordan er De tilfreds med Deres beskyttelsesrum?«\n\n" +
        "Den holder en pause. »Min hofte knirker desværre. Og direktøren har bedt mig blive her, til han kommer tilbage fra frokost.«",
      valg: [
        { tekst: "Reparér hans knirkende hofte med Bodils værktøj", kraever: "Bodils værktøjstaske", til: 105 },
        { tekst: "Overbevis ham om, at direktøren ikke kommer tilbage", test: "karisma", til: 105, ellers: 106 },
        { tekst: "Sig farvel og gå tilbage til markedet", til: 101 },
      ],
    },

    103: {
      stemning: "ruin",
      billede: "assets/art/egne/spritfabrikken.jpg",
      billedtekst: "Andelen i spritfabrikken",
      tekst:
        "Den gamle spritfabrik ligger ved fjorden, og det damper ud af alle vinduer. Indenfor står de store kobberkedler, hvor man engang brændte snaps. Nu koger de fjordvand rent.\n\n" +
        "»Vi lavede snaps. Nu laver vi vand. Det er ikke helt så sjovt, men man overlever bedre af det.« Kvinden, der siger det, har et forklæde med mange lommer og briller i en kæde. »Ulla Strand. Jeg er formand for Andelen. Her deler vi det hele lige: vand, arbejde og frø.«\n\n" +
        "Hun bliver alvorlig. »Eller det gjorde vi. For en uge siden tog Kaptajn Grum vores frøkasser. Alt, hvad vi har samlet i fyrre år: korn, kartofler, ærter. Han har dem på sit skib i havnen og vil have halvdelen af vores vand for at give dem tilbage. Uden frø er der ingen fremtid. Kun vand.«",
      ekstra: [
        { husker: "Du ved, at luftrenseren dør", tekst: "Du tænker på Bodil og de to hundrede borgere i Regan Vest. Hvis de engang skal op og leve heroppe, skal der gro noget." },
      ],
      valg: [
        { tekst: "Lov at hente frøene tilbage", til: 107 },
        { tekst: "Spørg, hvordan man kommer videre mod øst", til: 104 },
      ],
    },

    104: {
      stemning: "vand",
      billede: "assets/art/egne/sigrid.jpg",
      billedtekst: "Sigrid Mudderfod på Ålekvabben",
      tekst:
        "Havnen er en skov af rustne kraner og sunkne skibe. Fjordvandet lyser svagt grønt mellem pælene. Midt i det hele ligger Kaptajn Grums skib: en gammel bilfærge med kanoner af kloakrør og et kæmpe, sort kapselmærke malet på skorstenen.\n\n" +
        "Ved en lille, flad båd, der hedder Ålekvabben, sidder en kvinde og renser fisk. Hun har barberet hoved, fiskekroge tatoveret på armene og en harpun ved siden af sig. »Sigrid Mudderfod,« siger hun uden at se op. »Og nej, jeg sejler ikke for Grum.«\n\n" +
        "Da du fortæller, at du skal mod øst, nikker hun mod færgen. »Grum har taget min motordel. Alle både, der vil ud af fjorden, skal betale ham. Men jeg kender hvert hul i hans skib.« Hun smiler skævt. »Vil du ind og stjæle, så går jeg med. Vil du bare sejle, koster det ti kapsler.«",
      ekstra: [
        { husker: "Hr. Jespersen fulgte med", tekst: "Sigrid ser på Hr. Jespersen. »Kan den der svømme?« »Desværre nej, frue,« siger Jespersen. »Men jeg synker meget værdigt.«" },
      ],
      valg: [
        { tekst: "Stjæl fra Grum sammen med Sigrid", til: 108 },
        { tekst: "Betal hende ti kapsler for at sejle dig til Hals", kraeverGuld: 10, til: 114 },
        { tekst: "Gå op på færgen og tal med Grum selv", til: 109 },
      ],
    },

    105: {
      stemning: "bunker",
      tekst:
        "Hr. Jespersens lamper lyser op. »Ih, hvor er De venlig.« Han svæver en hel omgang rundt om dig, så hatten næsten falder af. »Jeg har besluttet, at direktøren må finde sig en anden. Fra i dag er jeg Deres personlige servicerobot. Uden beregning. Det er første gang i firmaets historie.«\n\n" +
        "Han børster støv af din skulder med den ene arm, finder en gammel Dybhvælv-brochure med den anden og åbner døren med den tredje. »Hvor skal vi hen?«",
      effekter: { foelge: "Hr. Jespersen", husk: "Hr. Jespersen fulgte med" },
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Pølse snuser til robotten og løfter benet. Hr. Jespersen lader, som om han ikke ser det. »Hvilken charmerende hund.«" },
      ],
      valg: [
        { tekst: "Gå til Andelen i spritfabrikken", til: 103 },
        { tekst: "Gå ned til havnen", til: 104 },
      ],
    },

    106: {
      stemning: "bunker",
      tekst:
        "»Det er meget venligt sagt,« siger Hr. Jespersen. »Men en Dybhvælv-robot forlader ikke sin post. Direktøren kommer sikkert om lidt.« Han peger med en af sine arme mod uret på væggen. Det gik i stå klokken 14.12 for to hundrede og nitten år siden.\n\n" +
        "»Hvis De vil købe et beskyttelsesrum, er De altid velkommen igen,« siger han. Lamperne følger dig hele vejen ud.",
      valg: [
        { tekst: "Gå til Andelen i spritfabrikken", til: 103 },
        { tekst: "Gå ned til havnen", til: 104 },
      ],
    },

    107: {
      stemning: "fare",
      tekst:
        "Ved midnat sniger du dig ned til havnen. Grums færge ligger mørk, og kun et par lanterner gynger på dækket. Vagterne sidder og spiller terninger om kapsler. Du kravler op ad en ankerkæde, der er glat af alger.",
      ekstra: [
        { husker: "Hr. Jespersen fulgte med", tekst: "Hr. Jespersen svæver lydløst ved siden af dig og holder sin hat med den ene hånd." },
        { husker: "Pølse fulgte med", tekst: "Pølse venter på kajen. Han ser ikke glad ud for det." },
      ],
      valg: [
        { tekst: "Snig dig forbi vagterne", test: "held", til: 115, ellers: 111 },
      ],
    },

    108: {
      stemning: "vand",
      tekst:
        "Sigrid stikker harpunen i bæltet. »Så gør vi det i nat.«\n\n" +
        "Ved midnat padler hun Ålekvabben lydløst ind under færgens bug. Der er en gammel bilrampe, der ikke kan lukke helt. »Grum har aldrig fået den repareret,« hvisker hun. »Han er bedre til at stjæle end til at skrue.« I kravler ind i mørket mellem rustne bildæk og tønder.",
      effekter: { foelge: "Sigrid", husk: "Sigrid fulgte med" },
      valg: [
        { tekst: "Følg Sigrid ned i lastrummet", til: 115 },
      ],
    },

    109: {
      stemning: "fare",
      billede: "assets/art/egne/grum.jpg",
      billedtekst: "Kaptajn Grum på sin trone",
      tekst:
        "Vagterne lader dig gå op. De griner, som om de ved noget, du ikke ved. Øverst på færgen, i den gamle kahyt, sidder Kaptajn Grum på en trone af bilsæder. Han er enorm, med barberet hoved, skulderpuder af bildele og en halskæde af kronekapsler, der rasler, når han trækker vejret.\n\n" +
        "»Hvælvingsbarnet,« siger han. »Hele byen snakker om dig. Du skal til Kronborg og hente kæmpen.« Han læner sig frem. »Jeg vil også have ham. Ved du, hvad sådan en er værd? Ridderne i København betaler i guld. Ham i bunkeren betaler sikkert endnu mere.«\n\n" +
        "Han rækker dig en hånd så stor som en skovl. »Så her er handlen: Du viser mine drenge vej, og jeg sejler dig til Hals. Og når vi har ham, får du tyve kapsler. Det er mere, end du har set i hele dit liv.«",
      ekstra: [
        { husker: "Du ved, at luftrenseren dør", tekst: "Et øjeblik tænker du, at tyve kapsler kunne købe meget. Men ikke ny luft til Regan Vest." },
      ],
      valg: [
        { tekst: "Tag imod handlen", til: 110 },
        { tekst: "Sig nej og prøv at komme væk", til: 111 },
        { tekst: "Bluf: Sig, at Ridderne af Det Hvide Kors venter på dig", test: "karisma", til: 112, ellers: 111 },
        { tekst: "Spyt ham i ansigtet", hoejstKarisma: 7, til: 122 },
      ],
    },

    110: {
      stemning: "fare",
      tekst:
        "Du tager hans hånd. Den er varm og fugtig. »Fornuftigt,« siger Grum. »Jeg vidste, at du var en af dem, der overlever.«\n\n" +
        "Han giver dig en lædervest med kapsler syet på og et sort mærke at sætte på dragten. To af hans folk, en tynd mand ved navn Bisse og en stor tavs kvinde, skal følge med dig hele vejen. »For din egen sikkerhed,« siger Grum og griner.\n\n" +
        "Næste morgen sejler I ud fra Aalborg på en af Grums både. På kajen står Ulla Strand fra Andelen og ser efter dig. Hun siger ingenting.",
      effekter: { husk: "Du solgte ud til De Sorte Kapsler", guld: 5 },
      valg: [
        { tekst: "Sejl ud ad Limfjorden", til: 120 },
      ],
    },

    111: {
      stemning: "fare",
      tekst:
        "»Dér er en!« En vagt får øje på dig, og et øjeblik efter står han foran dig med en kølle lavet af et rattstammerør. Han er større end dig, og han smiler med alt for få tænder.",
      kamp: { navn: "Grums livvagt", evne: 8, udholdenhed: 8 },
      flygt: { tekst: "Spring ud over rælingen og ned i fjorden", til: 113 },
      valg: [
        { tekst: "Løb ned i lastrummet", til: 115 },
        { tekst: "Spring i fjorden, før der kommer flere", til: 113 },
      ],
    },

    112: {
      stemning: "ruin",
      tekst:
        "»Ridderne af Det Hvide Kors venter på mig i Hals,« siger du roligt. »Stormesteren selv. Hun ved, hvor jeg er.«\n\n" +
        "Det er løgn, men Grum ved det ikke. Han kigger længe på dig. Så griner han højt og slår sig på lårene. »Ridderne! Så må du hellere løbe, lille hvælving. Dem vil jeg ikke slås med. Ikke endnu.«\n\n" +
        "Vagterne fører dig ned igen. På vejen ser du gennem en luge ned i lastrummet: frøkasser med Andelens mærke, stablet op mellem tønder. Og bag et gitter sidder mennesker med lænker om anklerne.",
      valg: [
        { tekst: "Fortæl Sigrid, hvad du så", til: 104 },
        { tekst: "Gå til Andelen og fortæl dem det", til: 103 },
      ],
    },

    113: {
      stemning: "vand",
      tekst:
        "Fjordvandet er koldt og smager af olie og metal. Det lyser grønt omkring dig, og ArmPiloten bipper rasende. »Stråling: forhøjet! Borger, forlad vandet!«\n\n" +
        "Du svømmer, til du ikke kan mere, og kravler op på en rusten kaj langt fra færgen. Du ligger længe og hoster.",
      effekter: { udholdenhed: -3 },
      ekstra: [
        { husker: "Sigrid fulgte med", tekst: "Sigrid hiver dig de sidste meter op med harpunens line. »Du svømmer som en sten,« siger hun. »Men du flyder i det mindste.«" },
      ],
      valg: [
        { tekst: "Gå tilbage til havnen", til: 104 },
      ],
    },

    114: {
      stemning: "vand",
      tekst:
        "Sigrid tæller kapslerne to gange og stikker dem i lommen. »Så sejler vi. Grums vagter sover om natten. Mest.«\n\n" +
        "Ålekvabben glider ud fra kajen i mørket. Bag jer ligger Aalborg med sine bål og sin larm. Du nåede aldrig til Andelen, og Grums skib ligger stadig fuldt af det, han har stjålet.",
      effekter: { guld: -10 },
      valg: [
        { tekst: "Sejl ud ad Limfjorden", til: 120 },
      ],
    },

    115: {
      stemning: "fare",
      billede: "assets/art/egne/lastrummet.jpg",
      billedtekst: "Lastrummet",
      tekst:
        "Lastrummet stinker af olie og fisk. Mellem tønderne står Andelens frøkasser, mærket med et lille kornaks. Og bag et gitter i hjørnet sidder fire mennesker med lænker om anklerne: to fiskere, en gammel mand og en ung kvinde med et ar over øjet. De ser på dig uden at sige noget.\n\n" +
        "»Grum sælger dem i Hals,« hvisker en af fiskerne. »Til hvem som helst, der kan bruge et par hænder.«\n\n" +
        "Nøglen til gitteret hænger på en krog ved trappen. Ovenpå kan du høre vagterne.",
      ekstra: [
        { husker: "Hr. Jespersen fulgte med", tekst: "Hr. Jespersen ser på lænkerne, og hans lamper bliver helt små. »Det er ikke god kundeservice,« siger han stille." },
        { husker: "Sigrid fulgte med", tekst: "Sigrid finder sin motordel i en kasse og stikker den under armen. »Nu mangler vi bare at komme ud.«" },
      ],
      valg: [
        { tekst: "Befri fangerne", til: 116 },
        { tekst: "Tag frøene og forsvind stille", til: 118 },
      ],
    },

    116: {
      stemning: "fare",
      tekst:
        "Nøglen knirker i låsen, og en vagt kommer løbende ned ad trappen. Bag dig får fangerne lænkerne af og løfter alt, hvad de kan finde: en åre, en kæde, en tom flaske.",
      kamp: { navn: "Vagt med kølle", evne: 7, udholdenhed: 7 },
      effekter: { husk: "Du befriede Grums fanger" },
      valg: [
        { tekst: "Gå op og find Grum", til: 117 },
        { tekst: "Tag frøene, og flygt med fangerne", til: 118 },
      ],
    },

    117: {
      stemning: "fare",
      tekst:
        "Grum står øverst på trappen med et afsavet haglgevær i hånden og kapselkæden raslende om halsen. »Du stjæler fra mig,« siger han. »I min egen båd.« Han kaster geværet fra sig. »Det her vil jeg gøre med hænderne.«",
      kamp: { navn: "Kaptajn Grum", evne: 9, udholdenhed: 10 },
      flygt: { tekst: "Spring i fjorden", til: 113 },
      valg: [
        { tekst: "Gå efter ham", til: 123 },
      ],
    },

    118: {
      stemning: "vand",
      tekst:
        "Du slæber frøkasserne op ad bilrampen og ud på kajen i mørket. Bag dig begynder alarmen at hyle på færgen, men da Grums folk er kommet op på dæk, er du allerede væk mellem pakhusene.",
      ekstra: [
        { husker: "Du befriede Grums fanger", tekst: "Fangerne løber ud i natten, hver til sit. Den unge kvinde med arret vender sig og nikker til dig, før hun forsvinder." },
      ],
      valg: [
        { tekst: "Bring frøene tilbage til Andelen", til: 119 },
      ],
    },

    119: {
      stemning: "sejr",
      tekst:
        "Ulla Strand åbner den første frøkasse og bliver stående med hænderne fulde af korn. Hun siger ingenting i lang tid. Så ringer hun med en gammel skibsklokke, og hele Andelen kommer løbende.\n\n" +
        "Der bliver holdt fest i spritfabrikken med kogt vand og stegt ål. Ulla trykker en tung læderpung i din hånd. »Det er Andelens del. Vi deler lige, og du har gjort dit arbejde.« Hun ser dig i øjnene. »Og når Holger kalder, kommer Andelen. Vi har frø nok til et helt land.«",
      effekter: { husk: "Andelen i Aalborg står med dig", giv: "Andelens kapselpung", guld: 5 },
      ekstra: [
        { husker: "Sigrid fulgte med", tekst: "Sigrid sætter motordelen i Ålekvabben samme nat. »Så er der fri bane til Hals,« siger hun. »Og jeg sejler gratis. Bare denne ene gang.«" },
      ],
      valg: [
        { tekst: "Sejl ud ad Limfjorden mod Hals", til: 120 },
      ],
    },

    120: {
      stemning: "vand",
      billede: "assets/art/egne/limfjorden.jpg",
      billedtekst: "Limfjorden om natten",
      tekst:
        "Limfjorden er bred og stille og lyser grønt under båden. På bredderne ligger sunkne huse med kun tagene over vandet, og en gang ser du noget stort glide forbi under overfladen. Det rører ikke båden. Denne gang.\n\n" +
        "ArmPiloten knitrer, og Natteravnen er tilbage: »… og rygterne siger, at Ridderne af Det Hvide Kors er draget nordpå fra København. De vil også have fat i kæmpen. Danmark, I ved, hvad det betyder: Når ridderne vil have noget, så får de det. Og nu en lille sang om kærlighed …«",
      varianter: [
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Grums båd tøffer ud ad Limfjorden, og fjordvandet lyser grønt under den. Bisse sidder i stævnen og pudser sin kniv, og den store kvinde holder øje med dig hele tiden. Du er ikke fange. Ikke helt.\n\nArmPiloten knitrer, og Natteravnen er tilbage: »… og rygterne siger, at Ridderne af Det Hvide Kors er draget nordpå fra København. De vil også have fat i kæmpen.« Bisse spytter i vandet. »Ridderne,« siger han. »Dem skal vi nok klare.«" },
      ],
      ekstra: [
        { husker: "Sigrid fulgte med", tekst: "Sigrid styrer med den ene hånd og nynner med på radioen. Hun kan alle ordene." },
        { husker: "Pølse fulgte med", tekst: "Pølse ligger i bunden af båden med hovedet på dine fødder. Han kan ikke lide vand." },
      ],
      valg: [
        { tekst: "Sejl videre mod Hals", til: 121 },
      ],
    },

    121: {
      stemning: "sejr",
      billede: "assets/art/egne/hals.jpg",
      billedtekst: "Hals og Kattegat",
      tekst:
        "Ved daggry glider båden ud af fjorden ved Hals, og så er der ikke mere land. Kattegat ligger foran dig, gråt og uendeligt, og himlen hænger lavt over det. Du har aldrig set så meget vand. Du havde ikke troet, at der fandtes så meget af noget.\n\n" +
        "Ude i det grå blinker lyset fra en færge. Den er stor og gammel og lappet med blik, og den sejler stadig. På siden kan du lige akkurat læse et navn: Dronning Ingrid.\n\n" +
        "Et sted derude, på den anden side, ligger Sjælland. Og Kronborg.",
      ekstra: [
        { husker: "Andelen i Aalborg står med dig", tekst: "Bag dig, langt inde i fjorden, ser du røgen fra spritfabrikken. Den stiger lige op i den stille luft." },
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Bisse klapper dig på skulderen. »Så er det her, vi skal over. Grum venter på gode nyheder.«" },
        { husker: "Hr. Jespersen fulgte med", tekst: "»Hvor nydeligt,« siger Hr. Jespersen og løfter sin hat for havet." },
      ],
      slut: "sejr",
      slutnavn: "Ud af fjorden",
      fortsaet: { til: 201, tekst: "Fortsæt til kapitel 3: Over vandet" },
    },

    122: {
      stemning: "død",
      tekst:
        "Du spytter. Det rammer Grum lige på næsen.\n\n" +
        "Det bliver helt stille i kahytten. Så tørrer Grum sig langsomt i ansigtet og smiler. »Modig,« siger han. »Men ikke klog.«\n\n" +
        "Hans folk binder en kæde af kronekapsler om dine ankler, flere tusinde, og så går du over bord. Det sidste, du ser, er det grønne lys i Limfjorden, der lukker sig over dig.",
      slut: "død",
      slutnavn: "Kapslernes bund",
    },

    123: {
      stemning: "sejr",
      tekst:
        "Grum er stor og stærk, men han er vant til, at folk lægger sig ned, når han kommer. Da du rammer ham for tredje gang, vakler han baglæns mod rælingen. Kapselkæden flyver af og spreder sig over hele dækket som klingende regn.\n\n" +
        "»Det her er ikke slut, hvælving!« brøler han. Så springer han over bord. Du ser hans barberede hoved forsvinde i det grønne vand og komme op igen langt ude, på vej mod den anden bred.\n\n" +
        "Hans folk kigger på dig. Så kigger de på kapslerne på dækket. Så begynder de at samle op og løbe.",
      valg: [
        { tekst: "Tag frøene og gå i land", til: 118 },
      ],
    },

    // ==========================================================
    //  KAPITEL 3 · OVER VANDET (skrives i næste opgave)
    // ==========================================================
    201: {
      kapitel: "Kapitel 3 · Over vandet",
      stemning: "vand",
      tekst: "Kapitel 3 er ikke skrevet endnu. Kom snart tilbage!",
      slut: "sejr",
      slutnavn: "Fortsættes",
    },
  },
};
