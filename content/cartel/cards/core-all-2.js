// More core cards for any rank, including the ones that answer how you have been working:
// the style counters (style_violent, style_greedy, style_generous, style_quiet).
Game.pack("cartel").cards([

  {
    id: "all_the_reputation",
    title: "What They Say",
    tags: ["town"],
    when: { any: [ { count: { style_violent: { min: 3 } } }, { count: { style_greedy: { min: 3 } } },
                   { count: { style_generous: { min: 3 } } }, { count: { style_quiet: { min: 3 } } } ] },
    maxPerRun: 2,
    speaker: "narrator",
    background: "bg.street",
    text: [
      { when: { count: { style_violent: { min: 3 } } },
        say: "Children [[in Puerto Garza|on the coast|in your street]] have a game now, [[on the beach|in the schoolyard|in the plaza]], where one of them plays you. The one who plays you [[gets a stick|always wins|never talks]]. Their mothers [[call them in|stop the game|cross themselves]] when you walk past." },
      { when: { count: { style_greedy: { min: 3 } } },
        say: "[[In Puerto Garza|On the coast|In the market]] they say you could [[sell sand to the sea|charge the tide rent|count a sneeze]]. The shopkeepers [[hide the good stock|round down when you come in|close a little early]] when you're on the street." },
      { when: { count: { style_generous: { min: 3 } } },
        say: "[[In Puerto Garza|On the coast|In the market]] they say you [[paid for half the funerals this year|never let a family go hungry|bought the town its ambulance]]. Old women [[kiss your hand|bless you|light candles]] in the street. The Company has heard it." },
      "[[In Puerto Garza|On the coast|In the market]] they say you are the quiet one, the one [[nobody sees coming|who never raises a voice|who remembers everything]]. People lower their voices when you come in, [[not from fear|out of something like respect|to be safe]]."
    ],
    left: {
      label: "Change how you work.",
      meters: { fear: "-m", loyalty: "+s", heat: "-m" },
      result: "You change it, a little. People notice the change [[the way you notice weather|right away|slowly]]. They wait to see whether it lasts."
    },
    right: {
      label: "Let them talk.",
      meters: { fear: "+m", heat: "+m" },
      result: "They keep talking. Somebody [[writes a verse about it|tells a reporter|tells the federal police]], which is the same as talking, only longer."
    }
  },
  {
    id: "all_the_kidnapping",
    title: "Ransom",
    tags: ["rivals", "home"],
    when: { rank: { min: "runner" } },
    speaker: "narrator",
    slots: { sum: { pool: "sum", tags: ["mid"] } },
    background: "bg.home",
    text: "Somebody has taken your [[cousin|brother-in-law|godson]] off the street in [[La Salina|Boca Seca|Puerto Garza]], [[in daylight|outside the bakery|on the way to work]]. The call says {sum}, by Sunday. Nobody says who's calling. Everyone in your family is looking at you.",
    left: {
      label: "Pay the ransom.",
      meters: { product: "-l", fear: "-m", heat: "-m" },
      result: "You pay. Your [[cousin|brother-in-law|godson]] comes home thin, and quiet, and alive. The people who called now know you pay."
    },
    right: {
      label: "Hunt the kidnappers down.",
      meters: { fear: "+m", heat: "+m", product: "-s" },
      add: { style_violent: 1 },
      result: "You find them on Saturday, in a garage [[by the salt flats|behind a tire shop|outside El Ancla]]. Your family member comes home. The callers don't."
    }
  },
  {
    id: "all_the_lottery",
    title: "The Lottery",
    tags: ["money", "town"],
    speaker: "seller",
    slots: { seller: { person: "townie" } },
    background: "bg.street",
    text: "{seller} sells you a lottery ticket every [[week|Friday|Sunday]] outside the church. This week the ticket wins: [[forty|sixty|twenty]] thousand pesos. It's the only clean money you've ever had, and {seller.first} is telling the whole plaza.",
    left: {
      label: "Give it to the church.",
      meters: { product: "-s", fear: "-s", loyalty: "+s" },
      add: { style_generous: 1 },
      cast: { anselmo: { bond: 1 } },
      result: "{anselmo} uses it to fix [[the bell|the roof|the clinic's van]]. It's the first time he has thanked you without a sermon attached."
    },
    right: {
      label: "Use it to launder money.",
      meters: { product: "+m", heat: "+m" },
      add: { style_greedy: 1 },
      result: "You buy a dozen more winning tickets from a dozen lucky people, [[at a markup|for cash|before the draw is cold]]. An auditor up north notices you're very lucky."
    }
  },
  {
    id: "all_the_old_teacher",
    title: "Your Teacher",
    tags: ["home", "town"],
    speaker: "teacher",
    slots: { teacher: { person: "townie" } },
    background: "bg.street",
    text: "{teacher}, who taught you to read, stops you outside [[the market|the pharmacy|the church]]. {teacher.he|cap} is [[old now|using a cane|almost blind]]. {teacher.he|cap} says {teacher.he} always knew you were clever, and asks you, [[gently|loudly|in front of everyone]], what you did with it.",
    left: {
      label: "Tell {teacher.him} you drive trucks.",
      meters: { fear: "-s", loyalty: "+m", product: "+s" },
      result: "{teacher.first} nods, and pats your hand, and says {teacher.he} is glad. {teacher.he|cap} doesn't believe you. {teacher.he|cap} lets you have it anyway."
    },
    right: {
      label: "Walk away.",
      meters: { fear: "+s", product: "-s", loyalty: "-m" },
      result: "You walk away. {teacher.first} says your name once, behind you, [[the way {teacher.he} used to when you had the answer|very clearly|like a question]]."
    }
  },
  {
    id: "all_the_storm_season",
    title: "Storm Season",
    tags: ["loads", "town"],
    speaker: "narrator",
    slots: { boat: { pool: "boat" } },
    background: "bg.docks",
    text: "Storm season. The harbor master has closed the port for [[a week|ten days|two weeks]], and the {boat} is sitting at the dock with [[a full hold|a load under the ice|everything you own on it]]. The navy is also sitting at the dock, [[bored|playing cards|watching]].",
    left: {
      label: "Wait it out.",
      meters: { product: "-m", heat: "-s" },
      result: "You wait. The buyers wait. Everybody waits except the ice, which melts. You pay a fortune for more ice, which looks strange in a closed port."
    },
    right: {
      label: "Move it by truck.",
      meters: { product: "+m", heat: "+s", fear: "+s" },
      result: "You move it at night, [[in a fish truck|in an ambulance|in a hearse]], past the sailors on the dock. One of them is paying more attention than the others."
    }
  },
  {
    id: "all_the_lawyer",
    title: "Retainer",
    tags: ["law", "money"],
    when: { rank: { min: "runner" } },
    speaker: "lawyer",
    slots: { lawyer: { person: "townie" } },
    background: "bg.office",
    text: "{lawyer}, the best criminal lawyer [[on the coast|in the state|south of the capital]], offers to put you on retainer: [[two|three|five]] thousand a month, and {lawyer.he} answers the phone at any hour. {lawyer.he|cap} says most people call {lawyer.him} too late.",
    left: {
      label: "Turn the retainer down.",
      meters: { product: "+m", heat: "+s" },
      result: "You keep the money. {lawyer.first} gives you {lawyer.his} card anyway, [[for later|for when|for your mother]]."
    },
    right: {
      label: "Put {lawyer.him} on retainer.",
      meters: { product: "-m", heat: "-m" },
      set: ["cartel_has_lawyer"],
      result: "{lawyer.first} answers on the first ring at three in the morning to say {lawyer.he} is already on {lawyer.his} way. Nothing has happened yet. {lawyer.he|cap} just wanted you to see."
    }
  }
]);
