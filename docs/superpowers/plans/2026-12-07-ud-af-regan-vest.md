# Ud af Regan Vest · Out of Regan Vest – byggeplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Et tosproget vælg-selv-eventyr i fem kapitler, der hylder Fallout set med danske øjne: fra bunkeren Regan Vest til Holger Danske under Kronborg.

**Architecture:** Statisk side. Motoren kopieres fra Nordlyspiloten (`D:\projects\buckrogers`) og udvides kun med to små ting: minder i kapitel-udstyr og "mindst N af disse minder" på valg. Historien skrives i `story.js` (dansk) og `story-en.js` (engelsk) i præcis samme format som Nordlyspiloten. En verdensbibel (`docs/verden.md`) låser personer, grupper, ting, minder og slutningernes betingelser, før kapitlerne skrives.

**Tech Stack:** HTML/CSS/vanilla JS (ingen byggetrin), Node 18+ til et lille tjekscript, Python + ComfyUI (`lav_billeder.py`) til billeder, `python -m http.server` til preview.

**Spec:** `docs/superpowers/specs/2026-12-07-regan-vest-design.md`. Læs den før hver opgave.

## Global Constraints

- Tosproget: alle tekster findes på dansk og engelsk. `tjekHistorie()` skal svare `"Alt ser fint ud ✔"` efter hver opgave.
- Teksten er i 2. person ("du") og nævner aldrig spillerens køn.
- Fallouts navne bruges ikke: ingen "Vault-Tec", "Vault", "Pip-Boy", "Nuka", "Brotherhood", "Fallout", "Overseer" i `story.js`, `story-en.js`, `BILLED-PROMPTS.md` eller `index.html`. I stedet: **Dybhvælv A/S**, **ArmPilot 3000**, ølkapsler som penge, et ridderskab med Dannebrog på brystet, en radiovært med danske slagere.
- Ingen virkelige, nulevende personer (heller ikke kongehuset). Bunkerens leder er en opdigtet rigsforstander.
- Indholdet må være mørkere end de to første spil og har ingen grænse, med én fast regel: **ingen børn kommer til skade**, hverken i tekst, billeder eller som følge af spillerens valg. Børn kan findes i verden, men de overlever altid.
- Holger Danske er den rigtige sagnhelt, men han har **ingen magi**. At han er vågnet, er det eneste overnaturlige. Hans kraft er, at folk samler sig om ham.
- Bedste slutning: Holger lægger sværdet og samler almindelige mennesker, så de selv får landet til at gro igen. Den bæres af de grupper, spilleren har hjulpet undervejs.
- Afsnitsnumre: kapitel 1 fra 1, kapitel 2 fra 101, kapitel 3 fra 201, kapitel 4 fra 301, kapitel 5 fra 401. I alt ca. 90–100 afsnit og ca. 50 billeder (9–10 pr. kapitel plus forside).
- Licens: MIT for kode (`index.html`, `style.css`, `game.js`, `i18n.js`, `lav_billeder.py`, `workflow_api.json`, `tools/`), CC BY-NC 4.0 for `story.js`, `story-en.js`, `BILLED-PROMPTS.md`, `assets/`.
- Commit-beskeder på dansk, som i de to andre spil (fx "Kapitel 2: Aalborg"), med `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Start i et senere kapitel:** en spiller, der starter i kapitel 3–5, skal kunne nå en slutning, og kapitel 5 skal have sin egen vej til den bedste slutning (udstyret giver et neutralt sæt minder). Opgave 1 tilføjer `udstyr.minder`, og opgave 7 tester start i kapitel 5.
2. **Et `kraever`/`husker`-valg, som ingen kan opfylde,** fordi tingen eller mindet aldrig gives nogen steder. `tjekHistorie()` fanger det ikke, men `tools/tjek.mjs` gør (opgave 2).
3. **Gemte spil støder sammen:** spillet ligger på samme domæne (sdjensen.github.io) som de to andre. Gemmenøglen er `"eventyr-gem:" + titel`, så `titel` skal være unik. Opgave 1 tjekker nøglen.
4. **Billeder, der ikke findes:** et afsnit peger på en `.jpg`, der ikke er lavet endnu, og spilleren ser et ødelagt billede. `tools/tjek.mjs` advarer, og med `--streng` fejler det (opgave 2 og 8).
5. **Børn:** en scene, hvor et barn kommer til skade direkte eller som følge af et valg. `tools/tjek.mjs` lister alle afsnit med ord om børn til manuel gennemlæsning (opgave 2), og hver kapitelopgave har et trin, hvor de læses.

---

## Filer

| Fil | Ansvar |
|---|---|
| `index.html`, `style.css`, `game.js`, `i18n.js` | motoren, kopieret fra Nordlyspiloten. `style.css` får nye stemninger, `game.js` får to små udvidelser |
| `story.js` / `story-en.js` | historien på dansk / engelsk |
| `docs/verden.md` | verdensbibel: personer, grupper, ting, minder, slutningstabel |
| `BILLED-PROMPTS.md`, `lav_billeder.py`, `workflow_api.json`, `tools/art/komprimer.py` | billeder (pipeline fra Nordlyspiloten, ny stil) |
| `tools/tjek.mjs` | tjek uden browser: forbudte navne, ting/minder, der aldrig gives, billedfiler, ord om børn |
| `.claude/launch.json` | preview-server `reganvest` på port 8126 |
| `README.md`, `LICENSE`, `.gitignore` | som i Nordlyspiloten |

---

### Task 1: Repo og motor

**Files:**
- Create: `D:\projects\reganvest\` (git init på `main`). Kopiér fra `D:\projects\buckrogers`: `index.html`, `style.css`, `game.js`, `i18n.js`, `lav_billeder.py`, `workflow_api.json`, `tools/art/komprimer.py`, `.gitignore`, `LICENSE`, `README.md`. Kopiér **ikke** `story*.js`, `BILLED-PROMPTS.md`, `assets/`, `tools/art/originaler/`.
- Create: `story.js`, `story-en.js` (stub), `.claude/launch.json`
- Modify: `index.html` (`<title>Ud af Regan Vest</title>`), `style.css:15-25` (stemninger), `game.js:602-615` (`udstyr.minder`), `game.js:766-790` (`huskerMindst`), `LICENSE`/`README.md` (titel, beskrivelse, kapiteltabel, port 8126)
- Commit også spec og plan (`docs/`).

**Interfaces:**
- Produces: stemninger `bunker`, `skov`, `oedemark`, `ruin`, `vand`, `radio`, `borg`, `fare`, `sejr`, `død`. Kapitel-`udstyr` accepterer `minder: ["…"]`. Valg og `ekstra` accepterer `huskerMindst: { minder: ["…", …], antal: N }`: synlig, når spilleren har mindst N af minderne.

- [ ] **Step 1: Kopiér filerne, `git init -b main`, ret titel/README/LICENSE.**
- [ ] **Step 2: Skriv stub-historien.** `story.js`: `titel: "Ud af Regan Vest"`, `undertitel: "Et eventyr fra ødemarken, hvor DU bestemmer"`, `intro` (3 linjer om bunkeren og rygtet om Holger), `startInventar: ["ArmPilot 3000", "Hvælvingsdragt"]`, `startGuld: 0`, kun kapitel 1 i `kapitler` (de andre tilføjes af deres kapitelopgave sammen med deres `udstyr`), `genstande` for de to startting, og ét afsnit `1` med `slut: "sejr"`. Til testen i step 7 lægges et midlertidigt kapitel 2 ind med start 1, som fjernes igen. Engelsk i `story-en.js`: `"Out of Regan Vest"`.
- [ ] **Step 3: Nye stemninger i `style.css`** i stedet for Nordlyspilotens. Farver, ét bud: `bunker #1f2a22`, `skov #1c2a14`, `oedemark #4a3a1c`, `ruin #2e2a24`, `vand #12303a`, `radio #3a2c10`, `borg #2a2438`, `fare #4a1210`, `sejr #3e5a1a` (grønt: landet gror), `død #1a0505`.
- [ ] **Step 4: `udstyr.minder` i `begynd()`.** `if (udstyr.minder) s.minder = [...udstyr.minder];`
- [ ] **Step 5: `huskerMindst`** i synlighedstjekket for valg (omkring linje 784) og for `ekstra` (omkring linje 770): skjult, når `minder.filter(m => h.minder.includes(m)).length < h.antal`. `tjekHistorie()` skal ikke ændres.
- [ ] **Step 6: `.claude/launch.json`** med `{"name":"reganvest","runtimeExecutable":"python","runtimeArgs":["-m","http.server","8126"],"port":8126}`.
- [ ] **Step 7: Verificér i preview.** Start `reganvest`, og kør i konsollen:
  - `tjekHistorie()` → `"Alt ser fint ud ✔"`
  - spil afsnit 1 igennem, og `Object.keys(localStorage).filter(k=>k.startsWith("eventyr-gem:"))` → indeholder `"eventyr-gem:Ud af Regan Vest"`
  - midlertidigt testafsnit med et valg `huskerMindst: { minder: ["A","B","C"], antal: 2 }`: skjult med `minder: ["A"]`, synligt med `["A","C"]`. Fjern testafsnittet bagefter.
  - start kapitel 2 fra forsiden med et `udstyr.minder: ["A"]`: `minder` indeholder `"A"`.
  - sprogknappen skifter til engelsk uden fejl i konsollen.
