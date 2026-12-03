// More of the Capo deck (DESIGN.md 8.2). The everyday trouble of running a crew:
// their wives, their tempers, their jail time, and the captains next door.
Game.pack("mafia").cards([

  {
    id: "capo_the_airport_job",
    title: "The Airport",
    tags: ["scores", "orders"],
    when: { rank: "capo" },
    cooldown: 14,
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.yard",
    text: "{soldier} has a man inside the airport cargo terminal and a plan on a cocktail napkin. Four trucks, one night, no guns. He wants your blessing. The napkin is very detailed.",
    left: {
      label: "Green-light it.",
      meters: { cash: "+m", heat: "+s" },
      result: "Four trucks, one night, no guns. The papers call it the biggest cargo theft in Port Calder history. {soldier.first} frames the napkin."
    },
    right: {
      label: "Send it upstairs.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You send the napkin upstairs. The job happens anyway, with another crew, and your envelope from it is very thin and very polite."
    }
  },
  {
    id: "capo_the_soldiers_wife",
    title: "His Wife",
    tags: ["home", "crew"],
    when: { rank: "capo" },
    cooldown: 14,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.home",
    text: "{soldier}'s wife comes to your house, which wives don't do. He's gambling the rent away at a game you run. She'd like you to know that, and she'd like you to look at her while she says it.",
    left: {
      label: "Pay the rent, quietly.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You pay the rent for six months, through the landlord. {soldier.first} never finds out. His wife sends a tray of lasagna every Easter."
    },
    right: {
      label: "Bar him from the game.",
      meters: { respect: "+s", cash: "-s", loyalty: "-s" },
      result: "You bar him from your game. He finds another game, across the river, run by people who don't know his wife."
    }
  },
  {
    id: "capo_the_transfer",
    title: "A Transfer",
    tags: ["crew", "rivals"],
    when: { rank: "capo" },
    cooldown: 16,
    speaker: "kid",
    slots: { kid: { person: "wiseguy" }, capo: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{kid}, an earner in {capo}'s crew, wants to move over to yours. He brings a book, two trucks, and a long list of things {capo.first} has done wrong. Some of it is true.",
    left: {
      label: "Take him.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "{kid.first} moves over with his book and his list. {capo.first} takes it to the boss, who says these things happen, and writes it down."
    },
    right: {
      label: "Send him back.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You send him back with a note. {capo.first} reads the note and thanks you at dinner. {kid.first} never brings anybody anything again."
    }
  },
  {
    id: "capo_the_inspector",
    title: "The Club",
    tags: ["law", "money"],
    when: { rank: "capo" },
    cooldown: 14,
    speaker: "inspector",
    slots: { inspector: { person: "civilian" } },
    background: "bg.office",
    text: "A city fire inspector, {inspector}, would like to inspect your social club. Nobody has inspected the club since 1962. There's a card table in the back room that seats twelve and is never empty.",
    left: {
      label: "Bribe {inspector.him} to skip it.",
      meters: { cash: "-s", heat: "-s" },
      result: "You make a donation to the firemen's widows fund. {inspector.first} signs the form in the car without getting out."
    },
    right: {
      label: "Let the inspector in.",
      meters: { heat: "+s", respect: "+s" },
      result: "{inspector.first} finds the card table, eleven men, and one exit. The citation is for the exit. The story is for everyone downtown."
    }
  },
  {
    id: "capo_short_upstairs",
    title: "Short Upstairs",
    tags: ["collections", "orders"],
    when: { rank: "capo" },
    cooldown: 12,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.bakery",
    text: "Your envelope goes upstairs on Friday. {soldier}'s piece of it hasn't come in, and he isn't answering the phone. The envelope goes upstairs on Friday either way. It's Thursday night.",
    left: {
      label: "Send it light.",
      meters: { loyalty: "-m", cash: "+s" },
      result: "The envelope goes up light, with a note. Upstairs reads the note and says nothing. Upstairs saying nothing is the loudest thing in Port Calder."
    },
    right: {
      label: "Cover it yourself.",
      meters: { cash: "-s", loyalty: "+s" },
      result: "You cover it out of your own pocket. The envelope goes up full. {soldier.first} shows up Monday with a tan and no explanation."
    }
  },
  {
    id: "capo_the_parking_spot",
    title: "A Parking Spot",
    tags: ["law", "crew"],
    when: { rank: "capo" },
    cooldown: 14,
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" }, victim: { person: "townsman" } },
    background: "bg.street",
    text: "{soldier} put {victim}, a schoolteacher, in the hospital over a parking spot. It was a good spot. The newspaper has a photograph of the teacher's car, and of {soldier.first}, and of your social club.",
    left: {
      label: "Pay the teacher.",
      meters: { cash: "-s", heat: "-s" },
      result: "{victim.first} gets a new car, a summer in Florida, and a sudden case of forgetting faces. {soldier.first} gets a lecture and parks on the street."
    },
    right: {
      label: "Back your man.",
      meters: { respect: "+s", heat: "+s" },
      add: { style_violent: 1 },
      result: "You back him. The teacher doesn't testify. The newspaper runs a second photograph, of you this time, and calls you a captain."
    }
  },
  {
    id: "capo_the_christmas_party",
    title: "The Crew's Christmas",
    tags: ["rituals", "crew"],
    when: { rank: "capo", season: "winter" },
    cooldown: 16,
    speaker: "narrator",
    background: "bg.bar",
    text: "The crew's Christmas party: twenty men, their wives, a priest who's also somebody's cousin, and a Santa who used to be a bookmaker. The other captains will hear exactly how much you spent.",
    left: {
      label: "Throw a big one.",
      meters: { cash: "-s", loyalty: "+m" },
      result: "Lobster, a band, and a Santa with a sack of envelopes. The wives talk about it until Easter. So does the FBI, whose van is parked outside."
    },
    right: {
      label: "Skip the party. Cash gifts.",
      meters: { cash: "-s", respect: "-s" },
      result: "Everybody gets an envelope and a handshake. It's more money than a party. Nobody remembers it by New Year's."
    }
  },
  {
    id: "capo_two_bookies",
    title: "Two Bookies",
    tags: ["disputes", "money"],
    when: { rank: "capo" },
    cooldown: 12,
    speaker: "narrator",
    slots: { old: { person: "wiseguy" }, young: { person: "wiseguy" }, bar: { pool: "bar" } },
    background: "bg.bar",
    text: "Two of your bookmakers both claim {bar}. {old} has taken bets there since Korea. {young} takes three times as much, on a phone with a long cord.",
    left: {
      label: "The old man keeps it.",
      meters: { respect: "+s", cash: "-s" },
      result: "{old.first} keeps the bar. {young.first} keeps the phone, and moves it two doors down, and takes every bet the old man used to."
    },
    right: {
      label: "Give it to the earner.",
      meters: { cash: "+s", respect: "-s" },
      result: "{young.first} gets the bar. {old.first} retires to a stool at the end of it and tells everybody who comes in what you did."
    }
  },
  {
    id: "capo_the_newspaper",
    title: "The Chart",
    tags: ["law", "crew"],
    when: { rank: "capo" },
    cooldown: 18,
    speaker: "narrator",
    background: "bg.street",
    text: "The [[Sunday Ledger|Evening Call|Sunday Call]] runs a chart of the Port Calder family, with photographs. You're on it, in a square, with lines up to the boss and down to your crew. The FBI reads the paper too. Your mother has bought [[six|ten|eight]] copies.",
    left: {
      label: "Frame it for the club.",
      meters: { respect: "+s", heat: "+s" },
      result: "You have the chart framed and hang it in the club. The crew loves it. A man from the FBI comes by to see it, and he loves it too."
    },
    right: {
      label: "Stay out of sight a while.",
      meters: { heat: "-m", cash: "-s" },
      result: "You stop going anywhere the photographer could find you. The crew earns less without you. Your mother sends [[the copies to Palermo|every copy to her sister|the copies to the cousins in Naples]]."
    }
  },
  {
    id: "capo_the_man_inside",
    title: "Upstate",
    tags: ["crew", "favors"],
    when: { rank: "capo" },
    cooldown: 16,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.home",
    text: "{soldier} is doing five years upstate and hasn't said a word. He has a wife, two kids, and a mortgage. Every soldier in your crew is watching what happens to the mortgage.",
    left: {
      label: "Pay it every month.",
      meters: { cash: "-s", loyalty: "+m" },
      result: "The mortgage gets paid every month, on time. {soldier.first} writes you a letter from upstate, which you burn, and keep."
    },
    right: {
      label: "Pay once, at Christmas.",
      meters: { cash: "-s", loyalty: "-m" },
      result: "You send something at Christmas. {soldier.first}'s wife sends it back. Every soldier in your crew does the math on five years."
    }
  },
  {
    id: "capo_the_loan",
    title: "Two of Your Men",
    tags: ["crew", "rivals"],
    when: { rank: "capo" },
    cooldown: 14,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{capo}, a captain from Ferry Street, would like to borrow two of your soldiers for a job on Saturday. He doesn't mention a cut. He mentions, twice, how well the two of you've always gotten along.",
    left: {
      label: "Ask for a cut.",
      meters: { cash: "+s", loyalty: "-s" },
      result: "You ask for a quarter. {capo.first} pays it, smiling, and from now on borrows his soldiers from somebody else."
    },
    right: {
      label: "Lend them.",
      meters: { loyalty: "+s", cash: "-s" },
      result: "You lend them. The job goes fine. Your soldiers come back with stories about how generous {capo.first} is, and new watches."
    }
  },
  {
    id: "capo_the_rumor_upstairs",
    title: "Word Is",
    tags: ["rivals", "orders"],
    when: { rank: "capo", turn: { min: 20 } },
    cooldown: 20,
    speaker: "narrator",
    background: "bg.linen",
    text: "Word is you're being looked at for something [[bigger|bigger|upstairs]][[| soon|, maybe this year]]. The underboss has heard [[the word|it|the word]] too. He has stopped saying hello [[at the club|at Mass|at the bakery]], and started saying your full name, slowly, like he is reading it off a list.",
    left: {
      label: "Kiss the ring.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You bring the underboss a case of wine from your cousin's vineyard and tell him the rumor is ridiculous. He drinks the wine. He doesn't believe you."
    },
    right: {
      label: "Let the rumor run.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You let it run. Captains start saying hello to you first. The underboss starts saying hello to nobody at all."
    }
  }
]);
