// Core cards with no conditions at all. They read correctly at every rank and in
// every life, name no recurring character except through a role, and so are always
// available. Every rank needs at least three of these (DESIGN.md 10.8, rule 11).
Game.pack("mafia").cards([
  {
    id: "any_the_wedding",
    title: "The Thickness of an Envelope",
    tags: ["rituals", "money"],
    speaker: "groom",
    slots: { groom: { person: "wiseguy" } },
    background: "bg.church",
    text: "{groom} is getting married Saturday. Three hundred guests, and every envelope is opened Sunday morning at the kitchen table, out loud. People here have been judged forever by the thickness of an envelope.",
    left: {
      label: "Give what's proper.",
      meters: { cash: "-s", respect: "-m" },
      result: "Your envelope is read out between an uncle's and a dentist's. Nobody whistles. Nobody ever forgets a number, either."
    },
    right: {
      label: "Give more than you have.",
      meters: { cash: "-m", respect: "+s", loyalty: "+s" },
      schedule: [{ card: "csq_the_groom_remembers", in: [6, 14], chance: 0.5, carry: ["groom"], note: "{groom.first} says he owes you for life." }],
      add: { style_generous: 1 },
      result: "The bride's mother reads the number twice. {groom.first} finds you by the bar and holds your face in both hands."
    }
  },
  {
    id: "any_the_funeral",
    title: "Every Face on the Steps",
    tags: ["rituals", "law"],
    speaker: "narrator",
    slots: { dead: { person: "wiseguy" } },
    background: "bg.church",
    text: "They're burying {dead} from Our Lady of the Tides. Across the street, a van with [[a ladder nobody has ever climbed|tinted windows|a florist's name misspelled on the side]] is photographing every face on the steps. Everyone who matters will be on those steps.",
    left: {
      label: "Stand on the steps.",
      meters: { loyalty: "+m", respect: "+s", heat: "+m" },
      result: "You stand where you can be seen, by everyone. In a week a clerk in a federal building pins your face to a board."
    },
    right: {
      label: "Send a wreath. Stay away.",
      meters: { heat: "-m", loyalty: "-s" },
      result: "Your wreath stands in for you, and people notice who's standing in for whom. The van gets everyone but you."
    }
  },
  {
    id: "any_the_roof",
    title: "Out of Bake Sales",
    tags: ["favors", "rituals"],
    speaker: "priest",
    slots: { priest: { person: "civilian" } },
    background: "bg.church",
    text: "The roof at Our Lady of the Tides won't survive the winter, and the parish is out of bake sales. {priest}, who chairs the committee, doesn't ask where your money comes from. {priest.he|cap} asks if it would like to do some good.",
    left: {
      label: "Put a twenty in the plate.",
      meters: { cash: "-s", respect: "-m" },
      result: "{priest.first} thanks you in exactly the voice people use for a twenty. The bucket under the leak gets a second bucket."
    },
    right: {
      label: "Pay for the roof.",
      meters: { cash: "-l", respect: "+m" },
      schedule: [{ card: "csq_the_plaque", in: [5, 12], chance: 0.6, carry: ["priest"] }],
      add: { style_generous: 1 },
      result: "There's a brass plate now, by the font, with a name on it that isn't quite yours. Everybody knows whose roof it is."
    }
  },
  {
    id: "any_the_number_hits",
    title: "4-4-4",
    tags: ["vice", "money"],
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["big"] } },
    background: "bg.street",
    text: "The number came up [[4-4-4|7-7-7|1-1-1]], and half the neighborhood had it, because half the neighborhood dreamed about the same dead [[priest|butcher|mailman]]. The bank is short {sum}. People are lining up [[outside the candy store|at the candy store door|around the candy store]] with their slips.",
    left: {
      label: "Pay half. Blame a misprint.",
      meters: { cash: "-m", respect: "-l" },
      set: ["did_short_the_number"],
      result: "You pay fifty cents on the dollar and say the newspaper printed it wrong. Old women tell you what you are, to your face."
    },
    right: {
      label: "Pay every slip.",
      meters: { cash: "-l", respect: "+l" },
      set: ["did_pay_every_slip"],
      add: { style_generous: 1 },
      result: "Every slip, in cash, on the candy store counter. It hurts for a month. They play twice as much the week after."
    }
  },
  {
    id: "any_the_front",
    title: "A Legitimate Third",
    tags: ["money"],
    speaker: "owner",
    slots: {
      owner: { person: "civilian" },
      shop:  { pool: "business", tags: ["protected"] },
      sum:   { pool: "sum", tags: ["big"] }
    },
    text: "{owner} is selling a third of {shop}, on paper, to anyone with {sum} and no questions. A legitimate third of something can explain a car. It can explain most things.",
    left: {
      label: "Lend {owner.him} the money instead.",
      meters: { cash: "+m", heat: "+s" },
      result: "No paper, three points. {owner.first} pays every week and tells nobody. Almost nobody. People like to explain their troubles."
    },
    right: {
      label: "Buy the third.",
      meters: { cash: "-l", heat: "-m" },
      result: "You sign in four places. You now have a job title, a tax form, and an opinion about the price of awnings."
    }
  },
  {
    id: "any_friday_envelope",
    title: "Called Disappointing",
    tags: ["money"],
    speaker: "boss",
    slots: { boss: { role: "superior" } },
    background: "bg.office",
    text: [
      { when: { any: [ { flags: { has: ["did_light_envelope"] } }, { count: { style_greedy: { min: 3 } } } ] },
        say: "[[Friday|Friday again|Friday, and the count]]. {boss|cap} counts your envelopes [[twice|twice over|two times]] these days, and does it while you watch. This one is about two thirds of last week's, and last week's was called [[disappointing|disappointing|thin]]." },
      "Friday. {boss|cap} expects the envelope by [[noon|two|the end of lunch]], and it has been a [[slow|strange|wet|short]] week. What you have is about two thirds of what you had last Friday, and last Friday was called [[disappointing|disappointing|a disappointment|thin]]."
    ],
    left: {
      label: "Make it whole from your pocket.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You top it up with your own money and hand it over like it was never light. It's counted. Nothing is said. That's a yes."
    },
    right: {
      label: "Shave it. Blame the week.",
      meters: { cash: "+m", loyalty: "-m" },
      add: { style_greedy: 1 },
      result: "You keep a little back and talk about the weather. The envelope is weighed in one hand, for a long time."
    }
  },
  {
    id: "any_what_they_say",
    title: "Through a Hot Towel",
    tags: ["disputes"],
    cooldown: 16,
    speaker: "narrator",
    background: "bg.street",
    slots: { barber: { person: "townsman" } },
    text: [
      { when: { count: { style_violent: { min: 3 } } },
        say: "At {barber}'s shop you hear your own name from the next chair, through a hot towel. The barber says you put a man through a car window, feet last, and then went to lunch. The details are wrong. The lunch is right." },
      { when: { count: { style_greedy: { min: 3 } } },
        say: "At {barber}'s shop you hear your own name from the next chair, through a hot towel. The barber says you'd take the pennies off a dead man's eyes and complain about the denomination." },
      { when: { count: { style_generous: { min: 3 } } },
        say: "At {barber}'s shop you hear your own name from the next chair, through a hot towel. The barber says you're good for a touch: rent, bail, a headstone. He's giving the customer your hours." },
      { when: { count: { style_quiet: { min: 3 } } },
        say: "At {barber}'s shop, through a hot towel, you hear the barber describing somebody from the crew. He can't come up with the name. He means you. He has cut your hair for years." },
      "At {barber}'s [[shop|place|barbershop]], through a hot towel, you hear the barber telling a story about the crew. You are in it for one sentence, as “the other one.”"
    ],
    left: {
      label: "Sit up. Introduce yourself.",
      meters: { respect: "+m", heat: "+s" },
      result: "You sit up with the towel in your hand. The shop goes silent. The story improves a great deal in the retelling, and travels."
    },
    right: {
      label: "Stay quiet. Let it go.",
      meters: { respect: "-m", heat: "-m" },
      add: { style_quiet: 1 },
      result: "You let him talk. He gets most of it wrong. When the towel comes off he goes the color of the towel, and you tip [[as usual|double|exactly as usual]]."
    }
  },
  {
    id: "any_the_laundry",
    title: "Smelling Like Nothing at All",
    tags: ["money"],
    speaker: "narrator",
    background: "bg.office",
    text: "[[This week's|This month's|Friday's|The weekend's]] cash smells like where it came from: smoke, sweat, and [[fried onions|cheap aftershave|the inside of a sock]]. For [[twelve|ten|fifteen]] points it can go through the [[car wash|laundromats|parking lots]] and come back smelling like nothing at all.",
    left: {
      label: "Spend it dirty.",
      meters: { respect: "+s", heat: "+s" },
      result: "You peel twenties onto bars all over town. People like a person who pays in cash. So do the people who watch people."
    },
    right: {
      label: "Wash it.",
      meters: { cash: "-s", heat: "-m" },
      result: "It comes back in a bank envelope, thinner and blameless. You could show it to a nun. You could show it to an auditor."
    }
  }
]);
