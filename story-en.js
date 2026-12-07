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
  ],

  genstande: {
    "ArmPilot 3000": { navn: "ArmPilot 3000", tekst: "Dybhvælv Ltd.'s wrist computer with a green screen. It knows the time, your pulse and your name, and it says “Good morning, citizen!” every single morning." },
    "Hvælvingsdragt": { navn: "Shelter suit", tekst: "A blue jumpsuit with yellow stripes and the number 13 on the back. It has been washed four hundred times." },
    "Bodils værktøjstaske": { navn: "Bodil’s toolbag", tekst: "Bodil Ravn’s old bag of spanners, a soldering iron and a roll of duct tape. “Anything can be fixed,” she says. “Except stupidity.”" },
    "Krags forseglede brev": { navn: "Krag’s sealed letter", tekst: "A thick letter with red wax and the Regent’s seal. On the outside it says: “To His Majesty Holger the Dane. Personal.” You are not allowed to open it." },
    "Rustent jagtgevær": { navn: "Rusty hunting rifle", tekst: "A hunting rifle from the bunker’s armoury. It is older than your great-grandfather, but it works. Mostly." },
    "Algebrød": { navn: "Algae bread", tekst: "A greenish loaf from the bunker’s algae tanks. It tastes of pond and cardboard, but it fills you up." },
    "Jodtabletter": { navn: "Iodine tablets", tekst: "Old Gudrun’s little jar of white pills. “Against the radiation,” she said. “It comes anyway. But slower.”" },
  },

  foelgesvende: {
    "Pølse": { navn: "Sausage", tekst: "A big spotted wasteland dog with one ear. He eats everything, including things that are not food, and he is afraid of nothing except thunderstorms.", handling: "Sausage bites the enemy in the leg" },
  },

  praestationer: {
    doeren: { titel: "The Door Opens", tekst: "Left Regan Vest through the great door." },
    himlen: { titel: "First Time Under the Sky", tekst: "Saw the sky for the first time in your life." },
    poelse: { titel: "Man’s Best Friend", tekst: "Took Sausage along on the journey." },
    rebild: { titel: "The Star-Spangled Banner", tekst: "Helped the Rebild folk." },
    gudrun: { titel: "Soup with a Burnt One", tekst: "Ate soup with Old Gudrun." },
    lakrids: { titel: "It Tasted of Liquorice", tekst: "Ate a glowing mushroom in Rold Forest." },
  },

  steder: {
    regan: "Regan Vest",
    rold: "Rold Forest",
    rebild: "Rebild Hills",
    himmerland: "Himmerland",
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
      tekst: "Chapter 2 has not been written yet. Come back soon!",
      slutnavn: "To Be Continued",
    },
  },
};
