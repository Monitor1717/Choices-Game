// Short cards that allow twists (DESIGN.md 20.3). Each keeps its own text to 160
// characters so a twist line fits after it, and puts the restrained choice on the
// left and the forceful choice on the right.
Game.pack("cartel").cards([

  // ---- loads ----
  {
    id: "short_the_flat_tire",
    title: "Flat",
    tags: ["loads"],
    twists: true,
    when: { rank: { max: "lieutenant" } },
    weight: 8,
    speaker: "narrator",
    slots: { village: { pool: "village" } },
    background: "bg.road",
    text: "A flat tire outside {village}, with [[a full load|forty kilos|the spare already used]] in the back. A farmer in a [[pickup|tractor|cart]] stops to help.",
    left: {
      label: "Let him help.",
      meters: { heat: "+s", loyalty: "+s", product: "+m" },
      result: "He changes the tire and won't take money. He does look in the back, once, and then very carefully doesn't look again."
    },
    right: {
      label: "Wave him off.",
      meters: { product: "-m", fear: "+s", heat: "-s" },
      result: "He drives off. You change the tire in the dark with a cigarette lighter, and get to the drop two hours late."
    }
  },
  {
    id: "short_the_wet_bales",
    title: "Wet",
    tags: ["loads", "money"],
    twists: true,
    weight: 8,
    speaker: "driver",
    slots: { driver: { person: "fisher" } },
    background: "bg.docks",
    text: "{driver} brings the bales in [[soaked|half under water|dripping]]. The boat [[took a wave|sprang a leak|hit a sandbar]]. {driver.he|cap} wants to be paid for the whole trip anyway.",
    left: {
      label: "Pay {driver.him} in full.",
      meters: { product: "-m", loyalty: "+m" },
      result: "You pay. {driver.first} dries the bales on a church roof for a week, without being asked, and tells everyone you're fair."
    },
    right: {
      label: "Pay for what is dry.",
      meters: { product: "+m", loyalty: "-m" },
      result: "{driver.first} takes it without a word. Next trip, {driver.he} carries a little less, and nobody can prove it."
    }
  },
  {
    id: "short_the_extra_kilo",
    title: "One Extra",
    tags: ["loads", "crew"],
    twists: true,
    when: { rank: { min: "runner" } },
    weight: 8,
    speaker: "kid",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid} counts the packages [[twice|three times|out loud]]. There's one extra. {kid.he|cap} looks at you to see if you counted too.",
    left: {
      label: "Return it to Tavo.",
      meters: { product: "-m", loyalty: "+m" },
      result: "You send it back to {tavo} with a note. {tavo} sends the note back with a smiley face drawn on it, which is somehow worse."
    },
    right: {
      label: "Give it to {kid.first}.",
      meters: { fear: "+s", loyalty: "-s", product: "+m" },
      result: "{kid.first} takes it home under {kid.his} shirt. {kid.he|cap} will never forget it, and neither will {tavo}, who counted too."
    }
  },
  {
    id: "short_the_dog",
    title: "The Dog",
    tags: ["loads", "law"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.road",
    text: "The checkpoint on the [[coast road|highway north|bridge]] has a dog today, a [[young one|big one|very interested one]]. Your truck is four cars back, and the line is moving.",
    left: {
      label: "Turn around. Go by boat.",
      meters: { product: "-m", fear: "-m", heat: "-s" },
      result: "You turn around in the line like a man who forgot his wallet. The load goes north by boat, slower and wetter."
    },
    right: {
      label: "Stay in line.",
      meters: { heat: "+s", fear: "+m", product: "+s" },
      result: "The dog sniffs your tires, then the car behind you. The car behind you is in a great deal of trouble."
    }
  },

  // ---- crew ----
  {
    id: "short_the_late_driver",
    title: "Late",
    tags: ["crew"],
    twists: true,
    weight: 8,
    speaker: "driver",
    slots: { driver: { person: "gunman" }, excuse: { pool: "excuse.late" } },
    background: "bg.street",
    text: "{driver} is [[an hour|two hours|half a day]] late with the truck, and says {excuse}. The others are listening.",
    left: {
      label: "Let it go this once.",
      meters: { fear: "-s", loyalty: "+m" },
      result: "{driver.first} is early every day for a month. Then {driver.he} is late again, with a better excuse."
    },
    right: {
      label: "Dock {driver.his} pay.",
      meters: { fear: "+s", loyalty: "-m" },
      result: "{driver.first} takes it. The other drivers start leaving home a little earlier, and complaining a little more."
    }
  },
  {
    id: "short_the_fight",
    title: "Words",
    tags: ["crew", "town"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { a: { person: "gunman" }, b: { person: "gunman" } },
    background: "bg.cantina",
    text: "{a} and {b} are about to fight over [[a girl|a card game|a parking space]]. Both work for you. Both are [[drunk|armed|very sure]].",
    left: {
      label: "Buy them both a drink.",
      meters: { product: "-s", loyalty: "+m" },
      result: "They drink. They make up. By midnight they're singing together, badly, and the cantina owner sends you the bill."
    },
    right: {
      label: "Send them both home.",
      meters: { fear: "+s", loyalty: "-m", product: "+s" },
      result: "They go home, separately, angry at you instead of each other. That's the point, but they don't see it that way."
    }
  },
  {
    id: "short_the_new_boots",
    title: "New Boots",
    tags: ["crew", "money"],
    twists: true,
    when: { rank: { min: "lieutenant" } },
    weight: 8,
    speaker: "narrator",
    slots: { man: { person: "gunman" } },
    background: "bg.street",
    text: "{man} has new [[boots|ostrich boots|snakeskin boots]] and a new [[watch|chain|truck]]. {man.his|cap} pay hasn't changed. Everyone has noticed.",
    left: {
      label: "Ask {man.him} about the money.",
      meters: { loyalty: "+s", product: "-m", heat: "-s" },
      result: "{man.first} says {man.his} uncle died. You ask which uncle. {man.he|cap} gives you a name, which turns out to be real, and very much alive."
    },
    right: {
      label: "Have {man.him} followed.",
      meters: { fear: "+m", heat: "+s", product: "+m" },
      result: "{man.first} is selling to the Tailor's people on weekends. You deal with it on a Monday. Everyone notices that, too."
    }
  },
  {
    id: "short_the_wedding_loan",
    title: "A Wedding",
    tags: ["crew", "rituals"],
    twists: true,
    weight: 8,
    speaker: "man",
    slots: { man: { person: "gunman" } },
    background: "bg.church",
    text: "{man}'s [[daughter|sister|niece]] is getting married, and {man.he} would like an advance on [[two months'|three months'|a year's]] pay. {man.he|cap} asks hat in hand.",
    left: {
      label: "Give the advance.",
      meters: { product: "-m", loyalty: "+m" },
      result: "You're invited to the wedding. You sit at the front, next to the bride's grandmother, who tells you exactly what she thinks of you."
    },
    right: {
      label: "Refuse the advance.",
      meters: { loyalty: "-s", fear: "+s", product: "+s" },
      result: "{man.first} borrows it from {man.his} cousin instead. The cousin works for the Tailor, and now {man.first} owes him."
    }
  },

  // ---- town ----
  {
    id: "short_the_taco_stand",
    title: "On the House",
    tags: ["town"],
    twists: true,
    weight: 8,
    speaker: "owner",
    slots: { owner: { person: "townie" } },
    background: "bg.street",
    text: "{owner} at the [[taco stand|juice cart|corner store]] won't take your money anymore. {owner.he|cap} says it's an honor. {owner.his|cap} [[son|daughter|nephew]] is watching from behind the counter.",
    left: {
      label: "Pay anyway.",
      meters: { fear: "-s", loyalty: "+s", heat: "-m" },
      result: "You leave the money under the plate. {owner.first} puts it in the church box. It goes back and forth like that for a year."
    },
    right: {
      label: "Accept the honor.",
      meters: { fear: "+s", heat: "+m" },
      result: "You eat for free. The other customers start paying a little more, to make up the difference. They know whose difference."
    }
  },
  {
    id: "short_the_bus_driver",
    title: "The Bus",
    tags: ["town", "loads"],
    twists: true,
    when: { rank: { max: "runner" } },
    weight: 8,
    speaker: "driver",
    slots: { driver: { person: "townie" }, village: { pool: "village" } },
    background: "bg.road",
    text: "{driver}, who drives the [[morning|night|Sunday]] bus to {village}, will carry a package for you for [[a few pesos|a carton of cigarettes|nothing, as a favor]].",
    left: {
      label: "Carry it yourself.",
      meters: { product: "-s", heat: "+m" },
      result: "You ride the bus with the package on your knees, next to a nun. She talks to you the whole way about her sister."
    },
    right: {
      label: "Let {driver.first} carry it.",
      meters: { loyalty: "-s", fear: "+s", heat: "-m" },
      result: "{driver.first} carries it every week after that. {driver.he|cap} starts calling you boss, loudly, at the bus station."
    }
  },
  {
    id: "short_the_graffiti",
    title: "On the Wall",
    tags: ["town", "rivals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "Someone has painted [[the Tailor's mark|a rat|your nickname, crossed out]] on the wall of the [[school|church|pharmacy]], in red, overnight. The whole street walks past it on the way to work.",
    left: {
      label: "Paint over it.",
      meters: { fear: "-s", loyalty: "+s", heat: "-m" },
      result: "You paint the wall white yourself, at dawn. The schoolchildren watch you do it. By noon the story is that you painted it with a gun on your hip."
    },
    right: {
      label: "Find who painted it.",
      meters: { fear: "+m", heat: "+m" },
      result: "It was two boys from the next town, on a dare. Their fathers bring them to apologize. The boys are very, very sorry."
    }
  },
  {
    id: "short_the_lost_boy",
    title: "Lost",
    tags: ["town", "home"],
    twists: true,
    weight: 8,
    speaker: "mother",
    slots: { mother: { person: "townie" }, village: { pool: "village" } },
    background: "bg.street",
    text: "{mother}'s boy has been gone [[since yesterday|two days|since the fair]]. {mother.he|cap} comes to you, not the police, because everyone knows who finds people on this coast.",
    left: {
      label: "Send {mother.him} to the police.",
      meters: { loyalty: "-s", heat: "-s", product: "+m" },
      result: "The police find the boy asleep in a bus station in {village}. {mother.first} tells everyone you sent {mother.him} to the police, as if it were strange."
    },
    right: {
      label: "Put your men on it.",
      meters: { product: "-m", fear: "+s" },
      result: "Your men find him by dark, at a cousin's, eating cake. {mother.first} kisses your hand in the street, where everyone can see."
    }
  },

  // ---- law ----
  {
    id: "short_the_traffic_stop",
    title: "Pulled Over",
    tags: ["law"],
    twists: true,
    weight: 8,
    speaker: "cop",
    slots: { cop: { person: "cop" } },
    background: "bg.road",
    text: "{cop} pulls you over for [[a broken taillight|speeding|nothing at all]]. {cop.he|cap} is new, and young, and hasn't been told who you're yet.",
    left: {
      label: "Take the ticket.",
      meters: { fear: "-s", product: "-m", heat: "-s" },
      result: "You take the ticket and pay it on time. {cop.first} is told who you're that night. {cop.he|cap} drives past your house for a week, worried."
    },
    right: {
      label: "Tell {cop.him} who you are.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      result: "{cop.first} goes very pale and tears up the ticket. Then {cop.he} goes back to the station and writes down your plate number."
    }
  },
  {
    id: "short_the_raid_next_door",
    title: "Next Door",
    tags: ["law", "home"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "The [[army|federal police|navy]] raids the house next to yours at dawn, by mistake. They're very sorry. Your neighbor's door is [[on the lawn|in pieces|gone]].",
    left: {
      label: "Stay inside.",
      meters: { loyalty: "-s", heat: "-s", product: "+m" },
      result: "You stay inside with the curtains shut. Your neighbor fixes the door himself, and doesn't wave to you anymore."
    },
    right: {
      label: "Pay for the door.",
      meters: { product: "-m", heat: "+s" },
      result: "You pay for a new door, a better one, with a little window. Everyone in a uniform notices whose money fixed it."
    }
  },
  {
    id: "short_the_judge",
    title: "A Small Matter",
    tags: ["law", "money"],
    twists: true,
    when: { rank: { min: "lieutenant" } },
    weight: 8,
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["small"] } },
    background: "bg.office",
    text: "One of your men is before a judge [[on Monday|this week|tomorrow]] for [[a bar fight|a stolen car|a gun in a glove box]]. The judge's clerk says {sum} would make it a small matter.",
    left: {
      label: "Let the law run.",
      meters: { loyalty: "-m", heat: "-s", product: "+m" },
      result: "He gets six months. He does them without saying anything to anyone. When he gets out, he works for somebody else."
    },
    right: {
      label: "Pay the clerk.",
      meters: { product: "-m", heat: "+s" },
      result: "The case is dismissed for a paperwork error. The clerk buys a new car, which is a paperwork error of its own."
    }
  },

  // ---- money ----
  {
    id: "short_the_bad_bills",
    title: "Funny Money",
    tags: ["money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "A buyer from [[up north|the border|the capital]] has paid in dollars, and [[some|a few|a lot]] of the dollars are fake. Good fakes. He's still in town.",
    left: {
      label: "Pass the fakes in another state.",
      meters: { heat: "+s", loyalty: "-s" },
      result: "You spend them in the next state, one at a time, in gas stations. It takes a month. It's very boring."
    },
    right: {
      label: "Track the buyer down.",
      meters: { fear: "+m", heat: "+s" },
      result: "You find him at the airport. He pays again, in real dollars, and then he pays a little more, for the trouble."
    }
  },
  {
    id: "short_the_bank_teller",
    title: "The Teller",
    tags: ["money", "town"],
    twists: true,
    when: { rank: { min: "runner" } },
    weight: 8,
    speaker: "teller",
    slots: { teller: { person: "townie" } },
    background: "bg.office",
    text: "{teller} at the bank says {teller.he} has to report every deposit [[over ten thousand|in cash|in dollars]] now, by law. {teller.he|cap} says it apologetically, like a weather report.",
    left: {
      label: "Make smaller deposits.",
      meters: { product: "-s", heat: "-m" },
      result: "You make nine deposits a week, each a little under. {teller.first} learns your face very well, and starts saying good morning."
    },
    right: {
      label: "Put {teller.him} on the payroll.",
      meters: { product: "-m", heat: "+m" },
      result: "{teller.first} earns very little. Now {teller.he} earns a little more, and the reports have a lot of typing mistakes."
    }
  },
  {
    id: "short_the_church_box",
    title: "The Poor Box",
    tags: ["money", "rituals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.church",
    text: "The poor box at church was robbed [[last night|on Sunday|during the rosary]]. It held [[almost nothing|a few hundred pesos|the money for the roof]]. The whole town knows it was a boy from your street.",
    left: {
      label: "Fill the box again.",
      meters: { product: "-s", loyalty: "+m" },
      result: "You fill it again, quietly. {anselmo} finds it full and thanks God, out loud, in a way that makes it clear he knows which god."
    },
    right: {
      label: "Find the thief.",
      meters: { fear: "+m", loyalty: "-m", product: "+s" },
      result: "The boy puts the money back himself, in front of the whole congregation, with his mother holding his ear."
    }
  },

  // ---- rivals ----
  {
    id: "short_the_tailor_car",
    title: "Parked",
    tags: ["rivals"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "A car with [[the Tailor's plates|four of the Tailor's men|a dent you recognize]] is parked across from your [[cantina|corner|house]], engine running. It has been there an hour.",
    left: {
      label: "Slip out the back.",
      meters: { fear: "-m", heat: "-m" },
      result: "You go out the back and around. When you look again, the car is gone. Everyone on the street saw you use the back."
    },
    right: {
      label: "Walk up to the car.",
      meters: { fear: "+m", heat: "+m" },
      result: "You knock on the window. The men inside look at you, then at each other, and drive off without rolling it down."
    }
  },
  {
    id: "short_the_stolen_truck",
    title: "Borrowed",
    tags: ["rivals", "loads"],
    twists: true,
    when: { rank: { min: "runner" } },
    weight: 8,
    speaker: "tavo",
    background: "bg.road",
    text: "One of your trucks is gone from the yard, [[empty|half loaded|with the keys in it]]. {tavo} has heard it's in the Tailor's yard [[in La Salina|by the river|under a tarp]].",
    left: {
      label: "Buy a new truck.",
      meters: { product: "-m", fear: "-s", heat: "-s" },
      result: "You buy a new truck. The Tailor's men drive your old one past your yard on Sundays, honking."
    },
    right: {
      label: "Take it back tonight.",
      meters: { heat: "+s", fear: "+m", product: "+s" },
      result: "You take it back, and one of theirs. In the morning the Tailor sends word that it was all a misunderstanding."
    }
  },
  {
    id: "short_the_dropped_name",
    title: "A Name",
    tags: ["rivals", "town"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.cantina",
    text: "A [[drunk|stranger|young man]] at the bar is saying the Tailor will own the coast [[by Christmas|by summer|in a year]]. He's saying it loudly, and he's saying your name.",
    left: {
      label: "Let him talk.",
      meters: { fear: "-s", heat: "-m" },
      result: "He talks until closing, then falls asleep on the bar. In the morning nobody remembers what he said except you."
    },
    right: {
      label: "Make him say it to your face.",
      meters: { fear: "+m", heat: "+m" },
      result: "He repeats it, slower, with less confidence. Then he buys you a drink and leaves before you can drink it."
    }
  },

  // ---- home ----
  {
    id: "short_the_school_play",
    title: "The School Play",
    tags: ["home"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "Your [[niece|godson|neighbor's girl]] is a tree in the school play, [[tonight|at six|on Friday]]. The same night, a load comes in at the beach.",
    left: {
      label: "Go to the play.",
      meters: { loyalty: "-s", product: "-m", heat: "-s" },
      result: "You sit in a tiny chair at the back and clap louder than anyone. The load comes in without you, a little light."
    },
    right: {
      label: "Work the landing.",
      meters: { fear: "+s", heat: "+s", product: "+m" },
      result: "The load comes in perfect. The tree's mother tells you, the next day, that the tree looked for you the whole time."
    }
  },
  {
    id: "short_the_roof",
    title: "The Leak",
    tags: ["home", "money"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "Your mother's roof leaks [[into the kitchen|over her bed|onto the saint]]. She won't let you pay for a new one. She says the neighbors will [[talk|know|ask]].",
    left: {
      label: "Fix it yourself.",
      meters: { product: "-m", fear: "-s", heat: "-s" },
      result: "You spend a Sunday on the roof with a bucket of tar. The neighbors talk anyway, about how you fixed it yourself."
    },
    right: {
      label: "Send a crew while she's out.",
      meters: { loyalty: "-s", heat: "+s", product: "+m" },
      result: "She comes home from Mass to a new roof. She doesn't speak to you for a week. Then she asks for a new kitchen."
    }
  },
  {
    id: "short_the_dog_bite",
    title: "The Neighbor's Dog",
    tags: ["home", "town"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "The neighbor's dog [[bit your nephew|killed your mother's chickens|barks all night]]. The neighbor says the dog is old and doesn't know who you are.",
    left: {
      label: "Buy a fence.",
      meters: { product: "-m", fear: "-s" },
      result: "You build a fence, a good one. The dog sits by it every evening and looks at you. You start to like the dog."
    },
    right: {
      label: "Threaten the neighbor.",
      meters: { fear: "+s", loyalty: "-s", product: "+m" },
      result: "The neighbor keeps it in. He also keeps his kids in, and his wife, and stops coming to the street party."
    }
  },

  // ---- orders ----
  {
    id: "short_the_wrong_order",
    title: "Change of Plan",
    tags: ["orders"],
    twists: true,
    when: { rank: { max: "lieutenant" } },
    weight: 8,
    speaker: "tavo",
    background: "bg.street",
    text: "{tavo} gave you one order [[this morning|on the phone|in person]] and his boss just gave you another. They can't both be done [[by tonight|this week|at all]].",
    left: {
      label: "Do what Tavo said.",
      meters: { loyalty: "+m", fear: "-s" },
      cast: { tavo: { bond: 1 } },
      result: "{tavo} thanks you. His boss doesn't. Two weeks later his boss asks for you by name, for something unpleasant."
    },
    right: {
      label: "Do what his boss said.",
      meters: { fear: "+s", loyalty: "-m" },
      cast: { tavo: { bond: -1 } },
      result: "His boss is pleased. {tavo} says nothing at all for a month, which from {tavo} is a speech."
    }
  },
  {
    id: "short_the_meeting_time",
    title: "Ten Minutes",
    tags: ["orders", "rivals"],
    twists: true,
    when: { rank: { min: "plaza_boss" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.ranch",
    text: "One of the Partners is [[ten minutes|half an hour|an hour]] late to your meeting, and has sent [[no word|a nephew|a text from a pager]]. The others are watching the clock, and you.",
    left: {
      label: "Wait for him.",
      meters: { fear: "-m", loyalty: "+m" },
      result: "He arrives with a story about a flat tire. You say you're glad he's safe. The others say nothing, and remember."
    },
    right: {
      label: "Start without him.",
      meters: { fear: "+m", loyalty: "-m" },
      cast: { partners: { bond: -1 } },
      result: "You start without him. When he arrives, his chair has been moved. He sits in it anyway, and smiles too much."
    }
  },
  {
    id: "short_the_plaza_complaint",
    title: "Complaints",
    tags: ["orders", "town"],
    twists: true,
    when: { rank: { min: "plaza_boss" } },
    weight: 8,
    speaker: "narrator",
    slots: { owner: { person: "townie" } },
    background: "bg.street",
    text: "{owner}, who owns [[a shoe shop|a hardware store|the bakery]], says your boys collect on the [[first|fifth|fifteenth]], and also on the twentieth, for themselves.",
    left: {
      label: "Refund the twentieth.",
      meters: { product: "-s", loyalty: "+m" },
      result: "You pay back every twentieth for a year. {owner.first} tells the whole street. Your boys hear it, and remember who told."
    },
    right: {
      label: "Punish your collectors.",
      meters: { fear: "+m", loyalty: "-m", product: "+s" },
      result: "You talk to them behind the market. On the twentieth, nobody collects. On the twenty-first, one of them is gone."
    }
  },

  // ---- rituals ----
  {
    id: "short_the_procession",
    title: "The Procession",
    tags: ["rituals", "town"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.church",
    text: "The Holy Week procession passes your [[house|corner|cantina]], and the men carrying the Virgin stop, as they always do, for whoever paid for the flowers. This year, nobody did.",
    left: {
      label: "Stand there, hat in hand.",
      meters: { fear: "-s", loyalty: "+s", heat: "-m" },
      result: "You stand with your hat in your hand while the Virgin passes. An old woman beside you crosses herself, and then you."
    },
    right: {
      label: "Pay for the flowers now.",
      meters: { product: "-s", heat: "+m" },
      result: "The flowers arrive by truck, mid-procession. The Virgin stops at your door for five full minutes. The photographer is delighted."
    }
  },
  {
    id: "short_the_day_of_the_dead",
    title: "Marigolds",
    tags: ["rituals", "home"],
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.church",
    text: "Day of the Dead. The cemetery is full of families, marigolds, and [[a mariachi band|bottles|candles]]. A woman at the next grave is [[cleaning a stone|singing|crying]] with a name on it you know.",
    left: {
      label: "Leave flowers for her too.",
      meters: { product: "-s", loyalty: "+m" },
      result: "You leave marigolds on both graves. She sees you do it. She doesn't say anything, and she doesn't take them away."
    },
    right: {
      label: "Leave before she sees you.",
      meters: { fear: "+s", loyalty: "-m", product: "+s" },
      result: "You leave early. On the way out, you see her watching you go. Next year, there's a photo of her son on the stone."
    }
  },

  // ---- watch ----
  {
    id: "short_the_whistle",
    title: "The Whistle",
    tags: ["watch"],
    twists: true,
    when: { rank: { max: "runner" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.rooftop",
    text: "A car you don't know comes down the street [[too slowly|with its lights off|twice]]. It could be police. It could be a man looking for an address.",
    left: {
      label: "Watch a little longer.",
      meters: { loyalty: "-m", heat: "-s", product: "+s" },
      result: "It was a man looking for an address. He finds it. It's the house where the product is. He was delivering pizza."
    },
    right: {
      label: "Whistle the warning.",
      meters: { loyalty: "+m", product: "-s" },
      result: "Everybody runs. The man parks and delivers a pizza to the house where nobody now is. {tavo} pays for the pizza."
    }
  },
  {
    id: "short_the_radio_static",
    title: "Static",
    tags: ["watch", "law"],
    twists: true,
    when: { rank: { max: "runner" } },
    weight: 8,
    speaker: "narrator",
    background: "bg.rooftop",
    text: "Your radio [[goes to static|dies|starts picking up a ballgame]] in the middle of your shift. The battery store is [[three streets away|closed|across the plaza]].",
    left: {
      label: "Stay on the roof.",
      meters: { fear: "-s", heat: "+m" },
      result: "You stay and wave a shirt instead. Nobody sees the shirt. Luckily, nothing happens. You aren't sure anyone would have known."
    },
    right: {
      label: "Run for batteries.",
      meters: { loyalty: "-s", fear: "+s", heat: "-m" },
      result: "You're gone eleven minutes. In the eleven minutes, nothing happens. {tavo} knows anyway, and docks you eleven minutes."
    }
  }
]);
