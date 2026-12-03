// Lifelines (DESIGN.md 7.5 and 14.7). Each cancels one meter ending, once per run,
// at most 2 per run. Both choices pull the meter back by at least l, and both cost
// something. The engine shows the first one in pack order whose when passes, so the
// file order is the priority order where two share an edge (none do yet).
Game.pack("mafia").cards([

  {
    id: "life_the_retainer",
    kind: "lifeline",
    title: "The Retainer",
    intercepts: { meter: "heat", edge: "max" },
    when: { flags: { has: ["did_pay_retainer"] } },
    speaker: "lindqvist",
    background: "bg.office",
    text: "The warrant is typed and waiting for a signature. {lindqvist} has known since [[Tuesday|Monday|Thursday]], because you paid him to know [[early|first|before anyone]]. His plan costs a fortune. Pleading to something small costs face.",
    left: {
      label: "Pay what he asks.",
      meters: { heat: "-l", cash: "-xl" },
      result: "{lindqvist} finds a problem with the wiretap affidavit, a judge who agrees, and a new boat. The warrant never gets its signature."
    },
    right: {
      label: "Plead to something small.",
      meters: { heat: "-l", respect: "-m", cash: "-s" },
      result: "You plead to a gambling charge from 1974 that nobody remembers. Ninety days, suspended. Everyone at the bakery remembers."
    }
  },
  {
    id: "life_too_clean_prokop",
    kind: "lifeline",
    title: "A Favor From a Friend",
    intercepts: { meter: "heat", edge: "min" },
    when: { cast: { prokop: { status: "active", bond: { min: 1 } } } },
    speaker: "prokop",
    background: "bg.street",
    text: "{prokop} finds you first. “People are saying nobody's that clean.” He takes out his cuffs: disorderly conduct, home for dinner. Taking the small arrest [[costs money|costs cash|costs you money]]. Swinging at him makes it real, and hot.",
    left: {
      label: "Take the small arrest.",
      meters: { heat: "+l", cash: "-s" },
      set: ["owes_prokop"],
      result: "One night in a cell. It's the nicest thing anyone has done for you all year."
    },
    right: {
      label: "Swing at him. Make it real.",
      meters: { heat: "+xl", respect: "+s" },
      cast: { prokop: { bond: -1, remember: "split_lip" } },
      result: "It looks great. His lip looks less great. He'll remember it was his idea and that it still hurt."
    }
  },
  {
    id: "life_the_coffee_can",
    kind: "lifeline",
    title: "The Coffee Can",
    intercepts: { meter: "cash", edge: "min" },
    when: { cast: { bernie: { status: "active", bond: { min: 2 } } } },
    speaker: "bernie",
    background: "bg.home",
    text: "There's no money, and you owe people who don't take [[checks|excuses|IOUs]]. {bernie} comes back from [[the freezer|the back of the pantry|the closet]] with a heavy coffee can. Taking it is {bernie.his} savings. A loan [[costs face|costs you face|costs some face]].",
    left: {
      label: "Take the coffee can.",
      meters: { cash: "+l", loyalty: "+s" },
      cast: { bernie: { bond: -1, remember: "took_the_can" } },
      result: "You take it. {bernie} puts the empty can back where it was, where {bernie.he} will see it every day."
    },
    right: {
      label: "Take it as a loan.",
      meters: { cash: "+l", respect: "-s" },
      result: "You write {bernie.him} an IOU on a napkin, with interest. {bernie} files it in the coffee can, which is now a filing cabinet."
    }
  },
  {
    id: "life_offshore",
    kind: "lifeline",
    title: "Offshore",
    intercepts: { meter: "cash", edge: "max" },
    when: { cast: { decimal: { status: "active", bond: { min: 2 } } } },
    speaker: "decimal",
    background: "bg.office",
    text: "You have too much money and nowhere to explain it, and an accountant with a sensible haircut is asking. {decimal} has a bank on an island. Sending it there costs his favor. A restaurant to lose it in draws heat.",
    left: {
      label: "Send it to the island.",
      meters: { cash: "-l", loyalty: "-s" },
      set: ["owes_decimal"],
      result: "The money goes to the island. You get a statement every quarter in {decimal}'s handwriting, and you have to take his word for it."
    },
    right: {
      label: "Buy a restaurant.",
      meters: { cash: "-l", heat: "+s" },
      result: "{decimal} sets you up with a restaurant that loses money beautifully. The veal is terrible. The books are a work of art."
    }
  },
  {
    id: "life_renzo_steps_in",
    kind: "lifeline",
    title: "Renzo Steps In",
    intercepts: { meter: "respect", edge: "min" },
    when: { cast: { renzo: { status: "active", bond: { min: 2 } } } },
    speaker: "renzo",
    background: "bg.bar",
    text: "A kid with something to prove is coming for you tonight. {renzo} hears first, puts on his [[good jacket|good jacket and his ring|church coat]], and tells you to stay [[home|home tonight|inside]]. Staying home costs him. Going with him [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Stay home.",
      meters: { respect: "+l", loyalty: "-s" },
      cast: { renzo: { status: "away", remember: "took_your_beating" } },
      result: "{renzo} meets the kid on Ferry Street. Both of them go away, the kid to the hospital and {renzo} upstate. He sends a postcard: “Worth it.”"
    },
    right: {
      label: "Go with him.",
      meters: { respect: "+l", heat: "+m" },
      cast: { renzo: { status: "away" } },
      result: "You go together. The kid backs down in front of the whole street. A week later {renzo} takes the charge for both of you, and goes upstate smiling."
    }
  },
  {
    id: "life_kiss_the_ring",
    kind: "lifeline",
    title: "Kiss the Ring",
    intercepts: { meter: "respect", edge: "max" },
    when: { cast: { deacon: { status: "active", bond: { min: 1 } } } },
    speaker: "deacon",
    background: "bg.church",
    text: "People say your name like it means more than {deacon}'s, and somebody has noticed. {deacon|cap} sends for you on a Sunday, after [[Mass|the eleven o'clock|the christening]], in front of everybody, and holds out his hand.",
    left: {
      label: "Kiss the ring, kneeling.",
      meters: { respect: "-xl", loyalty: "+m" },
      result: "You kneel on the church steps and kiss his ring in front of the whole parish. Your name gets smaller. Your life gets longer."
    },
    right: {
      label: "Kiss it, standing.",
      meters: { respect: "-l", loyalty: "+s", heat: "+s" },
      cast: { deacon: { bond: -1 } },
      result: "You bend at the waist and not one inch more. {deacon|cap} smiles. It's enough, this time, and everyone saw exactly how much."
    }
  },
  {
    id: "life_crumbs_vouches",
    kind: "lifeline",
    title: "Crumbs Vouches",
    intercepts: { meter: "loyalty", edge: "min" },
    when: { cast: { crumbs: { status: "active", bond: { min: 2 } } } },
    speaker: "crumbs",
    background: "bg.bakery",
    text: "Nobody trusts you anymore, and in this family that's a sentence with a date on it. Then {crumbs} stands up at the Sunday table and says he'll answer for you. Letting him costs money, for good. Standing with him [[costs face|costs you face|costs some face]].",
    left: {
      label: "Let him answer for you.",
      meters: { loyalty: "+l", cash: "-m" },
      result: "{crumbs} answers for you. You're his now, completely, and his envelope from you doubles, starting this Friday."
    },
    right: {
      label: "Stand up next to him.",
      meters: { loyalty: "+l", respect: "-m" },
      cast: { crumbs: { bond: 1 } },
      result: "You stand up next to him. Two men saying the same thing isn't twice as convincing, but it's enough. {crumbs} buys the cannoli."
    }
  },
  {
    id: "life_bernie_says_no",
    kind: "lifeline",
    title: "Bernie Says No",
    intercepts: { meter: "loyalty", edge: "max" },
    when: { cast: { bernie: { status: "active", bond: { min: 2 } } } },
    speaker: "bernie",
    background: "bg.home",
    text: "Somebody has to take the weight for the warehouse, and it should be someone reliable. You're packing a bag. {bernie} takes it out of your hands and says no. Staying costs the family's trust. Paying a stand-in costs that and money.",
    left: {
      label: "Listen. Don't take the fall.",
      meters: { loyalty: "-l", respect: "-m" },
      result: "You don't take the weight. A younger man does. The family remembers who made the decision, and it wasn't you."
    },
    right: {
      label: "Pay someone to take the fall.",
      meters: { loyalty: "-l", cash: "-m" },
      result: "You pay a man from Ferry Street to take the weight. It costs a lot. {bernie} unpacks your bag and doesn't say anything, which is kind."
    }
  },
  {
    id: "life_widows_fund",
    kind: "lifeline",
    title: "The Widows and Orphans Fund",
    intercepts: { meter: "cash", edge: "min" },
    when: { cast: { dunleavy: { status: "active", bond: { min: 2 } } } },
    speaker: "dunleavy",
    background: "bg.docks",
    text: "You're behind with [[everyone|everyone, the bookie included|the landlord and the bookie]]. {dunleavy} pours [[tea|coffee|two fingers of whiskey]] and slides you an envelope from the widows and orphans fund. Taking it costs face. A loan costs the crew, later.",
    left: {
      label: "Take it, with thanks.",
      meters: { cash: "+l", respect: "-m" },
      cast: { dunleavy: { bond: -1 } },
      result: "You take it. She writes you a receipt in green ink. Everyone on the waterfront knows whose money you're spending."
    },
    right: {
      label: "Take it as a loan.",
      meters: { cash: "+l", loyalty: "-m" },
      result: "You insist on a loan, at union rates. She agrees, and charges the crew's trucks a toll on pier six until it's paid."
    }
  },
  {
    id: "life_nico_holds",
    kind: "lifeline",
    title: "Nico Holds the Crew",
    intercepts: { meter: "loyalty", edge: "min" },
    when: { cast: { nico: { status: "active", bond: { min: 1 } } } },
    speaker: "nico",
    background: "bg.yard",
    text: "Vic's crew is ready to walk, all of them, tonight. {nico} gets there first and stands in the yard, about to tell them what Vic would have said. Letting him speak costs you face. Paying them to stay [[costs money|costs you money|costs cash]].",
    left: {
      label: "Let him speak for you.",
      meters: { loyalty: "+l", respect: "-m" },
      cast: { nico: { bond: 1 } },
      result: "The crew stays. They stay for {nico}, and everybody in the yard knows it, including you."
    },
    right: {
      label: "Pay them to stay.",
      meters: { loyalty: "+l", cash: "-m" },
      result: "You pay every man a month in advance, in the yard, by hand. {nico} watches you count. The crew stays, for now."
    }
  }
]);
