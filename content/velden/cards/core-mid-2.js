// More core cards for the middle of the ladder: Head of Section and Station Chief.
// Officers who need you, networks that need feeding, and the capital that needs answers.
Game.pack("velden").cards([

  {
    id: "mid_the_burnt_officer",
    title: "Burnt Out",
    tags: ["service", "home"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "officer",
    slots: { officer: { person: "officer" }, east: { pool: "east" } },
    background: "bg.office",
    text: "{officer} has run the network on {east} for [[six|eight|nine]] years and has started [[drinking at lunch|shaking|forgetting names]]. Pulling {officer.him} out loses the network's trust. Leaving {officer.him} in risks the network.",
    left: {
      label: "Bring {officer.first} home.",
      meters: { assets: "-m", trust: "+s" },
      result: "{officer.first} cries in your office, once, and then thanks you. Two of {officer.his} sources refuse to meet anyone else."
    },
    right: {
      label: "Leave {officer.first} in place.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s" },
      result: "{officer.first} holds on through the winter. In March {officer.he} leaves a briefcase on a tram, and it's handed in."
    }
  },
  {
    id: "mid_the_two_sources",
    title: "Two Stories",
    tags: ["sources", "registry"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "Two of your sources report on {secret}, and they [[disagree|contradict each other|don't match]] on [[the date|every number|one name]]. Backing one burns the other. Sending both up makes the station look confused.",
    left: {
      label: "Send both reports up.",
      meters: { reputation: "-s", trust: "+m", assets: "-s" },
      result: "The capital writes back asking which one you believe. You write back that you don't know, which is true and unpopular."
    },
    right: {
      label: "Back the older source.",
      meters: { reputation: "+m", assets: "-m" },
      result: "You were right, as it happens. The younger source hears he wasn't believed and stops trying very hard."
    }
  },
  {
    id: "mid_the_overtime",
    title: "Overtime",
    tags: ["service", "capital"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "The watchers on {west} want overtime for [[the winter|nights|Sundays]], or they'll [[strike|work to rule|go slow]]. Paying it comes out of the source budget. Refusing means fewer eyes on the street.",
    left: {
      label: "Pay the overtime.",
      add: { style_quiet: 1 },
      meters: { assets: "-m", suspicion: "-m" },
      result: "The watchers stay out all winter. Three sources go unpaid in February and are not quiet about it."
    },
    right: {
      label: "Refuse and cut the shifts.",
      meters: { suspicion: "+s", assets: "+s" },
      result: "The streets go unwatched for whole days. In April you learn a Directorate team found that out first."
    }
  },
  {
    id: "mid_the_mistress",
    title: "The Second Flat",
    tags: ["service", "home"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "officer",
    slots: { officer: { person: "officer" }, west: { pool: "west" } },
    background: "bg.night",
    text: "{officer}, your best officer, keeps a second flat on {west}, and someone [[young|foreign|married]] visits [[Tuesdays|every night|on weekends]]. Asking about it may lose {officer.him}. Not asking leaves a door the East can use.",
    left: {
      label: "Leave it alone.",
      add: { style_generous: 1 },
      meters: { suspicion: "+m", trust: "+m", assets: "-s" },
      result: "You say nothing. In the autumn somebody else asks, in a photograph sent to {officer.first} in a plain envelope."
    },
    right: {
      label: "Ask {officer.first} straight out.",
      meters: { assets: "-m", suspicion: "-m" },
      result: "{officer.first} tells you everything, coldly, and asks for a transfer. The visitor turns out to be harmless. The transfer doesn't."
    }
  },
  {
    id: "mid_the_bank",
    title: "Accounts in Two Names",
    tags: ["registry", "capital"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { sum: { pool: "sum" } },
    background: "bg.ministry",
    text: "The station's cash for sources sits in a bank account under [[a dead clerk's|a false|an old cover]] name, and the bank wants to [[meet him|see his papers|close it]]. A new account takes {sum} and a month. Keeping it risks the bank.",
    left: {
      label: "Open a new account.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "It takes a month and a great deal of paperwork. Three sources are paid late and one of them counts the days."
    },
    right: {
      label: "Send someone to be him.",
      meters: { suspicion: "+s", assets: "+s" },
      result: "An officer with a borrowed passport charms the manager. The manager remembers his face, perfectly, for years."
    }
  },
  {
    id: "mid_the_ambassador",
    title: "The Ambassador",
    tags: ["capital", "service"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { cover: { pool: "cover" } },
    background: "bg.ministry",
    text: "The ambassador wants your officer posing as {cover} [[off his staff|out of the building|gone by May]]. He says the [[cover|lie|pretense]] embarrasses him. Agreeing loses a post. Refusing makes an enemy in the embassy.",
    left: {
      label: "Tell the ambassador no.",
      meters: { trust: "-m", assets: "+s" },
      result: "He says he understands. He also stops inviting you to anything, and mentions you, unkindly, in his reports home."
    },
    right: {
      label: "Find the officer a new cover.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "The officer moves to a shipping company, where nobody knows him. It takes a year to rebuild his contacts."
    }
  },
  {
    id: "mid_the_photographer_source",
    title: "Portraits",
    tags: ["sources", "east"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "src",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.street",
    text: "{src}, a portrait photographer on {east}, shoots every officer's [[wedding|passport|promotion]] photo, and keeps the [[negatives|prints|spares]]. Buying them is a fortune. Asking for a few at a time is slow and risky for {src.him}.",
    left: {
      label: "Buy a few at a time.",
      add: { style_hardball: 1 },
      meters: { assets: "+m", suspicion: "+s", trust: "+s" },
      result: "Faces come over in ones and twos for a year. Then {src.first} closes the studio and opens a dairy, without explaining."
    },
    right: {
      label: "Buy the whole archive.",
      meters: { assets: "+l", trust: "-m", suspicion: "+s" },
      result: "Nine boxes of faces. The registry needs two clerks for a year. Accounts needs a word with you about the price."
    }
  },
  {
    id: "mid_the_lie_detector",
    title: "The Machine",
    tags: ["service", "sources"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "src",
    slots: { src: { person: "source" }, spot: { pool: "spot" } },
    background: "bg.office",
    text: "Security wants {src} on the [[polygraph|lie machine|wires]] before you meet again at {spot}. {src.he|cap} is [[proud|nervous|old]] and may refuse. Insisting may lose {src.him}. Refusing Security means they test you instead.",
    left: {
      label: "Put {src.first} on the machine.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "{src.first} passes, and never quite forgives you. {src.his|cap} deliveries arrive on time and say exactly what was asked."
    },
    right: {
      label: "Vouch for {src.first} yourself.",
      meters: { trust: "-m", assets: "+s" },
      result: "Security accepts it, in writing, with your name at the bottom, in case anyone ever needs to know whose idea it was."
    }
  },
  {
    id: "mid_the_new_station",
    title: "The New Building",
    tags: ["service", "safehouse"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.office",
    text: "The station is moving to a new building on {west}, with [[thin walls|big windows|a shared lift]] and builders from [[a firm nobody knows|the East|a cousin's company]]. Sweeping it costs a month. Moving in now saves the month.",
    left: {
      label: "Sweep every room first.",
      add: { style_quiet: 1 },
      meters: { assets: "-m", suspicion: "-m" },
      result: "The sweepers find four microphones and a fifth that turns out to be a doorbell. The month is gone."
    },
    right: {
      label: "Move in on schedule.",
      meters: { suspicion: "+s", reputation: "+m", assets: "-s" },
      result: "Everything works. The coffee is better. The Directorate's transcripts of your meetings are, you suspect, very complete."
    }
  },
  {
    id: "mid_the_doctor",
    title: "The Doctor",
    tags: ["recruiting", "east"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "src",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.street",
    text: "{src}, a doctor on {east}, treats half the [[Directorate|ministry|border staff]] and wants [[medicine|a microscope|journals]] for {src.his} clinic. Supplying it is a crime there. Refusing closes the best door you've found.",
    left: {
      label: "Smuggle what {src.he} needs.",
      meters: { assets: "+m", suspicion: "+m" },
      result: "It all arrives in a tin of biscuits. {src.first} tells you which general has a weak heart, and when."
    },
    right: {
      label: "Refuse the request.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "{src.first} says {src.he} understands, and still nods to you in the street, and never says another useful word."
    }
  },
  {
    id: "mid_the_training",
    title: "The Course",
    tags: ["service", "capital"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.ministry",
    text: "The capital wants you to teach the new intake for [[a month|six weeks|a term]], away from {west}. It's [[an honor|a test|a rest]] and a promotion step. Going leaves your sources with a deputy. Refusing looks ungrateful.",
    left: {
      label: "Stay with the station.",
      meters: { reputation: "-m", assets: "+s" },
      result: "You stay. The course is taught by a rival, who tells the intake stories about you that are nearly true."
    },
    right: {
      label: "Go and teach the course.",
      meters: { reputation: "+m", assets: "-m" },
      result: "You teach twenty recruits to lose a tail. Back home, your deputy has lost two sources, gently, by accident."
    }
  },
  {
    id: "mid_the_wiretap",
    title: "The Tap",
    tags: ["tradecraft", "police"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "kovac",
    slots: { west: { pool: "west" } },
    background: "bg.street",
    text: "{kovac} offers to tap a Directorate courier's phone on {west}, [[off the books|as a favor|for a month]]. He'll want [[a favor|a name|the tapes]] back. Saying yes makes the police your partner. No keeps the courier silent.",
    left: {
      label: "Take {kovac}'s offer.",
      meters: { assets: "+m", trust: "-s" },
      cast: { kovac: { bond: 1 } },
      result: "The tapes are full of gossip and one real meeting. {kovac} asks, very politely, what you'd like to trade."
    },
    right: {
      label: "Say no to the tap.",
      add: { style_generous: 1 },
      meters: { assets: "-m", trust: "+m" },
      result: "{kovac} shrugs. A month later he taps the courier anyway, for himself, and sells you a transcript."
    }
  },
  {
    id: "mid_the_rival_section",
    title: "Poaching",
    tags: ["service", "sources"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "Another section is running your old source on {secret}, [[without asking|behind your back|badly]]. Complaining starts a [[feud|war|quarrel]] upstairs. Letting it go lets them take the credit, and the risks.",
    left: {
      label: "Let the other section have him.",
      meters: { reputation: "-m", trust: "+s" },
      result: "They run him for a year and take a medal for it. Then they burn him, and ask you what he was like."
    },
    right: {
      label: "Complain to the Chief.",
      meters: { reputation: "+m", trust: "-m" },
      result: "You get the source back, and the other section's head as an enemy for life. He has a long life ahead."
    }
  },
  {
    id: "mid_the_journalist_source",
    title: "Two Masters",
    tags: ["press", "sources"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "lotte",
    slots: { spot: { pool: "spot" } },
    background: "bg.cafe",
    text: "{lotte} has [[a source|a contact|a cousin]] in the Directorate's press office, and offers to share at {spot}, [[for a story|for credit|for access]]. Sharing gives her a hold on you. Saying no means she prints it alone.",
    left: {
      label: "Share the source with her.",
      meters: { assets: "+m", trust: "-s" },
      cast: { lotte: { bond: 1 } },
      result: "The source is excellent. {lotte} reminds you, kindly, every time you see her, whose idea it was."
    },
    right: {
      label: "Say no to {lotte}.",
      meters: { assets: "-m", reputation: "-m" },
      cast: { lotte: { bond: -1 } },
      result: "She prints it alone. It's good, and wrong in two places that matter, and the Directorate knows which two."
    }
  },
  {
    id: "mid_the_report_card",
    title: "Annual Report",
    tags: ["capital", "registry"],
    when: { rank: { min: "head_of_section", max: "station_chief" } },
    speaker: "narrator",
    slots: { secret: { pool: "secret" } },
    background: "bg.office",
    text: "The annual report goes to the capital on [[Monday|Friday|the first]]. This year's best item, {secret}, came from a source who [[may be|could be|is probably]] the Directorate's. Leading with it impresses. Leaving it out looks thin.",
    left: {
      label: "Leave the item out.",
      meters: { reputation: "-m", suspicion: "-s" },
      result: "The report is thin and honest. The capital calls it “careful,” and gives the larger budget to another station."
    },
    right: {
      label: "Lead the report with it.",
      meters: { reputation: "+m", trust: "-m" },
      result: "The capital loves it. A year later they ask, carefully, how sure you were about that source. You weren't."
    }
  }
]);
