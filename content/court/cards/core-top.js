// Core cards for the top of the ladder: Privy Councillor and Lord Chancellor.
// The kingdom's money, Morrow's soldiers, the harvest, the Assembly, and the heir.
Game.pack("court").cards([

  {
    id: "top_the_war_chest",
    title: "Soldiers at the Ford",
    tags: ["morrow", "kingdom"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "varga",
    slots: { town: { pool: "town" } },
    background: "bg.council",
    text: "{varga} reports [[two thousand|three thousand|five thousand]] Morrow soldiers camped across the ford from {town}, for maneuvers. Raising the militia costs the treasury a fortune. Sending a letter of inquiry costs you nothing, unless they cross.",
    left: {
      label: "Raise the militia.",
      meters: { purse: "-m", allies: "+m" },
      cast: { varga: { bond: 1 } },
      result: "The militia marches, badly, and camps on its own side of the ford. Morrow's soldiers wave. Both camps go home in a month."
    },
    right: {
      label: "Send a polite letter.",
      meters: { repute: "-m", grace: "+s" },
      result: "{ambassador|cap} replies by return: maneuvers, entirely friendly. The soldiers stay all summer and buy up {town}'s beer."
    }
  },
  {
    id: "top_the_bad_harvest",
    title: "The Bad Harvest",
    tags: ["kingdom", "money"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.town",
    text: "The harvest has failed in the west, and bread in {town} costs [[three|four|five]] times what it did. Opening the royal granaries costs the Crown its reserve. Selling the grain to Morrow instead fills the treasury, and empties the west.",
    left: {
      label: "Open the royal granaries.",
      meters: { repute: "+s", purse: "-s" },
      result: "The bread carts roll west with the royal arms painted on them. The people cheer the Queen, and then they cheer you, louder."
    },
    right: {
      label: "Sell the grain to Morrow.",
      meters: { purse: "+l", repute: "-m" },
      add: { style_hardball: 1 },
      result: "The treasury is full for the first time in years. In {town}, a crowd burns a straw figure in a very good coat."
    }
  },
  {
    id: "top_the_coinage",
    title: "Clipping the Crown",
    tags: ["kingdom", "money"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "fenn",
    background: "bg.council",
    text: "{fenn} suggests the Crown pay its debts by minting new crowns with [[a tenth|a fifth|an eighth]] less silver. Nobody will notice for a year. Debasing the coin fills the treasury and robs everyone who saves. Refusing leaves the Crown in Fenn's debt.",
    left: {
      label: "Mint the lighter crowns.",
      meters: { purse: "+m", repute: "-m" },
      cast: { fenn: { bond: 1 } },
      result: "The debts are paid. A year later, a baker in the market weighs a new crown against an old one, in front of a crowd."
    },
    right: {
      label: "Keep the crown honest.",
      meters: { repute: "+s", purse: "-s" },
      result: "The coin stays good. The Crown's debts stay too. {fenn} raises his rate by a half, smiling exactly as before."
    }
  },
  {
    id: "top_the_lost_fleet",
    title: "The Admiral",
    tags: ["kingdom", "rivals"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "narrator",
    slots: { admiral: { person: "lord" } },
    background: "bg.river",
    text: "{admiral} lost [[four|six|three]] ships in a storm off Morrow, and the Assembly wants someone to blame. Blaming the admiral ruins an honest man. Defending him puts the blame on the council, and on you.",
    left: {
      label: "Let the admiral take it.",
      meters: { allies: "+m", repute: "-s" },
      add: { style_hardball: 1 },
      result: "{admiral.first} is stripped of rank and goes home. The Assembly is satisfied. Sailors in the port spit when your carriage passes."
    },
    right: {
      label: "Defend the admiral.",
      meters: { repute: "+m", allies: "-s" },
      result: "You speak for an hour about weather. {admiral.first} keeps his rank. The Assembly's anger has to go somewhere, and it comes to you."
    }
  },
  {
    id: "top_the_tax_strike",
    title: "The Northern Shires",
    tags: ["kingdom", "assembly"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "narrator",
    slots: { town: { pool: "town" }, lord: { person: "lord" } },
    background: "bg.council",
    text: "The shires around {town} refuse the window tax, led by {lord}. Sending the Guard costs blood and the Assembly's goodwill. Bargaining with {lord.first} costs the Queen's patience, and every shire is watching.",
    left: {
      label: "Send the Guard north.",
      meters: { grace: "+m", allies: "-s" },
      result: "{varga} collects the tax in a week, and two men are hanged. The Assembly debates it for a month, with your name in every speech."
    },
    right: {
      label: "Negotiate with {lord.first}.",
      meters: { allies: "+m", grace: "-s" },
      result: "You agree to halve the tax for the shire. Three other shires write to ask for the same terms, by the same post."
    }
  },
  {
    id: "top_the_swan_suppers",
    title: "Swan Every Night",
    tags: ["morrow", "household"],
    when: { flags: { has: ["court_false_menus"] }, since: { court_false_menus: { min: 4 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "ambassador",
    slots: { maid: { person: "servant" } },
    background: "bg.gallery",
    text: "{ambassador|cap} asks whether the Queen still eats swan [[every night|at every supper|so often]], and smiles. He knows the menus were false. Admitting it costs you {maid}'s safety. Insisting costs you swan, nightly, for a month.",
    left: {
      label: "Admit it, and laugh.",
      meters: { allies: "+m", grace: "-s" },
      cast: { ambassador: { bond: 1 } },
      result: "He laughs too, warmly. You both know where you stand now, which is somewhere friendly and very careful."
    },
    right: {
      label: "Serve swan for a month.",
      meters: { grace: "+m", purse: "-s" },
      result: "{queen|cap} eats swan for thirty nights and asks, on the thirty-first, whether there's a reason. You tell her. She laughs for a week."
    }
  },
  {
    id: "top_the_duelists_pardon",
    title: "The Pardon",
    tags: ["honor", "queen"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "mother",
    slots: { mother: { person: "lady" }, duelist: { person: "lord" } },
    background: "bg.throne",
    text: "{duelist} killed a man in a duel and will hang, and {mother}, his mother, kneels to you. Advising a pardon costs you the dead man's family. Letting it stand costs you every mother at court.",
    left: {
      label: "Advise a pardon.",
      meters: { allies: "+l", grace: "-m", repute: "-m" },
      result: "{queen|cap} pardons him. {duelist.first} goes abroad for a year. The dead man's brothers bow to you in the gallery, not deeply."
    },
    right: {
      label: "Let the sentence stand.",
      meters: { grace: "+l", allies: "-m" },
      add: { style_hardball: 1 },
      result: "He hangs on a gray morning. There are no duels at court for a year. {mother.first} wears black, and wears it near you."
    }
  },
  {
    id: "top_the_fever_ship",
    title: "The Fever Ship",
    tags: ["kingdom", "morrow"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "narrator",
    slots: { town: { pool: "town" } },
    background: "bg.river",
    text: "A Morrow ship has come into {town} with [[fever|spotted fever|ship fever]] aboard, and a cargo of wool merchants need. Closing the port costs the merchants a season and Morrow's goodwill. Letting it land risks the fever reaching the palace.",
    left: {
      label: "Close the port for forty days.",
      meters: { repute: "+m", purse: "-s" },
      result: "The ship rides at anchor for forty days. Six sailors die aboard. The fever never reaches the shore. Nobody thanks you."
    },
    right: {
      label: "Let the ship land.",
      meters: { purse: "+l", repute: "-l" },
      result: "The wool sells well. A month later the fever is in {town}, and the court moves to the country early, complaining about you."
    }
  },
  {
    id: "top_the_medal",
    title: "Your Profile",
    tags: ["name", "queen"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "narrator",
    slots: { engraver: { person: "merchant" } },
    background: "bg.town",
    text: "{engraver}, the Mint's engraver, has made a treaty medal with your profile on the back, [[smaller|wiser|younger]] than the Queen's on the front. Approving it makes your face famous. Refusing wastes a year's work.",
    left: {
      label: "Approve the medal.",
      meters: { repute: "+m", grace: "-m" },
      result: "Every lord wants one. {queen|cap} turns hers over twice, looks at your side longer than hers, and puts it in a drawer."
    },
    right: {
      label: "Have your face removed.",
      meters: { grace: "+l", purse: "-s" },
      result: "You pay {engraver.first} for the wasted work yourself. The medal has the Queen on both sides, which she likes very much."
    }
  },
  {
    id: "top_dissolve_the_assembly",
    title: "Dissolving the Assembly",
    tags: ["assembly", "queen"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "queen",
    background: "bg.throne",
    text: "{queen|cap} is tired of {assembly} and wants it sent home until next year, taxes or no taxes. Advising it pleases her and makes every lord in the Assembly your enemy. Advising against it costs you her good humor.",
    left: {
      label: "Advise dissolving it.",
      meters: { grace: "+m", allies: "-s" },
      result: "The lords go home, furious, to their estates, where they write to one another. Every letter mentions you."
    },
    right: {
      label: "Advise against it.",
      meters: { allies: "+m", grace: "-s" },
      result: "{queen|cap} keeps the Assembly sitting, and keeps you standing during the whole of the next council, for some reason."
    }
  },
  {
    id: "top_the_secret_clause",
    title: "The Secret Clause",
    tags: ["morrow", "kingdom"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "ambassador",
    slots: { estate: { pool: "estate" } },
    background: "bg.council",
    text: "{ambassador|cap} offers a trade treaty, with a secret clause giving Morrow the fishing rights off {estate}. The clause makes the treaty possible. Signing it costs you the fishermen if it leaks. Striking it costs you the treaty.",
    left: {
      label: "Sign it with the clause.",
      meters: { purse: "+m", repute: "-s" },
      cast: { ambassador: { bond: 1 } },
      set: ["court_secret_clause"],
      result: "Trade booms. The fishermen of {estate} find Morrow boats in their water and don't know why. Yet."
    },
    right: {
      label: "Strike the clause.",
      meters: { repute: "+s", purse: "-s" },
      result: "No clause, no treaty. {ambassador|cap} folds the papers very neatly and says he'll write home. He always does."
    }
  },
  {
    id: "top_the_clause_leaks",
    title: "The Fishermen",
    tags: ["morrow", "name"],
    when: { flags: { has: ["court_secret_clause"] }, since: { court_secret_clause: { min: 5 } } },
    weight: 60,
    maxPerRun: 1,
    speaker: "narrator",
    slots: { estate: { pool: "estate" } },
    background: "bg.river",
    text: "The secret clause is in the Courant: Morrow's boats fish off {estate} because you sold the water. Denying it costs you the truth if the treaty is printed next. Admitting it costs you the coast, and a crowd at the gate.",
    left: {
      label: "Deny the clause.",
      meters: { grace: "+s", repute: "-m" },
      result: "The Courant prints the treaty the next week, in full, with the clause underlined. The crowd at the gate brings fish. Old fish."
    },
    right: {
      label: "Admit it and explain.",
      meters: { repute: "+s", allies: "-m" },
      result: "You explain the trade figures to a crowd of fishermen. They listen politely and throw nothing. The Assembly is less polite."
    }
  },
  {
    id: "top_the_heirs_council",
    title: "The Heir's Lessons",
    tags: ["ansel", "council"],
    when: { rank: { min: "privy_councillor" } },
    speaker: "ansel",
    background: "bg.council",
    text: "{ansel} asks for a seat at the council table, to learn the trade he'll inherit. {queen|cap} isn't ready to share it. Backing him costs you her goodwill. Opposing him costs you the man who'll sign your pension one day.",
    left: {
      label: "Back the Prince's seat.",
      meters: { allies: "+l", grace: "-m" },
      result: "He gets a stool, not a chair, at the far end. He takes notes on everything. Most of the notes are about you."
    },
    right: {
      label: "Say he isn't ready.",
      meters: { grace: "+l", allies: "-m" },
      cast: { ansel: { bond: -1 } },
      result: "{queen|cap} agrees with you, aloud, with him in the room. {ansel} smiles at you on his way out, like a man memorizing a face."
    }
  },
  {
    id: "top_the_old_chancellors_papers",
    title: "The Old Man's Papers",
    tags: ["letters", "council"],
    when: { rank: "chancellor" },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.council",
    text: "In the Chancellor's desk you find {vell}'s old papers: a file on {secret}, and one on you. Burning them costs the best weapons in the kingdom. Keeping them makes you the one everyone fears, and the target.",
    left: {
      label: "Burn the old papers.",
      meters: { repute: "+s", allies: "-m" },
      cast: { vell: { bond: 1, remember: "kept_his_secret" } },
      result: "It takes all night. You read none of them, except the one on you, which is shorter than you hoped and more accurate."
    },
    right: {
      label: "Keep them in a locked box.",
      meters: { allies: "+m", repute: "-s" },
      add: { style_hardball: 1 },
      result: "Within a month, three lords who opposed you change their minds. Nobody says why. Everybody knows why."
    }
  }
]);
