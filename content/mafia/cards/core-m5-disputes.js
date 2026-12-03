// Milestone 5 shared core cards: disputes. Sit-downs, territory, and who insulted
// whom. Restraint on the left, force on the right, as in core-street.js.
Game.pack("mafia").cards([

  // ---- Street ranks ----
  {
    id: "dispute_the_parking_spot",
    title: "The Spot",
    tags: ["disputes", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" }, other: { person: "wiseguy" } },
    background: "bg.street",
    text: "{soldier} and {other} have fought all week over the parking spot outside the club. Today {other.first} parked a motorcycle in it. {soldier.first} wants your blessing to set it on fire.",
    left: {
      label: "Give the spot to {soldier.first}.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You give it to {soldier.first}. {other.first} moves his motorcycle and holds a grudge about it for eleven years, out loud."
    },
    right: {
      label: "Paint a second spot.",
      meters: { cash: "-s", respect: "-s" },
      result: "You buy a can of yellow paint and make two spots. They each take one and stop speaking to each other, which is quieter."
    }
  },
  {
    id: "dispute_the_insult",
    title: "What He Said",
    tags: ["disputes", "rivals"],
    when: { rank: { max: "soldier" } },
    speaker: "mouth",
    slots: { mouth: { person: "wiseguy" }, rival: { pool: "rival.crew" } },
    background: "bg.bar",
    text: "{mouth}, from {rival}, said something about your mother at a christening, in front of forty people. You didn't hear it. Thirty-nine people have since told you exactly what it was.",
    left: {
      label: "Handle it yourself.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "You find him at a bowling alley and handle it in the parking lot. Thirty-nine people hear about that too, in more detail."
    },
    right: {
      label: "Let the captains handle it.",
      meters: { respect: "-m", loyalty: "+s" },
      result: "You take it upstairs. The captains get an apology out of {mouth.first}, in writing, which he signs with a terrible pen."
    }
  },
  {
    id: "dispute_the_corner",
    title: "Whose Corner",
    tags: ["disputes", "rivals"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" }, kid: { person: "kid" } },
    background: "bg.street",
    text: "{rival|cap} has put {kid} on your corner with a stack of numbers slips, as if the corner had always been theirs. He's about sixteen and very nervous. He has been told to stay.",
    left: {
      label: "Make him the message.",
      meters: { respect: "+m", heat: "+m" },
      add: { style_violent: 1 },
      result: "You make the kid the message. {rival|cap} never sends anyone to that corner again. His mother comes to the club, and nobody will see her."
    },
    right: {
      label: "Send him home with a message.",
      meters: { respect: "-s", heat: "-s" },
      result: "You buy his slips, tear them up, and send him home with a message for his bosses. They send him back to a different corner."
    }
  },
  {
    id: "dispute_the_wedding_seat",
    title: "The Seating Chart",
    tags: ["disputes", "rituals"],
    when: { rank: { max: "soldier" } },
    speaker: "narrator",
    background: "bg.church",
    text: "At a captain's [[wedding|daughter's wedding|son's wedding]] you've been seated next to the kitchen door, behind a pillar, with the bride's cousins from [[Ohio|Scranton|Delaware]], [[by the band|by the coats|near the cake]]. [[Two soldiers|Two kids|Three soldiers]] who joined after you are at the second table.",
    left: {
      label: "Smile and eat.",
      meters: { respect: "-s", loyalty: "+s" },
      result: "You smile, eat, and dance with a cousin from out of town. The captain notices you didn't complain. That's worth more than a table."
    },
    right: {
      label: "Move to a better table.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You pick up your chair and move it to the second table. The soldiers make room. The bride's mother doesn't speak to you again."
    }
  },
  {
    id: "dispute_the_truck_route",
    title: "Two Trucks, One Route",
    tags: ["disputes", "money"],
    when: { rank: { max: "soldier" } },
    speaker: "driver",
    slots: { driver: { person: "wiseguy" } },
    background: "bg.yard",
    text: "{driver} and a soldier from across the bridge both claim the same laundry route: forty restaurants, every tablecloth. Both trucks showed up at the first stop this morning. Both drivers are still there.",
    left: {
      label: "Keep the whole route.",
      meters: { cash: "+m", heat: "+s" },
      result: "You keep it all, and the other truck gets a flat on Dock Road, then two more. The crew across the bridge sends a letter of complaint upstairs."
    },
    right: {
      label: "Split the route.",
      meters: { cash: "-m", respect: "-s" },
      result: "You split it down the middle, twenty restaurants each. Nobody is happy. The restaurants are delighted to have two trucks to complain to."
    }
  },
  {
    id: "dispute_the_old_debt_claim",
    title: "He Owes Us First",
    tags: ["disputes", "collections"],
    when: { rank: { max: "soldier" } },
    speaker: "debtor",
    slots: { debtor: { person: "townsman" }, rival: { pool: "rival.crew" } },
    background: "bg.booth",
    text: "{debtor} owes your crew, and also owes {rival}, and has enough to pay one of them. Both collectors arrive at his kitchen door at the same time. He offers everyone coffee.",
    left: {
      label: "Let the other crew collect.",
      meters: { cash: "-m", respect: "-s" },
      result: "You let the other crew take it, and tell your capo the debt was older. You drink the coffee. It's very good."
    },
    right: {
      label: "Get paid first.",
      meters: { cash: "+m", heat: "+s" },
      result: "You get paid first, and their collector leaves with nothing but the coffee. His capo calls yours before you're back at the club."
    }
  },
  {
    id: "dispute_the_borrowed_car",
    title: "The Borrowed Car",
    tags: ["disputes", "crew"],
    when: { rank: { max: "soldier" } },
    speaker: "borrower",
    slots: { borrower: { person: "wiseguy" } },
    background: "bg.yard",
    text: "{borrower} borrowed your car for one night and brought it back with a dent, a smell, and a parking ticket from a town you've never been to. He says it was like that when he got it.",
    left: {
      label: "Send him the bill.",
      meters: { respect: "+s", loyalty: "-s" },
      result: "You hand him an itemized bill in front of the crew. He pays it, sullenly, and tells everyone you're cheap, which is fair."
    },
    right: {
      label: "Let the dent go.",
      meters: { cash: "-m", respect: "-s" },
      result: "You pay for the dent and the ticket. You never find out about the smell. You stop lending your car, which everyone notices."
    }
  },

  // ---- Capo and Underboss ----
  {
    id: "dispute_the_sit_down",
    title: "The Sit-Down",
    tags: ["disputes", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { rival: { pool: "rival.crew" } },
    background: "bg.booth",
    text: "A sit-down with {rival} over a [[jukebox|pinball|cigarette machine|vending]] route. Their man has brought a lawyer, which isn't done. Your soldiers are looking at the lawyer. The lawyer is looking at the door.",
    left: {
      label: "Negotiate with the lawyer.",
      meters: { cash: "+m", heat: "+s" },
      result: "You talk directly to the lawyer about his license, his house, and his children's school. The other side settles. The lawyer remembers."
    },
    right: {
      label: "Ask the lawyer to wait outside.",
      meters: { respect: "+s", cash: "-m" },
      result: "You ask politely. He waits outside. You give up half the route to settle it fast. The other side thinks the lawyer did that."
    }
  },
  {
    id: "dispute_the_capos_feud",
    title: "Old Business",
    tags: ["disputes", "crew"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "capo",
    slots: { capo: { person: "wiseguy" }, other: { person: "wiseguy" } },
    background: "bg.linen",
    text: "{capo} and {other} have hated each other for decades. Now their crews are fighting over a bakery. Both want you to rule, and both are sure you'll rule for them.",
    left: {
      label: "Give it to the stronger crew.",
      meters: { loyalty: "+s", respect: "-s" },
      result: "You give it to {capo.first}, whose crew earns more. {other.first} shakes your hand, and starts making phone calls you can't hear."
    },
    right: {
      label: "Give it to neither.",
      meters: { cash: "+s", respect: "-m" },
      result: "You take the bakery for yourself. Neither of them gets it, and for once they agree on something, which is you."
    }
  },
  {
    id: "dispute_the_union_line",
    title: "The Picket Line",
    tags: ["disputes", "money"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    slots: { business: { pool: "business", tags: ["protected"] } },
    background: "bg.street",
    text: "The union is picketing {business}, which pays your crew. The owner wants the picket line gone. The union pays your crew too, more. Both of them have reminded you of that this morning.",
    left: {
      label: "Broker a deal.",
      meters: { cash: "-s", respect: "+s" },
      result: "You put both of them in a room with a bottle and lock the door. They come out with a contract. You get a thank-you from each."
    },
    right: {
      label: "Side with the union.",
      meters: { cash: "+m", loyalty: "-s" },
      result: "You side with the union. The shop signs within a week. The owner stops paying your crew and starts paying a lawyer."
    }
  },
  {
    id: "dispute_the_territory_map",
    title: "The Map",
    tags: ["disputes", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "narrator",
    background: "bg.office",
    text: "The city redrew the [[precinct lines|ward lines|precinct and ward lines]], and nobody told the families. Now three blocks of [[Kiln Street|Pell Street|Halyard Street]] are in two precincts, two wards, and two families' territory, depending on which map you believe.",
    left: {
      label: "Claim all three.",
      meters: { cash: "+s", heat: "+s" },
      result: "You claim all three blocks and send men to collect on every door. The other family claims them too. The shopkeepers pay both, for a while."
    },
    right: {
      label: "Split the three blocks.",
      meters: { cash: "-s", respect: "-s" },
      result: "You meet the other family's captain at a diner with both maps and a ruler. You split it down the middle of the street. Both sides grumble."
    }
  },
  {
    id: "dispute_the_wrong_house",
    title: "The Wrong House",
    tags: ["disputes", "law"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "soldier",
    slots: { soldier: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{soldier} went to collect a debt and went to the wrong house. The man who lived there is a retired fireman with a lot of friends. The fireman's friends would like to have a word with your crew.",
    left: {
      label: "Apologize in person.",
      meters: { respect: "-m", cash: "-s" },
      result: "You go to the fireman's house with a ham and an apology. He accepts both. His friends decide you're a reasonable man, for a criminal."
    },
    right: {
      label: "Stand by your man.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You stand by {soldier.first}. The fireman's friends have friends at the Fourth. Your crew's cars get a lot of parking tickets for a year."
    }
  },
  {
    id: "dispute_the_kid_from_upstate",
    title: "Upstate",
    tags: ["disputes", "rivals"],
    when: { rank: { min: "capo", max: "underboss" } },
    speaker: "kid",
    slots: { kid: { person: "wiseguy" } },
    background: "bg.bar",
    text: "{kid}, a nephew of a boss upstate, is in town for the summer and has been collecting from your shops, in your name, without asking. He thinks it's funny. His uncle, upstate, also thinks it's funny.",
    left: {
      label: "Call his uncle.",
      meters: { respect: "-s", cash: "-s" },
      result: "You call his uncle, very respectfully. The uncle laughs, then sends the boy home on a bus. The money stays upstate, where it went."
    },
    right: {
      label: "Rough him up.",
      meters: { respect: "+m", heat: "+s" },
      add: { style_violent: 1 },
      result: "You teach him the local rules, at length. He goes home early. His uncle stops laughing, and starts remembering your name."
    }
  },

  // ---- Boss ----
  {
    id: "dispute_the_table_vote",
    title: "The Vote",
    tags: ["disputes", "orders"],
    when: { rank: "boss" },
    speaker: "table",
    background: "bg.booth",
    text: "Two families have been at war over the airport cargo for six months, and the Table is tired of reading about it. They want you to settle it. Whatever you decide, one family will hate you for a generation.",
    left: {
      label: "Take the cargo yourself.",
      meters: { cash: "+l", heat: "+s" },
      result: "You rule that the cargo is yours, for the trouble. Both families agree, because the alternative is worse. They remember it, together."
    },
    right: {
      label: "Divide the cargo.",
      meters: { respect: "+s", loyalty: "-m" },
      result: "You divide it by terminal. Both families take the ruling and neither thanks you. The war stops. The newspapers move on."
    }
  },
  {
    id: "dispute_the_old_feud",
    title: "Forty Years",
    tags: ["disputes", "rituals"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { old: { person: "wiseguy" }, other: { person: "wiseguy" } },
    background: "bg.church",
    text: "{old} and {other} haven't spoken in forty years, over a girl who married someone else. Both are dying on the same hospital floor. Each wants the other to go first.",
    left: {
      label: "Make them make peace.",
      meters: { respect: "+s", cash: "-s" },
      result: "You wheel them into the same room with a bottle of anisette. They argue for two hours, laugh for one, and die a week apart, friends."
    },
    right: {
      label: "Stay out of it.",
      meters: { respect: "-s", loyalty: "-s" },
      result: "You stay out of it. They die on the same day, in rooms side by side. Both families blame you, for some reason, forever."
    }
  },
  {
    id: "dispute_the_inheritance",
    title: "The Will",
    tags: ["disputes", "money"],
    when: { rank: "boss" },
    speaker: "narrator",
    slots: { dead: { person: "wiseguy" } },
    background: "bg.office",
    text: "{dead}, an old captain, died with no will and three businesses. His widow, his brother, and his girlfriend all want them. All three have come to you, separately, with flowers and a lawyer.",
    left: {
      label: "Give it to the widow.",
      meters: { respect: "+s", cash: "-s" },
      result: "You give it all to the widow. The brother and the girlfriend take it well, considering. The widow sends you a box of pastries every Sunday."
    },
    right: {
      label: "Take a third for the family.",
      meters: { cash: "+m", respect: "-s" },
      result: "You split it four ways and keep a quarter for the family. Everyone is unhappy. The family is a little richer, and so are the lawyers."
    }
  }
]);