- [ ] **Step 8: Commit** "Ud af Regan Vest: motor fra Nordlyspiloten, stemninger og minder i udstyr".

### Task 2: Tjekscript

**Files:**
- Create: `tools/tjek.mjs`

**Interfaces:**
- Consumes: `story.js`, `story-en.js`, `BILLED-PROMPTS.md`, `assets/art/egne/`.
- Produces: `node tools/tjek.mjs [--streng]` → exit 0 og `OK` sidst, eller exit 1 med en linje pr. fejl. Bruges som verifikation i alle senere opgaver.

Scriptet indlæser `story.js` og `story-en.js` med `vm.runInNewContext` og et `{ window: {} }`-objekt og tjekker:
1. **Forbudte navne** (fejl, ikke følsom for store/små bogstaver): `vault`, `pip-boy`, `pipboy`, `nuka`, `brotherhood`, `fallout`, `overseer` i de tre tekstfiler og `index.html`.
2. **Ting, der aldrig gives** (fejl): hvert navn i `kraever`/`mangler` på valg og ekstra skal enten findes i `startInventar`, i et `effekter.giv` eller i et kapitels `udstyr.inventar`.
3. **Minder, der aldrig huskes** (fejl): hvert navn i `husker`/`glemt`/`huskerMindst.minder` skal findes i et `effekter.husk` eller et `udstyr.minder`.
4. **Billeder** (advarsel, fejl med `--streng`): hver `billede`-sti (også i `varianter` og `forsidebillede`) skal findes på disk, og hvert filnavn skal have en overskrift i `BILLED-PROMPTS.md` (fejl altid).
5. **Børn** (kun liste, aldrig fejl): afsnitsnumre, hvis danske tekst matcher `/\b(barn|børn|baby|pige|dreng|unge)\w*/i`, under overskriften `Læs igennem for børneregelen:`.

