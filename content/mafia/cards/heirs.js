// Heirs (DESIGN.md 14.11): an heir run is a Nephew or a Widow who inherits a Capo or better.
// The core cards here need the heir flag and talk about the last one by name, never by pronoun.
// The four scheduled cards are each heir origin's inherited debt and rival (origins.js).
Game.pack("mafia").cards([
  {
    id: "heir_the_old_crew",
    title: "The Old Crew",
    tags: ["crew"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.bar",
    text: "{last.first}'s old crew brings you a problem they could have solved in an afternoon: a bar owner two weeks late. They stand back to watch how you solve it. They solved it differently for {last.first}.",
    left: {
      label: "Break a window.",
      meters: { respect: "+m", heat: "+s" },
      result: "You break the window yourself. The crew nods. One of them says {last.first} used to break two."
    },
    right: {
      label: "Talk to the owner.",
      meters: { respect: "-s", heat: "-m" },
      result: "You sit with the owner over coffee and leave with the money and a refill. The crew says {last.first} would have broken a window."
    }
  },
  {
    id: "heir_the_deacon_counts",
    title: "Counted Once",
    tags: ["orders"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "deacon",
    background: "bg.linen",
    text: "{deacon|cap} watches you count the week's envelope at the linen company. You count it twice. “{last.first} counted it once,” he says, “and was never wrong.” He isn't smiling.",
    left: {
      label: "Snap back at him.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "“No,” {deacon} says. “Not yet.” He takes the envelope without counting it at all."
    },
    right: {
      label: "Count it a third time.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You count it a third time, out loud. He lets you finish. Then he says that careful is a good thing to be, in an accountant."
    }
  },
  {
    id: "heir_the_one_who_waited",
    title: "The One Who Waited",
    tags: ["rivals"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "rival",
    slots: { rival: { person: "wiseguy" } },
    background: "bg.booth",
    text: "{rival} waited eleven years for {last.name} to be gone, and was very patient about it. Now there's you. He buys you lunch to find out whether he has to start waiting again.",
    left: {
      label: "Let him pay. Be friendly.",
      meters: { cash: "+s", respect: "-m" },
      result: "You let him pay, and talk about the weather. He leaves thinking the wait will be short. You let him think it."
    },
    right: {
      label: "Warn him off.",
      meters: { respect: "+m", heat: "+s" },
      result: "He laughs, and pays, and tips very well. That evening a car parks across from your door and stays there."
    }
  },
  {
    id: "heir_the_old_tab",
    title: "The Old Tab",
    tags: ["money", "collections"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "owner",
    slots: { owner: { person: "civilian" } },
    background: "bg.booth",
    text: "{owner}, who runs the restaurant on Ferry Street, brings out a tab {last.name} ran up over nine years and never paid, because nobody asks. {owner.he|cap} isn't asking now. {owner.he|cap} is just showing you.",
    left: {
      label: "Refuse the old tab.",
      meters: { cash: "+s", loyalty: "-s" },
      result: "{owner.first} folds it up and puts it back in the drawer, where it will stay, next to a new one with your name on it."
    },
    right: {
      label: "Pay the old tab.",
      meters: { cash: "-m", respect: "+s" },
      result: "You pay it in full, with interest {owner.first} didn't ask for. The restaurant tells the whole street by dinner."
    }
  },
  {
    id: "heir_the_photograph",
    title: "The Photograph in the Office",
    tags: ["home", "rituals"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.office",
    text: "{last.name}'s photograph still hangs behind your desk, so everybody across from you looks at it instead of you. The old crew would take it hard if it came down. The new crew wonders why it hasn't.",
    left: {
      label: "Leave the photo up.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You leave it up. The old crew calls that respect. The new crew calls it something else, out of your hearing."
    },
    right: {
      label: "Take it down.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You take it down and put it in a drawer. By Monday everybody knows which drawer."
    }
  },
  {
    id: "heir_the_old_promise",
    title: "A Promise",
    tags: ["favors"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "asker",
    slots: { asker: { person: "townsman" } },
    background: "bg.street",
    text: "{asker} says {last.name} promised his son a job on the trucks, the spring before. The spring before is gone, and so is {last.first}. The son is outside in the car, waiting to hear.",
    left: {
      label: "Refuse the promise.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "{asker.first} goes back to the car. The son doesn't get out. People on the street remember which promises you keep."
    },
    right: {
      label: "Honor the promise.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "The son starts Monday. He's no good at the work, and he'll be loyal to you until he dies, which you suspect was the deal."
    }
  },
  {
    id: "heir_the_captains",
    title: "The Captains",
    tags: ["orders", "crew"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.booth",
    text: "The captains who stood behind {last.name} meet you in the back room, all at once, which is a message. {last.first} raised their envelopes every new year. They'd like to see whether the heir does too.",
    left: {
      label: "Make them wait. Raise nothing.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "You make them wait. They wait. By the end of the month you know which of them will wait longest, and which won't."
    },
    right: {
      label: "Raise their envelopes.",
      meters: { cash: "-m", loyalty: "+m" },
      result: "You raise every envelope. They thank you, and leave sure they can ask for more next year."
    }
  },
  {
    id: "heir_the_grave",
    title: "The Anniversary",
    tags: ["rituals", "home"],
    when: { flags: { has: ["heir"] }, last: { type: ["death"] }, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.church",
    text: "A year since {last.name} was buried. The family expects the heir at the grave at eight, in the good coat. The crew expects you at the club at nine. You can't be seen to choose.",
    left: {
      label: "Go to the club.",
      meters: { respect: "+m", loyalty: "-s" },
      result: "You toast {last.first} at the club with the crew. At the grave, the family looks at the empty space where you should be."
    },
    right: {
      label: "Go to the grave.",
      meters: { loyalty: "+m", respect: "-s" },
      result: "You stand at the grave in the good coat, and the family sees you there. At the club, they drink to {last.first} without you."
    }
  },
  {
    id: "heir_the_visiting_room",
    title: "Through the Glass",
    tags: ["law", "orders"],
    when: { flags: { has: ["heir"] }, last: { type: ["arrest"] }, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.precinct",
    text: "Visiting day. {last.name} sits behind the glass at Kiln County and gives you orders through a telephone that's certainly tapped. Who to trust, who to watch, who to hurt. A guard is pretending not to listen.",
    left: {
      label: "Hang up. Ignore the orders.",
      meters: { respect: "+m", loyalty: "-m" },
      result: "You hang up in the middle of a name. Behind the glass, {last.first} keeps talking for a while to nobody."
    },
    right: {
      label: "Follow the orders.",
      meters: { loyalty: "+m", heat: "+m" },
      result: "You do as you're told, all of it. The crew is relieved. So is the guard, who has been taking notes."
    }
  },
  {
    id: "heir_the_detective",
    title: "The Detective",
    tags: ["law"],
    when: { flags: { has: ["heir"] }, last: { type: ["arrest"] }, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "cop",
    slots: { cop: { person: "townsman" } },
    background: "bg.street",
    text: "{cop} is the detective who put {last.name} away, and he'd like you to know he hasn't retired. He stands on the corner outside the bakery every morning, drinking coffee, looking at you.",
    left: {
      label: "Stare back.",
      meters: { respect: "+s", heat: "+m" },
      result: "You stand in the window and stare back every morning. It becomes a thing the street watches, like weather."
    },
    right: {
      label: "Bring him a coffee.",
      meters: { heat: "-m", respect: "-s" },
      result: "You bring him a coffee. He drinks it. He keeps coming, but he stops writing things down while you watch."
    }
  },
  {
    id: "heir_the_name_opens_doors",
    title: "The Name",
    tags: ["money"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.office",
    text: "The bank on Gantry Street extends you credit without a single question, because of {last.name}. The manager says it twice: what a loss, what a loss. He'd like to keep the account in the family.",
    left: {
      label: "Bank somewhere else.",
      meters: { cash: "-s", heat: "-s" },
      result: "You bank across the bridge, where nobody knew {last.first}. The manager on Gantry Street is offended, and tells people."
    },
    right: {
      label: "Take the credit.",
      meters: { cash: "+m", heat: "+s" },
      result: "You take it. The money is real. So is the file a federal examiner opens on the account in the spring."
    }
  },
  {
    id: "heir_the_ledger",
    title: "What Is Owed",
    tags: ["collections", "money"],
    when: { flags: { has: ["heir"] }, last: {}, turn: { max: 60 } },
    weight: 30,
    cooldown: 200,
    speaker: "narrator",
    background: "bg.home",
    text: "In a shoebox in {last.name}'s closet, a notebook: who owes what, going back fifteen years, in pencil. Some of the names are dead. Some of them are captains now. All of them are yours to collect.",
    left: {
      label: "Burn the notebook.",
      meters: { loyalty: "+m", cash: "-s" },
      result: "You burn it in the sink. The word goes around that the new one forgave the old debts. Every debtor in the city exhales."
    },
    right: {
      label: "Collect the old debts.",
      meters: { cash: "+m", loyalty: "-m" },
      result: "You collect, starting with the captains. They pay. They also start talking to each other about you, a lot."
    }
  },
  {
    id: "nephew_heir_the_debt",
    kind: "scheduled",
    title: "The Family's Word",
    tags: ["favors", "money"],
    when: { last: {} },
    speaker: "deacon",
    background: "bg.linen",
    warning: "{renzo} says a man from across the bridge has been asking the Deacon about an old promise.",
    text: "{deacon|cap} tells you, very quietly, that {last.name} gave the family's word to a man across the bridge: twenty thousand, by Christmas. {last.first} is gone. The family's word is still out. It's yours now.",
    left: {
      label: "Pay the debt.",
      meters: { cash: "-l", loyalty: "+m" },
      result: "You pay it, all of it, by Christmas. {deacon|cap} kisses you on both cheeks in front of the captains. Your bank account takes longer to recover."
    },
    right: {
      label: "Refuse the debt.",
      meters: { cash: "+s", respect: "-m" },
      result: "{deacon|cap} says nothing for a long time. Across the bridge they say the family's word is worth less this year. They say your name when they say it."
    }
  },
  {
    id: "nephew_heir_the_rival",
    kind: "scheduled",
    title: "Waiting Across the Bridge",
    tags: ["rivals"],
    when: { last: {} },
    speaker: "tramontana",
    background: "bg.bar",
    warning: "{renzo} says Handshakes has been telling people the bridge goes both ways now.",
    text: "{tramontana} kept his crew across the bridge all the years {last.name} held this side, and shook hands every Christmas. Now he sends his boys to drink in your bars. He wants to see what the nephew does about it.",
    left: {
      label: "Send them home.",
      meters: { respect: "+m", heat: "+m" },
      result: "You send his boys home with their tabs unpaid and their noses rearranged. {tramontana} calls to say no hard feelings. He has some."
    },
    right: {
      label: "Buy them a round.",
      meters: { loyalty: "+s", respect: "-m" },
      result: "You buy them a round. They drink it and stay. By spring there are more of them, and fewer of yours."
    }
  },
  {
    id: "widow_heir_the_debt",
    kind: "scheduled",
    title: "The Union Loan",
    tags: ["money", "collections"],
    when: { last: {} },
    speaker: "dunleavy",
    background: "bg.docks",
    warning: "{renzo} says Mrs. Dunleavy has been asking who holds the trucks now.",
    text: "{dunleavy} brings a note to the yard. The Local lent {last.name} the money that bought the trucks, years before Vic ever drove one. The trucks are yours now. So, she says gently, is the note.",
    left: {
      label: "Pay the Local.",
      meters: { cash: "-l", respect: "+m" },
      result: "You pay the note in full. {dunleavy} tears it up in front of the drivers. The drivers start calling them your trucks."
    },
    right: {
      label: "Refuse the note.",
      meters: { cash: "+s", loyalty: "-m" },
      result: "{dunleavy} folds the note and puts it back in her purse. The Local's drivers start finding reasons to be late."
    }
  },
  {
    id: "widow_heir_the_rival",
    kind: "scheduled",
    title: "Another Fleet",
    tags: ["rivals", "money"],
    when: { last: {} },
    speaker: "rival",
    slots: { rival: { person: "wiseguy" } },
    background: "bg.street",
    warning: "{renzo} says somebody has been buying trucks, and painting them a color you know.",
    text: "{rival} ran trucks against {last.name} for years and lost every route. Now he has six new trucks in the old company colors. He thinks the widow won't notice. Everybody else has.",
    left: {
      label: "Buy his trucks.",
      meters: { cash: "-m", respect: "+m" },
      result: "You buy all six at his price and repaint them. {rival.first} takes the money and a long vacation."
    },
    right: {
      label: "Burn his trucks.",
      meters: { respect: "+m", heat: "+m" },
      result: "Six trucks burn in one night in a lot off Gantry Street. {rival.first} gets the message, and so does the fire marshal."
    }
  }
]);
