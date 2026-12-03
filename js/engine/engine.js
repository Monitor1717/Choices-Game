/*
 * engine.js
 *
 * A run: its state, the turn loop, the draw, choice effects, the ending check,
 * and the view the interface draws (docs/DESIGN.md sections 4, 6, 7.4, 9, 14.4
 * and 19).
 *
 * Milestone 1 (DESIGN.md 14.5, row 1) plus the Milestone 2 queue of scheduled
 * cards. Where a later milestone adds a step, a comment marks the place.
 *
 * The interface gets plain data and three verbs: view, choose, next. It never
 * sees this state, and the engine never touches the page.
 */
(function (root) {
  "use strict";

  var Game = root.Game;
  var C = Game.conditions;
  var T = Game.templates;
  var K = Game.compile;
  var R = Game.rng;

  function fail(message) {
    throw new Error(message);
  }

  function clamp(value, low, high) {
    return value < low ? low : (value > high ? high : value);
  }

  // A size times the rank's stakes, rounded half up. The inner rounding clears
  // binary noise first: 10 * 1.15 is 11.499999999999998 to a computer.
  function scale(size, stakes) {
    return Math.round(Math.round(size * stakes * 1000) / 1000);
  }

  function seasonOf(pack, turn) {
    var t = pack.tuning;
    var at = ((turn < 1 ? 1 : turn) - 1) % t.turnsPerYear;
    return t.seasons[Math.floor(at * t.seasons.length / t.turnsPerYear)];
  }

  function originOf(s) {
    return s.pack.origins[s.pack.originIndex[s.originId]];
  }

  function rankTitle(s) {
    var rank = s.pack.ranks[s.rankIndex];
    var titles = originOf(s).rankTitles;
    return rank.id in titles ? titles[rank.id] : rank.title;
  }

  // The most characters a dealt card's text may have, a twist included
  // (DESIGN.md 3.4 and 20.3: 160 and 80 on a card that allows twists, 240 on
  // one that does not). A reworded text is held to it (14.17).
  function textLimit() {
    return Game.text.CARD_LIMIT;
  }

  function scopeOf(s, fill, where) {
    return { pack: s.pack, s: s, fill: fill, rank: rankTitle(s), where: where };
  }

  function active(s, id) {
    var who = s.cast[id];
    return !!who && who.status === "active";
  }

  // ---- The daily career (DESIGN.md 14.25) ------------------------------------------

  // A real calendar date written "YYYY-MM-DD".
  function isDate(value) {
    var m = typeof value === "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(value) : null;
    var d;
    if (!m) { return false; }
    d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
  }

  // The day after or before a date, by whole days.
  function addDays(date, n) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + n));
    return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // The seed: 32-bit FNV-1a of "daily", the pack id, and the date. Fixed, so
  // every device agrees; changing it changes every daily career.
  function dailySeed(packId, date) {
    var text = "daily|" + packId + "|" + date;
    var h = 0x811c9dc5;
    var i;
    for (i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h;
  }

  // The device's local date, "YYYY-MM-DD".
  Game.today = function () {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  };

  Game.dailySeed = function (packId, date) {
    if (typeof packId !== "string" || !packId) { fail("Game.dailySeed needs a pack id."); }
    if (!isDate(date)) { fail("Game.dailySeed needs a date as \"YYYY-MM-DD\", such as Game.today()."); }
    return dailySeed(packId, date);
  };

  // Days in a row with a finished daily career in any installed pack. The
  // run still counts through today while yesterday counted.
  function streak(today) {
    var days = Object.create(null);
    var dates, best = 0, run = 0, current = 0, prev = null, at;
    Game.packs().forEach(function (id) {
      var kept = Game.store.data(id).daily;
      Object.keys(kept).forEach(function (date) { days[date] = true; });
    });
    dates = Object.keys(days).sort();
    dates.forEach(function (date) {
      run = prev && addDays(prev, 1) === date ? run + 1 : 1;
      if (run > best) { best = run; }
      prev = date;
    });
    at = days[today] ? today : addDays(today, -1);
    while (days[at]) { current += 1; at = addDays(at, -1); }
    return { current: current, best: best };
  }

  // A kept daily result as the interface shows it: titles beside the ids.
  function dailyEntry(pack, date, entry) {
    var origin = entry.origin in pack.originIndex ? pack.origins[pack.originIndex[entry.origin]] : null;
    var rank = entry.rank in pack.rankIndex ? pack.ranks[pack.rankIndex[entry.rank]] : null;
    var ending = entry.ending in pack.endings ? pack.endings[entry.ending] : null;
    return {
      date: date,
      origin: { id: entry.origin, title: origin ? origin.title : entry.origin },
      name: entry.name,
      ending: { id: entry.ending, title: ending ? ending.title : entry.ending, type: entry.type },
      seasons: entry.seasons,
      rank: { id: entry.rank, title: Game.store.rankTitle(origin, rank, entry.rank) },
      legacy: entry.legacy
    };
  }

  // A pack's daily results (14.25): { today, streak, bestStreak, best,
  // played, days }. days holds the first finished daily of each date, newest
  // first; best is the one with the highest Legacy. Never throws.
  Game.daily = function (packId, today) {
    var pack = null;
    var out = { today: isDate(today) ? today : Game.today(), streak: 0, bestStreak: 0, best: null, played: 0, days: [] };
    var kept, run;
    try { pack = typeof packId === "string" ? K.get(packId) : null; } catch (error) { pack = null; }
    run = streak(out.today);
    out.streak = run.current;
    out.bestStreak = run.best;
    if (!pack) { return out; }
    kept = Game.store.data(pack.id).daily;
    out.played = Game.store.data(pack.id).dailyPlayed;
    out.days = Object.keys(kept).sort().reverse().map(function (date) { return dailyEntry(pack, date, kept[date]); });
    out.days.forEach(function (entry) {
      if (!out.best || entry.legacy > out.best.legacy) { out.best = { legacy: entry.legacy, date: entry.date }; }
    });
    return out;
  };

  // ---- Starting a run -----------------------------------------------------------

  // The seed draws one origin, by weight, from those open on this device
  // (DESIGN.md 14.13). It is never the origin of the career before, unless
  // only one is open. A wanted origin is forced, open or not.
  function drawOrigin(pack, seed, wanted, last) {
    var rng, weights, index, tries, open, lived, unlived;
    if (wanted != null) {
      if (!(wanted in pack.originIndex)) { fail("The pack \"" + pack.id + "\" has no origin called \"" + wanted + "\"."); }
      return pack.origins[pack.originIndex[wanted]];
    }
    open = pack.origins.filter(function (origin) { return Game.store.isOpen(pack, origin); });
    // Lives not yet lived come first (DESIGN.md 19.3): while an open origin
    // has no career on this device, the draw is only from those.
    lived = Game.store.data(pack.id).origins;
    unlived = open.filter(function (origin) { return !(Object.prototype.hasOwnProperty.call(lived, origin.id) && lived[origin.id].careers > 0); });
    if (unlived.length) { open = unlived; }
    rng = R.create(seed, "origin");
    weights = open.map(function (origin) { return origin.weight; });
    index = rng.weighted(weights);
    if (open.length > 1) {
      for (tries = 0; tries < 60 && open[index].id === last; tries++) { index = rng.weighted(weights); }
      if (open[index].id === last) { index = (index + 1) % open.length; }
    }
    return open[index];
  }

  // A daily career's origin (DESIGN.md 14.25): by weight from the origins
  // open from the start, whatever this device has opened or played.
  function drawDailyOrigin(pack, seed) {
    var open = pack.origins.filter(function (origin) { return !origin.unlock; });
    var rng = R.create(seed, "origin");
    if (!open.length) { fail("The pack \"" + pack.id + "\" has no origin open from the start, so it has no daily career."); }
    return open[open.length > 1 ? rng.weighted(open.map(function (origin) { return origin.weight; })) : 0];
  }

  // The closed origins a finished life opens, in pack order (DESIGN.md 14.13).
  function opens(pack, life) {
    var state = { pack: pack, last: Game.store.life(life) };
    if (!state.last) { return []; }
    return pack.origins.filter(function (origin) {
      return !Game.store.isOpen(pack, origin) && C.check(origin.unlock.when, state);
    });
  }

  // The player's name comes from the person kind the origin names, then from a
  // kind called "player", then from any kind that has names for the pronoun.
  // The player's surname is never the last life's, unless this career is its
  // heir, so a stranger does not read as a relative (DESIGN.md 14.18).
  var SURNAME_TRIES = 8;

  function namePlayer(pack, origin, pronoun, s, rng) {
    var kinds = [];
    var avoid = s.last && !s.heir ? surname(s.last.name) : null;
    var kind, i, person;
    if (origin.person) { kinds.push(origin.person); }
    if ("player" in pack.people) { kinds.push("player"); }
    for (kind in pack.people) { kinds.push(kind); }
    function draw(kindId, options) {
      var tries = 0;
      var got = T.person(pack, kindId, s, rng, options);
      while (got && avoid && got.last === avoid && ++tries < SURNAME_TRIES) { got = T.person(pack, kindId, s, rng, options); }
      return got;
    }
    for (i = 0; i < kinds.length; i++) {
      person = draw(kinds[i], { pronoun: pronoun, plain: true });
      if (person) { return person; }
    }
    for (i = 0; i < kinds.length; i++) {
      person = draw(kinds[i], { plain: true });
      if (person) { return person; }
    }
    return null;
  }

  // The last word of a name, without a nickname in quotes.
  function surname(name) {
    var words = String(name || "").replace(/[\u201c"][^\u201d"]*[\u201d"]/g, " ").trim().split(/\s+/);
    return words.length > 1 ? words[words.length - 1] : null;
  }

  // daily: the date of a daily career (DESIGN.md 14.25), which takes
  // nothing from the device's history, or null.
  function start(pack, origin, seed, daily) {
    var t = pack.tuning;
    var rng = R.create(seed, "player");
    var s = {
      pack: pack,
      seed: seed,
      phase: "origin",
      turn: 0,
      season: seasonOf(pack, 1),
      originId: origin.id,
      rankIndex: origin.rankIndex,
      rankStart: 1,                    // the turn this rank began. Seasons served count from the first turn.
      rankTurns: 0,
      legacy: 0,
      meters: Object.create(null),
      flags: Object.create(null),      // name -> { v: value, t: turn last set }
      cast: Object.create(null),       // id -> { bond, status, line, memories }
      player: null,
      blurb: "",
      intro: origin.intro.slice(),     // intro cards still to show
      shown: Object.create(null),      // card id -> { n: times this run, last: turn }
      arcLast: Object.create(null),    // arc id -> turn
      lastSpeaker: null,               // cast id of the previous card's speaker
      seenBefore: Object.create(null), // card ids shown in earlier careers on this device
      fills: Object.create(null),      // card id -> hashes of the last 3 texts this device showed (DESIGN.md 20.5)
      met: freshMet(),                 // names of the strangers shown this career, so no new one shares them
      queue: [],                       // scheduled cards: { card, due, priority, from, at, carry, order }
      queueRun: 0,                     // cards in a row that came from the queue
      queued: 0,                       // schedule entries made so far, to keep their order
      warnedAt: null,                  // the turn the warner last spoke
      renames: 0,                      // names rolled again on the origin screen
      refusedAt: null,                 // the turn the last promotion offer was refused
      fallbacks: Object.create(null),  // rank id -> its seat fallback card was queued
      lifeline: null,                  // { card, ending, cause } a lifeline waiting to be shown
      current: null,
      result: null,
      pending: null,                   // the ending waiting behind the result line
      history: [],                     // { turn, meters, rank }: the start, then one after each choice
      owed: [],                        // the Ledger (DESIGN.md 14.8): { text, turn, card, order, settled, settledTurn }
      last: daily ? null : lastLife(pack),   // the life before this one on this device, or null (DESIGN.md 14.9); none for a daily
      daily: daily || null,            // the date of a daily career (DESIGN.md 14.25), or null
      heir: false,                     // this career is the last one's heir (DESIGN.md 14.11)
      chosen: false,                   // the player picked this origin (DESIGN.md 14.14)
      ongoing: [],                     // running effects, oldest first (DESIGN.md 14.16)
      ongoingOrder: 0,
      driftTurn: 0,                    // the turn drift last applied: once a season
      demoteRun: 0,                    // seasons in a row the rank's demote condition has held
      peak: origin.rankIndex,          // the highest rank index held
      ending: null
    };
    var pronoun, person, heirRule;

    pack.meters.forEach(function (meter) {
      s.meters[meter.id] = meter.id in origin.meters ? origin.meters[meter.id] : clamp(Math.round(t.meterStart), 1, 99);
    });
    origin.flags.forEach(function (flag) {
      if (flag[1] !== 0) { s.flags[flag[0]] = { v: flag[1], t: 0 }; }
    });
    pack.castIds.forEach(function (id) {
      var def = pack.cast[id];
      s.cast[id] = { bond: def.bond, status: def.status, line: def.line, memories: [] };
    });
    origin.cast.forEach(function (entry) {
      var who = s.cast[entry.id];
      if (entry.bond != null) { who.bond = entry.bond; }
      if (entry.status) { who.status = entry.status; }
      if (entry.line) { who.line = entry.line; }
      if (entry.remember) { who.memories.push(entry.remember); }
    });
    heirRule = inherit(s, origin);
    carry(s);

    pronoun = origin.pronoun === "any" ? (rng.next() < 0.5 ? "he" : "she") : origin.pronoun;
    s.player = { first: "", last: "", name: "", nick: origin.nick, pronoun: pronoun, age: origin.age };
    person = namePlayer(pack, origin, pronoun, s, rng);
    if (person) {
      s.player.first = person.first;
      s.player.last = person.last;
      s.player.name = person.name;
    } else {
      Game._problem("[" + pack.id + "] origin " + origin.id + ": no person kind can name the player, so the name is empty.");
    }
    if (heirRule) { inheritQueue(s, origin, heirRule); }
    s.blurb = T.capitalize(T.render(origin.blurb, scopeOf(s, null, "origin " + origin.id + " blurb"), rng));
    mark(s);
    return s;
  }

  // ---- Succession (DESIGN.md 14.9) -----------------------------------------------------

  // The newest life in the records, as kept there, or null.
  function lastLife(pack) {
    var lives = Game.store.data(pack.id).lives;
    return lives.length ? JSON.parse(JSON.stringify(lives[0])) : null;
  }

  // Characters who outlived the last life (active or away when it ended), and
  // are not absent in this one, take the first carry rule their bond matches:
  // the bond is added within its limits and the memory is added. A character
  // without that rule's memory is not carried.
  function carry(s) {
    var pack = s.pack;
    var t = pack.tuning;
    if (!s.last || !pack.succession.carry.length) { return; }
    pack.castIds.forEach(function (id) {
      var before = s.last.cast[id];
      var who = s.cast[id];
      var i, rule;
      if (!before || (before.status !== "active" && before.status !== "away") || who.status === "absent") { return; }
      for (i = 0; i < pack.succession.carry.length; i++) {
        rule = pack.succession.carry[i];
        if (rule.bond == null || C.inRange(rule.bond, before.bond)) { break; }
      }
      if (i === pack.succession.carry.length) { return; }
      if (rule.remember && !(rule.remember in pack.cast[id].memories)) { return; }
      who.bond = clamp(who.bond + rule.add * (s.heir ? 2 : 1), t.bondMin, t.bondMax);   // an heir's people at full strength (14.11)
      if (rule.remember) {
        if (who.memories.indexOf(rule.remember) >= 0) { who.memories.splice(who.memories.indexOf(rule.remember), 1); }
        who.memories.push(rule.remember);
      }
    });
  }

  // Heirs (DESIGN.md 14.11). The first heir rule of the origin whose when
  // passes is rolled for, once, on its own stream, so the origin draw never
  // changes. An heir adds the rule's start meters and flags, and the flag
  // "heir". Returns the rule, or null for a stranger. A closed origin, which
  // only a test can force, is never an heir (14.13).
  function inherit(s, origin) {
    var rule = null;
    var i, rng;
    if (!s.last || !Game.store.isOpen(s.pack, origin)) { return null; }
    for (i = 0; i < origin.heir.length; i++) {
      if (!origin.heir[i].when || C.check(origin.heir[i].when, s)) { rule = origin.heir[i]; break; }
    }
    if (!rule) { return null; }
    rng = R.create(s.seed, "heir");
    if (!(rule.chance >= 1 || rng.next() < rule.chance)) { return null; }
    s.heir = true;
    Object.keys(rule.meters).forEach(function (id) { s.meters[id] = clamp(s.meters[id] + rule.meters[id], 1, 99); });
    rule.flags.forEach(function (flag) {
      if (flag[1] !== 0) { s.flags[flag[0]] = { v: flag[1], t: 0 }; } else { delete s.flags[flag[0]]; }
    });
    s.flags.heir = { v: 1, t: 0 };
    return rule;
  }

  // The heir's inherited cards, queued like any schedule; a note goes into
  // the Ledger. There is no card to carry slots from.
  function inheritQueue(s, origin, rule) {
    var rng = R.create(s.seed, "heir-queue");
    rule.schedule.forEach(function (plan) {
      var note = plan.note ? T.capitalize(T.render(plan.note, scopeOf(s, null, "origin " + origin.id + " heir note"), rng)) : null;
      if (!plan.ok || (plan.chance < 1 && !(rng.next() < plan.chance))) { return; }
      if (!plan.stack && s.queue.some(function (entry) { return entry.card === plan.card; })) { return; }
      s.queue.push({ card: plan.card, due: s.turn + rng.between(plan.min, plan.max), priority: s.pack.cards[plan.card].priority,
        from: null, at: s.turn, carry: {}, order: s.queued, note: note });
      if (note) { owe(s, note, origin.title, s.queued); }
      s.queued++;
    });
  }

  // What this life leaves in the records.
  function lifeOf(s) {
    var cast = {};
    s.pack.castIds.forEach(function (id) { cast[id] = { bond: s.cast[id].bond, status: s.cast[id].status }; });
    return {
      name: s.player.name,
      first: s.player.first,
      nick: s.player.nick || null,
      origin: s.originId,
      rank: s.pack.ranks[s.rankIndex].id,
      peak: s.pack.ranks[s.peak].id,
      ending: s.pending.ending,
      type: s.pack.endings[s.pending.ending].type || "",
      legacy: s.legacy,
      turns: s.turn,
      heir: s.heir,
      chosen: s.chosen,
      cast: cast
    };
  }

  // One entry of view.history (DESIGN.md 14.4): the meters and rank as they
  // stand now, at this turn. Taken at the start and after each choice's
  // effects, so a lifeline shown in the same season adds a second entry with
  // the same turn.
  function mark(s) {
    var meters = {};
    s.pack.meters.forEach(function (meter) { meters[meter.id] = s.meters[meter.id]; });
    s.history.push({ turn: s.turn, meters: meters, rank: s.pack.ranks[s.rankIndex].id });
  }

  // ---- Eligibility and weight (DESIGN.md 9.3 and 9.5) -------------------------------

  // Every recurring character a card uses must be active, unless the card's
  // own conditions ask about that character's status.
  function castReady(card, s, carried) {
    var i, id, slot;
    for (i = 0; i < card.uses.length; i++) {
      id = card.uses[i];
      if (!active(s, id) && !card.excuse[id]) { return false; }
    }
    if (carried) {
      // A carried character comes back as the same person, whoever holds
      // the role now.
      for (i = 0; i < card.slots.length; i++) {
        slot = card.slots[i];
        if (slot.type === "role" && Object.prototype.hasOwnProperty.call(carried, slot.name)) {
          id = carried[slot.name].id;
        } else if (slot.type === "role") {
          id = T.role(s.pack, slot.role, s);
        } else {
          continue;
        }
        if (!id || (!active(s, id) && !card.excuse[id])) { return false; }
      }
      return true;
    }
    for (i = 0; i < card.roles.length; i++) {
      id = T.role(s.pack, card.roles[i], s);
      if (!id || (!active(s, id) && !card.excuse[id])) { return false; }
    }
    return true;
  }

  // The character a token names: a slot, filled or not yet, or a cast id.
  // Returns a list, because an unfilled castWhere slot could be several.
  function tokenCast(card, s, fill, name) {
    var slot;
    if (fill && Object.prototype.hasOwnProperty.call(fill, name)) {
      return fill[name].kind === "cast" ? [fill[name].id] : [];
    }
    slot = card.slotMap[name];
    if (slot) {
      if (slot.type === "cast") { return [slot.cast]; }
      if (slot.type === "role") { return [T.role(s.pack, slot.role, s)]; }
      if (slot.type === "castWhere") { return T.castWhere(slot, s); }
      return [];
    }
    return s.pack.cast[name] ? [name] : [];
  }

  // Text can name characters too. A variant that names somebody who is not
  // active is passed over, unless the card or the variant asks about that
  // character's status. A variant that quotes a memory, {x.grudge} or
  // {x.favor}, is passed over until x has one. Returns null when neither
  // rule can rule anything out, which is the usual case.
  function variantCheck(card, s, fill) {
    var id;
    var everyone = true;
    for (id in card.everyone) {
      if (!active(s, id)) { everyone = false; break; }
    }
    if (everyone && !card.memory) { return null; }
    return function (variant) {
      var who, i;
      if (!everyone) {
        for (who in variant.mentions) {
          if (!active(s, who) && !card.excuse[who] && !(variant.excuse && variant.excuse[who])) { return false; }
        }
      }
      if (variant.last && !s.last) { return false; }
      if (variant.needs) {
        for (i = 0; i < variant.needs.length; i++) {
          if (!tokenCast(card, s, fill, variant.needs[i].name).some(function (cast) {
            return cast && T.memory(s.pack, cast, s, variant.needs[i].field) != null;
          })) { return false; }
        }
      }
      return true;
    };
  }

  // relax.cooldown and relax.arc are for the safety net.
  function eligible(card, s, relax) {
    var seen = s.shown[card.id];
    var ok;
    if (!C.check(card.when, s)) { return false; }
    if (seen) {
      if (card.maxPerRun != null && seen.n >= card.maxPerRun) { return false; }
      if (!(relax && relax.cooldown) && s.turn - seen.last < card.cooldown) { return false; }
    }
    if (card.arc && !(relax && relax.arc) && card.arc in s.arcLast && s.turn - s.arcLast[card.arc] < s.pack.tuning.arcGap) { return false; }
    if (!castReady(card, s)) { return false; }
    if (!T.canFill(card, s)) { return false; }
    ok = variantCheck(card, s);
    return T.some(card.text, s, ok) && T.some(card.left, s, ok) && T.some(card.right, s, ok);
  }

  // The recurring character who speaks on a card, or null for the narrator
  // and for generated extras.
  function speakerCast(card, s) {
    var slot;
    if (card.speaker.type === "cast") { return card.speaker.id; }
    if (card.speaker.type === "slot") {
      slot = card.slotMap[card.speaker.name];
      if (slot.type === "cast") { return slot.cast; }
      if (slot.type === "role") { return T.role(s.pack, slot.role, s); }
    }
    return null;
  }

  // Weight = base, times every matching modifier, times the automatic
  // adjustments: freshness, speaker spacing, and the bonus for a card never
  // shown on this device.
  function weightOf(card, s) {
    var weight = card.weight;
    var seen = s.shown[card.id];
    var i, speaker;
    for (i = 0; i < card.mods.length; i++) {
      if (!card.mods[i].when || C.check(card.mods[i].when, s)) { weight *= card.mods[i].mul; }
    }
    if (seen) { weight /= 1 + seen.n; } else if (!s.seenBefore[card.id]) { weight *= s.pack.tuning.unseenMul; }
    speaker = speakerCast(card, s);
    if (speaker && speaker === s.lastSpeaker) { weight *= s.pack.tuning.sameSpeakerMul; }
    return weight > 0 ? weight : 0;
  }

  // ---- Dealing a card -------------------------------------------------------------

  // Fills a card, steering away from text this device has just read
  // (DESIGN.md 20.5, fresh fills). The first candidate is drawn from the run's
  // stream as always. Only when its text is among the last 3 shown for this
  // card are up to 3 more drawn, each from its own seeded stream, so the run's
  // stream advances the same way whatever the records hold. The first fresh
  // candidate is kept; if none is fresh, the first.
  function deal(card, s, rng, carried) {
    var first = dealOnce(card, s, rng, carried);
    var shown = s.fills[card.id];
    var k, other;
    if (!first || !shown || shown.indexOf(textHash(first)) < 0) { return first; }
    for (k = 1; k <= 3; k++) {
      other = dealOnce(card, s, R.create(s.seed, "fill-" + s.turn + "-" + card.id + "-" + k), carried);
      if (other && shown.indexOf(textHash(other)) < 0) { return other; }
    }
    return first;
  }

  // A short hash of what the player reads on a dealt card: its text and both
  // labels (32-bit FNV-1a, in base 36).
  function textHash(dealt) {
    var text = dealt.text + "\n" + dealt.left.label + "\n" + dealt.right.label;
    var h = 0x811c9dc5;
    var i;
    for (i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36);
  }

  // The strangers this career has shown (Velden, 2026-12-02): surnames,
  // nicknames, and first-name-and-nickname pairs. A new stranger is drawn
  // without them while the pools allow (templates.js person()), so two men
  // with one surname or one nickname do not read as the same man.
  var MET_LIMIT = 300;

  function freshMet() {
    return { last: [], nick: [], pair: [] };
  }

  function rememberPeople(s, dealt) {
    var key, who;
    function add(list, text) {
      if (text && list.indexOf(text) < 0) {
        list.push(text);
        if (list.length > MET_LIMIT) { list.shift(); }
      }
    }
    if (!dealt.fill) { return; }
    for (key in dealt.fill) {
      who = dealt.fill[key];
      if (!who || who.kind !== "person") { continue; }
      add(s.met.last, who.last);
      add(s.met.nick, who.nick);
      if (who.nick) { add(s.met.pair, who.first + "|" + who.nick); }
    }
  }

  // A saved list of names, or an empty one (a save from before the list).
  function savedMet(saved) {
    var out = freshMet();
    if (!isObject(saved)) { return out; }
    ["last", "nick", "pair"].forEach(function (key) {
      if (Array.isArray(saved[key])) { out[key] = saved[key].filter(function (text) { return typeof text === "string" && text; }).slice(-MET_LIMIT); }
    });
    return out;
  }

  // Remembers the text of a card as shown: the last 3 per card, newest last.
  function rememberFill(s, dealt) {
    var hash = textHash(dealt);
    var list = (s.fills[dealt.id] || []).filter(function (h) { return h !== hash; });
    list.push(hash);
    s.fills[dealt.id] = list.slice(-3);
  }

  // Fills the template: slots, variants, text. Returns null if it cannot.
  // Slots in "carried" arrive already filled.
  function dealOnce(card, s, rng, carried) {
    var pack = s.pack;
    var fill = T.fillSlots(card, s, rng, carried || null);
    var who = null;
    var speaker = null;
    var ok, text, left, right, scope, filled, key, background, portrait, twist, textOut, names, twistScope;

    if (!fill) { return null; }
    ok = variantCheck(card, s, fill);
    text = T.pick(card.text, s, ok, rng);
    left = T.pick(card.left, s, ok, rng);
    right = T.pick(card.right, s, ok, rng);
    if (!text || !left || !right) { return null; }
    scope = scopeOf(s, fill, "card " + card.id);
    scope.names = [];

    if (card.speaker.type === "cast") {
      who = card.speaker.id;
    } else if (card.speaker.type === "slot") {
      filled = fill[card.speaker.name];
      if (filled.kind === "cast") {
        who = filled.id;
      } else if (filled.kind === "person") {
        speaker = { name: filled.name, line: null, portrait: K.art(pack, card.portrait || filled.portrait, null, filled.name) };
      } else {
        portrait = typeof filled.data.portrait === "string" ? filled.data.portrait : null;
        speaker = { name: T.capitalize(filled.text), line: null, portrait: K.art(pack, card.portrait || portrait, null, T.capitalize(filled.text)) };
      }
    }
    if (who) {
      speaker = { name: pack.cast[who].name, line: s.cast[who].line || null, portrait: K.art(pack, card.portrait || pack.cast[who].portrait, null, pack.cast[who].name) };
    }

    // The background is the card's own, then the first slot entry that brings
    // one, then the pack's default.
    background = card.background;
    if (!background) {
      for (key in fill) {
        if (fill[key].kind === "pool" && typeof fill[key].data.background === "string") {
          background = fill[key].data.background;
          break;
        }
      }
    }
    if (!background) { background = pack.defaultBackground; }

    // A twist: one more sentence, and extra meter moves (DESIGN.md 20.3).
    twist = card.twists ? pickTwist(card, s, rng) : null;
    textOut = T.capitalize(T.render(text.parts, scope, rng));
    names = scope.names;
    if (twist) {
      twistScope = scopeOf(s, null, "twist " + twist.id);
      twistScope.names = names;
      textOut += " " + T.capitalize(T.render(twist.text, twistScope, rng));
    }
    // Labels are rendered with the same scope; only names in the text count.
    scope.names = null;

    return {
      id: card.id,
      fill: fill,
      twist: twist ? twist.id : null,
      because: null,
      speakerCast: who,
      speaker: speaker,
      background: K.art(pack, background),
      text: textOut,
      names: names,
      left: { index: left.index, label: T.capitalize(T.render(left.label, scope, rng)) },
      right: { index: right.index, label: T.capitalize(T.render(right.label, scope, rng)) }
    };
  }

  function pickTwist(card, s, rng) {
    var pack = s.pack;
    var list = [];
    var weights = [];
    var i, twist;
    if (!pack.twists.length || !(rng.next() < pack.tuning.twistChance)) { return null; }
    for (i = 0; i < pack.twists.length; i++) {
      twist = pack.twists[i];
      if (twist.fits.indexOf(card.family) < 0 || (twist.when && !C.check(twist.when, s))) { continue; }
      list.push(twist);
      weights.push(twist.weight);
    }
    if (!list.length) { return null; }
    i = rng.weighted(weights);
    return i >= 0 ? list[i] : null;
  }

  // ---- The draw (DESIGN.md 9.2) -----------------------------------------------------

  function drawFrom(cards, s, rng) {
    var list = [];
    var weights = [];
    var i, at, dealt;
    for (i = 0; i < cards.length; i++) {
      if (eligible(cards[i], s, null)) {
        list.push(cards[i]);
        weights.push(weightOf(cards[i], s));
      }
    }
    while (list.length) {
      at = rng.weighted(weights);
      dealt = deal(list[at], s, rng);
      if (dealt) { return dealt; }
      list.splice(at, 1);
      weights.splice(at, 1);
    }
    return null;
  }

  // The safety net: the eligible card seen longest ago.
  function oldest(s, rng, relax) {
    var list = s.pack.deck.core.filter(function (card) { return eligible(card, s, relax); });
    var i, dealt;
    function last(card) { return s.shown[card.id] ? s.shown[card.id].last : -1; }
    list.sort(function (a, b) { return last(a) - last(b); });
    for (i = 0; i < list.length; i++) {
      dealt = deal(list[i], s, rng);
      if (dealt) { return dealt; }
    }
    return null;
  }

  // ---- The queue (DESIGN.md 9.2 step 2, and 12.2) ---------------------------------

  var QUEUE_WAIT = 8;      // turns a due card may wait for its conditions
  var QUEUE_RUN = 2;       // at most this many queued cards in a row

  function carriedIds(entry) {
    var ids = [];
    var name;
    for (name in entry.carry) {
      if (entry.carry[name].kind === "cast") { ids.push(entry.carry[name].id); }
    }
    return ids;
  }

  // A consequence that involves a character who has since died, or left for
  // good, quietly disappears.
  function doomed(entry, s) {
    var card = s.pack.cards[entry.card];
    var ids = card.uses.concat(carriedIds(entry));
    var i, who;
    for (i = 0; i < ids.length; i++) {
      who = s.cast[ids[i]];
      if (who && (who.status === "dead" || who.status === "gone") && !card.excuse[ids[i]]) { return true; }
    }
    return false;
  }

  // Like eligible(), for a queued card: no cooldown and no arc gap, and its
  // carried slots are already filled.
  function queueReady(entry, s) {
    var card = s.pack.cards[entry.card];
    var seen = s.shown[card.id];
    var ids, i, ok;
    if (!C.check(card.when, s)) { return false; }
    if (seen && card.maxPerRun != null && seen.n >= card.maxPerRun) { return false; }
    if (!castReady(card, s, entry.carry)) { return false; }
    ids = carriedIds(entry);
    for (i = 0; i < ids.length; i++) {
      if (!active(s, ids[i]) && !card.excuse[ids[i]]) { return false; }
    }
    if (!T.canFill(card, s, entry.carry)) { return false; }
    ok = variantCheck(card, s, entry.carry);
    return T.some(card.text, s, ok) && T.some(card.left, s, ok) && T.some(card.right, s, ok);
  }

  function drawQueue(s, rng) {
    var due, i, entry, dealt;
    s.queue = s.queue.filter(function (item) {
      if (s.turn <= item.due + QUEUE_WAIT && !doomed(item, s)) { return true; }
      forget(s, item);
      return false;
    });
    if (s.queueRun >= QUEUE_RUN) { return null; }
    due = s.queue.filter(function (item) { return item.due <= s.turn && queueReady(item, s); });
    due.sort(function (a, b) { return (b.priority - a.priority) || (a.due - b.due) || (a.order - b.order); });
    for (i = 0; i < due.length; i++) {
      entry = due[i];
      dealt = deal(s.pack.cards[entry.card], s, rng, entry.carry);
      if (dealt) {
        s.queue.splice(s.queue.indexOf(entry), 1);
        settle(s, entry);
        dealt.because = entry.from ? { title: entry.from, at: entry.at } : null;
        return dealt;
      }
    }
    return null;
  }

  // At most once per "every" turns, while the warner is active and the
  // warner's condition passes: one queued card with a warning, which does not
  // involve the warner and was not planted this turn, is said out loud.
  function warn(s, rng, notes) {
    var pack = s.pack;
    var warner = pack.warner;
    var list;
    var entry, card, text;
    if (!warner || !active(s, warner.cast)) { return; }
    if (s.warnedAt != null && s.turn - s.warnedAt < warner.every) { return; }
    if (warner.when && !C.check(warner.when, s)) { return; }
    list = s.queue.filter(function (item) {
      var target = pack.cards[item.card];
      if (item.warned || item.at === s.turn) { return false; }
      if (target.everyone[warner.cast] || carriedIds(item).indexOf(warner.cast) >= 0) { return false; }
      return warnable(target, item);
    });
    if (!list.length) { return; }
    entry = list.length > 1 ? list[rng.int(list.length)] : list[0];
    card = pack.cards[entry.card];
    entry.warned = true;
    s.warnedAt = s.turn;
    text = T.capitalize(T.render(card.warning, scopeOf(s, entry.carry, "card " + card.id + " warning"), rng));
    notes.push(text);
    if (!entry.note) { entry.note = text; }   // a loose end repeats the line the player saw
    owe(s, text, pack.cards[s.current.id].title, entry.order);
  }

  // ---- The Ledger (DESIGN.md 14.8) ----------------------------------------------------

  // One line the player was told this career, open until the queued card it
  // speaks of (order) fires. It leaves the Ledger if that card is dropped.
  function owe(s, text, cardTitle, order) {
    s.owed.push({ text: text, turn: s.turn, card: cardTitle, order: order, settled: null, settledTurn: null });
  }

  // A queued card that can no longer come takes its open lines with it.
  function forget(s, entry) {
    s.owed = s.owed.filter(function (line) { return line.settled != null || line.order !== entry.order; });
  }

  function settle(s, entry) {
    s.owed.forEach(function (line) {
      if (line.order === entry.order && line.settled == null) {
        line.settled = s.pack.cards[entry.card].title;
        line.settledTurn = s.turn;
      }
    });
  }

  // A queued card's warning can be shown when every slot it uses was carried.
  function warnable(card, entry) {
    return !!card.warning && card.warningSlots.every(function (name) { return Object.prototype.hasOwnProperty.call(entry.carry, name); });
  }

  // Up to three queued cards that never fired, soonest due first, each with
  // the note the player saw or else the card's warning (DESIGN.md 14.8).
  function looseEnds(s) {
    var rng = R.create(s.seed, "loose-ends");
    return s.queue.slice().sort(function (a, b) { return (a.due - b.due) || (a.order - b.order); }).map(function (entry) {
      var card = s.pack.cards[entry.card];
      // A warning nobody said is shown without the warner's lead-in.
      var text = entry.note || (warnable(card, entry) ? T.capitalize(T.render(card.warningBare || card.warning, scopeOf(s, entry.carry, "card " + card.id + " warning"), rng)) : null);
      return text ? { text: text, due: entry.due } : null;
    }).filter(Boolean).slice(0, 3);
  }

  // Each active recurring character with a memory: bond, and the latest
  // memory's phrase and kind.
  function people(s) {
    var pack = s.pack;
    var out = [];
    pack.castIds.forEach(function (id) {
      var live = s.cast[id];
      var i, memory;
      if (!active(s, id)) { return; }
      for (i = live.memories.length - 1; i >= 0; i--) {
        memory = pack.cast[id].memories[live.memories[i]];
        if (memory && memory.kind) {
          out.push({ id: id, name: pack.cast[id].name, bond: live.bond, phrase: memory.phrase, kind: memory.kind, portrait: K.art(pack, pack.cast[id].portrait, null, pack.cast[id].name) });
          return;
        }
      }
    });
    return out;
  }

  // "1 year ago". Seasons below a year, years above. The words come from
  // the string table (engine.ago.*, DESIGN.md 14.24); the pack's own word
  // for a turn fills {turn} and {turns}.
  function ago(s, turns) {
    var t = s.pack.tuning;
    var turn = s.pack.words.turn || "turn";
    var slots = { turn: turn, turns: s.pack.words.turns || turn + "s" };
    if (turns < 1) { return Game.t("engine.ago.now", slots); }
    if (turns === 1) { return Game.t("engine.ago.last", slots); }
    if (turns < t.turnsPerYear) { slots.n = turns; return Game.t("engine.ago.turns", slots); }
    slots.n = Math.floor(turns / t.turnsPerYear);
    return Game.t("engine.ago.years", slots);
  }

  // A season's name: the table's (engine.season.<id>), else the id with a
  // capital, for a season a pack named itself.
  function seasonName(id) {
    return Game.tOr("engine.season." + id, null, T.capitalize(id));
  }

  function draw(s, rng) {
    var pack = s.pack;
    var t = pack.tuning;
    var danger = false;
    var card, dealt, i, value;

    // 1. Intro cards, in the origin's order.
    while (s.intro.length) {
      card = pack.cards[s.intro.shift()];
      dealt = card ? deal(card, s, rng) : null;
      if (dealt) { return dealt; }
      Game._problem("[" + pack.id + "] an intro card of origin " + s.originId + " could not be shown and was skipped" + (card ? ": " + card.id : "") + ".");
    }

    // 2. A demotion card, then a promotion offer, ahead of everything else
    // (DESIGN.md 8.4 and 14.16).
    dealt = drawDemotion(s, rng) || drawOffer(s, rng);
    if (dealt) { return dealt; }

    // 3. The queue: due scheduled cards whose conditions pass.
    dealt = drawQueue(s, rng);
    if (dealt) { return dealt; }

    // 4. Pressure, only while a meter is in the danger zone.
    for (i = 0; i < pack.meters.length; i++) {
      value = s.meters[pack.meters[i].id];
      if (value <= t.dangerLow || value >= t.dangerHigh) { danger = true; }
    }
    if (danger && rng.next() < t.pressureChance) {
      dealt = drawFrom(pack.deck.pressure, s, rng);
      if (dealt) { return dealt; }
    }

    // 5. Core cards, by weight.
    dealt = drawFrom(pack.deck.core, s, rng);
    if (dealt) { return dealt; }

    // 6. The safety net. Ignore cooldowns, and if that is still not enough,
    // the gap between cards of one arc.
    dealt = oldest(s, rng, { cooldown: true }) || oldest(s, rng, { cooldown: true, arc: true });
    if (dealt) { return dealt; }

    fail("The pack \"" + pack.id + "\" has no card to show: origin \"" + s.originId + "\", rank \"" + pack.ranks[s.rankIndex].id +
      "\", turn " + s.turn + ". Every rank needs filler cards, which are core cards with no conditions except rank.");
    return null;
  }

  // ---- Promotions (DESIGN.md 8.3 and 8.4) ------------------------------------------------

  // The offer of the next rank, if the player qualifies this turn: enough
  // seasons at the rank, the offer's conditions (bars and seats), and no
  // refusal too recent.
  function offerOf(s) {
    var next = s.pack.ranks[s.rankIndex + 1];
    var offer = next ? next.offer : null;
    if (!offer) { return null; }
    if (s.rankTurns < offer.seasons) { return null; }
    if (s.refusedAt != null && s.turn - s.refusedAt < s.pack.tuning.reofferSeasons) { return null; }
    if (offer.when && !C.check(offer.when, s)) { return null; }
    return offer;
  }

  function drawOffer(s, rng) {
    var offer = offerOf(s);
    var card = offer ? s.pack.cards[offer.card] : null;
    if (!card) { return null; }
    if (card.when && !C.check(card.when, s)) { return null; }
    if (!castReady(card, s) || !T.canFill(card, s)) { return null; }
    return deal(card, s, rng);
  }

  // The bar on one meter for the next offer, for the notch on the meter.
  function notchOf(s, meterId) {
    var next = s.pack.ranks[s.rankIndex + 1];
    var range = next && next.offer && next.offer.when && next.offer.when.meters ? next.offer.when.meters[meterId] : null;
    if (typeof range === "number") { return range; }
    if (range && typeof range.min === "number") { return range.min; }
    if (range && typeof range.max === "number") { return range.max; }
    return null;
  }

  // Refusing again costs more: after the first refusal, each move against
  // what the player wants on the refusing side is one size bigger per earlier
  // refusal, up to the largest size.
  function harsher(s, card, choice, meterId, move) {
    var order = Object.keys(s.pack.tuning.sizes);
    var meter = s.pack.meters[s.pack.meterIndex[meterId]];
    var earlier = s.flags.refusals ? s.flags.refusals.v : 0;
    var against;
    if (card.kind !== "promotion" || choice.promote || earlier < 1 || !move.size) { return move; }
    against = meter.wants === "up" ? move.sign < 0 : move.sign > 0;
    if (!against) { return move; }
    return { size: order[Math.min(order.indexOf(move.size) + earlier, order.length - 1)], sign: move.sign };
  }

  // A seat that no story opened: once the player has waited fallback.seasons
  // at the rank and the offer still fails, its fallback card is queued, once
  // per run (DESIGN.md 8.4 and 14.7).
  function seatFallback(s) {
    var next = s.pack.ranks[s.rankIndex + 1];
    var offer = next ? next.offer : null;
    var fallback = offer ? offer.fallback : null;
    if (!fallback || s.fallbacks[next.id] || s.rankTurns < fallback.seasons) { return; }
    if (offer.when && C.check(offer.when, s)) { return; }
    s.fallbacks[next.id] = true;
    s.queue.push({ card: fallback.card, due: s.turn, priority: s.pack.cards[fallback.card].priority, from: null, at: s.turn, carry: {}, order: s.queued++ });
  }

  // Up one rank. Returns the nickname earned on the way, or null.
  function promote(s) {
    var pack = s.pack;
    var nick = pack.nicknames;
    var best = null;
    var names, top;
    s.rankIndex += 1;
    s.rankStart = s.turn + 1;   // the next season is the first one served at the new rank
    s.refusedAt = null;
    if (s.rankIndex > s.peak) { s.peak = s.rankIndex; }
    if (!nick || s.rankIndex !== nick.at || originOf(s).nick) { return null; }
    // The style counter with the highest count, earlier styles winning ties.
    top = 0;
    nick.styles.forEach(function (style) {
      var value = s.flags[style[0]] ? s.flags[style[0]].v : 0;
      if (value > top) { top = value; best = style[1]; }
    });
    names = best || nick.plain;
    s.player.nick = names[R.create(s.seed, "nickname").int(names.length)];
    return s.player.nick;
  }

  // ---- Demotion (DESIGN.md 14.16) ----------------------------------------------------

  // Down one rank: the climb starts again at the rank below. Seasons served
  // restart, refusals are counted afresh, the nickname stays, and the
  // counter "demoted" goes up. Returns { id, title, from: { id, title } }.
  function demote(s) {
    var from = { id: s.pack.ranks[s.rankIndex].id, title: rankTitle(s) };
    s.rankIndex -= 1;
    s.rankStart = s.turn + 1;
    s.refusedAt = null;
    s.demoteRun = 0;
    delete s.flags.refusals;
    s.flags.demoted = { v: (s.flags.demoted ? s.flags.demoted.v : 0) + 1, t: s.turn };
    return { id: s.pack.ranks[s.rankIndex].id, title: rankTitle(s), from: from };
  }

  // Counts the seasons in a row the rank's demote condition has held.
  function watchDemotion(s) {
    var rule = s.pack.ranks[s.rankIndex].demote;
    s.demoteRun = rule && C.check(rule.when, s) ? s.demoteRun + 1 : 0;
  }

  // The rank's demotion card, once its condition has held long enough. The
  // count starts over when it is shown, refused or not.
  function drawDemotion(s, rng) {
    var rule = s.pack.ranks[s.rankIndex].demote;
    var card = rule ? s.pack.cards[rule.card] : null;
    var dealt;
    if (!card || s.demoteRun < rule.seasons) { return null; }
    if (card.when && !C.check(card.when, s)) { return null; }
    if (!castReady(card, s) || !T.canFill(card, s)) { return null; }
    dealt = deal(card, s, rng);
    if (dealt) { s.demoteRun = 0; }
    return dealt;
  }

  // ---- Ongoing effects (DESIGN.md 14.16) -------------------------------------------------

  var ONGOING_MAX = 3;

  function sameWay(a, b) {
    return Object.keys(a.per).some(function (meter) { return meter in b.per && (a.per[meter] > 0) === (b.per[meter] > 0); });
  }

  // The running list once effect starts: the same id restarts; a fourth
  // replaces the oldest with a meter moved the same way, or is not started.
  // Returns { list, replaced (an effect or null), started (true or false) }.
  function withEffect(list, effect) {
    var out = list.filter(function (other) { return other.id !== effect.id; });
    var replaced = null;
    var i;
    if (out.length >= ONGOING_MAX) {
      for (i = 0; i < out.length && !replaced; i++) {
        if (sameWay(out[i], effect)) { replaced = out[i]; }
      }
      if (!replaced) { return { list: list, replaced: null, started: false }; }
      out.splice(out.indexOf(replaced), 1);
    }
    out.push(effect);
    return { list: out, replaced: replaced, started: true };
  }

  // The effects that will drift this season once this choice is made: its
  // stops, then its start. Nothing when drift already applied this season.
  function effectsAfter(s, choice) {
    var list;
    if (s.driftTurn === s.turn) { return []; }
    list = s.ongoing.filter(function (effect) { return choice.stop.indexOf(effect.id) < 0; });
    if (choice.ongoing) { list = withEffect(list, { id: choice.ongoing.id, per: choice.ongoing.per }).list; }
    return list.filter(function (effect) { return !(effect.until && C.check(effect.until, s)); });
  }

  // Applies one season of drift. Effects whose until passes stop first, then
  // every running effect moves its meters, then any that ran its course
  // ends. Returns { drift: [{ meter, delta }], applied: effects that moved }.
  function applyDrift(s, stopped) {
    var totals = Object.create(null);
    var drift = [];
    var applied;
    s.ongoing = s.ongoing.filter(function (effect) {
      if (effect.until && C.check(effect.until, s)) { stopped.push({ id: effect.id, label: effect.label }); return false; }
      return true;
    });
    applied = s.ongoing.slice();
    applied.forEach(function (effect) {
      Object.keys(effect.per).forEach(function (meter) { totals[meter] = (totals[meter] || 0) + effect.per[meter]; });
    });
    s.pack.meters.forEach(function (meter) {
      var before, after;
      if (!totals[meter.id]) { return; }
      before = s.meters[meter.id];
      after = clamp(before + totals[meter.id], 0, 100);
      s.meters[meter.id] = after;
      if (after !== before) { drift.push({ meter: meter.id, delta: after - before }); }
    });
    s.ongoing = s.ongoing.filter(function (effect) {
      if (effect.left == null) { return true; }
      effect.left -= 1;
      if (effect.left > 0) { return true; }
      stopped.push({ id: effect.id, label: effect.label });
      return false;
    });
    return { drift: drift, applied: applied };
  }

  // The effect behind a drift ending at this meter edge: the one that moved
  // the meter hardest that way, the oldest on a tie.
  function driftCause(applied, meter, edge) {
    var best = null;
    applied.forEach(function (effect) {
      var n = effect.per[meter] || 0;
      if ((edge === "min" ? n < 0 : n > 0) && (!best || Math.abs(n) > Math.abs(best.per[meter]))) { best = effect; }
    });
    return best;
  }

  // ---- The turn ----------------------------------------------------------------------

  function beginTurn(s, rng) {
    var before = { turn: s.turn, season: s.season, rankTurns: s.rankTurns, legacy: s.legacy, intro: s.intro.slice(), queue: s.queue.slice(),
      owed: JSON.parse(JSON.stringify(s.owed)), demoteRun: s.demoteRun };
    var dealt;

    // Start of turn: the calendar advances one season, and the season counts
    // toward Legacy at the rank held. A promotion offer, if the player
    // qualifies, comes first in the draw.
    s.turn += 1;
    s.season = seasonOf(s.pack, s.turn);
    s.rankTurns = s.turn - s.rankStart;
    s.legacy += s.pack.ranks[s.rankIndex].legacy;
    seatFallback(s);
    watchDemotion(s);
    try {
      dealt = draw(s, rng);
    } catch (error) {
      s.turn = before.turn;
      s.season = before.season;
      s.rankTurns = before.rankTurns;
      s.legacy = before.legacy;
      s.intro = before.intro;
      s.queue = before.queue;
      s.owed = before.owed;
      s.demoteRun = before.demoteRun;
      throw error;
    }
    show(s, dealt);
  }

  // Puts a dealt card in front of the player.
  function show(s, dealt) {
    var card = s.pack.cards[dealt.id];
    var seen = s.shown[card.id];
    s.shown[card.id] = { n: (seen ? seen.n : 0) + 1, last: s.turn };
    rememberFill(s, dealt);
    rememberPeople(s, dealt);
    if (card.arc) { s.arcLast[card.arc] = s.turn; }
    s.lastSpeaker = dealt.speakerCast;
    s.queueRun = dealt.because ? s.queueRun + 1 : 0;
    s.current = dealt;
    s.result = null;
    s.phase = "card";
  }

  function checkSide(side) {
    if (side !== "left" && side !== "right") { fail("A side is \"left\" or \"right\". Got " + JSON.stringify(side === undefined ? null : side) + "."); }
  }

  function currentChoice(s, side) {
    return s.pack.cards[s.current.id][side][s.current[side].index];
  }

  function nearestSize(sizes, amount) {
    var best = null;
    var name;
    for (name in sizes) {
      if (best === null || Math.abs(sizes[name] - amount) < Math.abs(sizes[best] - amount)) { best = name; }
    }
    return best;
  }

  // The moves on one side of the card showing, with its twist's moves, as
  // lists per meter id.
  function movesOf(s, side) {
    var out = Object.create(null);
    var choice = currentChoice(s, side);
    var card = s.pack.cards[s.current.id];
    var twist = s.current.twist ? twistById(s.pack, s.current.twist) : null;
    var id;
    for (id in choice.moves) { out[id] = [harsher(s, card, choice, id, choice.moves[id])]; }
    if (twist) {
      for (id in twist[side]) { (out[id] = out[id] || []).push(twist[side][id]); }
    }
    return out;
  }

  function twistById(pack, id) {
    var i;
    for (i = 0; i < pack.twists.length; i++) {
      if (pack.twists[i].id === id) { return pack.twists[i]; }
    }
    return null;
  }

  // Which meters a choice moves, which way, and how much. Sizes are the ones
  // written on the card, before rank stakes. A twist's moves are added in, and
  // the sum is shown as the nearest size. Nothing planted is ever here.
  //
  // An entry has danger: true when the move, applied exactly as choose()
  // would apply it (the harsher size after refusals, rank stakes, twist moves,
  // this season's drift from ongoing effects, the 0 to 100 clamp), leaves
  // the meter in the danger zone or at an end
  // while pushing it toward that edge (DESIGN.md 14.15). A move that eases a
  // meter back from an edge never carries it, even if the meter stays in
  // danger. Moves are exact numbers, so this is the value the choice will
  // apply, not an estimate.
  function preview(s, side) {
    var out = [];
    var t = s.pack.tuning;
    var sizes = t.sizes;
    var stakes, moves, i, meter, list, total, entry, drift;
    checkSide(side);
    if (!s.current || (s.phase !== "card" && s.phase !== "result")) { return out; }
    stakes = s.pack.ranks[s.rankIndex].stakes;
    moves = movesOf(s, side);
    drift = Object.create(null);
    effectsAfter(s, currentChoice(s, side)).forEach(function (effect) {
      Object.keys(effect.per).forEach(function (id) { drift[id] = (drift[id] || 0) + effect.per[id]; });
    });
    for (i = 0; i < s.pack.meters.length; i++) {
      meter = s.pack.meters[i];
      list = moves[meter.id];
      if (!list) { continue; }
      if (list.length === 1 && list[0].size) {
        entry = { meter: meter.id, dir: list[0].sign > 0 ? "up" : "down", size: list[0].size };
      } else {
        total = list.reduce(function (sum, move) { return sum + (move.size ? move.sign * sizes[move.size] : move.amount); }, 0);
        if (!total) { continue; }
        entry = { meter: meter.id, dir: total > 0 ? "up" : "down", size: nearestSize(sizes, Math.abs(total)) };
      }
      if (intoDanger(t, s.meters[meter.id], list.reduce(function (sum, move) { return sum + (move.size ? move.sign * scale(sizes[move.size], stakes) : move.amount); }, 0), drift[meter.id] || 0)) {
        entry.danger = true;
      }
      out.push(entry);
    }
    return out;
  }

  // True when a meter at before, moved by the choice and then by drift (each
  // kept inside 0 to 100, as choose() does), ends in the danger zone on the
  // side it was pushed toward.
  function intoDanger(t, before, moved, drift) {
    var after = clamp(clamp(before + moved, 0, 100) + drift, 0, 100);
    var way = after !== before ? after - before : moved + drift;
    if (way < 0) { return after <= t.dangerLow; }
    if (way > 0) { return after >= t.dangerHigh; }
    return false;
  }

  // Effects apply in a fixed order: meters, flags, character changes. Then the
  // result line, then the ending check (DESIGN.md 4 and 7.4).
  function choose(s, rng, side) {
    var pack = s.pack;
    var t = pack.tuning;
    var changes = [];
    var notes = [];
    var pending = null;
    var promoted = null;
    var nickname = null;
    var lifeline = null;
    var demoted = null;
    var started = [];
    var stopped = [];
    var drifted = { drift: [], applied: [] };
    var settledMeters = Object.create(null);
    var cause, effect, made, driver;
    var card, choice, stakes, ok, lines, line, text, origin, i, j, meter, move, moves, delta, before, after, name, edge;

    if (s.phase !== "card") { fail("choose() only works while a card is showing. The phase is \"" + s.phase + "\"."); }
    checkSide(side);
    card = pack.cards[s.current.id];
    choice = currentChoice(s, side);
    stakes = pack.ranks[s.rankIndex].stakes;

    // Result lines may name the characters this card could name when it was
    // dealt, even if the choice itself removes one of them.
    ok = variantCheck(card, s, s.current.fill);
    lines = ok ? choice.result.filter(ok) : choice.result;

    // 1. Meters, with the twist's moves added in.
    moves = movesOf(s, side);
    for (i = 0; i < pack.meters.length; i++) {
      meter = pack.meters[i];
      if (!moves[meter.id]) { continue; }
      delta = 0;
      for (j = 0; j < moves[meter.id].length; j++) {
        move = moves[meter.id][j];
        delta += move.size ? move.sign * scale(t.sizes[move.size], stakes) : move.amount;
      }
      before = s.meters[meter.id];
      after = clamp(before + delta, 0, 100);
      s.meters[meter.id] = after;
      if (after !== before) { changes.push({ meter: meter.id, delta: after - before }); }
    }

    // 2. Flags: set, clear, add.
    choice.set.forEach(function (flag) { s.flags[flag] = { v: 1, t: s.turn }; });
    choice.clear.forEach(function (flag) { delete s.flags[flag]; });
    choice.add.forEach(function (pair) {
      var value = (s.flags[pair[0]] ? s.flags[pair[0]].v : 0) + pair[1];
      if (value === 0) { delete s.flags[pair[0]]; } else { s.flags[pair[0]] = { v: value, t: s.turn }; }
    });

    // 3. Characters: bond moves and is kept inside its range, status is set,
    // and a memory is stored. A memory made again becomes the most recent.
    choice.cast.forEach(function (effect) {
      var who = s.cast[effect.id];
      var at;
      if (!who) { return; }
      if (effect.bond) { who.bond = clamp(who.bond + effect.bond, t.bondMin, t.bondMax); }
      if (effect.status) { who.status = effect.status; }
      if (effect.remember) {
        at = who.memories.indexOf(effect.remember);
        if (at >= 0) { who.memories.splice(at, 1); }
        who.memories.push(effect.remember);
      }
    });

    // 4. Scheduled cards. The chance is rolled once, now. A note shows on the
    // result line whether the roll hit or not, so a dud and a slow fuse look
    // the same.
    // A note also goes into the Ledger, tied to the queued card it speaks of,
    // so it settles when that card fires. A note whose plan queues nothing
    // (a dud) is shown but not kept: the Ledger only lists what can still come.
    choice.schedule.forEach(function (plan) {
      var carry = {};
      var note = null;
      var already;
      if (plan.note) {
        note = T.capitalize(T.render(plan.note, scopeOf(s, s.current.fill, "card " + card.id + " note"), rng));
        notes.push(note);
      }
      if (!plan.ok || (plan.chance < 1 && !(rng.next() < plan.chance))) { return; }
      already = plan.stack ? null : s.queue.filter(function (entry) { return entry.card === plan.card; })[0];
      if (already) {
        if (note) {
          owe(s, note, card.title, already.order);
          if (!already.note) { already.note = note; }
        }
        return;
      }
      plan.carry.forEach(function (name) {
        if (s.current.fill[name]) { carry[name] = JSON.parse(JSON.stringify(s.current.fill[name])); }
      });
      s.queue.push({
        card: plan.card,
        due: s.turn + rng.between(plan.min, plan.max),
        priority: pack.cards[plan.card].priority,
        from: card.title,
        at: s.turn,
        carry: carry,
        order: s.queued,
        note: note
      });
      if (note) { owe(s, note, card.title, s.queued); }
      s.queued++;
    });

    // The warner turns one hidden consequence into a note (DESIGN.md 11.3).
    warn(s, rng, notes);

    // 5. Promotion: accept and rise, or refuse and wait (DESIGN.md 8.4).
    if (card.kind === "promotion") {
      if (choice.promote) {
        nickname = promote(s);
        promoted = { id: pack.ranks[s.rankIndex].id, title: rankTitle(s) };
      } else {
        s.flags.refusals = { v: (s.flags.refusals ? s.flags.refusals.v : 0) + 1, t: s.turn };
        s.refusedAt = s.turn;
      }
    }

    // 6. Demotion: one rank down; nothing at the lowest (DESIGN.md 14.16).
    if (choice.down && s.rankIndex > 0) { demoted = demote(s); }

    // 7. Ongoing effects: stops, a start, then one season of drift
    // (DESIGN.md 14.16). A lifeline's second choice in a season starts and
    // stops effects but does not drift again.
    choice.stop.forEach(function (id) {
      var running = s.ongoing.filter(function (other) { return other.id === id; })[0];
      if (!running) { return; }
      s.ongoing.splice(s.ongoing.indexOf(running), 1);
      stopped.push({ id: running.id, label: running.label });
    });
    if (choice.ongoing) {
      effect = {
        id: choice.ongoing.id,
        // A name used inside sentences ("Because of: the Bakery loan"), so
        // it keeps the case it was written in.
        label: T.render(choice.ongoing.label, scopeOf(s, s.current.fill, "card " + card.id + " ongoing label"), rng),
        per: JSON.parse(JSON.stringify(choice.ongoing.per)),
        left: choice.ongoing.seasons,
        until: choice.ongoing.until ? JSON.parse(JSON.stringify(choice.ongoing.until)) : null,
        from: card.title,
        choice: s.current[side].label,
        at: s.turn,
        order: s.ongoingOrder++
      };
      made = withEffect(s.ongoing, effect);
      if (made.started) {
        s.ongoing = made.list;
        if (made.replaced) { stopped.push({ id: made.replaced.id, label: made.replaced.label }); }
        started.push({ id: effect.id, label: effect.label, per: JSON.parse(JSON.stringify(effect.per)), left: effect.left,
          note: choice.ongoing.note ? T.capitalize(T.render(choice.ongoing.note, scopeOf(s, s.current.fill, "card " + card.id + " ongoing note"), rng)) : null });
        if (started[0].note) { notes.push(started[0].note); }
      }
    }
    pack.meters.forEach(function (m) { settledMeters[m.id] = s.meters[m.id]; });
    if (s.driftTurn !== s.turn) {
      s.driftTurn = s.turn;
      drifted = applyDrift(s, stopped);
    }

    // The aftermath line, chosen after the effects have landed.
    line = T.pick(lines, s, null, rng);
    text = line ? T.capitalize(T.render(line.parts, scopeOf(s, s.current.fill, "card " + card.id + " result"), rng)) : null;

    // The ending check. A story ending named by the choice comes first. Then
    // any meter at an edge, in the pack's priority order, with the origin's
    // replacement if it has one. A lifeline can hold off a meter ending.
    if (choice.end) {
      pending = choice.end;
    } else {
      origin = originOf(s);
      for (i = 0; i < pack.endingPriority.length && !pending; i++) {
        name = pack.endingPriority[i];
        edge = s.meters[name] <= 0 ? "min" : (s.meters[name] >= 100 ? "max" : null);
        if (edge) {
          pending = (name in origin.ends && origin.ends[name][edge]) || pack.meters[pack.meterIndex[name]].ends[edge];
        }
      }
      lifeline = pending ? findLifeline(s, name, edge) : null;
    }

    // The cause: this choice, or, when drift alone took the meter to its
    // edge, the effect and the choice that started it.
    cause = { card: card.title, choice: s.current[side].label, ongoing: null, at: null };
    if (pending && !choice.end && settledMeters[name] !== s.meters[name]) {
      driver = driftCause(drifted.applied, name, edge);
      if (driver) { cause = { card: driver.from, choice: driver.choice, ongoing: { id: driver.id, label: driver.label }, at: driver.at }; }
    }
    s.lifeline = lifeline ? { card: lifeline.id, ending: pending, cause: cause } : null;
    s.pending = pending && !lifeline ? { ending: pending, card: cause.card, choice: cause.choice, ongoing: cause.ongoing, at: cause.at } : null;
    s.result = { side: side, text: text, changes: changes, notes: notes, promoted: promoted, nickname: nickname, demoted: demoted,
      started: started, stopped: stopped, drift: drifted.drift };
    s.phase = "result";
    mark(s);
  }

  function finish(s, rng) {
    var pack = s.pack;
    var ending = pack.endings[s.pending.ending];
    var scope = scopeOf(s, null, "ending " + ending.id);
    var variant = T.pick(ending.text, s, null, rng);
    var life = lifeOf(s);
    var opened = opens(pack, life);
    var outcome = Game.store.finish(pack, {
      daily: s.daily ? {
        date: s.daily,
        entry: { origin: s.originId, name: s.player.name, ending: ending.id, type: ending.type || "", seasons: s.turn, rank: pack.ranks[s.rankIndex].id, legacy: s.legacy }
      } : null,
      originId: s.originId,
      rankIndex: s.rankIndex,
      peakIndex: s.peak,
      legacy: s.legacy,
      seasons: s.turn,
      endingId: ending.id,
      shown: Object.keys(s.shown),
      fills: s.fills,
      life: life,
      opened: opened.map(function (origin) { return origin.id; })
    });
    s.ending = {
      id: ending.id,
      title: ending.title,
      type: ending.type,
      text: variant ? T.capitalize(T.render(variant.parts, scope, rng)) : "",
      epitaph: ending.epitaph ? T.capitalize(T.render(ending.epitaph, scope, rng)) : "",
      art: K.art(pack, ending.art, ending.art == null && ending.type ? "end-" + ending.type : null),
      originOnly: ending.originOnly,
      isNew: outcome.isNew,
      cause: { card: s.pending.card, choice: s.pending.choice, ongoing: s.pending.ongoing || null, ago: s.pending.ongoing && s.pending.at != null ? ago(s, s.turn - s.pending.at) : null },
      newRecords: outcome.newRecords,
      looseEnds: looseEnds(s),
      opened: opened.map(function (origin) { return { id: origin.id, title: origin.title, art: K.art(pack, origin.art) }; }),
      // A daily career (14.25): practice when this pack already had a
      // finished daily for the date, so this one does not count for it.
      daily: s.daily ? { date: s.daily, practice: outcome.practice === true } : null
    };
    s.ending.commendations = commend(s, ending);
    s.phase = "ended";
    s.current = null;
    s.result = null;
    s.pending = null;
  }

  // The commendations this finished career meets (DESIGN.md 14.26), kept
  // on the device with the date and the career's name: [{ id, title, text,
  // first }] in pack order, first when this device had not earned it before.
  // Read after the records, so a daily career counts toward its own streak.
  function commend(s, ending) {
    var pack = s.pack;
    var streakNow = null;
    var met = pack.commendations.filter(function (c) {
      var w = c.when;
      if (w.origin && w.origin.indexOf(s.originId) < 0) { return false; }
      if (w.ending && w.ending.indexOf(ending.id) < 0) { return false; }
      if (w.type && ending.type !== w.type) { return false; }
      if (w.natural && !ending.natural) { return false; }
      if (w.rank && s.peak < w.rank.min) { return false; }
      if (w.seasons && ((w.seasons.min != null && s.turn < w.seasons.min) || (w.seasons.max != null && s.turn > w.seasons.max))) { return false; }
      if (w.legacy && s.legacy < w.legacy.min) { return false; }
      if (w.flags && !w.flags.every(function (name) { return s.flags[name] && s.flags[name].v; })) { return false; }
      if (w.daily && !s.daily) { return false; }
      if (w.streak) {
        if (streakNow == null) { streakNow = streak(Game.today()).current; }
        if (streakNow < w.streak.min) { return false; }
      }
      return true;
    });
    var first = Game.store.commend(pack.id, met.map(function (c) { return c.id; }), s.player.name, Game.today());
    return met.map(function (c) { return { id: c.id, title: c.title, text: c.text, first: first.indexOf(c.id) >= 0 }; });
  }

  // Every commendation of a pack, earned or not (DESIGN.md 14.26): [{ id,
  // title, text, hint, earned: { date, name, count } | null }], in pack
  // order. Empty for a pack with none, or one this page did not load.
  Game.commendations = function (packId) {
    var pack = null;
    var kept;
    try { pack = typeof packId === "string" ? K.get(packId) : null; } catch (error) { pack = null; }
    if (!pack) { return []; }
    kept = Game.store.data(pack.id).commended;
    return pack.commendations.map(function (c) {
      var got = Object.prototype.hasOwnProperty.call(kept, c.id) ? kept[c.id] : null;
      return { id: c.id, title: c.title, text: c.text, hint: c.hint, earned: got ? { date: got.date, name: got.name, count: got.count } : null };
    });
  };

  // ---- Lifelines (DESIGN.md 7.5 and 14.7) ------------------------------------------

  // The first lifeline card, in pack order, that intercepts this meter edge,
  // has not fired this run, and can be shown now. None once the run has used
  // its lifelines.
  function findLifeline(s, meter, edge) {
    var pack = s.pack;
    var used = s.flags.lifelines_used ? s.flags.lifelines_used.v : 0;
    var i, card;
    if (used >= pack.tuning.lifelines) { return null; }
    for (i = 0; i < pack.deck.lifeline.length; i++) {
      card = pack.deck.lifeline[i];
      if (card.intercepts.meter !== meter || card.intercepts.edge !== edge || s.shown[card.id]) { continue; }
      if (card.when && !C.check(card.when, s)) { continue; }
      if (castReady(card, s) && T.canFill(card, s)) { return card; }
    }
    return null;
  }

  // The lifeline is shown in the same season, in place of the ending. The
  // meter stays at its edge until the lifeline's choice moves it.
  function showLifeline(s, rng) {
    var hold = s.lifeline;
    var card = s.pack.cards[hold.card];
    var dealt = deal(card, s, rng);
    s.lifeline = null;
    if (!dealt) {
      s.pending = { ending: hold.ending, card: hold.cause.card, choice: hold.cause.choice, ongoing: hold.cause.ongoing || null, at: hold.cause.at == null ? null : hold.cause.at };
      finish(s, rng);
      return;
    }
    s.flags.lifelines_used = { v: (s.flags.lifelines_used ? s.flags.lifelines_used.v : 0) + 1, t: s.turn };
    s.shown[card.id] = { n: 1, last: s.turn };
    rememberFill(s, dealt);
    rememberPeople(s, dealt);
    s.lastSpeaker = dealt.speakerCast;
    dealt.stops = { id: hold.ending, title: s.pack.endings[hold.ending].title };
    s.current = dealt;
    s.result = null;
    s.phase = "card";
  }

  function next(s, rng) {
    if (s.phase === "origin") {
      beginTurn(s, rng);
    } else if (s.phase === "result") {
      if (s.pending) { finish(s, rng); } else if (s.lifeline) { showLifeline(s, rng); } else { beginTurn(s, rng); }
    } else {
      fail("next() only works on the origin screen and after a choice. The phase is \"" + s.phase + "\"." +
        (s.phase === "ended" ? " Start a new run with Game.newRun()." : " Call choose() first."));
    }
  }

  // ---- The view (DESIGN.md 14.4) -------------------------------------------------------
  // A fresh copy every time. Every string is final.

  function copyPer(per) {
    var out = {};
    Object.keys(per).forEach(function (id) { out[id] = per[id]; });
    return out;
  }

  // A copy of an art object for the view. Its words (alt, 14.27) are worked
  // out now, so they follow the language in use and the name shown with it.
  function copyArt(art, pack, name) {
    return { key: art.key, shape: art.shape, tint: art.tint, src: art.src, sprite: art.sprite, alt: K.alt(pack, art, name) };
  }

  function view(s) {
    var pack = s.pack;
    var t = pack.tuning;
    var origin = originOf(s);
    var turn = s.turn < 1 ? 1 : s.turn;
    var year = Math.floor((turn - 1) / t.turnsPerYear) + 1;
    var now = s.current;
    var out = {
      phase: s.phase,
      seed: s.seed,
      daily: s.daily,
      turn: s.turn,
      calendar: { season: seasonName(s.season), year: year, age: s.player.age + year - 1 },
      player: { name: s.player.name, nick: s.player.nick },
      origin: { id: origin.id, title: origin.title, blurb: s.blurb, art: K.art(pack, origin.art, null, origin.title) },
      rank: { id: pack.ranks[s.rankIndex].id, title: rankTitle(s) },
      legacy: s.legacy,
      meters: pack.meters.map(function (meter) {
        var value = s.meters[meter.id];
        var band = 0;
        while (band < t.bandEdges.length && value > t.bandEdges[band]) { band++; }
        return {
          id: meter.id,
          name: meter.name,
          value: value,
          band: meter.bands[band],
          danger: value <= t.dangerLow || value >= t.dangerHigh,
          notch: notchOf(s, meter.id),
          art: K.art(pack, meter.art, null, meter.name)
        };
      }),
      card: null,
      result: null,
      ending: null,
      history: s.history.map(function (entry) {
        var meters = {};
        Object.keys(entry.meters).forEach(function (id) { meters[id] = entry.meters[id]; });
        return { turn: entry.turn, meters: meters, rank: entry.rank };
      }),
      ledger: {
        owed: s.owed.slice().reverse().map(function (line) {
          return { text: line.text, turn: line.turn, card: line.card, settled: line.settled, settledTurn: line.settledTurn };
        }),
        people: people(s)
      },
      last: s.last ? Game.store.describe(pack, s.last) : null,
      heir: s.heir,
      chosen: s.chosen,
      // Running effects, oldest first; left is null until stopped (14.16).
      ongoing: s.ongoing.map(function (e) { return { id: e.id, label: e.label, per: copyPer(e.per), left: e.left }; })
    };

    if (now && (s.phase === "card" || s.phase === "result")) {
      out.card = {
        id: now.id,
        title: pack.cards[now.id].title,
        kind: pack.cards[now.id].kind,
        speaker: now.speaker ? { name: now.speaker.name, line: now.speaker.line, portrait: copyArt(now.speaker.portrait, pack, now.speaker.name) } : null,
        background: copyArt(now.background, pack),
        text: now.text,
        // The names, places, and titles filled into the text (14.17), or
        // null for a card dealt before the engine kept them.
        names: Array.isArray(now.names) ? now.names.slice() : null,
        limit: textLimit(),
        left: { label: now.left.label },
        right: { label: now.right.label },
        because: now.because ? { title: now.because.title, ago: ago(s, s.turn - now.because.at) } : null,
        stops: now.stops ? { id: now.stops.id, title: now.stops.title } : null
      };
    }
    if (s.phase === "result" && s.result) {
      out.result = {
        side: s.result.side,
        text: s.result.text,
        changes: s.result.changes.map(function (change) { return { meter: change.meter, delta: change.delta }; }),
        notes: s.result.notes.slice(),
        promoted: s.result.promoted ? { id: s.result.promoted.id, title: s.result.promoted.title } : null,
        nickname: s.result.nickname || null,
        // What next() brings, without naming it, so an auto-advance knows to
        // wait (DESIGN.md 14.15): the ending, or a lifeline card.
        ends: !!s.pending,
        lifeline: !!s.lifeline,
        // Demotion and ongoing effects (DESIGN.md 14.16).
        demoted: s.result.demoted ? { id: s.result.demoted.id, title: s.result.demoted.title, from: { id: s.result.demoted.from.id, title: s.result.demoted.from.title } } : null,
        started: (s.result.started || []).map(function (e) { return { id: e.id, label: e.label, per: copyPer(e.per), left: e.left, note: e.note }; }),
        stopped: (s.result.stopped || []).map(function (e) { return { id: e.id, label: e.label }; }),
        drift: (s.result.drift || []).map(function (d) { return { meter: d.meter, delta: d.delta }; })
      };
    }
    if (s.phase === "ended" && s.ending) {
      out.ending = {
        id: s.ending.id,
        title: s.ending.title,
        type: s.ending.type,
        text: s.ending.text,
        epitaph: s.ending.epitaph,
        art: copyArt(s.ending.art, pack, s.ending.title),
        originOnly: s.ending.originOnly,
        isNew: s.ending.isNew,
        cause: { card: s.ending.cause.card, choice: s.ending.cause.choice,
          ongoing: s.ending.cause.ongoing ? { id: s.ending.cause.ongoing.id, label: s.ending.cause.ongoing.label } : null, ago: s.ending.cause.ago },
        newRecords: s.ending.newRecords.slice(),
        looseEnds: s.ending.looseEnds.map(function (end) { return { text: end.text, due: end.due }; }),
        opened: s.ending.opened.map(function (origin) { return { id: origin.id, title: origin.title, art: copyArt(origin.art, pack, origin.title) }; }),
        daily: s.ending.daily ? { date: s.ending.daily.date, practice: s.ending.daily.practice } : null,
        commendations: s.ending.commendations.map(function (c) { return { id: c.id, title: c.title, text: c.text, first: c.first }; })
      };
    }
    return out;
  }

  // The whole state as plain data. For tools and tests only: the interface
  // draws from view().
  function snapshot(s, rng) {
    return JSON.parse(JSON.stringify({
      seed: s.seed, phase: s.phase, turn: s.turn, season: s.season, originId: s.originId,
      rank: s.pack.ranks[s.rankIndex].id, rankTurns: s.rankTurns, legacy: s.legacy,
      meters: s.meters, flags: s.flags, cast: s.cast, player: s.player, intro: s.intro,
      shown: s.shown, arcLast: s.arcLast, lastSpeaker: s.lastSpeaker, queue: s.queue, queueRun: s.queueRun, queued: s.queued, current: s.current,
      refusedAt: s.refusedAt, fallbacks: s.fallbacks, lifeline: s.lifeline, pending: s.pending, history: s.history, fills: s.fills, owed: s.owed, last: s.last, heir: s.heir, chosen: s.chosen,
      ongoing: s.ongoing, ongoingOrder: s.ongoingOrder, driftTurn: s.driftTurn, demoteRun: s.demoteRun, met: s.met, daily: s.daily, peak: s.pack.ranks[s.peak].id, rng: rng.state()
    }));
  }

  // ---- Saving and resuming (DESIGN.md 6.2 and 16) -----------------------------------------
  // The run is saved after it starts and after every choose and next, in the
  // pack's storage entry, and forgotten when it ends. One career at a time.

  var SAVE_VERSION = 1;
  var SAVED = ["seed", "phase", "turn", "season", "originId", "rankStart", "rankTurns", "legacy", "meters", "flags", "cast", "player",
    "blurb", "intro", "shown", "arcLast", "lastSpeaker", "queue", "queueRun", "queued", "warnedAt", "renames", "refusedAt", "fallbacks", "lifeline", "current", "result", "pending", "history", "fills", "owed", "last", "heir", "chosen", "ongoing", "ongoingOrder", "driftTurn", "demoteRun", "met", "daily"];

  function persist(s, rng) {
    var out = null;
    if (s.phase !== "ended") {
      out = { version: SAVE_VERSION, rank: s.pack.ranks[s.rankIndex].id, rng: rng.state() };
      SAVED.forEach(function (key) { out[key] = s[key]; });
      out.peak = s.pack.ranks[s.peak].id;
      out = JSON.parse(JSON.stringify(out));
      // A sprite comes from the pack, so the save keeps only the art's key,
      // shape, tint, and src (DESIGN.md 14.22: a 48 by 64 scene was 7 KB of
      // every saved run).
      // The fills of cards this run has not shown are the records' own, so
      // only this run's are saved; resuming lays them over the records'.
      out.fills = {};
      Object.keys(s.shown).forEach(function (id) { if (s.fills[id]) { out.fills[id] = s.fills[id].slice(); } });
      if (out.current) {
        out.current.background = savedArt(out.current.background);
        if (out.current.speaker) { out.current.speaker.portrait = savedArt(out.current.speaker.portrait); }
      }
    }
    Game.store.saveRun(s.pack.id, out, !!s.daily);
  }

  function savedArt(art) {
    return isObject(art) ? { key: art.key, shape: art.shape, tint: art.tint, src: art.src } : art;
  }

  // The art object for a saved one: the pack's own when it still has the key,
  // otherwise what was saved, drawn as its shape.
  function freshArt(pack, art) {
    if (!isObject(art)) { return K.art(pack, null, "unknown"); }
    if (typeof art.key === "string" && pack.art[art.key]) { return K.art(pack, art.key); }
    return { key: typeof art.key === "string" ? art.key : null, shape: typeof art.shape === "string" ? art.shape : "unknown",
      tint: typeof art.tint === "string" ? art.tint : null, src: typeof art.src === "string" ? art.src : null, sprite: null };
  }

  // Copies a card id -> hashes map, keeping only cards the pack has and at
  // most 3 short strings each.
  function copyFills(from, to, pack) {
    Object.keys(from || {}).forEach(function (id) {
      var list = Array.isArray(from[id]) ? from[id].filter(function (h) { return typeof h === "string" && h.length > 0 && h.length < 16; }) : [];
      if (id in pack.cards && list.length) { to[id] = list.slice(-3); }
    });
  }

  function isObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function copyMap(source) {
    var out = Object.create(null);
    var key;
    for (key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) { out[key] = source[key]; }
    }
    return out;
  }

  // A saved run, checked against the pack as it is now. Returns { s, rng }, or
  // null when the save is unreadable or names content that no longer exists.
  // Running effects from a save; any that names a meter the pack no longer
  // has, or is malformed, is dropped.
  function reviveOngoing(pack, list) {
    return (Array.isArray(list) ? list : []).filter(function (e) {
      return isObject(e) && typeof e.id === "string" && typeof e.label === "string" && isObject(e.per) &&
        Object.keys(e.per).every(function (id) { return id in pack.meterIndex && typeof e.per[id] === "number"; }) &&
        (e.left === null || typeof e.left === "number") && typeof e.at === "number" && typeof e.order === "number";
    }).slice(0, ONGOING_MAX);
  }

  function revive(pack, saved) {
    var s, rng, card, id, i, def;
    if (!isObject(saved) || saved.version !== SAVE_VERSION) { return null; }
    if (["origin", "card", "result"].indexOf(saved.phase) < 0) { return null; }
    if (typeof saved.seed !== "number" || typeof saved.turn !== "number" || typeof saved.legacy !== "number") { return null; }
    if (!(saved.originId in pack.originIndex) || !(saved.rank in pack.rankIndex)) { return null; }
    if (!isObject(saved.meters) || !isObject(saved.flags) || !isObject(saved.cast) || !isObject(saved.player)) { return null; }
    if (!isObject(saved.shown) || !isObject(saved.arcLast) || !Array.isArray(saved.intro) || !Array.isArray(saved.queue)) { return null; }

    s = {
      pack: pack,
      seed: saved.seed,
      phase: saved.phase,
      turn: saved.turn,
      season: pack.tuning.seasons.indexOf(saved.season) >= 0 ? saved.season : seasonOf(pack, saved.turn),
      originId: saved.originId,
      rankIndex: pack.rankIndex[saved.rank],
      rankStart: saved.rankStart,
      rankTurns: saved.rankTurns,
      legacy: saved.legacy,
      meters: Object.create(null),
      flags: copyMap(saved.flags),
      cast: Object.create(null),
      player: saved.player,
      blurb: typeof saved.blurb === "string" ? saved.blurb : "",
      intro: saved.intro,
      shown: copyMap(saved.shown),
      arcLast: copyMap(saved.arcLast),
      lastSpeaker: saved.lastSpeaker || null,
      seenBefore: Object.create(null),
      fills: Object.create(null),
      queue: saved.queue,
      queueRun: saved.queueRun || 0,
      queued: saved.queued || 0,
      warnedAt: typeof saved.warnedAt === "number" ? saved.warnedAt : null,
      renames: saved.renames || 0,
      refusedAt: typeof saved.refusedAt === "number" ? saved.refusedAt : null,
      fallbacks: isObject(saved.fallbacks) ? copyMap(saved.fallbacks) : Object.create(null),
      lifeline: isObject(saved.lifeline) ? saved.lifeline : null,
      current: saved.current || null,
      result: saved.result || null,
      pending: saved.pending || null,
      history: [],
      owed: [],
      last: Game.store.life(saved.last),   // the life before, as it was when this career began
      heir: saved.heir === true,
      chosen: saved.chosen === true,
      // A save from before ongoing effects and demotion loads with nothing
      // running (DESIGN.md 14.16).
      ongoing: reviveOngoing(pack, saved.ongoing),
      ongoingOrder: typeof saved.ongoingOrder === "number" ? saved.ongoingOrder : 0,
      driftTurn: typeof saved.driftTurn === "number" ? saved.driftTurn : (saved.phase === "result" ? saved.turn : 0),
      demoteRun: typeof saved.demoteRun === "number" ? saved.demoteRun : 0,
      met: savedMet(saved.met),
      daily: isDate(saved.daily) ? saved.daily : null,
      peak: 0,
      ending: null
    };
    s.peak = typeof saved.peak === "string" && saved.peak in pack.rankIndex ? Math.max(pack.rankIndex[saved.peak], s.rankIndex) : s.rankIndex;

    for (i = 0; i < pack.meters.length; i++) {
      id = pack.meters[i].id;
      if (typeof saved.meters[id] !== "number" || saved.meters[id] < 0 || saved.meters[id] > 100) { return null; }
      s.meters[id] = saved.meters[id];
    }
    // A character added to the pack since the save starts as the cast file
    // says. A memory the pack no longer has is forgotten.
    for (i = 0; i < pack.castIds.length; i++) {
      id = pack.castIds[i];
      def = pack.cast[id];
      if (isObject(saved.cast[id])) {
        s.cast[id] = saved.cast[id];
        if (!Array.isArray(s.cast[id].memories)) { return null; }
        s.cast[id].memories = s.cast[id].memories.filter(function (memory) { return memory in def.memories; });
      } else {
        s.cast[id] = { bond: def.bond, status: def.status, line: def.line, memories: [] };
      }
    }
    // Content changes between a save and its resume (DESIGN.md 14.18): a card,
    // ending, or twist the pack no longer has is dropped from what is still to
    // come, instead of losing the whole run.
    s.intro = s.intro.filter(function (cardId) { return cardId in pack.cards; });
    s.queue = s.queue.filter(function (entry) { return isObject(entry) && entry.card in pack.cards && pack.cards[entry.card].kind === "scheduled"; });
    if (s.pending && !(isObject(s.pending) && s.pending.ending in pack.endings)) { s.pending = null; }
    if (s.lifeline && !(isObject(s.lifeline) && s.lifeline.card in pack.cards && pack.cards[s.lifeline.card].kind === "lifeline" && s.lifeline.ending in pack.endings && isObject(s.lifeline.cause))) { s.lifeline = null; }
    if (s.phase !== "origin") {
      if (s.phase === "result" && !isObject(s.result)) { return null; }
      card = isObject(s.current) && pack.cards[s.current.id];
      // The card on the table is gone, or has fewer choices than it had: deal
      // again (see redeal below).
      if (!card || !isObject(s.current.left) || !isObject(s.current.right) || !card.left[s.current.left.index] || !card.right[s.current.right.index]) { s.redeal = true; }
      if (!s.redeal && s.current.twist && !twistById(pack, s.current.twist)) { s.current.twist = null; }
      // The card's art is saved without its sprite (see persist): draw it
      // from the pack again, so it also follows art the pack has redrawn.
      if (!s.redeal) {
        s.current.background = freshArt(pack, s.current.background);
        if (isObject(s.current.speaker)) { s.current.speaker.portrait = freshArt(pack, s.current.speaker.portrait); }
      }
    }

    // The Ledger's lines are only shown, so a bad one is dropped instead of the
    // run. A save from before the Ledger comes back with none.
    (Array.isArray(saved.owed) ? saved.owed : []).forEach(function (line) {
      var settled, order;
      if (!isObject(line) || typeof line.text !== "string" || typeof line.turn !== "number") { return; }
      settled = typeof line.settled === "string" ? line.settled : null;
      order = typeof line.order === "number" ? line.order : null;
      // An open line must still point at a queued card.
      if (settled == null && !s.queue.some(function (entry) { return entry.order === order; })) { return; }
      s.owed.push({
        text: line.text,
        turn: line.turn,
        card: typeof line.card === "string" ? line.card : "",
        order: order,
        settled: settled,
        settledTurn: typeof line.settledTurn === "number" ? line.settledTurn : null
      });
    });

    // The history is only drawn, so a bad entry is dropped instead of the run.
    // A save from before history existed comes back with none.
    (Array.isArray(saved.history) ? saved.history : []).forEach(function (entry) {
      var meters = {};
      if (!isObject(entry) || typeof entry.turn !== "number" || !isObject(entry.meters) || typeof entry.rank !== "string") { return; }
      if (!pack.meters.every(function (meter) { return typeof entry.meters[meter.id] === "number"; })) { return; }
      pack.meters.forEach(function (meter) { meters[meter.id] = entry.meters[meter.id]; });
      s.history.push({ turn: entry.turn, meters: meters, rank: entry.rank });
    });

    // The records' fills, then the run's own on top (a save before
    // Milestone 20 kept all of them, which comes to the same). A daily
    // career has only its own (14.25).
    if (!s.daily) {
      Game.store.data(pack.id).seen.forEach(function (cardId) { s.seenBefore[cardId] = true; });
      copyFills(Game.store.data(pack.id).fills, s.fills, pack);
    }
    if (isObject(saved.fills)) { copyFills(saved.fills, s.fills, pack); }
    rng = R.create(s.seed, "run");
    rng.restore(saved.rng);
    // A card that is gone is replaced by a new one in the same season. After
    // a choice was made on it, the run moves on to the next season instead,
    // since the result belonged to that card.
    if (s.redeal) {
      delete s.redeal;
      try {
        if (s.phase === "card") {
          show(s, draw(s, rng));
        } else {
          s.pending = null;
          s.lifeline = null;
          beginTurn(s, rng);
        }
      } catch (error) {
        return null;
      }
    }
    return { s: s, rng: rng };
  }

  // ---- The player's name (DESIGN.md 14.4) ---------------------------------------------

  var NAME_MAX = 30;

  // A typed name, trimmed, or null for none. Too long or not text throws.
  function typedName(name) {
    var text;
    if (name == null) { return null; }
    if (typeof name !== "string") { fail("A name must be text. Got " + JSON.stringify(name) + "."); }
    text = name.replace(/\s+/g, " ").trim();
    if (!text) { return null; }
    if (text.length > NAME_MAX) { fail("A name can be " + NAME_MAX + " characters at most. \"" + text + "\" has " + text.length + "."); }
    return text;
  }

  // The player's name, and the origin blurb that may quote it.
  function setName(s, typed, rng) {
    var origin = originOf(s);
    var person, words;
    if (typed) {
      words = typed.split(" ");
      s.player.first = words[0];
      s.player.last = words.length > 1 ? words[words.length - 1] : "";
      s.player.name = typed;
    } else {
      person = namePlayer(s.pack, origin, s.player.pronoun, s, rng);
      if (!person) { return; }
      s.player.first = person.first;
      s.player.last = person.last;
      s.player.name = person.name;
    }
    s.blurb = T.capitalize(T.render(origin.blurb, scopeOf(s, null, "origin " + origin.id + " blurb"), R.create(s.seed, "blurb-" + s.renames)));
  }

  function rename(s, name) {
    var typed;
    if (s.phase !== "origin") { fail("rename() only works on the origin screen, before the first card. The phase is \"" + s.phase + "\"."); }
    typed = typedName(name);
    s.renames += 1;
    setName(s, typed, R.create(s.seed, "player-" + s.renames));
  }

  function makeRun(s, rng) {
    return {
      view: function () { return view(s); },
      preview: function (side) { return preview(s, side); },
      rename: function (name) { rename(s, name); persist(s, rng); return view(s); },
      choose: function (side) { choose(s, rng, side); persist(s, rng); return view(s); },
      next: function () { next(s, rng); persist(s, rng); return view(s); },
      _state: function () { return snapshot(s, rng); }
    };
  }

  // The saved run of a pack, checked, or null. A save that no longer fits the
  // pack is forgotten here, and the records stay.
  // daily: the daily career's slot (14.25) instead of the normal one.
  function savedOf(packId, daily) {
    var pack = typeof packId === "string" ? K.get(packId) : null;
    var stored, out;
    if (!pack || pack.fatal.length) { return null; }
    stored = daily ? Game.store.data(pack.id).dailyRun : Game.store.data(pack.id).run;
    if (!stored) { return null; }
    out = revive(pack, stored);
    // A save in the wrong slot is no save of that slot.
    if (out && !!out.s.daily !== !!daily) { out = null; }
    if (!out) { Game.store.saveRun(pack.id, null, !!daily); }
    return out;
  }

  // { daily: true } picks the daily slot.
  function wantsDaily(options) {
    return !!options && typeof options === "object" && options.daily === true;
  }

  // ---- Game.newRun ---------------------------------------------------------------------

  function hint(packId) {
    var about = Game.problems().filter(function (line) { return line.indexOf(packId) >= 0; }).slice(0, 3);
    return about.length ? " " + about.join(" ") : "";
  }

  // options: pack (an id; the first installed pack if left out), seed (a
  // number), origin (an id), chosen (true when the player picked origin, which
  // must then be open; without it origin forces any, for testing), name
  // (typed by the player). A new run replaces the saved one. One still at the
  // origin screen was never a career: nothing was counted or kept for it, so
  // replacing it leaves the records as they were (DESIGN.md 14.14).
  Game.newRun = function (options) {
    var packId, pack, seed, origin, s, rng, name;
    options = options || {};
    if (!Game._loaded()) { fail("The game is still loading. Start a run from inside Game.ready()."); }
    packId = options.pack != null ? options.pack : Game.loadedPacks()[0];
    if (packId == null) { fail("No pack is installed. content/packs.js must call Game.packs([...])." + hint("content/packs.js")); }
    pack = K.get(packId);
    if (!pack) { fail("The pack \"" + packId + "\" did not load." + hint(String(packId))); }
    if (pack.fatal.length) { fail("The pack \"" + packId + "\" cannot run. " + pack.fatal.join(" ")); }
    if (options.daily != null) { return dailyRun(pack, options.daily); }
    seed = options.seed == null ? R.randomSeed() : Number(options.seed);
    if (!isFinite(seed)) { fail("A seed must be a number."); }

    if (options.chosen === true) {
      if (options.origin == null) { fail("A chosen run needs the origin the player picked: Game.newRun({ origin: id, chosen: true })."); }
      if (!(options.origin in pack.originIndex)) { fail("The pack \"" + pack.id + "\" has no origin called \"" + options.origin + "\"."); }
      if (!Game.store.isOpen(pack, pack.origins[pack.originIndex[options.origin]])) {
        fail("The origin \"" + options.origin + "\" is still closed on this device, so it cannot be chosen. Only open origins can (Game.records(id).open lists them).");
      }
    }
    origin = drawOrigin(pack, seed, options.origin, Game.store.data(pack.id).lastOrigin);
    name = typedName(options.name);
    s = start(pack, origin, seed);
    s.chosen = options.chosen === true;
    if (name) { setName(s, name, null); }
    Game.store.data(pack.id).seen.forEach(function (cardId) { s.seenBefore[cardId] = true; });
    copyFills(Game.store.data(pack.id).fills, s.fills, pack);
    rng = R.create(seed, "run");
    persist(s, rng);   // a new career replaces the one that was saved
    return makeRun(s, rng);
  };

  // A daily career (DESIGN.md 14.25): the seed from the pack and the date,
  // an origin open from the start, and nothing from the device's history:
  // no last life (so no heir, Before you, or carry), no cards seen before,
  // no fills from earlier careers. Seed, origin, chosen, and name are not
  // taken. It goes in the pack's daily slot, so the normal one is untouched.
  function dailyRun(pack, date) {
    var seed, s, rng;
    if (!isDate(date)) { fail("A daily career needs its date as \"YYYY-MM-DD\", such as Game.today()."); }
    seed = dailySeed(pack.id, date);
    s = start(pack, drawDailyOrigin(pack, seed), seed, date);
    rng = R.create(seed, "run");
    persist(s, rng);
    return makeRun(s, rng);
  }

  // What a Continue button needs to say, or null when there is nothing to
  // continue. Usable before any run. { daily: true } asks about the daily
  // slot, and the answer gains daily: { date }.
  Game.savedRun = function (packId, options) {
    var out, v, daily = wantsDaily(options);
    if (!Game._loaded()) { return null; }
    out = savedOf(packId != null ? packId : Game.loadedPacks()[0], daily);
    if (!out) { return null; }
    v = view(out.s);
    v = { origin: { id: v.origin.id, title: v.origin.title }, rank: v.rank, turn: v.turn, calendar: v.calendar };
    if (daily) { v.daily = { date: out.s.daily }; }
    return v;
  };

  // Whether the pack has a career saved, read from storage alone, so the
  // title screen's picker can say so for a pack this page did not load
  // (DESIGN.md 14.23). savedRun says more, for a loaded pack.
  Game.hasSavedRun = function (packId, options) {
    var d, run;
    if (typeof packId !== "string" || Game.packs().indexOf(packId) < 0) { return false; }
    d = Game.store.data(packId);
    run = d ? (wantsDaily(options) ? d.dailyRun : d.run) : null;
    return !!(run && typeof run === "object");
  };

  // The saved career, in the phase it was saved in.
  Game.resumeRun = function (packId, options) {
    var out, daily = wantsDaily(options);
    if (!Game._loaded()) { fail("The game is still loading. Continue a run from inside Game.ready()."); }
    packId = packId != null ? packId : Game.loadedPacks()[0];
    out = savedOf(packId, daily);
    if (!out) { fail("There is no saved " + (daily ? "daily " : "") + "career to continue for the pack \"" + packId + "\". Check Game.savedRun(" + (daily ? "id, { daily: true }" : "") + ") first."); }
    return makeRun(out.s, out.rng);
  };

  // ---- Samples, for the tools -------------------------------------------------------

  // One filled copy of a card, for the card generator's checks and its review
  // screen (DESIGN.md 21). It starts a fresh career with each origin in turn,
  // at each rank the card allows, and deals the card there. Only the card's
  // rank and origin conditions are read: the rest would need a career played
  // into the right shape. Both result lines are rendered as if chosen.
  // Returns null when the card is unknown or no career can fill it.
  function sample(packId, cardId, seed) {
    var pack = typeof packId === "string" ? K.get(packId) : null;
    var card = pack && typeof cardId === "string" && cardId in pack.cards ? pack.cards[cardId] : null;
    var gate = {};
    var o, i, origin, s, rng, dealt;
    if (!card || pack.fatal.length || !pack.origins.length) { return null; }
    seed = seed == null ? 1 : Number(seed);
    if (!isFinite(seed)) { fail("A seed must be a number."); }
    if (card.when && "rank" in card.when) { gate.rank = card.when.rank; }
    if (card.when && "origin" in card.when) { gate.origin = card.when.origin; }
    for (o = 0; o < pack.origins.length; o++) {
      origin = pack.origins[(Math.abs(Math.floor(seed)) + o) % pack.origins.length];
      for (i = 0; i < pack.ranks.length; i++) {
        s = start(pack, origin, seed);
        s.rankIndex = i;
        s.phase = "card";
        s.turn = 1;
        if (!C.check(gate, s)) { continue; }
        rng = R.create(seed, "sample");
        dealt = deal(card, s, rng, null);
        if (dealt) { return sampleOut(s, rng, card, dealt); }
      }
    }
    return null;
  }

  function sampleOut(s, rng, card, dealt) {
    var ok = variantCheck(card, s, dealt.fill);
    var scope = scopeOf(s, dealt.fill, "card " + card.id + " result");
    function result(side) {
      var choice = card[side][dealt[side].index];
      var line = T.pick(ok ? choice.result.filter(ok) : choice.result, s, null, rng);
      return line ? T.capitalize(T.render(line.parts, scope, rng)) : null;
    }
    return {
      id: card.id,
      origin: s.originId,
      rank: s.pack.ranks[s.rankIndex].id,
      speaker: dealt.speaker ? dealt.speaker.name : null,
      text: dealt.text,
      left: { label: dealt.left.label, result: result("left") },
      right: { label: dealt.right.label, result: result("right") }
    };
  }

  // ---- The endings gallery (DESIGN.md 14.4) -------------------------------------------

  // Every ending in pack order, with what the player has found. Text and
  // epitaph only for a found ending, from its default variant: the first one
  // with no condition. Tokens are filled from a fresh career of the ending's
  // origin, so a stray {player} still reads as a name.
  Game.endings = function (packId) {
    var pack, found, owners, rng;
    if (!Game._loaded()) { return []; }
    packId = packId != null ? packId : Game.loadedPacks()[0];
    pack = typeof packId === "string" ? K.get(packId) : null;
    if (!pack || pack.fatal.length) { return []; }
    found = Object.create(null);
    Game.store.data(pack.id).endings.forEach(function (id) { found[id] = true; });
    owners = Object.create(null);
    pack.origins.forEach(function (origin) {
      var mine = origin.endings.slice();
      Object.keys(origin.ends).forEach(function (meter) {
        Object.keys(origin.ends[meter]).forEach(function (edge) { if (origin.ends[meter][edge]) { mine.push(origin.ends[meter][edge]); } });
      });
      mine.forEach(function (id) {
        owners[id] = owners[id] || [];
        if (owners[id].indexOf(origin.id) < 0) { owners[id].push(origin.id); }
      });
    });
    rng = R.create(1, "gallery");
    return pack.endingIds.map(function (id) {
      var ending = pack.endings[id];
      var origin = owners[id] && owners[id].length === 1 ? owners[id][0] : null;
      var out = {
        id: id,
        title: ending.title,
        type: ending.type,
        art: copyArt(K.art(pack, ending.art, ending.art == null && ending.type ? "end-" + ending.type : null), pack, found[id] ? ending.title : null),
        origin: origin,
        found: !!found[id]
      };
      var variant, s, scope;
      if (out.found) {
        variant = ending.text.filter(function (v) { return !v.when; })[0] || ending.text[ending.text.length - 1];
        s = start(pack, origin ? pack.origins[pack.originIndex[origin]] : pack.origins[0], 1);
        scope = scopeOf(s, null, "ending " + id);
        out.text = variant ? T.capitalize(T.render(variant.parts, scope, rng)) : "";
        out.epitaph = ending.epitaph ? T.capitalize(T.render(ending.epitaph, scope, rng)) : "";
      }
      return out;
    });
  };

  // textHash(card) takes a dealt card or a view's card. For tools and tests.
  Game.engine = { scale: scale, seasonOf: seasonOf, sample: sample, textHash: textHash };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
