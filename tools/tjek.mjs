// ============================================================
//  Tjek af historien uden browser:  node tools/tjek.mjs [--streng]
//
//  1. Forbudte navne (spillet er en hyllest til Fallout, ikke en kopi)
//  2. Ting i kraever/mangler, som aldrig gives nogen steder
//  3. Minder i husker/glemt/huskerMindst, som aldrig huskes nogen steder
//  4. Billeder: filen skal findes (advarsel, fejl med --streng), og
//     filnavnet skal have en prompt i BILLED-PROMPTS.md (altid fejl)
//  5. Børneregelen: lister afsnit, der nævner børn, til gennemlæsning
//
//  Afslutter med "OK" og exit 0, eller én linje pr. fejl og exit 1.
//  tjekHistorie() i browserens konsol tjekker resten (at alle afsnit kan
//  nås, og at alle tekster findes på begge sprog).
// ============================================================
import { readFileSync, existsSync } from "node:fs";
import { join, dirname, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROD = join(dirname(fileURLToPath(import.meta.url)), "..");
const STRENG = process.argv.includes("--streng");
const laes = (f) => (existsSync(join(ROD, f)) ? readFileSync(join(ROD, f), "utf8") : "");

const ctx = { window: {} };
vm.runInNewContext(laes("story.js"), ctx, { filename: "story.js" });
vm.runInNewContext(laes("story-en.js"), ctx, { filename: "story-en.js" });
const S = ctx.window.STORY;
const afsnit = Object.entries(S.afsnit || {});

const fejl = [];
const advarsler = [];

// 1. Forbudte navne
const FORBUDT = /vault|pip-?boy|nuka|brotherhood|fallout|overseer/gi;
for (const f of ["story.js", "story-en.js", "BILLED-PROMPTS.md", "index.html"]) {
  laes(f).split("\n").forEach((linje, i) => {
    // Kommentarlinjer i koden må gerne forklare, hvad der er en hyllest til
    if (/^\s*\/\//.test(linje)) return;
    for (const m of linje.matchAll(FORBUDT)) fejl.push(`${f}:${i + 1}: forbudt navn "${m[0]}"`);
  });
}

// Saml alle objekter med betingelser og alle effekter (også i varianter, ekstra osv.)
const betingelser = []; // [hvor, objekt]
const effekter = [];
function gennemgaa(x, hvor) {
  if (Array.isArray(x)) return x.forEach((y) => gennemgaa(y, hvor));
  if (!x || typeof x !== "object") return;
  if (x.kraever || x.mangler || x.husker || x.glemt || x.huskerMindst) betingelser.push([hvor, x]);
  if (x.effekter) effekter.push(x.effekter);
  for (const [k, v] of Object.entries(x)) if (k !== "effekter") gennemgaa(v, hvor);
}
for (const [id, a] of afsnit) gennemgaa(a, `Afsnit ${id}`);

const gives = new Set([].concat(S.startInventar || []));
const huskes = new Set();
for (const e of effekter) {
  [].concat(e.giv || []).forEach((t) => gives.add(t));
  [].concat(e.husk || []).forEach((m) => huskes.add(m));
}
for (const k of S.kapitler || []) {
  [].concat(k.udstyr?.inventar || []).forEach((t) => gives.add(t));
  [].concat(k.udstyr?.minder || []).forEach((m) => huskes.add(m));
}

// 2 + 3. Ting og minder, der aldrig kan opfyldes
for (const [hvor, x] of betingelser) {
  for (const t of [].concat(x.kraever || [], x.mangler || [])) {
    if (!gives.has(t)) fejl.push(`${hvor}: tingen "${t}" gives aldrig nogen steder`);
  }
  for (const m of [].concat(x.husker || [], x.glemt || [], x.huskerMindst?.minder || [])) {
    if (!huskes.has(m)) fejl.push(`${hvor}: mindet "${m}" huskes aldrig nogen steder`);
  }
  if (x.huskerMindst && !(x.huskerMindst.antal <= x.huskerMindst.minder.length)) {
    fejl.push(`${hvor}: huskerMindst kræver flere minder, end listen har`);
  }
}

// 4. Billeder
const prompts = laes("BILLED-PROMPTS.md");
const billeder = new Map(); // sti -> hvor
if (S.forsidebillede) billeder.set(S.forsidebillede, "Forsiden");
for (const [id, a] of afsnit) {
  if (a.billede) billeder.set(a.billede, `Afsnit ${id}`);
  for (const v of a.varianter || []) if (v.billede) billeder.set(v.billede, `Afsnit ${id} variant`);
}
for (const [sti, hvor] of billeder) {
  const stamme = basename(sti, extname(sti));
  if (!prompts.includes("`" + stamme + ".png`")) fejl.push(`${hvor}: billedet "${stamme}" har ingen prompt i BILLED-PROMPTS.md`);
  if (!existsSync(join(ROD, sti))) (STRENG ? fejl : advarsler).push(`${hvor}: billedfilen ${sti} findes ikke endnu`);
}

// 6. Kapsler: et valg med kraeverGuld skal kunne betales ad mindst én vej.
//    Højeste antal kapsler, man kan have i hvert afsnit (effekter.guld
//    lægges til, når man går ind i afsnittet), fra starten og fra hvert kapitel.
const LOFT = 999;
const flest = new Map();
const koe = [];
const ind = (id, guld) => {
  const g = Math.min(LOFT, guld + ((S.afsnit[id] || {}).effekter?.guld || 0));
  if (!(flest.get(String(id)) >= g)) { flest.set(String(id), g); koe.push(String(id)); }
};
ind(S.start, S.startGuld || 0);
for (const k of S.kapitler || []) if (k.udstyr) ind(k.start, k.udstyr.guld || 0);
while (koe.length) {
  const id = koe.shift();
  const a = S.afsnit[id] || {};
  const g = flest.get(id);
  const maal = [...(a.valg || []).flatMap((v) => [v.til, v.ellers]), a.flygt?.til, a.fortsaet?.til].filter((x) => x != null);
  for (const m of maal) ind(m, g);
}
for (const [id, a] of afsnit) {
  for (const v of a.valg || []) {
    if (v.kraeverGuld && (flest.get(id) ?? -1) < v.kraeverGuld) {
      fejl.push(`Afsnit ${id}: valget "${v.tekst}" kræver ${v.kraeverGuld} kapsler, men man har højst ${flest.get(id) ?? 0} her`);
    }
  }
}

// 7. Et minde, som afsnittet selv giver, kan ikke bruges som betingelse i
//    samme afsnit: effekterne sker først, så teksten vises altid.
for (const [id, a] of afsnit) {
  const egne = [].concat(a.effekter?.husk || []);
  for (const x of [...(a.ekstra || []), ...(a.varianter || [])]) {
    for (const m of [].concat(x.husker || [])) {
      if (egne.includes(m)) fejl.push(`Afsnit ${id}: ekstra/variant husker "${m}", som afsnittet selv giver, så den vises altid`);
    }
  }
}

// 5. Børneregelen
const BOERN = /\b(barn|børn|baby|babyer|pige|dreng|unge)\w*/i;
const tekstAf = (a) => [a.tekst, ...(a.ekstra || []).map((x) => x.tekst), ...(a.varianter || []).map((v) => v.tekst)].join(" ");
const boern = afsnit.filter(([, a]) => BOERN.test(tekstAf(a))).map(([id]) => id);

for (const a of advarsler) console.log("Advarsel: " + a);
if (boern.length) console.log("Læs igennem for børneregelen: " + boern.join(", "));
if (fejl.length) {
  for (const f of fejl) console.log("FEJL: " + f);
  process.exit(1);
}
console.log("OK");
