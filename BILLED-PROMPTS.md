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
- **Hr. Jespersen:** a rounded chrome service robot hovering on a single small jet, with three jointed arms, two round lamp eyes and a black bowler hat welded to its dome
- **Sigrid Mudderfod:** a wiry woman of thirty with a shaved head and tattoos of fishhooks on her arms, wearing patched oilskins and carrying a harpoon gun
- **Kaptajn Grum:** a hulking raider with a shaved head, a necklace of bottle caps, spiked shoulder pads made from car parts and a sawn-off shotgun
- **Ulla Strand:** a stout woman of sixty in a canvas apron with many pockets, reading glasses on a chain, a ledger under her arm
- **Ole Bisgaard:** a white-bearded old skipper in a navy peacoat and peaked cap, with a pipe
- **Frej:** a lanky young man of twenty in a too-large suit of dented steel power armour with a white cross on a red field painted on the chest, helmet under the arm
- **Ridder af Det Hvide Kors:** a knight in huge, bulky, hissing steel power armour like a walking tank, with a white cross on a red field painted on the chest and a visored helmet
- **Store Karl:** a towering grey-green skinned mutant giant, twice the height of a man, wearing a tattered white lab coat as a cape and broken spectacles on a string around his neck
- **Jens Kvist, Natteravnen (Forbrændt):** an ancient completely bald man with no hair at all, parchment-like, scarred brown skin, wearing a knitted cardigan and huge headphones
- **Hilde Brahe:** a tall woman of fifty with a long grey braid, in gleaming white steel power armour with a red cross on the chest and a long red cloak
- **Holger Danske:** a huge ancient warrior twice the size of a man, a very old human man with a weathered face and pale blue eyes, an enormous long white beard, wearing rusted ancient chain mail, a great sword as long as a boat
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

## Kapitel 2 – Aalborg

### 12. `aalborg-marked.png` – afsnit 101
```
A crowded post-apocalyptic market street between soot-blackened old Danish brick gables with crooked half-timbered upper floors. Ramshackle stalls of corrugated tin sell rusty screws, dried rats on strings, old books and jugs of boiled water, lit by oil lamps and strings of salvaged bulbs. Ragged traders and buyers in patched clothes and goggles haggle. Torn posters on the walls show only the painted face of a bald brute with a bottle cap necklace, no words. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes and a large number 13 on the back walks through the crowd, people staring.
```

### 13. `jespersen.png` – afsnit 102
```
A dusty abandoned 1950s showroom full of cobwebs, with scale models of underground shelters on the shelves and a faded cardboard standee of a smiling cartoon mole mascot with brown fur, a long pointed pink snout and a yellow hard hat, half of its face chewed away. Behind the counter a rounded chrome service robot hovering on a single small jet, with three jointed arms, two round glowing lamp eyes and a black bowler hat welded to its dome, bows politely to a young bunker dweller in their twenties in a blue jumpsuit with yellow stripes. A stopped wall clock. No signs or lettering anywhere.
```

### 14. `spritfabrikken.png` – afsnit 103
```
Inside an old red-brick distillery by a fjord, huge gleaming copper stills and kettles steam as they boil water, with pipes and glass jugs of clear water everywhere. People in patched work clothes carry buckets and fill bottles. In front stands a stout woman of sixty in a canvas apron with many pockets, reading glasses on a chain and a ledger under her arm, looking serious. Empty wooden seed crates stand in a corner. Warm light through dusty windows that look out on a flat, low Danish fjord shore with no hills or mountains.
```

### 15. `sigrid.png` – afsnit 104
```
A rusty harbour at dusk, a forest of corroded cranes and half-sunken ships, the water glowing faintly green between wooden piles. In the background lies a huge old car ferry turned into a fortress, with cannons made from sewer pipes and a giant black bottle cap painted on its funnel. In the foreground a wiry woman of thirty with a shaved head and tattoos of fishhooks on her arms, wearing patched oilskins, sits on the edge of a small flat-bottomed boat cleaning a fish, a harpoon gun beside her, looking up sideways.
```

