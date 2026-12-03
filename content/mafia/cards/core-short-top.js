// Short cards for the upper ranks that allow twists (DESIGN.md 20.3). Like
// core-short.js: own text kept to 160 characters so a twist line fits after it,
// the restrained choice on the left and the forceful choice on the right.
Game.pack("mafia").cards([

  {
    id: "short_top_the_count",
    title: "The Count",
    tags: ["collections", "crew"],
    when: { rank: { min: "capo" } },
    twists: true,
    weight: 8,
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.office",
    text: "{soldier}'s envelope is two hundred light. Letting it slide invites more. Sending him back [[costs goodwill|costs you goodwill|loses goodwill]].",
    left: {
      label: "Let it slide, once.",
      meters: { cash: "-s", respect: "-s" },
      result: "You let it slide. {soldier.first} says thank you, and the next envelope is two hundred light too."
    },
    right: {
      label: "Send him back for it.",
      meters: { cash: "+s", loyalty: "-s" },
      result: "{soldier.first} comes back in an hour with the two hundred, and a look you'll see again."
    }
  },
  {
    id: "short_top_the_sitdown",
    title: "Over a Fence",
    tags: ["disputes", "crew"],
    when: { rank: { min: "capo" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { one: { person: "wiseguy" }, two: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{one.first} and {two.first}, whose wives are sisters, have fought over a fence for a month. Splitting it [[looks soft|looks weak|reads as soft]]. Tearing it down angers both.",
    left: {
      label: "Split the fence.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "The fence moves six inches. Both men call it robbery. Both wives call you a saint."
    },
    right: {
      label: "Tear the fence down.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You have it torn down on a Saturday. Now they share a yard, and a grudge, and a grill."
    }
  },
  {
    id: "short_top_the_runner",
    title: "The Runner",
    tags: ["vice", "law"],
    when: { rank: { min: "capo" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { kid: { person: "kid" } },
    background: "bg.street",
    text: "{kid.first} got stopped with your slips in his sock. They let him go and kept the sock. Changing routes costs a week. Keeping them [[risks a raid|invites a raid|risks the police]].",
    left: {
      label: "Change the routes.",
      meters: { cash: "-s", heat: "-s" },
      result: "You change every route and every drop. It costs a week of business and buys a month of quiet."
    },
    right: {
      label: "Keep the routes.",
      meters: { cash: "+s", heat: "+s" },
      result: "Nothing changes. The routes run on time. Somewhere downtown, somebody is reading a sock."
    }
  },
  {
    id: "short_top_the_favor",
    title: "A Small Favor",
    tags: ["favors", "law"],
    when: { rank: { min: "capo" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { man: { person: "townsman" } },
    background: "bg.office",
    text: "{man} at the building department wants his son-in-law, who can't drive, hired as a trucker. Hiring [[costs a salary|costs a paycheck|costs a wage]]. Refusing brings inspectors.",
    left: {
      label: "Hire the son-in-law.",
      meters: { cash: "-s", heat: "-s" },
      result: "The son-in-law sits in an office and answers a phone that never rings. Your permits come through in a week."
    },
    right: {
      label: "Refuse. He can't drive.",
      meters: { respect: "+s", heat: "+s" },
      result: "{man.first} says he understands perfectly. The inspectors visit the yard on Monday, and Tuesday, and Wednesday."
    }
  },
  {
    id: "short_top_the_restaurant",
    title: "Your Table",
    tags: ["rivals", "rituals"],
    when: { rank: { min: "capo" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { rival: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{rival}, a captain from another family, is at your table. Taking another one [[costs face|costs you face|costs some face]]. Standing over him [[makes a scene|causes a scene|draws a crowd]].",
    left: {
      label: "Take another table.",
      meters: { respect: "-s", heat: "-s" },
      result: "You take the table by the kitchen. The veal is the same. The room remembers which table you sat at."
    },
    right: {
      label: "Stand over him until he moves.",
      meters: { respect: "+s", heat: "+s" },
      result: "You stand by his chair until he finishes his wine. He leaves without dessert. The owner sends you a free one."
    }
  },
  {
    id: "short_top_the_truck",
    title: "A Truck at Dawn",
    tags: ["scores", "money"],
    when: { rank: { min: "capo" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { swag: { pool: "swag" } },
    background: "bg.yard",
    text: "A driver who owes you will leave a truck of {swag} unlocked at dawn. Taking it all draws police. Taking half leaves money.",
    left: {
      label: "Take half the load.",
      meters: { cash: "+s", loyalty: "-s" },
      result: "You take half, so the driver can say he was only half robbed. He's very grateful, and half believed."
    },
    right: {
      label: "Take the whole truck.",
      meters: { cash: "+m", heat: "+s" },
      result: "You take all of it, truck included. The driver tells the police a story so good it makes the papers."
    }
  },
  {
    id: "short_top_the_sick_soldier",
    title: "In the Hospital",
    tags: ["crew", "home"],
    when: { rank: { min: "capo" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.church",
    text: "{soldier.first} is in the hospital, and his wife runs his book better than he does. Letting her keep it [[costs face|costs you face|costs some face]]. Sending a man shrinks the book.",
    left: {
      label: "Let her run it.",
      meters: { cash: "+s", respect: "-s" },
      result: "She runs it for six weeks and the book grows. When {soldier.first} comes home, she doesn't give it back."
    },
    right: {
      label: "Send a man to take over.",
      meters: { loyalty: "-s", respect: "+s" },
      result: "Your man takes over, and the book shrinks. {soldier.first}'s wife sends you a get-well card, for the book."
    }
  },
  {
    id: "short_top_the_new_car",
    title: "The New Car",
    tags: ["money", "law"],
    when: { rank: { min: "capo" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.street",
    text: "The [[dealer on Dock Road|Cadillac dealer|Lincoln man on Dock Road]] wants you in this year's model, [[for nothing, as a friend|as a gift|for a dollar]], [[black|silver|dark blue]]. It [[draws heat|brings heat|draws the heat]]. The old one [[costs face|costs you face|costs some face]].",
    left: {
      label: "Keep the old one.",
      meters: { respect: "-s", heat: "-s" },
      result: "You keep driving the old one. The dealer is hurt. The FBI is a little disappointed too."
    },
    right: {
      label: "Take the new one.",
      meters: { respect: "+s", heat: "+s" },
      result: "You take it. It's the most beautiful car in Port Calder, and by Friday the detectives have a nickname for it."
    }
  },
  {
    id: "short_top_the_holdout",
    title: "The Holdout",
    tags: ["collections", "rivals"],
    when: { rank: { min: "underboss" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { business: { pool: "business" } },
    background: "bg.street",
    text: "{business|cap} stopped paying, and says the other family protects it now. Asking them looks weak. Leaning on the owner [[brings heat|draws heat|brings the police]].",
    left: {
      label: "Ask the other family.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "The other family says they've never heard of him. By Friday the owner is paying everybody, twice."
    },
    right: {
      label: "Lean on the owner.",
      meters: { respect: "+s", heat: "+s" },
      result: "You ask in person, in the back room. The owner remembers who protects the place before you finish the question."
    }
  },
  {
    id: "short_top_the_birthday",
    title: "Seventy",
    tags: ["rituals", "favors"],
    when: { rank: { min: "underboss" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    slots: { old: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{old.first} turns seventy Saturday and wants a party, mostly to see who comes. Throwing it [[costs money|costs cash|costs you money]]. A gift alone tells him where he stands.",
    left: {
      label: "Send a gift.",
      meters: { cash: "-s", loyalty: "-s" },
      result: "You send a crystal bowl. {old.first} puts it on the mantel, where everyone can see it, and where you aren't."
    },
    right: {
      label: "Throw the party.",
      meters: { cash: "-s", loyalty: "+m" },
      result: "You throw it at the Anchor Room. Three hundred people come. {old.first} cries during the toast, and so does half the family."
    }
  },
  {
    id: "short_top_the_lawyer",
    title: "The Bill",
    tags: ["law", "money"],
    when: { rank: { min: "underboss" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "Your lawyer's bill came in a [[padded envelope|box|padded envelope, by courier]], and there's no indictment yet. Paying [[costs money|costs cash|costs you money]]. Haggling makes him slow in court.",
    left: {
      label: "Pay the bill.",
      meters: { cash: "-s", heat: "-s" },
      result: "You pay it. He sends a thank-you note and a list of things you should stop saying on the telephone."
    },
    right: {
      label: "Haggle over the bill.",
      meters: { cash: "-s", heat: "+s" },
      result: "You get a third off. He's a little slower to return your calls, and a little slower in court."
    }
  },
  {
    id: "short_top_the_photo",
    title: "The Photo",
    tags: ["home", "law"],
    when: { rank: { min: "underboss" } },
    twists: true,
    weight: 8,
    speaker: "narrator",
    background: "bg.home",
    text: "Your [[daughter's|son's|granddaughter's]] school wants a family photo for the [[yearbook|newsletter]]. Printing the last name [[draws heat|brings heat|draws the heat]]. Leaving it out [[costs face|costs you face|costs some face]].",
    left: {
      label: "Leave out the name.",
      meters: { respect: "-s", heat: "-s" },
      result: "The photo runs with first names only. At home they say it looks like a witness protection catalog."
    },
    right: {
      label: "Print the whole name.",
      meters: { respect: "+s", heat: "+s" },
      result: "The whole name runs, in bold. The school gets a new gym that spring. Nobody asks who paid for it."
    }
  }
]);
