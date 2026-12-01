// More core cards for the Patrón: the Company, other companies, the people who want the chair.
// Restraint on the left where there is a restrained choice.
Game.pack("cartel").cards([

  {
    id: "top_the_war_council",
    title: "The Coast Road",
    tags: ["rivals", "orders"],
    when: { rank: "patron" },
    speaker: "tailor",
    background: "bg.road",
    text: "{tailor} has put [[forty|sixty|a hundred]] men on the coast road between [[La Salina|Tres Palmas|El Ancla]] and the bridge. Your trucks [[turn back at|are stopped at|are burned at]] his checkpoints. Your [[plaza bosses|men|captains]] want to know [[by Friday|tonight|before the Partners do]] whether the Company is at war.",
    left: {
      label: "Send the priest to negotiate.",
      meters: { fear: "-m", product: "-m", heat: "-s" },
      result: "{anselmo} drives up the coast road [[alone|in his old car|with a basket of bread]] and comes back with terms. They're bad terms. Nobody dies this month."
    },
    right: {
      label: "Go to war for the road.",
      meters: { fear: "+m", heat: "+s", product: "+m" },
      add: { style_violent: 1 },
      result: "The road is clear in [[three days|a week|four nights]]. The navy closes it for a month to count the trucks that burned."
    }
  },
  {
    id: "top_the_son",
    title: "The Heir",
    tags: ["home", "crew"],
    when: { rank: "patron" },
    speaker: "narrator",
    background: "bg.ranch",
    text: "Your [[eldest|youngest|only]] child is [[home|back]] from a university up north, with [[an accent|a degree in economics|a fiancé you've never met]], and wants to know [[what the family business is|what the family does|where the money comes from]]. [[Everyone at the ranch is|The whole table is|The whole ranch is]] waiting to hear what you say.",
    left: {
      label: "Keep them out of it.",
      meters: { loyalty: "-m", fear: "-s", heat: "-m" },
      result: "They go back north, angry. They write every [[month|Sunday|Christmas]]. They'll never inherit anything you have, and that's the point."
    },
    right: {
      label: "Show them the books.",
      meters: { loyalty: "+m", heat: "+m" },
      result: "They read the books in one night and ask very good questions. By the end of the year the Partners are asking about them."
    }
  },
  {
    id: "top_the_tunnel",
    title: "The Tunnel",
    tags: ["loads", "orders"],
    when: { rank: "patron" },
    speaker: "engineer",
    slots: { engineer: { person: "townie" }, sum: { pool: "sum", tags: ["big"] } },
    background: "bg.office",
    text: "{engineer}, a mining engineer [[from the mountains|with a gold tooth|who never takes off a hard hat]], has a plan for a tunnel under the free port. It will cost {sum} and [[a year|eighteen months|two years]]. Nobody on the coast has ever done it.",
    left: {
      label: "Keep using the boats.",
      meters: { product: "-s", fear: "-s", loyalty: "+s" },
      result: "{engineer.first} sells the plan to the Tailor. His tunnel floods in [[the first rains|its second month|a hurricane]]. You send {engineer.him} a fruit basket."
    },
    right: {
      label: "Pay for the tunnel.",
      meters: { product: "-l", heat: "+s", fear: "+m" },
      result: "The tunnel opens on [[a Sunday|Easter morning|the day of the town saint]]. The first load goes through in four minutes. The Partners send a cake."
    }
  },
  {
    id: "top_the_american_offer",
    title: "Cooperation",
    tags: ["law"],
    when: { rank: "patron" },
    speaker: "lawyer",
    slots: { lawyer: { person: "american" } },
    background: "bg.office",
    text: "{lawyer}, a lawyer from up north [[in a seersucker suit|with a briefcase full of nothing|who smiles like a dentist]], says the Americans would consider [[a deal|an arrangement|a conversation]]: the Tailor's whole company, in exchange for leaving yours alone for [[five years|a while|ten years]].",
    left: {
      label: "Send the lawyer home.",
      meters: { loyalty: "+m", heat: "+s" },
      result: "You send {lawyer.first} home with a bottle of mezcal and nothing else. The Partners hear you were offered it, and that you said no."
    },
    right: {
      label: "Give them the Tailor.",
      meters: { heat: "-l", loyalty: "-m", fear: "+s" },
      add: { style_quiet: 1 },
      result: "The Tailor's men are arrested [[at dawn|at a wedding|in his ranch]], all of them, in one morning. The Tailor isn't among them. He knows who gave them."
    }
  },
  {
    id: "top_the_bishop",
    title: "The Bishop",
    tags: ["town", "rituals"],
    when: { rank: "patron" },
    speaker: "anselmo",
    background: "bg.church",
    text: "The bishop is [[coming to|visiting|on his way to]] Puerto Garza [[for the feast of the Virgin|to bless the new church|for the first time in twenty years]]. {anselmo} says the bishop has asked, [[privately|in a letter|through his secretary]], whether the Company will [[be in the front pew|sit in front|be sitting up front]]. {anselmo} [[hopes not|would rather not|prays not]].",
    left: {
      label: "Watch from the back.",
      meters: { fear: "-m", heat: "-m" },
      result: "You stand at the back by the door, like a man waiting for a bus. The bishop preaches about the poor. He looks at you once, briefly."
    },
    right: {
      label: "Take the front pew.",
      meters: { fear: "+m", heat: "+m", loyalty: "+s" },
      result: "You sit in the front pew. The bishop blesses the town, the boats, the children, and very carefully not you."
    }
  },
  {
    id: "top_the_cousin_company",
    title: "Family Business",
    tags: ["rivals", "money"],
    when: { rank: "patron" },
    speaker: "partners",
    background: "bg.ranch",
    text: "One of the [[five|four]] families of the Partners has started moving its own loads [[through the Tailor's port|on its own boats|north by air]], and [[keeping the difference|keeping the profit|not mentioning it]]. The other families have [[noticed|noticed, too|all noticed]]. They want to see [[how you notice|what you do about it|whether you notice]].",
    left: {
      label: "Bring it up at dinner.",
      meters: { fear: "-m", loyalty: "+m", heat: "-m" },
      result: "You raise it over [[dessert|coffee|the second bottle]]. The family apologizes and pays back half. The other half is the price of a quiet table."
    },
    right: {
      label: "Burn the family's boats.",
      meters: { fear: "+m", loyalty: "-m", heat: "+m" },
      add: { style_violent: 1 },
      result: "The family's boats burn at their moorings [[on a Sunday|during Mass|at noon]]. The other families send you very warm Christmas cards."
    }
  },
  {
    id: "top_the_documentary",
    title: "The Documentary",
    tags: ["law", "town"],
    when: { rank: "patron" },
    speaker: "narrator",
    background: "bg.street",
    text: "A [[film crew|camera crew]] from [[Europe|the capital|a television network up north]] is in Puerto Garza [[making a documentary|shooting a film|filming]] about [[the coast|the war on drugs|the fishermen]]. They've been [[interviewing your neighbors|filming the ranch gate|asking for you by name]].",
    left: {
      label: "Let them film the town.",
      meters: { fear: "-m", heat: "+s" },
      result: "They film the beach, the church, and the old men at the fish market. The documentary wins a prize. Nobody in it says your name."
    },
    right: {
      label: "Give them an interview.",
      meters: { fear: "+m", heat: "+l", loyalty: "-s" },
      result: "You talk about the schools you built and the roads you paved. It airs in [[eleven|nine|fourteen]] countries. Your face is clearer than you expected."
    }
  },
  {
    id: "top_the_old_friend",
    title: "An Old Friend",
    tags: ["crew", "favors"],
    when: { rank: "patron" },
    speaker: "tavo",
    background: "bg.ranch",
    text: "{tavo} is [[old now|sick now|tired]], and has asked [[to see you|for you|to see you alone]]. [[He was your first boss.|He gave you your first job.|He was your first boss, once.]] He wants [[a house in the mountains|his grandson in a good school|to retire, and live]]. He knows more about you than [[anyone alive|your mother|your priest]].",
    left: {
      label: "Give him what he asks.",
      meters: { product: "-m", loyalty: "+m", heat: "-s" },
      cast: { tavo: { bond: 1 } },
      result: "{tavo} retires to a house with a view of [[nothing in particular|the mountains|a lake]]. He sends you a photo every Christmas, standing in front of it."
    },
    right: {
      label: "Ask what he has told people.",
      meters: { fear: "+s", loyalty: "-m", product: "+m" },
      cast: { tavo: { bond: -1 } },
      result: "“Nothing,” {tavo} says, and he's hurt that you asked. You believe him. You have him watched anyway."
    }
  }
]);
