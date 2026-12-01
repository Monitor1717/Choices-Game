// Succession (DESIGN.md 14.9): the city remembers the last career. Every card here needs
// a last life of a certain kind, and talks about that person as a stranger, because the new
// career is not an heir. The last one's pronoun is unknown, so no card uses one for them.
// Each card shows at most once, early in the career.
Game.pack("mafia").cards([
  {
    id: "last_the_same_walk",
    title: "The Same Walk",
    tags: ["law"],
    when: { last: { type: ["arrest"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.street",
    text: "A patrolman on Kiln Street stops you for nothing and takes his time with your license. “You have the same walk as {last.first},” he says. “{last.first} is upstate now. Walked right into it.”",
    left: {
      label: "Say nothing.",
      meters: { heat: "-m", respect: "-s" },
      result: "You say nothing. He writes nothing. He watches you all the way to the corner, which is the point of the exercise."
    },
    right: {
      label: "Deny knowing {last.first}.",
      meters: { respect: "+s", heat: "+m" },
      result: "He laughs. “Everybody heard of {last.first},” he says, and writes your name in his notebook, under a name you've never met."
    }
  },
  {
    id: "last_the_commissary",
    title: "The Coffee Can",
    tags: ["favors", "crew"],
    when: { last: { type: ["arrest"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} passes a coffee can down the counter. It's for {last.name}, upstate, who never gave anybody up. Commissary, stamps, a lawyer for the appeal. Everybody puts in. Everybody watches who doesn't.",
    left: {
      label: "Keep your money.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You keep it. Somebody upstate will hear that the new one wouldn't chip in, and so will everybody down here."
    },
    right: {
      label: "Put in.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You put in. You never met {last.first}. {crumbs} notices that you didn't ask who it was for."
    }
  },
  {
    id: "last_the_lawyer_lost",
    title: "A Client Who Listens",
    tags: ["law"],
    when: { last: { type: ["arrest"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "lindqvist",
    background: "bg.booth",
    text: "{lindqvist} sits down in your booth uninvited. He represented {last.name}, he says, and lost, because his client used the telephone like a confessional. He'd like a client who listens. His retainer is reasonable.",
    left: {
      label: "Refuse the retainer.",
      meters: { respect: "+s", heat: "+m" },
      result: "“Neither did {last.first},” he says. He leaves you the check for his coffee."
    },
    right: {
      label: "Pay the retainer.",
      meters: { cash: "-m", heat: "-s" },
      set: ["did_pay_retainer"],
      result: "He takes the envelope and tells you three things about telephones that you'll remember for the rest of your life."
    }
  },
  {
    id: "last_the_auction",
    title: "Government Surplus",
    tags: ["money"],
    when: { last: { type: ["arrest"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.street",
    text: "The government is auctioning what it took from {last.name}: a Lincoln, two televisions, and a set of golf clubs nobody ever saw used. The crew says it's bad luck to bid. The Lincoln is very cheap.",
    left: {
      label: "Buy the Lincoln.",
      meters: { cash: "-s", respect: "+m" },
      result: "You buy it for less than a used Buick. It runs beautifully. Nobody on the crew will ride in it."
    },
    right: {
      label: "Skip the auction.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You let it go. The crew approves, in the way of men who think bad luck is catching."
    }
  },
  {
    id: "last_the_tier",
    title: "A Message From Upstate",
    tags: ["crew"],
    when: { last: { type: ["arrest"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "con",
    slots: { con: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{con}, two weeks out of Kiln County, shared a tier with {last.name} for three years. He has a message for whoever does the old work now. He thinks that's you. It costs a drink to hear it.",
    left: {
      label: "Buy the drink.",
      meters: { cash: "-m", heat: "-s" },
      result: "The message is a name, and a warning about it. {con.first} drinks four more on your tab to make sure you understood."
    },
    right: {
      label: "Deny knowing {last.first}.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "“Nobody did,” {con.first} says. “That was the problem.” He takes the message across the room, to somebody who buys."
    }
  },
  {
    id: "last_the_parole_letter",
    title: "A Letter for the Board",
    tags: ["home", "law"],
    when: { last: { type: ["arrest"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.church",
    text: "{last.first}'s mother is collecting letters for the parole board. She has one from a priest, one from a grocer, and one from a Little League coach. She'd like one from somebody in the life, whose name means something.",
    left: {
      label: "Write the letter.",
      meters: { respect: "+m", heat: "+s" },
      result: "You write that {last.first} is a changed person. You've never met {last.first}. The board reads your name and sets the next hearing four years out."
    },
    right: {
      label: "Send flowers instead.",
      meters: { cash: "-s", heat: "-m" },
      result: "You send flowers. She sends them back, with a note that says {last.first} would have written the letter for you."
    }
  },
  {
    id: "last_the_phones",
    title: "On Foot",
    tags: ["orders"],
    when: { last: { type: ["arrest"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "Since {last.name} went away, {crumbs} blames the telephone, and has banned it from the bakery. Business is done on foot now, and somebody has to walk it. He'd like that to be you, at five in the morning.",
    left: {
      label: "Refuse. Use the phone.",
      meters: { loyalty: "-s", heat: "+m" },
      result: "“{last.first} was careful,” {crumbs} says. He lets you use the phone. He also stops telling you things."
    },
    right: {
      label: "Walk the route on foot.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You walk it all winter. You learn every alley in the Flats, and every dog in every alley."
    }
  },
  {
    id: "last_the_carnations",
    title: "Carnations",
    tags: ["rituals"],
    when: { last: { ending: ["tapped_out", "a_joke", "corner_boy", "somebodys_example", "family_dinner", "what_youre_owed", "balanced", "loose_end", "the_name_you_knew", "what_the_driver_heard", "wrong_car", "burned", "forgiven", "low_tide", "the_second_funeral", "scab", "kitchen_fire", "handler_promotion", "old_colors", "last_of_them", "the_spot", "line_of_duty", "till_death", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.street",
    text: "Somebody still leaves carnations on the corner of Kiln and Ferry, where they found {last.name}. The crew would like the corner to stop being a shrine. It's bad for business, and worse for the people who did it.",
    left: {
      label: "Leave the flowers.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You leave them. Every week there are new ones. Every week the crew walks the long way around."
    },
    right: {
      label: "Clear them away.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You clear them away. On Sunday there are twice as many, and a card with no name on it that says: you too."
    }
  },
  {
    id: "last_the_mothers_question",
    title: "The Question",
    tags: ["home"],
    when: { last: { ending: ["tapped_out", "a_joke", "corner_boy", "somebodys_example", "family_dinner", "what_youre_owed", "balanced", "loose_end", "the_name_you_knew", "what_the_driver_heard", "wrong_car", "burned", "forgiven", "low_tide", "the_second_funeral", "scab", "kitchen_fire", "handler_promotion", "old_colors", "last_of_them", "the_spot", "line_of_duty", "till_death", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.church",
    text: "{last.first}'s mother stops you outside Our Lady of the Tides. She has decided you look like somebody who knows things. She'd like to know who killed her child. She asks it the way people ask the time.",
    left: {
      label: "Promise to find out.",
      meters: { respect: "+s", heat: "+m" },
      result: "You ask around. The crew tells you, kindly, to stop asking around. Some accounts are closed."
    },
    right: {
      label: "Tell her you don't know.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "It's true, and she doesn't believe it. She thanks you anyway, and goes to ask somebody else."
    }
  },
  {
    id: "last_the_theory",
    title: "A Theory",
    tags: ["rivals"],
    when: { last: { ending: ["tapped_out", "a_joke", "corner_boy", "somebodys_example", "family_dinner", "what_youre_owed", "balanced", "loose_end", "the_name_you_knew", "what_the_driver_heard", "wrong_car", "burned", "forgiven", "low_tide", "the_second_funeral", "scab", "kitchen_fire", "handler_promotion", "old_colors", "last_of_them", "the_spot", "line_of_duty", "till_death", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "loud",
    slots: { loud: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{loud} has had three drinks and a theory about {last.name}. He knows who did it, he says, and what they were paid, and that it wasn't enough. The bar has gone very quiet in his part of the room.",
    left: {
      label: "Take him outside.",
      meters: { respect: "+m", heat: "+s" },
      result: "Outside, {loud.first} remembers that he knows nothing at all. Inside, the two men at the end of the bar pay up and leave."
    },
    right: {
      label: "Change the subject.",
      meters: { heat: "-m", respect: "-s" },
      result: "You ask about his bowling league. He tells you for an hour. Two men at the end of the bar look relieved."
    }
  },
  {
    id: "last_the_dead_debt",
    title: "Six Thousand",
    tags: ["collections"],
    when: { last: { ending: ["tapped_out", "a_joke", "corner_boy", "somebodys_example", "family_dinner", "what_youre_owed", "balanced", "loose_end", "the_name_you_knew", "what_the_driver_heard", "wrong_car", "burned", "forgiven", "low_tide", "the_second_funeral", "scab", "kitchen_fire", "handler_promotion", "old_colors", "last_of_them", "the_spot", "line_of_duty", "till_death", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "shark",
    slots: { shark: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{shark} lent {last.name} six thousand dollars, and then {last.first} went where people in this business go. {shark.first} would like somebody to collect it from the family. He offers you half.",
    left: {
      label: "Let the debt die.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You tell {shark.first} the debt died with {last.first}. He calls you sentimental, which on Kiln Street is a diagnosis."
    },
    right: {
      label: "Collect from the family.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "The family pays out of a sugar bowl full of twenties. The crew walks the long way around you for a week."
    }
  },
  {
    id: "last_the_jacket",
    title: "A Good Jacket",
    tags: ["crew"],
    when: { last: { ending: ["tapped_out", "a_joke", "corner_boy", "somebodys_example", "family_dinner", "what_youre_owed", "balanced", "loose_end", "the_name_you_knew", "what_the_driver_heard", "wrong_car", "burned", "forgiven", "low_tide", "the_second_funeral", "scab", "kitchen_fire", "handler_promotion", "old_colors", "last_of_them", "the_spot", "line_of_duty", "till_death", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} hands you a good leather jacket from the back room. It fits. “It was {last.first}'s,” he says. “Nobody claimed it.” He watches to see what you do with a dead person's coat.",
    left: {
      label: "Wear the jacket.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You wear it. The old-timers cross themselves when you walk in, and then they get used to it."
    },
    right: {
      label: "Give it back.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "“Smart,” {crumbs} says, and wears it himself. It doesn't fit him. He wears it all winter."
    }
  },
  {
    id: "last_the_photograph",
    title: "The Photograph",
    tags: ["rituals"],
    when: { last: { ending: ["tapped_out", "a_joke", "corner_boy", "somebodys_example", "family_dinner", "what_youre_owed", "balanced", "loose_end", "the_name_you_knew", "what_the_driver_heard", "wrong_car", "burned", "forgiven", "low_tide", "the_second_funeral", "scab", "kitchen_fire", "handler_promotion", "old_colors", "last_of_them", "the_spot", "line_of_duty", "till_death", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.bar",
    text: "Behind the bar at the social club hangs a photograph of {last.name}, laughing, holding up a fish. On the anniversary the crew drinks to it. The bartender pours you one too, and waits to see if you know the words.",
    left: {
      label: "Drink to {last.first}.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You drink. You don't know the words. An old man teaches them to you, slowly, twice."
    },
    right: {
      label: "Refuse the toast.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "It's true, and it's the wrong answer. The bartender pours your drink back into the bottle."
    }
  },
  {
    id: "last_the_car_lot",
    title: "Low Mileage",
    tags: ["money"],
    when: { last: { ending: ["tapped_out", "a_joke", "corner_boy", "somebodys_example", "family_dinner", "what_youre_owed", "balanced", "loose_end", "the_name_you_knew", "what_the_driver_heard", "wrong_car", "burned", "forgiven", "low_tide", "the_second_funeral", "scab", "kitchen_fire", "handler_promotion", "old_colors", "last_of_them", "the_spot", "line_of_duty", "till_death", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.street",
    text: "The car they found {last.name} in is for sale on Gantry Street, cleaned, with new seats and a very good price. Nobody in the neighborhood will touch it. The dealer would take half to see it driven away.",
    left: {
      label: "Leave the car.",
      meters: { respect: "-m", heat: "-s" },
      result: "You pass. It sits on the lot all year, the price going down and the story going up."
    },
    right: {
      label: "Buy the car.",
      meters: { cash: "-s", respect: "+m" },
      result: "You buy it. It runs like a dream. At red lights, people in other cars look over, and then look very hard at the road."
    }
  },
  {
    id: "last_the_years_mind",
    title: "A Year to the Day",
    tags: ["rituals"],
    when: { last: { ending: ["tapped_out", "a_joke", "corner_boy", "somebodys_example", "family_dinner", "what_youre_owed", "balanced", "loose_end", "the_name_you_knew", "what_the_driver_heard", "wrong_car", "burned", "forgiven", "low_tide", "the_second_funeral", "scab", "kitchen_fire", "handler_promotion", "old_colors", "last_of_them", "the_spot", "line_of_duty", "till_death", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.church",
    text: "A year to the day, the crew pays for a Mass for {last.name}. Everybody comes and sits with the people they came with. The priest asks the church to pray for the dead and for whoever did it, in that order.",
    left: {
      label: "Sit in the back.",
      meters: { heat: "-s", loyalty: "-m" },
      result: "You sit in the back, alone. The crew notices where you sat. So does the man in the parked car."
    },
    right: {
      label: "Sit with the crew.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You sit with the crew. Outside, a man in a parked car takes pictures of everybody, for an album he keeps."
    }
  },
  {
    id: "last_the_empty_chair",
    title: "Nobody Sits There",
    tags: ["orders"],
    when: { last: { rank: { min: "boss" } }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.booth",
    text: "At the social club there's a chair nobody sits in. It was {last.name}'s, back when {last.first} ran the whole city from it. Tonight the place is full, and it's the only seat left.",
    left: {
      label: "Sit in the chair.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "You sit. The room goes on talking at the same volume, which takes everybody a great deal of effort."
    },
    right: {
      label: "Stay standing.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You stand all night. An old captain says, to nobody, that some of the new ones still have manners."
    }
  },
  {
    id: "last_the_old_rules",
    title: "The Old Rules",
    tags: ["orders", "crew"],
    when: { last: { rank: { min: "boss" } }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "capo",
    slots: { capo: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{capo}, a captain since the days of {last.name}, tells you how it was when {last.first} was Boss. No drugs, no cops, no Sundays. He says it the way people read a will. He waits to hear yours.",
    left: {
      label: "Say the old rules are dead.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "“So I hear,” he says. He pays his envelope on time that month, and not one day early."
    },
    right: {
      label: "Keep the old rules.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "{capo.first} nods. Nobody has made money on those rules in years, he says, and that was the point."
    }
  },
  {
    id: "last_the_portrait",
    title: "The Portrait",
    tags: ["rituals", "money"],
    when: { last: { rank: { min: "boss" } }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.linen",
    text: "A painter has finished a portrait of {last.name}, ordered years ago and never paid for. He brings it to the linen company in a blanket. The frame is gold. The eyes follow whoever is holding the bill.",
    left: {
      label: "Send him away.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "He leaves with it. A month later it hangs in a restaurant across the bridge, where they toast it on Fridays."
    },
    right: {
      label: "Pay the painter.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You pay. It hangs in the back office, and every captain who comes in takes his hat off without knowing why."
    }
  },
  {
    id: "last_the_old_arrangement",
    title: "An Old Arrangement",
    tags: ["favors", "money"],
    when: { last: { rank: { min: "boss" } }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.docks",
    text: "A man from the port authority made an arrangement with {last.name} years ago: one crate a month, no questions. He'd like to know if it survived {last.first}. He doesn't know whom to ask. He asks you.",
    left: {
      label: "Keep the deal going.",
      meters: { cash: "+m", heat: "+m" },
      result: "You honor it. The crates arrive on the first of every month, and so, eventually, does a man with a clipboard."
    },
    right: {
      label: "End the deal.",
      meters: { cash: "-s", heat: "-m" },
      result: "He looks relieved, which you didn't expect. Some arrangements weigh the same at both ends."
    }
  },
  {
    id: "last_the_mausoleum",
    title: "Upkeep",
    tags: ["rituals"],
    when: { last: { rank: { min: "boss" }, type: ["death"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.church",
    text: "The caretaker at Holy Cross has a question about the mausoleum with {last.name}'s name over the door. The upkeep was paid through last year. Nobody has paid this year. Weeds are starting. People notice weeds.",
    left: {
      label: "Pay the upkeep.",
      meters: { cash: "-m", respect: "+s" },
      result: "You pay. The caretaker plants roses, and tells everybody who asks exactly who paid for them."
    },
    right: {
      label: "Refuse to pay.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "You keep your money. By August the weeds reach the name, and the old-timers say what they always say about the new ones."
    }
  },
  {
    id: "last_the_pat_down",
    title: "The Pat-Down",
    tags: ["crew"],
    when: { last: { ending: ["cooperating_witness", "made_man_confidential", "burned", "dropped"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "frisker",
    slots: { frisker: { person: "wiseguy" } },
    background: "bg.bar",
    text: "Ever since {last.name}, {frisker} pats down every new face before the card game, slowly, under the arms and down the back. Tonight the new face is yours. The whole table is watching your hands.",
    left: {
      label: "Lift your arms.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You lift your arms. {frisker.first} takes his time. When he's done he buys you a drink, which is how he apologizes."
    },
    right: {
      label: "Refuse the frisk. Threaten.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "He doesn't touch you. The game goes on. Everybody plays the rest of the night as if you might be wearing something."
    }
  },
  {
    id: "last_the_plywood_house",
    title: "Plywood",
    tags: ["rivals"],
    when: { last: { ending: ["cooperating_witness", "made_man_confidential", "burned", "dropped"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.street",
    text: "The house where {last.name} lived is empty, with plywood on the windows and RAT painted across the door. Kids throw stones at it on the way to school. The crew wants it burned, so the street can stop looking at it.",
    left: {
      label: "Burn the house.",
      meters: { respect: "+m", heat: "+m" },
      result: "It burns on a Tuesday. The fire marshal writes accidental. Everybody on the street knows what it was."
    },
    right: {
      label: "Leave it standing.",
      meters: { respect: "-m", heat: "-s" },
      result: "You leave it. It stands all year. The kids grow out of the stones, and into something worse."
    }
  },
  {
    id: "last_the_postcard",
    title: "No Ocean",
    tags: ["law"],
    when: { last: { ending: ["cooperating_witness"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "A postcard comes to the bakery from a state with no ocean. A tile showroom on the front, and on the back only: say hello to everybody. {crumbs} pins it to the wall. Then he looks at who's looking at it.",
    left: {
      label: "Leave the postcard up.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "It stays up. Everybody who comes in reads it, and laughs, and stops laughing."
    },
    right: {
      label: "Burn the postcard.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You burn it in the ashtray. {crumbs} watches the smoke and doesn't say whether that was the right answer."
    }
  },
  {
    id: "last_forty_hours",
    title: "Forty Hours",
    tags: ["law"],
    when: { last: { ending: ["cooperating_witness", "made_man_confidential", "dropped"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "okoro",
    background: "bg.docks",
    text: "{okoro} sits down beside you on a bench by the ferry. “{last.name} gave me forty hours of tape,” she says. “You're on none of it. Yet.” She leaves a card on the bench and walks away.",
    left: {
      label: "Leave the card.",
      meters: { heat: "+m", loyalty: "+s" },
      result: "You leave it on the bench. Somebody else picks it up. You spend a month wondering who."
    },
    right: {
      label: "Pocket the card.",
      meters: { heat: "-s", loyalty: "-m" },
      result: "You put it in your shoe and never call. Your shoe knows. You start walking differently."
    }
  },
  {
    id: "last_the_cousin",
    title: "The Wrong Cousin",
    tags: ["crew"],
    when: { last: { ending: ["cooperating_witness", "made_man_confidential", "burned", "dropped"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.bakery",
    text: "{kid} is {last.first}'s cousin, and he wants work. Nobody on the crew will stand next to him. He has done nothing but share a grandmother. He has asked you because you're new, and don't know better yet.",
    left: {
      label: "Turn him away.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You turn him away. He goes across the bridge, where nobody knows whose cousin he is."
    },
    right: {
      label: "Give him something.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You give him a route. He works it harder than anybody on the crew. Nobody will ride with him."
    }
  },
  {
    id: "last_the_transcript",
    title: "Five Dollars a Page",
    tags: ["law", "crew"],
    when: { last: { ending: ["cooperating_witness", "made_man_confidential", "burned", "dropped"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.bar",
    text: "Somebody is selling the transcript of {last.name}'s testimony by the page, in the back of a bar on Kiln Street. Five dollars a page. The crew buys it the way people buy horoscopes, looking for their own names.",
    left: {
      label: "Buy every copy.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You buy all of it and burn it in a drum on the docks. The crew is grateful. The man selling it prints more."
    },
    right: {
      label: "Let them read.",
      meters: { loyalty: "-s", heat: "-m" },
      result: "You let them read. By Friday three men aren't speaking to each other, over things said about them by somebody none of them will see again."
    }
  },
  {
    id: "last_the_long_wake",
    title: "Three Days",
    tags: ["rituals"],
    when: { last: { ending: ["in_your_own_bed"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.church",
    text: "The wake for {last.name} runs three days at the funeral home on Ferry Street. Old, in bed, with all the teeth. The old-timers stand around the casket like men around a trophy case. They need one more to carry.",
    left: {
      label: "Pay your respects and go.",
      meters: { loyalty: "-s", heat: "-m" },
      result: "You sign the book and leave. An old-timer says that's how you get to die in bed, and he doesn't mean it kindly."
    },
    right: {
      label: "Carry the casket.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You carry. Your name goes into the guest book beside the Deacon's, and into an agent's notebook beside that."
    }
  },
  {
    id: "last_the_estate",
    title: "Paid Ahead",
    tags: ["money"],
    when: { last: { ending: ["in_your_own_bed"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "lindqvist",
    background: "bg.booth",
    text: "{lindqvist} is settling the estate of {last.name}, who died in bed owing nobody. There's a tab at the bakery, paid ten years ahead, for whoever does the old work now. He has decided that means you.",
    left: {
      label: "Take the tab.",
      meters: { cash: "+m", loyalty: "-s" },
      result: "You eat free at the bakery for ten years. The crew thinks you haven't earned it, and the crew is right."
    },
    right: {
      label: "Give it to the crew.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You give it to the crew. They eat {last.first}'s pastry and toast {last.first}'s name, and a little of it rubs off on yours."
    }
  },
  {
    id: "last_the_long_shot",
    title: "The Pool",
    tags: ["crew"],
    when: { last: { ending: ["in_your_own_bed"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.bar",
    text: "The old-timers at the social club have a pool going. {last.name} got old and died in bed, the first in years. Now they're betting on which of the new ones makes it that far. You're a long shot.",
    left: {
      label: "Refuse. It's bad luck.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "They agree, and move the pool somewhere you won't hear about it. You're still in it. You're still a long shot."
    },
    right: {
      label: "Bet on yourself.",
      meters: { cash: "-m", respect: "+s" },
      result: "You put twenty on yourself at forty to one. The bartender writes it on the wall, where it will stay."
    }
  },
  {
    id: "last_the_back_table",
    title: "The Back Table",
    tags: ["rivals"],
    when: { last: { ending: ["alone", "too_clean", "too_big", "old_friends", "trail_of_crumbs", "your_own_medicine", "the_prince", "twice", "the_next_one", "black_dress", "her_own", "union_card"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.booth",
    text: "At the restaurant on Ferry Street there's a back table nobody books. {last.name} was invited to dinner there once. Everybody was very polite, and nobody ordered. Tonight the host has seated you there.",
    left: {
      label: "Ask for another table.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "The host finds you another table at once, which tells you everything about the first one."
    },
    right: {
      label: "Sit and order.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You order the veal and eat all of it. The waiters talk about it for a month. So do the people who were at the last dinner."
    }
  },
  {
    id: "last_nobody_says",
    title: "Nobody Says",
    tags: ["crew"],
    when: { last: { ending: ["alone", "too_clean", "too_big", "old_friends", "trail_of_crumbs", "your_own_medicine", "the_prince", "twice", "the_next_one", "black_dress", "her_own", "union_card"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "You ask {crumbs} what happened to {last.name}. He goes on wiping the counter. “Forgot who the work was for,” he says. “It's a long list of things to remember. Start now.”",
    left: {
      label: "Ask nothing else.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You ask nothing else. {crumbs} gives you a pastry, which in this kitchen is a medal."
    },
    right: {
      label: "Ask who did it.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "He stops wiping. “Everybody did,” he says. “That's how it works, when it works.”"
    }
  },
  {
    id: "last_decimal_no_paper",
    title: "No Paper",
    tags: ["money"],
    when: { last: { ending: ["the_ledger"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "decimal",
    background: "bg.booth",
    text: "{decimal} has stopped writing anything down since {last.name}. It's all in his head now, he says, tapping it. The crew finds this reassuring, and also terrifying, often in the same minute.",
    left: {
      label: "Pay him to the dollar.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "You pay {decimal} exactly what he says you owe. He nods. You're in his head now too."
    },
    right: {
      label: "Ask to see the numbers.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "“The numbers are fine,” he says, tapping his head. “Everything in here is fine.” He stops looking at you directly."
    }
  },
  {
    id: "last_dunleavy_april",
    title: "What It Costs",
    tags: ["favors"],
    when: { last: { ending: ["low_tide"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "dunleavy",
    background: "bg.docks",
    text: "{dunleavy} pours the tea and tells you about {last.name}, who sided with her on the docks and turned up in the harbor in April. She isn't apologizing. She's explaining what a friendship with her costs.",
    left: {
      label: "Shrug off her warning.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "“{last.first} said exactly that,” she says, and pours you more tea."
    },
    right: {
      label: "Raise your cup to {last.first}.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You raise the teacup. She raises hers. Neither of you says anything about April."
    }
  },
  {
    id: "last_prokop_dome_light",
    title: "The Dome Light",
    tags: ["law"],
    when: { last: { ending: ["a_friend_on_the_force", "off_duty"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "prokop",
    background: "bg.night",
    text: "{prokop} counts your envelope in the car, twice, with the dome light on. Then he checks under the seat for a microphone. Since {last.name}, he says, he trusts nobody. He says it while taking your money.",
    left: {
      label: "Let him check.",
      meters: { heat: "-m", respect: "-s" },
      result: "He checks the glove box, the visor, and your coat. He finds nothing, and seems a little disappointed."
    },
    right: {
      label: "Snap at him to hurry.",
      meters: { respect: "+s", heat: "+m" },
      result: "He counts slower. Then he raises the price, for nerves."
    }
  },
  {
    id: "last_renzo_once",
    title: "Once",
    tags: ["rivals"],
    when: { last: { cast: { renzo: { bond: { max: -2 } } } }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "renzo",
    background: "bg.bar",
    text: "{renzo} watches you across the bar for an hour before he comes over. “You remind me of {last.first},” he says. “We were friends, once.” He leaves the word once on the bar between you.",
    left: {
      label: "Buy him a drink.",
      meters: { cash: "-m", loyalty: "+s" },
      result: "He drinks it. He says it's a good drink. He says {last.first} used to buy the same one."
    },
    right: {
      label: "Tell him you're nothing alike.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "“No,” {renzo} says. “Not yet.”"
    }
  },
  {
    id: "last_crumbs_counts_twice",
    title: "Count It Again",
    tags: ["collections"],
    when: { last: { cast: { crumbs: { bond: { max: -2 } } } }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} counts your envelope twice, then a third time out loud. The last one who stood where you stand, {last.first}, made a fool of him, he says. He isn't going to be made a fool of twice.",
    left: {
      label: "Let him count.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "He counts it a fourth time, to see whether you'll complain. You don't."
    },
    right: {
      label: "Refuse the recount.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "“{last.first} used to say that,” {crumbs} says, and counts it again."
    }
  },
  {
    id: "last_deacon_the_face",
    title: "The Face",
    tags: ["orders"],
    when: { last: { cast: { deacon: { bond: { min: 2 } } } }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "deacon",
    background: "bg.linen",
    text: "{deacon|cap} stops at your table and looks at you for a long time. “You have something of {last.first} in the face,” he says. “I was fond of {last.first}.” Everybody at the table hears it. Some of them write it down.",
    left: {
      label: "Kiss his hand.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You kiss his hand. He pats your cheek. Half the captains in the room move you up a column in their heads."
    },
    right: {
      label: "Insist you're your own.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "“So was {last.first},” {deacon} says, “at the start.”"
    }
  },
  {
    id: "last_the_boat",
    title: "Used Twice",
    tags: ["money"],
    when: { last: { ending: ["the_lifestyle"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.docks",
    text: "The boat that sent {last.name} to prison is at the marina with a government sticker on it, for sale. It's a beautiful boat. It was used twice. The crew wants to know if you're the kind who buys a boat.",
    left: {
      label: "Admire it from the dock.",
      meters: { respect: "-m", heat: "-s" },
      result: "You admire it. Everybody on the dock watches you admire it, and goes home relieved."
    },
    right: {
      label: "Buy the boat.",
      meters: { cash: "-m", respect: "+m" },
      result: "You buy it in cash, and know it's a mistake while you're counting. It's a very beautiful boat."
    }
  },
  {
    id: "last_the_weight",
    title: "That Kind",
    tags: ["crew", "law"],
    when: { last: { ending: ["stand_up_guy"] }, turn: { max: 48 } },
    weight: 30,
    cooldown: 200,
    speaker: "crumbs",
    background: "bg.bakery",
    text: "{crumbs} tells it again: {last.name} took fourteen years for the warehouse and never said a name. Now there's a smaller thing, a truck, eighteen months. He'd like to know if you're that kind.",
    left: {
      label: "Promise you'd stay silent.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "He nods. He doesn't ask you to take it. He only wanted to know. It goes in his book, which has no pages."
    },
    right: {
      label: "Admit nobody's that loyal.",
      meters: { loyalty: "-s", heat: "-m" },
      result: "{crumbs} laughs. “{last.first} said that too,” he says, “the week before.”"
    }
  }
]);
