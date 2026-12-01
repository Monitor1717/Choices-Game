// Sound (DESIGN.md 14.12): recipes the UI plays with the Web Audio API. No audio files.
// Tones: { wave, notes: [[name, seconds]], volume, attack, decay }, "-" is a rest.
// Noise: { noise: "white"|"pink"|"brown", filter (lowpass Hz), length, volume }.
// An entry with layers plays them together; `at` delays a layer. Ambience loops at its
// longest layer, and `scenes` lists the backgrounds that use it (each scene in one entry).
// Mood: a nylon-string guitar (triangle, plucked, short decay), an accordion far off
// (square through a lowpass, slow attack), a marimba (sine, very short), and the coast:
// surf, cicadas, and a ceiling fan. Nothing comic; every effect is under a second.
Game.pack("cartel").sounds({
  // Begin on the origin screen: a guitar fifth with a held accordion note under it.
  "sfx.begin": { layers: [
    { wave: "triangle", notes: [["E3", 0.16], ["B3", 0.44]], volume: 0.34, decay: 0.3 },
    { wave: "square", notes: [["E2", 0.6]], volume: 0.07, filter: 1200, attack: 0.1, decay: 0.4 }
  ] },

  // A card dealt: a sheet of paper slid across a plastic table.
  "sfx.deal": { noise: "pink", filter: 3400, length: 0.08, volume: 0.15 },

  // The card tipping under a finger: barely there.
  "sfx.lean": { noise: "white", filter: 2000, length: 0.035, volume: 0.07 },

  // A choice made: a knuckle on the table and one marimba bar.
  "sfx.choose": { layers: [
    { noise: "pink", filter: 1100, length: 0.05, volume: 0.16 },
    { wave: "sine", notes: [["D4", 0.1]], volume: 0.22, decay: 0.09 }
  ] },

  // A meter crosses into danger: accordion a half step apart, the guitar answering low.
  "sfx.danger": { layers: [
    { wave: "square", notes: [["D3", 0.22], ["Eb3", 0.36]], volume: 0.085, filter: 1200, attack: 0.04, decay: 0.25 },
    { wave: "triangle", notes: [["A2", 0.3]], volume: 0.14, decay: 0.25, at: 0.08 }
  ] },

  // The promotion: a marimba run up over a low guitar note.
  "sfx.promote": { layers: [
    { wave: "sine", notes: [["G4", 0.1], ["B4", 0.1], ["D5", 0.1], ["G5", 0.36]], volume: 0.18, decay: 0.2 },
    { wave: "triangle", notes: [["G2", 0.66]], volume: 0.2, decay: 0.5 }
  ] },

  // The nickname: three guitar notes, a little sly.
  "sfx.nickname": { wave: "triangle", notes: [["A3", 0.08], ["C4", 0.08], ["E4", 0.32]], volume: 0.2, decay: 0.22 },

  // A lifeline: the guitar stepping down slowly, like somebody exhaling.
  "sfx.lifeline": { wave: "triangle", notes: [["E4", 0.16], ["B3", 0.16], ["G3", 0.5]], volume: 0.2, decay: 0.4 },

  // Something comes due: two knocks on a sheet-metal gate.
  "sfx.due": { layers: [
    { noise: "brown", filter: 600, length: 0.06, volume: 0.75 },
    { noise: "brown", filter: 600, length: 0.06, volume: 0.65, at: 0.18 },
    { wave: "triangle", notes: [["F2", 0.3]], volume: 0.15, decay: 0.25, at: 0.18 }
  ] },

  // The Ledger opens: pages of a school notebook.
  "sfx.ledger": { layers: [
    { noise: "pink", filter: 4200, length: 0.2, volume: 0.13 },
    { noise: "pink", filter: 2600, length: 0.14, volume: 0.1, at: 0.12 }
  ] },

  // A new record: the guitar strums a chord up.
  "sfx.record": { wave: "triangle", notes: [["D3", 0.06], ["A3", 0.06], ["D4", 0.06], ["F#4", 0.6]], volume: 0.19, decay: 0.45 },

  // Endings. Death: a low E let ring on the guitar, the accordion sinking a half step.
  "end.death": { layers: [
    { wave: "triangle", notes: [["E1", 0.95]], volume: 0.44, decay: 0.8 },
    { wave: "square", notes: [["E2", 0.3], ["D#2", 0.6]], volume: 0.07, filter: 1200, attack: 0.1, decay: 0.5 }
  ] },

  // Arrest: a truck door slammed, then two low notes falling.
  "end.arrest": { layers: [
    { noise: "brown", filter: 800, length: 0.25, volume: 0.52 },
    { wave: "triangle", notes: [["G2", 0.22], ["D2", 0.68]], volume: 0.38, decay: 0.6, at: 0.05 }
  ] },

  // Betrayal: two marimba bars that should not be played together.
  "end.betrayal": { layers: [
    { wave: "sine", notes: [["A4", 0.25], ["Eb4", 0.65]], volume: 0.3, decay: 0.5 },
    { wave: "sine", notes: [["Bb4", 0.65]], volume: 0.15, decay: 0.5, at: 0.25 }
  ] },

  // Ambience, very low. The street and the road: a truck far off, hot air, cicadas.
  "amb.street": { volume: 0.25,
    scenes: ["bg.default", "bg.street", "bg.road", "bg.rooftop", "bg.ranch"],
    layers: [
      { noise: "brown", filter: 300, length: 6, volume: 0.45 },
      { noise: "white", filter: 6000, length: 4.2, volume: 0.035 },
      { wave: "square", notes: [["-", 3.8], ["A2", 0.5], ["-", 3.6]], volume: 0.025, filter: 800, attack: 0.25, decay: 0.4 }
    ] },

  // Inside: a ceiling fan, a radio in another room, an accordion through the wall.
  "amb.inside": { volume: 0.25,
    scenes: ["bg.cantina", "bg.office", "bg.clinic", "bg.radio", "bg.home", "bg.base", "bg.church"],
    layers: [
      { noise: "brown", filter: 200, length: 5, volume: 0.55 },
      { wave: "sine", notes: [["A1", 7]], volume: 0.045 },
      { wave: "square", notes: [["-", 2.2], ["E3", 0.5], ["-", 0.3], ["C#3", 0.9], ["-", 3.1]], volume: 0.02, filter: 900, attack: 0.15, decay: 0.6 }
    ] },

  // The water: surf on sand, water at the pilings, and a marimba note from a radio far off.
  "amb.water": { volume: 0.25,
    scenes: ["bg.docks", "bg.beach", "bg.night", "scene.title"],
    layers: [
      { noise: "brown", filter: 280, length: 7, volume: 0.5 },
      { noise: "pink", filter: 900, length: 5.6, volume: 0.16 },
      { wave: "sine", notes: [["-", 4.2], ["G5", 0.25], ["-", 2.5]], volume: 0.02, decay: 0.2 }
    ] }
});
