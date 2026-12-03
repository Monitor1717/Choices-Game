/*
 * simulate.js
 *
 * The simulator (docs/DESIGN.md 6.5 and 20.5): plays many careers with the
 * real cards and the real engine, with bots of different skill, and reports
 * career length, how far careers climb, which endings they reach, and how
 * often cards repeat. It has no page code, so the same code runs in
 * tools/simulate.html and in node tools/simulate.js.
 *
 * The game does not load this file. Load it after registry.js, like the
 * validator, and call it from inside Game.ready():
 *
 *   const cell = Game.simulate.cell(packId, { origin: originId, skill: 0.8, careers: 100, seed: 1 });
 *   const report = Game.simulate.report(packId, [cell, ...]);
 *   Game.simulate.format(report)   // lines of text
 *   Game.simulate.report(packId, cells, { cards: true })   // adds the per-card view
 *
 * It never touches a player's saved career or records: while it runs, the
 * engine keeps its records in memory only, and they are dropped afterwards.
 *
 * The bot. With probability `skill` it picks the side whose previewed moves
 * leave the meters in better shape: away from both edges, and toward the next
 * promotion bar. Otherwise it picks at random. It sees only what a player
 * sees: the meters, the notches, the drift of running effects, and the
 * preview (direction and size, scaled by the rank's stakes). On a promotion card it accepts, unless told to
 * refuse. A skilled pick also never takes a choice that names a story ending
 * when the other side does not, since a careful player reads that from the
 * label. Skill 0 is a player picking at random.
 */
