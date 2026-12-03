// Intro cards: two per origin, shown in order at the start of a career.
// The first shows where you stand. The second is the first real decision,
// and it plants the first thing that comes back later.
Game.pack("cityhall").cards([

  // ---- The Volunteer ----
  {
    id: "intro_volunteer_1",
    title: "The Clipboard",
    kind: "intro",
    tags: ["precinct"],
    speaker: "teddy",
    background: "bg.club",
    text: [
      { when: { last: {} },
        say: "{teddy} hands you a clipboard and a list of four hundred doors in the Ninth Ward. The last kid who carried it was {last.name}. “Every door, twice.” Asking what the Club stands for costs Club favor. The button costs votes." },
      "{teddy} hands you a clipboard, a list of four hundred doors in the Ninth Ward, and a button with the Mayor's face on it. “Every door, twice.” Asking what the Club stands for costs Club favor. The button costs votes."
    ],
    left: {
      label: "Ask what the Club stands for.",
      meters: { approval: "+m", party: "-s" },
      result: "{teddy} thinks about it. “Streetlights,” he says. “Jobs. Turkeys at Christmas.” Then he looks down at your shoes, and sighs."
    },
    right: {
      label: "Put on the button.",
      meters: { party: "+m", approval: "-s" },
      result: "He straightens it for you. “Good,” he says. “The ones who ask what we stand for usually end up standing somewhere else by June.”"
    }
  },
  {
    id: "intro_volunteer_2",
    title: "Mrs. Kowal",
    kind: "intro",
    tags: ["precinct", "favors"],
    speaker: "kowal",
    background: "bg.street",
    text: "The first door is {kowal}'s: eighty-one, voted since the war. She wants her corner streetlight fixed, and to know if you come back. Promising the light [[costs money|costs cash|costs you money]]. Promising to ask [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Promise her the light.",
      meters: { approval: "+m", chest: "-s" },
      set: ["kowal_promised"],
      result: "You write it down in front of her. She watches you write it. “I'll be here,” she says, which is both a fact and a warning."
    },
    right: {
      label: "Promise to ask about it.",
      meters: { party: "+s", approval: "-s" },
      result: "“Ask,” she says. “Everybody asks.” She takes a button anyway, for her late husband's coat, which still hangs by the door."
    }
  },

  // ---- The Shop Steward ----
  {
    id: "intro_steward_1",
    title: "The Garage",
    kind: "intro",
    tags: ["precinct", "club"],
    speaker: "teddy",
    background: "bg.precinct",
    text: "{teddy} waits by the bus garage time clock in a good coat. The Club wants the local's endorsement and talks like it's in his pocket. Making him ask the members [[costs Club favor|costs you Club favor|costs Club goodwill]]. Promising it [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Make him ask the members.",
      meters: { approval: "+m", party: "-s" },
      result: "{teddy} talks to the drivers for an hour in the break room. They ask him about overtime. He has never been asked so many questions in his life."
    },
    right: {
      label: "Promise him the endorsement.",
      meters: { party: "+m", approval: "-s" },
      result: "{teddy} shakes your hand by the time clock. Two drivers see it. By the end of the shift, the whole garage has an opinion."
    }
  },
  {
    id: "intro_steward_2",
    title: "A Grievance",
    kind: "intro",
    tags: ["home", "favors"],
    speaker: "june",
    background: "bg.home",
    text: "{june} heard about {teddy}, and about the driver fired Tuesday for being late while his wife is sick. “Which one tonight?” The driver [[costs money|costs cash|costs you money]]. The Club [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Fight for the driver.",
      meters: { approval: "+m", chest: "-s" },
      set: ["steward_fought"],
      result: "You win his job back at the hearing on Friday. He buys you a beer and tells you, twice, that he will never forget it."
    },
    right: {
      label: "Work on the Club.",
      meters: { party: "+m", approval: "-s" },
      result: "The driver loses the grievance. The Club wins the endorsement. {june} does the dishes without saying anything, which is loud."
    }
  },

  // ---- The Lawyer ----
  {
    id: "intro_lawyer_1",
    title: "Prescott and Vail",
    kind: "intro",
    tags: ["money", "club"],
    speaker: "narrator",
    background: "bg.office",
    text: "Prescott and Vail's managing partner sends lunch up to the forty-first floor. The firm will fund your campaign and never ask for anything, he smiles. Its money [[risks scandal|invites scandal|risks a scandal]]. Your own [[costs money|costs cash|costs you money]].",
    left: {
      label: "Take the firm's money.",
      meters: { chest: "+m", scandal: "+s" },
      result: "The checks arrive from forty partners, each one exactly the legal limit. It is very tidy. Everything at the firm is very tidy."
    },
    right: {
      label: "Raise your own money.",
      meters: { approval: "+s", chest: "-s" },
      result: "You raise it from the neighbors, twenty dollars at a time. The managing partner sends you a note. It says “Interesting.”"
    }
  },
  {
    id: "intro_lawyer_2",
    title: "Hourly",
    kind: "intro",
    tags: ["law", "favors"],
    speaker: "lindqvist",
    background: "bg.diner",
    text: "{lindqvist}, who taught you everything you know about billing, buys you breakfast to say congratulations. Then he mentions three clients who would like to meet the new precinct captain. He bills the breakfast to one of them.",
    left: {
      label: "Meet the clients.",
      meters: { chest: "+m", scandal: "+m" },
      set: ["lawyer_hired"],
      result: "The clients are charming. They all want one small thing each. {lindqvist} writes them down on a napkin, and keeps the napkin."
    },
    right: {
      label: "Pay for your own eggs.",
      meters: { party: "-s", approval: "+s" },
      result: "{lindqvist} laughs and lets you. He says you will learn. He says it kindly, which is how he says everything he bills for later."
    }
  },

  // ---- The Reporter ----
  {
    id: "intro_reporter_1",
    title: "Clips",
    kind: "intro",
    tags: ["press", "club"],
    speaker: "teddy",
    background: "bg.club",
    text: "{teddy} has a folder of your [[forty|fifty-three|sixty]] stories about the Club and reads one, slowly, about his brother-in-law's plow contract. Standing by them [[costs Club favor|costs you Club favor|costs Club goodwill]]. Recanting [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Say every word was true.",
      meters: { approval: "+m", party: "-m" },
      result: "“It was,” {teddy} says. “That's what made it rude.” He gives you the worst precinct in the ward, to see what you do with it."
    },
    right: {
      label: "Say you were wrong about him.",
      meters: { party: "+m", scandal: "-s", approval: "-s" },
      result: "He knows you are lying, and he likes it better than the truth. He gives you a clipboard and a button and a decent precinct."
    }
  },
  {
    id: "intro_reporter_2",
    title: "Off the Record",
    kind: "intro",
    tags: ["press"],
    speaker: "delia",
    background: "bg.newsroom",
    text: "{delia} has your old desk and asks, off the record, what the ward bosses say upstairs. You taught her that line. Telling her [[risks scandal|invites scandal|risks a scandal]]. Shutting her out costs a friend.",
    left: {
      label: "Tell her, off the record.",
      meters: { scandal: "+m", approval: "+s", party: "-s" },
      cast: { delia: { bond: 1, remember: "the_tip" } },
      result: "She uses it carefully, without your name. The Club still wonders who knew. You start sitting nearer the door at meetings."
    },
    right: {
      label: "Tell her you work there now.",
      meters: { party: "+m", scandal: "-s" },
      cast: { delia: { bond: -1 } },
      result: "“That was fast,” she says, and hangs up. The next Friday her story does not mention you at all, which is its own kind of story."
    }
    },

  // ---- The Reformer ----
  {
    id: "intro_reformer_1",
    title: "Above the Bakery",
    kind: "intro",
    tags: ["club"],
    speaker: "kubiak",
    background: "bg.club",
    text: "You beat the Club's man by [[six hundred|four hundred|nine hundred]] votes. {kubiak|cap} pours coffee upstairs: “Now, your committees.” His committee [[costs votes|costs you votes|costs some votes]]. Asking for budget [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Take the committee he offers.",
      meters: { party: "+m", approval: "-s" },
      result: "He gives you Parks, which meets on Thursdays and spends nothing. You thank him. He thanks you. The coffee is very good."
    },
    right: {
      label: "Ask for the budget committee.",
      meters: { approval: "+m", party: "-m" },
      result: "He laughs, kindly, the way you laugh at a child who asks to drive. You get Parks anyway. Everyone upstairs hears that you asked."
    }
  },
  {
    id: "intro_reformer_2",
    title: "The Other Reformer",
    kind: "intro",
    tags: ["rivals", "press"],
    speaker: "gloria",
    background: "bg.diner",
    text: "{gloria}, [[eight|nine|seven]] years fighting the Club alone, wants a joint ethics bill filed today, already written. Your name on it [[costs Club favor|costs you Club favor|costs Club goodwill]]. Waiting [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Put your name on it.",
      meters: { approval: "+m", party: "-m" },
      cast: { gloria: { bond: 1 } },
      set: ["reformer_allied"],
      result: "The bill dies in committee in eleven minutes. {gloria} frames the vote count and hangs it in her office. She puts your name first."
    },
    right: {
      label: "Say you need time to settle in.",
      meters: { party: "+s", chest: "+s", approval: "-s" },
      cast: { gloria: { bond: -1 } },
      result: "“Everybody needs time,” {gloria} says. “That's how they get you.” She files it alone. It dies in eleven minutes either way."
    }
  },

  // ---- The Pastor ----
  {
    id: "intro_pastor_1",
    title: "The Sunday Before",
    kind: "intro",
    tags: ["rituals", "precinct"],
    speaker: "teddy",
    background: "bg.church",
    text: "{teddy} sits in the [[third|second|fourth]] pew before elections and leaves an envelope in your handshake, for the leaking roof. Taking it [[risks scandal|invites scandal|risks a scandal]]. Handing it back [[costs Club favor|costs you Club favor|costs Club goodwill]].",
    left: {
      label: "Take it for the roof.",
      meters: { chest: "+m", party: "+s", scandal: "+s" },
      result: "The roof gets fixed by spring. The precinct votes the slate, every name, the way it always has. Nobody says these two things are related."
    },
    right: {
      label: "Hand the envelope back.",
      meters: { approval: "+s", party: "-m" },
      result: "{teddy} takes it back without a word and puts it in the collection plate instead, in front of everyone. It is a very large envelope."
    }
  },
  {
    id: "intro_pastor_2",
    title: "Mrs. Kowal's Pew",
    kind: "intro",
    tags: ["home", "precinct"],
    speaker: "kowal",
    background: "bg.church",
    text: "{kowal}, sixty years in one pew, asks whether a man of God should be a precinct captain, then when her streetlight gets fixed. Promising [[costs money|costs cash|costs you money]]. Deflecting [[costs votes|costs you votes|costs some votes]].",
    left: {
      label: "Promise the streetlight.",
      meters: { approval: "+m", chest: "-s" },
      cast: { kowal: { bond: 1, remember: "the_promise" } },
      set: ["kowal_promised"],
      result: "She says she will pray on it, and on you. She writes the date of your promise inside the cover of her hymnal."
    },
    right: {
      label: "Say God and the city are busy.",
      meters: { party: "+s", approval: "-s" },
      result: "She laughs, which surprises you both. “Then I will ask Him first,” she says. “He is faster.”"
    }
  }
]);
