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
  forsidestemning: "bunker",

  kapitler: [
    { titel: "Kapitel 1 · Døren under Rold Skov", start: 1 },
  ],

  genstande: {
    "ArmPilot 3000": { ikon: "📟", tekst: "Dybhvælv A/S' armcomputer med grøn skærm. Den kender klokken, din puls og dit navn, og den siger »God morgen, borger!« hver eneste morgen." },
    "Hvælvingsdragt": { ikon: "🦺", tekst: "En blå heldragt med gule striber og tallet 13 på ryggen. Den har været vasket fire hundrede gange." },
  },

  intro:
    "Under Rold Skov ligger Regan Vest: bunkeren, hvor rigets ledelse skulle overleve atomkrigen. Det gjorde de. Og deres børn. Og deres børnebørn.\n\n" +
    "Du er født dernede, i Dybhvælv A/S' Hvælving 13, og har aldrig set himlen. Men nu går et rygte gennem gangene: Holger Danske er vågnet i kælderen under Kronborg.\n\n" +
    "Slå dine evner med terningerne, og find ud af, hvad der venter ovenpå.",

  afsnit: {
    1: {
      kapitel: "Kapitel 1 · Døren under Rold Skov",
      stemning: "bunker",
      tekst: "Den store dør står stadig lukket. Historien er ikke skrevet endnu.",
      slut: "sejr",
      slutnavn: "Døren er lukket",
    },
  },
};