(function (root) {
  "use strict";

  var Game = root.Game;
  var TURN_CAP = 400;   // a career still going here is counted as still going

  function memoryStorage() {
    var map = Object.create(null);
    return {
      getItem: function (key) { return key in map ? map[key] : null; },
      setItem: function (key, value) { map[key] = String(value); },
      removeItem: function (key) { delete map[key]; }
    };
  }

  function median(list) {
    var sorted = list.slice().sort(function (a, b) { return a - b; });
    return sorted.length ? sorted[Math.floor((sorted.length - 1) / 2)] : null;
  }

  function mean(list) {
    return list.length ? Math.round(list.reduce(function (sum, x) { return sum + x; }, 0) / list.length * 10) / 10 : 0;
  }

  function percentile(list, p) {
    var sorted = list.slice().sort(function (a, b) { return a - b; });
    return sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))] : null;
  }

  function share(part, whole) {
    return whole ? Math.round(part / whole * 1000) / 1000 : 0;
  }

  // ---- The bot ------------------------------------------------------------------

  // How bad the meters look after a side's previewed moves. Lower is better.
  function badness(pack, view, preview) {
    var stakes = pack.ranks[pack.rankIndex[view.rank.id]].stakes;
    var sizes = pack.tuning.sizes;
    var values = {};
    var total = 0;
    view.meters.forEach(function (meter) { values[meter.id] = meter.value; });
    // The drift of running effects shows beside each meter (DESIGN.md 14.16).
    (view.ongoing || []).forEach(function (effect) {
      Object.keys(effect.per).forEach(function (id) { values[id] += effect.per[id]; });
    });
    preview.forEach(function (move) {
      values[move.meter] += (move.dir === "up" ? 1 : -1) * Math.round(sizes[move.size] * stakes);
    });
    view.meters.forEach(function (meter) {
      var v = values[meter.id];
      if (v <= 0 || v >= 100) { total += 1e6; }
      total += Math.pow(Math.max(0, 25 - v), 2) + Math.pow(Math.max(0, v - 75), 2);
      if (meter.notch != null && v < meter.notch) { total += (meter.notch - v) * 2; }
    });
    return total;
  }

  function promotes(pack, run, side) {
    var state = run._state();
    var card = pack.cards[state.current.id];
    return card.kind === "promotion" && card[side][state.current[side].index].promote;
  }

  // True when this side's choice names a story ending.
  function ends(pack, run, side) {
    var state = run._state();
    return !!pack.cards[state.current.id][side][state.current[side].index].end;
  }

  function pick(pack, run, view, bot, rng) {
    var left, right, leftEnds, rightEnds;
    if (view.card.kind === "promotion") {
      if (promotes(pack, run, "left")) { return bot.refuse ? "right" : "left"; }
      if (promotes(pack, run, "right")) { return bot.refuse ? "left" : "right"; }
    }
    if (rng.next() >= bot.skill) { return rng.next() < 0.5 ? "left" : "right"; }
    // A skilled pick never walks into a story ending unless both sides end.
    leftEnds = ends(pack, run, "left");
    rightEnds = ends(pack, run, "right");
    if (leftEnds !== rightEnds) { return leftEnds ? "right" : "left"; }
    left = badness(pack, view, run.preview("left"));
    right = badness(pack, view, run.preview("right"));
    if (left === right) { return rng.next() < 0.5 ? "left" : "right"; }
    return left < right ? "left" : "right";
  }

  // ---- One cell: careers of one origin at one skill ---------------------------------

  // options: origin (id), skill (0 to 1), careers, seed, refuse (true to
  // refuse every promotion), fresh (true to forget the last life before each
  // career). Careers in a cell are played one after another on one simulated
  // device, so cards seen in earlier careers count as seen, and each career
  // follows the one before it (succession, DESIGN.md 14.9).
  function cell(packId, options) {
    var pack = Game.compile.get(packId);
    var careers = [];
    var rng, i;
    if (!pack || pack.fatal.length) { throw new Error("The pack \"" + packId + "\" does not load."); }
    if (!(options.origin in pack.originIndex)) { throw new Error("\"" + options.origin + "\" is not an origin of the pack \"" + packId + "\"."); }
    rng = Game.rng.create(options.seed || 1, "simulate");
    Game.store._use(memoryStorage());
    try {
      for (i = 0; i < (options.careers || 100); i++) {
        if (options.fresh) { Game.store.data(pack.id).lives = []; }
        careers.push(career(pack, options, rng, (options.seed || 1) * 100003 + i));
      }
    } finally {
      Game.store._reset();
    }
    return { pack: packId, origin: options.origin, skill: options.skill || 0, refuse: !!options.refuse, fresh: !!options.fresh, careers: careers };
  }

  // options.origin may be left out, so the engine draws the origin as the
  // game does; options.chosen marks an origin the player picked (14.14).
  function career(pack, options, rng, seed) {
    var run = Game.newRun(options.daily ? { pack: pack.id, daily: options.daily } :
      options.chosen ? { pack: pack.id, seed: seed, origin: options.origin, chosen: true } : { pack: pack.id, seed: seed, origin: options.origin });
    var bot = { skill: options.skill || 0, refuse: !!options.refuse };
    var out = { turns: 0, rank: null, promotedAt: {}, ending: null, endingType: null, edge: null, lifelines: 0, oldAge: false, draws: [] };
    var carried = pack.succession.carry.map(function (rule) { return rule.remember; }).filter(Boolean);
    var start = run._state();
    var view = run.next();
    var startAge = view.calendar.age;
    var originId = view.origin.id;
    out.origin = originId;
    out.startAge = startAge;
    // Succession: was there a life before, and who carried a trace of it.
    out.hadLast = !!run.view().last;
    out.heir = run.view().heir;
    out.carried = pack.castIds.filter(function (id) {
      return start.cast[id].memories.some(function (memory) { return carried.indexOf(memory) >= 0; });
    }).length;
    out.lastDraws = 0;
    out.noAlt = [];
    // Ongoing effects and demotion (DESIGN.md 14.16).
    out.started = 0;
    out.demotions = 0;
    out.topAfterDemotion = false;
    var startRank = view.rank.id;
    while (view.phase !== "ended" && view.turn <= TURN_CAP) {
      if (view.phase === "card") {
        out.draws.push({ id: view.card.id, text: view.card.text, turn: view.turn, kind: view.card.kind });
        if (view.card.kind === "lifeline") { out.lifelines++; }
        if (Game.conditions.needsLast(pack.cards[view.card.id].when)) { out.lastDraws++; }
        view = run.choose(pick(pack, run, view, bot, rng));
        if (view.result.promoted) { out.promotedAt[view.result.promoted.id] = view.turn; }
        out.started += view.result.started.length;
        if (view.result.demoted) { out.demotions++; }
        if (out.demotions && view.result.promoted && pack.rankIndex[view.result.promoted.id] === pack.ranks.length - 1) { out.topAfterDemotion = true; }
      } else {
        view = run.next();
      }
      if (options.altCheck) { noAlt(view, out.noAlt); }
      if (view.calendar.age >= pack.tuning.oldAge && startAge < pack.tuning.oldAge) { out.oldAge = true; }
    }
    out.turns = view.phase === "ended" ? run._state().turn : TURN_CAP;
    out.rank = run._state().rank;
    out.peak = run._state().peak;
    out.driftEnding = view.phase === "ended" && !!view.ending.cause.ongoing;
    out.legacy = run._state().legacy;
    out.startRank = startRank;
    out.ending = view.phase === "ended" ? view.ending.id : null;
    out.endingType = view.phase === "ended" ? view.ending.type || "(no type)" : null;
    out.edge = view.phase === "ended" ? edgeOf(pack, originId, view) : null;
    // The Ledger (DESIGN.md 14.8): what the panel and the end screen would show.
    out.owed = view.ledger.owed.length;
    out.settled = view.ledger.owed.filter(function (line) { return line.settled != null; }).length;
    out.people = view.ledger.people.length;
    out.looseEnds = view.phase === "ended" ? view.ending.looseEnds.length : 0;
    out.commendations = view.phase === "ended" ? view.ending.commendations.map(function (c) { return c.id; }) : [];
    out.firstCommended = view.phase === "ended" ? view.ending.commendations.filter(function (c) { return c.first; }).map(function (c) { return c.id; }) : [];
    out.daily = view.phase === "ended" ? view.ending.daily : null;
    return out;
  }

  // Art the view shows with no words for a screen reader (DESIGN.md 14.27):
  // adds where to the list, once each.
  function noAlt(view, list) {
    function check(art, where) {
      if (art && (typeof art.alt !== "string" || !art.alt.trim()) && list.indexOf(where) < 0) { list.push(where); }
    }
    check(view.origin.art, "origin");
    view.meters.forEach(function (meter) { check(meter.art, "meter " + meter.id); });
    if (view.card) {
      check(view.card.background, "card background");
      if (view.card.speaker) { check(view.card.speaker.portrait, "card speaker"); }
    }
    (view.ledger ? view.ledger.people : []).forEach(function (person) { check(person.portrait, "Ledger " + person.id); });
    if (view.ending) {
      check(view.ending.art, "ending");
      view.ending.opened.forEach(function (origin) { check(origin.art, "opened " + origin.id); });
    }
  }

  // The day after a date, "YYYY-MM-DD", n days on.
  function dayAfter(date, n) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + n));
    return d.toISOString().slice(0, 10);
  }

  // Days in a row ending today or yesterday, and the longest run, from a set
  // of dates: the streak worked out apart from the engine, to check it.
  function expectedStreak(dates, today) {
    var list = Object.keys(dates).sort();
    var best = 0, run = 0, current = 0, prev = null, at;
    list.forEach(function (date) {
      run = prev && dayAfter(prev, 1) === date ? run + 1 : 1;
      if (run > best) { best = run; }
      prev = date;
    });
    at = dates[today] ? today : dayAfter(today, -1);
    while (dates[at]) { current += 1; at = dayAfter(at, -1); }
    return { current: current, best: best };
  }

  // Which meter edge ended the career: "<meter> top", "<meter> bottom", or
  // "story" when a choice named the ending. It follows the engine's order:
  // the first meter in the priority list that sits at an edge whose ending
  // (the origin's replacement, or the meter's own) is the one reached.
  function edgeOf(pack, originId, view) {
    var origin = pack.origins[pack.originIndex[originId]];
    var values = {};
    var i, name, edge, meter, ends;
    view.meters.forEach(function (m) { values[m.id] = m.value; });
    for (i = 0; i < pack.endingPriority.length; i++) {
      name = pack.endingPriority[i];
      meter = pack.meters[pack.meterIndex[name]];
      edge = values[name] <= 0 ? "min" : values[name] >= 100 ? "max" : null;
      if (!meter || !edge) { continue; }
      ends = (origin.ends && name in origin.ends && origin.ends[name][edge]) || meter.ends[edge];
      if (ends === view.ending.id) { return name + (edge === "min" ? " bottom" : " top"); }
    }
    return "story";
  }

  // ---- The report ------------------------------------------------------------------

  // Repeat rates (DESIGN.md 20.5) over a list of careers played in order.
  function repeats(pack, careers) {
    var inside = { twice: 0, drawn: 0 };
    var across = { again: 0, drawn: 0 };
    var exact = { again: 0, drawn: 0 };
    var coverage = [];
    var playable = Object.keys(pack.cards).filter(function (id) { return pack.cards[id].kind !== "intro"; }).length;
    var lengths = careers.map(function (c) { return c.draws.length; });
    var typical = median(lengths);
    careers.forEach(function (c, n) {
      var seen = {};
      var before = n > 0 ? careers[n - 1].draws.reduce(function (set, d) { set[d.id] = true; return set; }, {}) : null;
      var window = {};
      careers.slice(Math.max(0, n - 9), n).forEach(function (old) { old.draws.forEach(function (d) { window[d.id + "\n" + d.text] = true; }); });
      c.draws.forEach(function (d, i) {
        if (d.kind === "intro") { return; }
        if (i < 60) {
          inside.drawn++;
          if (seen[d.id]) { inside.twice++; }
        }
        seen[d.id] = true;
        if (before && c.draws.length <= typical * 1.5) {
          across.drawn++;
          if (before[d.id]) { across.again++; }
        }
        exact.drawn++;
        if (window[d.id + "\n" + d.text]) { exact.again++; }
        window[d.id + "\n" + d.text] = true;
      });
      coverage.push(Object.keys(seen).length / playable);
    });
    return {
      insideCareer: share(inside.twice, inside.drawn),
      careerToCareer: share(across.again, across.drawn),
      exactRepeats: share(exact.again, exact.drawn),
      coverage: Math.round((median(coverage) || 0) * 1000) / 1000
    };
  }

  // Per row: the median Owed list and People list at the end of a career, the
  // share of Owed lines that settled, and how often the end screen shows a
  // loose end.
  function ledgerRow(careers) {
    var owed = careers.reduce(function (sum, x) { return sum + x.owed; }, 0);
    var settled = careers.reduce(function (sum, x) { return sum + x.settled; }, 0);
    return {
      medianOwed: median(careers.map(function (x) { return x.owed; })),
      p90Owed: percentile(careers.map(function (x) { return x.owed; }), 0.9),
      settled: share(settled, owed),
      medianPeople: median(careers.map(function (x) { return x.people; })),
      withLooseEnds: share(careers.filter(function (x) { return x.looseEnds > 0; }).length, careers.length),
      fullLooseEnds: share(careers.filter(function (x) { return x.looseEnds >= 3; }).length, careers.length)
    };
  }

  // Heir runs on their own (DESIGN.md 14.11): how many, how long, how often
  // they reach the top rank, and old age.
  function heirRow(pack, careers) {
    var heirs = careers.filter(function (x) { return x.heir; });
    var top = pack.ranks.length - 1;
    return {
      careers: heirs.length,
      share: share(heirs.length, careers.length),
      medianTurns: heirs.length ? median(heirs.map(function (x) { return x.turns; })) : null,
      top: share(heirs.filter(function (x) { return pack.rankIndex[x.rank] >= top; }).length, heirs.length),
      oldAge: share(heirs.filter(function (x) { return x.oldAge; }).length, heirs.length)
    };
  }

  // Demotion (DESIGN.md 14.16): per career, the share of careers that
  // reached the second rank and were demoted, and careers that reached the
  // top after a demotion.
  function demotionRow(pack, careers) {
    var made = careers.filter(function (x) { return pack.rankIndex[x.peak || x.rank] >= 1; });
    return {
      perCareer: mean(careers.map(function (x) { return x.demotions; })),
      ofMade: share(made.filter(function (x) { return x.demotions > 0; }).length, made.length),
      topAfter: careers.filter(function (x) { return x.topAfterDemotion; }).length
    };
  }

  function summarize(pack, c) {
    var careers = c.careers;
    var turns = careers.map(function (x) { return x.turns; });
    var legacy = careers.map(function (x) { return x.legacy; });
    var endings = {};
    var types = {};
    var edges = { top: 0, bottom: 0, story: 0 };
    var byEdge = {};
    var reached = {};
    var promotedAt = {};
    pack.ranks.forEach(function (rank, i) {
      reached[rank.id] = share(careers.filter(function (x) { return pack.rankIndex[x.peak || x.rank] >= i; }).length, careers.length);
      promotedAt[rank.id] = median(careers.map(function (x) { return x.promotedAt[rank.id]; }).filter(function (t) { return t != null; }));
    });
    careers.forEach(function (x) {
      var key = x.ending || "(still going at turn " + TURN_CAP + ")";
      endings[key] = (endings[key] || 0) + 1;
      if (!x.ending) { return; }
      types[x.endingType] = (types[x.endingType] || 0) + 1;
      byEdge[x.edge] = (byEdge[x.edge] || 0) + 1;
      edges[x.edge === "story" ? "story" : /top$/.test(x.edge) ? "top" : "bottom"]++;
    });
    return {
      origin: c.origin,
      skill: c.skill,
      refuse: c.refuse,
      fresh: c.fresh,
      careers: careers.length,
      medianTurns: median(turns),
      p10: percentile(turns, 0.1),
      p90: percentile(turns, 0.9),
      medianLegacy: median(legacy),
      p90Legacy: percentile(legacy, 0.9),
      reached: reached,
      promotedAt: promotedAt,
      endings: endings,
      endingTypes: types,
      edges: edges,
      byEdge: byEdge,
      lifelines: share(careers.filter(function (x) { return x.lifelines > 0; }).length, careers.length),
      oldAge: share(careers.filter(function (x) { return x.oldAge; }).length, careers.length),
      repeats: repeats(pack, careers),
      ledger: ledgerRow(careers),
      heirs: heirRow(pack, careers),
      succession: {
        withLast: share(careers.filter(function (x) { return x.hadLast; }).length, careers.length),
        carried: mean(careers.map(function (x) { return x.carried; })),
        lastDraws: mean(careers.map(function (x) { return x.lastDraws; }))
      },
      ongoing: {
        startedPerCareer: mean(careers.map(function (x) { return x.started; })),
        driftEndings: share(careers.filter(function (x) { return x.driftEnding; }).length, careers.length)
      },
      demotion: demotionRow(pack, careers)
    };
  }

  // The per-card view, for tuning a pack: over every career in the cells,
  // how often each card was drawn, which cards were never drawn, and the
  // conditions those cards wait on (their `when` keys), since a card that
  // waits on a rank or flag the careers never reach can never show.
  function cards(pack, cells) {
    var draws = {};
    var careersWith = {};
    var careers = 0;
    var turns = 0;
    var origins = {};
    var other = 0;
    cells.forEach(function (c) { origins[c.origin] = true; });
    // Cards that only one of the origins not played here can draw are left out.
    var ids = Object.keys(pack.cards).filter(function (id) {
      var card = pack.cards[id];
      var want = card.when && typeof card.when === "object" ? card.when.origin : null;
      if (card.kind === "intro") { return false; }
      if (want != null && ![].concat(want).some(function (o) { return origins[o]; })) { other++; return false; }
      return true;
    });
    cells.forEach(function (c) {
      c.careers.forEach(function (x) {
        var seen = {};
        careers++;
        turns += x.turns;
        x.draws.forEach(function (d) {
          draws[d.id] = (draws[d.id] || 0) + 1;
          if (!seen[d.id]) { seen[d.id] = true; careersWith[d.id] = (careersWith[d.id] || 0) + 1; }
        });
      });
    });
    var never = ids.filter(function (id) { return !draws[id]; }).map(function (id) {
      var card = pack.cards[id];
      return { id: id, kind: card.kind, waitsOn: card.when && typeof card.when === "object" ? Object.keys(card.when) : [] };
    });
    var top = ids.filter(function (id) { return draws[id]; }).sort(function (a, b) { return draws[b] - draws[a] || (a < b ? -1 : 1); }).slice(0, 15).map(function (id) {
      return { id: id, kind: pack.cards[id].kind, per100: Math.round(draws[id] / turns * 10000) / 100, careers: share(careersWith[id], careers) };
    });
    return { playable: ids.length, otherOrigins: other, drawn: ids.length - never.length, careers: careers, turns: turns, never: never, top: top };
  }

  function report(packId, cells, options) {
    var pack = Game.compile.get(packId);
    var out = { pack: packId, turnCap: TURN_CAP, rows: cells.map(function (c) { return summarize(pack, c); }) };
    if (options && options.cards) { out.cards = cards(pack, cells); }
    return out;
  }

  function pct(x) { return Math.round(x * 100) + "%"; }
  // A share against its target: one decimal where whole percents would read
  // the same, so "2.3% (target 2% or less)" never prints as "2% (target 2%
  // or less)".
  function pctAgainst(x, target) {
    return Math.round(x * 100) === Math.round(target * 100) ? (Math.round(x * 1000) / 10) + "%" : pct(x);
  }

  // "a 40%, b 35%, ..." from a map of counts, largest first.
  function counts(map, whole) {
    return Object.keys(map).sort(function (a, b) { return map[b] - map[a] || (a < b ? -1 : 1); }).map(function (key) { return key + " " + pct(map[key] / whole); }).join(", ") || "-";
  }

  function format(rep) {
    var pack = Game.compile.get(rep.pack);
    var lines = [];
    lines.push("Simulated careers, pack " + rep.pack + ". Careers stop at turn " + rep.turnCap + ".");
    rep.rows.forEach(function (row) {
      var title = pack.origins[pack.originIndex[row.origin]].title;
      var endings = Object.keys(row.endings).sort(function (a, b) { return row.endings[b] - row.endings[a]; });
      lines.push("");
      lines.push(title + ", skill " + Math.round(row.skill * 100) + "%" + (row.refuse ? ", refusing every promotion" : "") + (row.fresh ? ", no last life" : "") + " (" + row.careers + " careers)");
      lines.push("  length: median " + row.medianTurns + " turns, 10th to 90th percentile " + row.p10 + " to " + row.p90);
      lines.push("  Legacy: median " + row.medianLegacy + ", 90th percentile " + row.p90Legacy);
      lines.push("  reached: " + pack.ranks.map(function (rank) { return rank.title + " " + pct(row.reached[rank.id]); }).join(", "));
      lines.push("  median promotion turn: " + pack.ranks.slice(1).map(function (rank) { return rank.title + " " + (row.promotedAt[rank.id] == null ? "-" : row.promotedAt[rank.id]); }).join(", "));
      lines.push("  endings: " + endings.slice(0, 6).map(function (id) { return id + " " + pct(row.endings[id] / row.careers); }).join(", ") + (endings.length > 6 ? ", and " + (endings.length - 6) + " more" : ""));
      lines.push("  ending types: " + counts(row.endingTypes, row.careers));
      lines.push("  edges: top " + pct(row.edges.top / row.careers) + ", bottom " + pct(row.edges.bottom / row.careers) + ", story " + pct(row.edges.story / row.careers) +
        (Object.keys(row.byEdge).length ? " (" + counts(row.byEdge, row.careers) + ")" : ""));
      lines.push("  lifeline used in " + pct(row.lifelines) + " of careers, old age reached in " + pct(row.oldAge));
      lines.push("  Ledger at the end: Owed lines median " + row.ledger.medianOwed + " (90th percentile " + row.ledger.p90Owed + "), " + pct(row.ledger.settled) +
        " settled, People median " + row.ledger.medianPeople + "; loose ends shown in " + pct(row.ledger.withLooseEnds) + " of careers, all three in " + pct(row.ledger.fullLooseEnds));
      lines.push("  succession: a last life in " + pct(row.succession.withLast) + " of careers, " + row.succession.carried + " characters carried a trace of it, " +
        row.succession.lastDraws + " cards gated on it drawn per career");
      if (row.heirs.careers) {
        lines.push("  heirs: " + row.heirs.careers + " careers (" + pct(row.heirs.share) + "), median " + row.heirs.medianTurns + " seasons, " +
          pack.ranks[pack.ranks.length - 1].title + " " + pct(row.heirs.top) + ", old age " + pct(row.heirs.oldAge));
      }
      lines.push("  ongoing effects: " + row.ongoing.startedPerCareer + " started per career, drift endings " + pct(row.ongoing.driftEndings) + " (target under 5% at 80%)");
      lines.push("  demotions: " + row.demotion.perCareer + " per career, " + pct(row.demotion.ofMade) + " of careers that reached " + pack.ranks[1 < pack.ranks.length ? 1 : 0].title +
        " (target 10 to 20%), " + row.demotion.topAfter + " reached " + pack.ranks[pack.ranks.length - 1].title + " after one");
      lines.push("  repeats: inside a career " + pct(row.repeats.insideCareer) + " (target under 10%), career to career " + pct(row.repeats.careerToCareer) +
        " (under 25%), exact " + pct(row.repeats.exactRepeats) + " (under 1%), coverage " + pct(row.repeats.coverage) + " (under 8%)");
    });
    if (rep.cards) { formatCards(rep.cards, lines); }
    return lines;
  }

  function formatCards(c, lines) {
    var byKind = {};
    lines.push("");
    lines.push("Cards, over all " + c.careers + " careers above (" + c.turns + " turns): " + c.drawn + " of " + c.playable + " cards were drawn at least once" +
      (c.otherOrigins ? " (" + c.otherOrigins + " cards for origins not played here are left out)." : "."));
    lines.push("  most drawn (draws per 100 turns, share of careers that drew it):");
    c.top.forEach(function (t) { lines.push("    " + t.id + " (" + t.kind + "): " + t.per100 + ", " + pct(t.careers)); });
    c.never.forEach(function (n) { (byKind[n.kind] = byKind[n.kind] || []).push(n); });
    Object.keys(byKind).sort().forEach(function (kind) {
      lines.push("  never drawn, " + kind + " (" + byKind[kind].length + "):");
      byKind[kind].forEach(function (n) { lines.push("    " + n.id + (n.waitsOn.length ? " (waits on " + n.waitsOn.join(", ") + ")" : "")); });
    });
  }

  // The report as one Markdown table, a row per origin and skill, laid out
  // like the table in DESIGN.md 6.5 so the two can be read side by side.
  function table(rep) {
    var pack = Game.compile.get(rep.pack);
    var ranks = pack.ranks.slice(1);
    var lines = [
      "| Origin | Skill | Median career | 10th to 90th percentile | " + ranks.map(function (r) { return "Reached " + r.title; }).join(" | ") + " | Old age | Median Legacy | 90th percentile Legacy |",
      "|---|---|---|---|" + ranks.map(function () { return "---|"; }).join("") + "---|---|---|"
    ];
    rep.rows.forEach(function (row) {
      lines.push("| " + pack.origins[pack.originIndex[row.origin]].title + " | " + Math.round(row.skill * 100) + "%" + (row.refuse ? ", refusing" : "") +
        " | " + row.medianTurns + " | " + row.p10 + " to " + row.p90 + " | " + ranks.map(function (r) { return pct(row.reached[r.id]); }).join(" | ") +
        " | " + pct(row.oldAge) + " | " + row.medianLegacy + " | " + row.p90Legacy + " |");
    });
    return lines;
  }

  // How often each ending of the pack ends a career, over every origin in the
  // report, one column per skill: a Markdown table, most reached first.
  function endingTable(rep) {
    var pack = Game.compile.get(rep.pack);
    var skills = [];
    var totals = {};
    var hits = {};
    rep.rows.forEach(function (row) {
      var key = Math.round(row.skill * 100) + "%" + (row.refuse ? ", refusing" : "");
      if (skills.indexOf(key) < 0) { skills.push(key); totals[key] = 0; hits[key] = {}; }
      totals[key] += row.careers;
      Object.keys(row.endings).forEach(function (id) { hits[key][id] = (hits[key][id] || 0) + row.endings[id]; });
    });
    var ids = pack.endingIds.concat(Object.keys(hits).reduce(function (list, key) {
      return list.concat(Object.keys(hits[key]).filter(function (id) { return pack.endingIds.indexOf(id) < 0 && list.indexOf(id) < 0; }));
    }, []));
    function all(id) { return skills.reduce(function (n, key) { return n + (hits[key][id] || 0); }, 0); }
    ids.sort(function (a, b) { return all(b) - all(a) || (a < b ? -1 : 1); });
    return ["| Ending | Type | " + skills.map(function (key) { return "Skill " + key; }).join(" | ") + " |",
      "|---|---|" + skills.map(function () { return "---|"; }).join("")].concat(ids.map(function (id) {
      var ending = pack.endings[id];
      return "| " + id + " | " + (ending ? ending.type : "-") + " | " + skills.map(function (key) {
        var n = hits[key][id] || 0;
        return n ? (Math.round(n / totals[key] * 1000) / 10) + "%" : "-";
      }).join(" | ") + " |";
    }));
  }

  // ---- Lives you earn (DESIGN.md 14.13) ----------------------------------------------

  // How many careers it takes a new device to open each closed origin.
  // options: skill (0 to 1), devices (default 20), careers (the most a device
  // plays, default 40), seed. Each device starts with no records and plays
  // careers with the real origin draw until every origin is open or it runs
  // out of careers. A median counts only the devices that opened it.
  function unlocks(packId, options) {
    var pack = Game.compile.get(packId);
    var devices = options.devices || 20;
    var cap = options.careers || 40;
    var bot = { skill: options.skill || 0, refuse: false };
    var closed, at, first, all, played, d, i, n, rng, open, firstAt, allAt, seen;
    if (!pack || pack.fatal.length) { throw new Error("The pack \"" + packId + "\" does not load."); }
    closed = pack.origins.filter(function (origin) { return origin.unlock; }).map(function (origin) { return origin.id; });
    at = {};
    closed.forEach(function (id) { at[id] = []; });
    first = [];
    all = [];
    played = [];
    for (d = 0; d < devices; d++) {
      rng = Game.rng.create((options.seed || 1) * 7919 + d, "simulate-unlocks");
      Game.store._use(memoryStorage());
      seen = {};
      firstAt = null;
      allAt = closed.length ? null : 0;
      try {
        for (i = 1; i <= cap && allAt == null; i++) {
          playOne(pack, bot, rng, ((options.seed || 1) * 1009 + d) * 100003 + i);
          open = Game.store.data(pack.id).open;
          n = 0;
          closed.forEach(function (id) {
            if (!seen[id] && open.indexOf(id) >= 0) { seen[id] = i; at[id].push(i); if (firstAt == null) { firstAt = i; } }
            if (seen[id]) { n++; }
          });
          if (n === closed.length) { allAt = i; }
        }
      } finally {
        Game.store._reset();
      }
      played.push(i - 1);
      if (firstAt != null) { first.push(firstAt); }
      if (allAt != null) { all.push(allAt); }
    }
    function row(list) { return { share: share(list.length, devices), median: list.length ? median(list) : null, p90: list.length ? percentile(list, 0.9) : null }; }
    return {
      pack: packId, skill: bot.skill, devices: devices, careers: cap,
      origins: closed.map(function (id) {
        var origin = pack.origins[pack.originIndex[id]];
        var out = row(at[id]);
        out.id = id;
        out.title = origin.title;
        return out;
      }),
      first: row(first),
      all: row(all)
    };
  }

  // One career with the real origin draw, played to its end or the turn cap.
  function playOne(pack, bot, rng, seed) {
    var run = Game.newRun({ pack: pack.id, seed: seed });
    var view = run.next();
    while (view.phase !== "ended" && view.turn <= TURN_CAP) {
      view = view.phase === "card" ? run.choose(pick(pack, run, view, bot, rng)) : run.next();
    }
  }

  // ---- Long chains (DESIGN.md 14.18) -------------------------------------------------

  // Devices that each play a long chain of careers with every system on:
  // succession, heirs, unlocks, ongoing effects, and demotion. The first
  // career is drawn, as on a new device; after it, a share of careers
  // (options.choose, default 0.5) are chosen from the open origins, evenly,
  // and the rest are drawn as the game draws them.
  // options: skill (0 to 1), devices (default 20), careers (default 40),
  // choose, seed.
  // Returns, per origin, the 6.5 numbers and ending reach; per stretch of
  // the chain (careers 1 to 10, 11 to 20, ...), what drifts as the device
  // fills up; and every check on the records that failed.
  function chains(packId, options) {
    var pack = Game.compile.get(packId);
    var devices = options.devices || 20;
    var cap = options.careers || 40;
    var choose = options.choose == null ? 0.5 : options.choose;
    var dailyShare = options.daily == null ? 0.7 : options.daily;
    var bot = { skill: options.skill || 0, refuse: false };
    var realToday = Game.today;
    var day, played, daily, step, run, kept, commended, newDay;
    var all = [];
    var faults = [];
    var problemsBefore = Game.problems().length;
    var d, i, rng, data, before, c, open, chosen, origin, bytes, storage;
    if (!pack || pack.fatal.length) { throw new Error("The pack \"" + packId + "\" does not load."); }
    function fault(device, n, message) { if (faults.length < 50) { faults.push("device " + (device + 1) + ", career " + n + ": " + message); } }
    for (d = 0; d < devices; d++) {
      rng = Game.rng.create((options.seed || 1) * 6151 + d, "simulate-chains");
      storage = memoryStorage();
      Game.store._use(storage);
      // The device's own calendar (DESIGN.md 14.25): a few careers a day.
      // On a share of days (options.daily) the first career is the daily;
      // now and then a later one replays it as practice; and now and then a
      // day is skipped, which breaks the streak.
      day = "2026-01-01";
      newDay = true;
      played = {};
      Game.today = function () { return day; };
      try {
        for (i = 1; i <= cap; i++) {
          data = Game.store.data(pack.id);
          before = { careers: data.careers, endings: data.endings.length, open: data.open.slice(), best: data.bestLegacy, lives: data.lives.length, origins: JSON.stringify(data.origins),
            dailyPlayed: data.dailyPlayed, daily: JSON.stringify(data.daily), kept: data.daily[day] ? JSON.stringify(data.daily[day]) : null, commended: JSON.parse(JSON.stringify(data.commended)) };
          open = pack.origins.filter(function (o) { return Game.store.isOpen(pack, o); }).map(function (o) { return o.id; });
          daily = i > 1 && rng.next() < (newDay ? dailyShare : dailyShare > 0 ? 0.05 : 0);
          chosen = !daily && i > 1 && rng.next() < choose;
          origin = chosen ? open[rng.int(open.length)] : undefined;
          c = career(pack, { origin: origin, chosen: chosen, skill: bot.skill, daily: daily ? day : null, altCheck: true }, rng, ((options.seed || 1) * 2017 + d) * 100003 + i);
          c.dailyCareer = daily;
          c.practice = !!(c.daily && c.daily.practice);
          c.device = d;
          c.index = i;
          c.chosen = chosen;
          c.openBefore = open.length;
          // What the records must do after every career.
          data = Game.store.data(pack.id);
          if (c.turns >= TURN_CAP) { fault(d, i, "still going at turn " + TURN_CAP + ", so it was cut off and not recorded"); data = null; }
          if (data) {
            if (data.careers !== before.careers + 1) { fault(d, i, "careers went from " + before.careers + " to " + data.careers); }
            if (data.endings.length < before.endings) { fault(d, i, "endings found fell from " + before.endings + " to " + data.endings.length); }
            if (before.open.some(function (id) { return data.open.indexOf(id) < 0; })) { fault(d, i, "an open origin closed again"); }
            if (data.bestLegacy < before.best) { fault(d, i, "best Legacy fell"); }
            if (data.lives.length !== Math.min(before.lives + 1, 12)) { fault(d, i, "lives went from " + before.lives + " to " + data.lives.length); }
            if (!data.lives.length || data.lives[0].origin !== c.origin) { fault(d, i, "the newest life is not the career just played"); }
            if (!data.origins[c.origin] || data.origins[c.origin].careers < 1) { fault(d, i, "the origin's own record did not count the career"); }
            if (data.run) { fault(d, i, "a finished career left a run saved"); }
            if (chosen && !data.lives[0].chosen) { fault(d, i, "a chosen origin was not kept on the life"); }
            // Daily careers and the streak (DESIGN.md 14.25).
            if (daily) {
              if (!c.daily || c.daily.date !== day) { fault(d, i, "a daily career ended without its date on the ending"); }
              if (data.dailyPlayed !== before.dailyPlayed + 1) { fault(d, i, "daily careers played went from " + before.dailyPlayed + " to " + data.dailyPlayed); }
              if (data.dailyRun) { fault(d, i, "a finished daily left a daily run saved"); }
              if (before.kept) {
                if (!c.practice) { fault(d, i, "a second daily on " + day + " was not marked practice"); }
                if (JSON.stringify(data.daily[day]) !== before.kept) { fault(d, i, "a practice daily changed the kept result for " + day); }
              } else {
                if (c.practice) { fault(d, i, "the first daily on " + day + " was marked practice"); }
                if (!data.daily[day]) { fault(d, i, "the first daily on " + day + " was not kept"); }
                played[day] = true;
              }
            } else {
              if (c.daily) { fault(d, i, "a career that was not a daily ended as one"); }
              if (data.dailyPlayed !== before.dailyPlayed || JSON.stringify(data.daily) !== before.daily) { fault(d, i, "a career that was not a daily changed the daily results"); }
            }
            run = Game.daily(pack.id, day);
            kept = expectedStreak(played, day);
            if (run.streak !== kept.current || run.bestStreak !== kept.best) {
              fault(d, i, "the streak reads " + run.streak + " (best " + run.bestStreak + ") on " + day + ", but the days played make " + kept.current + " (best " + kept.best + ")");
            }
            // Commendations (DESIGN.md 14.26): each one earned counts once
            // more, the first time is kept, and the rest stay as they were.
            commended = data.commended;
            pack.commendations.forEach(function (rule) {
              var was = before.commended[rule.id];
              var now = commended[rule.id];
              var earned = c.commendations.indexOf(rule.id) >= 0;
              var first = c.firstCommended.indexOf(rule.id) >= 0;
              if (earned && (!now || now.count !== (was ? was.count + 1 : 1))) { fault(d, i, "commendation " + rule.id + " was earned but its count went from " + (was ? was.count : 0) + " to " + (now ? now.count : 0)); }
              if (earned && first !== !was) { fault(d, i, "commendation " + rule.id + " was " + (first ? "" : "not ") + "marked first, but the device had " + (was ? "" : "not ") + "earned it before"); }
              if (earned && !was && now && now.date !== day) { fault(d, i, "commendation " + rule.id + " was first earned on " + day + " but kept the date " + now.date); }
              if (earned && was && now && (now.date !== was.date || now.name !== was.name)) { fault(d, i, "commendation " + rule.id + " lost the date or name of its first time"); }
              if (!earned && JSON.stringify(now) !== JSON.stringify(was)) { fault(d, i, "commendation " + rule.id + " changed without being earned"); }
              if (earned && rule.when.daily && !daily) { fault(d, i, "commendation " + rule.id + " needs a daily but was earned on another career"); }
              if (earned && rule.when.streak && run.streak < rule.when.streak.min) { fault(d, i, "commendation " + rule.id + " needs a streak of " + rule.when.streak.min + " but the streak is " + run.streak); }
            });
            c.commendedHeld = Object.keys(commended).length;
            c.dailyHeld = pack.commendations.filter(function (rule) { return (rule.when.daily || rule.when.streak) && commended[rule.id]; }).length;
            c.bestStreak = run.bestStreak;
          }
          if (c.noAlt.length) { fault(d, i, "art with no words for a screen reader: " + c.noAlt.join(", ")); }
          step = rng.next();
          newDay = step >= 0.6;
          day = dayAfter(day, step < 0.6 ? 0 : step < 0.96 ? 1 : 2);
          bytes = 0;
          ["game.pack." + pack.id].forEach(function (key) { var v = storage.getItem(key); bytes += v ? v.length : 0; });
          c.bytes = bytes;
          c.openAfter = pack.origins.filter(function (o) { return Game.store.isOpen(pack, o); }).length;
          c.endingsFound = Game.store.data(pack.id).endings.length;
          c.draws = c.draws.length;   // the list is not needed here, only its length
          all.push(c);
        }
      } finally {
        Game.store._reset();
        Game.today = realToday;
      }
    }
    if (Game.problems().length > problemsBefore) {
      Game.problems().slice(problemsBefore, problemsBefore + 5).forEach(function (p) { faults.push("problem while playing: " + p); });
    }
    return chainReport(pack, all, { skill: bot.skill, devices: devices, careers: cap, choose: choose, daily: dailyShare, faults: faults });
  }

  // DESIGN.md 6.5 and 17: an origin that starts younger than tuning.lateStart
  // reaches old age in about 2 careers in 100 or fewer; a late starter, at
  // lateStart or older, in under 10 in 100.
  function oldAgeTarget(pack, age) {
    return age >= pack.tuning.lateStart ? { share: 0.1, late: true } : { share: 0.02, late: false };
  }

  // The ending a list of careers reaches most often: { id, title, share },
  // or null.
  function commonEnding(pack, list) {
    var counts = {};
    var best = null;
    list.forEach(function (c) { if (c.ending) { counts[c.ending] = (counts[c.ending] || 0) + 1; } });
    Object.keys(counts).sort().forEach(function (id) { if (!best || counts[id] > counts[best]) { best = id; } });
    return best ? { id: best, title: pack.endings[best] ? pack.endings[best].title : best, share: share(counts[best], list.length) } : null;
  }

  // Chains reports from several packs side by side (DESIGN.md 14.29): per
  // pack and origin, the median career, the top rank, old age against its
  // target, the most common ending's share, and how often a career earns a
  // commendation; per pack, how many commendations a device holds at the
  // end. Markdown table lines.
  function sideBySide(reports) {
    var lines = [];
    lines.push("| Pack | Origin | Careers | Median career (turns) | Top rank | Old age (target) | Most common ending | Careers earning a commendation |");
    lines.push("|---|---|---|---|---|---|---|---|");
    reports.forEach(function (r) {
      var pack = Game.compile.get(r.pack);
      var top = pack.ranks[pack.ranks.length - 1];
      r.origins.forEach(function (row) {
        lines.push("| " + r.pack + " | " + row.title + " | " + row.careers + " | " + row.medianTurns + " | " + pct(row.reached[top.id]) + " | " + pctAgainst(row.oldAge, row.oldAgeTarget) + " (" +
          (row.lateStarter ? "under " : "at most ") + pct(row.oldAgeTarget) + ") | " + (row.commonEnding ? row.commonEnding.title + " " + pct(row.commonEnding.share) : "none") + " | " + pct(row.commended) + " |");
      });
    });
    lines.push("");
    lines.push("| Pack | Skill | Devices x careers | Top rank called | Endings reached | Commendations a device holds at the end (median) | Daily or streak ones | Median best streak | Record faults |");
    lines.push("|---|---|---|---|---|---|---|---|---|");
    reports.forEach(function (r) {
      var pack = Game.compile.get(r.pack);
      lines.push("| " + r.pack + " | " + pct(r.skill) + " | " + r.devices + " x " + r.careers + " | " + pack.ranks[pack.ranks.length - 1].title + " | " + r.endings.reached + " of " + r.endings.total +
        " | " + (r.commendations ? r.commendations.held + " of " + r.commendations.total : "-") + " | " + (r.commendations ? r.commendations.dailyHeld + " of " + r.commendations.dailyTotal : "-") +
        " | " + (r.daily ? r.daily.bestStreak + " days" : "-") + " | " + r.faults.length + " |");
    });
    return lines;
  }

  function chainReport(pack, all, info) {
    var top = pack.ranks.length - 1;
    var byOrigin = {};
    var reached = {};
    var stretches = [];
    var k, slice, rows;
    all.forEach(function (c) {
      (byOrigin[c.origin] = byOrigin[c.origin] || []).push(c);
      if (c.ending) { reached[c.ending] = (reached[c.ending] || 0) + 1; }
    });
    rows = pack.origins.map(function (origin) {
      var list = byOrigin[origin.id] || [];
      var turns = list.map(function (c) { return c.turns; });
      var ages = list.map(function (c) { return c.startAge; });
      var age = median(ages);
      var own = (origin.endings || []).filter(function (id) { return reached[id] && list.some(function (c) { return c.ending === id; }); });
      var row = {
        id: origin.id,
        title: origin.title,
        careers: list.length,
        chosen: list.filter(function (c) { return c.chosen; }).length,
        heirs: list.filter(function (c) { return c.heir; }).length,
        startAge: age,
        medianTurns: list.length ? median(turns) : null,
        p10: list.length ? percentile(turns, 0.1) : null,
        p90: list.length ? percentile(turns, 0.9) : null,
        medianLegacy: list.length ? median(list.map(function (c) { return c.legacy; })) : null,
        reached: {},
        oldAge: share(list.filter(function (c) { return c.oldAge; }).length, list.length),
        oldAgeTarget: oldAgeTarget(pack, age || 0).share,
        lateStarter: oldAgeTarget(pack, age || 0).late,
        driftEndings: share(list.filter(function (c) { return c.driftEnding; }).length, list.length),
        demoted: share(list.filter(function (c) { return c.demotions > 0; }).length, list.filter(function (c) { return pack.rankIndex[c.peak || c.rank] >= 1; }).length),
        ownEndings: { reached: own.length, total: (origin.endings || []).length },
        commonEnding: commonEnding(pack, list),
        // Careers that earned at least one commendation (DESIGN.md 14.26).
        commended: share(list.filter(function (c) { return c.commendations && c.commendations.length; }).length, list.length),
        misses: []
      };
      pack.ranks.forEach(function (rank, i) {
        row.reached[rank.id] = share(list.filter(function (c) { return pack.rankIndex[c.peak || c.rank] >= i; }).length, list.length);
      });
      return row;
    });
    // The 6.5 targets that apply to a careful player (80% and up), checked
    // per origin where there are enough careers to say.
    rows.forEach(function (row) {
      // By position, so any pack's ladder reads the same way: the third rank
      // is the one an experienced player usually makes, the top one about
      // 1 career in 10.
      var usual = pack.ranks[Math.min(2, top)].id;
      var chair = pack.ranks[top].id;
      if (row.careers < 20) { row.misses.push("only " + row.careers + " careers, too few to judge"); return; }
      if (row.lateStarter ? row.oldAge >= row.oldAgeTarget : row.oldAge > row.oldAgeTarget) {
        row.misses.push("old age " + pctAgainst(row.oldAge, row.oldAgeTarget) + " (target " + (row.lateStarter ? "under " + pct(row.oldAgeTarget) + " for a late starter" : pct(row.oldAgeTarget) + " or less") + ")");
      }
      if (info.skill >= 0.8) {
        if (row.reached[usual] < 0.5) { row.misses.push(pack.ranks[Math.min(2, top)].title + " " + pct(row.reached[usual]) + " (an experienced player usually makes it)"); }
        if (row.reached[chair] > 0.2) { row.misses.push(pack.ranks[top].title + " " + pct(row.reached[chair]) + " (target about 1 in 10)"); }
      }
      if (row.driftEndings >= 0.05 && info.skill >= 0.8) { row.misses.push("drift endings " + pct(row.driftEndings) + " (target under 5%)"); }
    });
    for (k = 1; k <= info.careers; k += 10) {
      slice = all.filter(function (c) { return c.index >= k && c.index < k + 10; });
      if (!slice.length) { continue; }
      stretches.push({
        from: k,
        to: Math.min(k + 9, info.careers),
        careers: slice.length,
        medianTurns: median(slice.map(function (c) { return c.turns; })),
        medianLegacy: median(slice.map(function (c) { return c.legacy; })),
        top: share(slice.filter(function (c) { return pack.rankIndex[c.peak || c.rank] >= top; }).length, slice.length),
        heirs: share(slice.filter(function (c) { return c.heir; }).length, slice.length),
        withLast: share(slice.filter(function (c) { return c.hadLast; }).length, slice.length),
        carried: mean(slice.map(function (c) { return c.carried; })),
        lastDraws: mean(slice.map(function (c) { return c.lastDraws; })),
        openOrigins: median(slice.map(function (c) { return c.openAfter; })),
        endingsFound: median(slice.map(function (c) { return c.endingsFound; })),
        driftEndings: share(slice.filter(function (c) { return c.driftEnding; }).length, slice.length),
        demotions: mean(slice.map(function (c) { return c.demotions; })),
        bytes: Math.max.apply(null, slice.map(function (c) { return c.bytes; }))
      });
    }
    var first = all.filter(function (c) { return c.index === 1; }).map(function (c) { return c.turns; });
    var lastOnDevice = all.filter(function (c) { return c.index === info.careers && c.commendedHeld != null; });
    var dailies = all.filter(function (c) { return c.dailyCareer; });
    var legacies = rows.filter(function (r) { return r.careers >= 20; }).map(function (r) { return r.medianLegacy; });
    return {
      pack: pack.id, skill: info.skill, devices: info.devices, careers: info.careers, choose: info.choose,
      firstCareer: { median: median(first), p10: percentile(first, 0.1), p90: percentile(first, 0.9) },
      origins: rows,
      endings: { reached: pack.endingIds.filter(function (id) { return reached[id]; }).length, total: pack.endingIds.length,
        never: pack.endingIds.filter(function (id) { return !reached[id]; }) },
      // The best origin to choose: the widest gap in median Legacy.
      legacySpread: legacies.length ? { low: Math.min.apply(null, legacies), high: Math.max.apply(null, legacies) } : null,
      stretches: stretches,
      daily: { share: info.daily || 0, careers: dailies.length, practice: dailies.filter(function (c) { return c.practice; }).length,
        bestStreak: lastOnDevice.length ? median(lastOnDevice.map(function (c) { return c.bestStreak; })) : 0 },
      commendations: { total: pack.commendations.length,
        held: lastOnDevice.length ? median(lastOnDevice.map(function (c) { return c.commendedHeld; })) : 0,
        dailyTotal: pack.commendations.filter(function (rule) { return rule.when.daily || rule.when.streak; }).length,
        dailyHeld: lastOnDevice.length ? median(lastOnDevice.map(function (c) { return c.dailyHeld; })) : 0 },
      faults: info.faults
    };
  }

  function formatChains(r) {
    var lines = [];
    var pack = Game.compile.get(r.pack);
    var ranks = pack.ranks;
    lines.push("Long chains, skill " + Math.round(r.skill * 100) + "%: " + r.devices + " devices of " + r.careers + " careers, " + pct(r.choose) +
      " of careers after the first chosen from the open origins, the rest drawn.");
    lines.push("  first career on a new device: median " + r.firstCareer.median + " turns, 10th to 90th percentile " + r.firstCareer.p10 + " to " + r.firstCareer.p90 +
      " (target for a new player: 10 to 25)");
    lines.push("  endings reached: " + r.endings.reached + " of " + r.endings.total + (r.endings.never.length ? "; never: " + r.endings.never.slice(0, 12).join(", ") + (r.endings.never.length > 12 ? " and " + (r.endings.never.length - 12) + " more" : "") : ""));
    if (r.legacySpread) { lines.push("  median Legacy by origin runs from " + r.legacySpread.low + " to " + r.legacySpread.high); }
    if (r.daily) {
      lines.push("  daily careers: " + r.daily.careers + " (played on " + pct(r.daily.share) + " of days, about 2.5 careers a day; " + r.daily.practice + " of them practice), median best streak on a device " + r.daily.bestStreak + " days");
      lines.push("  commendations held at the end of a device: median " + r.commendations.held + " of " + r.commendations.total +
        (r.commendations.dailyTotal ? " (daily or streak ones: " + r.commendations.dailyHeld + " of " + r.commendations.dailyTotal + ")" : ""));
    }
    lines.push("");
    lines.push("By origin (careers, of them chosen and heirs; start age; median and 10th to 90th percentile turns; ranks reached; old age; drift endings; demoted of those who made rank 2; own endings reached; median Legacy):");
    r.origins.forEach(function (row) {
      lines.push("  " + row.title + ": " + row.careers + " (" + row.chosen + " chosen, " + row.heirs + " heirs), age " + row.startAge + ", " + row.medianTurns + " turns (" + row.p10 + " to " + row.p90 + "), " +
        ranks.slice(1).map(function (rank) { return rank.title + " " + pct(row.reached[rank.id]); }).join(" ") + ", old age " + pct(row.oldAge) +
        ", drift " + pct(row.driftEndings) + ", demoted " + pct(row.demoted) + ", own endings " + row.ownEndings.reached + "/" + row.ownEndings.total + ", Legacy " + row.medianLegacy +
        (row.misses.length ? "\n      off target: " + row.misses.join("; ") : ""));
    });
    lines.push("");
    lines.push("Along the chain (median turns and Legacy, top rank, heirs, a last life, characters carrying a trace, last-gated draws, open origins, endings found, drift endings, demotions, save size):");
    r.stretches.forEach(function (s) {
      lines.push("  careers " + s.from + " to " + s.to + ": " + s.medianTurns + " turns, Legacy " + s.medianLegacy + ", top " + pct(s.top) + ", heirs " + pct(s.heirs) +
        ", last life " + pct(s.withLast) + ", carried " + s.carried + ", last draws " + s.lastDraws + ", open " + s.openOrigins + ", endings found " + s.endingsFound +
        ", drift " + pct(s.driftEndings) + ", demotions " + s.demotions + ", save up to " + Math.round(s.bytes / 1024) + " KB");
    });
    lines.push("");
    lines.push(r.faults.length ? "Record faults (" + r.faults.length + "):" : "Record faults: none.");
    r.faults.forEach(function (f) { lines.push("  " + f); });
    return lines;
  }

  function formatUnlocks(result) {
    var lines = [];
    function say(row) {
      return row.median == null ? "never within " + result.careers + " careers" :
        "median " + row.median + " careers, 90th percentile " + row.p90 + ", " + pct(row.share) + " of devices";
    }
    lines.push("Opening origins on a new device, skill " + Math.round(result.skill * 100) + "% (" + result.devices + " devices, up to " + result.careers + " careers each)");
    if (!result.origins.length) {
      lines.push("  every origin is open from the start");
      return lines;
    }
    lines.push("  first new origin: " + say(result.first));
    lines.push("  every origin: " + say(result.all));
    result.origins.forEach(function (row) { lines.push("  " + row.title + ": " + say(row)); });
    return lines;
  }

  // How often each commendation is earned (DESIGN.md 14.26): options.skills
  // (fractions, default 0 and 0.8), options.careers in all at each skill,
  // spread over the origins. Daily and streak commendations need daily
  // careers, which the simulator does not play, so they are marked.
  function commendations(packId, options) {
    var pack = Game.compile.get(packId);
    var skills = options && options.skills ? options.skills : [0, 0.8];
    var total = options && options.careers ? options.careers : 1000;
    var seed = options && options.seed ? options.seed : 1;
    var per = Math.ceil(total / pack.origins.length);
    var out = { pack: packId, careers: per * pack.origins.length, skills: skills, rows: [] };
    var counts = skills.map(function (skill) {
      var hits = {};
      pack.origins.forEach(function (origin) {
        cell(packId, { origin: origin.id, skill: skill, careers: per, seed: seed }).careers.forEach(function (c) {
          c.commendations.forEach(function (id) { hits[id] = (hits[id] || 0) + 1; });
        });
      });
      return hits;
    });
    pack.commendations.forEach(function (c) {
      out.rows.push({ id: c.id, title: c.title, daily: !!(c.when.daily || c.when.streak),
        rates: counts.map(function (hits) { return (hits[c.id] || 0) / out.careers; }), hits: counts.map(function (hits) { return hits[c.id] || 0; }) });
    });
    return out;
  }

  function formatCommendations(result) {
    var lines = ["Commendations: how often each is earned, " + result.careers + " careers at each skill (" + result.skills.map(function (k) { return Math.round(k * 100) + "%"; }).join(", ") + ")"];
    if (!result.rows.length) { return lines.concat(["  the pack has none"]); }
    result.rows.forEach(function (row) {
      var top = row.hits[row.hits.length - 1];
      lines.push("  " + row.id + " (" + row.title + "): " + row.rates.map(function (r, i) { return (Math.round(r * 1000) / 10) + "% (" + row.hits[i] + ")"; }).join(", ") +
        (row.daily ? "  [daily or streak: not played by the simulator]" : (top === 0 ? "  NEVER at the last skill" : "")));
    });
    return lines;
  }

  Game.simulate = { cell: cell, report: report, format: format, table: table, endingTable: endingTable, unlocks: unlocks, formatUnlocks: formatUnlocks,
    chains: chains, formatChains: formatChains, sideBySide: sideBySide, commendations: commendations, formatCommendations: formatCommendations, TURN_CAP: TURN_CAP };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
