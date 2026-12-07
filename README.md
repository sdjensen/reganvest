# Ud af Regan Vest · Out of Regan Vest

Et tosproget (dansk/engelsk) eventyr fra ødemarken, hvor DU bestemmer. En hyllest til Fallout, set med danske øjne: Atomkrigen kom, og rigets ledelse overlevede i bunkeren Regan Vest under Rold Skov. Du er født dernede. Nu går et rygte gennem gangene om, at Holger Danske er vågnet i kælderen under Kronborg, og du bliver sendt op for at finde ham.

**Spil det her:** https://sdjensen.github.io/reganvest/

| Kapitel | Afsnit |
|---|---|
| 1 · Døren under Rold Skov / The Door Beneath Rold Forest | 1–22 |
| 2 · Aalborg / Aalborg | 101–123 |
| 3 · Over vandet / Across the Water | 201–225 |
| 4 · Sjælland / Zealand | 301–328 |
| 5 · Kronborg / Kronborg | 401–420 |

Man kan også starte direkte i et senere kapitel fra forsiden. Fremdrift, opdagelser, sprog og lyd gemmes i browserens localStorage.

## Kør lokalt

```
python -m http.server 8126
```

Åbn http://localhost:8126. Skriv `tjekHistorie()` i konsollen for at tjekke, at alle afsnit kan nås, og at alle tekster findes på begge sprog.

```
node tools/tjek.mjs            # forbudte navne, ting og minder, billeder, børneregelen
node tools/tjek.mjs --streng   # og fejl, hvis et billede mangler
```

## Udgiv

Siden er statisk og ligger på GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

## Billeder

Billederne er lavet med MOSS-Image i en lokal ComfyUI. Promptene står i `BILLED-PROMPTS.md`.

```
python lav_billeder.py workflow_api.json                       # alle manglende billeder
python lav_billeder.py workflow_api.json --only 4 --overwrite --seed 99   # lav ét om
```

Originalerne gemmes i `tools/art/originaler/` (ikke i git), og en komprimeret JPG (1200 px) lægges i `assets/art/egne/`, som spillet bruger. `python tools/art/komprimer.py` laver alle JPG'erne igen ud fra originalerne. Kræver Pillow.

## Filer

- `docs/verden.md`: personer, grupper, minder og slutninger
- `story.js`: titel, kapitler, ting, følgesvende, præstationer og alle afsnit på dansk
- `story-en.js`: de engelske tekster, lagt oven på de danske
- `i18n.js`: brugerfladens tekster
- `game.js`: spilmotoren (fra *Ravnetårnets Hemmelighed* via *Nordlyspiloten*)
- `tools/tjek.mjs`: tjek af historien uden browser
- `lav_billeder.py`, `workflow_api.json`: billedgenerering med ComfyUI
