// Sound (DESIGN.md 14.12): recipes the UI plays with the Web Audio API. No audio files.
// Tones: { wave, notes: [[name, seconds]], volume, attack, decay }, "-" is a rest.
// Noise: { noise: "white"|"pink"|"brown", filter (lowpass Hz), length, volume }.
// An entry with layers plays them together; `at` delays a layer. Ambience loops at its
// longest layer, and `scenes` lists the backgrounds that use it (each scene in one entry).
// Mood: a cheap upright piano (triangle), muted brass (square through a lowpass, quiet, slow attack), and the
// room tone of a back office (brown noise). Nothing comic; every effect is under a second.
Game.pack("mafia").sounds({
  // Begin on the origin screen: a low piano fifth with a held brass note under it.
  "sfx.begin": { layers: [
    { wave: "triangle", notes: [["D3", 0.18], ["A3", 0.42]], volume: 0.352, decay: 0.35 },
    { wave: "square", notes: [["D2", 0.6]], volume: 0.08, filter: 1400, attack: 0.06, decay: 0.4 }
  ] },

  // A card slid across the table.
  "sfx.deal": { noise: "pink", filter: 3000, length: 0.09, volume: 0.16 },

  // The card tipping under a finger: barely there.
  "sfx.lean": { noise: "white", filter: 1800, length: 0.04, volume: 0.075 },

  // A choice made: a fingertip on wood and one low key.
  "sfx.choose": { layers: [
    { noise: "pink", filter: 1200, length: 0.05, volume: 0.168 },
    { wave: "triangle", notes: [["A2", 0.14]], volume: 0.196, decay: 0.12 }
  ] },

  // A meter crosses into danger: low brass a half step apart, the piano answering high.
  "sfx.danger": { layers: [
    { wave: "square", notes: [["E2", 0.22], ["F2", 0.36]], volume: 0.096, filter: 1400, attack: 0.03, decay: 0.25 },
    { wave: "triangle", notes: [["B3", 0.3]], volume: 0.128, decay: 0.25, at: 0.08 }
  ] },

  // The promotion: a muted brass figure over a low C.
  "sfx.promote": { layers: [
    { wave: "square", notes: [["G3", 0.13], ["C4", 0.13], ["E4", 0.42]], volume: 0.084, filter: 1400, attack: 0.02, decay: 0.3 },
    { wave: "triangle", notes: [["C3", 0.68]], volume: 0.196, decay: 0.5 }
  ] },

  // The nickname: three quick keys, a little sly.
  "sfx.nickname": { wave: "triangle", notes: [["E4", 0.08], ["G4", 0.08], ["B4", 0.32]], volume: 0.2, decay: 0.25 },

  // A lifeline: the piano stepping down, slowly, like somebody exhaling.
  "sfx.lifeline": { wave: "triangle", notes: [["A4", 0.16], ["E4", 0.16], ["C4", 0.5]], volume: 0.2, decay: 0.4 },

  // Something comes due: two knocks on a door.
  "sfx.due": { layers: [
    { noise: "brown", filter: 420, length: 0.07, volume: 0.8 },
    { noise: "brown", filter: 420, length: 0.07, volume: 0.7, at: 0.2 },
    { wave: "triangle", notes: [["G2", 0.3]], volume: 0.15, decay: 0.25, at: 0.2 }
  ] },

  // The Ledger opens: pages turned.
  "sfx.ledger": { layers: [
    { noise: "pink", filter: 4000, length: 0.22, volume: 0.14 },
    { noise: "pink", filter: 2500, length: 0.15, volume: 0.1, at: 0.13 }
  ] },

  // A new record: the piano rolls a chord up.
  "sfx.record": { wave: "triangle", notes: [["C4", 0.09], ["E4", 0.09], ["G4", 0.09], ["C5", 0.55]], volume: 0.188, decay: 0.45 },

  // Endings. Death: a low A held on the piano, the brass sinking a half step.
  "end.death": { layers: [
    { wave: "triangle", notes: [["A1", 0.95]], volume: 0.448, decay: 0.8 },
    { wave: "square", notes: [["A2", 0.3], ["G#2", 0.6]], volume: 0.08, filter: 1400, attack: 0.08, decay: 0.5 }
  ] },

  // Arrest: a steel door, then two low notes falling.
  "end.arrest": { layers: [
    { noise: "brown", filter: 650, length: 0.3, volume: 0.544 },
    { wave: "triangle", notes: [["F2", 0.22], ["C2", 0.68]], volume: 0.384, decay: 0.6, at: 0.05 }
  ] },

  // Betrayal: two keys that should not be played together.
  "end.betrayal": { layers: [
    { wave: "triangle", notes: [["B3", 0.25], ["F3", 0.65]], volume: 0.324, decay: 0.55 },
    { wave: "triangle", notes: [["C4", 0.65]], volume: 0.162, decay: 0.55, at: 0.25 }
  ] },

  // Ambience, very low. The street: traffic rumble, air, and a car horn now and then.
  "amb.street": { volume: 0.25,
    scenes: ["bg.default", "bg.street", "bg.night", "bg.yard"],
    layers: [
      { noise: "brown", filter: 350, length: 6, volume: 0.5 },
      { noise: "pink", filter: 1200, length: 4.5, volume: 0.08 },
      { wave: "square", notes: [["-", 3.5], ["Bb2", 0.6], ["-", 3.9]], volume: 0.03, filter: 900, attack: 0.2, decay: 0.4 }
    ] },

  // Inside: room tone, the hum of a light, and a piano in another room.
  "amb.inside": { volume: 0.25,
    scenes: ["bg.bakery", "bg.bar", "bg.booth", "bg.church", "bg.home", "bg.linen", "bg.office", "bg.precinct"],
    layers: [
      { noise: "brown", filter: 180, length: 5, volume: 0.6 },
      { wave: "sine", notes: [["B1", 7]], volume: 0.05 },
      { wave: "triangle", notes: [["-", 2], ["E3", 0.4], ["-", 0.3], ["C3", 0.8], ["-", 3.5]], volume: 0.04, decay: 0.6 }
    ] },

  // The water: a low swell, water at the pilings, and a buoy bell far out.
  "amb.water": { volume: 0.25,
    scenes: ["bg.docks"],
    layers: [
      { noise: "brown", filter: 250, length: 7, volume: 0.5 },
      { noise: "pink", filter: 700, length: 5.3, volume: 0.15 },
      { wave: "sine", notes: [["-", 4], ["D5", 1.5], ["-", 2]], volume: 0.02, decay: 1.2 }
    ] }
});
