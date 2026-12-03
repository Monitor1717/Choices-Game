// Seasonal cards, winter and spring (DESIGN.md 8.2 and 14.2). The year in Port
// Calder: snow on the piers, Christmas envelopes, Lent, Easter, the opening of the
// baseball season, and tax day. Mostly home, favors, and rituals, which the core
// deck had the fewest of.
Game.pack("mafia").cards([

  // ---- Winter ----
  {
    id: "season_the_turkeys",
    title: "Turkeys",
    tags: ["favors", "home"],
    when: { season: "winter", rank: { max: "soldier" } },
    cooldown: 16,
    speaker: "boss",
    slots: { boss: { role: "superior" } },
    background: "bg.street",
    text: "{boss|cap} has a truck of [[frozen turkeys|frozen turkeys, about six hundred|Butterball turkeys]] for every family on [[Mercer Street|Pell Street|Halyard Street]]. Delivering them all wins the street, in front of the cops. Selling a few short costs you [[with the crew|with your crew|with the men]].",
    left: {
      label: "Knock on every door.",
      meters: { respect: "+s", heat: "+s" },
      result: "Two hundred turkeys, two hundred doors. Old women kiss you on both cheeks. A patrolman takes one too, and says thank you twice."
    },
    right: {
      label: "Sell a few on the side.",
      meters: { cash: "+s", loyalty: "-s" },
      add: { style_greedy: 1 },
      result: "You sell thirty turkeys to a restaurant. Thirty families in the neighborhood have no turkey and plenty to say."
    }
  },
  {
    id: "season_the_snowplow",
    title: "The Snowplow",
    tags: ["favors", "law"],
    when: { season: "winter" },
    cooldown: 16,
    speaker: "narrator",
    slots: { man: { person: "townsman" } },
    background: "bg.street",
    text: "Two feet of snow, and no city plow on your street in three days. {man} drives one and takes cash. Plowing the whole street wins the neighbors. Plowing only your driveway costs the same money and their goodwill.",
    left: {
      label: "Plow the whole street.",
      meters: { cash: "-s", respect: "+s" },
      result: "The whole street is plowed by noon, and only that street. The neighbors know exactly why, and bring you soup."
    },
    right: {
      label: "Plow just your own driveway.",
      meters: { cash: "-s", respect: "-s" },
      result: "Your driveway is clear and every other one is buried. The neighbors dig out by hand and look at your car the whole time."
    }
  },
  {
    id: "season_the_christmas_list",
    title: "The Christmas List",
    tags: ["collections", "rituals"],
    when: { season: "winter" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.bakery",
    text: "Christmas is when [[the shops|the stores|the shops]] on the route give a little extra, and when [[everybody on the route is broke|the route is broke|nobody has a dime]]. Asking for the usual extra squeezes them in public. Taking what they offer comes up short.",
    left: {
      label: "Take what they offer.",
      meters: { cash: "-s", respect: "+s" },
      result: "You take what they give and wish them a merry Christmas. The route remembers it in March, when you need them."
    },
    right: {
      label: "Ask for the usual extra.",
      meters: { cash: "+m", loyalty: "-s", heat: "+s" },
      result: "The extra comes in, every envelope. The butcher's wife cries in front of the whole store. The list looks very good in January."
    }
  },
  {
    id: "season_midnight_mass",
    title: "Midnight Mass",
    tags: ["rituals", "home"],
    when: { season: "winter" },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.church",
    text: "Midnight Mass at Saint Brendan's: made men in the front pews, their [[mothers|wives|mothers and wives]] in the back. The basket comes down your row. Everybody watches [[what you put in|your hand]], and a thin gift gets talked about until Easter.",
    left: {
      label: "Put a twenty in the basket.",
      meters: { cash: "-s", respect: "-s" },
      result: "You put in a folded twenty. The monsignor smiles at everyone the same. The usher, who's somebody's cousin, doesn't."
    },
    right: {
      label: "Give a thick envelope.",
      meters: { cash: "-m", respect: "+m" },
      result: "The envelope is thick enough that the usher has to hold the basket with both hands. The monsignor mentions the roof fund at the end of Mass."
    }
  },
  {
    id: "season_the_frozen_pier",
    title: "Ice on the Harbor",
    tags: ["scores", "money"],
    when: { season: "winter" },
    cooldown: 16,
    speaker: "narrator",
    slots: { swag: { pool: "swag" } },
    background: "bg.docks",
    text: "The harbor froze at pier nine, and a ship carrying {swag} is stuck in the ice. The crew could walk out tonight, if the ice holds. Walking out [[draws heat|brings heat|draws the heat]]. Waiting [[costs money|costs you money|costs cash]] and face.",
    left: {
      label: "Wait for the thaw.",
      meters: { cash: "-s", respect: "-s" },
      result: "You wait. The ship unloads in March, legally, and everybody on the crew talks about the night you didn't walk on the ice."
    },
    right: {
      label: "Walk out tonight.",
      meters: { cash: "+m", heat: "+s", loyalty: "-s" },
      result: "The ice holds, mostly. One man goes in to his waist and is very angry about it. The load comes off by sunrise."
    }
  },
  {
    id: "season_new_years",
    title: "New Year's Eve",
    tags: ["rituals", "crew"],
    when: { season: "winter", rank: { min: "capo" } },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.bar",
    text: "New Year's Eve at the Anchor Room, and the boss's table has a chair open. Wherever you are at midnight, the year starts there. Midnight with the boss costs your crew's feelings. Midnight with your crew costs his notice.",
    left: {
      label: "Midnight with your crew.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You count down with your own men and kiss their wives on the cheek. The boss's chair stays empty, and the boss notices."
    },
    right: {
      label: "Midnight at the boss's table.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You toast at the boss's table, where the photographs are taken. Your crew toasts without you, and talks about it in January."
    }
  },
  {
    id: "season_the_heating_bill",
    title: "Cold Apartment",
    tags: ["home", "favors"],
    when: { season: "winter" },
    maxPerRun: 1,
    speaker: "narrator",
    slots: { landlord: { person: "townsman" } },
    background: "bg.home",
    text: "The old couple downstairs from your mother have no heat, and their landlord, {landlord}, says the boiler is fine. Leaning on him fixes it and gets talked about. A space heater [[costs money|costs cash|costs you money]] and fixes nothing.",
    left: {
      label: "Lean on the landlord.",
      meters: { respect: "+m", heat: "+s" },
      result: "You talk to {landlord.first} in the basement, next to the boiler. It's fixed by morning. He moves to New Jersey in the spring."
    },
    right: {
      label: "Buy them a heater.",
      meters: { cash: "-s", respect: "-s" },
      result: "You buy them a space heater and a box of blankets. They're warm. The boiler is still broken, and the landlord still says it's fine."
    }
  },
  {
    id: "season_the_storm",
    title: "The Blizzard",
    tags: ["collections", "money"],
    when: { season: "winter" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.street",
    slots: { day: { pool: "day" } },
    text: "A blizzard closes Port Calder for [[four|three|five]] days, and the envelope still goes upstairs on {day}. [[Nothing counts as an excuse.|Nothing ever does.|Nothing has ever counted.]] Covering it yourself [[costs savings|costs your savings|empties your savings]]. Collecting in the snow makes the route hate you.",
    left: {
      label: "Cover it yourself.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You cover the envelope out of savings. Upstairs never hears about the blizzard. Your bank account remembers it until April."
    },
    right: {
      label: "Collect in the snow.",
      meters: { cash: "+s", respect: "-s", heat: "+s" },
      result: "You walk the route in the snow, knocking on closed doors. The shop owners pay, in their bathrobes, and tell everyone."
    }
  },
  {
    id: "season_the_snowball",
    title: "Snowballs",
    tags: ["home", "disputes"],
    when: { season: "winter", rank: { max: "soldier" } },
    cooldown: 20,
    speaker: "narrator",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid}, about eleven, dented your car with a rock in a snowball, and his father, who owns the bakery, watched. So did the street. Making the father pay looks hard. Laughing it off [[looks soft|looks weak|reads as soft]].",
    left: {
      label: "Make his father pay.",
      meters: { respect: "+s", cash: "+s", heat: "+s" },
      result: "You talk to his father about the dent. The father pays for the dent, and a little more. The kid never throws anything again."
    },
    right: {
      label: "Laugh it off.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You laugh and throw one back, without a rock. The kid's father sends over a box of pastry. The street decides you're soft."
    }
  },

  // ---- Spring ----
  {
    id: "season_lent",
    title: "Lent",
    tags: ["rituals", "home"],
    when: { season: "spring" },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.home",
    text: "It's Lent. Your mother has given up [[meat|meat and television|sweets]], and would like you to give up something too. She suggests the people you work for. She's only [[half joking|partly joking|a little joking]]. She suggests [[chocolate|chocolate, at least|chocolate, or cursing]] as a backup.",
    left: {
      label: "Give up chocolate.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You give up chocolate for forty days. Your mother says it's a start. The crew finds out and leaves [[chocolate|a chocolate bunny|a box of chocolates]] on your car."
    },
    right: {
      label: "Give up nothing.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You give up nothing. Your mother lights a candle for you every Sunday until Easter, and tells the priest why."
    }
  },
  {
    id: "season_easter_lamb",
    title: "Easter Lamb",
    tags: ["home", "favors"],
    when: { season: "spring" },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.home",
    text: "Easter at your [[aunt's|grandmother's|godmother's]]: [[twenty-two|nineteen|twenty-six]] people, [[two lambs|two lambs and a ham|a lamb the size of a dog]], and your [[cousin|second cousin|youngest cousin]], out on bail, who wants a word on the porch about a lawyer. The porch [[draws heat|brings heat|draws the heat]]. Avoiding him [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Stay inside. Avoid him.",
      meters: { loyalty: "-s", heat: "-s" },
      result: "You stay inside and eat three slices of cassata. Your cousin leaves early. Your aunt asks what you two fought about."
    },
    right: {
      label: "Go out on the porch.",
      meters: { cash: "-s", loyalty: "+s", heat: "+s" },
      result: "You give him a name and two thousand dollars for the retainer. He hugs you on the porch. A car parked across the street doesn't move."
    }
  },
  {
    id: "season_opening_day",
    title: "Opening Day",
    tags: ["vice", "money"],
    when: { season: "spring" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.bar",
    text: "Opening day, and every bar in Port Calder is taking bets on [[every pitch|every inning|every at-bat]]. So is [[a detective|a sergeant|a new detective]] from the gambling squad, watching. Taking every bet [[pays well|pays nicely|pays handsomely]] and draws him. Keeping it small leaves money on the table.",
    left: {
      label: "Keep the book small.",
      meters: { cash: "-s", heat: "-s" },
      result: "You take only the regulars, on a phone in the back. The gambling squad arrests a bookie from the other family on live television."
    },
    right: {
      label: "Take every bet.",
      meters: { cash: "+m", heat: "+m" },
      result: "You take every bet in three bars. The home team loses by eleven runs, which is the best thing that can happen to a bookmaker."
    }
  },
  {
    id: "season_tax_day",
    title: "April Fifteenth",
    tags: ["law", "money"],
    when: { season: "spring" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.office",
    text: "Tax day. Your [[accountant|tax man|bookkeeper]] needs something for the line that says [[occupation|occupation|“occupation”]], and the IRS reads it [[very closely|with a magnifying glass|twice]]. Self-employed [[draws heat|brings heat|draws the heat]]. A real job [[costs money|costs you money|costs cash]].",
    left: {
      label: "Lie. Say self-employed.",
      meters: { heat: "+s", respect: "+s" },
      result: "You write self-employed and a very small number. Your accountant sighs and signs it. Somewhere, a file gets a little thicker."
    },
    right: {
      label: "Declare a real job.",
      meters: { cash: "-m", heat: "-s" },
      result: "You declare yourself a sales consultant for a vending company and pay taxes on a salary you never got. The IRS is satisfied, for now."
    }
  },
  {
    id: "season_first_communion",
    title: "First Communion",
    tags: ["rituals", "crew"],
    when: { season: "spring", rank: { min: "capo" } },
    cooldown: 20,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.church",
    text: "{soldier}'s daughter makes her First Communion on Sunday. You're her godparent, which means a speech at the party and an envelope that the whole crew will hear about.",
    left: {
      label: "Big speech, big savings bond.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You give a savings bond for her college and a speech that makes {soldier.first} cry. His whole crew decides you're worth dying for."
    },
    right: {
      label: "A modest envelope.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "Your envelope is sensible and the speech is short. {soldier.first} thanks you politely. His wife counts the envelope in the kitchen."
    }
  },
  {
    id: "season_spring_cleaning",
    title: "Spring Cleaning",
    tags: ["law", "crew"],
    when: { season: "spring" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.yard",
    text: "Every spring the crew cleans the [[warehouse|garage|storage shed]] out back. This spring there are [[four|three|five]] things in it [[nobody will admit to owning|nobody remembers buying|that nobody will claim]], one very hard to explain. Selling [[draws heat|brings heat|draws the heat]]. The harbor [[costs money|costs you money|costs cash]].",
    left: {
      label: "Throw it all in the harbor.",
      meters: { cash: "-s", heat: "-m" },
      result: "Everything goes into the harbor at night, including some things that were probably worth money. The place has never been cleaner."
    },
    right: {
      label: "Sell what you can.",
      meters: { cash: "+m", heat: "+s" },
      result: "You sell all but one to a fence in the Flats. The last you keep in the back, under a tarp, for later."
    }
  },
  {
    id: "season_the_graduation",
    title: "Graduation",
    tags: ["home", "favors"],
    when: { season: "spring" },
    maxPerRun: 1,
    speaker: "narrator",
    slots: { kid: { person: "kid" } },
    background: "bg.church",
    text: "{kid}, your sister's son, has a scholarship to a college upstate and an offer from your crew, and asks what you think. The crew [[draws heat|brings heat|draws the heat]] on a boy. College [[costs loyalty|costs you loyalty|costs some loyalty]] with men who wanted him.",
    left: {
      label: "Tell him to join the crew.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "He stays. He's good at it, which is the worst thing you could find out about your sister's son."
    },
    right: {
      label: "Tell him to go to college.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "You tell him to go. He goes, and calls you every Sunday, and becomes an engineer, and never once asks what you do."
    }
  },
  {
    id: "season_saint_joseph",
    title: "Saint Joseph's Table",
    tags: ["rituals", "favors"],
    when: { season: "spring" },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.church",
    text: "The Saint Joseph's Day table: bread shaped like [[crosses|crowns|beards]], [[fava beans|fava beans and lemons|zeppole]], and poor families [[out the door|around the block|down the steps]]. Paying for the bread is cheap and quiet. Paying for everything costs a month's money, and makes your name.",
    left: {
      label: "Pay for the bread.",
      meters: { cash: "-s", respect: "+s" },
      result: "You pay for the bread, quietly, through the bakery. The women know anyway. Three of them light candles with your name on them."
    },
    right: {
      label: "Pay for everything.",
      meters: { cash: "-m", respect: "+m" },
      result: "You pay for the whole table, and then some. The line is longer next year, and your name is said out loud in the church hall."
    }
  },
  {
    id: "season_the_flood",
    title: "High Water",
    tags: ["money", "favors"],
    when: { season: "spring" },
    cooldown: 20,
    speaker: "narrator",
    slots: { business: { pool: "business" } },
    background: "bg.street",
    text: "Spring rain flooded {business}. The insurer says it was the wrong kind of water, and the owner says protection covers acts of God. Paying for pumps [[costs money|costs cash|costs you money]]. Leaning on the adjuster [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Pay for the pumps.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You pay for the pumps and two men to run them. The owner is grateful. Protection, it turns out, means whatever you decide."
    },
    right: {
      label: "Lean on the insurance man.",
      meters: { cash: "+s", heat: "+s" },
      result: "The insurance adjuster discovers that the water was the right kind after all. The owner gets a check, and you get a piece of it."
    }
  }
]);
