# Billed-prompts – Ud af Regan Vest

Prompts til forsiden og til hvert afsnit med billede. Promptene beskriver kun **indholdet**. Stilen (retro-futuristisk 1950'er-maleri af en atomkrigsruin) lægges på af `lav_billeder.py` (se `STYLE_EXTRA` øverst i scriptet).

Ingen bogstaver, ord eller tal i billederne (bortset fra det store 13-tal), så plakater og skilte beskrives kun med billeder. Intet barn kommer til skade på noget billede.

## Sådan laver du billederne

Start ComfyUI, og kør fra projektmappen:

```bash
python lav_billeder.py workflow_api.json
```

De store originaler gemmes i `tools/art/originaler/` med filnavnene nedenfor, og en komprimeret JPG (1200 px) lægges i `assets/art/egne/`, som spillet bruger. Det kræver Pillow (`pip install pillow`). Lægger du selv et billede ind, så kør `python tools/art/komprimer.py` bagefter. Findes et billede allerede, springes det over. Vil du lave et om, så brug `--only` og `--overwrite`, evt. med et andet `--seed`:

```bash
python lav_billeder.py workflow_api.json --only 4 --overwrite --seed 99
```

**Faste figurer** (beskrevet ens hver gang, så de ligner sig selv – se også `docs/verden.md`):

- **Du:** a young bunker dweller in their twenties seen from behind or at a distance, in a blue jumpsuit with yellow stripes and a large number 13 on the back, a chunky green-screened wrist computer on the left forearm
- **Muldvarpen Mads:** a smiling cartoon mole mascot with brown fur, a long pointed pink snout, tiny black eyes and big digging claws, in a yellow hard hat, waving a shovel
- **Valdemar Krag:** a gaunt man of sixty with slicked-back silver hair and a thin moustache, wearing a dark blue suit with a sash in red and white and a row of medals
- **Bodil Ravn:** a sturdy woman of fifty with short grey hair under a welder's cap, oil-stained blue jumpsuit, round spectacles
- **Pølse:** a big scruffy spotted wasteland dog with only one ear and a rope collar
- **Gamle Gudrun (Forbrændt):** a very old completely bald woman with no hair at all, her scalp and face covered in brown, wrinkled, parchment-like scarred skin, wrapped in a patched blanket

---

## Kapitel 1 – Døren under Rold Skov

### 1. `forside.png` – forsiden
```
A huge round cog-shaped steel bunker door with a large painted yellow number 13 stands half open in a mossy hillside deep in a grey, twisted forest. Bright pale yellow light pours in from outside. A young bunker dweller in their twenties seen from behind, in a blue jumpsuit with yellow stripes and a large number 13 on the back, a chunky green-screened wrist computer on the left forearm, stands small in the doorway looking out. Giant glowing blue mushrooms grow among the roots, and far away above the trees the silhouette of a Danish Renaissance castle of pale sandstone with green copper spires stands by the sea against a yellow sky.
```

### 2. `hvaelving13.png` – afsnit 1
```
A narrow 1950s style underground bunker corridor with curved concrete walls painted cream and green, rows of humming fluorescent tubes, riveted pipes along the ceiling and round porthole doors. On the wall hangs a faded poster of a smiling cartoon mole mascot with brown fur, a long pointed pink snout, tiny black eyes and big digging claws, in a yellow hard hat, waving a shovel. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes and a large number 13 on the back sits on a bunk bed, looking at a chunky green-screened wrist computer glowing on the left forearm.
```

### 3. `maskinrummet.png` – afsnit 2
```
A cavernous underground machine room full of steam, dominated by a gigantic old air purifier machine of brass pipes, valves, gauges and big humming fans, several gauges in the red, oil dripping. A sturdy woman of fifty with short grey hair under a welder's cap, oil-stained blue jumpsuit and round spectacles leans out from behind a pipe with a wrench in her hand, looking worried. Warm orange work lamps and green indicator lights.
```

### 4. `krag.png` – afsnit 3
```
A plush underground office with a red carpet, wood panelled walls, a flag in red and white on a pole and a large oil portrait of the same man hanging on the wall. Behind a heavy mahogany desk sits a gaunt man of sixty with slicked-back silver hair and a thin moustache, wearing a dark blue suit with a sash in red and white and a row of medals, his fingertips pressed together, smiling coldly. Two guards in blue jumpsuits with batons stand by the door.
```

### 5. `doeren.png` – afsnit 6
```
Inside a bunker, a gigantic round cog-shaped steel door with a large painted yellow number 13 rolls sideways with sparks and dust, while yellow warning lamps spin and blaze. A crowd of people in blue jumpsuits with yellow stripes watches from behind a railing. A young bunker dweller in their twenties seen from behind, with an old hunting rifle over the shoulder, stands alone facing the blinding pale light pouring in through the opening.
```

### 6. `rold-skov.png` – afsnit 7
```
A mutated forest under a vast pale yellow sky: grey, gnarled, twisted trees with leaves clustered like hands, and between the roots giant mushrooms as big as umbrellas glowing a soft blue. Rusted round 1950s atomic cars lie half buried in moss along an old cracked road. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes and a large number 13 on the back stands small among the roots, staring up at the sky in awe.
```

### 7. `poelse.png` – afsnit 9
```
A forest clearing among grey twisted trees, the ground trampled. A big scruffy spotted wasteland dog with only one ear and a rope collar lies with one hind leg caught in a rusty iron trap, looking up calmly and patiently. A grown-up bunker dweller in their twenties, an adult with a strong jaw, in a blue jumpsuit with yellow stripes kneels in front of the dog, reaching out a hand. Glowing blue mushrooms in the background, soft hazy yellow light.
```

### 8. `rebild.png` – afsnit 10
```
A small shanty settlement of tin shacks and old rounded 1950s caravans on low, gentle heather-covered hills in a flat Danish landscape with no mountains anywhere. On top of the highest hill a huge faded, tattered and patched flag with red and white stripes and small white stars on blue flutters on a tall pole. A crowd of ragged but cheerful people in patched clothes stands beneath it singing. An old woman with a walking stick walks towards a young bunker dweller in their twenties in a blue jumpsuit with yellow stripes. A broken water pump stands by a well in the foreground.
```

### 9. `himmerland.png` – afsnit 11
```
A vast brown and purple heath at dusk with rusted radio masts and ruined farmhouses scattered across it. In the far west a towering wall of thick yellow dust storm approaches under a dark sky. By the road stands an abandoned round-roofed 1950s petrol station with plain unmarked surfaces and a round sign showing only an atom symbol, no words or letters anywhere. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes, seen from behind, holds up a chunky green-screened wrist computer, which glows as if playing music.
```

### 10. `tankstationen.png` – afsnit 17
```
Inside an abandoned 1950s roadside station, cracked windows, old fuel pumps painted plain green with no labels, bare walls without posters, and empty shelves. A small fire burns in an oil barrel with a pot of soup hanging over it. Beside it sits a very old completely bald woman with no hair at all, her scalp and face covered in brown, wrinkled, parchment-like scarred skin, wrapped in a patched blanket, stirring the pot and smiling kindly. Outside the windows a yellow and black dust storm rages.
```

### 11. `aalborg-fra-bakken.png` – afsnit 19
```
Dawn seen from a hilltop: a half-ruined Scandinavian harbour city of red brick buildings, rusty cranes and old church spires stretches along a wide fjord whose water glows faintly green. Smoke rises from hundreds of chimneys and makeshift shacks. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes and a large number 13 on the back stands alone on the hilltop seen from behind, looking down at the city.
```
