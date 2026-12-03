// Scheduled consequence cards. Each one is queued by a choice on an earlier card
// (its `schedule`), lands a few seasons later, and shows where it came from.
// Carried slots bring back the same person and thing. See DESIGN.md section 12.
Game.pack("court").cards([

  // ---- From The Borrowed Coat (low_the_borrowed_coat) ----
  {
    id: "csq_the_tailors_bill",
    kind: "scheduled",
    title: "The Tailor's Bill",
    tags: ["money", "town"],
    speaker: "tailor",
    slots: { tailor: { person: "merchant" } },
    background: "bg.town",
    warning: "{pell} sings that a tailor has been asking the porters which room is yours.",
    text: "{tailor}, who made the coat you wore to court on credit, has sent the bill to {vell} instead of you, with interest. Paying it today costs you a season's money. Denying it costs you the tailor, and Vell reads bills.",
    left: {
      label: "Pay the bill in full.",
      meters: { purse: "-m", repute: "+s" },
      result: "You pay, with interest. {tailor.first} sends a receipt to {vell} as well, so he knows you paid. You can't tell if that's courtesy."
    },
    right: {
      label: "Say the coat was a gift.",
      meters: { repute: "-m", purse: "+s" },
      result: "{vell} says gifts of that size are usually declared. He doesn't say to whom. {tailor.first} stops making clothes for anyone at court."
    }
  },

  // ---- From The Card Table (all_the_card_table) ----
  {
    id: "csq_the_marker",
    kind: "scheduled",
    title: "The Marker",
    tags: ["money", "rivals"],
    speaker: "rival",
    slots: { rival: { person: "courtier" } },
    background: "bg.chamber",
    warning: "{pell} sings that a gambler at court has been showing a paper with your name on it.",
    text: "{rival} still has the marker you signed at cards, and will take it in a favor instead of money: your vote, once. Granting it costs you a friend on the other side. Paying in coin costs more than you have.",
    left: {
      label: "Give {rival.first} the vote.",
      meters: { allies: "-m", purse: "+s" },
      result: "You vote with {rival.first} on a matter of river tolls. The lord you voted against doesn't speak to you for a year, then forever."
    },
    right: {
      label: "Pay the marker in coin.",
      meters: { purse: "-l", allies: "+s" },
      result: "You pawn a ring to pay it. {rival.first} takes the money with a little bow, and tears the marker into very small pieces."
    }
  }
]);
