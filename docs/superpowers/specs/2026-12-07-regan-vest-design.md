# Ud af Regan Vest · Out of Regan Vest — design

Arbejdstitel. Et tosproget (dansk/engelsk) vælg-selv-eventyr i browseren, bygget som en hyllest til Fallout, men set med danske øjne. Tredje spil i rækken efter *Ravnetårnets Hemmelighed* (`D:\projects\sværd&trolddom`) og *Nordlyspiloten* (`D:\projects\buckrogers`).

## Hvorfor

Nordlyspiloten gjorde for Buck Rogers det, dette spil skal gøre for Fallout: tage stemningen fra et elsket univers og flytte den til Danmark med en egen historie. Det skal kunne spilles og deles på samme måde som de to andre (GitHub Pages, CC BY-NC).

## Grundideen (brugerens)

- Spilleren er vokset op i **Regan Vest**, den hemmelige atombunker under Rold Skov, efter at atomkrigen kom i en verden, hvor 1950'erne aldrig rigtig sluttede.
- Der er kommet **rygter om, at Holger Danske er vågnet i kælderen under Kronborg**. Spilleren bliver **sendt ud** for at finde ham.
- Det er **den rigtige Holger Danske**, sagnhelten selv, der sidder i kælderen. Han vågner i en verden, han ikke kan genkende.
- **Holger har ingen magi.** At han er vågnet, er det eneste overnaturlige. Hans kraft er, at **folk samler sig om ham**. Grupperne jagter ham for at få folket på deres side, og landet gror igen, fordi mennesker selv gør arbejdet.
- **Slutningen afhænger af valgene.** Har spilleren valgt rigtigt, får spilleren landet til at vokse igen (det er den bedste slutning).
- Spilleren kan være både han og hun. Teksten er i 2. person ("du") og nævner ikke køn, ligesom de to andre spil.

## Hyllest, ikke kopi (fast)

Spillet ligger offentligt, så Fallouts varemærker, navne og personer bruges ikke direkte. I stedet laves tydelige nik:

| Fallout | Her |
|---|---|
| Vault-Tec | **Dybhvælv A/S** – firmaet, der indrettede Regan Vest som "Hvælving", med smilende maskot og 50'er-reklamer |
| Pip-Boy | **ArmPilot 3000** – armcomputer med grøn skærm |
| Nuka-Cola og kronekapsler | kronekapsler som penge; danske bryggerikapsler er ekstra værd |
| Brotherhood of Steel | et ridderskab i rustninger, der samler gammel teknik (Dannebrog på brystet) |
| radio-DJ'en | en radiovært, der spiller gamle danske slagere ud over ødemarken |

Ingen virkelige, nulevende personer (heller ikke kongehuset). Bunkerens øverste er en opdigtet figur, fx en rigsforstander, der stadig tror, han regerer.

**Mørkere end de to første spil, og uden grænse for indholdet** (brugerens valg), med én fast regel: **ingen børn kommer til skade**, hverken i teksten, i billederne eller som følge af spillerens valg. Børn kan godt findes i verden, fx i bosættelser, men de overlever altid. Ølkapsler som penge er fint.

Stemningen i øvrigt: Fallouts blanding af det dystre og det tørt humoristiske. Danske fænomener vrides en tand (andelsbevægelse i ødemarken, Janteloven blandt de overlevende, smørrebrød af mutantgris).

## Ruten (mit forslag, godkendt som retning)

Fem kapitler, samme opbygning som Nordlyspiloten:

1. **Regan Vest og Rold Skov** (afsnit 1–): livet i bunkeren, opdraget, døren går op, mutant skov.
2. **Aalborg** (101–): ruinby, kapselhandel, første følgesvend, rygterne om Holger bliver tydeligere.
3. **Over vandet** (201–): Kattegat, en færge, et brovrag eller et øsamfund.
4. **Sjælland** (301–): ridderskabet, radiostationen, rester af København. Flere grupper vil have fat i Holger.
5. **Kronborg** (401–): kælderen, Holger vågner, slutningerne.

## Slutningerne

Flere slutninger, styret af minder (`husk`) og ting samlet undervejs: hvem spilleren hjalp, snød eller fulgte. Mulige retninger for Holger:
- genrejser riget for bunkerens ledelse (dårlig/tvetydig)
- slutter sig til ridderne (tvetydig)
- vender sig mod dem, der sendte spilleren (tvetydig)
- **lægger sværdet og samler almindelige mennesker, så de selv får landet til at gro igen** (bedste slutning, kræver de rigtige valg). Det, der bærer slutningen, er de mennesker og grupper, spilleren har hjulpet og bragt sammen undervejs.
Plus død undervejs, som i de andre spil.

## Teknik (fast: genbrug)

- Kopiér motoren fra Nordlyspiloten: `index.html`, `game.js`, `i18n.js`, `style.css`, `lav_billeder.py`, `workflow_api.json`, `tools/`. Historien skrives i `story.js` og `story-en.js` i samme format (se kommentaren øverst i `sværd&trolddom/story.js`): kapitler med `udstyr`, genstande med `brug`, følgesvende, præstationer, Karisma-tests, minder på tværs af kapitler, kort.
- Nye stemninger (baggrundsfarver) i `style.css`, fx `bunker`, `oedemark`, `skov`, `ruin`, `vand`, `borg`, `fare`, `sejr`, `død`.
- `tjekHistorie()` skal gå igennem: alle afsnit kan nås, og alle tekster findes på begge sprog.
- Eget git-repo i `D:\projects\reganvest`, samme licensopdeling (MIT for kode, CC BY-NC 4.0 for historie og billeder), README som Nordlyspilotens.

## Billeder

Samme pipeline som Nordlyspiloten: `BILLED-PROMPTS.md` med en prompt pr. billede og faste figurbeskrivelser, så personerne ligner sig selv. Stil: retro-futuristisk 50'er-maleri af en atomkrigsruin (falmede reklameplakater, grønligt lys, rust). Omkring 9–10 billeder pr. kapitel plus forside.

## Omfang

Som Nordlyspiloten: ca. 90–100 afsnit fordelt på fem kapitler, ca. 50 billeder, alt på dansk og engelsk.

## Op til den, der bygger

- Personer, følgesvende (fx en robothund, en ghoul-agtig gammel radiomand), fjender og konkrete scener.
- Præcise afsnitsnumre, tal for kamp og evner.
- Hvornår krigen kom (et fiktivt årstal i en 50'er-fremtid), og hvor mange år spillet foregår efter.
- Den endelige titel, hvis noget bedre end arbejdstitlen dukker op.