### 16. `grum.png` – afsnit 109
```
The captain's cabin of a rusty old ferry turned into a pirate lair, full of stolen loot, crates of bottle caps and hanging lanterns. On a throne built from car seats sits a hulking raider with a shaved head, a necklace of bottle caps, spiked shoulder pads made from car parts and a sawn-off shotgun across his knees, grinning and holding out a huge hand. Grinning raiders in leather waistcoats studded with bottle caps stand around. A grown-up adult bunker dweller in their twenties, as tall as the raiders, in a blue jumpsuit with yellow stripes stands before him, seen from behind.
```

### 17. `lastrummet.png` – afsnit 115
```
The dark, oily cargo hold of an old ferry lit by a single swinging lantern. Between barrels and old tyres stand stacked wooden seed crates marked with a small painted ear of wheat. Behind an iron grate in the corner sit four grown-up adult prisoners with chains on their ankles: two weathered fishermen, an old man and a young woman with a scar over one eye, looking up. A key hangs on a hook by a steep iron stair.
```

### 18. `limfjorden.png` – afsnit 120
```
Night on a wide, still fjord whose water glows a soft eerie green from below. A small flat-bottomed boat glides across it carrying a young bunker dweller in their twenties in a blue jumpsuit with yellow stripes. The banks are flat and low-lying Danish farmland with no hills or mountains, where half-sunken houses show only their roofs above the water, and a huge dark shape glides beneath the surface beside the boat. A thin sliver of moon behind clouds.
```

### 19. `hals.png` – afsnit 121
```
Dawn at the mouth of a fjord where it opens onto a vast grey sea under a low heavy sky. A small boat leaves the last ruined harbour houses and an old lighthouse behind on a completely flat, low Danish coast with no hills, cliffs or mountains anywhere. Far out on the grey water a big old car ferry patched with sheets of tin plate sails with its lights blinking. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes stands in the bow seen from behind, looking out over the endless water.
```

## Kapitel 3 – Over vandet

### 20. `dronning-ingrid.png` – afsnit 201
```
A huge old car ferry, patched all over with mismatched sheets of tin plate like a quilt, docks at a small ruined harbour on a flat Danish coast. Chickens wander on the open car deck between market stalls, and greenhouses made of old car windscreens stand on the upper sun deck. A white-bearded old skipper in a navy peacoat and peaked cap, with a pipe, walks down the gangway. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes waits on the quay, seen from behind. Grey sea and low grey sky.
```

### 21. `faergedaekket.png` – afsnit 202
```
The busy car deck of an old ferry turned into a floating village: people live in old lorries with laundry lines between them, a blacksmith works at an anvil, a man plays the accordion for seagulls, chickens peck between crates. Warm lantern light and grey daylight through open bow doors. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes walks among the friendly ragged grown-up people. Behind the open bow doors only the open grey sea and a flat low coastline, no city, no towers, no buildings. No signs or lettering anywhere.
```

### 22. `drivhuset.png` – afsnit 206
```
A makeshift greenhouse built from old car windscreens on the upper deck of a ferry at sea, glowing green inside. Tomatoes grow in stacked car tyres and potatoes in barrels. A young woman gardener with dirt under her nails and a pencil behind her ear kneels by the plants, smiling, beside a young bunker dweller in their twenties in a blue jumpsuit with yellow stripes. Grey sea visible through the glass.
```

### 23. `angrebet.png` – afsnit 211
```
Night at sea under a sky full of stars. Many small raider boats with lanterns and black bottle caps painted on their sails close in on a huge old patched car ferry. In the bow of the leading boat stands a hulking raider with a shaved head, a necklace of bottle caps and spiked shoulder pads made from car parts, roaring; he is alone in his boat except for grim grown-up raiders. Every person in the picture is a grown-up adult. On the ferry's rail the crew stand ready with harpoons, boat hooks and pots of boiling tar, and a young bunker dweller in their twenties in a blue jumpsuit with yellow stripes stands among them.
```

### 24. `anholt.png` – afsnit 216
```
A small flat island of sand dunes and heather in the middle of a grey sea, with little houses built from driftwood and a tall white lighthouse. Islanders in knitted sweaters carry baskets of fish and eels down to a wooden pier where a huge old patched car ferry is moored. A light blinks in the lighthouse even though it is daytime. Every person in the picture is a grown-up adult, seen at a distance. Completely flat island, no hills.
```