- [ ] **Step 1: Læg et midlertidigt valg i stub-afsnit 1** med `kraever: "Findes ikke"`, `husker: "Intet minde"` og teksten "Vault".
- [ ] **Step 2: Skriv `tools/tjek.mjs`.**
- [ ] **Step 3: Kør `node tools/tjek.mjs`.** Forventet: exit 1 med præcis tre fejl (forbudt navn, ting, minde). Fjern det midlertidige valg, kør igen. Forventet: `OK`, exit 0.
- [ ] **Step 4: Tilføj afsnittet "Kør lokalt" i README** med `node tools/tjek.mjs`.
- [ ] **Step 5: Commit** "Tjekscript: forbudte navne, ting og minder, billeder og børneregel".

### Task 3: Verdensbibel

**Files:**
- Create: `docs/verden.md`

Ingen kode. Det er her, alle navne låses, så de fem kapitler hænger sammen. Den skal indeholde:
- **Baggrund:** fiktivt årstal for krigen og spillets nutid, Dybhvælv A/S og hvordan de overtog Regan Vest, rygtet om Holger og hvem der sendte det ned.
- **Personer** (navn, udseende i én engelsk billedlinje som i Nordlyspilotens "Faste figurer", rolle, kapitel): mindst rigsforstanderen, spillerens nærmeste i bunkeren, 3–4 følgesvende (med `chance`/`skade`/`handling` som i Nordlyspiloten), radioværten, ridderskabets leder, Holger.
- **Grupper:** navn, mål, hvad de vil med Holger. Mindst bunkerens ledelse, ridderskabet, en plyndrerbande, og 4–5 grupper af almindelige mennesker, man kan hjælpe (én pr. kapitel 1–4 plus en på Kronborg).
- **Minder:** fast liste med nøjagtige navne. Ét "forbundsfælle"-minde pr. hjælpsom gruppe (fx `"Andelen i Aalborg står med dig"`) plus de minder, der vælger blandt de andre slutninger.
- **Slutningstabel:** for hver slutning (de fire fra specen + døde) betingelsen i motorens termer. Den bedste slutning: `huskerMindst: { minder: [<forbundsfælle-minderne>], antal: 3 }`. **Udstyr pr. kapitel:** inventar, kapsler, løft og minder. Kapitel 5's udstyr giver 1 forbundsfælle-minde, og kapitel 5 har selv 2 grupper, man kan vinde, så den bedste slutning kan nås derfra.
- **Kortet:** stederne (id, navn, x/y) for `STORY.kort`, Danmark fra Rold Skov til Helsingør.
- **Præstationer:** 12–16 stk. (id, titel, betingelse).

