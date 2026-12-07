// ============================================================
//  OUT OF REGAN VEST – English text
//  Lægges oven på den danske historie i story.js. Valg, kampe, ekstra og
//  varianter står i samme rækkefølge som på dansk. tjekHistorie() i
//  konsollen finder manglende tekster.
// ============================================================

window.STORY_EN = {
  titel: "Out of Regan Vest",
  undertitel: "A wasteland adventure where YOU decide",
  intro:
    "Beneath Rold Forest lies Regan Vest: the bunker where the leaders of the realm were meant to survive the atomic war. They did. So did their children. And their grandchildren.\n\n" +
    "You were born down there, in Dybhvælv Ltd.'s Shelter 13, and you have never seen the sky. But now a rumour is running through the corridors: Holger the Dane has woken in the cellar beneath Kronborg.\n\n" +
    "Roll your abilities with the dice, and find out what waits upstairs.",
  kapitler: [
    "Chapter 1 · The Door Beneath Rold Forest",
    "Chapter 2 · Aalborg",
    "Chapter 3 · Across the Water",
    "Chapter 4 · Zealand",
    "Chapter 5 · Kronborg",
  ],

  genstande: {
    "ArmPilot 3000": { navn: "ArmPilot 3000", tekst: "Dybhvælv Ltd.'s wrist computer with a green screen. It knows the time, your pulse and your name, and it says “Good morning, citizen!” every single morning." },
    "Hvælvingsdragt": { navn: "Shelter suit", tekst: "A blue jumpsuit with yellow stripes and the number 13 on the back. It has been washed four hundred times." },
    "Bodils værktøjstaske": { navn: "Bodil’s toolbag", tekst: "Bodil Ravn’s old bag of spanners, a soldering iron and a roll of duct tape. “Anything can be fixed,” she says. “Except stupidity.”" },
    "Krags forseglede brev": { navn: "Krag’s sealed letter", tekst: "A thick letter with red wax and the Regent’s seal. On the outside it says: “To His Majesty Holger the Dane. Personal.” You are not allowed to open it." },
    "Rustent jagtgevær": { navn: "Rusty hunting rifle", tekst: "A hunting rifle from the bunker’s armoury. It is older than your great-grandfather, but it works. Mostly." },
    "Algebrød": { navn: "Algae bread", tekst: "A greenish loaf from the bunker’s algae tanks. It tastes of pond and cardboard, but it fills you up." },
    "Andelens kapselpung": { navn: "The Co-op’s cap purse", tekst: "A heavy leather purse from the Co-op in Aalborg with a little ear of wheat branded into the leather. “We share equally,” said Ulla Strand." },
    "Færgebilletten": { navn: "The ferry token", tekst: "A small, worn brass token with a ferry anchor. Only the Ferry Guild’s folk have one. “Dronning Ingrid will always sail for you,” said Ole Bisgaard." },
    "Natteravnens frekvens": { navn: "The Night Raven’s frequency", tekst: "A scrap of paper from lighthouse keeper Aage with some numbers: the Night Raven’s secret frequency. “Tell him Aage sent you.”" },
    "Tomater": { navn: "Tomatoes", tekst: "A bag of tomatoes from the greenhouses on Dronning Ingrid. Red, sweet and completely free of radiation. Almost." },
    "Røget sild": { navn: "Smoked herring", tekst: "Smoked herring and lingonberry jam from Anholt. “Good for the chest and for the spirits.”" },
    "Dåse med atomkaffe": { navn: "Can of atomic coffee", tekst: "An unopened can of Atomic Coffee from 2069, “The Fastest Cup in the North”. Mads the Mole smiles on the label. It fizzes when you shake it." },
    "Radioens kaldesignal": { navn: "The radio call sign", tekst: "A scrap of cardboard with the Night Raven’s call sign in his shaky handwriting. “When you call, I will call them all.”" },
    "Jodtabletter": { navn: "Iodine tablets", tekst: "Old Gudrun’s little jar of white pills. “Against the radiation,” she said. “It comes anyway. But slower.”" },
  },

  foelgesvende: {
    "Pølse": { navn: "Sausage", tekst: "A big spotted wasteland dog with one ear. He eats everything, including things that are not food, and he is afraid of nothing except thunderstorms.", handling: "Sausage bites the enemy in the leg" },
    "Hr. Jespersen": { navn: "Mr. Jespersen", tekst: "Dybhvælv’s service robot from the Aalborg branch. Three arms, two lamps for eyes and a bowler hat welded on. Extremely polite, even when he hits.", handling: "Mr. Jespersen strikes with all three arms. “Sorry!”" },
    "Frej": { navn: "Frej", tekst: "Frej, apprentice of the Knights of the White Cross. Tall and thin in dented armour far too big for him. He has keys to everything in the Kastellet and doubts almost all of it.", handling: "Frej swings his far-too-big sword" },
    "Sigrid": { navn: "Sigrid", tekst: "Sigrid Mudfoot, smuggler from the Limfjord. Shaved head, fishhooks tattooed on her arms and a harpoon she never goes without.", handling: "Sigrid fires her harpoon" },
  },

  praestationer: {
    doeren: { titel: "The Door Opens", tekst: "Left Regan Vest through the great door." },
    himlen: { titel: "First Time Under the Sky", tekst: "Saw the sky for the first time in your life." },
    poelse: { titel: "Man’s Best Friend", tekst: "Took Sausage along on the journey." },
    rebild: { titel: "The Star-Spangled Banner", tekst: "Helped the Rebild folk." },
    gudrun: { titel: "Soup with a Burnt One", tekst: "Ate soup with Old Gudrun." },
    lakrids: { titel: "It Tasted of Liquorice", tekst: "Ate a glowing mushroom in Rold Forest." },
    jespersen: { titel: "At Your Service", tekst: "Took Mr. Jespersen along from the Dybhvælv shop." },
    sigrid: { titel: "Mudfoot", tekst: "Got Sigrid Mudfoot into the boat." },
    andelen: { titel: "Equal Shares", tekst: "Brought the seeds back to the Co-op in Aalborg." },
    grum: { titel: "Fall of the Caps", tekst: "Defeated Captain Grum on his own ship." },
    solgt: { titel: "One of the Caps", tekst: "Accepted Captain Grum’s deal." },
    spyt: { titel: "Brave, But Not Clever", tekst: "Spat in Captain Grum’s face." },
    brudt: { titel: "Torn Off", tekst: "Tore off Grum’s badge and turned on Bisse." },
    minen: { titel: "Sharp Eyes", tekst: "Spotted the mine before it was too late." },
    dieselen: { titel: "Purring Like a Cat", tekst: "Got the ferry’s old diesel running again." },
    laug: { titel: "Friend of the Guild", tekst: "Defended Dronning Ingrid and earned the ferry token." },
    aage: { titel: "The Lighthouse Keeper’s Secret", tekst: "Got the Night Raven’s secret frequency from lighthouse keeper Aage." },
    faergen: { titel: "Across the Kattegat", tekst: "Reached Sjællands Odde." },
    kaemper: { titel: "Big Karl’s Peace", tekst: "Made peace with the Risø giants without a fight." },
    rodt: { titel: "I Had Forgotten Red", tekst: "Gave Big Karl a tomato." },
    kongerne: { titel: "Among the Kings", tekst: "Slept in Roskilde Cathedral." },
    koeen: { titel: "The Last Queue", tekst: "Searched the cars on the motorway." },
    kvist: { titel: "The Night Raven’s Voice", tekst: "Found Jens Kvist in the Gladsaxe mast." },
    taleren: { titel: "Can You Hear Me, Denmark?", tekst: "Spoke on the radio to the whole country." },
    ed: { titel: "Beneath the Cross", tekst: "Swore the oath to the Order." },
    lyttede: { titel: "The Regent’s Voice", tekst: "Overheard Krag talking to the Grand Master." },
    frej: { titel: "The Apprentice", tekst: "Took Frej along from the Kastellet." },
    oeresund: { titel: "Forty Boats", tekst: "Got the Øresund folk to stand with you." },
    frafaldne: { titel: "The Black Knights", tekst: "Got the Fallen knights to stand with you." },
    holger: { titel: "He Is Awake", tekst: "Met Holger the Dane in the casemates beneath Kronborg." },
    kaldet: { titel: "Come Now, Denmark", tekst: "Called the Night Raven from Kronborg." },
    gror: { titel: "The Land Grows", tekst: "Made the land grow again." },
    ridder: { titel: "The Knight King", tekst: "Made Holger the Knight King." },
    vrede: { titel: "Holger’s Wrath", tekst: "Told Holger the truth about Krag." },
    bunker: { titel: "The King in the Bunker", tekst: "Kept your promise to Krag." },
    sover: { titel: "The Old Man Sleeps Again", tekst: "Walked away from Holger and let him sleep." },
    boelgen: { titel: "The Most Beautiful Wave", tekst: "Went out on deck in the storm." },
  },

  steder: {
    regan: "Regan Vest",
    rold: "Rold Forest",
    rebild: "Rebild Hills",
    himmerland: "Himmerland",
    aalborg: "Aalborg",
    havnen: "Grum’s ferry",
    hals: "Hals",
    kattegat: "Dronning Ingrid",
    anholt: "Anholt",
    odde: "Sjællands Odde",
    risoe: "Risø",
    roskilde: "Roskilde",
    motorvejen: "The motorway",
    gladsaxe: "The Gladsaxe mast",
    kastellet: "The Kastellet",
    strandvejen: "The coast road",
    helsingoer: "Helsingør",
    kronborg: "Kronborg",
  },

  afsnit: {
    1: {
      kapitel: "Chapter 1 · The Door Beneath Rold Forest",
      billedtekst: "Morning in Shelter 13",
      tekst:
        "“Good morning, citizen!” The ArmPilot on your wrist glows green. “The time is 06:00. Air quality is excellent. Remember: a happy citizen is a healthy citizen!”\n\n" +
        "The fluorescent tubes flicker on one by one down the corridor. From the poster above your bunk, Mads the Mole smiles at you in his yellow hard hat, holding his shovel. “Dig in with Dybhvælv!” it says. He has smiled at you every morning for as long as you can remember.\n\n" +
        "But today there is a new message on the screen: “Citizen, you are requested to report to the Regent at 07:00.” Nobody gets called to the Regent. Not unless they have done something wrong. Or unless it has something to do with the rumour.",
      valg: ["Go straight to the Regent", "Stop by Bodil in the machine room first"],
    },

    2: {
      billedtekst: "Bodil and the air purifier",
      tekst:
        "The machine room is as noisy as ever. In the middle of it all stands the air purifier, a giant of pipes and valves that has kept everyone alive for two hundred years. But today it sounds wrong. It is coughing.\n\n" +
        "Bodil Ravn peers out from behind a pipe with oil on her glasses. She taught you to use a spanner before you could read. “So he has sent for you,” she says quietly. “I knew it.”\n\n" +
        "She pulls you behind the machine, where nobody can hear you. “Listen carefully. The air purifier is dying. A year, at most. Krag knows. He has forbidden me to tell anyone.” She looks you straight in the eye. “If you get up there, find someone who can help us out. Not a king. People.”\n\n" +
        "She presses her old toolbag into your hands. “You’ll need it more than I will.”",
      valg: ["Go to the Regent"],
    },

    3: {
      billedtekst: "Regent Valdemar Krag",
      tekst:
        "The Regent’s office is the only room in the bunker with a carpet. On the wall hangs a painting of Valdemar Krag himself, and beneath the painting he sits. He is thin and grey, with a red and white sash across his chest and a row of medals nobody knows what he got for.\n\n" +
        "“Citizen.” He smiles without showing his teeth. “No doubt you have heard the rumour. Holger the Dane has woken beneath Kronborg. Denmark’s greatest hero, awake, in Denmark’s greatest need.” He presses his fingertips together. “The realm needs him. And he needs a king to serve. You are to find him and bring him home to Regan Vest.”\n\n" +
        "“Why me?” you ask.\n\n" +
        "“Because you are brave,” says Krag. It sounds as if he has practised it.",
      ekstra: [
        "Behind him the air vent in the ceiling coughs. Krag hears it too. For a moment his smile stands perfectly still.",
      ],
      valg: ["Promise to bring Holger home", "Ask him about the air purifier"],
    },

    4: {
      tekst:
        "“I promise,” you say.\n\n" +
        "“Splendid.” Krag stands and hands you a thick letter with red wax and his seal. “Give this to Holger. Only to him. You will not open it.” He lays a cold hand on your shoulder. “All of Shelter 13 is counting on you. If you fail, you fail us all.”\n\n" +
        "Two guards escort you out. Neither of them says a word.",
      valg: ["Head for the great door"],
    },

    5: {
      tekst:
        "“And the air purifier?” you ask. “How long do we have?”\n\n" +
        "The room goes very quiet. Krag does not look angry. He looks afraid, and that is worse. Then he smooths his sash.\n\n" +
        "“Whoever says such things out loud goes up the stairs without a suit,” he says calmly. “Do we understand each other?” He hands you a thick letter with red wax. “Give this to Holger. Promise me you will bring him home. Say it.”\n\n" +
        "The guards by the door have put their hands on their batons. You say it.",
      valg: ["Head for the great door"],
    },

    6: {
      billedtekst: "The great door",
      tekst:
        "The door is round like a cogwheel and as big as a house, with a yellow 13 painted in the middle. Nobody has opened it since you were born.\n\n" +
        "An old guard hands you a hunting rifle from the armoury and a loaf from the algae tanks. “Shoot first and ask questions later,” he says. “That’s what my grandfather said. He never went up there.”\n\n" +
        "Sirens wail. Yellow lamps spin. With a roar of old metal the door rolls aside, and a smell you do not know drifts in: earth, rain and something rotten. Behind you half the bunker stands watching. Ahead of you there is light.",
      ekstra: [
        "Right at the back you see Bodil. She raises her spanner in salute.",
      ],
      valg: ["Step out into the light"],
    },

    7: {
      billedtekst: "Rold Forest",
      tekst:
        "The sky is the biggest thing you have ever seen. It is yellow like old paper, and it goes on and on. You have to grab a tree root so you don’t fall over.\n\n" +
        "Rold Forest stands all around you, but not like in the pictures in your schoolbooks. The trees are grey and gnarled, and the leaves grow in clusters like hands. Between the roots grow mushrooms as big as umbrellas, glowing faintly blue. The ArmPilot ticks. “Radiation: slightly elevated. Remember to smile, citizen!”\n\n" +
        "Behind you the door slides shut with a bang. Somewhere in the forest a dog is whining. To the north runs an old road, and to the west smoke rises behind the hills.",
      valg: ["Follow the old road north", "Go towards the sound of the dog", "Head for the smoke behind the hills", "Taste one of the glowing mushrooms"],
    },

    8: {
      tekst:
        "The road is full of holes, and along it stand old atomic cars, round and rusty, with trees growing up through the windscreens. On a billboard Mads the Mole is still smiling. Someone has painted fangs on him.\n\n" +
        "Then the ground moves. The tarmac bulges, and out of a hole crawls a mole as big as a pig. Its skin is pink and naked, its claws are as long as knives, and it is clearly hungry.\n\n" +
        "It is the first time you have seen a mole without a hard hat, you think. And this one is not smiling.",
      kamp: ["Giant mole"],
      flygt: "Run into the forest",
      valg: ["Follow the road on north", "Head for the smoke behind the hills"],
    },

    9: {
      billedtekst: "The dog in the trap",
      tekst:
        "The sound comes from a clearing. A dog lies there, big and spotted, with only one ear. His hind leg is caught in a rusty iron trap, and the ground around him is churned up. He has been fighting it for a long time.\n\n" +
        "When he sees you, he stops whining. He does not growl. He just looks at you, as if to say: Well? What’s it going to be?",
      valg: ["Try to open the trap carefully", "Give him your algae bread first", "Leave him and go back to the road"],
    },

    10: {
      billedtekst: "The Rebild folk beneath the star-spangled banner",
      tekst:
        "Behind the hills lies a little town of tin shacks and old caravans. On the highest hill a huge flag flutters, faded and patched, with stripes and little stars. People stand beneath it singing a song they don’t quite know the words to.\n\n" +
        "An old woman with a walking stick comes to meet you. “Mother Inger,” she says. “We are the Rebild folk. We have always held a party under the flag in summer. Nobody knows why. You just do.” She looks at your blue suit. “But this year there will be no party. The water pump is broken, and tomorrow the Black Caps are coming for their payment. We have nothing to give them.”",
      valg: ["Repair the water pump with Bodil’s tools", "Stay and keep watch until the raiders come", "Talk to the raiders when they come", "Wish them luck and move on"],
    },

    11: {
      billedtekst: "The radio on the heath",
      tekst:
        "The heath stretches out before you, brown and purple, with masts and ruins here and there. Suddenly the ArmPilot crackles. A hoarse, warm voice comes through the hiss.\n\n" +
        "“Good evening, Denmark, or what’s left of you! This is the Night Raven on Radio Free Denmark. I repeat: Holger the Dane has woken beneath Kronborg. People have seen lights in the cellar. People have heard him sing. And now a little song from back when we had summers …”\n\n" +
        "An old hit with violins and a cheerful voice fills the heath. Far to the west the sky turns yellow and thick. A storm is coming. By the road stands an old petrol station with a sign that still says ATOMIC PETROL.",
      ekstra: [
        "Sausage tilts his head and howls along with the song. Off-key.",
      ],
      valg: ["Take shelter in the petrol station", "Keep walking through the night"],
    },

    12: {
      tekst:
        "The trap opens with a click. The dog pulls his leg free, licks it once and stands up. He shakes himself so dirt and leaves fly, and then he sits down beside you, as if he had always sat there.\n\n" +
        "On his rope collar hangs a little tin tag. It says PØLSE. Sausage. Somebody called him that once. Now he has chosen you.",
      valg: ["Head for the smoke behind the hills", "Follow the old road north"],
    },

    13: {
      tekst:
        "The trap snaps half shut again, and the dog bites your hand. Not hard. Just enough for you to know he could have done it harder. With blood on your fingers you finally get the trap open.\n\n" +
        "The dog licks his leg and then your hand. Like an apology. On his rope collar hangs a tin tag that says PØLSE. Sausage. When you walk on, he follows.",
      valg: ["Head for the smoke behind the hills", "Follow the old road north"],
    },

    14: {
      tekst:
        "The pump is an old Dybhvælv model, with exactly the same valves as the ones in the machine room back home. With Bodil’s tools and half a roll of duct tape you get it to cough, splutter and finally pump. Clear water runs into the bucket.\n\n" +
        "The Rebild folk cheer. The children dance around the pump and splash each other. When the Black Caps arrive the next morning, the whole town stands ready with shovels and pipes, and the raiders turn around without a word.\n\n" +
        "Mother Inger squeezes your hand. “When you need us, send word to Rebild. We will come.”",
      valg: ["Say goodbye and head north"],
    },

    15: {
      tekst:
        "The Black Caps come at dawn: two men on a rusty motorbike with a sidecar full of empty sacks. They wear leather waistcoats with bottle caps sewn on, and one of them has a chain wrapped around his hand.\n\n" +
        "“Payment,” he says. Then he notices you. “And what kind of blue bird are you?”",
      kamp: ["Raider with a chain", "Raider with a knife"],
      flygt: "Run out onto the heath",
      valg: ["Go back to the Rebild folk"],
    },

    16: {
      tekst:
        "When it is over, the Rebild folk come out of the church cellar, where they have hidden the children. Nobody has been hurt. Mother Inger looks at the raiders’ motorbike and nods slowly.\n\n" +
        "“They will come back,” she says. “But now they know we are not alone.” She tells you that the gang has its chief in Aalborg: Captain Grum. “He has heard about the giant beneath Kronborg too. He wants to sell him. To anyone.”\n\n" +
        "She squeezes your hand. “When you need us, send word to Rebild. We will come.”",
      valg: ["Say goodbye and head north"],
    },

    17: {
      billedtekst: "Old Gudrun at the petrol station",
      tekst:
        "Inside the petrol station a small fire burns in an oil barrel. A pot hangs over the fire, and by the pot sits an old woman. Or something that was once an old woman. Her skin is brown and wrinkled like parchment, and she has no hair. She is one of the Burnt.\n\n" +
        "“Come on in, little shelter,” she says hoarsely. “Gudrun doesn’t bite. It’s the storm that bites.” She stirs the pot. “There’s soup. Rat and nettles. It tastes better than it sounds.”\n\n" +
        "Outside the windows the sky turns black and yellow.",
      valg: ["Sit down and eat with her", "Carefully ask her what she knows about the road", "Throw her out. You don’t trust her"],
    },

    18: {
      tekst:
        "The storm comes like a yellow wall. Sand and ash whirl so you cannot see your own hand, and the ArmPilot ticks faster and faster. “Radiation: elevated. Citizen, seek shelter! Remember to smile!”\n\n" +
        "You walk with your arm across your face for what feels like hours. Your throat burns and your eyes stream. In the end you collapse behind an overturned lorry and wait while the world howls.",
      ekstra: [
        "Sausage crawls right up against you and lies across your legs. He is shaking. So are you. But there are two of you.",
      ],
      valg: ["Move on when the storm dies down"],
    },

    19: {
      billedtekst: "Aalborg at dawn",
      tekst:
        "At dawn you stand on a hill and see Aalborg for the first time. The city lies half in ruins along the Limfjord, and the water glows faintly green. Smoke rises from a hundred chimneys. People live down there. Lots of them.\n\n" +
        "Then the ArmPilot beeps, and Krag’s voice comes through, thin and crackling. “Citizen. Report. Where are you? Remember your promise. Shelter 13 is waiting.” The connection dies.\n\n" +
        "Behind you lie Rold Forest and the door you had never seen from the outside until yesterday. Ahead of you lies the rest of Denmark.",
      ekstra: [
        "Far to the south you see a small fire on top of the Rebild Hills. Mother Inger said they would light it for you.",
        "You think of the air purifier, coughing. A year, Bodil said. At most.",
        "Sausage barks once at the city. As if to say: Here we come.",
      ],
      slutnavn: "Under an Open Sky",
      fortsaet: "Continue to chapter 2: Aalborg",
    },

    20: {
      tekst:
        "The mushroom is soft and cool and glows blue in your hand. You take a bite. It tastes of liquorice.\n\n" +
        "Then the trees begin to sing. The sky turns purple, then green, and Mads the Mole comes walking between the trunks, waving his shovel. “Dig in,” he says kindly. That sounds like a good idea to you.\n\n" +
        "The Rebild folk find you three days later under a giant mushroom, with a big smile on your face.",
      slutnavn: "It Tasted of Liquorice",
    },

    21: {
      tekst:
        "The soup is hot, and it really does taste better than it sounds. Gudrun watches you eat and smiles with her wrinkled mouth.\n\n" +
        "“I was sitting in a cherry tree when the bombs fell,” she says. “That’s nearly two hundred and twenty years ago now.” She shrugs. “People hate us because we don’t die. But it’s not something we chose.”\n\n" +
        "When the storm has passed, she gives you a little jar of white pills. “Against the radiation. And watch out for Captain Grum in Aalborg. He pays well for anything that can be sold. People too.”",
      ekstra: [
        "Sausage gets the rest of the soup, and afterwards he lays his head in Gudrun’s lap. She strokes him for a long time.",
      ],
      valg: ["Thank her and head for Aalborg"],
    },

    22: {
      tekst:
        "“Out,” you say, raising the rifle.\n\n" +
        "Gudrun looks at you for a moment. Then she slowly gets up, takes her blanket and walks out into the storm without a word. She leaves the pot behind.\n\n" +
        "You eat her soup alone while the storm howls. It is good. The ArmPilot beeps: “Citizen showed determination. Well done!” The next morning you see her footprints in the ash. They lead west and disappear.",
      valg: ["Head for Aalborg"],
    },

    101: {
      kapitel: "Chapter 2 · Aalborg",
      billedtekst: "The market in Jomfru Ane Gade",
      tekst:
        "Jomfru Ane Gade was once the noisiest street in Denmark. It still is. Between the soot-black gables stand stalls of corrugated tin, selling everything: rusty screws, dried rats, old books, boiled fjord water and something called “meat”.\n\n" +
        "People stare at your blue suit. A trader with three fingers on one hand shouts: “Shelter kid! I’ll give you five caps for the suit. Six if you’re still in it!” Everyone laughs.\n\n" +
        "Everywhere there are posters of a man with a shaved head and a necklace of bottle caps. Beneath him a big black bottle cap has been painted. He looks as if he owns the city. Maybe he does.\n\n" +
        "A woman at a water stall gives you free advice: the Co-op in the old distillery hands out clean water. The harbour belongs to the Black Caps. And at the end of the street there is an old Dybhvælv shop that nobody dares enter, because “something in there still talks”.",
      ekstra: [
        "A man in a patched jacket spots you and raises his hand. “You’re the one from Rebild, aren’t you? Mother Inger told us about you. Look after yourself here.”",
        "Sausage steals a dried rat from a stall before anyone notices. You pretend you didn’t see a thing.",
      ],
      valg: ["Go to the Co-op in the distillery", "Go down to the harbour", "Go into the old Dybhvælv shop"],
    },

    102: {
      billedtekst: "Mr. Jespersen in the Dybhvælv shop",
      tekst:
        "The shop is dark and dusty. Models of shelters stand on the shelves, and a cardboard Mads the Mole welcomes you with his shovel. Something has chewed half his face away.\n\n" +
        "Then two round lamps light up behind the counter. A robot of shiny chrome hovers forward on a single little jet. It has three arms, and on top sits a bowler hat that has been welded on.\n\n" +
        "“Welcome to Dybhvælv Ltd., Aalborg branch! Jespersen is the name, at your service.” It looks at your suit, and its lamps blink. “A customer from Shelter 13! At last! I have been waiting for two hundred and nineteen years. How satisfied are you with your shelter?”\n\n" +
        "It pauses. “My hip creaks, I’m afraid. And the director asked me to stay here until he comes back from lunch.”",
      valg: ["Fix his creaking hip with Bodil’s tools", "Convince him the director is not coming back", "Say goodbye and go back to the market"],
    },

    103: {
      billedtekst: "The Co-op in the distillery",
      tekst:
        "The old distillery stands by the fjord, steam pouring out of every window. Inside are the great copper stills where they once made aquavit. Now they boil fjord water clean.\n\n" +
        "“We used to make schnapps. Now we make water. It’s not quite as much fun, but you live longer on it.” The woman saying this wears an apron with many pockets and glasses on a chain. “Ulla Strand. I chair the Co-op. Here we share everything equally: water, work and seeds.”\n\n" +
        "Her face turns serious. “Or we did. A week ago Captain Grum took our seed crates. Everything we have gathered in forty years: grain, potatoes, peas. He has them on his ship in the harbour and wants half our water to give them back. Without seeds there is no future. Only water.”",
      ekstra: [
        "You think of Bodil and the two hundred citizens in Regan Vest. If they are ever to come up and live up here, something has to grow.",
      ],
      valg: ["Promise to get the seeds back", "Ask how to travel on east"],
    },

    104: {
      billedtekst: "Sigrid Mudfoot on the Eelpout",
      tekst:
        "The harbour is a forest of rusty cranes and sunken ships. The fjord water glows faintly green between the piles. In the middle of it all lies Captain Grum’s ship: an old car ferry with cannons made from sewer pipes and a giant black bottle cap painted on the funnel.\n\n" +
        "By a small flat boat called the Eelpout sits a woman gutting fish. She has a shaved head, fishhooks tattooed on her arms and a harpoon beside her. “Sigrid Mudfoot,” she says without looking up. “And no, I don’t sail for Grum.”\n\n" +
        "When you tell her you are heading east, she nods towards the ferry. “Grum took a part of my engine. Every boat that wants out of the fjord has to pay him. But I know every hole in his ship.” She smiles crookedly. “If you want to go in and steal, I’ll come. If you just want a ride, that’s three caps. I doubt you’ve got more.”",
      ekstra: [
        "Sigrid looks at Mr. Jespersen. “Can that thing swim?” “I’m afraid not, madam,” says Jespersen. “But I sink with great dignity.”",
      ],
      valg: ["Steal from Grum together with Sigrid", "Pay her three caps to sail you to Hals", "Go aboard the ferry and talk to Grum yourself"],
    },

    105: {
      tekst:
        "Mr. Jespersen’s lamps light up. “Oh, how very kind of you.” He hovers a full lap around you, so his hat nearly falls off. “I have decided the director will have to find someone else. From today I am your personal service robot. Free of charge. That is a first in the company’s history.”\n\n" +
        "He brushes dust off your shoulder with one arm, finds an old Dybhvælv brochure with another and opens the door with the third. “Where are we going?”",
      ekstra: [
        "Sausage sniffs the robot and lifts his leg. Mr. Jespersen pretends not to notice. “What a charming dog.”",
      ],
      valg: ["Go to the Co-op in the distillery", "Go down to the harbour"],
    },

    106: {
      tekst:
        "“That is very kindly said,” says Mr. Jespersen. “But a Dybhvælv robot does not leave its post. The director will surely be back shortly.” He points one arm at the clock on the wall. It stopped at 14:12, two hundred and nineteen years ago.\n\n" +
        "“If you would like to buy a shelter, you are always welcome back,” he says. His lamps follow you all the way out.",
      valg: ["Go to the Co-op in the distillery", "Go down to the harbour"],
    },

    107: {
      tekst:
        "At midnight you sneak down to the harbour. Grum’s ferry lies dark, with just a few lanterns swaying on deck. The guards sit playing dice for caps. You climb up an anchor chain slick with algae.",
      ekstra: [
        "Mr. Jespersen hovers silently beside you, holding his hat with one hand.",
        "Sausage waits on the quay. He does not look happy about it.",
      ],
      valg: ["Sneak past the guards"],
    },

    108: {
      tekst:
        "Sigrid shoves the harpoon into her belt. “Then we do it tonight.”\n\n" +
        "At midnight she paddles the Eelpout silently in under the ferry’s belly. There is an old car ramp that won’t close all the way. “Grum never got it fixed,” she whispers. “He’s better at stealing than at screwing things together.” You crawl into the darkness between rusty tyres and barrels.",
      valg: ["Follow Sigrid down into the hold"],
    },

    109: {
      billedtekst: "Captain Grum on his throne",
      tekst:
        "The guards let you go up. They grin as if they know something you don’t. At the top of the ferry, in the old cabin, Captain Grum sits on a throne of car seats. He is enormous, with a shaved head, shoulder pads made from car parts and a necklace of bottle caps that rattles when he breathes.\n\n" +
        "“The shelter kid,” he says. “The whole town is talking about you. You’re going to Kronborg to fetch the giant.” He leans forward. “I want him too. Do you know what someone like that is worth? The knights in Copenhagen pay in gold. The man in the bunker probably pays even more.”\n\n" +
        "He holds out a hand as big as a shovel. “So here’s the deal: you show my boys the way, and I sail you to Hals. And when we’ve got him, you get twenty caps. That’s more than you’ve seen in your whole life.”",
      ekstra: [
        "For a moment you think twenty caps could buy a lot. But not new air for Regan Vest.",
      ],
      valg: ["Accept the deal", "Say no and try to get away", "Bluff: say the Knights of the White Cross are waiting for you", "Spit in his face"],
    },

    110: {
      tekst:
        "You take his hand. It is warm and damp. “Sensible,” says Grum. “I knew you were one of the ones who survive.”\n\n" +
        "He gives you a leather waistcoat with caps sewn on and a black badge to put on your suit. Two of his people, a thin man called Bisse and a big silent woman, are to go with you all the way. “For your own safety,” says Grum, and laughs.\n\n" +
        "The next morning you sail out of Aalborg on one of Grum’s boats. On the quay Ulla Strand from the Co-op stands watching you go. She says nothing.",
      valg: ["Sail out along the Limfjord"],
    },

    111: {
      tekst:
        "“There’s one!” A guard spots you, and a moment later he stands in front of you with a club made from a steering column. He is bigger than you, and he smiles with far too few teeth.",
      kamp: ["Grum’s bodyguard"],
      flygt: "Jump over the rail into the fjord",
      valg: ["Run down into the hold", "Jump into the fjord before more of them come"],
    },

    112: {
      tekst:
        "“The Knights of the White Cross are waiting for me in Hals,” you say calmly. “The Grand Master herself. She knows where I am.”\n\n" +
        "It is a lie, but Grum doesn’t know that. He looks at you for a long time. Then he laughs loudly and slaps his thighs. “The knights! Then you’d better run, little shelter. I don’t want to fight them. Not yet.”\n\n" +
        "The guards take you down again. On the way you glimpse the hold through a hatch: seed crates with the Co-op’s mark, stacked between barrels. And behind a grate sit people with chains around their ankles.",
      valg: ["Tell Sigrid what you saw", "Go to the Co-op and tell them"],
    },

    113: {
      tekst:
        "The fjord water is cold and tastes of oil and metal. It glows green around you, and the ArmPilot beeps furiously. “Radiation: elevated! Citizen, leave the water!”\n\n" +
        "You swim until you can’t any more, and crawl up onto a rusty quay far from the ferry. You lie there coughing for a long time.",
      ekstra: [
        "Sigrid hauls you the last few metres with the harpoon line. “You swim like a stone,” she says. “But at least you float.”",
      ],
      valg: ["Go back to the harbour"],
    },

    114: {
      tekst:
        "Sigrid counts the caps twice and puts them in her pocket. “Then we sail. Grum’s guards sleep at night. Mostly.”\n\n" +
        "The Eelpout glides away from the quay in the dark. Behind you lies Aalborg with its fires and its noise. You never made it to the Co-op, and Grum’s ship is still full of everything he has stolen.",
      valg: ["Sail out along the Limfjord"],
    },

    115: {
      billedtekst: "The hold",
      tekst:
        "The hold stinks of oil and fish. Between the barrels stand the Co-op’s seed crates, marked with a little ear of wheat. And behind a grate in the corner sit four people with chains on their ankles: two fishermen, an old man and a young woman with a scar over one eye. They look at you without a word.\n\n" +
        "“Grum is selling us in Hals,” whispers one of the fishermen. “To anyone who can use a pair of hands.”\n\n" +
        "The key to the grate hangs on a hook by the stairs. Upstairs you can hear the guards.",
      ekstra: [
        "Mr. Jespersen looks at the chains, and his lamps go very small. “That is not good customer service,” he says quietly.",
        "Sigrid finds her engine part in a crate and tucks it under her arm. “Now we just need to get out.”",
      ],
      valg: ["Free the prisoners", "Take the seeds and slip away quietly"],
    },

    116: {
      tekst:
        "The key creaks in the lock, and a guard comes running down the stairs. Behind you the prisoners shake off their chains and grab whatever they can find: an oar, a chain, an empty bottle.",
      kamp: ["Guard with a club"],
      valg: ["Go up and find Grum", "Take the seeds and flee with the prisoners"],
    },

    117: {
      tekst:
        "Grum stands at the top of the stairs with a sawn-off shotgun in his hand and the cap necklace rattling around his neck. “You’re stealing from me,” he says. “On my own boat.” He tosses the shotgun aside. “I want to do this with my hands.”",
      kamp: ["Captain Grum"],
      flygt: "Jump into the fjord",
      valg: ["Go after him"],
    },

    118: {
      tekst:
        "You drag the seed crates up the car ramp and out onto the quay in the dark. Behind you the alarm starts wailing on the ferry, but by the time Grum’s people reach the deck, you are already gone between the warehouses.",
      ekstra: [
        "The prisoners run off into the night, each their own way. The young woman with the scar turns and nods to you before she disappears.",
      ],
      valg: ["Bring the seeds back to the Co-op"],
    },

    119: {
      tekst:
        "Ulla Strand opens the first seed crate and stands there with her hands full of grain. She says nothing for a long time. Then she rings an old ship’s bell, and the whole Co-op comes running.\n\n" +
        "There is a party in the distillery with boiled water and fried eel. Ulla presses a heavy leather purse into your hand. “That’s the Co-op’s share. We share equally, and you have done your work.” She looks you in the eye. “And when Holger calls, the Co-op will come. We have seed enough for a whole country.”",
      ekstra: [
        "Sigrid fits the engine part into the Eelpout that same night. “Then the way to Hals is clear,” she says. “And I’ll sail for free. Just this once.”",
      ],
      valg: ["Sail out along the Limfjord towards Hals"],
    },

    120: {
      billedtekst: "The Limfjord at night",
      tekst:
        "The Limfjord is wide and still and glows green beneath the boat. On the banks lie sunken houses with only their roofs above the water, and once you see something big glide past beneath the surface. It doesn’t touch the boat. This time.\n\n" +
        "The ArmPilot crackles, and the Night Raven is back: “… and the rumours say the Knights of the White Cross have marched north from Copenhagen. They want the giant too. Denmark, you know what that means: when the knights want something, they get it. And now a little song about love …”",
      varianter: [
        "Grum’s boat chugs out along the Limfjord, the fjord water glowing green beneath it. Bisse sits in the bow polishing his knife, and the big woman keeps her eyes on you the whole time. You are not a prisoner. Not quite.\n\nThe ArmPilot crackles, and the Night Raven is back: “… and the rumours say the Knights of the White Cross have marched north from Copenhagen. They want the giant too.” Bisse spits in the water. “The knights,” he says. “We’ll deal with them.”",
      ],
      ekstra: [
        "Sigrid steers with one hand and hums along with the radio. She knows all the words.",
        "Sausage lies in the bottom of the boat with his head on your feet. He does not like water.",
      ],
      valg: ["Sail on towards Hals"],
    },

    121: {
      billedtekst: "Hals and the Kattegat",
      tekst:
        "At dawn the boat slides out of the fjord at Hals, and then there is no more land. The Kattegat lies before you, grey and endless, with the sky hanging low over it. You have never seen so much water. You had not believed there was so much of anything.\n\n" +
        "Out in the grey a ferry’s light is blinking. It is big and old and patched with tin, and it still sails. On its side you can just make out a name: Dronning Ingrid.\n\n" +
        "Somewhere out there, on the other side, lies Zealand. And Kronborg.",
      ekstra: [
        "Behind you, far up the fjord, you see the smoke from the distillery. It rises straight up in the still air.",
        "Bisse pats you on the shoulder. “This is where we cross. Grum’s waiting for good news.”",
        "“How very lovely,” says Mr. Jespersen, raising his hat to the sea.",
      ],
      slutnavn: "Out of the Fjord",
      fortsaet: "Continue to chapter 3: Across the Water",
    },

    122: {
      tekst:
        "You spit. It hits Grum right on the nose.\n\n" +
        "The cabin goes completely silent. Then Grum slowly wipes his face and smiles. “Brave,” he says. “But not clever.”\n\n" +
        "His people tie a chain of bottle caps around your ankles, thousands of them, and over the side you go. The last thing you see is the green light of the Limfjord closing over you.",
      slutnavn: "The Bottom of the Caps",
    },

    123: {
      tekst:
        "Grum is big and strong, but he is used to people lying down when he comes. When you hit him the third time, he staggers back against the rail. The cap necklace flies off and scatters across the whole deck like ringing rain.\n\n" +
        "“This isn’t over, shelter!” he roars. Then he jumps overboard. You see his shaved head vanish into the green water and come up again far out, heading for the other shore.\n\n" +
        "His people look at you. Then they look at the caps on the deck. Then they start picking them up and running.",
      valg: ["Take the seeds and go ashore"],
    },

    201: {
      kapitel: "Chapter 3 · Across the Water",
      billedtekst: "Dronning Ingrid docks at Hals",
      tekst:
        "The ferry docks at Hals with a crash that makes the whole pier shake. Dronning Ingrid is as big as a town and patched with so many sheets of tin that she looks like a quilt. Chickens wander between the stalls on the car deck, and up on the sun deck stand greenhouses made from old windscreens.\n\n" +
        "An old man with a white beard, a pipe and a cap comes down the gangway. “Ole Bisgaard, skipper,” he says. “Dronning Ingrid has crossed the Kattegat every week for two hundred years. We have never skipped a crossing. Not one.”\n\n" +
        "He looks you up and down. “We don’t take caps. The Guild sails for those who contribute. If you can work, you can come.”",
      varianter: [
        "The ferry docks at Hals with a crash that makes the whole pier shake. Dronning Ingrid is as big as a town and patched with so many sheets of tin that she looks like a quilt.\n\nAn old man with a white beard and a pipe comes down the gangway. He notices Grum’s black badge on your suit, and Bisse and the big silent woman behind you, and he stops.\n\n“Ole Bisgaard, skipper,” he says coldly. “The Guild sails for those who contribute. Grum’s people don’t contribute. They take.” Bisse smiles and rests his hand on his knife.",
      ],
      valg: ["Say you would like to work for your passage", "Let Bisse talk to the skipper", "Tear off Grum’s badge and turn on Bisse"],
    },

    202: {
      billedtekst: "Life aboard Dronning Ingrid",
      tekst:
        "Dronning Ingrid is not just a ferry. She is a whole village that sails. People live in the old lorries on the car deck, and there is a laundry, a smithy, a school in the old cafeteria and a man who plays the accordion for the seagulls.\n\n" +
        "“Everyone works,” says Bisgaard. “The children learn to read, the old folk mend nets, and the rest of us keep her afloat.” He pats the rail as if the ferry were an old horse. “What can you do?”",
      ekstra: [
        "Bisgaard looks at Grum’s badge lying torn on the deck. “We sail with those who choose right in the end,” he says. “Even if they took their time about it.”",
        "Mr. Jespersen has already started polishing the brass on the stairs. Nobody asked him to.",
      ],
      valg: ["Help out in the engine room", "Help out in the greenhouses on the sun deck", "Keep lookout on the bridge"],
    },

    203: {
      tekst:
        "Bisse walks right up to Bisgaard and puts the knife to his throat. It happens so fast nobody has time to say anything. “We’re coming along,” says Bisse pleasantly. “And we sail for free. Otherwise you won’t be sailing anywhere ever again.”\n\n" +
        "Bisgaard does not tremble. He just looks at you over Bisse’s shoulder, for a long time. Then he nods to his people. “Let them aboard.”\n\n" +
        "For the whole crossing the Guild folk give you a wide berth, as if you were a disease. The children are kept indoors. Nobody says a word to you. At Anholt the ferry docks to take on water and fish.",
      valg: ["Go ashore on Anholt"],
    },

    204: {
      tekst:
        "You tear the black badge off your suit and throw it at Bisse’s feet. “I’m done with Grum,” you say.\n\n" +
        "Bisse looks at the badge and then at you. “Grum will be sad,” he says, drawing his knife. Behind him the big woman clenches her fists.",
      kamp: ["Bisse", "The silent woman"],
      valg: ["Go aboard and offer to work for your passage"],
    },

    205: {
      tekst:
        "The engine room is hot and loud. The great diesel is older than Regan Vest, and it coughs exactly like the air purifier back home. A chief engineer with soot on his face looks at you. “Shelter folk, eh? Then you know something about old machines. She’s losing power, and I can’t work out why.”",
      ekstra: [
        "Mr. Jespersen hovers over to the engine and listens. “Fuel filter number three,” he says. “The same sound as the Dybhvælv generator, model 1961. An excellent model.”",
      ],
      valg: ["Take the filters apart with Bodil’s tools", "Let Mr. Jespersen show the way", "Try your luck"],
    },

    206: {
      billedtekst: "The greenhouses on the sun deck",
      tekst:
        "Up on the sun deck stand greenhouses built from old car windows, and inside them tomatoes grow in tyres and potatoes in barrels. It is the greenest place you have ever seen in your life.\n\n" +
        "The gardener is called Lis. She is young, with dirt under her nails and a pencil behind her ear. “Anything can grow if you give it time,” she says. “Even here.” While you weed, she tells you the latest news from Zealand: “The knights have taken the harbour at Sjællands Odde. They search everyone who comes ashore. They’re looking for someone.”\n\n" +
        "When you are done, she fills a bag with tomatoes for you.",
      ekstra: [
        "When you tell her about the Co-op’s seeds, her eyes light up. “If you ever need someone who can make them grow, just say the word.”",
      ],
      valg: ["Go down on deck when it gets dark"],
    },

    207: {
      tekst:
        "From the bridge you can see across the whole Kattegat. The waves are grey and heavy, and a single gull follows the ferry. The mate hands you an old pair of binoculars. “Keep an eye on the water ahead. There are still mines from the war. They come up after a storm.”\n\n" +
        "For hours you see nothing but waves. Then something glints. A round, rusty ball with spikes bobs in the water, right ahead of the bow.",
      valg: ["Shout and point"],
    },

    208: {
      tekst:
        "“Mine to starboard!” The mate throws the wheel round, and the great ferry turns slowly, slowly. The mine slides past so close you can see the rust on its spikes.\n\n" +
        "Bisgaard comes up to the bridge and looks at you. Then he takes his pipe out of his mouth. “Well spotted, shelter. Very well spotted.”",
      valg: ["Stay on the bridge until it gets dark"],
    },

    209: {
      tekst:
        "It takes all afternoon. But when you screw the last filter into place, the diesel takes a deep breath and starts purring like a cat. The whole ferry shudders with joy.\n\n" +
        "The chief engineer slaps you on the shoulder so hard you nearly fall over. “She hasn’t sounded like that in twenty years!” He gives you a bottle of something that smells like engine oil and tastes worse. “It’s tradition.”",
      valg: ["Go up on deck when it gets dark"],
    },

    210: {
      tekst:
        "It goes wrong. Something bursts in a cloud of steam and oil, and you burn yourself on a pipe. It hurts, and everyone is looking at you.\n\n" +
        "But the ferry sails on. Dronning Ingrid always does. “Happens to all of us,” says Bisgaard, handing you a rag. “The first time.”",
      valg: ["Go up on deck when it gets dark"],
    },

    211: {
      billedtekst: "The Caps attack the ferry",
      tekst:
        "The night is still, and the stars are out. It is the first time you have seen stars. You stand at the rail and cannot stop looking.\n\n" +
        "Then ten lanterns light up at once out in the darkness. Boats. Many boats, with black bottle caps painted on their sails. In the bow of the first stands a giant with a shaved head. It is Captain Grum.\n\n" +
        "“Shelter!” he bellows across the water. “You’ve got something that’s mine! And that ferry owes me two hundred years of tolls!” The alarm bell rings, and the Guild folk run to the rail with harpoons, hooks and pots of boiling tar.",
      ekstra: [
        "One of the fishermen from Grum’s hold is suddenly standing beside you with an oar. “I told you we’d pay you back,” he says.",
      ],
      valg: ["Defend the ferry at the rail", "Shoot a hole in Grum’s fuel barrels with Sigrid’s harpoon", "Hide in the hold"],
    },

    212: {
      tekst:
        "The boarding hooks bite into the rail, and the raiders climb up with knives between their teeth. All around you the Guild folk fight with everything they have.",
      kamp: ["Raider with a boarding hook", "Raider with an axe"],
      flygt: "Run down into the hold",
      valg: ["Look for Grum"],
    },

    213: {
      tekst:
        "Sigrid throws you the harpoon. “The big barrel aft. That’s his fuel!” You take aim as the boats come closer, and pull the trigger.\n\n" +
        "The harpoon hits. At first nothing happens. Then Grum’s boat goes up in a huge orange light, and raiders leap into the water on all sides. The other boats turn and flee into the dark.",
      ekstra: [
        "Sigrid laughs out loud. “That was a shot skippers will be talking about for a hundred years!”",
      ],
      valg: ["Look for Grum in the water"],
    },

    214: {
      tekst:
        "You crawl down between the lorries and listen to the fight above you. Shouts, shots and something falling into the water. It goes on for a long time.\n\n" +
        "When you come up again, Grum’s boats are gone. The Guild folk lie on the deck being bandaged. Two of the Guild’s fishermen are dead. Bisgaard stands at the rail looking out over the water. He does not turn around when you come. For the rest of the trip nobody speaks to you.",
      valg: ["Go ashore on Anholt"],
    },

    215: {
      tekst:
        "Grum’s boats flee into the night. Far out you see him swimming towards one of them, roaring curses nobody can hear.\n\n" +
        "Bisgaard comes over to you with soot in his beard. He takes something from his pocket and puts it in your hand: a small, worn brass token with a ferry anchor on it. “Only Guild folk have one of these,” he says. “It means Dronning Ingrid will always sail for you. Wherever you need to go.”\n\n" +
        "Behind him stands the whole Guild. One by one they nod to you.",
      valg: ["Go ashore on Anholt when the ferry docks"],
    },

    216: {
      billedtekst: "Anholt",
      tekst:
        "Anholt is a little island of sand and heather in the middle of the Kattegat. There are no ruins here, only small driftwood houses and a big white lighthouse that still shines every night. The islanders come down to the pier with baskets of fish and eels to trade.\n\n" +
        "The ferry stays for a day to take on water. Up in the lighthouse a light is blinking, even though it is the middle of the day. One long, two short. As if someone were sending signals.",
      ekstra: [
        "Bisse sits on the pier polishing his knife. He is keeping an eye on you, but he is lazy, and he doesn’t like stairs.",
      ],
      valg: ["Climb up the lighthouse", "Trade for supplies with the islanders", "Stay aboard and rest"],
    },

    217: {
      billedtekst: "Lighthouse keeper Aage",
      tekst:
        "At the top of the lighthouse sits an old man with a huge telescope and a radio built from at least five other radios. “Aage,” he says. “Lighthouse keeper. And radio amateur. I talk to the Night Raven every night. He’s the only friend I have who isn’t a seagull.”\n\n" +
        "He writes some numbers on a piece of paper and hands it to you. “The Night Raven’s secret frequency. The one he doesn’t broadcast on. If you get to the Gladsaxe mast, tell him Aage sent you.”\n\n" +
        "Then he turns serious. “And one more thing. A week ago I heard a voice calling the knights in Copenhagen. It came from the north, from somewhere underground. It promised them something if they found the giant first. It said it spoke for the government of Denmark.”",
      ekstra: [
        "You think of Krag behind his desk. Why would he send you, if he has also called the knights?",
        "When you come down from the lighthouse, Bisse has fallen asleep on the pier. You could walk away now. But Grum knows where you are going.",
      ],
      valg: ["Go back to the ferry"],
    },

    218: {
      tekst:
        "The islanders are friendly and happy to trade. For three caps you get a whole bag of smoked herring and a jar of lingonberry jam. “It’s good for the chest,” says an old woman. “And for the spirits.”",
      valg: ["Go back to the ferry"],
    },

    219: {
      billedtekst: "Storm on the Kattegat",
      tekst:
        "On the last night before Zealand the storm comes. The waves are as high as houses, and Dronning Ingrid heels so far that the chickens fly about the car deck. Bisgaard stands at the wheel with his pipe between his teeth, singing.\n\n" +
        "Everyone has gone inside. It is impossible to stand on deck. Through the little windows you see the black water rise and fall.",
      ekstra: [
        "Sausage lies under a bench, shaking. He hates thunder more than anything. You lie down beside him.",
        "Sigrid sits playing cards with the chief engineer as if nothing were happening. “This isn’t a storm,” she says. “It’s a breeze in a bad mood.”",
      ],
      valg: ["Stay inside and hold on", "Go out on deck and look at the waves"],
    },

    220: {
      billedtekst: "The knights at Sjællands Odde",
      tekst:
        "At dawn the storm is gone, and Zealand lies before you, low and green-grey. The ferry docks at Sjællands Odde, and on the pier they stand: the Knights of the White Cross.\n\n" +
        "They wear armour of steel so big they look like small walking houses. The armour hisses and hums with every step, and on every chest is a white cross on a red field. One of them shouts through a loudspeaker in his helmet: “Everyone coming ashore will be searched. By order of the Grand Master!”",
      ekstra: [
        "Bisgaard puts a hand on your shoulder. “If they cause trouble, run back aboard. We’ll sail when you say so.”",
      ],
      valg: ["Walk ashore calmly and answer their questions", "Show them Krag’s sealed letter", "Jump overboard in the fog and swim ashore"],
    },

    221: {
      tekst:
        "The knight looks at you for a long time. Then he waves you on. The next knight in line is very young. His armour is far too big for him, and he carries his helmet under his arm. He has a kind, nervous face.\n\n" +
        "As you pass, he whispers without looking at you: “My name is Frej. You’re looking for the giant, aren’t you? So is the Grand Master. But not to save anyone.” He glances over his shoulder. “If you get to the Kastellet, ask for me.”",
      ekstra: [
        "The first knight had looked at the seal on Krag’s letter, and then he had nodded. “The Regent,” he had said. “The Grand Master has been expecting you.” It did not sound like a good thing.",
      ],
      valg: ["Walk up over the dunes"],
    },

    222: {
      tekst:
        "“That one,” says the knight, pointing. “Blue suit. With us.” Two iron gauntlets grab you by the arms before you can say a word.",
      kamp: ["Knight of the White Cross"],
      flygt: "Tear yourself free and jump into the harbour",
      valg: ["Run up over the dunes"],
    },

    223: {
      tekst:
        "The water is ice-cold. You swim under the pier while the armour hisses above you, and crawl ashore in the reeds a good way off. You lie still for a long time while the knights search. Then they leave.",
      valg: ["Walk up over the dunes"],
    },

    224: {
      tekst:
        "From the top of the dune you can see out across Zealand. Far to the east, beyond forests and ruins and a black stain where there was once a city, a slender mast points at the sky. The Gladsaxe mast. The Night Raven.\n\n" +
        "And somewhere beyond it: Copenhagen. And Kronborg.\n\n" +
        "Behind you Dronning Ingrid whistles three times and puts out to sea again. She has never skipped a crossing. Not one.",
      ekstra: [
        "Sigrid stands beside you with the harpoon over her shoulder. “From here you’re on your own,” she says. “I have to get home to the fjord before Grum steals it.” She punches your arm, hard. “Tell the giant he owes me a ride.” Then she runs down towards the ferry and jumps aboard at the last moment.",
        "You have the brass token with the anchor in your pocket. It is warm from your hand.",
        "Bisse comes up the dune behind you, out of breath. “Thought you’d got away?” He smiles. “Grum’s already on his way. He’ll be waiting for us in Copenhagen.”",
      ],
      slutnavn: "Land Ahoy",
      fortsaet: "Continue to chapter 4: Zealand",
    },

    225: {
      tekst:
        "You open the door, and the wind tears it out of your hand. The waves are the most beautiful thing you have ever seen: black mountains with white crests that rise and fall.\n\n" +
        "You see the last wave coming. It is bigger than the ferry. It takes you with it, gently, like a hand closing.\n\n" +
        "In the morning Bisgaard counts everyone aboard. He counts twice.",
      slutnavn: "The Most Beautiful Wave",
    },

    301: {
      kapitel: "Chapter 4 · Zealand",
      tekst:
        "Zealand is grey and flat and quiet. You walk all morning along old farm tracks where the fence posts stand like rotten teeth and nobody has ploughed for two hundred years. No birds sing here. Only the wind.\n\n" +
        "At noon the road forks. To the south-east the water of Roskilde Fjord glints, and in the mud along the shore there are tracks of something very large. To the east the old motorway runs, straight as a ruler, towards the Gladsaxe mast and Copenhagen. It is full of cars.",
      ekstra: [
        "Bisse walks ten paces behind you, whistling. He doesn’t say much. He doesn’t need to. You know exactly who he is going to hand you over to.",
        "Sausage has his nose to the ground and his one ear standing straight up. He doesn’t like this island. He doesn’t say so, but you can tell.",
        "“I must point out that Dybhvælv Ltd. no longer has branches on Zealand,” says Mr. Jespersen. “I have tried calling every one of them. Nobody picks up.”",
      ],
      valg: ["Follow the fjord and the huge tracks", "Take the motorway towards the mast"],
    },

    302: {
      tekst:
        "The fjord lies smooth and still, with reeds as tall as a man. The tracks in the mud are as long as your arm and as deep as a bucket. Someone walked here last night. More than one.\n\n" +
        "Out on a low peninsula you see some old concrete buildings and a big, cracked dome. Smoke is rising from it. The tracks lead straight there.",
      valg: ["Follow the tracks out to the dome", "Take a wide detour inland towards Roskilde"],
    },

    303: {
      billedtekst: "Big Karl at Risø",
      tekst:
        "You are only halfway out on the peninsula when the ground shakes. Three giants step out from behind a wall. Their skin is grey-green and they are twice the height of a man, and they carry clubs made from old lamp posts.\n\n" +
        "Behind them comes the biggest of them all. He has a tattered white lab coat slung over his shoulders like a cape, and a pair of broken spectacles hangs on a string around his neck. “This was once Risø Research Station,” he says, in a voice like a thunderclap that has grown tired. “Atomic research. For Denmark’s future.” He sweeps an arm at himself and the others. “Welcome to the future. My name is Karl. What do you want here?”",
      ekstra: [
        "Bisse is gone. You saw him run the moment the ground began to shake.",
      ],
      valg: ["Tell him the truth about Holger and Regan Vest", "Offer them your tomatoes", "Offer to repair something with Bodil’s tools", "Draw the rifle"],
    },

    304: {
      tekst:
        "Karl sits down on a toppled block of concrete, which creaks. He listens until you are finished. Then he laughs, a long, heavy laugh with no joy in it.\n\n" +
        "“An old giant who slept too long in a cellar. And everyone wants to own him.” He points east. “The knights come here every spring. They take the strongest of us away in chains and set them to pull their wagons. The ones who can’t go on don’t come home.” He looks at you. “If your old king makes those steel tins stop doing that, then Risø will remember your name. And if not, we never met.”\n\n" +
        "He stands up. “My people will walk you to Roskilde. No one will touch you as long as they walk at your side.”",
      ekstra: [
        "Sausage has settled down against Karl’s leg, and Karl lets him lie there. “He’s the first who hasn’t run away screaming in forty years,” he says.",
      ],
      valg: ["Walk with the giants towards Roskilde", "Ask them to show you a way to the mast at Gladsaxe"],
    },

    305: {
      tekst:
        "Karl sighs, as if he had hoped for something else. “Always the same,” he says, and steps aside. The nearest giant raises his lamp post.",
      kamp: ["Risø giant"],
      flygt: "Run out into the reeds",
      valg: ["Run before the others come"],
    },

    306: {
      billedtekst: "Roskilde Cathedral",
      tekst:
        "Roskilde is a town of burnt walls, but the cathedral still stands. The roof is gone and the two pointed spires are black with soot, but the red walls hold.\n\n" +
        "In front of the door stands a row of gallows. Six people hang from them, grown men and women in rags, and around each of their necks hangs a sign: THIEF. BY THE GRAND MASTER’S JUDGEMENT. The ravens have been at them a long time.\n\n" +
        "Inside, the coffins of the kings lie open. Someone has broken the lid off every single one and taken everything that was gold. Christian the Fourth lies with his hands folded over nothing.",
      ekstra: [
        "The giants won’t go further than the town gate. “The knights come here often,” says one, looking at the gallows. “Good luck, little blue.”",
        "Mr. Jespersen takes off his hat. He can’t, it is welded on, but he tries.",
      ],
      valg: ["Sleep in the cathedral tonight", "Go on towards the mast at once"],
    },

    307: {
      tekst:
        "You lie down in a corner of the choir and sleep among the dead kings. You dream of Mads the Mole, digging and digging and never coming up.\n\n" +
        "When you wake, there is a blanket over you. An old Burnt man is sitting on the altar steps, watching you. “I look after them,” he says, nodding at the coffins. “There’s nobody else who does.”\n\n" +
        "He helps you up. “The kings slept here for many hundreds of years, and none of them woke. That was probably for the best.” He looks at you with his milk-white eyes. “Beware of the ones who do.”",
      valg: ["Walk towards the mast at Gladsaxe"],
    },

    308: {
      tekst:
        "Karl leads you in under the dome to an old water pump that coughs and spits. “It hasn’t worked properly in twenty years,” he says. “We drink the water from the fjord. That’s why we look like this.” He does not smile.\n\n" +
        "You take the pump apart with Bodil’s spanners, clean the valves and wind duct tape around the cracked hose. After an hour, clear water runs from the tap. The giants stand in a circle and watch in total silence. Then Karl drinks, for a long time.",
      valg: ["Tell them why you have come"],
    },

    309: {
      tekst:
        "You hold out the bag. Karl takes a single tomato between two fingers as if it were an egg. He smells it. Then he eats it and closes his eyes.\n\n" +
        "“Red,” he says quietly. “I had forgotten anything could be red.” He shares the rest among the giants, one each, and nobody says anything for a long time.",
      valg: ["Tell them why you have come"],
    },

    310: {
      billedtekst: "The Last Queue",
      tekst:
        "The motorway is one long queue. Atomic cars in every colour stand bumper to bumper as far as you can see, doors open and boots full of suitcases. This is where they were stuck when the Long Afternoon came: 5 June 2069, at 14.12. Everyone wanted out of the city at once.\n\n" +
        "In some of the cabs the drivers are still sitting, dry and light as paper, with their hands on the wheel. On a sign above the road you can still read: COPENHAGEN 34. Beneath it someone has painted in red: NO.\n\n" +
        "The ArmPilot ticks calmly. Most of the radiation is gone. Most of it.",
      valg: ["Search the cars for caps and supplies", "Walk past quickly without touching anything"],
    },

    311: {
      billedtekst: "The Gladsaxe Mast",
      tekst:
        "Gladsaxe is a forest of old tower blocks, black and empty like burnt-out candles. In the middle of them stands the mast: thin and red and white and more than two hundred metres tall, held up by steel cables that sing in the wind. At the very top a small lamp blinks.\n\n" +
        "At the foot of the mast people live in containers and caravans. They are Burnt Ones, all of them, with skin like crumpled parchment. When they see your blue suit, it goes quiet. Two guards with spears step forward. “Bunker folk,” says one, and spits. “You dug yourselves in and let us burn. What do you want?”",
      ekstra: [
        "Two of Karl’s giants are standing at the edge of the camp. They have followed you all the way without a word. The guards glance at them nervously.",
      ],
      valg: ["Say that Aage on Anholt sent you", "Say that Big Karl sent you", "Ask to speak with the Night Raven", "Push them aside"],
    },

    312: {
      tekst:
        "You go from car to car and try not to look at the drivers. In a glovebox you find a whole purse of bottle caps. In a boot there is an unopened can of Atomic Coffee, “The Fastest Cup in the North”, with Mads the Mole on the label.",
      valg: ["Go on towards the mast"],
    },

    313: {
      tekst:
        "You open the boot of a big green atomic car, and the ArmPilot starts to howl. The engine in this one has been leaking for two hundred years. You slam the lid, but you can feel it in your mouth, a taste of metal.\n\n" +
        "For the rest of the day you are dizzy, and in the evening you throw up by the roadside.",
      valg: ["Drag yourself on towards the mast"],
    },

    314: {
      billedtekst: "The Night Raven",
      tekst:
        "The guards lead you into the mast and up a ladder that goes on and on and on. At the very top, in a small steel room that sways in the wind, a very old man sits at a radio desk full of glowing valves. His skin is like parchment, and he wears a knitted cardigan and enormous headphones.\n\n" +
        "“Jens Kvist,” he says in a hoarse voice. “The Night Raven. Radio Free Denmark. I have broadcast every single night since 5 June 2069. It was me who told of Holger. The fishermen at Helsingør saw him.” He looks at your suit. “Regan Vest. I know your voice. Your Regent has called me every month for twenty years. He asks for spare parts for an air purifier. It is dying, citizen. He has known for a long time.”\n\n" +
        "He turns a dial. “And a week ago he called the Knights. He promised them the bunker’s old reactor if they catch Holger and send him north.”",
      ekstra: [
        "You already knew it from Bodil. But it is something else to hear it from a stranger who has known for twenty years.",
      ],
      valg: ["Speak on the radio to the whole country", "Say no. It’s too dangerous"],
    },

    315: {
      tekst:
        "The Night Raven comes down the ladder himself, slowly, rung by rung. He looks for a long time at the two guards lying in the dust. “Ib and Sonja,” he says. “They looked after me for thirty years.”\n\n" +
        "Then he looks at you. “I will tell you what I know all the same. The truth is not mine to hold back.” He tells you about your Regent, who has called over the radio every month for twenty years for spare parts. “Your air purifier is dying. And now he has promised the Knights the bunker’s reactor if they catch Holger for him.”\n\n" +
        "He turns and starts back up the ladder. “But my radio you will not have. Go now.”",
      valg: ["Walk towards Copenhagen"],
    },

    316: {
      tekst:
        "“I thought as much,” says the guard, and lowers his spear.",
      kamp: ["Burnt guard", "Burnt guard with a club"],
      flygt: "Run off between the tower blocks and on towards Copenhagen",
      valg: ["Wait for someone to come down from the mast"],
    },

    317: {
      tekst:
        "The Night Raven hands you the microphone. It is heavy and warm. “Just say what you have seen,” he says. “People don’t need any more who lie to them.”\n\n" +
        "So you tell it. About Regan Vest and the 212 citizens and the coughing air purifier. About the sky, which you saw for the first time. About the old giant under Kronborg whom everyone wants to own and nobody has asked anything. You say you are going there. And that you would like some company.\n\n" +
        "When you let go of the button, there is silence for a long time. Then the lamps on the radio desk begin to blink, one after another. Voices call from Møn and Falster, from Funen and Lolland. Someone is singing. Someone is crying. The Night Raven takes off his headphones and looks at you. “I have waited two hundred years for this.”\n\n" +
        "He writes a call sign on a scrap of cardboard and gives it to you. “When you are at Kronborg, call me. Then I will call them all.”",
      ekstra: [
        "One of the voices comes all the way from Rebild. “We hear you, you from the bunker!” It is the old man with the star-spangled banner. You can hear him smiling.",
        "Ulla Strand calls from Aalborg, calm and dry as ever. “The Co-op is sending two wagons of seed. We share equally.”",
        "Last comes Bisgaard’s voice, crackling from the ferry’s radio in the middle of the Kattegat. “Dronning Ingrid sails when you call.”",
      ],
      valg: ["Walk towards Copenhagen"],
    },

    318: {
      tekst:
        "The Night Raven nods slowly, as if he had expected it. “Many say that,” he says. “And then they sit in their holes while the world goes by.” He puts his headphones back on and turns his back to you.\n\n" +
        "As you climb down the ladder, you hear him broadcasting. He is playing an old Gasolin’ record. It is the only thing he has left to give.",
      valg: ["Walk towards Copenhagen"],
    },

    319: {
      billedtekst: "What Was Copenhagen",
      tekst:
        "Where Copenhagen lay there is a black plain. The Ash City, people call it. To the north the dome of the Marble Church stands like a cracked eggshell, and out by the water lies a star of green ramparts: the Kastellet. It is the only thing still standing whole.\n\n" +
        "White crosses on red fly from the ramparts, and you can hear the hum of the armour all the way out here. A long line of people in chains is hauling water up the ramp to the gate.",
      varianter: [
        "Where Copenhagen lay there is a black plain. In the middle of it, by a fire of old car tyres, Captain Grum sits waiting. Bisse stands at his side and waves to you.\n\n“There she is,” says Grum. “Or he. Never could tell you bunker rats apart.” He stands up. “You’re taking us to the giant. Tonight.”",
      ],
      ekstra: [
        "Among the ruins a thin man stands waving. You know him. He was one of the prisoners in Grum’s hold. “We live here now,” he says. “We know every way into the Kastellet. Even the ones the Knights have forgotten.”",
      ],
      valg: ["Walk up to the Kastellet gate", "Sneak in across the moat when it gets dark", "Follow the freed prisoners through the forgotten passages", "Stand up in front of Grum"],
    },

    320: {
      tekst:
        "“No,” you say.\n\n" +
        "Grum looks at you for a long time. Then he laughs and draws his sawn-off shotgun. “I liked you,” he says. “That’s why I’m doing it myself.”",
      kamp: ["Bisse", "Captain Grum"],
      flygt: "Run for the Kastellet gate and shout for help",
      valg: ["Tear Grum’s chain of caps off him and walk up to the Kastellet"],
    },

    321: {
      billedtekst: "Grand Master Hilde Brahe",
      tekst:
        "The knights lead you through the gate and across a courtyard full of old war materiel: tanks, rockets, a helicopter without rotors. In the commandant’s house sits the Grand Master. Hilde Brahe is tall, with a long grey braid and white armour that shines as if it were new.\n\n" +
        "“The Regent’s messenger,” she says. “Krag has told us all about you. He called us a week ago. He offered us Regan Vest’s reactor if we catch the giant and send him north to his bunker.” She smiles, though her eyes do not. “But why would we give the greatest knight in Denmark’s history to a man in a hole? Holger belongs here. With us.”\n\n" +
        "She stands up. “Tomorrow we ride for Kronborg. Kneel and swear the oath to the Order, and you ride with us. Otherwise you go to the Casemates.” Behind her stands Frej, the apprentice from Odde, in his far-too-big armour. He is looking at the floor.",
      ekstra: [
        "“I heard you on the radio,” she says coldly. “That was foolish. People are not to be gathered. They are to be led.”",
        "“And you have spoken with the freaks at Risø.” She shakes her head. “They pull our wagons. It is the only thing they are good for.”",
        "She glances at the letter in your pocket. “Keep Krag’s letter. I know what it says. He asks the giant to come down into the bunker and sleep safely. He wants a statue, not a king.”",
      ],
      valg: ["Kneel and swear the oath", "Say no"],
    },

    322: {
      tekst:
        "You kneel on the stone floor. The Grand Master lays her sword on your shoulder. It is heavy and cold. “Do you swear to serve the White Cross, to obey the Grand Master and to gather the power of the old world beneath the cross?”\n\n" +
        "“I swear,” you say.\n\n" +
        "The knights strike their breastplates so that the hall booms. “Frej,” says the Grand Master without looking at him. “You are squire to our new knight now.” Frej steps forward and bows. When she has gone, he whispers: “You do know what she’ll do with Regan Vest once she has the giant, don’t you? She’ll take everything you have. The air too.”",
      valg: ["Ride north tomorrow"],
    },

    323: {
      tekst:
        "The Casemates are a long, damp passage under the rampart with iron doors on both sides. They throw you into a cell without light. From the cells around you, you hear coughing and muttering. A woman is singing softly. A man keeps saying he only took a loaf of bread.\n\n" +
        "Water drips from the ceiling. In the corner of the cell there is a rusty grate over a drain. It is loose on one side.",
      ekstra: [
        "You hear Sausage barking somewhere outside, again and again, until a knight shouts and the barking stops. You don’t know whether that means something good or something bad.",
      ],
      valg: ["Wait for nightfall", "Prise the grate open and crawl out"],
    },

    324: {
      tekst:
        "Through an old sewer and a cellar full of weapons you come up beneath the commandant’s house. Through a crack in the floor you see light and hear a radio crackle.\n\n" +
        "Grand Master Hilde Brahe is standing by the radio. And the voice that answers her, you know. It has spoken to you over the loudspeakers every morning for as long as you have lived.\n\n" +
        "“The reactor is yours when the giant is with me,” says Regent Krag. “The citizen I sent will lead you to him. After that we will have no further use for them. Make it quick.”\n\n" +
        "The Grand Master switches off without answering. She stands looking at the radio for a long time. Then she says to herself: “The old fool. The giant stays here.”",
      ekstra: [
        "The thin man from Grum’s hold squeezes your arm in the dark. He heard the same as you.",
      ],
      valg: ["Crawl back and find Frej"],
    },

    325: {
      billedtekst: "Frej",
      tekst:
        "In the middle of the night there is a click, and a door opens. Frej stands there with a lantern and his far-too-big armour. “Shh,” he says. “I have the key to everything in the Kastellet. It’s the only thing an apprentice is allowed to have.”\n\n" +
        "He leads you through dark passages and up onto the rampart, where the wind comes in off the Øresund. “I’ve been an apprentice for five years,” he says. “I’ve seen them hang people for stealing food. I’ve seen them put giants in chains. I thought it was to make the land good again.” He looks out over the water. “But she just wants to own it.”\n\n" +
        "“There are others like me. Some have already gone to Kronborg. I’ll come with you, if you’ll have me.”",
      valg: ["Climb down the rampart and head north"],
    },

    326: {
      tekst:
        "The grate gives with a shriek of rust. You crawl through the drain on your belly, through slime and rats and darkness, until you drop into the moat with a splash.\n\n" +
        "When you crawl out on the other side, someone is standing there waiting. A young knight in far-too-big armour, with a lantern. “I was just about to come and get you,” says Frej. “But this works too.”",
      valg: ["Run north with him"],
    },

    327: {
      tekst:
        "The grate shrieks as you tear at it, and the sound echoes down the whole passage. You are halfway through the drain when the lanterns come.\n\n" +
        "At dawn they lead you up onto the rampart. The Grand Master is there herself. “It’s not for my sake,” she says. “It’s for the others. They must see what happens.”\n\n" +
        "The last thing you see is the Øresund in the morning sun, smooth and still, and far away to the north the green towers of Kronborg.",
      slutnavn: "Morning on the Rampart",
    },

    328: {
      billedtekst: "The Coast Road North",
      tekst:
        "The Strandvejen coast road runs north along the Øresund. The old villas stand with broken windows and gardens overgrown with wild roses and brambles. The water is blue, and on the other side you can see Sweden, green and quiet. No one knows what is over there now.\n\n" +
        "Frej walks at your side in his clanking armour. He has taken off his helmet and is looking up at the sky, as if he too were seeing it for the first time.\n\n" +
        "And far away to the north, where the land almost touches Sweden, green copper towers rise above the water. Kronborg.",
      varianter: [
        "The knights ride north along the Strandvejen in a long column, and you ride with them. The armour hums, and the white crosses flutter in the wind. People who see you coming hide.\n\nFrej walks beside your horse as your squire. He has not said a word all day.\n\nAnd far away to the north, where the land almost touches Sweden, green copper towers rise above the water. Kronborg.",
      ],
      ekstra: [
        "You think of Regan Vest. Of the air purifier coughing, and of Krag, who has known for twenty years. Of the 212 who know nothing.",
        "The call sign is in your pocket. When you call, they will come. The Night Raven promised.",
        "Sausage runs ahead of you, barking at the gulls. He has never seen a gull that wasn’t worth barking at.",
      ],
      slutnavn: "Kronborg in Sight",
      fortsaet: "Continue to chapter 5: Kronborg",
    },

    401: {
      kapitel: "Chapter 5 · Kronborg",
      billedtekst: "The fishing village at Helsingør",
      tekst:
        "Helsingør is gone. Where the town lay there are only heaps of stone and weeds. But down by the water lies a fishing village of tarred wooden huts and boats pulled up on the beach. Nets hang drying on racks, and the smoke from the smokehouses smells of herring and seaweed.\n\n" +
        "And right out there, on a low point of land in the Øresund, lies Kronborg. Green copper towers, high grey walls and a moat full of black water. There is a light in one of the windows.\n\n" +
        "Frej stands at your side, looking at the castle. “He’s in there,” he says. “In the cellar. The fishermen bring him food every day.” Behind you, far down the Strandvejen, steel glints in the sun. The Knights are coming.",
      varianter: [
        "The Knights make camp on the beach south of Helsingør, and the steel suits stand in rows like silent giants. The fishermen have withdrawn between their huts and watch you with empty faces.\n\nAnd right out there, on a low point of land in the Øresund, lies Kronborg. Green copper towers, high grey walls and a moat full of black water. There is a light in one of the windows.\n\nThe Grand Master calls you over. “The giant does not know our cross,” she says. “But you are just a citizen in a blue suit. Go in and bring him out to us. Frej will go with you.”",
      ],
      ekstra: [
        "Sausage has already run down to the smokehouses. An old fisherwoman gives him a herring head, and he looks at her as if she were the best friend he has ever had.",
        "“Kronborg,” says Mr. Jespersen reverently. “Built 1574 to 1585. I have a brochure.” He does not have a brochure.",
      ],
      valg: ["Go down to the fishermen", "Head straight over to Kronborg"],
    },

    402: {
      tekst:
        "The fishermen are hauling in a big net, and you take hold without asking. It is heavy with cod and herring and seaweed. When it finally lies on the beach, an older woman straightens her back and looks at you. She has grey hair in a knot and hands as big as shovels.\n\n" +
        "“Agnete,” she says. “We bring the old man food. We have done since he woke. He eats like a horse and cries like a baby, and every day he asks who is king.” She looks down the beach towards the Strandvejen. “And now they’re all coming to take him. The Knights. The Black Caps. And someone from a hole in Jutland.”\n\n" +
        "“What do you want with him?”",
      ekstra: [
        "She looks at you. She knows exactly who you came with.",
      ],
      valg: ["Ask the fishermen to stand with you when it counts", "Show her the ferry token: Dronning Ingrid can carry their fish to the whole country", "Thank her for the help and head over to Kronborg"],
    },

    403: {
      tekst:
        "Agnete looks at you for a long time. Then she holds out her hand, and you take it. It is hard as wood.\n\n" +
        "“We have boats,” she says. “Forty boats and two hundred hands. When you need us, we’ll light a fire on the beach, and then we’ll come.” Behind her the other fishermen have stood up. Nobody says anything, but everyone nods.",
      ekstra: [
        "She turns the brass token between her fingers. “Bisgaard,” she says. “The old pirate. If he sails for you, so will we.”",
      ],
      valg: ["Head over to Kronborg"],
    },

    404: {
      tekst:
        "Agnete shakes her head. “We’ve heard a lot of promises,” she says. “From the Knights. From the Caps. From the radio. We fish. That’s what we can do.” She turns around and starts gutting cod. The conversation is over.",
      valg: ["Head over to Kronborg"],
    },

    405: {
      billedtekst: "The gate of Kronborg",
      tekst:
        "The bridge over the moat has half collapsed, but planks have been laid across the gap. At the gate stand four knights in armour that has been painted over in black. The cross on the chest has been scraped off.\n\n" +
        "“The Fallen,” whispers Frej. “The ones who left the Grand Master. I know them.” The knight in front raises his huge gauntlet. “Stand still. No one goes in to him without our word.”",
      ekstra: [
        "His gaze falls on the cross on your shoulder. It is not friendly.",
      ],
      valg: ["Let Frej talk to them", "Talk to them yourself", "Order them to open in the Grand Master’s name"],
    },

    406: {
      tekst:
        "Frej steps forward and takes off his helmet. “Sune,” he says to the one in front. “It’s me.” The knight looks at him for a long time. Then he takes off his helmet too. Beneath it is an old, tired face with a scar across the nose.\n\n" +
        "“The apprentice,” he says. “So you left too.” Frej nods at you. “This one doesn’t want to own him. This one just wants to ask him.”\n\n" +
        "Sune looks at you. Then he strikes his fist against his black chest. “Then we stand with you,” he says. “We served one master for too long. It must be someone else’s turn to choose.” The four knights step aside.",
      valg: ["Go into Kronborg"],
    },

    407: {
      tekst:
        "“No,” the knight says simply. “You’re bunker folk. You’re like the rest.” He steps forward, and the armour hisses.",
      kamp: ["Fallen knight"],
      flygt: "Jump into the moat and crawl in through an arrow slit",
      valg: ["Go in while the others stand and watch"],
    },

    408: {
      tekst:
        "“In the Grand Master’s name,” you say. “Open the gate.”\n\n" +
        "The knight in front stands still for a long time. Then he steps aside and spits on the stone at your feet. “Go on in,” he says. “Fetch him out to her. Then you can sleep well at night.”\n\n" +
        "Frej walks past him without looking up.",
      valg: ["Go into Kronborg"],
    },

    409: {
      billedtekst: "The casemates beneath Kronborg",
      tekst:
        "The courtyard is full of fallen stones, and in the corner a stairway leads down into the dark. The casemates. The tunnels under the castle where soldiers and horses once lived.\n\n" +
        "You switch on the ArmPilot’s light and go down. The air is cold and wet, and water drips from the ceiling. Far down in the dark you can hear something breathing. Heavy and slow, like a big animal asleep.\n\n" +
        "The ceiling above you is cracked and bent. In places only old wooden beams hold it up.",
      valg: ["Go carefully on beneath the cracked beams"],
    },

    410: {
      tekst:
        "A beam gives way with a crash, and half the ceiling comes down behind you. A stone hits you in the shoulder and knocks you to the floor. When the dust has settled, the way back is gone. There is only one way now: down.",
      valg: ["Crawl on towards the sound"],
    },

    411: {
      billedtekst: "Holger the Dane",
      tekst:
        "Deepest in the casemates, in a low stone chamber where the fishermen’s candles stand burning on the floor, he sits.\n\n" +
        "He is big. Twice the size of a man, and old in a way you didn’t know anything could be old. He wears a mail shirt that is more rust than iron, and across his knees lies a sword as long as a boat. His white beard has grown down into the stone table in front of him, and the stone has grown up around it.\n\n" +
        "He opens his eyes. They are pale blue like a winter sky. “Is it war?” he asks. His voice is deep and rusty, and it sounds as if he has not used it in a thousand years. “The fishermen say it is the year 2288. I do not understand that.” He looks at you. “Who is king now?”",
      ekstra: [
        "Sausage walks up to him without hesitating and lays his head on his enormous knee. Holger looks down at him. Then, slowly, he lays a hand as big as a shield on the dog’s head.",
        "Frej stands behind you with his helmet in his hands. He is shaking.",
      ],
      valg: ["Tell him about the land as it is", "Give him Krag’s sealed letter"],
    },

    412: {
      tekst:
        "Holger breaks the seal with a fingernail as big as a shell. He reads slowly, moving his lips. Then he laughs, a deep laugh that makes the dust fall from the ceiling.\n\n" +
        "“He wants me to come down into his hole,” he says. “To sleep safely. Under the ground. So the people can know that I am there.” He crumples the letter in his fist. “I have slept under the ground for a thousand years. It was not safe. It was only dark.”",
      valg: ["Tell him about the land as it is"],
    },

    413: {
      tekst:
        "So you tell him. About the Long Afternoon and the ash. About Regan Vest and the 212 under the ground. About the Knights who hang people for a loaf of bread, and the giants in chains. About the fishermen who bring him food. About everything you have seen since the door opened.\n\n" +
        "Holger listens without a word. When you have finished, he sits still for a long time. Then he stands. His beard tears loose from the stone table with a sound like a falling tree, and the table splits in two.\n\n" +
        "From outside, high above you, horns sound. Many horns. And an engine, roaring.",
      ekstra: [
        "You told him about the air purifier too. About Krag, who has known for twenty years and said nothing. Holger said nothing to that. But he tightened his grip on the sword.",
      ],
      valg: ["Follow him up into the light", "Call the Night Raven with the call sign first"],
    },

    414: {
      tekst:
        "You tune the ArmPilot’s little radio to the Night Raven’s call sign and press the button. “Night Raven. I’m at Kronborg. He’s awake.”\n\n" +
        "A moment passes. Then the old voice crackles in the speaker. “Then it’s now, citizen.” And across the whole country, from the Gladsaxe mast, his voice goes out: “Can you hear me, Denmark? Come to Kronborg. Come now.”",
      valg: ["Follow Holger up into the light"],
    },

    415: {
      billedtekst: "Who stands with you?",
      tekst:
        "Holger walks out through Kronborg’s gate, and the sun strikes him for the first time in a thousand years. He has to shade his eyes with his hand.\n\n" +
        "On the beach before the castle they stand. On one side the Grand Master’s knights in long rows, white crosses on their chests and Hilde Brahe on horseback in front of them. On the other side a big, rusty Dybhvælv tracked vehicle with Mads the Mole painted on the side. Six bunker guards in gas masks stand before it, and from a loudspeaker on its roof comes a voice you know better than your own: “Your Majesty! Regent Valdemar Krag welcomes you home to Regan Vest!”\n\n" +
        "Holger looks at the knights. He looks at the vehicle. Then he turns and looks at you.\n\n" +
        "“Everyone wants me,” he says. “But none of them has asked what the land wants.” He sets the point of his sword in the sand. “You have walked all the way here. So tell me: who stands with you?”",
      ekstra: [
        "Up the Strandvejen comes a wagon, and on it flutters an old, faded star-spangled banner. The Rebild folk have come all the way from Himmerland.",
        "Behind them come two wagons loaded with sacks. Ulla Strand sits on the driver’s box with her ledger under her arm. “Seed,” she shouts. “For sharing!”",
        "Out on the Øresund a ship whistles three times. It is Dronning Ingrid, her greenhouses glittering on deck and Bisgaard at the wheel.",
        "People are coming from every road. Burnt Ones from Gladsaxe. Farmers from Funen. People you have never met, who heard the Night Raven call and left home.",
        "On the beach Agnete lights a fire, and out of every hut come the fishermen with oars and harpoons to stand behind you.",
        "Sune and the Fallen in their black armour step out of the gate and take their place at your side, their backs to their old brothers.",
        "And behind them all, the ground shaking under their feet, comes Big Karl with twenty giants. He nods to you. He has not forgotten your name.",
        "Among the fishermen stands the thin man from Grum’s hold. He has a harpoon in his hand and a smile on his lips.",
      ],
      valg: ["“The whole land stands with me.” Ask Holger to lay down his sword and let the people come", "“The Knights stand with me.” Kneel before Holger beneath the cross", "Tell Holger that Krag lets his people suffocate to stay in power", "Keep your promise to Krag, and bring Holger home to Regan Vest", "“No one.” Turn and walk away"],
    },

    416: {
      billedtekst: "The land grows",
      tekst:
        "Holger looks out over them all. The fishermen and the farmers, the Burnt Ones and the giants, the ferry folk and the black knights. Then he raises his sword in both hands, and everyone holds their breath.\n\n" +
        "He lays it in the sand.\n\n" +
        "“I have no sorcery,” he says, and his voice carries across the whole beach. “I cannot make the ash grow. But you can. I have never been anything but someone you gathered around. So gather.”\n\n" +
        "The Grand Master’s knights stand still for a long time. Then the first one takes off his helmet and walks over to the fishermen. Then the next. In the end Hilde Brahe sits alone on her horse. She turns it and rides south without looking back.\n\n" +
        "The loudspeaker on the Dybhvælv vehicle crackles. But it is not Krag. It is Bodil. “Citizens of Regan Vest,” she says. “This is Engineer Ravn. We heard all of it. The door is open. Come up.”\n\n" +
        "That summer they come up out of the ground, all 212 of them, blinking in the sun. The Co-op’s seed is sown in the grey soil of Himmerland and Zealand and on the beach below Kronborg. People dig and water and curse and dig again.\n\n" +
        "And one morning at the end of June, in the ash by Kronborg’s wall, there is a small green shoot.",
      ekstra: [
        "Frej has thrown off his armour. He has learned to plough from a fisherman from Helsingør, and he is terrible at it.",
        "Sausage digs the holes. He thinks it is the best game ever.",
      ],
      slutnavn: "The Land Grows",
    },

    417: {
      billedtekst: "The Knight King",
      tekst:
        "You kneel in the sand before Holger, and behind you the Knights kneel one by one, until the whole beach is full of bowed steel backs. Hilde Brahe dismounts and lays her sword at his feet.\n\n" +
        "Holger looks down at you for a long time. Then he picks up her sword. “If you want a king, you shall have one,” he says.\n\n" +
        "It becomes a Denmark of order. The roads become safe, the raiders are hanged, and no one steals a loaf of bread, because everyone knows what happens. The Knights ride to Regan Vest and open the door with cranes and cutting torches, and the bunker’s machines are loaded onto wagons and driven to the Kastellet. The citizens may go up into the light, if they wear the cross.\n\n" +
        "You are given white armour and a horse. Frej gets his own, but one morning his bed is empty, and no one sees him again.\n\n" +
        "The Knight King sits at Kronborg and rules with the sword. Not much grows in his land. But it is quiet.",
      slutnavn: "The Knight King",
    },

    418: {
      billedtekst: "Holger’s Wrath",
      tekst:
        "You say it out loud, so everyone can hear. That the air purifier in Regan Vest is dying. That Krag has known for twenty years. That he would rather have a king in a hole to keep people down there than tell the truth and let them go.\n\n" +
        "Holger stands quite still. Then he turns towards the Dybhvælv vehicle, and his face is no longer an old man’s face. The bunker guards throw down their rifles and run.\n\n" +
        "He walks to Jutland. It takes him nine days, and hundreds walk with him. At the door in Rold Forest Krag’s last guards line up. They all fall. Holger takes hold of the great steel door with his bare hands and tears it off its hinges.\n\n" +
        "Inside the bunker he goes straight to the Regent’s office. What happens in there, nobody talks about afterwards. Krag never comes out.\n\n" +
        "But the children come up first. Bodil leads them up the stairs, all of them, safe and hand in hand, and they stand blinking under the sky for the first time in their lives. Then the grown-ups come.\n\n" +
        "Regan Vest is free. But there is blood on the stairs, and at night you think of the guards at the door. Some of them went to school with you.",
      slutnavn: "Holger’s Wrath",
    },

    419: {
      billedtekst: "The King in the Bunker",
      tekst:
        "“I promised the Regent to bring you home,” you say.\n\n" +
        "Holger looks at you for a long time. Then he nods slowly, as if this were what he had expected. “A promise is a promise,” he says, and he walks with you to the vehicle.\n\n" +
        "The Knights attack, but the vehicle is faster than it looks. You drive all night and all the next day, until you stand before the great door in Rold Forest. It opens with a hiss, and Krag stands inside in his finest suit with all his medals.\n\n" +
        "He crowns himself that same evening, with Holger kneeling beside him, and all 212 citizens applaud. Afterwards the door closes again.\n\n" +
        "You get your old room back, and a medal. Mads the Mole smiles at you from the poster every morning. And at night, when everyone is asleep, you can hear the air purifier coughing down in the engine room. It sounds worse every week.",
      slutnavn: "The King in the Bunker",
    },

    420: {
      billedtekst: "The old man sleeps again",
      tekst:
        "“No one,” you say. And then you turn and walk away down the beach.\n\n" +
        "Behind you Holger stands looking after you for a long time. Then he goes back through the gate and down into the casemates. He sits down at his split table, lays the sword across his knees and closes his eyes.\n\n" +
        "When the Knights and Krag’s guards finally fight their way in, they find him asleep. They cannot wake him. No one can. They fight over him anyway, for many years.\n\n" +
        "You walk north along the beach, alone, with the wind at your back. Behind you Kronborg’s towers grow smaller and smaller, until they are gone.",
      slutnavn: "The Old Man Sleeps Again",
    },
  },
};