### 25. `fyrtaarnet.png` – afsnit 217
```
The cramped top room of an old lighthouse with round windows looking out over a grey sea. An old man with a white stubble beard and a knitted cap sits at a huge homemade radio built from many old radios, with headphones, dials and glowing valves, and a big brass telescope on a tripod beside him. He holds out a scrap of paper to a young bunker dweller in their twenties in a blue jumpsuit with yellow stripes.
```

### 26. `stormen.png` – afsnit 219
```
A violent night storm at sea: black waves as high as houses with white crests, lightning in the sky. A huge old patched car ferry heels over steeply, its lights blazing, spray crashing over its bow. Seen from a distance, tiny and brave in the storm.
```

### 27. `odde.png` – afsnit 220
```
Dawn at a small harbour on a flat sandy spit of land with dunes and grey sea. On the pier stand several knights in huge, bulky, hissing steel power armour like walking tanks, with a white cross on a red field painted on their chests and visored helmets, checking the passengers who come down the gangway of an old patched ferry. One young knight in too-large dented armour holds his helmet under his arm. A young bunker dweller in their twenties in a blue jumpsuit with yellow stripes walks down the gangway, seen from behind.
```

## Kapitel 4 – Sjælland

### 28. `motorvejen.png` – afsnit 310
```
An endless traffic jam of rusted rounded 1950s-style atomic cars in faded pastel colours, bumper to bumper on a straight old motorway across a flat grey Danish landscape, doors hanging open, suitcases spilling from boots, everything covered in grey dust and dry weeds. A broken overhead gantry sign with no readable text. a tall grown-up adult bunker dweller of about twenty-five, as tall as the other adults, in a blue jumpsuit with yellow stripes walks alone between the cars, seen from behind. No bodies visible. Flat land, no hills.
```

### 29. `risoe.png` – afsnit 303
```
A low flat peninsula on a calm grey fjord with tall reeds, old concrete research buildings and a huge cracked concrete dome with smoke rising from it. Seen from the viewpoint of a traveller looking up: three grey-green skinned mutant giants holding clubs made from old lamp posts tower over the viewer, and in the middle stands the largest giant: a towering grey-green skinned mutant giant, twice the height of a man, wearing a tattered white lab coat as a cape and broken spectacles on a string around his neck, looking down at the viewer with tired, intelligent eyes. No humans in the picture, only the giants. Completely flat Danish land, no mountains, no hills.
```

### 30. `domkirken.png` – afsnit 306
```
The ruined interior of a great red-brick Danish cathedral with two tall black spires, its roof gone and grey sky above. Ornate royal stone and marble coffins stand broken open along the aisle, their lids thrown on the floor. Dust and pale light fall through the empty windows. a tall grown-up adult bunker dweller of about twenty-five, as tall as the other adults, in a blue jumpsuit with yellow stripes stands small in the nave, seen from behind. No bodies, no people other than the bunker dweller.
```

### 31. `masten.png` – afsnit 311
```
A very tall, thin red-and-white radio and television mast held up by steel guy wires rises over a ruined district of tall black burnt-out 1960s apartment blocks under a heavy grey sky, a small light blinking at the very top. At its foot a shanty camp of containers and caravans with smoke from cooking fires. Two very old completely bald guards with no hair at all and parchment-like scarred brown skin, holding spears, block the way of a tall grown-up adult bunker dweller of about twenty-five, as tall as the other adults, in a blue jumpsuit with yellow stripes, seen from behind. Every person in the picture is a grown-up adult. Flat land.
```

### 32. `natteravnen.png` – afsnit 314
```
A tiny swaying steel room high at the top of a radio mast, with a small window showing grey sky and a ruined flat city far below. An ancient completely bald man with no hair at all, parchment-like, scarred brown skin, wearing a knitted cardigan and huge headphones, sits at an enormous glowing valve radio console full of dials, switches and red lamps, a microphone in front of him. a tall grown-up adult bunker dweller of about twenty-five, as tall as the other adults, in a blue jumpsuit with yellow stripes stands beside him, seen from the side.
```

