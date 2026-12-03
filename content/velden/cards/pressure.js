// Pressure cards. Each one only appears while a meter is in the danger zone
// (20 or below, 80 or above). One choice pulls back from the edge at a price.
// The other leans in.
Game.pack("velden").cards([

  // ---- Suspicion, high ----
  {
    id: "press_suspicion_the_van",
    kind: "pressure",
    title: "The Van",
    tags: ["tradecraft", "east"],
    when: { meters: { suspicion: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.street",
    text: [
      { when: { count: { again_suspicion_the_van: { min: 2 } } },
        say: "A third van this year, or the same van repainted, and the neighbors have started waving at it. Going to ground once more costs you every meeting for a season. Carrying on costs you whatever they're waiting for, and they're patient." },
      { when: { count: { again_suspicion_the_van: { min: 1 } } },
        say: "It's back: a laundry van with new paint and the old aerial, two doors down this time. Disappearing for another season costs you every meeting you've rebuilt. Carrying on gives the driver a second look at your sources." },
      "A laundry van has been parked outside your flat for [[nine|eleven|six]] days, and nobody has collected any laundry. Going to ground for a season costs you every meeting. Carrying on costs you whatever the van is waiting to see."
    ],
    left: {
      label: "Go to ground for a season.",
      add: { again_suspicion_the_van: 1 },
      meters: { suspicion: "-l", assets: "-s" },
      result: "You read, garden, and go to the cinema alone for three months. The van leaves. So do two sources, who assume you're finished."
    },
    right: {
      label: "Wave at the van.",
      add: { again_suspicion_the_van: 1 },
      meters: { reputation: "+s", suspicion: "+m" },
      result: "You wave every morning. On the tenth morning the driver waves back, the most alarming thing that happens all year."
    }
  },
  {
    id: "press_suspicion_the_passport",
    kind: "pressure",
    title: "The Passport",
    tags: ["tradecraft", "service"],
    when: { meters: { suspicion: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "vos",
    background: "bg.quay",
    text: [
      { when: { count: { again_suspicion_the_passport: { min: 2 } } },
        say: "{vos} slides a third passport across her desk without a word, and the posting is colder this time. Taking it costs you your network for good. Refusing again keeps you in Velden, where the Directorate knows your face and your hours." },
      { when: { count: { again_suspicion_the_passport: { min: 1 } } },
        say: "{vos} has had a better passport made, with a photograph that hardly looks like you, because the Directorate now has the real one. Leaving for the south costs you your network. Staying keeps it, under a face they know." },
      "{vos} says the Directorate has your real name, and offers you a new passport and a posting somewhere warm for a year. Taking it cools you off and costs you your network. Refusing keeps the network on a name the other side now knows."
    ],
    left: {
      label: "Take the warm posting.",
      add: { again_suspicion_the_passport: 1 },
      meters: { suspicion: "-l", reputation: "-m" },
      result: "A year in a southern station, issuing visas and sweating. Your network in Velden is handed on, and only half of it survives the handover."
    },
    right: {
      label: "Stay in Velden.",
      add: { again_suspicion_the_passport: 1 },
      meters: { assets: "+s", suspicion: "+m" },
      result: "You stay. {vos} writes “against advice” on a piece of paper and puts it somewhere safe, for later."
    }
  },

  // ---- Suspicion, low ----
  {
    id: "press_suspicion_nothing_happens",
    kind: "pressure",
    title: "Nothing to Report",
    tags: ["service", "orders"],
    when: { meters: { suspicion: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "vos",
    background: "bg.quay",
    text: [
      { when: { count: { again_suspicion_nothing_happens: { min: 1 } } },
        say: "Another [[eight|ten|twelve]] reports of nothing, and {vos} has stopped pointing it out, which is worse. A risky meeting over the wall would prove you're useful again. Staying careful costs you what's left of the capital's interest." },
      "{vos} points out that your last [[eight|ten|twelve]] reports said nothing to report, and the capital has started to agree. A risky meeting over the wall would prove you're useful. Staying careful proves you're not."
    ],
    left: {
      label: "Cross the wall this week.",
      add: { again_suspicion_nothing_happens: 1 },
      meters: { suspicion: "+l", trust: "-s" },
      result: "You meet a frightened engineer in a cemetery at dawn. Two men watch from a car. Your report, for once, has something in it."
    },
    right: {
      label: "Keep it careful.",
      add: { again_suspicion_nothing_happens: 1 },
      meters: { reputation: "-m", suspicion: "+s" },
      result: "Your next report is also nothing to report. Somebody in the capital underlines it, and adds you to a list with a heading."
    }
  },
  {
    id: "press_suspicion_the_bait",
    kind: "pressure",
    title: "Bait",
    tags: ["east", "tradecraft"],
    when: { meters: { suspicion: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    slots: { east: { pool: "east" } },
    background: "bg.night",
    text: [
      { when: { count: { again_suspicion_the_bait: { min: 1 } } },
        say: "The Directorate officer is back in the bar on {east}, same stool, a new drink. It's still surely a trap. Walking in this time gets you noticed. Walking past again keeps you invisible, and the capital has noticed that." },
      "A Directorate officer is drinking alone in a bar on {east}, every night, as if waiting for someone to approach him. It's surely a trap. Walking in gets you noticed. Walking past keeps you invisible, which is the problem."
    ],
    left: {
      label: "Walk in and buy him a drink.",
      add: { again_suspicion_the_bait: 1 },
      meters: { suspicion: "+l", assets: "+s" },
      result: "He laughs, shows you his warrant card, and buys the second round himself. Both sides now know your face, and your drink."
    },
    right: {
      label: "Walk past.",
      add: { again_suspicion_the_bait: 1 },
      meters: { reputation: "-m", trust: "-s" },
      result: "You walk past. Someone braver walks in the next week and comes back with a source, and a story, and your next promotion."
    }
  },

  // ---- Assets, high ----
  {
    id: "press_assets_too_many",
    kind: "pressure",
    title: "Forty Names",
    tags: ["sources", "tradecraft"],
    when: { meters: { assets: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.office",
    text: [
      { when: { count: { again_assets_too_many: { min: 1 } } },
        say: "It's [[forty|thirty-eight|forty-four]] sources again, and the filing cabinet of cross-references needs a second drawer. Cutting half the network again loses the product. Keeping every one keeps the risk, and it has grown." },
      "You're running [[forty|thirty-eight|forty-four]] sources, and you can't remember which of them knows which. If one is theirs, all of them are. Cutting half saves the network and loses the product. Keeping them all keeps the risk."
    ],
    left: {
      label: "Cut the network in half.",
      add: { again_assets_too_many: 1 },
      meters: { assets: "-l", trust: "+s" },
      result: "You pay off twenty sources with a month's money and a handshake. Some of them are relieved. One of them is visibly disappointed."
    },
    right: {
      label: "Keep every one.",
      add: { again_assets_too_many: 1 },
      meters: { reputation: "+s", suspicion: "+m" },
      result: "The product is magnificent. The cross-references fill a filing cabinet. Somewhere in it, a name doesn't add up."
    }
  },
  {
    id: "press_assets_the_safe_houses",
    kind: "pressure",
    title: "Too Many Keys",
    tags: ["safehouse", "money"],
    when: { meters: { assets: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.flat",
    text: [
      { when: { count: { again_assets_the_safe_houses: { min: 1 } } },
        say: "The station is back up to [[eleven|nine|fourteen]] safe flats, and a key nobody signed for turns up in the post tray. Closing most of them costs the money again. Keeping them all means one is watched, and someone is posting keys." },
      "The station has keys to [[eleven|nine|fourteen]] safe flats, and nobody's sure who else has copies. Closing most of them costs the money spent furnishing them. Keeping them all means one of them is already watched."
    ],
    left: {
      label: "Close all but three.",
      add: { again_assets_the_safe_houses: 1 },
      meters: { assets: "-l", suspicion: "-s" },
      result: "You sell the spare sofas to a dealer who asks no questions. In one flat you find a stranger's toothbrush, still damp."
    },
    right: {
      label: "Keep them all open.",
      add: { again_assets_the_safe_houses: 1 },
      meters: { suspicion: "+m", assets: "+s" },
      result: "You keep the keys on a ring the size of a fist. A source tells you that the flat on the third floor is famous in the East."
    }
  },

  // ---- Assets, low ----
  {
    id: "press_assets_alone",
    kind: "pressure",
    title: "Nobody Left",
    tags: ["sources", "east"],
    when: { meters: { assets: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.wall",
    text: [
      { when: { count: { again_assets_alone: { min: 2 } } },
        say: "Your network over the wall has gone dark a third time, and the registry has opened a file on why. Recruiting anyone who takes money costs the Service's trust. Clearing the drops yourself puts you back in the Directorate's sights." },
      { when: { count: { again_assets_alone: { min: 1 } } },
        say: "Once again no source over the wall answers your signals. Recruiting fast and badly costs the Service's trust in your judgment. Crossing to clear the drops yourself is how officers stop coming back, and you've had that luck once." },
      "Your last source over the wall has stopped answering signals. You can recruit fast and badly, from whoever will take money. Or you can cross yourself and clear the drops alone, which is how officers stop coming back."
    ],
    left: {
      label: "Recruit anyone who takes money.",
      add: { again_assets_alone: 1 },
      meters: { assets: "+l", trust: "-m" },
      result: "You recruit a porter, a bus driver, and a woman who sells sausages by the station. One of them, at least, is real."
    },
    right: {
      label: "Clear the drops yourself.",
      add: { again_assets_alone: 1 },
      meters: { suspicion: "+m", assets: "+s" },
      result: "You cross on a day pass and clear two drops by noon. The third drop is gone, and the brick it was behind is new."
    }
  },
  {
    id: "press_assets_the_list",
    kind: "pressure",
    title: "The Old List",
    tags: ["sources", "registry"],
    when: { meters: { assets: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.office",
    text: [
      { when: { count: { again_assets_the_list: { min: 2 } } },
        say: "The old list comes up a third time, down to [[four|five|three]] names, all in red. Reactivating them gets you a thin network by spring, from people dropped twice over. Starting from nothing costs you another year you don't have." },
      { when: { count: { again_assets_the_list: { min: 1 } } },
        say: "The registry sends up the old list again, shorter now, with two more names crossed out in red. Reactivating what's left gets you a network by spring, from people dropped for a reason. Starting from nothing costs you another year." },
      "The registry has a list of sources dropped years ago as unreliable. Reactivating them gets you a network by spring. They were dropped for a reason, and the reasons are in the file, in red."
    ],
    left: {
      label: "Reactivate the old list.",
      add: { again_assets_the_list: 1 },
      meters: { assets: "+l", suspicion: "+m" },
      result: "Six of the nine come back. Two of the six are clearly lying. You keep all six, because six is more than none."
    },
    right: {
      label: "Start from nothing.",
      add: { again_assets_the_list: 1 },
      meters: { reputation: "-m", assets: "+s" },
      result: "You recruit one honest source in a season, slowly, in a church choir. The capital asks what you've been doing all year."
    }
  },

  // ---- Reputation, high ----
  {
    id: "press_reputation_the_lecture",
    kind: "pressure",
    title: "The Lecture",
    tags: ["service", "capital"],
    when: { meters: { reputation: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.ministry",
    text: [
      { when: { count: { again_reputation_the_lecture: { min: 2 } } },
        say: "The training school wants you a third time, now for a film they'll show every new intake. Refusing costs you the name you've built. Agreeing puts your face on a reel that counterintelligence can borrow whenever it likes." },
      { when: { count: { again_reputation_the_lecture: { min: 1 } } },
        say: "The training school asks you back for a second lecture, in a bigger hall. Counterintelligence will have a seat again. Refusing now looks less like modesty and costs you the name. Agreeing makes you more famous, in the wrong building." },
      "The training school wants you to lecture new officers on your operations. They'll all repeat your stories, and counterintelligence listens. Refusing looks modest. Agreeing makes you famous in a building that hunts the famous."
    ],
    left: {
      label: "Refuse. Stay in the field.",
      add: { again_reputation_the_lecture: 1 },
      meters: { reputation: "-l", trust: "+s" },
      result: "You plead a heavy caseload. The school invites someone duller, and the trainees fall asleep, and nobody mentions your name for a year."
    },
    right: {
      label: "Give the lecture.",
      add: { again_reputation_the_lecture: 1 },
      meters: { reputation: "+m", suspicion: "+s" },
      result: "Two hundred trainees applaud. One of them goes home and writes down everything you said, in a notebook that isn't his."
    }
  },
  {
    id: "press_reputation_the_credit",
    kind: "pressure",
    title: "The Credit",
    tags: ["service", "mole"],
    when: { meters: { reputation: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "ashgrove",
    background: "bg.quay",
    text: [
      { when: { count: { again_reputation_the_credit: { min: 1 } } },
        say: "{ashgrove} brings up your record again over sherry, and mentions he has started counting. Giving the next success away costs you the credit and keeps you small. Taking it puts your name at the top of his list." },
      "{ashgrove} remarks, over sherry, that your operations go suspiciously well. Giving the credit for the next one to a junior officer makes you smaller and safer. Taking it makes you the obvious candidate for every rumor."
    ],
    left: {
      label: "Give the credit away.",
      add: { again_reputation_the_credit: 1 },
      meters: { reputation: "-l", trust: "+m" },
      result: "A junior officer is promoted on your work and thanks you at the party. {ashgrove} watches the thanks, and seems satisfied."
    },
    right: {
      label: "Take the credit.",
      add: { again_reputation_the_credit: 1 },
      meters: { reputation: "+m", trust: "-m" },
      result: "Your name goes up on the board in the director's office. Your file goes up a shelf in Ashgrove's."
    }
  },

  // ---- Reputation, low ----
  {
    id: "press_reputation_the_calls",
    kind: "pressure",
    title: "Unreturned",
    tags: ["service", "orders"],
    when: { meters: { reputation: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.quay",
    text: [
      { when: { count: { again_reputation_the_calls: { min: 2 } } },
        say: "A third season of unreturned calls, and now the canteen staff don't know your name. A dangerous operation could put it back on the board. Sitting tight costs you whatever is left of your place in the station." },
      { when: { count: { again_reputation_the_calls: { min: 1 } } },
        say: "Your calls go unreturned again, and this time your desk has been moved nearer the door. A dangerous operation could put your name back on the board. Sitting tight lets the station forget you a second time." },
      "Nobody at the station returns your calls, and your cables come back marked noted. A dangerous operation could put your name back on the board. Or you can sit tight and wait for the station to forget why it forgot you."
    ],
    left: {
      label: "Volunteer for a bad job.",
      add: { again_reputation_the_calls: 1 },
      meters: { reputation: "+l", suspicion: "+m" },
      result: "You take the job nobody wanted: a source in a military port. It goes well, barely. Your calls are returned within the week."
    },
    right: {
      label: "Sit tight.",
      add: { again_reputation_the_calls: 1 },
      meters: { trust: "+s", reputation: "-s" },
      result: "You file, you initial, you attend. The station forgets you very thoroughly, and you start to wonder if that was the point."
    }
  },
  {
    id: "press_reputation_the_lunch",
    kind: "pressure",
    title: "Lunch with Vos",
    tags: ["service", "orders"],
    when: { meters: { reputation: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "vos",
    background: "bg.cafe",
    text: [
      { when: { count: { again_reputation_the_lunch: { min: 1 } } },
        say: "{vos} takes you to the same café again, and this time she has brought a brochure for a shipping firm. Asking for one more chance costs what's left of her patience. Thanking her for lunch costs you the career, this time for good." },
      "{vos} takes you to lunch and asks, kindly, whether you've thought about a career outside the Service. Asking her for one more chance costs you her patience. Thanking her for lunch costs you the career."
    ],
    left: {
      label: "Ask for one more chance.",
      add: { again_reputation_the_lunch: 1 },
      meters: { reputation: "+l", trust: "-m" },
      result: "She gives you a case nobody can crack, in a voice that says she doesn't expect you to crack it either. You crack it, slowly."
    },
    right: {
      label: "Thank her for lunch.",
      add: { again_reputation_the_lunch: 1 },
      meters: { trust: "+s", assets: "-m" },
      result: "{vos} pays and squeezes your arm. Your best source is reassigned to someone with a future, as gently as these things are done."
    }
  },

  // ---- Trust, high ----
  {
    id: "press_trust_the_volunteer",
    kind: "pressure",
    title: "Only You",
    tags: ["service", "orders"],
    when: { meters: { trust: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "vos",
    background: "bg.quay",
    text: [
      { when: { count: { again_trust_the_volunteer: { min: 1 } } },
        say: "{vos} needs someone she trusts absolutely for another crossing, and again she won't put it on paper. Saying you're not the right one costs you that trust. Saying yes costs whatever this crossing costs, and the last one cost sleep." },
      "{vos} needs someone she trusts absolutely for a crossing she won't describe on paper. She trusts you absolutely. Saying you're not the right person costs you that trust. Saying yes costs whatever the crossing costs."
    ],
    left: {
      label: "Say you're not the right one.",
      add: { again_trust_the_volunteer: 1 },
      meters: { trust: "-l", reputation: "-s" },
      result: "{vos} looks at you for a long moment and sends someone else. He comes back. She doesn't trust you quite so much again, and you sleep better."
    },
    right: {
      label: "Say yes.",
      add: { again_trust_the_volunteer: 1 },
      meters: { trust: "+m", suspicion: "+m" },
      result: "You cross at night with a forged pass and come back at dawn with a parcel you weren't told about. Your hands shake until lunch."
    }
  },
  {
    id: "press_trust_the_keys",
    kind: "pressure",
    title: "Every Key",
    tags: ["service", "registry"],
    when: { meters: { trust: { min: 80 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 3,
    speaker: "narrator",
    background: "bg.office",
    text: [
      { when: { count: { again_trust_the_keys: { min: 2 } } },
        say: "Security hands you a third ring of keys and asks you to sign for it in front of a witness. Handing some back now looks like a confession. Keeping every key makes you the first one they'll ask, about everything." },
      { when: { count: { again_trust_the_keys: { min: 1 } } },
        say: "Security issues you two more keys, to rooms you didn't know the building had. Handing some back now looks like you've found something. Keeping every key makes you the first one they'll ask, about more rooms." },
      "The Service trusts you so completely that you now hold a key to every safe in the building. Handing some back makes you look like you've something to hide. Keeping them all makes you the first one they'll ask when something's missing."
    ],
    left: {
      label: "Hand half the keys back.",
      add: { again_trust_the_keys: 1 },
      meters: { trust: "-l", suspicion: "-s" },
      result: "Security takes the keys with a receipt and a raised eyebrow. A month later something goes missing, and they don't ask you."
    },
    right: {
      label: "Keep every key.",
      add: { again_trust_the_keys: 1 },
      meters: { trust: "+m", suspicion: "+s" },
      result: "Your key ring gets heavier. People start to bring you things to lock away, which is flattering, and something you'll have to explain."
    }
  },

  // ---- Trust, low ----
  {
    id: "press_trust_the_polygraph",
    kind: "pressure",
    title: "The Machine",
    tags: ["mole", "service"],
    when: { meters: { trust: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "ashgrove",
    background: "bg.office",
    text: [
      { when: { count: { again_trust_the_polygraph: { min: 1 } } },
        say: "{ashgrove} invites you to sit for the lie detector again, because the last result was, he says, inconclusive. Sitting means three more hours of questions. Declining is still your right, and he'll write that down twice." },
      "{ashgrove} invites you to sit for the lie detector, voluntarily. Sitting means three hours of questions about everything you've ever done. Declining is your right, and he'll write down that you exercised it."
    ],
    left: {
      label: "Sit for the machine.",
      add: { again_trust_the_polygraph: 1 },
      meters: { trust: "+l", reputation: "-m" },
      result: "Three hours of wires and questions. You pass. {ashgrove} says the machine is very unreliable, and smiles, and files the result."
    },
    right: {
      label: "Decline, politely.",
      add: { again_trust_the_polygraph: 1 },
      meters: { trust: "-s", suspicion: "+m" },
      result: "{ashgrove} writes “declined, politely” in very neat letters. Your pass to the fourth floor stops working the next morning."
    }
  },
  {
    id: "press_trust_the_watcher",
    kind: "pressure",
    title: "One of Ours",
    tags: ["mole", "tradecraft"],
    when: { meters: { trust: { max: 20 } } },
    weight: 40,
    cooldown: 20,
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.street",
    text: [
      { when: { count: { again_trust_the_watcher: { min: 1 } } },
        say: "The Service man following you is back, or his replacement is, in a better coat. Confronting him gets you an explanation and another black mark. Leading him to your sources proves you're loyal, and shows him who's left." },
      "The man who's been following you for a week isn't from the Directorate. He's from the Service. Confronting him gets you an explanation and a black mark. Leading him to your sources proves you're loyal, and shows him who they are."
    ],
    left: {
      label: "Lead him to your sources.",
      add: { again_trust_the_watcher: 1 },
      meters: { trust: "+l", assets: "-s" },
      result: "He watches every meeting for a month and reports that you're dull and loyal. Two of your sources notice him, and quit."
    },
    right: {
      label: "Confront him on the tram.",
      add: { again_trust_the_watcher: 1 },
      meters: { trust: "-s", reputation: "+s", suspicion: "+s" },
      result: "He blushes and gets off at the next stop. The next week there are two of them, and they don't blush."
    }
  }
]);
