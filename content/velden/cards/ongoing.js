// Ongoing effects (DESIGN.md 14.16): choices that start something that runs every
// season, and the later cards that stop them. Each effect is named on its result
// line, ticks beside its meters, and sits in the Ledger's Running list.
// Starters come once a life. A stop card comes only while its effect runs.
Game.pack("velden").cards([

  // ---- The safe flat: a base for the network that the street slowly notices ----
  {
    id: "ong_the_safe_flat",
    title: "A Flat on the Second Floor",
    tags: ["safehouse", "sources"],
    when: { rank: { min: "case_officer", max: "head_of_section" } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { west: { pool: "west" } },
    background: "bg.flat",
    text: "A flat on {west} is free: [[two rooms|three rooms|a room and a kitchen]], a back stair, and a landlady who [[doesn't ask|asks nothing|is very deaf]]. Taking it gives your sources somewhere to meet. Every meeting there is one more face the street can count.",
    left: {
      label: "Rent the flat.",
      meters: { assets: "+l", trust: "-s" },
      ongoing: { id: "safe_flat", label: "The safe flat", per: { suspicion: 1 }, seasons: 10 },
      result: "The safe flat on {west} opens on a Tuesday. By Friday the woman across the landing knows how many cups you wash."
    },
    right: {
      label: "Keep meeting in parks.",
      meters: { assets: "-m", suspicion: "-s" },
      result: "You meet in parks all winter. Two sources catch colds, and one decides the Service can't afford a roof."
    }
  },
  {
    id: "ong_stop_the_flat",
    title: "The Woman Across the Landing",
    tags: ["safehouse", "police"],
    when: { running: ["safe_flat"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.flat",
    text: "The woman across the landing from the safe flat has started [[counting|writing down|timing]] your visitors, and somebody has started visiting her. Giving up the flat costs your sources their meeting place. Keeping it costs [[more every month|a little more each week|a cover]].",
    left: {
      label: "Keep the flat.",
      meters: { suspicion: "+s", trust: "-s" },
      result: "You start bringing the sources up the back stair. The woman across the landing starts using the back stair too."
    },
    right: {
      label: "Give up the flat.",
      meters: { assets: "-s", suspicion: "-s" },
      stop: ["safe_flat"],
      result: "You hand back the keys and the landlady gives you a cake. The woman across the landing watches you carry it down the stairs."
    }
  },

  // ---- The widow's envelope: a dead source's family, paid every month ----
  {
    id: "ong_the_widow",
    title: "An Envelope Every Month",
    tags: ["sources", "east"],
    when: { rank: { min: "case_officer" }, turn: { min: 8 } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    slots: { src: { person: "source" }, east: { pool: "east" } },
    background: "bg.church",
    text: "{src} died in a Directorate prison, and {src.his} family on {east} has [[nothing|no pension|one room and a stove]]. The Service pays once. Paying every month keeps your word to {src.him}, out of the network's money.",
    left: {
      label: "Make the single payment.",
      meters: { reputation: "-m", assets: "+s" },
      result: "Accounts sends one sum, with a letter of thanks written by someone who never met {src.first}. You sign it anyway."
    },
    right: {
      label: "Pay every month.",
      meters: { reputation: "+m", trust: "+s" },
      ongoing: { id: "widow_envelope", label: "The family's envelope", per: { assets: -1 }, seasons: 12 },
      result: "An envelope goes over the wall at the start of each month. Somebody on the other side always signs for it, and it's never the same hand."
    }
  },
  {
    id: "ong_stop_the_envelope",
    title: "The Last Envelope",
    tags: ["sources", "east"],
    when: { running: ["widow_envelope"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.church",
    text: "The courier who carries the family's envelope says the eldest child has [[a job now|left school|married]] and the family is managing. Stopping now saves the network's money. Carrying on keeps a promise nobody at the Service [[remembers|knows about|wrote down]].",
    left: {
      label: "Keep sending it.",
      meters: { assets: "-s", reputation: "+s", suspicion: "+s" },
      result: "The envelopes keep going. Once, a drawing comes back with the receipt, of a house with a very large door."
    },
    right: {
      label: "Send a last envelope.",
      meters: { reputation: "-s", assets: "+s", trust: "-s" },
      stop: ["widow_envelope"],
      result: "The last envelope is twice the usual size. The receipt comes back signed in a child's careful hand."
    }
  },

  // ---- The tap: a colleague's telephone, listened to every week ----
  {
    id: "ong_the_tap",
    title: "Ashgrove's Telephone",
    tags: ["mole", "service"],
    when: { rank: { min: "head_of_section" }, cast: { ashgrove: { status: "active" } } },
    weight: 12, cooldown: 200,
    speaker: "narrator",
    background: "bg.office",
    text: "A technician owes you a favor and can put a tap on {ashgrove}'s home line by [[Friday|Monday|the weekend]]. If Ashgrove is the mole, you'll hear it. If he isn't, you'll hear his marriage, and if he finds the tap, [[he'll know whose|it ends you|you're the mole]].",
    left: {
      label: "Leave his line alone.",
      meters: { assets: "-s", trust: "+s", suspicion: "+s" },
      result: "You give the technician his favor back unused. He looks relieved, and tells you the tap was already there."
    },
    right: {
      label: "Tap the line.",
      meters: { assets: "+m", trust: "-s" },
      ongoing: { id: "ashgrove_tap", label: "The tap on Ashgrove", per: { trust: -1 }, seasons: 8 },
      result: "The tap on Ashgrove's line goes live that week. The first call you hear is him ordering flowers, for someone who isn't his wife."
    }
  },
  {
    id: "ong_stop_the_tap",
    title: "The Technician Is Nervous",
    tags: ["mole", "service"],
    when: { running: ["ashgrove_tap"] },
    weight: 30, cooldown: 8,
    speaker: "narrator",
    background: "bg.office",
    text: "The technician says {ashgrove} has had his house swept, [[twice|last week|on a Sunday]], and the second sweeper was good. Pulling the tap now might be in time. Leaving it in means hearing whatever Ashgrove says next, [[if he says it|on that line|to anyone]].",
    left: {
      label: "Leave the tap in.",
      meters: { suspicion: "+m", assets: "+s" },
      result: "The next call is Ashgrove, ringing his own number from a call box to hear the click. He listens to it for a long time."
    },
    right: {
      label: "Pull the tap tonight.",
      meters: { assets: "-m", trust: "+s" },
      stop: ["ashgrove_tap"],
      cast: { ashgrove: { remember: "watched_him" } },
      result: "The technician pulls it at two in the morning. At nine, {ashgrove} says good morning to you in the corridor, very warmly."
    }
  }
]);
