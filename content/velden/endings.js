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
  }
]);
