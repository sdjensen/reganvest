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
  ],

  genstande: {
    "ArmPilot 3000": { navn: "ArmPilot 3000", tekst: "Dybhvælv Ltd.'s wrist computer with a green screen. It knows the time, your pulse and your name, and it says “Good morning, citizen!” every single morning." },
    "Hvælvingsdragt": { navn: "Shelter suit", tekst: "A blue jumpsuit with yellow stripes and the number 13 on the back. It has been washed four hundred times." },
    "Bodils værktøjstaske": { navn: "Bodil’s toolbag", tekst: "Bodil Ravn’s old bag of spanners, a soldering iron and a roll of duct tape. “Anything can be fixed,” she says. “Except stupidity.”" },
    "Krags forseglede brev": { navn: "Krag’s sealed letter", tekst: "A thick letter with red wax and the Regent’s seal. On the outside it says: “To His Majesty Holger the Dane. Personal.” You are not allowed to open it." },
    "Rustent jagtgevær": { navn: "Rusty hunting rifle", tekst: "A hunting rifle from the bunker’s armoury. It is older than your great-grandfather, but it works. Mostly." },
    "Algebrød": { navn: "Algae bread", tekst: "A greenish loaf from the bunker’s algae tanks. It tastes of pond and cardboard, but it fills you up." },
    "Andelens kapselpung": { navn: "The Co-op’s cap purse", tekst: "A heavy leather purse from the Co-op in Aalborg with a little ear of wheat branded into the leather. “We share equally,” said Ulla Strand." },
    "Jodtabletter": { navn: "Iodine tablets", tekst: "Old Gudrun’s little jar of white pills. “Against the radiation,” she said. “It comes anyway. But slower.”" },
  },

  foelgesvende: {
    "Pølse": { navn: "Sausage", tekst: "A big spotted wasteland dog with one ear. He eats everything, including things that are not food, and he is afraid of nothing except thunderstorms.", handling: "Sausage bites the enemy in the leg" },
    "Hr. Jespersen": { navn: "Mr. Jespersen", tekst: "Dybhvælv’s service robot from the Aalborg branch. Three arms, two lamps for eyes and a bowler hat welded on. Extremely polite, even when he hits.", handling: "Mr. Jespersen strikes with all three arms. “Sorry!”" },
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
  },

  steder: {
    regan: "Regan Vest",
    rold: "Rold Forest",
    rebild: "Rebild Hills",
    himmerland: "Himmerland",
    aalborg: "Aalborg",
    havnen: "Grum’s ferry",
    hals: "Hals",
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
        "When you tell her you are heading east, she nods towards the ferry. “Grum took a part of my engine. Every boat that wants out of the fjord has to pay him. But I know every hole in his ship.” She smiles crookedly. “If you want to go in and steal, I’ll come. If you just want a ride, that’s ten caps.”",
      ekstra: [
        "Sigrid looks at Mr. Jespersen. “Can that thing swim?” “I’m afraid not, madam,” says Jespersen. “But I sink with great dignity.”",
      ],
      valg: ["Steal from Grum together with Sigrid", "Pay her ten caps to sail you to Hals", "Go aboard the ferry and talk to Grum yourself"],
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
      tekst: "Chapter 3 has not been written yet. Come back soon!",
      slutnavn: "To Be Continued",
    },
  },
};