- [ ] **Step 1: Skriv `docs/verden.md`.**
- [ ] **Step 2: Tjek mod specen:** ingen forbudte navne, ingen virkelige nulevende personer, intet barn kommer til skade, Holger har ingen magi.
- [ ] **Step 3: Commit** "Verdensbibel", og **vis den for brugeren, før kapitlerne skrives.** Kapitel 1 går først i gang, når brugeren har sagt god for den.

### Task 4–8: Kapitel 1–5

Samme opskrift for hvert kapitel. Et kapitel er én opgave og ét commit.

| Task | Kapitel | Afsnit | Hovedindhold (fra spec og bibel) |
|---|---|---|---|
| 4 | 1 · Regan Vest og Rold Skov | 1– | livet i bunkeren, opdraget, døren går op, mutantskov, første kamp |
| 5 | 2 · Aalborg | 101– | ruinby, kapselhandel, første følgesvend, rygterne bliver tydeligere |
| 6 | 3 · Over vandet | 201– | Kattegat: færge, brovrag eller øsamfund |
| 7 | 4 · Sjælland | 301– | ridderskabet, radiostationen, rester af København, kampen om Holger |
| 8 | 5 · Kronborg | 401– | kælderen, Holger vågner, alle slutninger |

**Files (hver):** Modify `story.js`, `story-en.js`, `BILLED-PROMPTS.md`.

**Interfaces:**
- Consumes: navne, minder, ting og udstyr fra `docs/verden.md`. Stemninger fra Task 1.
- Produces: kapitlets afsnit, genstande, følgesvende, præstationer, kortsteder og kapitlets post i `kapitler` med `udstyr` fra bibelen (kapitel 2–5). Kapitlet slutter med `fortsaet: { til: <næste kapitels start>, tekst }`, og kapitel 5 med `slut`.

