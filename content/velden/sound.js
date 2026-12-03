// Sound (DESIGN.md 14.12): recipes the UI plays with the Web Audio API. No audio files.
// Tones: { wave, notes: [[name, seconds]], volume, attack, decay }, "-" is a rest.
// Noise: { noise: "white"|"pink"|"brown", filter (lowpass Hz), length, volume }.
// An entry with layers plays them together; `at` delays a layer. Ambience loops at its
// longest layer, and `scenes` lists the backgrounds that use it (each scene in one entry).
// Mood: a typewriter and a rotary telephone, a cimbalom far off (triangle, struck,
// quick decay), a church organ through a wall (square through a lowpass, slow attack),
// radio static, and the river: rain on a bridge, a tram bell, a foghorn.
// Nothing comic; every effect is under a second.
Game.pack("velden").sounds({
  // Begin on the origin screen: a minor third on the cimbalom over a held organ note.
  "sfx.begin": { layers: [
    { wave: "triangle", notes: [["A3", 0.16], ["C4", 0.44]], volume: 0.32, decay: 0.3 },
    { wave: "square", notes: [["A2", 0.6]], volume: 0.06, filter: 900, attack: 0.12, decay: 0.4 }
  ] },

  // A card dealt: a carbon sheet pulled from a typewriter.
  "sfx.deal": { noise: "white", filter: 4200, length: 0.07, volume: 0.13 },

  // The card tipping under a finger: barely there.
  "sfx.lean": { noise: "pink", filter: 1800, length: 0.035, volume: 0.07 },

  // A choice made: one typewriter key, and the carriage bell, quietly.
  "sfx.choose": { layers: [
    { noise: "white", filter: 2600, length: 0.03, volume: 0.2 },
    { wave: "sine", notes: [["E6", 0.08]], volume: 0.08, decay: 0.07, at: 0.04 }
  ] },

  // A meter crosses into danger: a telephone that rings once and stops.
  "sfx.danger": { layers: [
    { wave: "square", notes: [["G5", 0.05], ["F5", 0.05], ["G5", 0.05], ["F5", 0.05], ["G5", 0.05]], volume: 0.05, filter: 2400 },
    { wave: "triangle", notes: [["-", 0.1], ["D2", 0.3]], volume: 0.14, decay: 0.25 }
  ] },

  // The promotion: the cimbalom climbs, the organ holds under it.
  "sfx.promote": { layers: [
    { wave: "triangle", notes: [["D4", 0.1], ["F4", 0.1], ["A4", 0.1], ["D5", 0.36]], volume: 0.2, decay: 0.22 },
    { wave: "square", notes: [["D2", 0.66]], volume: 0.06, filter: 800, attack: 0.08, decay: 0.5 }
  ] },

  // The nickname: three notes, tapped like a code group.
  "sfx.nickname": { wave: "sine", notes: [["B4", 0.07], ["-", 0.04], ["B4", 0.07], ["E5", 0.3]], volume: 0.18, decay: 0.2 },

  // A lifeline: the cimbalom stepping down slowly, like somebody exhaling.
  "sfx.lifeline": { wave: "triangle", notes: [["E4", 0.16], ["C4", 0.16], ["A3", 0.5]], volume: 0.2, decay: 0.4 },

  // Something comes due: two knocks on a flat door, then a low note.
  "sfx.due": { layers: [
    { noise: "brown", filter: 500, length: 0.06, volume: 0.7 },
    { noise: "brown", filter: 500, length: 0.06, volume: 0.6, at: 0.2 },
    { wave: "triangle", notes: [["F2", 0.3]], volume: 0.14, decay: 0.25, at: 0.2 }
  ] },

  // The Ledger opens: a card index drawer, and a file lifted out.
  "sfx.ledger": { layers: [
    { noise: "brown", filter: 900, length: 0.12, volume: 0.2 },
    { noise: "pink", filter: 3200, length: 0.14, volume: 0.1, at: 0.14 }
  ] },

  // A new record: the cimbalom rolls a chord up.
  "sfx.record": { wave: "triangle", notes: [["A3", 0.06], ["C4", 0.06], ["E4", 0.06], ["A4", 0.6]], volume: 0.19, decay: 0.45 },

  // Endings. Death: one low organ note let ring, and the river under it.
  "end.death": { layers: [
    { wave: "square", notes: [["A1", 0.95]], volume: 0.1, filter: 600, attack: 0.08, decay: 0.8 },
    { noise: "brown", filter: 250, length: 0.9, volume: 0.25 }
  ] },

  // Arrest: a car door shut on a quiet street, then two notes falling.
  "end.arrest": { layers: [
    { noise: "brown", filter: 700, length: 0.22, volume: 0.5 },
    { wave: "triangle", notes: [["E3", 0.22], ["A2", 0.68]], volume: 0.34, decay: 0.6, at: 0.06 }
  ] },

  // Betrayal: two cimbalom notes a half step apart, the second one late.
  "end.betrayal": { layers: [
    { wave: "triangle", notes: [["E4", 0.25], ["Bb3", 0.65]], volume: 0.28, decay: 0.5 },
    { wave: "triangle", notes: [["F4", 0.65]], volume: 0.14, decay: 0.5, at: 0.25 }
  ] },

  // Ambience, very low. The street: rain, a tram bell far off, footsteps that stop.
  "amb.street": { volume: 0.25,
    scenes: ["bg.default", "bg.street", "bg.park", "bg.station"],
    layers: [
      { noise: "pink", filter: 2400, length: 6, volume: 0.12 },
      { noise: "brown", filter: 300, length: 5, volume: 0.35 },
      { wave: "sine", notes: [["-", 3.6], ["C6", 0.12], ["-", 0.08], ["C6", 0.12], ["-", 3.4]], volume: 0.012, decay: 0.1 }
    ] },

  // Inside: a radiator ticking, a typewriter two rooms away, a telephone nobody answers.
  "amb.inside": { volume: 0.25,
    scenes: ["bg.office", "bg.ministry", "bg.flat", "bg.home", "bg.cafe", "bg.church"],
    layers: [
      { noise: "brown", filter: 200, length: 5, volume: 0.5 },
      { noise: "white", filter: 2200, length: 0.02, volume: 0.03 },
      { wave: "square", notes: [["-", 2.8], ["G5", 0.4], ["-", 0.2], ["G5", 0.4], ["-", 3.2]], volume: 0.008, filter: 1800 }
    ] },

  // The river and the wall: water at the pilings, a foghorn, a searchlight motor humming.
  "amb.water": { volume: 0.25,
    scenes: ["bg.bridge", "bg.quay", "bg.wall", "bg.night", "scene.title"],
    layers: [
      { noise: "brown", filter: 280, length: 7, volume: 0.5 },
      { noise: "pink", filter: 800, length: 5.6, volume: 0.14 },
      { wave: "sawtooth", notes: [["-", 4.4], ["A1", 1.4], ["-", 1.2]], volume: 0.02, filter: 300, attack: 0.4, decay: 0.6 }
    ] }
});
