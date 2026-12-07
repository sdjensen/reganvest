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
    {
      titel: "Kapitel 3 · Over vandet", start: 201,
      udstyr: { inventar: ["ArmPilot 3000", "Hvælvingsdragt", "Rustent jagtgevær", "Krags forseglede brev", "Andelens kapselpung"], guld: 10, loeft: { evne: 2, udholdenhed: 4, held: 1 }, minder: ["Du lovede Krag at bringe Holger hjem"] },
    },
    {
      titel: "Kapitel 4 · Sjælland", start: 301,
      udstyr: { inventar: ["ArmPilot 3000", "Hvælvingsdragt", "Rustent jagtgevær", "Krags forseglede brev", "Andelens kapselpung", "Færgebilletten"], guld: 12, loeft: { evne: 3, udholdenhed: 6, held: 1 }, minder: ["Du lovede Krag at bringe Holger hjem"] },
    },
    {
      titel: "Kapitel 5 · Kronborg", start: 401,
      udstyr: { inventar: ["ArmPilot 3000", "Hvælvingsdragt", "Rustent jagtgevær", "Krags forseglede brev", "Andelens kapselpung", "Færgebilletten", "Radioens kaldesignal"], guld: 15, loeft: { evne: 3, udholdenhed: 8, held: 2 }, minder: ["Du lovede Krag at bringe Holger hjem", "Radioen står med dig"] },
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
    "Færgebilletten": { ikon: "⚓", tekst: "En lille, slidt messingbrik med et færgeanker. Den har kun Færgelaugets folk. »Dronning Ingrid vil altid sejle for dig,« sagde Ole Bisgaard." },
    "Natteravnens frekvens": { ikon: "📻", tekst: "Et stykke papir fra Fyrpasser Aage med nogle tal: Natteravnens hemmelige frekvens. »Sig, at Aage sendte dig.«" },
    "Tomater": { ikon: "🍅", tekst: "En pose tomater fra drivhusene på Dronning Ingrid. Røde, søde og helt uden stråling. Næsten.", brug: { udholdenhed: 3, held: 1 } },
    "Røget sild": { ikon: "🐟", tekst: "Røget sild og tyttebærsyltetøj fra Anholt. »Godt for brystet og for humøret.«", brug: { udholdenhed: 5 } },
    "Dåse med atomkaffe": { ikon: "☕", tekst: "En uåbnet dåse Atomkaffe fra 2069, »Den Hurtigste Kop i Norden«. Muldvarpen Mads smiler på etiketten. Den bobler, når du ryster den.", brug: { udholdenhed: 4, evne: 1 } },
    "Radioens kaldesignal": { ikon: "📡", tekst: "Et stykke pap med Natteravnens kaldesignal i hans rystende håndskrift. »Når du kalder, kalder jeg på dem alle.«" },
    "Jodtabletter": { ikon: "💊", tekst: "Gamle Gudruns lille glas med hvide piller. »Mod strålingen,« sagde hun. »Den kommer alligevel. Men langsommere.«", brug: { udholdenhed: 5 } },
  },

  foelgesvende: {
    "Pølse": { ikon: "🐕", tekst: "En stor, plettet ødemarkshund med ét øre. Han spiser alt, også ting, der ikke er mad, og han er ikke bange for noget, undtagen tordenvejr.", chance: 0.4, skade: 1, handling: "Pølse bider fjenden i benet" },
    "Hr. Jespersen": { ikon: "🤖", tekst: "Dybhvælvs servicerobot fra Aalborg-afdelingen. Tre arme, to lamper som øjne og en bowlerhat, der er svejset fast. Ekstremt høflig, også når han slår.", chance: 0.3, skade: 2, handling: "Hr. Jespersen slår med alle tre arme. »Undskyld!«" },
    "Frej": { ikon: "🛡️", tekst: "Frej, lærling hos Ridderne af Det Hvide Kors. Lang og tynd i en bulet rustning, der er alt for stor til ham. Han har nøgler til alt i Kastellet og tvivler på det meste.", chance: 0.35, skade: 2, handling: "Frej svinger sit alt for store sværd" },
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
    { id: "brudt", titel: "Revet af", tekst: "Rev Grums mærke af og vendte dig mod Bisse.", afsnit: 204 },
    { id: "minen", titel: "Skarpe øjne", tekst: "Fik øje på minen, før det var for sent.", afsnit: 208 },
    { id: "dieselen", titel: "Hun brummer som en kat", tekst: "Fik færgens gamle diesel til at køre igen.", afsnit: 209 },
    { id: "laug", titel: "Laugets ven", tekst: "Forsvarede Dronning Ingrid og fik Færgebilletten.", afsnit: 215 },
    { id: "aage", titel: "Fyrpasserens hemmelighed", tekst: "Fik Natteravnens hemmelige frekvens af Fyrpasser Aage.", afsnit: 217 },
    { id: "faergen", titel: "Over Kattegat", tekst: "Nåede Sjællands Odde.", afsnit: 224 },
    { id: "kaemper", titel: "Store Karls fred", tekst: "Sluttede fred med Risø-kæmperne uden kamp.", afsnit: 304 },
    { id: "rodt", titel: "Jeg havde glemt rødt", tekst: "Gav Store Karl en tomat.", afsnit: 309 },
    { id: "kongerne", titel: "Blandt kongerne", tekst: "Sov i Roskilde Domkirke.", afsnit: 307 },
    { id: "koeen", titel: "Den sidste kø", tekst: "Gennemsøgte bilerne på motorvejen.", afsnit: 312 },
    { id: "kvist", titel: "Natteravnens stemme", tekst: "Fandt Jens Kvist i Gladsaxe-masten.", nogenAfsnit: [314, 315] },
    { id: "taleren", titel: "Kan I høre mig, Danmark?", tekst: "Talte i radioen til hele landet.", afsnit: 317 },
    { id: "ed", titel: "Under korset", tekst: "Aflagde ed til Ridderskabet.", afsnit: 322 },
    { id: "lyttede", titel: "Rigsforstanderens stemme", tekst: "Hørte Krag tale med Stormesteren.", afsnit: 324 },
    { id: "frej", titel: "Lærlingen", tekst: "Fik Frej med fra Kastellet.", nogenAfsnit: [322, 325, 326] },
    { id: "oeresund", titel: "Fyrre både", tekst: "Fik Øresundsfolket til at stå med dig.", afsnit: 403 },
    { id: "frafaldne", titel: "De sorte riddere", tekst: "Fik de frafaldne riddere til at stå med dig.", afsnit: 406 },
    { id: "holger", titel: "Han er vågen", tekst: "Mødte Holger Danske i kasematterne under Kronborg.", afsnit: 411 },
    { id: "kaldet", titel: "Kom nu, Danmark", tekst: "Kaldte på Natteravnen fra Kronborg.", afsnit: 414 },
    { id: "gror", titel: "Landet gror", tekst: "Fik landet til at gro igen.", afsnit: 416 },
    { id: "ridder", titel: "Ridderkongen", tekst: "Gjorde Holger til Ridderkonge.", afsnit: 417 },
    { id: "vrede", titel: "Holgers vrede", tekst: "Fortalte Holger sandheden om Krag.", afsnit: 418 },
    { id: "bunker", titel: "Kongen i bunkeren", tekst: "Holdt dit løfte til Krag.", afsnit: 419 },
    { id: "sover", titel: "Den gamle mand sover igen", tekst: "Gik fra Holger og lod ham sove.", afsnit: 420 },
    { id: "boelgen", titel: "Den smukkeste bølge", tekst: "Gik ud på dækket i stormen.", afsnit: 225 },
  ],

  kort: {
    bredde: 800, hoejde: 700,
    steder: [
      { id: "regan", navn: "Regan Vest", ikon: "🚪", x: 235, y: 300, afsnit: [1, 2, 3, 4, 5, 6, 418, 419] },
      { id: "rold", navn: "Rold Skov", ikon: "🍄", x: 160, y: 345, afsnit: [7, 8, 9, 12, 13, 20] },
      { id: "rebild", navn: "Rebild Bakker", ikon: "⭐", x: 110, y: 255, afsnit: [10, 14, 15, 16] },
      { id: "himmerland", navn: "Himmerland", ikon: "⛽", x: 300, y: 225, afsnit: [11, 17, 18, 21, 22, 19] },
      { id: "aalborg", navn: "Aalborg", ikon: "🏭", x: 230, y: 140, afsnit: [101, 102, 103, 105, 106, 119] },
      { id: "havnen", navn: "Grums færge", ikon: "⚓", x: 290, y: 125, afsnit: [104, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 122, 123] },
      { id: "hals", navn: "Hals", ikon: "⛵", x: 345, y: 175, afsnit: [120, 121, 201, 203, 204] },
      { id: "kattegat", navn: "Dronning Ingrid", ikon: "⛴️", x: 410, y: 240, afsnit: [202, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 219, 225] },
      { id: "anholt", navn: "Anholt", ikon: "🗼", x: 450, y: 300, afsnit: [216, 217, 218] },
      { id: "odde", navn: "Sjællands Odde", ikon: "🛡️", x: 520, y: 445, afsnit: [220, 221, 222, 223, 224, 301] },
      { id: "risoe", navn: "Risø", ikon: "☢️", x: 575, y: 472, afsnit: [302, 303, 304, 305, 308, 309] },
      { id: "roskilde", navn: "Roskilde", ikon: "⛪", x: 580, y: 605, afsnit: [306, 307] },
      { id: "motorvejen", navn: "Motorvejen", ikon: "🚗", x: 515, y: 535, afsnit: [310, 312, 313] },
      { id: "gladsaxe", navn: "Gladsaxe-masten", ikon: "📻", x: 640, y: 545, afsnit: [311, 314, 315, 316, 317, 318] },
      { id: "kastellet", navn: "Kastellet", ikon: "✠", x: 688, y: 598, afsnit: [319, 320, 321, 322, 323, 324, 325, 326, 327] },
      { id: "strandvejen", navn: "Strandvejen", ikon: "🌊", x: 700, y: 480, afsnit: [328] },
      { id: "helsingoer", navn: "Helsingør", ikon: "🐟", x: 668, y: 440, afsnit: [401, 402, 403, 404, 420] },
      { id: "kronborg", navn: "Kronborg", ikon: "🏰", x: 700, y: 418, afsnit: [405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417] },
    ],
    terraen: [
      { type: "hav", punkter: [[300, 0], [800, 0], [800, 700], [735, 700], [712, 600], [716, 470], [712, 420], [690, 405], [640, 418], [570, 432], [505, 420], [440, 380], [385, 300], [350, 215], [335, 165], [315, 110]] },
      { type: "flod", punkter: [[0, 160], [90, 150], [170, 160], [240, 150], [300, 155], [336, 168]] },
      { type: "oe", x: 450, y: 300, r: 14 },
      { type: "skov", x: 190, y: 330, r: 55 },
      { type: "hede", x: 100, y: 290, r: 55 },
      { type: "hede", x: 290, y: 240, r: 40 },
      { type: "aske", x: 670, y: 585, r: 45 },
      { type: "flod", punkter: [[592, 432], [584, 460], [578, 490], [584, 520]] },
    ],
    veje: [["regan", "rold"], ["rold", "rebild"], ["rold", "himmerland"], ["rebild", "himmerland"], ["himmerland", "aalborg"], ["aalborg", "havnen"], ["havnen", "hals"], ["hals", "kattegat"], ["kattegat", "anholt"], ["anholt", "odde"], ["odde", "risoe"], ["risoe", "roskilde"], ["odde", "motorvejen"], ["motorvejen", "gladsaxe"], ["roskilde", "gladsaxe"], ["risoe", "gladsaxe"], ["gladsaxe", "kastellet"], ["kastellet", "strandvejen"], ["strandvejen", "helsingoer"], ["helsingoer", "kronborg"]],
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
        "Da du fortæller, at du skal mod øst, nikker hun mod færgen. »Grum har taget min motordel. Alle både, der vil ud af fjorden, skal betale ham. Men jeg kender hvert hul i hans skib.« Hun smiler skævt. »Vil du ind og stjæle, så går jeg med. Vil du bare sejle, koster det tre kapsler. Mere har du jo nok ikke.«",
      ekstra: [
        { husker: "Hr. Jespersen fulgte med", tekst: "Sigrid ser på Hr. Jespersen. »Kan den der svømme?« »Desværre nej, frue,« siger Jespersen. »Men jeg synker meget værdigt.«" },
      ],
      valg: [
        { tekst: "Stjæl fra Grum sammen med Sigrid", til: 108 },
        { tekst: "Betal hende tre kapsler for at sejle dig til Hals", kraeverGuld: 3, til: 114 },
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
      effekter: { guld: -3 },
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
    //  KAPITEL 3 · OVER VANDET
    // ==========================================================
    201: {
      kapitel: "Kapitel 3 · Over vandet",
      stemning: "vand",
      billede: "assets/art/egne/dronning-ingrid.jpg",
      billedtekst: "Dronning Ingrid lægger til i Hals",
      tekst:
        "Færgen lægger til i Hals med et brag, der får hele molen til at ryste. Dronning Ingrid er stor som en by og lappet med så mange plader af blik, at den ligner et tæppe. På bildækket går høns rundt mellem boderne, og oppe på soldækket står drivhuse af gamle forruder.\n\n" +
        "En gammel mand med hvidt skæg, pibe og kasket kommer ned ad landgangen. »Ole Bisgaard, skipper,« siger han. »Dronning Ingrid har sejlet over Kattegat hver uge i to hundrede år. Vi har aldrig sprunget en tur over. Ikke én.«\n\n" +
        "Han ser dig op og ned. »Vi tager ikke kapsler. Lauget sejler for dem, der bidrager. Kan du arbejde, kan du komme med.«",
      varianter: [
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Færgen lægger til i Hals med et brag, der får hele molen til at ryste. Dronning Ingrid er stor som en by og lappet med så mange plader af blik, at den ligner et tæppe.\n\nEn gammel mand med hvidt skæg og pibe kommer ned ad landgangen. Han får øje på Grums sorte mærke på din dragt og på Bisse og den store, tavse kvinde bag dig, og så stopper han.\n\n»Ole Bisgaard, skipper,« siger han koldt. »Lauget sejler for dem, der bidrager. Grums folk bidrager ikke. De tager.« Bisse smiler og lægger hånden på sin kniv." },
      ],
      valg: [
        { tekst: "Sig, at du gerne vil arbejde for overfarten", glemt: "Du solgte ud til De Sorte Kapsler", til: 202 },
        { tekst: "Lad Bisse tale med skipperen", husker: "Du solgte ud til De Sorte Kapsler", til: 203 },
        { tekst: "Riv Grums mærke af og vend dig mod Bisse", husker: "Du solgte ud til De Sorte Kapsler", til: 204 },
      ],
    },

    202: {
      stemning: "vand",
      billede: "assets/art/egne/faergedaekket.jpg",
      billedtekst: "Livet på Dronning Ingrid",
      tekst:
        "Dronning Ingrid er ikke bare en færge. Det er en hel landsby, der sejler. Folk bor i de gamle lastbiler på bildækket, og der er et vaskeri, en smedje, en skole i den gamle cafeteria og en mand, der spiller harmonika for mågerne.\n\n" +
        "»Alle arbejder,« siger Bisgaard. »Børnene lærer at læse, de gamle lapper net, og resten holder hende flydende.« Han klapper rælingen, som om færgen var en gammel hest. »Hvad kan du?«",
      ekstra: [
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Bisgaard ser på Grums mærke, der ligger revet itu på dækket. »Vi sejler med dem, der vælger rigtigt til sidst,« siger han. »Også selvom de var lang tid om det.«" },
        { husker: "Hr. Jespersen fulgte med", tekst: "Hr. Jespersen er allerede gået i gang med at polere messingen på trappen. Ingen har bedt ham om det." },
      ],
      valg: [
        { tekst: "Hjælp til i maskinrummet", til: 205 },
        { tekst: "Hjælp til i drivhusene på soldækket", til: 206 },
        { tekst: "Stå udkig på broen", til: 207 },
      ],
    },

    203: {
      stemning: "fare",
      tekst:
        "Bisse går helt hen til Bisgaard og sætter kniven mod hans hals. Det går så hurtigt, at ingen når at sige noget. »Vi sejler med,« siger Bisse venligt. »Og vi sejler gratis. Ellers sejler I ingen steder mere.«\n\n" +
        "Bisgaard ryster ikke. Han ser bare på dig over Bisses skulder, længe. Så nikker han til sine folk. »Lad dem komme om bord.«\n\n" +
        "Hele overfarten går laugets folk uden om dig, som om du var en sygdom. Børnene bliver holdt indenfor. Ingen siger et ord til dig. Ved Anholt lægger færgen til for at tage vand og fisk om bord.",
      valg: [
        { tekst: "Gå i land på Anholt", til: 216 },
      ],
    },

    204: {
      stemning: "fare",
      tekst:
        "Du river det sorte mærke af dragten og smider det for Bisses fødder. »Jeg er færdig med Grum,« siger du.\n\n" +
        "Bisse ser på mærket og så på dig. »Grum bliver ked af det,« siger han og trækker kniven. Bag ham knytter den store kvinde sine næver.",
      kamp: [
        { navn: "Bisse", evne: 8, udholdenhed: 7 },
        { navn: "Den tavse kvinde", evne: 8, udholdenhed: 8 },
      ],
      valg: [
        { tekst: "Gå om bord og tilbyd at arbejde for overfarten", til: 202 },
      ],
    },

    205: {
      stemning: "bunker",
      tekst:
        "Maskinrummet er varmt og larmende. Den store diesel er ældre end Regan Vest, og den hoster præcis ligesom luftrenseren derhjemme. En maskinmester med sod i ansigtet ser på dig. »Hvælving, hva? Så ved du noget om gamle maskiner. Hun mister kraft, og jeg kan ikke finde ud af hvorfor.«",
      ekstra: [
        { husker: "Hr. Jespersen fulgte med", tekst: "Hr. Jespersen svæver hen til motoren og lytter. »Brændstoffilter nummer tre,« siger han. »Den samme lyd som Dybhvælv-generatoren, model 1961. Fortrinlig model.«" },
      ],
      valg: [
        { tekst: "Skil filtrene ad med Bodils værktøj", kraever: "Bodils værktøjstaske", til: 209 },
        { tekst: "Lad Hr. Jespersen vise vej", husker: "Hr. Jespersen fulgte med", til: 209 },
        { tekst: "Prøv dig frem", test: "held", til: 209, ellers: 210 },
      ],
    },

    206: {
      stemning: "vand",
      billede: "assets/art/egne/drivhuset.jpg",
      billedtekst: "Drivhusene på soldækket",
      tekst:
        "Oppe på soldækket står drivhuse bygget af gamle bilruder, og inde i dem gror tomater i bildæk og kartofler i tønder. Det er det grønneste sted, du har set i hele dit liv.\n\n" +
        "Gartneren hedder Lis. Hun er ung og har jord under neglene og en blyant bag øret. »Alt kan gro, hvis man giver det tid,« siger hun. »Selv her.« Mens I luger, fortæller hun det nyeste fra Sjælland: »Ridderne har taget havnen på Sjællands Odde. De undersøger alle, der går i land. De leder efter nogen.«\n\n" +
        "Da I er færdige, fylder hun en pose med tomater til dig.",
      effekter: { giv: "Tomater" },
      ekstra: [
        { husker: "Andelen i Aalborg står med dig", tekst: "Da du fortæller om Andelens frø, lyser hendes øjne op. »Hvis I engang får brug for en, der kan få dem til at gro, så sig til.«" },
      ],
      valg: [
        { tekst: "Gå ned på dækket, da det bliver mørkt", til: 211 },
      ],
    },

    207: {
      stemning: "vand",
      tekst:
        "Fra broen kan du se ud over hele Kattegat. Bølgerne er grå og tunge, og en enkelt måge følger færgen. Styrmanden giver dig en gammel kikkert. »Hold øje med vandet forude. Der ligger stadig miner fra krigen. De kommer op, når det har stormet.«\n\n" +
        "I timevis ser du bare bølger. Så glimter noget. En rund, rusten kugle med pigge vugger i vandet, lige foran stævnen.",
      valg: [
        { tekst: "Råb op og peg", test: "held", til: 208, ellers: 210 },
      ],
    },

    208: {
      stemning: "sejr",
      tekst:
        "»Mine om styrbord!« Styrmanden kaster rattet rundt, og den store færge drejer langsomt, langsomt. Minen glider forbi så tæt, at du kan se rusten på piggene.\n\n" +
        "Bisgaard kommer op på broen og ser på dig. Så tager han sin pibe ud af munden. »Godt set, hvælving. Rigtig godt set.«",
      valg: [
        { tekst: "Bliv på broen, til det bliver mørkt", til: 211 },
      ],
    },

    209: {
      stemning: "sejr",
      tekst:
        "Det tager hele eftermiddagen. Men da du skruer det sidste filter på plads, tager dieselen en dyb indånding og begynder at brumme som en kat. Hele færgen ryster af glæde.\n\n" +
        "Maskinmesteren slår dig på skulderen, så du næsten falder. »Hun har ikke lydt sådan i tyve år!« Han giver dig en flaske af noget, der lugter som motorolie og smager værre. »Det er tradition.«",
      effekter: { evne: 1 },
      valg: [
        { tekst: "Gå op på dækket, da det bliver mørkt", til: 211 },
      ],
    },

    210: {
      stemning: "fare",
      tekst:
        "Det går galt. Noget eksploderer i en sky af damp og olie, og du brænder dig på et rør. Det gør ondt, og alle ser på dig.\n\n" +
        "Men færgen sejler videre. Det gør Dronning Ingrid altid. »Det sker for os alle,« siger Bisgaard og giver dig en klud. »Første gang.«",
      effekter: { udholdenhed: -2 },
      valg: [
        { tekst: "Gå op på dækket, da det bliver mørkt", til: 211 },
      ],
    },

    211: {
      stemning: "fare",
      billede: "assets/art/egne/angrebet.jpg",
      billedtekst: "Kapslerne angriber færgen",
      tekst:
        "Natten er stille, og stjernerne er ude. Det er første gang, du ser stjerner. Du står ved rælingen og kan ikke holde op med at kigge.\n\n" +
        "Så tænder ti lanterner sig på én gang ude i mørket. Både. Mange både, med sorte kapsler malet på sejlene. Forrest står en kæmpe med barberet hoved i stævnen. Det er Kaptajn Grum.\n\n" +
        "»Hvælving!« brøler han over vandet. »Du har noget, der er mit! Og den færge skylder mig to hundrede års told!« Alarmklokken ringer, og laugets folk løber til rælingen med harpuner, kroge og potter med kogende tjære.",
      ekstra: [
        { husker: "Du befriede Grums fanger", tekst: "En af fiskerne fra Grums lastrum står pludselig ved siden af dig med en åre. »Jeg sagde jo, at vi ville betale dig tilbage,« siger han." },
      ],
      valg: [
        { tekst: "Forsvar færgen ved rælingen", til: 212 },
        { tekst: "Skyd hul på Grums brændstoftønder med Sigrids harpun", husker: "Sigrid fulgte med", til: 213 },
        { tekst: "Gem dig i lastrummet", til: 214 },
      ],
    },

    212: {
      stemning: "fare",
      tekst:
        "Entrehagerne bider sig fast i rælingen, og plyndrerne kravler op med knive mellem tænderne. Rundt om dig kæmper laugets folk med alt, hvad de har.",
      kamp: [
        { navn: "Plyndrer med entrehage", evne: 8, udholdenhed: 8 },
        { navn: "Plyndrer med økse", evne: 8, udholdenhed: 7 },
      ],
      flygt: { tekst: "Løb ned i lastrummet", til: 214 },
      valg: [
        { tekst: "Se efter Grum", til: 215 },
      ],
    },

    213: {
      stemning: "fare",
      tekst:
        "Sigrid kaster dig harpunen. »Den store tønde agter. Det er hans brændstof!« Du sigter, mens bådene kommer nærmere, og trykker af.\n\n" +
        "Harpunen rammer. Først sker der ingenting. Så går Grums båd op i et kæmpe, orange lys, og plyndrerne springer i vandet fra alle sider. De andre både vender om og flygter ud i mørket.",
      ekstra: [
        { husker: "Sigrid fulgte med", tekst: "Sigrid griner højt. »Det var et skud, som skippere vil snakke om i hundrede år!«" },
      ],
      valg: [
        { tekst: "Se efter Grum i vandet", til: 215 },
      ],
    },

    214: {
      stemning: "død",
      tekst:
        "Du kryber ned mellem lastbilerne og hører kampen over dig. Råb, skud og noget, der falder i vandet. Det varer længe.\n\n" +
        "Da du kommer op igen, er Grums både væk. Laugets folk ligger og bliver forbundet på dækket. To af laugets fiskere er døde. Bisgaard står ved rælingen og ser ud over vandet. Han vender sig ikke om, da du kommer. Resten af turen er der ingen, der taler til dig.",
      valg: [
        { tekst: "Gå i land på Anholt", til: 216 },
      ],
    },

    215: {
      stemning: "sejr",
      tekst:
        "Grums både flygter ud i natten. Langt ude ser du ham selv svømme mod en af dem, mens han brøler forbandelser, som ingen kan høre.\n\n" +
        "Bisgaard kommer hen til dig med sod i skægget. Han tager noget op af lommen og lægger det i din hånd: en lille, slidt messingbrik med et færgeanker på. »Den har kun laugets folk,« siger han. »Den betyder, at Dronning Ingrid altid vil sejle for dig. Uanset hvorhen.«\n\n" +
        "Bag ham står hele lauget. Én efter én nikker de til dig.",
      effekter: { husk: "Færgelauget står med dig", giv: "Færgebilletten" },
      valg: [
        { tekst: "Gå i land på Anholt, da færgen lægger til", til: 216 },
      ],
    },

    216: {
      stemning: "vand",
      billede: "assets/art/egne/anholt.jpg",
      billedtekst: "Anholt",
      tekst:
        "Anholt er en lille ø af sand og lyng midt i Kattegat. Der er ingen ruiner her, kun små huse af drivtømmer og et stort, hvidt fyrtårn, der stadig lyser hver nat. Øboerne kommer ned på molen med kurve af fisk og ål for at bytte.\n\n" +
        "Færgen ligger til i en dag for at tage vand om bord. Oppe i fyrtårnet blinker et lys, selvom det er midt på dagen. Én gang lang, to gange kort. Som om nogen sender signaler.",
      ekstra: [
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Bisse sidder på molen og pudser sin kniv. Han holder øje med dig, men han er doven, og han kan ikke lide trapper." },
      ],
      valg: [
        { tekst: "Gå op i fyrtårnet", til: 217 },
        { tekst: "Byt dig til forsyninger hos øboerne", kraeverGuld: 3, til: 218 },
        { tekst: "Bliv om bord og hvil dig", til: 219 },
      ],
    },

    217: {
      stemning: "radio",
      billede: "assets/art/egne/fyrtaarnet.jpg",
      billedtekst: "Fyrpasser Aage",
      tekst:
        "Øverst i fyrtårnet sidder en gammel mand med en kæmpe kikkert og en radio, der er bygget af mindst fem andre radioer. »Aage,« siger han. »Fyrpasser. Og radioamatør. Jeg taler med Natteravnen hver nat. Han er min eneste ven, der ikke er en måge.«\n\n" +
        "Han skriver nogle tal på et stykke papir og giver dig det. »Natteravnens hemmelige frekvens. Den, han ikke sender på. Hvis du når til Gladsaxe-masten, så sig, at Aage sendte dig.«\n\n" +
        "Så bliver han alvorlig. »Og én ting til. For en uge siden hørte jeg en stemme kalde på Ridderne i København. Den kom nordfra, fra et sted under jorden. Den lovede dem noget, hvis de fandt kæmpen først. Den sagde, at den talte for Danmarks regering.«",
      effekter: { giv: "Natteravnens frekvens" },
      ekstra: [
        { husker: "Du lovede Krag at bringe Holger hjem", tekst: "Du tænker på Krag bag sit skrivebord. Hvorfor skulle han sende dig, hvis han også har kaldt på Ridderne?" },
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Da du kommer ned fra fyret, er Bisse faldet i søvn på molen. Du kunne gå din vej nu. Men Grum ved, hvor du skal hen." },
      ],
      valg: [
        { tekst: "Gå tilbage til færgen", til: 219 },
      ],
    },

    218: {
      stemning: "vand",
      tekst:
        "Øboerne er venlige og vil gerne bytte. For tre kapsler får du en hel pose røget sild og et glas tyttebærsyltetøj. »Det er godt for brystet,« siger en gammel kone. »Og for humøret.«",
      effekter: { guld: -3, giv: "Røget sild" },
      valg: [
        { tekst: "Gå tilbage til færgen", til: 219 },
      ],
    },

    219: {
      stemning: "fare",
      billede: "assets/art/egne/stormen.jpg",
      billedtekst: "Storm på Kattegat",
      tekst:
        "Den sidste nat før Sjælland kommer stormen. Bølgerne er høje som huse, og Dronning Ingrid krænger så meget, at hønsene flyver rundt på bildækket. Bisgaard står ved rattet med piben mellem tænderne og synger.\n\n" +
        "Alle er gået indenfor. Det er ikke til at stå på dækket. Gennem de små vinduer ser du det sorte vand rejse sig og falde.",
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Pølse ligger under en bænk og ryster. Han hader torden mere end noget andet. Du lægger dig ved siden af ham." },
        { husker: "Sigrid fulgte med", tekst: "Sigrid sidder og spiller kort med maskinmesteren, som om intet var hændt. »Det her er ikke en storm,« siger hun. »Det er en brise med dårligt humør.«" },
      ],
      valg: [
        { tekst: "Bliv indenfor og hold fast", til: 220 },
        { tekst: "Gå ud på dækket og se på bølgerne", til: 225 },
      ],
    },

    220: {
      stemning: "borg",
      billede: "assets/art/egne/odde.jpg",
      billedtekst: "Ridderne på Sjællands Odde",
      tekst:
        "Ved daggry er stormen væk, og Sjælland ligger foran dig, lavt og grønt-gråt. Færgen lægger til ved Sjællands Odde, og på molen står de: Ridderne af Det Hvide Kors.\n\n" +
        "De bærer rustninger af stål, så store, at de ligner små huse, der går. Rustningerne hvæser og brummer ved hvert skridt, og på brystet har de alle et hvidt kors på rød bund. En af dem råber gennem en højttaler i hjelmen: »Alle, der går i land, skal undersøges. Efter ordre fra Stormesteren!«",
      ekstra: [
        { husker: "Færgelauget står med dig", tekst: "Bisgaard lægger en hånd på din skulder. »Hvis de laver ballade, så løb tilbage om bord. Vi sejler, når du siger til.«" },
      ],
      valg: [
        { tekst: "Gå roligt i land og svar på deres spørgsmål", test: "karisma", til: 221, ellers: 222 },
        { tekst: "Vis dem Krags forseglede brev", kraever: "Krags forseglede brev", til: 221 },
        { tekst: "Spring over bord i tågen og svøm i land", til: 223 },
      ],
    },

    221: {
      stemning: "borg",
      tekst:
        "Ridderen ser længe på dig. Så vinker han dig videre. Den næste ridder i rækken er meget ung. Hans rustning er alt for stor til ham, og hjelmen sidder under armen. Han har et venligt, nervøst ansigt.\n\n" +
        "Da du går forbi, hvisker han uden at se på dig: »Jeg hedder Frej. Du leder efter kæmpen, ikke? Det gør Stormesteren også. Men ikke for at redde nogen.« Han ser sig over skulderen. »Hvis du kommer til Kastellet, så spørg efter mig.«",
      ekstra: [
        { kraever: "Krags forseglede brev", tekst: "Den første ridder havde set på seglet på Krags brev, og så havde han nikket. »Rigsforstanderen,« havde han sagt. »Stormesteren har ventet på dig.« Det lød ikke som en god ting." },
      ],
      valg: [
        { tekst: "Gå op over klitterne", til: 224 },
      ],
    },

    222: {
      stemning: "fare",
      tekst:
        "»Den der,« siger ridderen og peger. »Blå dragt. Med os.« To jernhandsker griber dig i armene, før du kan nå at sige noget.",
      kamp: { navn: "Ridder af Det Hvide Kors", evne: 10, udholdenhed: 10 },
      flygt: { tekst: "Riv dig løs og spring i havnen", til: 223 },
      valg: [
        { tekst: "Løb op over klitterne", til: 224 },
      ],
    },

    223: {
      stemning: "vand",
      tekst:
        "Vandet er iskoldt. Du svømmer under molen, mens rustningerne hvæser over dig, og kravler i land et godt stykke væk i sivene. Du ligger stille længe, mens ridderne leder. Så går de.",
      effekter: { udholdenhed: -2 },
      valg: [
        { tekst: "Gå op over klitterne", til: 224 },
      ],
    },

    224: {
      stemning: "sejr",
      tekst:
        "Fra toppen af klitten kan du se ud over Sjælland. Langt mod øst, bag skove og ruiner og en sort plet, hvor der engang var en by, står en spinkel mast og peger mod himlen. Gladsaxe-masten. Natteravnen.\n\n" +
        "Og et sted bag den: København. Og Kronborg.\n\n" +
        "Bag dig fløjter Dronning Ingrid tre gange og stævner ud igen. Hun har aldrig sprunget en tur over. Ikke én.",
      ekstra: [
        { husker: "Sigrid fulgte med", tekst: "Sigrid står ved siden af dig med harpunen over skulderen. »Herfra må du klare dig selv,« siger hun. »Jeg skal hjem til fjorden, før Grum stjæler den.« Hun slår dig på armen, hårdt. »Sig til kæmpen, at han skylder mig en tur.« Så løber hun ned mod færgen og springer om bord i sidste øjeblik." },
        { husker: "Færgelauget står med dig", tekst: "Du har messingbrikken med ankeret i lommen. Den er varm af din hånd." },
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Bisse kommer op ad klitten bag dig, forpustet. »Troede du, du slap?« Han smiler. »Grum er allerede på vej. Han venter på os i København.«" },
      ],
      effekter: { forlad: "Sigrid" },
      slut: "sejr",
      slutnavn: "Land i sigte",
      fortsaet: { til: 301, tekst: "Fortsæt til kapitel 4: Sjælland" },
    },

    225: {
      stemning: "død",
      tekst:
        "Du åbner døren, og vinden river den ud af hånden på dig. Bølgerne er det smukkeste, du nogensinde har set: sorte bjerge med hvide toppe, der rejser sig og falder.\n\n" +
        "Du ser den sidste bølge komme. Den er større end færgen. Den tager dig med, roligt, som en hånd, der lukker sig.\n\n" +
        "Om morgenen tæller Bisgaard alle om bord. Han tæller to gange.",
      slut: "død",
      slutnavn: "Den smukkeste bølge",
    },

    // ==========================================================
    //  KAPITEL 4 · SJÆLLAND
    // ==========================================================
    301: {
      kapitel: "Kapitel 4 · Sjælland",
      stemning: "oedemark",
      tekst:
        "Sjælland er gråt og fladt og stille. Du går hele formiddagen langs gamle markveje, hvor hegnspælene står som rådne tænder, og hvor ingen har pløjet i to hundrede år. Ingen fugle synger her. Kun vinden.\n\n" +
        "Ved middagstid deler vejen sig. Mod sydøst glimter vandet i Roskilde Fjord, og i mudderet langs bredden er der spor af noget meget stort. Mod øst løber den gamle motorvej, lige som en lineal, mod Gladsaxe-masten og København. Den er fuld af biler.",
      ekstra: [
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Bisse går ti skridt bag dig og fløjter. Han siger ikke meget. Det behøver han heller ikke. Du ved godt, hvem han skal aflevere dig til." },
        { husker: "Pølse fulgte med", tekst: "Pølse har næsen i jorden og et øre, der står lige op. Han kan ikke lide den her ø. Han siger det ikke, men du kan se det." },
        { husker: "Hr. Jespersen fulgte med", tekst: "»Jeg må gøre opmærksom på, at Dybhvælv A/S ikke længere har filialer på Sjælland,« siger Hr. Jespersen. »Jeg har prøvet at ringe til dem alle sammen. Ingen tager den.«" },
      ],
      valg: [
        { tekst: "Følg fjorden og de store spor", til: 302 },
        { tekst: "Gå ad motorvejen mod masten", til: 310 },
      ],
    },

    302: {
      stemning: "vand",
      tekst:
        "Fjorden ligger blank og stille med siv så høje som et menneske. Sporene i mudderet er lange som din arm og dybe som en spand. Nogen har gået her i nat. Flere end én.\n\n" +
        "Ude på en lav halvø ser du nogle gamle betonbygninger og en stor, revnet kuppel. Der stiger røg op. Sporene går lige derhen.",
      valg: [
        { tekst: "Følg sporene ud til kuplen", til: 303 },
        { tekst: "Gå en stor bue uden om og ind mod Roskilde", til: 306 },
      ],
    },

    303: {
      stemning: "fare",
      billede: "assets/art/egne/risoe.jpg",
      billedtekst: "Store Karl på Risø",
      tekst:
        "Du når kun halvvejs ud på halvøen, før jorden ryster. Tre kæmper træder ud fra bag en mur. De er grågrønne i huden og dobbelt så høje som et menneske, og de bærer køller lavet af gamle lygtepæle.\n\n" +
        "Bag dem kommer den største af dem alle. Han har en laset hvid laboratoriekittel slynget over skuldrene som en kappe, og et par knuste briller hænger i en snor om halsen. »Det her var engang Forsøgsstation Risø,« siger han med en stemme som et tordenskrald, der er blevet træt. »Atomforskning. For Danmarks fremtid.« Han slår ud med armen mod sig selv og de andre. »Velkommen til fremtiden. Jeg hedder Karl. Hvad vil du her?«",
      ekstra: [
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Bisse er væk. Du så ham løbe, så snart jorden begyndte at ryste." },
      ],
      valg: [
        { tekst: "Fortæl ham sandheden om Holger og Regan Vest", test: "karisma", til: 304, ellers: 305 },
        { tekst: "Tilbyd dem dine tomater", kraever: "Tomater", til: 309 },
        { tekst: "Tilbyd at reparere noget med Bodils værktøj", kraever: "Bodils værktøjstaske", til: 308 },
        { tekst: "Træk geværet", til: 305 },
      ],
    },

    304: {
      stemning: "ruin",
      tekst:
        "Karl sætter sig på en væltet betonklods, så den knager. Han lytter, til du er færdig. Så griner han, en lang, tung latter uden glæde i.\n\n" +
        "»En gammel kæmpe, der har sovet for længe i en kælder. Og alle vil eje ham.« Han peger mod øst. »Ridderne kommer her hvert forår. De tager de stærkeste af os med i lænker og sætter dem til at trække deres vogne. Dem, der ikke kan mere, kommer ikke hjem.« Han ser på dig. »Hvis din gamle konge får de dåser i stål til at holde op med det, så vil Risø huske dit navn. Og hvis ikke, så har vi aldrig mødt hinanden.«\n\n" +
        "Han rejser sig. »Mine folk følger dig til Roskilde. Ingen rører dig, så længe de går ved din side.«",
      effekter: { husk: "Risø-kæmperne kender dit navn" },
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Pølse har lagt sig til rette op ad Karls ben, og Karl lader ham ligge. »Han er den første, der ikke er løbet skrigende væk i fyrre år,« siger han." },
      ],
      valg: [
        { tekst: "Gå med kæmperne mod Roskilde", til: 306 },
        { tekst: "Bed dem vise dig en vej mod masten i Gladsaxe", til: 311 },
      ],
    },

    305: {
      stemning: "fare",
      tekst:
        "Karl sukker, som om han havde håbet på noget andet. »Altid det samme,« siger han og træder til side. Den nærmeste kæmpe løfter sin lygtepæl.",
      kamp: { navn: "Risø-kæmpe", evne: 9, udholdenhed: 12 },
      flygt: { tekst: "Løb ud i sivene", til: 306 },
      valg: [
        { tekst: "Løb, før de andre kommer", til: 306 },
      ],
    },

    306: {
      stemning: "ruin",
      billede: "assets/art/egne/domkirken.jpg",
      billedtekst: "Roskilde Domkirke",
      tekst:
        "Roskilde er en by af brændte mure, men domkirken står endnu. Taget er væk, og de to spidse tårne er sorte af sod, men den røde mur holder.\n\n" +
        "Foran porten står en række galger. Der hænger seks mennesker i dem, voksne mænd og kvinder i laser, og om halsen på hver af dem hænger et skilt: TYV. EFTER STORMESTERENS DOM. Ravnene har været der længe.\n\n" +
        "Indenfor ligger kongernes kister åbne. Nogen har brudt låget af hver eneste en og taget alt, der var af guld. Christian den Fjerde ligger med hænderne foldet over ingenting.",
      ekstra: [
        { husker: "Risø-kæmperne kender dit navn", tekst: "Kæmperne vil ikke gå længere end til byporten. »Ridderne kommer tit her,« siger den ene og ser på galgerne. »Held og lykke, lille blå.«" },
        { husker: "Hr. Jespersen fulgte med", tekst: "Hr. Jespersen tager hatten af. Det kan han ikke, den er svejset fast, men han prøver." },
      ],
      valg: [
        { tekst: "Sov i domkirken i nat", til: 307 },
        { tekst: "Gå videre mod masten med det samme", til: 311 },
      ],
    },

    307: {
      stemning: "ruin",
      tekst:
        "Du lægger dig i et hjørne af koret og sover blandt de døde konger. Du drømmer om Muldvarpen Mads, der graver og graver og aldrig kommer op.\n\n" +
        "Da du vågner, ligger der et tæppe over dig. En gammel Forbrændt mand sidder på trappen til alteret og ser på dig. »Jeg passer på dem,« siger han og nikker mod kisterne. »Der er ingen andre, der gør.«\n\n" +
        "Han hjælper dig op. »Kongerne sov her i mange hundrede år, og ingen af dem vågnede. Det var nok bedst sådan.« Han ser på dig med sine mælkehvide øjne. »Pas på dem, der gør.«",
      effekter: { udholdenhed: 3 },
      valg: [
        { tekst: "Gå mod masten i Gladsaxe", til: 311 },
      ],
    },

    308: {
      stemning: "ruin",
      tekst:
        "Karl fører dig ind under kuplen til en gammel vandpumpe, der hoster og spytter. »Den har ikke virket ordentligt i tyve år,« siger han. »Vi drikker vandet fra fjorden. Det er derfor, vi ser sådan ud.« Han smiler ikke.\n\n" +
        "Du skiller pumpen ad med Bodils skruenøgler, renser ventilerne og vikler sølvtape om den revnede slange. Efter en time løber der klart vand ud af hanen. Kæmperne står i en rundkreds og ser på i total tavshed. Så drikker Karl, længe.",
      valg: [
        { tekst: "Fortæl dem, hvorfor du er kommet", til: 304 },
      ],
    },

    309: {
      stemning: "ruin",
      tekst:
        "Du holder posen frem. Karl tager en enkelt tomat mellem to fingre, som var den et æg. Han lugter til den. Så spiser han den og lukker øjnene.\n\n" +
        "»Rød,« siger han stille. »Jeg havde glemt, at noget kunne være rødt.« Han deler resten ud blandt kæmperne, én til hver, og ingen siger noget i lang tid.",
      effekter: { tag: "Tomater" },
      valg: [
        { tekst: "Fortæl dem, hvorfor du er kommet", til: 304 },
      ],
    },

    310: {
      stemning: "oedemark",
      billede: "assets/art/egne/motorvejen.jpg",
      billedtekst: "Den sidste kø",
      tekst:
        "Motorvejen er én lang kø. Atombiler i alle farver står kofanger mod kofanger, så langt du kan se, med dørene åbne og bagagerummene fulde af kufferter. Det var her, de holdt, da Den Lange Eftermiddag kom: 5. juni 2069 kl. 14.12. Alle ville ud af byen på én gang.\n\n" +
        "I nogle af førerhusene sidder chaufførerne stadig, tørre og lette som papir, med hænderne på rattet. På et skilt over vejen kan man stadig læse: KØBENHAVN 34. Under det har nogen malet med rødt: NEJ.\n\n" +
        "ArmPiloten tikker roligt. Det meste af strålingen er væk. Det meste.",
      valg: [
        { tekst: "Gennemsøg bilerne for kapsler og forsyninger", test: "held", til: 312, ellers: 313 },
        { tekst: "Gå hurtigt forbi uden at røre noget", til: 311 },
      ],
    },

    311: {
      stemning: "ruin",
      billede: "assets/art/egne/masten.jpg",
      billedtekst: "Gladsaxe-masten",
      tekst:
        "Gladsaxe er en skov af gamle højhuse, sorte og tomme som udbrændte stearinlys. Midt i dem står masten: tynd og rød og hvid og over to hundrede meter høj, holdt oppe af stålwirer, der synger i vinden. Helt øverst blinker en lille lampe.\n\n" +
        "Ved foden af masten bor der folk i containere og skurvogne. Det er Forbrændte, alle sammen, med hud som krøllet pergament. Da de ser din blå dragt, bliver der stille. To vagter med spyd træder frem. »Bunkerfolk,« siger den ene og spytter. »I gravede jer ned og lod os brænde. Hvad vil du?«",
      ekstra: [
        { husker: "Risø-kæmperne kender dit navn", tekst: "To af Karls kæmper står i udkanten af lejren. De har fulgt dig hele vejen uden at sige noget. Vagterne ser nervøst på dem." },
      ],
      valg: [
        { tekst: "Sig, at Aage på Anholt sendte dig", kraever: "Natteravnens frekvens", til: 314 },
        { tekst: "Sig, at Store Karl sendte dig", husker: "Risø-kæmperne kender dit navn", til: 314 },
        { tekst: "Bed om at få lov at tale med Natteravnen", test: "karisma", til: 314, ellers: 316 },
        { tekst: "Skub dem til side", til: 316 },
      ],
    },

    312: {
      stemning: "oedemark",
      tekst:
        "Du går fra bil til bil og prøver ikke at se på chaufførerne. I et handskerum finder du en hel pung med kronekapsler. I et bagagerum står en uåbnet dåse med Atomkaffe, »Den Hurtigste Kop i Norden«, med Muldvarpen Mads på etiketten.",
      effekter: { guld: 6, giv: "Dåse med atomkaffe" },
      valg: [
        { tekst: "Gå videre mod masten", til: 311 },
      ],
    },

    313: {
      stemning: "fare",
      tekst:
        "Du åbner bagagerummet på en stor, grøn atombil, og ArmPiloten begynder at hyle. Motoren i den her har lækket i to hundrede år. Du smækker klappen i, men du kan mærke det i munden, en smag af metal.\n\n" +
        "Resten af dagen er du svimmel, og om aftenen kaster du op ved vejkanten.",
      effekter: { udholdenhed: -3 },
      valg: [
        { tekst: "Slæb dig videre mod masten", til: 311 },
      ],
    },

    314: {
      stemning: "radio",
      billede: "assets/art/egne/natteravnen.jpg",
      billedtekst: "Natteravnen",
      tekst:
        "Vagterne fører dig ind i masten og op ad en stige, der bliver ved og bliver ved. Helt oppe, i et lille rum af stål, der svajer i vinden, sidder en meget gammel mand ved et radiobord fuldt af glødende rør. Hans hud er som pergament, og han har en strikket cardigan og kæmpe hovedtelefoner på.\n\n" +
        "»Jens Kvist,« siger han med en hæs stemme. »Natteravnen. Radio Fri Danmark. Jeg har sendt hver eneste nat siden 5. juni 2069. Det var mig, der fortalte om Holger. Fiskerne i Helsingør så ham.« Han ser på din dragt. »Regan Vest. Jeg kender jeres stemme. Jeres Rigsforstander har kaldt på mig hver måned i tyve år. Han beder om reservedele til en luftrenser. Den er ved at dø, borger. Han har vidst det længe.«\n\n" +
        "Han drejer på en knap. »Og for en uge siden kaldte han på Ridderne. Han lovede dem bunkerens gamle reaktor, hvis de fanger Holger og sender ham nordpå.«",
      effekter: { husk: "Du ved, at luftrenseren dør" },
      ekstra: [
        { kraever: "Bodils værktøjstaske", tekst: "Du vidste det allerede fra Bodil. Men det er noget andet at høre det fra en fremmed, der har vidst det i tyve år." },
      ],
      valg: [
        { tekst: "Tal i radioen til hele landet", til: 317 },
        { tekst: "Sig nej. Det er for farligt", til: 318 },
      ],
    },

    315: {
      stemning: "radio",
      tekst:
        "Natteravnen kommer selv ned ad stigen, langsomt, trin for trin. Han ser længe på de to vagter, der ligger i støvet. »Ib og Sonja,« siger han. »De har passet på mig i tredive år.«\n\n" +
        "Så ser han på dig. »Jeg fortæller dig alligevel, hvad jeg ved. Sandheden er ikke min at holde tilbage.« Han fortæller om din Rigsforstander, der har kaldt over radioen hver måned i tyve år for at få reservedele. »Jeres luftrenser er ved at dø. Og nu har han lovet Ridderne bunkerens reaktor, hvis de fanger Holger for ham.«\n\n" +
        "Han vender sig og begynder at gå op ad stigen igen. »Men min radio får du ikke. Gå nu.«",
      effekter: { husk: "Du ved, at luftrenseren dør" },
      valg: [
        { tekst: "Gå mod København", til: 319 },
      ],
    },

    316: {
      stemning: "fare",
      tekst:
        "»Det tænkte jeg nok,« siger vagten og sænker spyddet.",
      kamp: [
        { navn: "Forbrændt vagt", evne: 7, udholdenhed: 6 },
        { navn: "Forbrændt vagt med kølle", evne: 7, udholdenhed: 7 },
      ],
      flygt: { tekst: "Løb ud mellem højhusene og videre mod København", til: 319 },
      valg: [
        { tekst: "Vent på, at nogen kommer ned fra masten", til: 315 },
      ],
    },

    317: {
      stemning: "radio",
      tekst:
        "Natteravnen giver dig mikrofonen. Den er tung og varm. »Sig bare, hvad du har set,« siger han. »Folk har ikke brug for flere, der lyver for dem.«\n\n" +
        "Så du fortæller det. Om Regan Vest og de 212 borgere og den hostende luftrenser. Om himlen, som du så for første gang. Om den gamle kæmpe under Kronborg, som alle vil eje, og som ingen har spurgt om noget. Du siger, at du skal derhen. Og at du gerne vil have selskab.\n\n" +
        "Da du slipper knappen, er der stille længe. Så begynder lamperne på radiobordet at blinke, én efter én. Stemmer kalder fra Møn og Falster, fra Fyn og Lolland. Nogen synger. Nogen græder. Natteravnen tager hovedtelefonerne af og ser på dig. »Det her har jeg ventet på i to hundrede år.«\n\n" +
        "Han skriver et kaldesignal på et stykke pap og giver dig det. »Når du er ved Kronborg, så kald på mig. Så kalder jeg på dem alle.«",
      effekter: { husk: "Radioen står med dig", giv: "Radioens kaldesignal" },
      ekstra: [
        { husker: "Rebildfolket står med dig", tekst: "En af stemmerne kommer helt fra Rebild. »Vi har hørt dig, du fra bunkeren!« Det er den gamle med stjernebanneret. Du kan høre, at han smiler." },
        { husker: "Andelen i Aalborg står med dig", tekst: "Ulla Strand kalder fra Aalborg, rolig og tør som altid. »Andelen sender to vogne med frø. Vi deler lige.«" },
        { husker: "Færgelauget står med dig", tekst: "Til sidst kommer Bisgaards stemme, knitrende fra færgens radio midt på Kattegat. »Dronning Ingrid sejler, når du kalder.«" },
      ],
      valg: [
        { tekst: "Gå mod København", til: 319 },
      ],
    },

    318: {
      stemning: "radio",
      tekst:
        "Natteravnen nikker langsomt, som om han havde regnet med det. »Det er der mange, der siger,« siger han. »Og så sidder de i deres huller, mens verden går forbi.« Han tager hovedtelefonerne på igen og vender ryggen til dig.\n\n" +
        "Da du går ned ad stigen, hører du ham sende. Han spiller en gammel plade med Gasolin'. Det er det eneste, han har tilbage at give.",
      valg: [
        { tekst: "Gå mod København", til: 319 },
      ],
    },

    319: {
      stemning: "ruin",
      billede: "assets/art/egne/askebyen.jpg",
      billedtekst: "Det, der var København",
      tekst:
        "Der, hvor København lå, er der en sort slette. Askebyen kalder folk den. Mod nord står Marmorkirkens kuppel som en knækket æggeskal, og ude ved vandet ligger en stjerne af grønne volde: Kastellet. Det er det eneste, der står helt.\n\n" +
        "Fra voldene vajer de hvide kors på rød bund, og du kan høre rustningernes brummen helt herude. En lang række folk i lænker slæber vand op ad rampen til porten.",
      varianter: [
        { husker: "Du solgte ud til De Sorte Kapsler", tekst: "Der, hvor København lå, er der en sort slette. Midt på den, ved et bål af gamle bildæk, sidder Kaptajn Grum og venter. Bisse står ved hans side og vinker til dig.\n\n»Der er hun jo,« siger Grum. »Eller han. Jeg har aldrig kunnet kende forskel på jer bunkerrotter.« Han rejser sig. »Du fører os til kæmpen. I nat.«" },
      ],
      ekstra: [
        { husker: "Du befriede Grums fanger", tekst: "Mellem ruinerne står en mager mand og vinker. Du kender ham. Han var en af fangerne i Grums lastrum. »Vi bor her nu,« siger han. »Vi kender alle vejene ind til Kastellet. Også dem, Ridderne har glemt.«" },
      ],
      valg: [
        { tekst: "Gå op til Kastellets port", glemt: "Du solgte ud til De Sorte Kapsler", til: 321 },
        { tekst: "Snig dig ind over voldgraven, når det bliver mørkt", glemt: "Du solgte ud til De Sorte Kapsler", test: "held", til: 324, ellers: 323 },
        { tekst: "Følg de befriede fanger gennem de glemte gange", husker: "Du befriede Grums fanger", glemt: "Du solgte ud til De Sorte Kapsler", til: 324 },
        { tekst: "Stil dig op foran Grum", husker: "Du solgte ud til De Sorte Kapsler", til: 320 },
      ],
    },

    320: {
      stemning: "fare",
      tekst:
        "»Nej,« siger du.\n\n" +
        "Grum ser på dig længe. Så griner han og trækker sit afsavede haglgevær. »Jeg kunne godt lide dig,« siger han. »Det er derfor, jeg gør det selv.«",
      kamp: [
        { navn: "Bisse", evne: 7, udholdenhed: 6 },
        { navn: "Kaptajn Grum", evne: 9, udholdenhed: 12 },
      ],
      flygt: { tekst: "Løb mod Kastellets port og råb om hjælp", til: 323 },
      valg: [
        { tekst: "Riv Grums kapselkæde af ham og gå op til Kastellet", til: 321 },
      ],
    },

    321: {
      stemning: "borg",
      billede: "assets/art/egne/kastellet.jpg",
      billedtekst: "Stormester Hilde Brahe",
      tekst:
        "Ridderne fører dig gennem porten og over en gårdsplads fuld af gammelt krigsmateriel: tanks, raketter, en helikopter uden vinger. I kommandantboligen sidder Stormesteren. Hilde Brahe er høj, med en lang grå fletning og en hvid rustning, der skinner, som var den ny.\n\n" +
        "»Rigsforstanderens bud,« siger hun. »Krag har fortalt os alt om dig. Han kaldte på os for en uge siden. Han tilbød os Regan Vests reaktor, hvis vi fanger kæmpen og sender ham nordpå til hans bunker.« Hun smiler, uden at øjnene gør det. »Men hvorfor skulle vi give den største ridder i Danmarks historie til en mand i et hul? Holger hører til her. Hos os.«\n\n" +
        "Hun rejser sig. »I morgen rider vi mod Kronborg. Knæl og sværg ed til Ridderskabet, så rider du med. Ellers kommer du i Kasematten.« Bag hende står Frej, lærlingen fra Odde, i sin alt for store rustning. Han ser ned i gulvet.",
      ekstra: [
        { husker: "Radioen står med dig", tekst: "»Jeg hørte dig i radioen,« siger hun koldt. »Det var dumt. Folk skal ikke samles. De skal ledes.«" },
        { husker: "Risø-kæmperne kender dit navn", tekst: "»Og du har talt med misfostrene på Risø.« Hun ryster på hovedet. »De trækker vores vogne. Det er det eneste, de er gode til.«" },
        { kraever: "Krags forseglede brev", tekst: "Hun ser på brevet i din lomme. »Behold bare Krags brev. Jeg ved, hvad der står i det. Han beder kæmpen om at komme ned i bunkeren og sove trygt. Han vil have en statue, ikke en konge.«" },
      ],
      valg: [
        { tekst: "Knæl og sværg eden", til: 322 },
        { tekst: "Sig nej", til: 323 },
      ],
    },

    322: {
      stemning: "borg",
      tekst:
        "Du knæler på stengulvet. Stormesteren lægger sit sværd på din skulder. Det er tungt og koldt. »Sværger du at tjene Det Hvide Kors, at adlyde Stormesteren og at samle den gamle verdens kraft under korset?«\n\n" +
        "»Jeg sværger,« siger du.\n\n" +
        "Ridderne slår på deres brystplader, så det drøner i hallen. »Frej,« siger Stormesteren uden at se på ham. »Du er væbner for vores nye ridder nu.« Frej træder frem og bukker. Da hun er gået, hvisker han: »Du ved godt, hvad hun vil gøre med Regan Vest, når hun har kæmpen, ikke? Hun vil tage alt, hvad I har. Luften med.«",
      effekter: { husk: ["Du aflagde ed til Ridderskabet", "Frej fulgte med"], foelge: "Frej" },
      valg: [
        { tekst: "Rid mod nord i morgen", til: 328 },
      ],
    },

    323: {
      stemning: "fare",
      tekst:
        "Kasematten er en lang, fugtig gang under volden med jerndøre på begge sider. De smider dig ind i en celle uden lys. Fra cellerne omkring dig hører du hosten og mumlen. En kvinde synger stille. En mand bliver ved med at sige, at han kun tog et brød.\n\n" +
        "Vandet drypper fra loftet. I hjørnet af cellen er der et rustent gitter over en afløbsrende. Det er løst i den ene side.",
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Du hører Pølse gø et sted udenfor, igen og igen, til en ridder råber, og gøen holder op. Du ved ikke, om det betyder noget godt eller noget skidt." },
      ],
      valg: [
        { tekst: "Vent på natten", til: 325 },
        { tekst: "Bryd gitteret op og kravl ud", test: "held", til: 326, ellers: 327 },
      ],
    },

    324: {
      stemning: "radio",
      tekst:
        "Gennem en gammel kloak og en kælder fuld af våben kommer du op under kommandantboligen. Gennem en revne i gulvet ser du lys og hører en radio knitre.\n\n" +
        "Stormester Hilde Brahe står ved radioen. Og stemmen, der svarer hende, kender du. Den har talt til dig over højttalerne hver morgen, så længe du har levet.\n\n" +
        "»Reaktoren er jeres, når kæmpen er hos mig,« siger Rigsforstander Krag. »Borgeren, jeg sendte, fører jer derhen. Bagefter har vi ikke mere brug for vedkommende. Gør det hurtigt.«\n\n" +
        "Stormesteren slukker uden at svare. Hun står længe og ser på radioen. Så siger hun til sig selv: »Den gamle nar. Kæmpen bliver her.«",
      ekstra: [
        { husker: "Du befriede Grums fanger", tekst: "Den magre mand fra Grums lastrum klemmer din arm i mørket. Han har hørt det samme som dig." },
      ],
      valg: [
        { tekst: "Kryb tilbage og find Frej", til: 325 },
      ],
    },

    325: {
      stemning: "borg",
      billede: "assets/art/egne/frej.jpg",
      billedtekst: "Frej",
      tekst:
        "Midt om natten lyder der et klik, og en dør går op. Frej står der med en lygte og sin alt for store rustning. »Shh,« siger han. »Jeg har nøglen til alt i Kastellet. Det er det eneste, en lærling får lov at have.«\n\n" +
        "Han fører dig gennem mørke gange og op på volden, hvor vinden kommer ind fra Øresund. »Jeg har været lærling i fem år,« siger han. »Jeg har set dem hænge folk for at stjæle mad. Jeg har set dem lægge kæmper i lænker. Jeg troede, det var for at gøre landet godt igen.« Han ser ud over vandet. »Men hun vil bare eje det.«\n\n" +
        "»Der er andre som mig. Nogle er allerede gået til Kronborg. Jeg går med dig, hvis du vil have mig.«",
      effekter: { husk: "Frej fulgte med", foelge: "Frej" },
      valg: [
        { tekst: "Kravl ned ad volden og gå mod nord", til: 328 },
      ],
    },

    326: {
      stemning: "fare",
      tekst:
        "Gitteret giver sig med et skrig af rust. Du kravler gennem afløbet på maven, gennem slim og rotter og mørke, til du falder ned i voldgraven med et plask.\n\n" +
        "Da du kravler op på den anden side, står der nogen og venter. En ung ridder i en alt for stor rustning, med en lygte. »Jeg skulle lige til at komme og hente dig,« siger Frej. »Men det her er også fint.«",
      effekter: { husk: "Frej fulgte med", foelge: "Frej", udholdenhed: -1 },
      valg: [
        { tekst: "Løb med ham mod nord", til: 328 },
      ],
    },

    327: {
      stemning: "død",
      tekst:
        "Gitteret skriger, da du river i det, og lyden kaster ekko ned ad hele gangen. Du er halvvejs gennem afløbet, da lygterne kommer.\n\n" +
        "Ved daggry fører de dig op på volden. Stormesteren står der selv. »Det er ikke for min skyld,« siger hun. »Det er for de andres. De skal se, hvad der sker.«\n\n" +
        "Det sidste, du ser, er Øresund i morgensolen, blankt og stille, og langt ude mod nord de grønne tårne på Kronborg.",
      slut: "død",
      slutnavn: "Morgen på volden",
    },

    328: {
      stemning: "sejr",
      billede: "assets/art/egne/strandvejen.jpg",
      billedtekst: "Strandvejen mod nord",
      tekst:
        "Strandvejen løber nordpå langs Øresund. De gamle villaer står med knuste ruder og haver, der er groet til i hyben og brombær. Vandet er blåt, og på den anden side kan du se Sverige, grønt og stille. Ingen ved, hvad der er derovre nu.\n\n" +
        "Frej går ved din side i sin klirrende rustning. Han har taget hjelmen af og ser op på himlen, som om han også så den for første gang.\n\n" +
        "Og langt ude mod nord, hvor landet næsten rører Sverige, rejser der sig nogle grønne kobbertårne over vandet. Kronborg.",
      varianter: [
        { husker: "Du aflagde ed til Ridderskabet", tekst: "Ridderne rider nordpå ad Strandvejen i en lang række, og du rider med. Rustningerne brummer, og de hvide kors vajer i vinden. Folk, der ser jer komme, gemmer sig.\n\nFrej går ved siden af din hest som din væbner. Han har ikke sagt noget hele dagen.\n\nOg langt ude mod nord, hvor landet næsten rører Sverige, rejser der sig nogle grønne kobbertårne over vandet. Kronborg." },
      ],
      ekstra: [
        { husker: "Du ved, at luftrenseren dør", tekst: "Du tænker på Regan Vest. På luftrenseren, der hoster, og på Krag, der har vidst det i tyve år. På de 212, der ikke ved noget." },
        { husker: "Radioen står med dig", tekst: "Kaldesignalet ligger i din lomme. Når du kalder, kommer de. Det har Natteravnen lovet." },
        { husker: "Pølse fulgte med", tekst: "Pølse løber foran jer og gør ad mågerne. Han har aldrig set en måge, der ikke var værd at gø ad." },
      ],
      slut: "sejr",
      slutnavn: "Kronborg i sigte",
      fortsaet: { til: 401, tekst: "Fortsæt til kapitel 5: Kronborg" },
    },

    // ==========================================================
    //  KAPITEL 5 · KRONBORG
    // ==========================================================
    401: {
      kapitel: "Kapitel 5 · Kronborg",
      stemning: "vand",
      billede: "assets/art/egne/helsingoer.jpg",
      billedtekst: "Fiskerlejet ved Helsingør",
      tekst:
        "Helsingør er væk. Der, hvor byen lå, er der kun stenhobe og ukrudt. Men nede ved vandet ligger et fiskerleje af tjærede træskure og både, der er trukket op på stranden. Garn hænger til tørre på stativer, og røgen fra rygeovnene lugter af sild og tang.\n\n" +
        "Og lige derude, på en lav odde ud i Øresund, ligger Kronborg. Grønne kobbertårne, høje grå mure og en voldgrav fuld af sort vand. Der er lys i et af vinduerne.\n\n" +
        "Frej står ved din side og ser på slottet. »Han er derinde,« siger han. »I kælderen. Fiskerne bringer ham mad hver dag.« Bag jer, langt nede ad Strandvejen, glimter der stål i solen. Ridderne kommer.",
      varianter: [
        { husker: "Du aflagde ed til Ridderskabet", tekst: "Ridderne slår lejr på stranden syd for Helsingør, og stålrustningerne står i rækker som tavse kæmper. Fiskerne har trukket sig op mellem deres skure og ser på jer med tomme ansigter.\n\nOg lige derude, på en lav odde ud i Øresund, ligger Kronborg. Grønne kobbertårne, høje grå mure og en voldgrav fuld af sort vand. Der er lys i et af vinduerne.\n\nStormesteren kalder dig hen til sig. »Kæmpen kender ikke vores kors,« siger hun. »Men du er bare en borger i en blå dragt. Gå ind og hent ham ud til os. Frej går med dig.«" },
      ],
      effekter: { foelge: "Frej", husk: "Frej fulgte med" },
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Pølse er allerede løbet ned til rygeovnene. En gammel fisker giver ham et sildehoved, og han ser på hende, som om hun var den bedste ven, han nogensinde har haft." },
        { husker: "Hr. Jespersen fulgte med", tekst: "»Kronborg,« siger Hr. Jespersen andægtigt. »Opført 1574 til 1585. Jeg har en brochure.« Han har ikke en brochure." },
      ],
      valg: [
        { tekst: "Gå ned til fiskerne", til: 402 },
        { tekst: "Gå direkte over mod Kronborg", til: 405 },
      ],
    },

    402: {
      stemning: "vand",
      tekst:
        "Fiskerne er ved at trække et stort garn ind, og du tager fat uden at spørge. Det er tungt af torsk og sild og tang. Da det endelig ligger på stranden, retter en ældre kvinde ryggen og ser på dig. Hun har gråt hår i en knude og hænder så store som skovle.\n\n" +
        "»Agnete,« siger hun. »Vi bringer den gamle mand mad. Det har vi gjort, siden han vågnede. Han spiser som en hest og græder som et barn, og han spørger hver dag, hvem der er konge.« Hun ser ned ad stranden mod Strandvejen. »Og nu kommer de alle sammen for at tage ham. Ridderne. De Sorte Kapsler. Og nogen fra et hul i Jylland.«\n\n" +
        "»Hvad vil du med ham?«",
      ekstra: [
        { husker: "Du aflagde ed til Ridderskabet", tekst: "Hun ser på dig. Hun ved godt, hvem du kom med." },
      ],
      valg: [
        { tekst: "Bed fiskerne om at stå med dig, når det gælder", test: "karisma", til: 403, ellers: 404 },
        { tekst: "Vis hende Færgebilletten: Dronning Ingrid kan sejle deres fisk til hele landet", kraever: "Færgebilletten", til: 403 },
        { tekst: "Tak for hjælpen, og gå over mod Kronborg", til: 405 },
      ],
    },

    403: {
      stemning: "sejr",
      tekst:
        "Agnete ser længe på dig. Så rækker hun hånden frem, og du tager den. Den er hård som træ.\n\n" +
        "»Vi har både,« siger hun. »Fyrre både og to hundrede hænder. Når du har brug for os, så tænder vi et bål på stranden, og så kommer vi.« Bag hende har de andre fiskere rejst sig. Ingen siger noget, men alle nikker.",
      effekter: { husk: "Øresundsfolket står med dig" },
      ekstra: [
        { kraever: "Færgebilletten", tekst: "Hun drejer messingbrikken mellem fingrene. »Bisgaard,« siger hun. »Den gamle sørøver. Hvis han sejler for dig, så gør vi også.«" },
      ],
      valg: [
        { tekst: "Gå over mod Kronborg", til: 405 },
      ],
    },

    404: {
      stemning: "vand",
      tekst:
        "Agnete ryster på hovedet. »Vi har hørt mange løfter,« siger hun. »Fra ridderne. Fra kapslerne. Fra radioen. Vi fisker. Det er det, vi kan.« Hun vender sig om og begynder at rense torsk. Samtalen er slut.",
      valg: [
        { tekst: "Gå over mod Kronborg", til: 405 },
      ],
    },

    405: {
      stemning: "borg",
      billede: "assets/art/egne/kronborg.jpg",
      billedtekst: "Kronborgs port",
      tekst:
        "Broen over voldgraven er halvt styrtet sammen, men der er lagt planker over hullet. Ved porten står fire riddere i rustninger, der er malet over med sort. Korset på brystet er skrabet af.\n\n" +
        "»De frafaldne,« hvisker Frej. »Dem, der gik fra Stormesteren. Jeg kender dem.« Den forreste ridder løfter sin kæmpehandske. »Stå stille. Ingen går ind til ham uden vores ord.«",
      ekstra: [
        { husker: "Du aflagde ed til Ridderskabet", tekst: "Hans blik falder på korset på din skulder. Det er ikke venligt." },
      ],
      valg: [
        { tekst: "Lad Frej tale med dem", husker: "Frej fulgte med", til: 406 },
        { tekst: "Tal selv med dem", test: "karisma", til: 406, ellers: 407 },
        { tekst: "Befal dem at åbne i Stormesterens navn", husker: "Du aflagde ed til Ridderskabet", til: 408 },
      ],
    },

    406: {
      stemning: "borg",
      tekst:
        "Frej træder frem og tager hjelmen af. »Sune,« siger han til den forreste. »Det er mig.« Ridderen ser længe på ham. Så tager han også sin hjelm af. Under den er der et gammelt, træt ansigt med et ar over næsen.\n\n" +
        "»Lærlingen,« siger han. »Så du gik også.« Frej nikker mod dig. »Den her vil ikke eje ham. Den her vil bare spørge ham.«\n\n" +
        "Sune ser på dig. Så slår han sin næve mod sit sorte bryst. »Så står vi med dig,« siger han. »Vi har tjent én herre for længe. Det må være en andens tur til at vælge.« De fire riddere træder til side.",
      effekter: { husk: "De frafaldne riddere står med dig" },
      valg: [
        { tekst: "Gå ind i Kronborg", til: 409 },
      ],
    },

    407: {
      stemning: "fare",
      tekst:
        "»Nej,« siger ridderen bare. »Du er bunkerfolk. I er ligesom de andre.« Han træder frem, og rustningen hvæser.",
      kamp: { navn: "Frafalden ridder", evne: 10, udholdenhed: 10 },
      flygt: { tekst: "Spring i voldgraven og kravl ind gennem en skydeskår", til: 409 },
      valg: [
        { tekst: "Gå ind, mens de andre står og ser på", til: 409 },
      ],
    },

    408: {
      stemning: "borg",
      tekst:
        "»I Stormesterens navn,« siger du. »Åbn porten.«\n\n" +
        "Den forreste ridder står stille længe. Så træder han til side og spytter på stenen foran dine fødder. »Gå bare ind,« siger han. »Hent ham ud til hende. Så kan du sove godt om natten.«\n\n" +
        "Frej går forbi ham uden at se op.",
      valg: [
        { tekst: "Gå ind i Kronborg", til: 409 },
      ],
    },

    409: {
      stemning: "ruin",
      billede: "assets/art/egne/kasematterne.jpg",
      billedtekst: "Kasematterne under Kronborg",
      tekst:
        "Gården er fuld af nedfaldne sten, og i hjørnet står en trappe, der går ned i mørket. Kasematterne. Tunnelerne under slottet, hvor soldater og heste engang boede.\n\n" +
        "Du tænder ArmPilotens lys og går ned. Luften er kold og våd, og vandet drypper fra loftet. Langt nede i mørket kan du høre noget trække vejret. Tungt og langsomt, som et stort dyr, der sover.\n\n" +
        "Loftet over dig er revnet og bøjet. Nogle steder holder kun gamle træbjælker det oppe.",
      valg: [
        { tekst: "Gå forsigtigt videre under de revnede bjælker", test: "held", til: 411, ellers: 410 },
      ],
    },

    410: {
      stemning: "fare",
      tekst:
        "En bjælke giver sig med et brag, og halvdelen af loftet styrter ned bag dig. En sten rammer dig i skulderen og slår dig i gulvet. Da støvet har lagt sig, er vejen tilbage væk. Der er kun én vej nu: ned.",
      effekter: { udholdenhed: -3 },
      valg: [
        { tekst: "Kravl videre mod lyden", til: 411 },
      ],
    },

    411: {
      stemning: "borg",
      billede: "assets/art/egne/holger.jpg",
      billedtekst: "Holger Danske",
      tekst:
        "Inderst i kasematterne, i en hvælving, hvor fiskernes lys står og brænder på gulvet, sidder han.\n\n" +
        "Han er stor. Dobbelt så stor som et menneske, og gammel på en måde, du ikke vidste, at noget kunne være gammelt. Han bærer en ringbrynje, der er rust mere end jern, og over hans knæ ligger et sværd så langt som en båd. Hans hvide skæg er vokset ned i stenbordet foran ham, og stenen er vokset op om det.\n\n" +
        "Han åbner øjnene. De er lyseblå som en vinterhimmel. »Er det krig?« spørger han. Stemmen er dyb og rusten, og den lyder, som om han ikke har brugt den i tusind år. »Fiskerne siger, det er år 2288. Det forstår jeg ikke.« Han ser på dig. »Hvem er konge nu?«",
      ekstra: [
        { husker: "Pølse fulgte med", tekst: "Pølse går hen til ham uden at tøve og lægger hovedet på hans enorme knæ. Holger ser ned på ham. Så lægger han langsomt en hånd stor som et skjold på hundens hoved." },
        { husker: "Frej fulgte med", tekst: "Frej står bag dig med hjelmen i hænderne. Han ryster." },
      ],
      valg: [
        { tekst: "Fortæl ham om landet, som det er", til: 413 },
        { tekst: "Giv ham Krags forseglede brev", kraever: "Krags forseglede brev", til: 412 },
      ],
    },

    412: {
      stemning: "borg",
      tekst:
        "Holger bryder seglet med en negl så stor som en skal. Han læser langsomt, med læberne. Så ler han, en dyb latter, der får støvet til at falde fra loftet.\n\n" +
        "»Han vil have, at jeg skal komme ned i hans hul,« siger han. »For at sove trygt. Under jorden. Så folket kan vide, at jeg er der.« Han krøller brevet sammen i sin næve. »Jeg har sovet under jorden i tusind år. Det var ikke trygt. Det var bare mørkt.«",
      effekter: { tag: "Krags forseglede brev" },
      valg: [
        { tekst: "Fortæl ham om landet, som det er", til: 413 },
      ],
    },

    413: {
      stemning: "borg",
      tekst:
        "Så du fortæller. Om Den Lange Eftermiddag og asken. Om Regan Vest og de 212 under jorden. Om Ridderne, der hænger folk for et brød, og kæmperne i lænker. Om fiskerne, der bringer ham mad. Om alt det, du har set, siden døren gik op.\n\n" +
        "Holger lytter uden at sige noget. Da du er færdig, sidder han længe stille. Så rejser han sig. Skægget river sig løs fra stenbordet med en lyd som et træ, der vælter, og bordet flækker i to.\n\n" +
        "Udefra, højt over jer, lyder der horn. Mange horn. Og en motor, der brøler.",
      ekstra: [
        { husker: "Du ved, at luftrenseren dør", tekst: "Du har også fortalt ham om luftrenseren. Om Krag, der har vidst det i tyve år og ikke sagt noget. Holger sagde ikke noget til det. Men han strammede grebet om sværdet." },
      ],
      valg: [
        { tekst: "Følg ham op i lyset", til: 415 },
        { tekst: "Kald på Natteravnen med kaldesignalet først", kraever: "Radioens kaldesignal", til: 414 },
      ],
    },

    414: {
      stemning: "radio",
      tekst:
        "Du drejer ArmPilotens lille radio ind på Natteravnens kaldesignal og trykker på knappen. »Natteravn. Jeg er ved Kronborg. Han er vågen.«\n\n" +
        "Der går et øjeblik. Så knitrer den gamle stemme i højttaleren. »Så er det nu, borger.« Og over hele landet, fra Gladsaxe-masten, går hans stemme ud: »Kan I høre mig, Danmark? Kom til Kronborg. Kom nu.«",
      valg: [
        { tekst: "Følg Holger op i lyset", til: 415 },
      ],
    },

    415: {
      stemning: "borg",
      billede: "assets/art/egne/hvem-staar-med-dig.jpg",
      billedtekst: "Hvem står med dig?",
      tekst:
        "Holger går ud gennem Kronborgs port, og solen rammer ham for første gang i tusind år. Han må dække øjnene med hånden.\n\n" +
        "På stranden foran slottet står de. Til den ene side Stormesterens riddere i lange rækker, med de hvide kors på brystet og Hilde Brahe til hest foran dem. Til den anden side en stor, rusten Dybhvælv-vogn på larvefødder med Muldvarpen Mads malet på siden. Seks bunkervagter i gasmasker står foran den, og fra en højttaler på taget lyder en stemme, du kender bedre end din egen: »Deres Majestæt! Rigsforstander Valdemar Krag byder Dem velkommen hjem til Regan Vest!«\n\n" +
        "Holger ser på ridderne. Han ser på vognen. Så vender han sig om og ser på dig.\n\n" +
        "»Alle vil have mig,« siger han. »Men ingen af dem har spurgt, hvad landet vil.« Han sætter sværdets spids i sandet. »Du har gået hele vejen hertil. Så sig mig: hvem står med dig?«",
      ekstra: [
        { husker: "Rebildfolket står med dig", tekst: "Oppe ad Strandvejen kommer en vogn, og på den vajer et gammelt, falmet stjernebanner. Rebildfolket er kommet hele vejen fra Himmerland." },
        { husker: "Andelen i Aalborg står med dig", tekst: "Bag dem kommer to vogne læsset med sække. Ulla Strand sidder på bukken med sin protokol under armen. »Frø,« råber hun. »Til deling!«" },
        { husker: "Færgelauget står med dig", tekst: "Ude på Øresund fløjter et skib tre gange. Det er Dronning Ingrid, med drivhusene glitrende på dækket og Bisgaard ved rattet." },
        { husker: "Radioen står med dig", tekst: "Fra alle veje kommer der folk. Forbrændte fra Gladsaxe. Bønder fra Fyn. Folk, du aldrig har mødt, som hørte Natteravnen kalde og gik hjemmefra." },
        { husker: "Øresundsfolket står med dig", tekst: "På stranden tænder Agnete et bål, og ud fra alle skurene kommer fiskerne med årer og harpuner og stiller sig bag dig." },
        { husker: "De frafaldne riddere står med dig", tekst: "Sune og de frafaldne riddere i de sorte rustninger træder ud af porten og stiller sig ved din side, med ryggen mod deres gamle brødre." },
        { husker: "Risø-kæmperne kender dit navn", tekst: "Og bag dem alle, med jorden rystende under fødderne, kommer Store Karl med tyve kæmper. Han nikker til dig. Han har ikke glemt dit navn." },
        { husker: "Du befriede Grums fanger", tekst: "Mellem fiskerne står den magre mand fra Grums lastrum. Han har en harpun i hånden og et smil på læben." },
      ],
      valg: [
        { tekst: "»Hele landet står med mig.« Bed Holger lægge sværdet og lade folket komme", huskerMindst: { minder: ["Rebildfolket står med dig", "Andelen i Aalborg står med dig", "Færgelauget står med dig", "Radioen står med dig", "Øresundsfolket står med dig", "De frafaldne riddere står med dig"], antal: 3 }, til: 416 },
        { tekst: "»Ridderne står med mig.« Knæl for Holger under korset", husker: "Du aflagde ed til Ridderskabet", til: 417 },
        { tekst: "Fortæl Holger, at Krag lader sit folk kvæles for at blive ved magten", husker: "Du ved, at luftrenseren dør", til: 418 },
        { tekst: "Hold dit løfte til Krag, og før Holger hjem til Regan Vest", til: 419 },
        { tekst: "»Ingen.« Vend dig om og gå", til: 420 },
      ],
    },

    416: {
      stemning: "sejr",
      billede: "assets/art/egne/landet-gror.jpg",
      billedtekst: "Landet gror",
      tekst:
        "Holger ser ud over dem alle. Fiskerne og bønderne, de Forbrændte og kæmperne, færgefolket og de sorte riddere. Så løfter han sværdet med begge hænder, og alle holder vejret.\n\n" +
        "Han lægger det i sandet.\n\n" +
        "»Jeg har ingen trylleri,« siger han, og hans stemme bærer over hele stranden. »Jeg kan ikke få asken til at gro. Men det kan I. Jeg har aldrig været andet end en, I samlede jer om. Så saml jer.«\n\n" +
        "Stormesterens riddere står stille længe. Så tager den første hjelmen af og går over til fiskerne. Så den næste. Til sidst sidder Hilde Brahe alene på sin hest. Hun vender den og rider sydpå uden at se sig tilbage.\n\n" +
        "Højttaleren på Dybhvælv-vognen knitrer. Men det er ikke Krag. Det er Bodil. »Borgere af Regan Vest,« siger hun. »Det her er ingeniør Ravn. Vi har hørt det hele. Døren er åben. Kom op.«\n\n" +
        "Den sommer kommer de op af jorden, alle 212, blinkende i solen. Andelens frø bliver sået i den grå jord i Himmerland og på Sjælland og ved stranden under Kronborg. Folk graver og vander og bander og graver igen.\n\n" +
        "Og en morgen sidst i juni, i asken ved Kronborgs mur, står der en lille grøn spire.",
      ekstra: [
        { husker: "Frej fulgte med", tekst: "Frej har smidt sin rustning. Han har lært at pløje af en fisker fra Helsingør, og han er forfærdelig til det." },
        { husker: "Pølse fulgte med", tekst: "Pølse graver hullerne. Han synes, det er det bedste spil nogensinde." },
      ],
      slut: "sejr",
      slutnavn: "Landet gror",
    },

    417: {
      stemning: "borg",
      billede: "assets/art/egne/ridderkongen.jpg",
      billedtekst: "Ridderkongen",
      tekst:
        "Du knæler i sandet foran Holger, og bag dig knæler Ridderne én efter én, til hele stranden er fuld af bøjede stålryge. Hilde Brahe stiger af sin hest og lægger sit sværd ved hans fødder.\n\n" +
        "Holger ser længe ned på jer. Så tager han hendes sværd op. »Hvis I vil have en konge, så skal I få en,« siger han.\n\n" +
        "Det bliver et Danmark med orden. Vejene bliver sikre, plyndrerne bliver hængt, og ingen stjæler et brød, for alle ved, hvad der sker. Ridderne rider til Regan Vest og åbner døren med kraner og skærebrændere, og bunkerens maskiner bliver læsset på vogne og kørt til Kastellet. Borgerne må gå op i lyset, hvis de bærer korset.\n\n" +
        "Du får en hvid rustning og en hest. Frej får sin egen, men en morgen er hans seng tom, og ingen ser ham igen.\n\n" +
        "Ridderkongen sidder på Kronborg og regerer med sværdet. Det gror ikke meget i hans land. Men der er stille.",
      slut: "sejr",
      slutnavn: "Ridderkongen",
    },

    418: {
      stemning: "fare",
      billede: "assets/art/egne/holgers-vrede.jpg",
      billedtekst: "Holgers vrede",
      tekst:
        "Du fortæller det højt, så alle kan høre det. At luftrenseren i Regan Vest er ved at dø. At Krag har vidst det i tyve år. At han hellere vil have en konge i et hul, der får folk til at blive dernede, end sige sandheden og lade dem gå.\n\n" +
        "Holger står helt stille. Så vender han sig mod Dybhvælv-vognen, og hans ansigt er ikke længere en gammel mands ansigt. Bunkervagterne kaster deres geværer og løber.\n\n" +
        "Han går til Jylland. Det tager ham ni dage, og der er hundreder, der går med ham. Ved døren i Rold Skov stiller Krags sidste vagter sig op. De falder alle. Holger tager fat i den store ståldør med sine bare hænder og river den af hængslerne.\n\n" +
        "Inde i bunkeren går han direkte til Rigsforstanderens kontor. Hvad der sker derinde, er der ingen, der taler om bagefter. Krag kommer aldrig ud.\n\n" +
        "Men børnene kommer op først. Bodil fører dem op ad trappen, alle sammen, i sikkerhed og hånd i hånd, og de står og blinker under himlen for første gang i deres liv. Så kommer de voksne.\n\n" +
        "Regan Vest er fri. Men der er blod på trappen, og om natten tænker du på vagterne ved døren. Nogle af dem gik i skole med dig.",
      slut: "sejr",
      slutnavn: "Holgers vrede",
    },

    419: {
      stemning: "bunker",
      billede: "assets/art/egne/kongen-i-bunkeren.jpg",
      billedtekst: "Kongen i bunkeren",
      tekst:
        "»Jeg lovede Rigsforstanderen at bringe Dem hjem,« siger du.\n\n" +
        "Holger ser længe på dig. Så nikker han langsomt, som om det var det, han havde ventet. »Et løfte er et løfte,« siger han, og han går med dig hen til vognen.\n\n" +
        "Ridderne angriber, men vognen er hurtigere, end den ser ud. I kører hele natten og hele den næste dag, til I står foran den store dør i Rold Skov. Den går op med en hvæsen, og Krag står derinde i sit pæneste jakkesæt med alle sine medaljer.\n\n" +
        "Han kroner sig selv samme aften, med Holger knælende ved siden af sig, og alle 212 borgere klapper. Bagefter går døren i igen.\n\n" +
        "Du får dit gamle værelse tilbage og en medalje. Muldvarpen Mads smiler til dig fra plakaten hver morgen. Og om natten, når alle sover, kan du høre luftrenseren hoste nede i maskinrummet. Det lyder værre for hver uge.",
      slut: "sejr",
      slutnavn: "Kongen i bunkeren",
    },

    420: {
      stemning: "vand",
      billede: "assets/art/egne/den-gamle-mand-sover.jpg",
      billedtekst: "Den gamle mand sover igen",
      tekst:
        "»Ingen,« siger du. Og så vender du dig om og går ned ad stranden.\n\n" +
        "Bag dig står Holger længe og ser efter dig. Så går han tilbage gennem porten og ned i kasematterne. Han sætter sig ved sit flækkede bord, lægger sværdet over knæene og lukker øjnene.\n\n" +
        "Da Ridderne og Krags vagter endelig slås om at komme ind, finder de ham sovende. De kan ikke vække ham. Ingen kan. De slås om ham alligevel, i mange år.\n\n" +
        "Du går nordpå langs stranden, alene, med vinden i ryggen. Bag dig bliver Kronborgs tårne mindre og mindre, til de er væk.",
      slut: "sejr",
      slutnavn: "Den gamle mand sover igen",
    },
  },
};