- [ ] **Step 1: Skriv de danske afsnit** (18–22 pr. kapitel) i Nordlyspilotens stil: korte afsnit, 2–3 valg, mindst én `test: "karisma"`, én `test: "held"`, én kamp med `flygt`, `ekstra` der bruger minder fra tidligere kapitler, mindst ét afsnit med `varianter` eller `ekstra` for følgesvende. 9–10 afsnit får `billede`.
- [ ] **Step 2: Skriv billedprompts** i `BILLED-PROMPTS.md` for kapitlets billeder (kun indhold, faste figurer beskrevet ordret som i bibelen, ingen tekst eller skilte med bogstaver).
- [ ] **Step 3: Engelsk** i `story-en.js` i samme rækkefølge.
- [ ] **Step 4: `node tools/tjek.mjs`** → `OK` (billeder må være advarsler). Læs hvert afsnit under `Læs igennem for børneregelen:`, og ret det, hvis et barn kommer til skade.
- [ ] **Step 5: `tjekHistorie()`** i preview → `"Alt ser fint ud ✔"`.
- [ ] **Step 6: Spil kapitlet igennem i preview** to gange med forskellige valg, på dansk og så på engelsk. Start også direkte i kapitlet fra forsiden. Ingen konsolfejl, og alle `kraever`/`husker`-valg dukker op, når betingelsen er opfyldt.
- [ ] **Step 7 (kun Task 8): Slutningstest.** Fra en start i kapitel 5: vind de to grupper i kapitlet og nå den bedste slutning. Med kun udstyrets minde: nå en anden slutning. I et helt spil fra afsnit 1 med 3 forbundsfæller: den bedste slutning er tilgængelig.
- [ ] **Step 8: Commit** "Kapitel N: <titel>". Spejl kapitlet i README's kapiteltabel.

### Task 9: Billeder

Kræver ComfyUI kørende på brugerens maskine. Spørg brugeren, før den startes.

**Files:**
- Modify: `lav_billeder.py` (`STYLE_EXTRA` og evt. `--spil`-standard), `.gitignore`
- Create: `assets/art/egne/*.jpg` (ca. 50 + forside)

- [ ] **Step 1: Ny stil.** `STYLE_EXTRA` (kun stil, intet indhold): `" A single continuous hand-painted 1950s retro-futuristic illustration in gouache and oil on board, visible brush strokes, muted dusty palette of faded advertising colors with rust browns and sickly green accents, chrome and enamel highlights, dramatic cinematic composition. Wide 16:9 format, one unbroken image."`
- [ ] **Step 2: Prøv 3 billeder** (forside, Regan Vests dør, Holger i kælderen) med `--only`. Vis dem for brugeren, og justér stilen, før resten laves.
- [ ] **Step 3: Lav resten:** `python lav_billeder.py workflow_api.json`.
- [ ] **Step 4: Gennemse alle billeder:** ingen bogstaver/logoer, faste figurer ligner sig selv, intet barn kommer til skade. Lav de dårlige om med `--only N --overwrite --seed <nyt>`.
- [ ] **Step 5: `node tools/tjek.mjs --streng`** → `OK`.
- [ ] **Step 6: Commit** "Billeder til alle fem kapitler".

### Task 10: Udgivelse

Udgivelse er udadvendt: **spørg brugeren**, før repoet oprettes på GitHub og Pages slås til.

- [ ] **Step 1: Sidste gennemgang:** `node tools/tjek.mjs --streng` → `OK`, `tjekHistorie()` → `"Alt ser fint ud ✔"`, et helt spil igennem på telefonstørrelse (`resize_window` mobile).
- [ ] **Step 2 (efter brugerens ja):** `gh repo create sdjensen/reganvest --public --source . --push`, og slå Pages til (`main` / root). Åbn `https://sdjensen.github.io/reganvest/`, og bekræft, at forsiden og et billede loader.