### 33. `askebyen.png` – afsnit 319
```
A vast black plain of ash and rubble where a great city once stood, under a low red evening sky. In the distance the cracked dome of a great marble church stands like a broken eggshell. By the grey water lies a star-shaped fortress with green grass ramparts and red-and-white cross banners on poles, a line of small figures carrying water up a ramp to its gate. a tall grown-up adult bunker dweller of about twenty-five, as tall as the other adults, in a blue jumpsuit with yellow stripes stands at the edge of the plain, seen from behind. Completely flat Danish land, no mountains, no hills anywhere on the horizon.
```

### 34. `kastellet.png` – afsnit 321
```
A grand old hall in a fortress commander's house with tall windows, a long oak table and old war maps on the walls. A tall woman of fifty with a long grey braid, in gleaming white steel power armour with a red cross on the chest and a long red cloak, stands at the head of the table and points at a kneeling cushion on the floor. Behind her a lanky young man of twenty in a too-large suit of dented steel power armour with a white cross on a red field painted on the chest, helmet under the arm, looks down at the floor. a tall grown-up adult bunker dweller of about twenty-five, as tall as the other adults, in a blue jumpsuit with yellow stripes stands before her, seen from behind.
```

### 35. `frej.png` – afsnit 325
```
Night on the green grass rampart of a star-shaped fortress by the sea, a dark sound and a few distant lights across the water on a completely flat low coast, no mountains, no hills, stars overhead. A lanky young man of twenty in a too-large suit of dented steel power armour with a white cross on a red field painted on the chest, helmet under the arm, holds up a small lantern and looks out over the water with a sad, kind face. a tall grown-up adult bunker dweller of about twenty-five, as tall as the other adults, in a blue jumpsuit with yellow stripes stands beside him, seen from behind.
```

### 36. `strandvejen.png` – afsnit 328
```
An old coastal road running north along a bright blue sound on a clear day, lined with ruined white seaside villas with broken windows and overgrown gardens of wild roses and brambles. Far away to the north, on a low point of land by the water, rise the green copper spires and towers of a Renaissance castle on a low flat point of land, not an island. The far coast across the sound is low and flat, no mountains. a tall grown-up adult bunker dweller of about twenty-five, as tall as the other adults, in a blue jumpsuit with yellow stripes and a tall lanky grown-up man of twenty, a head taller than the bunker dweller, in a too-large suit of dented steel power armour with a white cross on a red field, walk together up the road, seen from behind. Both are grown-up adults; no children in the picture. Flat coast, no hills.
```

## Kapitel 5 – Kronborg

### 37. `helsingoer.png` – afsnit 401
```
A small fishing settlement of tarred wooden huts on a flat beach by a calm grey-blue sound, boats pulled up on the sand, fishing nets drying on wooden racks and smoke rising from smokehouses. Across the water on a low flat point of land stands a Renaissance castle with green copper spires and grey walls, one window lit. Grown-up fishermen and fisherwomen in knitted sweaters work by the boats. a tall grown-up adult bunker dweller of about twenty-five in a blue jumpsuit with yellow stripes and a tall lanky grown-up man of twenty in a too-large suit of dented steel power armour with a white cross on a red field stand on the beach, seen from behind. Every person in the picture is a grown-up adult. Completely flat Danish coast, no mountains, no hills.
```

### 38. `kronborg.png` – afsnit 405
```
The gate of a grand Renaissance castle with green copper spires and grey stone walls, reached by a half-collapsed bridge over a moat of black water patched with planks. Four knights in huge, bulky steel power armour painted black, the crosses on their chests scraped off, guard the gate with their visors down. a tall grown-up adult bunker dweller of about twenty-five in a blue jumpsuit with yellow stripes stands on the bridge, seen from behind. Grey sky. Completely flat Danish coast, no mountains, no hills.
```

### 39. `kasematterne.png` – afsnit 409
```
Dark, damp arched stone tunnels deep under a castle, water dripping from cracked arched ceilings held up by old wooden beams. a tall grown-up adult bunker dweller of about twenty-five in a blue jumpsuit with yellow stripes walks forward, seen from behind, lighting the way with a small green glow from a chunky wrist computer on the left forearm. Far ahead in the darkness, a faint warm candle light.
```

