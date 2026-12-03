// Twists: one sentence and one extra meter move that the engine can attach to a card
// that allows them (DESIGN.md 20.3). On those cards the careful choice is on the left
// and the bold choice is on the right, so a twist can raise the price of either
// without knowing the card. Lines are 80 characters at most.
Game.pack("court").twists([

  // ---- The Queen's mood ----
  {
    id: "tw_headache",
    fits: ["queen", "favor", "council"],
    weight: 10,
    text: "The Queen has one of her headaches today, and the whole palace whispers.",
    left: { grace: "+s" },
    right: { grace: "-s" }
  },
  {
    id: "tw_new_favorite",
    fits: ["queen", "favor", "rivals"],
    when: { meters: { grace: { min: 50 } } },
    weight: 8,
    text: "A new young face has been sitting at the Queen's elbow all week.",
    left: { grace: "+s" },
    right: { grace: "-s" }
  },
  {
    id: "tw_her_birthday",
    fits: ["queen", "household", "masque"],
    weight: 6,
    text: "It's three days to the Queen's birthday, and everyone is on their best behavior.",
    left: { grace: "+s" },
    right: { grace: "-s" }
  },
  {
    id: "tw_bad_news_from_morrow",
    fits: ["morrow", "queen", "kingdom"],
    weight: 8,
    text: "A rider came in from the river at dawn, and the Queen hasn't smiled since.",
    left: { grace: "+s" },
    right: { grace: "-s" }
  },
  {
    id: "tw_watched_by_vell",
    fits: ["council", "household", "favor"],
    when: { cast: { vell: { status: "active" } } },
    weight: 8,
    text: "Vell is standing by the window with his hands behind his back, listening.",
    left: { grace: "+s" },
    right: { grace: "-s" }
  },

  // ---- Money ----
  {
    id: "tw_tailors_bill",
    fits: ["money", "masque", "name"],
    weight: 8,
    text: "Your tailor's bill arrived this morning, on a second sheet of paper.",
    left: { purse: "+s" },
    right: { purse: "-s" }
  },
  {
    id: "tw_quarter_day",
    fits: ["money", "fenn", "household"],
    weight: 8,
    text: "It's quarter day, and every creditor in the city knows where you live.",
    left: { purse: "+s" },
    right: { purse: "-s" }
  },
  {
    id: "tw_fenn_in_the_gallery",
    fits: ["money", "fenn", "rivals"],
    when: { meters: { purse: { max: 50 } } },
    weight: 8,
    text: "Fenn is in the gallery today, smiling at people he holds paper on.",
    left: { purse: "+s" },
    right: { purse: "-s" }
  },
  {
    id: "tw_card_losses",
    fits: ["money", "allies", "supper"],
    weight: 6,
    text: "You lost more at cards last night than you've told anyone.",
    left: { purse: "+s" },
    right: { purse: "-s" }
  },
  {
    id: "tw_rents_late",
    fits: ["money", "home", "family"],
    weight: 6,
    text: "The rents from home are late again, and the letter says the harvest was poor.",
    left: { purse: "+s" },
    right: { purse: "-s" }
  },

  // ---- Friends ----
  {
    id: "tw_quarrel",
    fits: ["allies", "rivals", "honor"],
    weight: 8,
    text: "Two of your friends aren't speaking, and both expect you to take a side.",
    left: { allies: "+s" },
    right: { allies: "-s" }
  },
  {
    id: "tw_left_off_the_list",
    fits: ["allies", "supper", "masque"],
    weight: 8,
    text: "You weren't asked to the Corbets' supper last night, and everyone knows it.",
    left: { allies: "+s" },
    right: { allies: "-s" }
  },
  {
    id: "tw_owed_a_letter",
    fits: ["allies", "letters", "home"],
    weight: 6,
    text: "Three friends are owed letters from you, and one has stopped waiting.",
    left: { allies: "+s" },
    right: { allies: "-s" }
  },
  {
    id: "tw_rival_rising",
    fits: ["rivals", "allies", "council"],
    when: { rank: { min: "courtier" } },
    weight: 8,
    text: "A rival of yours was given a better seat at supper, and your friends noticed.",
    left: { allies: "+s" },
    right: { allies: "-s" }
  },
  {
    id: "tw_the_assembly_sits",
    fits: ["kingdom", "queen", "money"],
    weight: 6,
    text: "The Assembly is sitting this month, and every lord in it is counting votes.",
    left: { allies: "+s" },
    right: { allies: "-s" }
  },

  // ---- Talk ----
  {
    id: "tw_pells_new_song",
    fits: ["pell", "name", "masque"],
    weight: 8,
    text: "Pell has a new song this week, and nobody knows yet who it's about.",
    left: { repute: "+s" },
    right: { repute: "-s" }
  },
  {
    id: "tw_ballad_sellers",
    fits: ["name", "kingdom", "letters"],
    when: { meters: { repute: { min: 40 } } },
    weight: 6,
    text: "The ballad sellers are out by the river stairs, and they sell to anyone.",
    left: { repute: "+s" },
    right: { repute: "-s" }
  },
  {
    id: "tw_servants_talk",
    fits: ["servants", "household", "home"],
    weight: 8,
    text: "Your valet was seen drinking with the Morrow embassy's coachman again.",
    left: { repute: "+s" },
    right: { repute: "-s" }
  },
  {
    id: "tw_sermon",
    fits: ["chapel", "name", "morrow"],
    weight: 6,
    text: "Bishop Crane preached on pride last Sunday, and looked at your pew twice.",
    left: { repute: "+s" },
    right: { repute: "-s" }
  },
  {
    id: "tw_an_old_story",
    fits: ["name", "rivals", "family"],
    weight: 6,
    text: "Someone at court has dug up an old story about your family, and is telling it.",
    left: { repute: "+s" },
    right: { repute: "-s" }
  },

  // ---- The Guard and the river ----
  {
    id: "tw_varga_doubled_the_guard",
    fits: ["varga", "household", "kingdom"],
    weight: 6,
    text: "Captain Varga has doubled the guard on the stairs, and won't say why.",
    left: { grace: "+s" },
    right: { grace: "-s" }
  },
  {
    id: "tw_morrow_ships",
    fits: ["morrow", "kingdom", "money"],
    weight: 6,
    text: "Two Morrow ships came up the river on the morning tide and haven't unloaded.",
    left: { purse: "+s" },
    right: { purse: "-s" }
  },
  {
    id: "tw_fever_in_town",
    fits: ["medicine", "home", "kingdom"],
    weight: 6,
    text: "There's a fever in the town, and half the court has gone to the country.",
    left: { allies: "+s" },
    right: { allies: "-s" }
  },
  {
    id: "tw_the_fish_again",
    fits: ["supper", "poison", "household"],
    weight: 6,
    text: "The fish was sent back from the high table last night, untouched.",
    left: { repute: "+s" },
    right: { repute: "-s" }
  }
]);
