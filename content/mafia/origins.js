// Origins: the life a career starts in. One entry each. See DESIGN.md section 19.
// To add an origin: add an entry here, two intro cards, two endings, its own cards,
// and an art key for the reveal screen.
Game.pack("mafia").origins([
  {
    id: "street_kid",
    title: "The Street Kid",
    blurb: "Nobody vouched for you. You started by holding a door open and keeping your mouth shut. You're nineteen, you owe nobody, and nobody owes you.",
    weight: 10,
    art: "origin.street_kid",
    player: { age: 19, pronoun: "any" },
    start: {
      rank: "associate",
      meters: { heat: 45, cash: 30, respect: 55, loyalty: 50 },
      cast: {
        renzo:  { bond: 2, line: "Came up with you" },
        crumbs: { bond: 0, line: "Your capo. Has not learned your name" },
        bernie: { status: "absent", line: "Knows what you do, roughly" }
      }
    },
    intro: ["intro_street_kid_1", "intro_street_kid_2"],
    ends: { cash: { min: "corner_boy" } },
    endings: ["corner_boy", "somebodys_example"]
  },
  {
    id: "nephew",
    title: "The Nephew",
    blurb: "Your mother is the Deacon's sister. You've never been arrested, never been hungry, and never been asked what you wanted to be.",
    weight: 10,
    art: "origin.nephew",
    player: { age: 21, pronoun: "he" },
    start: {
      rank: "associate",
      meters: { heat: 40, cash: 60, respect: 30, loyalty: 65 },
      cast: {
        deacon:  { bond: 2, line: "Your uncle" },
        crumbs:  { bond: -1, line: "Your capo, and your babysitter" },
        renzo:   { bond: -1, line: "Earned what you were handed" },
        mazzeo:  { bond: 0, line: "Laughs at all your jokes" },
        rosalba: { status: "active", bond: 2 },
        bernie:  { status: "absent" }
      }
    },
    heir: [
      { when: { last: { rank: { min: "boss" }, type: ["death", "arrest"] } },
        chance: 0.5,
        start: {
          meters: { respect: 10 },
          schedule: [
            { card: "nephew_heir_the_debt", in: [2, 5], note: "The family owes on an old promise. It's yours to keep now." },
            { card: "nephew_heir_the_rival", in: [4, 8], chance: 0.5 }
          ]
        } },
      { when: { last: { rank: { min: "capo" }, type: ["death", "arrest"] } },
        chance: 0.5,
        start: {
          meters: { respect: 5 },
          schedule: [
            { card: "nephew_heir_the_debt", in: [2, 5], note: "The family owes on an old promise. It's yours to keep now." },
            { card: "nephew_heir_the_rival", in: [4, 8], chance: 0.5 }
          ]
        } }
    ],
    intro: ["intro_nephew_1", "intro_nephew_2"],
    ends: { respect: { min: "family_dinner" } },
    endings: ["family_dinner", "the_prince"]
  },
  {
    id: "fresh_out",
    title: "Fresh Out",
    blurb: "You did ten years and never said a name. You come home made, broke, and owed. The city changed while you were gone, and nobody asked you first.",
    weight: 10,
    art: "origin.fresh_out",
    player: { age: 38, pronoun: "he", nick: "Dime" },
    start: {
      rank: "soldier",
      meters: { heat: 60, cash: 25, respect: 65, loyalty: 60 },
      cast: {
        crumbs: { bond: 2, line: "Your capo. Some of those years were his" },
        renzo:  { bond: 0, line: "Ran your corner while you were gone" },
        bernie: { bond: -1, line: "Ten years of visiting days" },
        mazzeo: { bond: 0, line: "Got made while you were away" },
        marsh:  { status: "active", bond: 0 }
      }
    },
    intro: ["intro_fresh_out_1", "intro_fresh_out_2"],
    ends: { heat: { max: "violated" } },
    endings: ["violated", "what_youre_owed"]
  },
  {
    id: "accountant",
    title: "The Accountant",
    blurb: "You keep the books for a bookie who pays the family. You've never hit anyone. You know what everyone earns, and they've started to notice that you know.",
    weight: 10,
    art: "origin.accountant",
    player: { age: 34, pronoun: "any" },
    start: {
      rank: "associate",
      meters: { heat: 30, cash: 65, respect: 30, loyalty: 50 },
      cast: {
        archie:  { status: "active", bond: 1, line: "Your bookie, and your first boss" },
        decimal: { bond: -1, line: "Thinks you want his book" },
        crumbs:  { bond: 0, line: "Your capo. Thinks you are furniture" },
        renzo:   { bond: 0, line: "Asks you to check his math" }
      }
    },
    intro: ["intro_accountant_1", "intro_accountant_2"],
    ends: { cash: { max: "two_sets_of_books" } },
    endings: ["two_sets_of_books", "balanced"]
  },
  {
    id: "hitter",
    title: "The Hitter",
    blurb: "You do one kind of work, for whoever pays. The Vescaris pay most. Everyone is polite to you, and nobody sits near you.",
    weight: 10,
    art: "origin.hitter",
    player: { age: 31, pronoun: "any" },
    start: {
      rank: "associate",
      meters: { heat: 55, cash: 50, respect: 70, loyalty: 35 },
      cast: {
        deacon: { bond: 1, line: "The boss. Finds you useful" },
        crumbs: { bond: -1, line: "Your capo. Afraid of you" },
        renzo:  { bond: 0, line: "Buys you a drink, from across the bar" },
        bernie: { status: "absent" }
      }
    },
    // Opens when a life ends this way (DESIGN.md 14.13).
    unlock: { when: { type: ["death"], rank: { min: "soldier" }, turns: { min: 20 } }, hint: "Someone noticed how you went." },
    intro: ["intro_hitter_1", "intro_hitter_2"],
    ends: { loyalty: { min: "loose_end" } },
    endings: ["loose_end", "the_name_you_knew"]
  },
  {
    id: "driver",
    title: "The Driver",
    blurb: "You drive the Deacon. You're in the car for everything, and you're supposed to have heard none of it.",
    weight: 10,
    art: "origin.driver",
    player: { age: 29, pronoun: "any" },
    start: {
      rank: "soldier",
      meters: { heat: 40, cash: 40, respect: 35, loyalty: 65 },
      cast: {
        deacon: { bond: 2, line: "Your passenger" },
        crumbs: { bond: 0, line: "Your capo. Wants to know what the old man said" },
        renzo:  { bond: 0, line: "Wants to know what the old man said" }
      }
    },
    intro: ["intro_driver_1", "intro_driver_2"],
    ends: { loyalty: { min: "what_the_driver_heard" } },
    endings: ["what_the_driver_heard", "wrong_car"]
  },
  {
    id: "widow",
    title: "The Widow",
    blurb: "Your husband Vic ran the trucking racket until his heart stopped in a parking lot. You kept his books for twenty years. The family is letting you hold the seat until they find a man.",
    weight: 10,
    art: "origin.widow",
    player: { age: 44, pronoun: "she" },
    rankTitles: { capo: "Acting Capo" },
    start: {
      rank: "capo",
      meters: { heat: 48, cash: 60, respect: 30, loyalty: 35 },
      cast: {
        nico:     { status: "active", bond: -1, line: "Vic's number two. Thinks the crew is his" },
        deacon:   { bond: 0, line: "Letting you hold the seat" },
        dunleavy: { bond: 1, line: "One widow to another" },
        bernie:   { status: "absent" }
      }
    },
    heir: [
      { when: { last: { rank: { min: "boss" }, type: ["death", "arrest"] } },
        chance: 0.5,
        start: {
          meters: { respect: 10 },
          schedule: [
            { card: "widow_heir_the_debt", in: [2, 5], note: "The racket came with an old debt. Somebody will come to collect." },
            { card: "widow_heir_the_rival", in: [4, 8], chance: 0.5 }
          ]
        } },
      { when: { last: { rank: { min: "capo" }, type: ["death", "arrest"] } },
        chance: 0.5,
        start: {
          meters: { respect: 5 },
          schedule: [
            { card: "widow_heir_the_debt", in: [2, 5], note: "The racket came with an old debt. Somebody will come to collect." },
            { card: "widow_heir_the_rival", in: [4, 8], chance: 0.5 }
          ]
        } }
    ],
    // Opens when a life ends this way (DESIGN.md 14.13).
    unlock: { when: { type: ["death"], rank: { min: "capo" } }, hint: "Someone has to be left behind." },
    intro: ["intro_widow_1", "intro_widow_2"],
    ends: { respect: { min: "black_dress" } },
    endings: ["black_dress", "the_second_funeral"]
  },
  {
    id: "ex_cop",
    title: "The Ex-Cop",
    blurb: "Fourteen years on the Port Calder police, then an Internal Affairs case and no pension. You know how they build a case, because you built them.",
    weight: 10,
    art: "origin.ex_cop",
    player: { age: 38, pronoun: "any" },
    start: {
      rank: "associate",
      meters: { heat: 30, cash: 40, respect: 45, loyalty: 30 },
      cast: {
        prokop: { bond: 2, line: "Your old partner" },
        okoro:  { bond: -1, line: "Dirty cops are her favorite" },
        crumbs: { bond: -1, line: "Your capo. Will never trust a badge" }
      }
    },
    // Opens when a life ends this way (DESIGN.md 14.13).
    unlock: { when: { type: ["arrest"], rank: { min: "capo" } }, hint: "You met the people who build the cases." },
    intro: ["intro_ex_cop_1", "intro_ex_cop_2"],
    ends: { heat: { min: "blue_wall" } },
    endings: ["blue_wall", "old_partner"]
  },
  {
    id: "dock_kid",
    title: "The Dock Kid",
    blurb: "Third generation on the piers, with a union card older than your driver's license. The Local raised you. The family pays better.",
    weight: 10,
    art: "origin.dock_kid",
    player: { age: 24, pronoun: "any" },
    start: {
      rank: "associate",
      meters: { heat: 45, cash: 40, respect: 50, loyalty: 50 },
      cast: {
        dunleavy: { bond: 2, line: "Knew your father. Thinks you are hers" },
        crumbs:   { bond: 0, line: "Your capo. Thinks you are his" }
      }
    },
    intro: ["intro_dock_kid_1", "intro_dock_kid_2"],
    ends: { loyalty: { max: "company_man" } },
    endings: ["scab", "company_man"]
  },
  {
    id: "front",
    title: "The Front",
    blurb: "You own a restaurant the family uses as an office. You borrowed from the wrong people to keep it open, and now the back booth is theirs.",
    weight: 10,
    art: "origin.front",
    player: { age: 43, pronoun: "any" },
    start: {
      rank: "associate",
      meters: { heat: 32, cash: 65, respect: 30, loyalty: 40 },
      cast: {
        crumbs: { bond: 0, line: "Your partner, he says" },
        bernie: { bond: 1, line: "Works your register. Has opinions" }
      }
    },
    // Opens when a life ends this way (DESIGN.md 14.13).
    unlock: { when: { legacy: { min: 150 } }, hint: "Somebody had to be paying for all this." },
    intro: ["intro_front_1", "intro_front_2"],
    ends: { cash: { min: "kitchen_fire" } },
    endings: ["kitchen_fire", "silent_partner", "full_house"]
  },
  {
    id: "ci",
    title: "The CI",
    blurb: "The FBI caught you with weight before you ever sent up an envelope. You signed. Everything you do in the family, you do with Okoro's number in your pocket.",
    weight: 10,
    art: "origin.ci",
    player: { age: 27, pronoun: "any" },
    start: {
      rank: "associate",
      meters: { heat: 25, cash: 45, respect: 50, loyalty: 55 },
      flags: ["fed_contact"],
      cast: {
        okoro: { bond: 1, line: "Your handler. Has your signature" }
      }
    },
    // Opens when a life ends this way (DESIGN.md 14.13).
    unlock: { when: { type: ["arrest"], rank: { max: "soldier" } }, hint: "Okoro likes them small and scared." },
    intro: ["intro_ci_1", "intro_ci_2"],
    ends: { heat: { min: "handler_promotion" } },
    endings: ["made_man_confidential", "handler_promotion", "unauthorized"]
  },
  {
    id: "orphan",
    title: "The Orphan",
    blurb: "You were made in the Corvaia crew, and the Vescaris wiped it out. They offered you a place instead of a hole. You said yes.",
    weight: 10,
    art: "origin.orphan",
    player: { age: 35, pronoun: "any" },
    start: {
      rank: "soldier",
      meters: { heat: 55, cash: 40, respect: 60, loyalty: 30 },
      cast: {
        deacon: { bond: -1, line: "Keeps you where he can see you" },
        crumbs: { bond: 0, line: "Your new capo" },
        renzo:  { bond: -1, line: "Was on the other side that night" }
      }
    },
    // Opens when a life ends this way (DESIGN.md 14.13).
    unlock: { when: { any: [{ type: ["betrayal"] }, { type: ["death"], rank: { max: "soldier" }, turns: { max: 60 } }] }, hint: "Crews get wiped out, from outside or in." },
    intro: ["intro_orphan_1", "intro_orphan_2"],
    ends: { loyalty: { min: "last_of_them" } },
    endings: ["old_colors", "last_of_them", "twice"]
  }
]);