### 40. `holger.png` – afsnit 411
```
A low arched stone cellar lit by many candles standing on the floor, seen from the viewpoint of a visitor standing before a massive stone table. At the table sits one single figure, the only person in the picture: a huge ancient warrior twice the size of a man, a very old human man with a weathered face and pale blue eyes, an enormous long white beard, wearing rusted ancient chain mail. His long white beard has grown down into the stone table, and the stone has grown up around it. A great sword lies across his knees. He has just opened his pale blue eyes and looks down at the viewer with confused wonder. Only one old warrior, no one else.
```

### 41. `hvem-staar-med-dig.png` – afsnit 415
```
A wide flat beach in front of a Renaissance castle with green copper spires. In the castle gate stands a huge ancient warrior twice the size of a man, a very old human man with a weathered face and pale blue eyes, an enormous long white beard, wearing rusted ancient chain mail, the point of his great sword planted in the sand, shading his eyes from the sun. On the left of the beach long rows of knights in huge white steel power armour with red crosses, led by a tall woman of fifty with a long grey braid and a red cloak on a horse. On the right a huge rusty tracked 1950s-style armoured truck with a loudspeaker on its roof and a painted cartoon mole in a yellow hard hat on its side, with guards in gas masks before it. Between them stands a tall grown-up adult bunker dweller of about twenty-five in a blue jumpsuit with yellow stripes, seen from behind, looking up at the old warrior. Every person in the picture is a grown-up adult. Completely flat Danish coast, no mountains, no hills.
```

### 42. `landet-gror.png` – afsnit 416
```
A hopeful early summer morning on a wide grey ash field in front of a Renaissance castle with green copper spires by a blue sound. Hundreds of grown-up people of every kind dig, sow and water the grey soil together: fishermen in sweaters, people in blue bunker jumpsuits with yellow stripes, scarred bald old people, knights who have taken off their helmets, and two huge grey-green giants carrying water. a huge ancient warrior twice the size of a man, a very old human man with a weathered face and pale blue eyes, an enormous long white beard, wearing rusted ancient chain mail sits on a stone without his sword, watching them with a smile. In the foreground, in close-up, a single small bright green sprout rises from the grey ash. Every person in the picture is a grown-up adult. Completely flat Danish coast, no mountains, no hills.
```

### 43. `ridderkongen.png` – afsnit 417
```
A great stone hall in a Renaissance castle, cold grey light through tall windows. On a throne sits a huge ancient warrior twice the size of a man, a very old human man with a weathered face and pale blue eyes, an enormous long white beard, wearing rusted ancient chain mail, holding a sword upright, with a gleaming white steel crown. Before him knights in huge white steel power armour with red crosses kneel in long silent rows. Among them kneels a knight in new white armour, seen from behind. Stern, cold and orderly.
```

### 44. `holgers-vrede.png` – afsnit 418
```
A huge round steel bunker door torn off its hinges lies in the snow of a dark forest of tall beech trees. In the opening of the concrete bunker entrance stands a huge ancient warrior twice the size of a man, a very old human man with a weathered face and pale blue eyes, an enormous long white beard, wearing rusted ancient chain mail, his back to the viewer, a dark and terrible silhouette against the cold light from inside. In the foreground the snow is trampled, and a crowd of grown-up wasteland people with torches stands silent among the trees. No bodies visible. Grim, dark winter evening.
```

### 45. `kongen-i-bunkeren.png` – afsnit 419
```
A gloomy concrete bunker hall with flickering fluorescent lights and a faded propaganda poster of a smiling cartoon mole with brown fur, a long pointed pink snout and a yellow hard hat, waving a shovel. A gaunt man of sixty with slicked-back silver hair and a thin moustache, in a dark blue suit with a red and white sash and a row of medals, wears a golden crown and raises his arms in triumph. Beside him kneels a huge ancient warrior twice the size of a man, a very old human man with a weathered face and pale blue eyes, an enormous long white beard, wearing rusted ancient chain mail, his head bowed, too big for the low room. Rows of grown-up people in blue jumpsuits with yellow stripes clap without smiling. Oppressive and sad.
```

### 46. `den-gamle-mand-sover.png` – afsnit 420
```
A low arched stone cellar lit by a few dying candles. A massive stone table cracked down the middle. Behind it sits a lone giant old man in rusted chain mail with an enormous white beard, asleep, chin on his chest, a great sword across his knees. He is the only figure in the whole picture. Quiet, dusty and melancholy.
```
