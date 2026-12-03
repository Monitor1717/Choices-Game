// Shared core cards for the street ranks (Lookout and Runner): watching, moving loads,
// carrying money, and the town around it. The first tag is the card's family.
// Sides are mixed: either side may be the careful one.
Game.pack("cartel").cards([

  // ================= watch =================
  {
    id: "core_the_bicycle",
    title: "The Bicycle",
    tags: ["watch"],
    when: { rank: { max: "runner" } },
    speaker: "rider",
    slots: { rider: { person: "kid" } },
    background: "bg.rooftop",
    text: "A kid on a bicycle has circled the block [[three|four|five]] times, looking at doorways. You don't know {rider.him}. Calling it in [[costs fear|costs you fear|costs some fear]]. Watching longer costs Tavo's trust.",
    left: {
      label: "Call it in.",
      meters: { loyalty: "+m", fear: "-s" },
      result: "Two men in a white truck stop {rider.first} at the corner and go through {rider.his} pockets. There's nothing in them but bus fare. They keep the bus fare."
    },
    right: {
      label: "Watch a little longer.",
      meters: { loyalty: "-m", product: "+s" },
      result: "On the fifth lap {rider.first} stops at [[the bakery|the pharmacy|the tortilla shop]] and buys bread for {rider.his} grandmother. You didn't need to know that, but now you do."
    }
  },
  {
    id: "core_the_sailors",
    title: "Shore Leave",
    tags: ["watch", "law"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    slots: { sailor: { person: "sailor" } },
    background: "bg.cantina",
    text: "{sailor}, a drunk sailor from the base, is loud about [[a boat they're going to stop|a raid|a beach they'll watch]] [[on Thursday|this weekend|tomorrow night]]. Telling Tavo [[costs fear|costs you fear|costs some fear]]. More rounds cost product.",
    left: {
      label: "Tell Tavo you heard it.",
      meters: { loyalty: "+s", fear: "-m", product: "+m" },
      result: "{tavo} already knew. {ruelas} sold it to the Company that morning. He says thank you anyway, the way you thank a dog that brings back the wrong stick."
    },
    right: {
      label: "Buy them another round.",
      meters: { product: "-m", loyalty: "+m", heat: "-s" },
      result: "Three rounds later {sailor.first} has told you the beach, the hour, and the name of his girlfriend in [[Boca Seca|La Salina|El Ancla]]. You pass on the first two."
    }
  },
  {
    id: "core_the_tourist",
    title: "The Surfer",
    tags: ["watch", "money"],
    when: { rank: { max: "runner" } },
    speaker: "surfer",
    slots: { surfer: { person: "american" } },
    background: "bg.beach",
    text: "An American with a surfboard and a sunburn asks you, in very slow Spanish, where a person could buy [[a little something|something for a party|a little of what the town is known for]]. {surfer.he|cap} is holding a fifty-dollar bill where the whole beach can see it.",
    left: {
      label: "Point him at the surf shop.",
      meters: { fear: "-s", heat: "-m" },
      result: "{surfer.first} buys a T-shirt. {surfer.he|cap} seems disappointed, and very sunburned."
    },
    right: {
      label: "Sell him a little.",
      meters: { product: "+m", heat: "+m" },
      add: { style_greedy: 1 },
      result: "{surfer.first} tells everyone at the hotel about you. By Sunday there's a line, and one of the people in the line has a very short haircut."
    }
  },
  {
    id: "core_the_other_lookout",
    title: "Asleep",
    tags: ["watch", "crew"],
    when: { rank: { max: "runner" } },
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.rooftop",
    text: "{kid}, on the roof by the church, falls asleep on watch [[for the third time this month|again|in the middle of the afternoon]]. The wrong car means both your necks. Covering for {kid.him} [[costs loyalty|costs you loyalty|costs some loyalty]] with {tavo}. Reporting {kid.him} costs a friend.",
    left: {
      label: "Cover for the kid.",
      meters: { loyalty: "-m", fear: "-s" },
      result: "You watch both streets for a week. {kid.first} brings you [[coffee|sweet bread|cold sodas]] every morning, and still falls asleep."
    },
    right: {
      label: "Report the kid to Tavo.",
      meters: { loyalty: "+m", fear: "-s" },
      add: { style_violent: 1 },
      result: "{kid.first} gets a beating behind the church that {kid.he} won't talk about. {kid.he|cap} stays awake now, and never brings you anything."
    }
  },

  // ================= loads =================
  {
    id: "core_the_checkpoint",
    title: "The Checkpoint",
    tags: ["loads", "law"],
    when: { rank: { max: "runner" } },
    speaker: "officer",
    slots: { officer: { person: "cop" }, cover: { pool: "cover" } },
    background: "bg.road",
    text: "A new federal checkpoint north. {officer} has never seen you. Your truck holds [[a ton|half a ton]] of {cover}, and something under it. Turning back [[costs loyalty|costs you loyalty|costs some loyalty]]. An envelope [[costs product|costs you product|costs some product]] and [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Turn around. Try tomorrow.",
      meters: { loyalty: "-m", fear: "-s", heat: "-m" },
      result: "You lose a day and the buyer loses patience. {tavo} docks you for the day, and says you did the right thing, in that order."
    },
    right: {
      label: "Offer {officer.him} an envelope.",
      meters: { product: "-m", heat: "+m" },
      result: "{officer.first} takes it without looking. Then {officer.he} writes down your license plate, also without looking."
    }
  },
  {
    id: "core_the_storm",
    title: "Weather",
    tags: ["loads", "orders"],
    when: { rank: { max: "runner" } },
    speaker: "captain",
    slots: { captain: { person: "fisher" }, boat: { pool: "boat" } },
    background: "bg.docks",
    text: "A storm is coming [[from the south|off the reef|from open water]], and the {boat} sails tonight with a load. {captain} won't sail. Sending it [[draws heat|brings heat|draws attention]]. Holding a night costs the buyer, and loyalty.",
    left: {
      label: "Send it out.",
      meters: { product: "+m", fear: "+s", heat: "+m" },
      schedule: [{ card: "csq_the_storm_boat", in: [2, 5], chance: 0.5, carry: ["captain", "boat"], note: "The {boat} went out into the storm." }],
      result: "The {boat} goes out at dusk into rain you can lean on. {captain.first} doesn't wave."
    },
    right: {
      label: "Hold the boat one night.",
      meters: { loyalty: "-m", fear: "-s", heat: "-m" },
      result: "The storm passes. The buyer doesn't. He finds another boat, and another runner, and says so to {tavo}."
    }
  },
  {
    id: "core_the_borrowed_boat",
    title: "A Borrowed Boat",
    tags: ["loads", "town"],
    when: { rank: { max: "runner" } },
    speaker: "captain",
    slots: { captain: { person: "fisher" }, boat: { pool: "boat" } },
    background: "bg.docks",
    text: "{captain} owes the bank for the {boat}. The Company will pay the loan for [[two trips|a few trips|one trip a month]] north. He has only carried shrimp. Leaning on him [[draws heat|brings heat|draws attention]]. Paying fairly [[costs product|costs you product|costs some product]].",
    left: {
      label: "Lean on him over the loan.",
      meters: { product: "+m", fear: "+m", heat: "+s" },
      result: "He carries it. He also stops coming to the cantina, and his wife stops saying good morning to your mother."
    },
    right: {
      label: "Pay him fairly for it.",
      meters: { product: "-s", loyalty: "+s", fear: "-s" },
      add: { style_generous: 1 },
      result: "You pay him double what shrimp pays. {captain.first} buys a new net with it and doesn't ask what's in the hold."
    }
  },
  {
    id: "core_the_ice_plant",
    title: "Cold Storage",
    tags: ["loads", "town"],
    when: { rank: { max: "runner" } },
    speaker: "owner",
    slots: { owner: { person: "townie" } },
    background: "bg.docks",
    text: "A load needs a cold night. {owner} at the ice plant says {owner.he} has [[four children|a daughter in nursing school|a heart condition]] and no room. Taking the freezer [[costs loyalty|costs you loyalty|costs some loyalty]]. Paying [[costs product|costs you product|costs some product]].",
    left: {
      label: "Take the freezer anyway.",
      meters: { fear: "+m", loyalty: "-s", product: "+m" },
      add: { style_violent: 1 },
      result: "You lock {owner.first} in the office with the radio on, very loud. In the morning {owner.he} unlocks the door {owner.him}self and says nothing at all."
    },
    right: {
      label: "Pay {owner.him} for the night.",
      meters: { product: "-m", heat: "-s", fear: "-s" },
      result: "{owner.first} counts the money twice, opens the back freezer, and goes home early so as not to see anything."
    }
  },
  {
    id: "core_the_spare_tire",
    title: "Spare Tire",
    tags: ["loads", "crew"],
    when: { rank: "runner" },
    speaker: "driver",
    slots: { driver: { person: "gunman" } },
    background: "bg.road",
    text: "{driver} stops at his cousin's tire shop every run for [[twenty minutes|half an hour]], and the load arrives almost the same weight. Banning the stops [[costs loyalty|costs you loyalty|costs some loyalty]]. Weighing it in front of him costs more.",
    left: {
      label: "Ban the stops at the tire shop.",
      meters: { product: "+s", loyalty: "-m", heat: "-s" },
      cast: { tavo: { bond: -1 } },
      result: "{driver.first} sulks for a week and complains to {tavo}, who likes the cousin's tire shop. Everyone likes the cousin's tire shop."
    },
    right: {
      label: "Weigh it in front of him.",
      meters: { fear: "+s", loyalty: "-s" },
      result: "It's [[two kilos|three kilos|a kilo and a half]] light. {driver.first} says it must be the humidity. You agree it must be, and he never stops at the tire shop again."
    }
  },

  // ================= money =================
  {
    id: "core_the_short_count",
    title: "Short",
    tags: ["money", "town"],
    when: { rank: { max: "runner" } },
    speaker: "owner",
    slots: { owner: { person: "townie" }, shop: { pool: "business", tags: ["protected"] }, excuse: { pool: "excuse.late" } },
    background: "bg.street",
    text: "{owner} at {shop} is short on the plaza money and says {excuse}. The street watches. A month [[costs fear|costs you fear]], and cash. An example [[costs loyalty|costs some loyalty]].",
    left: {
      label: "Give {owner.him} a month.",
      meters: { fear: "-m", product: "-m" },
      add: { style_generous: 1 },
      schedule: [{ card: "csq_the_month", in: [4, 9], chance: 0.5, carry: ["owner", "shop"], note: "{owner.first} knows you gave {owner.him} a month." }],
      result: "You cover it from your own pocket. By evening the whole street knows the price of an excuse, and it's low."
    },
    right: {
      label: "Make an example.",
      meters: { fear: "+m", loyalty: "-s", product: "+m" },
      add: { style_violent: 1 },
      result: "Your men break a window at {shop}, at noon, so the street can see. {owner.first} pays early after that."
    }
  },
  {
    id: "core_the_bag",
    title: "The Bag",
    tags: ["money", "orders"],
    when: { rank: "runner" },
    speaker: "tavo",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.road",
    text: "{tavo} gives you a [[gym bag|cooler|school backpack]] with {sum} for [[the ranch|the ranch gate]]. He counted it. [[It's a test.|It's a kind of test.]] Counting it in front of him [[costs loyalty|costs you loyalty|costs some loyalty]]. Not counting risks product.",
    left: {
      label: "Count it in front of him.",
      meters: { loyalty: "-m", fear: "+s", heat: "-s" },
      result: "You count it on the hood of the truck. It's exact. {tavo} watches you the whole time and says, “Good.” He doesn't say what was good."
    },
    right: {
      label: "Carry it up uncounted.",
      meters: { loyalty: "+m", product: "-s" },
      result: "At the ranch {ines} counts it and finds it two hundred over. {tavo} put it in. You both pretend you didn't notice the other one noticing."
    }
  },
  {
    id: "core_the_cash_in_the_cooler",
    title: "The Cooler",
    tags: ["money", "law"],
    when: { rank: "runner" },
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.road",
    text: "You're carrying {sum} north under [[ice and mackerel|two dozen snapper]]. A man not dressed like a fisherman has been [[looking at the cooler|walking around your truck]]. Selling him a fish [[costs fear|costs you fear|costs some fear]]. Asking [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Sell him a fish.",
      meters: { heat: "-m", fear: "-m" },
      result: "You sell him a snapper for less than it is worth. He thanks you, and drives off behind you for the next forty kilometers."
    },
    right: {
      label: "Ask him what he wants.",
      meters: { fear: "+m", heat: "+m" },
      result: "He says he wants nothing. He says it with a federal accent. When you get back in the truck, he's writing down the name on the side of it."
    }
  },
  {
    id: "core_the_pay_envelope",
    title: "Payday",
    tags: ["money", "crew"],
    when: { rank: { max: "runner" } },
    speaker: "tavo",
    background: "bg.cantina",
    text: "[[Payday.|Friday.|The first.]] Your envelope is [[short|light|thinner than last month]], and {tavo} says the Company had [[expenses|costs|a bad month]]. Asking where it went [[costs loyalty|costs you loyalty|costs some loyalty]]. Taking it quietly [[costs fear|costs you fear|costs some fear]], and the other kids are watching.",
    left: {
      label: "Ask where the money went.",
      meters: { fear: "+m", loyalty: "-m" },
      cast: { tavo: { bond: -1, remember: "short_count" } },
      result: "{tavo} tells you, in some detail, about the expense of replacing a lookout who asks questions. Your envelope is full next month."
    },
    right: {
      label: "Say nothing. Take it.",
      meters: { loyalty: "+m", fear: "-s" },
      result: "You take it. The other kid takes it. Next month the envelopes are back to normal, and you're on a slightly better roof."
    }
  },

  // ================= town =================
  {
    id: "core_the_nurse",
    title: "The Nurse",
    tags: ["town", "favors"],
    when: { rank: { max: "runner" } },
    speaker: "nurse",
    slots: { nurse: { person: "townie" } },
    background: "bg.clinic",
    text: "{nurse}, a nurse, sewed up one of your men and wrote nothing. {tavo} wants {nurse.him} paid; {nurse.he} [[refused once|didn't ask]]. Groceries cost loyalty. An envelope [[draws heat|brings heat|draws attention]].",
    left: {
      label: "Bring {nurse.him} groceries instead.",
      meters: { fear: "-m", loyalty: "-s", heat: "-m" },
      add: { style_generous: 1 },
      result: "{nurse.first} takes the groceries, and looks at you as if you might be a person after all. That's worth something, and it isn't what {tavo} sent you for."
    },
    right: {
      label: "Leave the envelope.",
      meters: { loyalty: "+m", heat: "+m" },
      result: "You leave it on {nurse.his} kitchen table while {nurse.he} watches. {nurse.he|cap} doesn't touch it until you're gone. You know, because you watch from the street."
    }
  },
  {
    id: "core_the_priest",
    title: "The Collection",
    tags: ["town", "rituals"],
    when: { rank: { max: "runner" } },
    speaker: "anselmo",
    background: "bg.church",
    text: "{anselmo} preached about money [[rotting|poisoning|buying]] Puerto Garza, then asks you for [[the clinic's roof|a generator for the clinic|the clinic's ambulance]]. “[[So does God.|God knows too.]] It still rains.” Either way [[costs product|costs you product|costs some product]].",
    left: {
      label: "Give, and ask him to stop.",
      meters: { product: "-s", loyalty: "+m" },
      result: "He takes the money and keeps preaching. “You bought a roof,” he says, “not a priest.” The Company hears you tried."
    },
    right: {
      label: "Give, and ask for nothing.",
      meters: { product: "-s", fear: "-s", heat: "-s" },
      add: { style_generous: 1 },
      cast: { anselmo: { bond: 1 } },
      result: "{anselmo} takes it and tells you exactly what it will buy, down to the screws. On Sunday he preaches about the money again, louder."
    }
  },
  {
    id: "core_the_mother",
    title: "Where It Comes From",
    tags: ["home"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    background: "bg.home",
    text: "Your mother finds [[a roll of dollars|two thousand dollars|a gym bag]] under your bed and waits at the [[kitchen table|foot of your bed]] with [[her rosary|the light off]]. A lie [[costs product|costs you product|costs some product]]. The truth [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Say you won it at cards.",
      meters: { fear: "+s", product: "-m" },
      result: "She says, “Then stop playing cards,” and gives it all back to you, minus [[two hundred dollars|a third of it|the electric bill]]."
    },
    right: {
      label: "Tell her the truth.",
      meters: { loyalty: "-m", fear: "-s", product: "+m" },
      result: "She listens to all of it. Then she gets up, makes you eggs, and never mentions it again. She lights a candle at the church every day after that."
    }
  },
  {
    id: "core_the_funeral_pager",
    title: "The Pager",
    tags: ["orders", "rituals"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    background: "bg.church",
    text: "Your pager goes off [[in the middle of|halfway through|at the start of]] your [[grandmother's|uncle's|godfather's]] funeral. It's [[the Company's code for now|{tavo}'s code for now|the code that means now]]. Walking out costs your family. Staying [[costs loyalty|costs you loyalty|costs some loyalty]], and the job.",
    left: {
      label: "Walk out of the funeral.",
      meters: { loyalty: "+m", product: "+m", fear: "-s" },
      result: "You walk out before the coffin goes down. Your aunt doesn't speak to you for [[a year|two years|the rest of her life]]. The Company notices you came."
    },
    right: {
      label: "Stay to the end.",
      meters: { loyalty: "-m", fear: "-s", heat: "-s" },
      result: "You stay until the last handful of dirt. By then the job has gone to somebody else, along with the money and the credit."
    }
  },
  {
    id: "core_the_cousin",
    title: "The Cousin",
    tags: ["home", "crew"],
    when: { rank: { max: "runner" } },
    speaker: "cousin",
    slots: { cousin: { person: "kid" } },
    background: "bg.home",
    text: "Your cousin {cousin}, sixteen, wants a radio like yours. {cousin.his|cap} mother begged you [[on her knees|crying|with tamales in her hands]] to say no. A radio [[draws heat|brings heat|draws attention]]. Refusing [[costs loyalty|costs you loyalty|costs some loyalty]].",
    left: {
      label: "Get {cousin.him} a radio.",
      meters: { loyalty: "+m", product: "+s", heat: "+m" },
      result: "At least {cousin.he} works for you, you tell yourself. {cousin.his|cap} mother stops coming to Sunday lunch."
    },
    right: {
      label: "Refuse {cousin.first} the radio.",
      meters: { loyalty: "-s", fear: "-s", heat: "-m" },
      result: "{cousin.first} gets a radio anyway, from someone else, on a worse roof. {cousin.his|cap} mother thanks you every Sunday regardless."
    }
  },

  // ================= rivals =================
  {
    id: "core_the_tailors_truck",
    title: "Another Company",
    tags: ["rivals", "loads"],
    when: { rank: { max: "runner" } },
    speaker: "narrator",
    slots: { cover: { pool: "cover" } },
    background: "bg.road",
    text: "A truck of {cover} with the Tailor's [[stickers|saint|good-luck ribbon]] is parked on your side of the river, its driver asleep. Waking him [[draws heat|brings heat|draws attention]]. Reporting it [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Report it and drive on.",
      meters: { loyalty: "+s", fear: "-m", heat: "-m" },
      result: "You report it. By the time anyone gets there, the truck is gone. The driver had woken up, and seen your face."
    },
    right: {
      label: "Wake him up.",
      meters: { fear: "+m", product: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You wake him with the butt of a pistol and send him back across the river on foot. You keep the {cover}. You keep the truck too."
    }
  },
  {
    id: "core_the_gun",
    title: "The Pistol",
    tags: ["crew", "orders"],
    when: { rank: { max: "runner" } },
    speaker: "tavo",
    background: "bg.cantina",
    text: "{tavo} slides a [[pistol|revolver|small pistol]] under [[a napkin|a menu|a newspaper]]. [[It's old and clean.|It has someone else's initials.]] “For the road.” The next table listens. Taking it [[draws heat|brings heat|draws attention]]. Refusing [[costs fear|costs you fear|costs some fear]].",
    left: {
      label: "Refuse the gun.",
      meters: { fear: "-m", heat: "-m" },
      result: "{tavo} shrugs and takes it back. “Your road,” he says. The next table starts talking again, about you."
    },
    right: {
      label: "Take the gun.",
      meters: { fear: "+m", heat: "+m", product: "+s" },
      add: { style_violent: 1 },
      result: "It's heavier than you expected, and it never gets any lighter. You learn to sit so that it doesn't show."
    }
  }
]);
