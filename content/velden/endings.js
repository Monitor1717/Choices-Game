// Endings (DESIGN.md 24.2 and 24.6). The eight meter endings, the natural end, then
// two per origin. Text is a list of variants: conditional entries first, then the default.
// Names are written out here. Ending text does not use template tokens.
Game.pack("velden").endings([
  // ---- Meter endings ----
  {
    id: "desk_job",
    type: "betrayal",
    title: "Desk Job",
    art: "end.desk_job",
    text: [
      { when: { rank: "chief" },
        say: "Nothing has gone wrong in Velden for three years, and the Committee decides that means nothing is being done. They give the Service to a younger man with a plan. You get a room at the ministry, a title with Adviser in it, and a view of a car park." },
      { when: { rank: { max: "case_officer" } },
        say: "Your sources never say anything worth a cable, and the Directorate has never once had you followed. The Service brings you home to the capital and a desk in Personnel, where you check other people's expense claims until you retire." },
      "The other side has stopped watching you, and it could do nothing worse. The Service notices before you do. You're brought home to the capital, to a desk on the fourth floor, with a window that doesn't open and a job that doesn't matter."
    ],
    epitaph: "Never caught. Never needed."
  },
  {
    id: "blown",
    type: "arrest",
    title: "Blown",
    art: "end.blown",
    text: [
      { when: { rank: "chief" },
        say: "A Chief has no business crossing the wall, and you knew it, and you went anyway, for one meeting. The barrier at the checkpoint goes up for the car in front of you and comes down for yours. The room they take you to has no window." },
      { when: { rank: { max: "case_officer" } },
        say: "A guard at the crossing looks at your passport for a long time, then at you, then picks up a telephone. You've been watched for months. The room has a table, two chairs, and a lamp, and the questions start the next morning." },
      "The barrier lifts for the car in front of you and stays down for yours. Two men in raincoats open both doors at once. Everyone in Velden knew your face, it turns out, and now the Directorate has the rest of you."
    ],
    epitaph: "Seen once too often."
  },
  {
    id: "went_across",
    type: "death",
    title: "Went Across Yourself",
    art: "end.went_across",
    text: [
      { when: { rank: "chief" },
        say: "Every source you had is gone, and the Committee wants one more answer. So the Chief of the Service goes over the wall with a false passport and a bad cover story, like a beginner. There is no second meeting, and no body to send home." },
      { when: { rank: { max: "case_officer" } },
        say: "You have no sources left, and the drop on the other side still has to be cleared. You go across yourself one Thursday with a borrowed passport. The drop is cleared. You are not seen again on either side of the wall." },
      "Your network is gone, and somebody has to go across. You go yourself, on a Sunday, with a borrowed passport and a coat that's too warm. The Service lists you as missing. Then as presumed. Then not at all."
    ],
    epitaph: "Went over. Stayed over."
  },
  {
    id: "too_many_friends",
    type: "arrest",
    title: "Too Many Friends",
    art: "end.too_many_friends",
    text: [
      { when: { rank: "chief" },
        say: "The Service has never run so many sources, and every one of them reports to you. One of them was the Directorate's from the start. In a single night the police on both sides roll up the whole net, and the Committee asks you to explain it under oath." },
      { when: { rank: { max: "case_officer" } },
        say: "You run eleven sources, which is eight more than one officer can watch. One of them is theirs. One night in March the East arrests all eleven, and the West arrests you, for not noticing." },
      "Your network is the biggest in Velden, and the Directorate is very proud of the man inside it. In one night every name you ever recruited is picked up. In the morning your own side picks you up too."
    ],
    epitaph: "Knew everybody. That was the trouble."
  },
  {
    id: "the_canal",
    type: "death",
    title: "The Canal",
    art: "end.the_canal",
    text: [
      { when: { rank: "chief" },
        say: "The ministers stop taking your calls, and then your own deputies do. One January morning a police diver finds the Chief's car in the canal below the Weber Quay. The inquest takes twenty minutes. The word on the file is accident." },
      { when: { rank: { max: "case_officer" } },
        say: "Nobody at the station returns your calls, and nobody notices when you stop making them. In February they pull your car out of the canal by the brewery. The report is a page long. Most of it is about the car." },
      "Nobody returns your calls. Nobody asks where you are. One winter morning they find your car in the canal, upside down, with the headlights still on. The file says accident, and nobody who reads it argues."
    ],
    epitaph: "Accident, according to the file."
  },
  {
    id: "legend",
    type: "betrayal",
    title: "Legend",
    art: "end.legend",
    text: [
      { when: { rank: "chief" },
        say: "You are the most admired Chief the Service has ever had, and the mole hunters have always started with the most admired. Ashgrove's people open a file on you. The Committee reads it. You are retired on a Friday, with full honors, and a watcher." },
      { when: { rank: { max: "case_officer" } },
        say: "Every officer in the station tells your stories. That is exactly what a mole would want them to do. Counterintelligence takes your passport, your sources, and your desk, and they keep you in a house in the country for a very long summer." },
      "They tell your stories at every training course in the Service. Then counterintelligence asks why everything you touch turns out so well. Nobody that good, they decide, can be only ours. They take your keys on a Monday."
    ],
    epitaph: "Too good to be trusted."
  },
  {
    id: "the_interview",
    type: "betrayal",
    title: "The Interview",
    art: "end.the_interview",
    text: [
      { when: { rank: "chief" },
        say: "The Committee doesn't believe its own Chief anymore. Six months in a country house, answering the same questions from a polite man with a tape recorder. Then a pension, a cottage, and a car parked at the end of your lane." },
      { when: { rank: { max: "case_officer" } },
        say: "Your own side drives you to a house in the country and asks you the same forty questions every day for six months. They never say what they think you did. Then they give you a small pension and a smaller flat, and a man who watches it." },
      "Your own side takes you to a house in the country and asks questions for six months. You answer every one. It doesn't help. They retire you with a pension and a watcher, who waves at you on Sundays."
    ],
    epitaph: "Answered every question. Believed by no one."
  },
  {
    id: "the_sacrifice",
    type: "death",
    title: "The Sacrifice",
    art: "end.the_sacrifice",
    text: [
      { when: { rank: "chief" },
        say: "There is one meeting that has to happen, with the one man in the East who will only see the Chief. Everyone at the ministry trusts you completely, so nobody stops you going. The meeting happens. You don't come back from it." },
      { when: { rank: { max: "case_officer" } },
        say: "Vos needs someone she trusts absolutely for a crossing nobody comes back from. She trusts you absolutely. She tells you so, twice, and shakes your hand at the bridge, and watches you walk to the middle." },
      "They trust you completely, so you're the one they send. The mission is the kind that gets a star carved in the lobby wall and no name under it. The Service sends flowers, and a man to collect your files."
    ],
    epitaph: "Trusted with everything. Including that."
  },

  // ---- The natural end ----
  {
    id: "retired_to_the_coast",
    natural: true,
    type: "death",
    title: "Retired to the Coast",
    art: "end.retired_to_the_coast",
    text: [
      { when: { rank: "chief" },
        say: "You retire to a cottage on the coast with a pension, a garden, and a knighthood you never use. Sometimes a gray car follows you to the shops. You buy the driver a coffee, and he pretends not to know you." },
      "A pension, a cottage on the coast, and a garden that grows nothing but runner beans. Some mornings a car follows you to the shops and waits while you buy the paper. You never find out whose it is. You stop minding."
    ],
    epitaph: "Lived long enough to be followed for fun."
  },

  // ---- The Clerk ----
  {
    id: "the_vault",
    type: "betrayal",
    title: "The Vault",
    art: "end.the_vault",
    text: [
      "Nobody on either side ever thinks about you, so the Service sends you back where you started: the registry under the Weber Quay. You file other people's secrets for thirty years. One day a clerk files yours. It is very thin."
    ],
    epitaph: "Filed under: nothing to report."
  },
  {
    id: "the_carbon_copies",
    type: "arrest",
    title: "The Carbon Copies",
    art: "end.the_carbon_copies",
    text: [
      "The carbon copies you kept from the registry, for insurance, turn up in a raid on a flat in the East. Counterintelligence counts them in front of you. There are two hundred and six. You are tried in a closed court, and the sentence is not closed at all."
    ],
    epitaph: "Kept a copy of everything."
  },

  // ---- The Soldier ----
  {
    id: "back_to_the_regiment",
    type: "betrayal",
    title: "Back to the Regiment",
    art: "end.back_to_the_regiment",
    text: [
      "Your sources are gone, and the Service decides you were always better at standing guard than at running people. They send you back to the army with a handshake and a file nobody will read. The regiment gives you a desk facing the wall, with binoculars."
    ],
    epitaph: "Returned with thanks. Unopened."
  },
  {
    id: "blue_on_blue",
    type: "death",
    title: "Blue on Blue",
    art: "end.blue_on_blue",
    text: [
      "You bring the source out yourself, the army way, through the wire at night. The source makes it. A Western patrol, nervous and badly briefed, sees a shape on the wrong side of the line and does exactly what you'd have done at nineteen."
    ],
    epitaph: "Got the source out. Got the password wrong."
  },

  // ---- The Professor ----
  {
    id: "the_last_lecture",
    type: "betrayal",
    title: "The Last Lecture",
    art: "end.the_last_lecture",
    text: [
      "The Service stops sending you students, and then the university stops sending you students too. You give your last lecture to eleven people in a cold room. Nobody from the Service comes. Afterward a young man asks a very good question, and you don't recruit him."
    ],
    epitaph: "Taught everyone. Kept no one."
  },
  {
    id: "the_best_student",
    type: "arrest",
    title: "The Best Student",
    art: "end.the_best_student",
    text: [
      "Your best student, the one you recruited first and trusted most, was the Directorate's from the beginning. Every name you gave the Service came through that student. The police come to the lecture hall at nine. You are halfway through a sentence."
    ],
    epitaph: "Graded on the curve. Failed."
  },

  // ---- The Defector ----
  {
    id: "sent_back",
    type: "betrayal",
    title: "Sent Back",
    art: "end.sent_back",
    text: [
      "The Service never quite believed you, and in the end it doesn't have to. Your name goes into an exchange at dawn, on the bridge you crossed four years ago. A Directorate car waits at the far end with its engine running. Reinholt is in the back seat."
    ],
    epitaph: "Crossed the bridge twice. The second time, walking slower."
  },
  {
    id: "both_sides",
    type: "death",
    title: "Both Sides",
    art: "end.both_sides",
    text: [
      "You thought you'd been clever enough to keep a door open to both sides. So did both sides. One evening a man you trained sits down at the next table in Frieda's café, orders what you're drinking, and waits for you to finish it."
    ],
    epitaph: "Kept a foot on each side of the wall."
  },

  // ---- The Illegal ----
  {
    id: "no_such_person",
    type: "betrayal",
    title: "No Such Person",
    art: "end.no_such_person",
    text: [
      "Every course in the Service teaches your ten years in the East, and the Directorate has started asking who the course is about. The Service solves it the only way it knows. You get a new name, a new town, and a job in a shop, again. This time nobody writes."
    ],
    epitaph: "Lived under two names. Died under a third."
  },
  {
    id: "gone_back_under",
    type: "death",
    title: "Gone Back Under",
    art: "end.gone_back_under",
    text: [
      "You cross one last time, as the other name, to see the street you lived on. The neighbors are pleased to see you. So is the man from the housing office who always asked about your papers. The Service hears in a month, from a list of names in an Eastern paper."
    ],
    epitaph: "Went home. The wrong one."
  },

  // ---- The Correspondent ----
  {
    id: "expelled",
    type: "arrest",
    title: "Expelled",
    art: "end.expelled",
    text: [
      "The Directorate holds you for three days in a hotel with no handles on the windows, then puts you on the morning train west with your typewriter in a box. Your press card is cancelled, your visa is cancelled, and the Service, which can't use a famous face, cancels you too."
    ],
    epitaph: "Filed from both sides. Read on neither."
  },
  {
    id: "the_byline",
    type: "betrayal",
    title: "The Byline",
    art: "end.the_byline",
    text: [
      "You print it: the whole story, with the Service's own name on page one. It sells out by noon. By evening your editor has a call from the ministry, your sources have stopped calling, and two men from the Weber Quay are waiting on your stairs to take back your keys."
    ],
    epitaph: "Got the story. Lost the city."
  },

  // ---- The mole hunt ----
  {
    id: "the_man_who_was_right",
    type: "betrayal",
    title: "The Man Who Was Right",
    art: "end.the_man_who_was_right",
    text: [
      "You were right about Rupert Ashgrove, and the Service can never forgive it. Every file he touched has to be read again, and every one of them has your name on the cover sheet. They give you a medal in a locked room and a desk in a building with no windows. Nobody who was fooled ever asks you to lunch."
    ],
    epitaph: "Right, and on file for it."
  },
  {
    id: "the_open_door",
    type: "arrest",
    title: "The Open Door",
    art: "end.the_open_door",
    text: [
      "Ashgrove is across by morning, and by the weekend he is giving a press conference in the East about the decadence of the West. Counterintelligence finds out about the nine o'clock telephone call in a month. Your own side arrests you at your desk, politely, and the trial is held in a room with the curtains drawn."
    ],
    epitaph: "Held the door for the wrong man."
  },
  {
    id: "your_own_side",
    type: "arrest",
    title: "Your Own Side",
    art: "end.your_own_side",
    text: [
      "Security walks you out past the registry, where everyone stops typing. Ashgrove's case is very good, and yours is only true. Eleven years later, when he crosses to the East and the files are opened again, a young officer finds your name and writes a memo asking for your release. It is filed."
    ],
    epitaph: "Arrested by the people it was protecting."
  },
  {
    id: "the_wrong_man",
    type: "betrayal",
    title: "The Wrong Man",
    art: "end.the_wrong_man",
    text: [
      "You retire with a pension and a watcher, and the watcher is better company than the pension. Six years later Ashgrove crosses to the East one Friday, and the Service never says sorry, because saying sorry would mean writing it down. Your old colleagues cross the street when they see you. Some of them look ashamed."
    ],
    epitaph: "Retired as the mole. Wasn't."
  },

  // ---- The crossing ----
  {
    id: "the_crossing",
    type: "death",
    title: "The Crossing",
    art: "end.the_crossing",
    text: [
      "Miriam reaches the western end of the tunnel at a quarter past two, soaked and shaking, and the officer waiting there wraps her in your coat. You were ten meters behind her when the lamps came on. Her debrief takes four months. She asks about you in every session, until somebody tells her."
    ],
    epitaph: "Went across for someone else."
  },
  {
    id: "the_night_you_did_not_come",
    type: "betrayal",
    title: "The Night You Did Not Come",
    art: "end.the_night_you_did_not_come",
    text: [
      "The courier is taken at the river and Miriam is taken at her flat, and in the East nobody ever tells anybody anything. Her brother tells them everything you wrote to her. The Service reads the transcript, decides a case officer whose letters are being read aloud in the East is no longer a case officer, and finds you a desk at home."
    ],
    epitaph: "Sent someone in their place."
  },
  {
    id: "the_brother",
    type: "arrest",
    title: "The Brother",
    art: "end.the_brother",
    text: [
      "Jonas was the Directorate's for years, and the crossing was theirs from the start: the route, the night, even the fog seemed to come on time. They take you on the riverbank with Miriam's hand still in yours. You never find out whether she knew. You decide, in a cell, that she didn't."
    ],
    epitaph: "Trusted the family."
  },
  {
    id: "safe_across",
    type: "betrayal",
    title: "Safe Across",
    art: "end.safe_across",
    text: [
      "Miriam comes over, and her pages make your name. They also show that the Directorate has known your face, your flat, and your café for years. A known face can't be sent back to Velden. The Service brings you home to teach recruits, and every term you tell them about a night on the river, leaving one part out."
    ],
    epitaph: "Got one across. Never went back."
  },

  // ---- The duel ----
  {
    id: "the_colonel",
    type: "betrayal",
    title: "The Colonel",
    art: "end.the_colonel",
    text: [
      "Reinholt comes over and talks for a year. The Service builds a department on what he says, and puts a Chief's nephew in charge of it. You are thanked in a speech and moved to a house in the country with Reinholt as your neighbor, so that the two of you can keep an eye on each other. You play chess on Thursdays."
    ],
    epitaph: "Won the duel. Lost the credit."
  },
  {
    id: "the_bridge_at_dawn",
    type: "betrayal",
    title: "The Bridge at Dawn",
    art: "end.the_bridge_at_dawn",
    text: [
      "The trade is the cleanest of the decade, and the Service decides that an officer who can arrange things that cleanly with the other side knows the other side too well. Your file is moved to a quieter drawer. Every Christmas a card arrives with a heron on it, and you keep them all in a shoebox."
    ],
    epitaph: "Made the trade. Became the price."
  },
  {
    id: "the_last_card",
    type: "death",
    title: "The Last Card",
    art: "end.the_last_card",
    text: [
      "The car behind you belongs to Reinholt's people, and it takes you east before anyone on your side has noticed you're missing. The Service learns where you went from a Christmas card in February: a heron, and inside, in green ink, the word Sorry. Nobody ever finds out what for."
    ],
    epitaph: "Lost the last round."
  },
  {
    id: "endgame",
    type: "betrayal",
    title: "Endgame",
    art: "end.endgame",
    text: [
      "Reinholt is recalled, then retired, then not mentioned. The Directorate sends a new colonel, younger, who has studied you since he was a cadet and knows every one of your habits. The Service can't run an officer the other side has memorized. You come home to a desk and read about Velden in the newspaper."
    ],
    epitaph: "Beat him. Became the lesson."
  }
]);
