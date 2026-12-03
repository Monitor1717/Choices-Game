/*
 * validate.js
 *
 * The validator: checks a pack against the authoring rules in
 * docs/DESIGN.md 10.8 and the voice limits in 3.4, and counts what the
 * pack holds. It has no page code, so the same checks run in
 * tools/validate.html and in the Node tools (node tools/validate.js).
 *
 * The game does not load this file. A page or tool loads it after
 * registry.js and calls it from inside Game.ready():
 *
 *   const report = Game.validate(packId);
 *   report.errors     // [{ rule, where, message }]  the pack breaks a rule
 *   report.warnings   // [{ rule, where, message }]  worth a look, not a failure
 *   report.counts     // numbers to read, not pass or fail
 *
 * The load-time checks in compile.js come first: everything the engine
 * reported in Game.problems() for the pack is an error here.
 */
(function (root) {
  "use strict";

  var Game = root.Game;

  // DESIGN.md 3.4 and 20.3.
  var LIMITS = { text: 240, twistCardText: 160, label: 32, result: 160, twist: 80 };
  var TARGETS = { sizes: { s: 0.4, m: 0.4, l: 0.15, xl: 0.05 }, forced: 0.2, plants: 1 / 3, cardsPerRank: 30, waysMedian: 100 };
  var ENGINE_COUNTERS = ["refusals", "lifelines_used", "demoted"];   // DESIGN.md 9.6 and 14.16
  var ENDING_TYPES = ["death", "arrest", "betrayal"];                // DESIGN.md 7.1; 14.21 lets a pack rename them for display
  var DASH = /\u2014/;
  var PRONOUN_MIN = 2;
  var PRONOUN_MAX = 7;

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function isPlain(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function list(value) {
    return Array.isArray(value) ? value : (value == null ? [] : [value]);
  }

  function median(numbers) {
    var sorted = numbers.slice().sort(function (a, b) { return a - b; });
    return sorted.length ? sorted[Math.floor((sorted.length - 1) / 2)] : 0;
  }

  function share(part, whole) {
    return whole ? Math.round(part / whole * 100) / 100 : 0;
  }

  // ---- Conditions -----------------------------------------------------------------

  // The flag names a condition reads, into out.
  function flagsRead(cond, out) {
    var key;
    if (!isPlain(cond)) { return; }
    if (isPlain(cond.flags)) {
      list(cond.flags.has).concat(list(cond.flags.lacks)).forEach(function (name) { if (typeof name === "string") { out[name] = true; } });
    }
    ["count", "since"].forEach(function (key2) {
      if (isPlain(cond[key2])) { Object.keys(cond[key2]).forEach(function (name) { out[name] = true; }); }
    });
    list(cond.any).forEach(function (inner) { flagsRead(inner, out); });
    if (cond.not) { flagsRead(cond.not, out); }
    for (key in cond) {
      if (has(cond, key) && key !== "flags" && key !== "count" && key !== "since" && key !== "any" && key !== "not" && isPlain(cond[key]) && key === "when") { flagsRead(cond[key], out); }
    }
  }

  // Every condition object anywhere in raw pack data: each value under a key
  // named "when", and the conditions on castWhere slots.
  function eachWhen(value, fn) {
    var key;
    if (Array.isArray(value)) {
      value.forEach(function (item) { eachWhen(item, fn); });
    } else if (isPlain(value)) {
      for (key in value) {
        if (!has(value, key)) { continue; }
        if (key === "when") { fn(value[key]); }
        eachWhen(value[key], fn);
      }
    }
  }

  // Whether a condition can only pass while a meter is in the danger zone.
  function needsDanger(cond, low, high) {
    var id, range;
    if (!isPlain(cond)) { return false; }
    if (isPlain(cond.meters)) {
      for (id in cond.meters) {
        range = cond.meters[id];
        if (typeof range === "number") {
          if (range <= low || range >= high) { return true; }
        } else if (isPlain(range)) {
          if (typeof range.min === "number" && range.min >= high) { return true; }
          if (typeof range.max === "number" && range.max <= low) { return true; }
        }
      }
    }
    if (Array.isArray(cond.any) && cond.any.length) {
      return cond.any.every(function (inner) { return needsDanger(inner, low, high); });
    }
    return false;
  }

  // Which rank indexes a card can be drawn at. Only its top-level rank
  // condition is read: anything subtler counts as every rank.
  function ranksOf(card, pack) {
    var out = [];
    pack.ranks.forEach(function (rank, i) {
      if (!card.when || !("rank" in card.when) || Game.conditions.check({ rank: card.when.rank }, { pack: pack, rankIndex: i })) { out.push(i); }
    });
    return out;
  }

  // The origins a card can appear in: the ones its top-level origin
  // condition names, or every origin.
  function originsOf(card, pack) {
    var all = pack.origins.map(function (origin) { return origin.id; });
    if (!card.when || !("origin" in card.when)) { return all; }
    return all.filter(function (id) { return list(card.when.origin).indexOf(id) >= 0; });
  }

  // ---- Text lengths -----------------------------------------------------------------

  function range(values) {
    if (!values.length) { return [0, 0]; }
    return [Math.min.apply(null, values), Math.max.apply(null, values)];
  }

  function lengths(texts) {
    return range(texts.filter(function (text) { return typeof text === "string"; }).map(function (text) { return text.length; }));
  }

  function personRange(pack, kind, field) {
    var def = pack.people[kind];
    var firsts = [];
    var lasts, nicks, first, last, nick;
    if (!def) { return [0, 0]; }
    def.pronouns.forEach(function (pronoun) {
      (pack.pools[def.first[pronoun]] || []).forEach(function (entry) { firsts.push(entry.text); });
    });
    first = lengths(firsts);
    lasts = def.last ? (pack.pools[def.last] || []).map(function (entry) { return entry.text; }) : [];
    last = def.last ? lengths(lasts) : [0, 0];
    nicks = def.nick > 0 && pack.pools[def.nicks] ? pack.pools[def.nicks].map(function (entry) { return entry.text; }) : [];
    nick = nicks.length ? lengths(nicks) : null;
    if (field === "first") { return first; }
    if (field === "last") { return def.last ? last : first; }
    if (field === "nick") { return nick ? [Math.min(nick[0], first[0]), Math.max(nick[1], first[1])] : first; }
    // The full name: first, an optional quoted nickname, and the last name.
    return [first[0] + (def.last ? 1 + last[0] : 0) + (nick && def.nick >= 1 ? nick[0] + 3 : 0),
      first[1] + (def.last ? 1 + last[1] : 0) + (nick ? nick[1] + 3 : 0)];
  }

  function castRange(pack, ids, field) {
    var values = [];
    if (field && field in Game.templates.PRONOUNS.he) { return [PRONOUN_MIN, PRONOUN_MAX]; }
    ids.forEach(function (id) {
      var def = pack.cast[id];
      if (!def) { return; }
      if (!field || field === "short") { values.push(def.short); }
      else if (field === "name") { values.push(def.name); }
      else if (field === "line") { values.push(def.line || ""); }
      else if (field === "grudge" || field === "favor") {
        Object.keys(def.memories).forEach(function (memory) { if (def.memories[memory].kind === field) { values.push(def.memories[memory].phrase); } });
      }
    });
    return lengths(values);
  }

  function rankRange(pack) {
    var titles = pack.ranks.map(function (rank) { return rank.title; });
    pack.origins.forEach(function (origin) {
      Object.keys(origin.rankTitles).forEach(function (id) { titles.push(origin.rankTitles[id]); });
    });
    return lengths(titles);
  }

  function playerRange(pack, field) {
    var kinds = pack.origins.map(function (origin) { return origin.person || ("player" in pack.people ? "player" : null); }).filter(Boolean);
    var out = null;
    if (field === "nick") {
      return lengths(pack.origins.map(function (origin) { return origin.nick; }).filter(Boolean).concat(kinds.length ? [] : [""]));
    }
    if (field && field in Game.templates.PRONOUNS.he) { return [PRONOUN_MIN, PRONOUN_MAX]; }
    if (!kinds.length) { kinds = Object.keys(pack.people); }
    kinds.forEach(function (kind) {
      // The player's name has no nickname in it.
      var def = pack.people[kind];
      var r;
      if (!def) { return; }
      r = personRange(pack, kind, field === "first" || field === "last" ? field : "plain");
      if (!field || field === "name") {
        r = [personRange(pack, kind, "first")[0] + (def.last ? 1 + personRange(pack, kind, "last")[0] : 0),
          personRange(pack, kind, "first")[1] + (def.last ? 1 + personRange(pack, kind, "last")[1] : 0)];
      }
      out = out ? [Math.min(out[0], r[0]), Math.max(out[1], r[1])] : r;
    });
    return out || [0, 0];
  }

  function slotRange(pack, slot, field) {
    var values;
    if (slot.type === "pool") {
      values = slot.entries.map(function (entry) {
        if (!field || field === "text") { return entry.text; }
        return entry.data[field] == null ? "" : String(entry.data[field]);
      });
      return lengths(values);
    }
    if (slot.type === "person") {
      if (field && field in Game.templates.PRONOUNS.he) { return [PRONOUN_MIN, PRONOUN_MAX]; }
      return personRange(pack, slot.person, field || "name");
    }
    if (slot.type === "cast") { return castRange(pack, [slot.cast], field); }
    if (slot.type === "role") { return castRange(pack, (pack.roles[slot.role] || []).map(function (rule) { return rule.cast; }), field); }
    if (slot.type === "castWhere") { return castRange(pack, pack.castIds, field); }
    return [0, 0];
  }

  // The shortest and longest a parsed text can read. slotMap is the card's
  // slots, or null.
  function measure(parts, pack, slotMap) {
    var low = 0;
    var high = 0;
    parts.forEach(function (part) {
      var r;
      if (typeof part === "string") {
        r = [part.length, part.length];
      } else if (part.alt) {
        r = part.alt.reduce(function (acc, option) {
          var m = measure(option, pack, slotMap);
          return acc ? [Math.min(acc[0], m[0]), Math.max(acc[1], m[1])] : m;
        }, null) || [0, 0];
      } else if (part.bad != null) {
        r = [part.bad.length + 2, part.bad.length + 2];
      } else if (slotMap && slotMap[part.name]) {
        r = slotRange(pack, slotMap[part.name], part.field);
      } else if (pack.cast[part.name]) {
        r = castRange(pack, [part.name], part.field);
      } else if (part.name === "player") {
        r = playerRange(pack, part.field);
      } else if (part.name === "rank") {
        r = rankRange(pack);
      } else if (part.name === "last") {
        r = part.field === "rank" ? rankRange(pack) : part.field === "ending" ? lengths(pack.endingIds.map(function (id) { return pack.endings[id].title; })) :
          playerRange(pack, part.field === "first" ? "first" : "name");
      } else {
        r = [part.raw.length + 2, part.raw.length + 2];
      }
      low += r[0];
      high += r[1];
    });
    return [low, high];
  }

  // ---- The checks ----------------------------------------------------------------------

  Game.validate = function (packId) {
    var C = Game.conditions;
    var K = Game.compile;
    var errors = [];
    var warnings = [];
    var counts = {};
    var pack = typeof packId === "string" ? K.get(packId) : null;
    var raw = typeof packId === "string" ? Game._raw(packId) : null;
    var report = { pack: packId, ok: false, errors: errors, warnings: warnings, counts: counts };
    var sizes, low, high, played, read, set;

    function error(rule, where, message) { errors.push({ rule: rule, where: where, message: message }); }
    function warn(rule, where, message) { warnings.push({ rule: rule, where: where, message: message }); }

    if (!pack || !raw) {
      error("load", "pack " + packId, "no pack is registered under this id");
      return report;
    }

    // 8 and 15, and everything else the engine checks while reading: every
    // problem it reported for this pack.
    Game.problems().forEach(function (line) {
      if (line.indexOf("[" + packId + "] ") === 0) { error("load", "", line.slice(packId.length + 3)); }
    });
    pack.fatal.forEach(function (message) { error("load", "", message); });

    sizes = pack.tuning.sizes;
    low = pack.tuning.dangerLow;
    high = pack.tuning.dangerHigh;
    played = Object.keys(pack.cards).map(function (id) { return pack.cards[id]; }).filter(function (card) {
      return card.kind === "core" || card.kind === "pressure" || card.kind === "scheduled" || card.kind === "promotion" || card.kind === "lifeline" || card.kind === "demotion";
    });

    function signed(move) {
      return move.size ? move.sign * sizes[move.size] : move.amount;
    }

    function costs(choice) {
      var id;
      if (choice.end || choice.schedule.length) { return true; }
      if (choice.cast.some(function (effect) { return effect.bond < 0; })) { return true; }
      for (id in choice.moves) {
        if (pack.meters[pack.meterIndex[id]].wants === "up" ? signed(choice.moves[id]) < 0 : signed(choice.moves[id]) > 0) { return true; }
      }
      // An ongoing effect that drifts a meter the wrong way, and a step down,
      // are costs too (DESIGN.md 14.16).
      if (choice.down) { return true; }
      for (id in (choice.ongoing ? choice.ongoing.per : {})) {
        if (pack.meters[pack.meterIndex[id]].wants === "up" ? choice.ongoing.per[id] < 0 : choice.ongoing.per[id] > 0) { return true; }
      }
      return false;
    }

    function plants(choice) {
      return choice.set.length > 0 || choice.add.length > 0 || choice.schedule.length > 0 ||
        choice.cast.some(function (effect) { return effect.bond !== 0 || effect.remember || effect.status; });
    }

    // 1 and 2. Two choices, and every choice costs something.
    played.forEach(function (card) {
      ["left", "right"].forEach(function (side) {
        card[side].forEach(function (choice) {
          if (!costs(choice)) {
            error("2", "card " + card.id + " " + side + (card[side].length > 1 ? " (variant " + (choice.index + 1) + ")" : ""),
              "only gives: it moves no meter against what the player wants, now or by drift, schedules nothing, lowers no bond, and costs no rank");
          }
        });
      });
    });

    // 10. Both choices on a lifeline pull its meter back from the edge by at
    // least size l.
    pack.deck.lifeline.forEach(function (card) {
      var meter = card.intercepts.meter;
      var away = card.intercepts.edge === "min" ? 1 : -1;
      ["left", "right"].forEach(function (side) {
        card[side].forEach(function (choice) {
          var move = choice.moves[meter];
          if (!move || signed(move) * away < sizes.l) {
            error("10", "card " + card.id + " " + side + (card[side].length > 1 ? " (variant " + (choice.index + 1) + ")" : ""),
              "is on a lifeline, so it must move " + meter + " away from its " + card.intercepts.edge + " edge by at least l");
          }
        });
      });
    });

    // 10. Pressure cards need a condition that puts a meter in the danger zone.
    pack.deck.pressure.forEach(function (card) {
      if (!needsDanger(card.when, low, high)) {
        error("10", "card " + card.id, "is a pressure card, but its when does not require a meter at " + low + " or below, or " + high + " or above");
      }
    });

    // 9. Every flag read is set somewhere, and every flag set is read.
    read = Object.create(null);
    set = Object.create(null);
    eachWhen(raw.cards.concat(raw.origins, raw.twists, [raw.manifest || {}], [raw.pools]), function (cond) {
      var found = {};
      (function walk(c) {
        if (!isPlain(c)) { return; }
        flagsRead(c, found);
        list(c.any).forEach(walk);
        if (c.not) { walk(c.not); }
      })(cond);
      Object.keys(found).forEach(function (name) { read[name] = true; });
    });
    ENGINE_COUNTERS.forEach(function (name) { set[name] = true; });
    pack.origins.forEach(function (origin) {
      origin.flags.forEach(function (flag) { set[flag[0]] = true; });
      // An heir run sets "heir", and its own start flags (DESIGN.md 14.11).
      origin.heir.forEach(function (rule) {
        set.heir = true;
        rule.flags.forEach(function (flag) { set[flag[0]] = true; });
      });
    });
    Object.keys(pack.cards).forEach(function (id) {
      pack.cards[id].left.concat(pack.cards[id].right).forEach(function (choice) {
        choice.set.forEach(function (name) { set[name] = true; });
        choice.add.forEach(function (pair) { set[pair[0]] = true; });
      });
    });
    Object.keys(read).sort().forEach(function (name) {
      if (!set[name]) { error("9", "flag " + name, "is read by a condition, but nothing sets it, so the condition never sees it set"); }
    });
    Object.keys(set).sort().forEach(function (name) {
      if (!read[name] && ENGINE_COUNTERS.indexOf(name) < 0) { warn("9", "flag " + name, "is set, but no condition reads it yet"); }
    });

    // 13. Length limits, measured with the shortest and the longest fills.
    // Too long even with the shortest fills is an error. Too long only with
    // the longest is a warning.
    function limit(parts, slotMap, max, rule, where, what) {
      var r = measure(parts, pack, slotMap);
      if (r[0] > max) { error(rule, where, what + " is " + r[0] + " characters or more, over the limit of " + max); }
      else if (r[1] > max) { warn(rule, where, what + " can run to " + r[1] + " characters with the longest fills, over the limit of " + max); }
    }
    Object.keys(pack.cards).forEach(function (id) {
      var card = pack.cards[id];
      var where = "card " + id;
      card.text.forEach(function (variant) {
        limit(variant.parts, card.slotMap, card.twists ? LIMITS.twistCardText : LIMITS.text, "13", where + (card.text.length > 1 ? " text (variant " + (variant.index + 1) + ")" : " text"),
          card.twists ? "text on a card that allows twists" : "text");
      });
      ["left", "right"].forEach(function (side) {
        card[side].forEach(function (choice) {
          var at = where + " " + side + (card[side].length > 1 ? " (variant " + (choice.index + 1) + ")" : "");
          limit(choice.label, card.slotMap, LIMITS.label, "13", at, "the label");
          choice.result.forEach(function (result) {
            limit(result.parts, card.slotMap, LIMITS.result, "13", at + " result" + (choice.result.length > 1 ? " (variant " + (result.index + 1) + ")" : ""), "the result line");
          });
        });
      });
    });
    pack.twists.forEach(function (twist) { limit(twist.text, null, LIMITS.twist, "13", "twist " + twist.id, "the line"); });

    // 14. A name that starts in lower case ("the Judge", a nickname, a
    // pronoun) placed right after a full stop, question mark, or exclamation
    // mark renders in lower case unless the token has |cap. The engine
    // capitalizes the first letter of every finished text, so only a name
    // after sentence-ending punctuation inside a text is reported.
    (function () {
      var PRONOUNS = Game.templates.PRONOUNS;
      var SENTENCE_END = /[.!?]["'”’)\]]*\s+$/;
      var PUNCT_END = /[.!?]["'”’)\]]*$/;
      function lower(text) { return typeof text === "string" && /^[^A-Za-z0-9À-ɏ]*[a-zß-ÿ]/.test(text); }
      function poolTexts(name) { return (pack.pools[name] || []).map(function (entry) { return entry.text; }); }
      function personStarts(kind, field) {
        var def = pack.people[kind];
        var firsts = [];
        if (!def) { return []; }
        def.pronouns.forEach(function (pronoun) { firsts = firsts.concat(poolTexts(def.first[pronoun])); });
        if (field === "last") { return def.last ? poolTexts(def.last) : firsts; }
        if (field === "nick") { return (def.nick > 0 && pack.pools[def.nicks] ? poolTexts(def.nicks) : []).concat(firsts); }
        return firsts;
      }
      function castStarts(ids, field) {
        var out = [];
        ids.forEach(function (id) {
          var def = pack.cast[id];
          if (!def) { return; }
          if (!field || field === "short") { out.push(def.short); }
          else if (field === "name") { out.push(def.name); }
          else if (field === "line") { out.push(def.line || ""); }
          else if (field === "grudge" || field === "favor") {
            Object.keys(def.memories).forEach(function (memory) { if (def.memories[memory].kind === field) { out.push(def.memories[memory].phrase); } });
          }
        });
        return out;
      }
      // Every way the token can start, or [] when it is not a name.
      function starts(part, slotMap) {
        var slot = slotMap ? slotMap[part.name] : null;
        var field = part.field;
        var kinds;
        if (field && field in PRONOUNS.he) {
          return slot && slot.type === "pool" ? [] : (slot || pack.cast[part.name] || part.name === "player" ? ["he"] : []);
        }
        if (slot) {
          if (slot.type === "person") { return personStarts(slot.person, field); }
          if (slot.type === "cast") { return castStarts([slot.cast], field); }
          if (slot.type === "role") { return castStarts((pack.roles[slot.role] || []).map(function (rule) { return rule.cast; }), field); }
          if (slot.type === "castWhere") { return castStarts(pack.castIds, field); }
          return [];
        }
        if (pack.cast[part.name]) { return castStarts([part.name], field); }
        if (part.name === "player") {
          if (field === "nick") { return pack.origins.map(function (origin) { return origin.nick; }).filter(Boolean); }
          kinds = pack.origins.map(function (origin) { return origin.person || ("player" in pack.people ? "player" : null); }).filter(Boolean);
          return kinds.reduce(function (out, kind) { return out.concat(personStarts(kind, field)); }, []);
        }
        return [];
      }
      // Walks a parsed text. state: 0 inside a sentence, 1 right after
      // sentence-ending punctuation, 2 after that punctuation and a space (a
      // name here starts a sentence). Returns the state at the end, so a
      // choice passes it on.
      function walk(parts, slotMap, state, where, found) {
        parts.forEach(function (part) {
          var next;
          if (typeof part === "string") {
            if (!part.trim()) { state = state >= 1 ? 2 : 0; }
            else if (SENTENCE_END.test(part)) { state = 2; }
            else if (PUNCT_END.test(part)) { state = 1; }
            else { state = 0; }
            return;
          }
          if (part.alt) {
            next = 0;
            part.alt.forEach(function (option) { next = Math.max(next, walk(option, slotMap, state, where, found)); });
            state = next;
            return;
          }
          if (part.bad == null && state === 2 && part.filters.indexOf("cap") < 0) {
            var bad = starts(part, slotMap).filter(lower);
            if (bad.length && !found[part.raw]) {
              found[part.raw] = true;
              error("14", where, "{" + part.raw + "} follows the end of a sentence and can read \"" + bad[0] + "\" in lower case. Write {" + part.raw + "|cap}");
            }
          }
          state = 0;
        });
        return state;
      }
      function check(parts, slotMap, where) { if (parts) { walk(parts, slotMap, 0, where, {}); } }
      Object.keys(pack.cards).forEach(function (id) {
        var card = pack.cards[id];
        card.text.forEach(function (variant) { check(variant.parts, card.slotMap, "card " + id + " text" + (card.text.length > 1 ? " (variant " + (variant.index + 1) + ")" : "")); });
        ["left", "right"].forEach(function (side) {
          card[side].forEach(function (choice) {
            var at = "card " + id + " " + side + (card[side].length > 1 ? " (variant " + (choice.index + 1) + ")" : "");
            check(choice.label, card.slotMap, at + " label");
            choice.result.forEach(function (result) { check(result.parts, card.slotMap, at + " result"); });
            choice.schedule.forEach(function (plan) { check(plan.note, card.slotMap, at + " schedule note"); });
          });
        });
        check(card.warning, card.slotMap, "card " + id + " warning");
      });
      pack.twists.forEach(function (twist) { check(twist.text, null, "twist " + twist.id); });
      pack.origins.forEach(function (origin) { check(origin.blurb, null, "origin " + origin.id + " blurb"); });
      pack.endingIds.forEach(function (id) {
        var ending = pack.endings[id];
        ending.text.forEach(function (variant) { check(variant.parts, null, "ending " + id + " text"); });
        check(ending.epitaph, null, "ending " + id + " epitaph");
      });
    })();

    // 14. No name from the denylist, and no em dashes, in any text.
    (function () {
      var names = list(raw.manifest && raw.manifest.denylist).filter(function (name) { return typeof name === "string" && name.trim(); });
      // Matched without accents, so "Guzman" finds "Guzm\u00e1n" and the other
      // way round (Game.text.fold keeps every index, so the match is sliced
      // from the text as written).
      var fold = Game.text.fold;
      var ALNUM = Game.text.ALNUM;
      var pattern = names.length ? new RegExp("(^|[^" + ALNUM + "])(" + names.map(function (name) {
        return fold(name.trim()).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }).join("|") + ")(?![" + ALNUM + "])", "i") : null;
      var SKIP = { id: true, art: true, portrait: true, background: true, speaker: true, card: true, cast: true, role: true, pool: true, person: true,
        kind: true, arc: true, tags: true, fits: true, intro: true, endings: true, end: true, remember: true, remembers: true, set: true, clear: true,
        has: true, lacks: true, unlike: true, carry: true, first: true, last: true, nicks: true, portraits: true, files: true, endingPriority: true, origin: true };
      var reported = Object.create(null);
      function scan(value, where, key) {
        var match;
        if (typeof value === "string") {
          if (DASH.test(value)) { error("14", where, "has an em dash: " + JSON.stringify(value.slice(0, 80))); }
          if (pattern && !SKIP[key]) {
            match = pattern.exec(fold(value));
            if (match) { match = value.substr(match.index + match[1].length, match[2].length); }
            if (match && !reported[where + match.toLowerCase()]) {
              reported[where + match.toLowerCase()] = true;
              error("14", where, "uses \"" + match + "\", a name on the denylist");
            }
          }
        } else if (Array.isArray(value)) {
          value.forEach(function (item) { scan(item, where, key); });
        } else if (isPlain(value)) {
          Object.keys(value).forEach(function (k) {
            if (k === "denylist" || k === "art") { return; }
            scan(value[k], where, k);
          });
        }
      }
      scan(raw.manifest || {}, "manifest", null);
      Object.keys(raw.pools).forEach(function (name) { scan(raw.pools[name], "pool " + name, null); });
      raw.cast.forEach(function (def) { scan(def, "cast " + def.id, null); });
      raw.origins.forEach(function (def) { scan(def, "origin " + def.id, null); });
      raw.endings.forEach(function (def) { scan(def, "ending " + def.id, null); });
      raw.cards.forEach(function (def) { scan(def, "card " + def.id, null); });
      raw.twists.forEach(function (def) { scan(def, "twist " + def.id, null); });
    })();

    // 14.9. A {last.*} token only where there must have been a last life: on a
    // card, choice, or variant whose when requires last. Anywhere else (an
    // origin blurb, an ending, a twist, a cast line, a pool) it can show on a
    // first career, so it is always reported.
    (function () {
      var LAST = /\{last\.[A-Za-z_]+/;
      var needs = C.needsLast;
      function quotes(parts) { return !!parts && Game.templates.tokens(parts).some(function (token) { return token.name === "last"; }); }
      function report(where) { error("14.9", where, "quotes {last.*} but its when does not require last, so a first career has no last life to name"); }
      function anywhere(value, where) {
        if (typeof value === "string") { if (LAST.test(value)) { report(where); return true; } }
        else if (Array.isArray(value)) { return value.some(function (item) { return anywhere(item, where); }); }
        else if (isPlain(value)) { return Object.keys(value).some(function (k) { return anywhere(value[k], where); }); }
        return false;
      }
      Object.keys(pack.cards).forEach(function (id) {
        var card = pack.cards[id];
        var cardNeeds = needs(card.when);
        card.text.forEach(function (variant) {
          if (variant.last && !cardNeeds && !needs(variant.when)) { report("card " + id + " text" + (card.text.length > 1 ? " (variant " + (variant.index + 1) + ")" : "")); }
        });
        ["left", "right"].forEach(function (side) {
          card[side].forEach(function (choice) {
            var at = "card " + id + " " + side + (card[side].length > 1 ? " (variant " + (choice.index + 1) + ")" : "");
            var choiceNeeds = cardNeeds || needs(choice.when);
            if (choice.last && !choiceNeeds) { report(at + " label"); }
            choice.result.forEach(function (result) {
              if (result.last && !choiceNeeds && !needs(result.when)) { report(at + " result"); }
            });
            choice.schedule.forEach(function (plan) {
              if (plan.note && quotes(plan.note) && !choiceNeeds) { report(at + " schedule note"); }
            });
          });
        });
        if (card.warning && quotes(card.warning) && !cardNeeds) { report("card " + id + " warning"); }
      });
      raw.origins.forEach(function (def) { anywhere(def, "origin " + def.id); });
      raw.endings.forEach(function (def) { anywhere(def, "ending " + def.id); });
      raw.twists.forEach(function (def) { anywhere(def, "twist " + def.id); });
      raw.cast.forEach(function (def) { anywhere(def, "cast " + def.id); });
      Object.keys(raw.pools).forEach(function (name) { anywhere(raw.pools[name], "pool " + name); });
    })();

    // ---- Counts (10.8 "Reports", 20.2, 20.4) ----------------------------------------

    (function () {
      var core = pack.deck.core;
      var perRank = [];
      var families = Object.create(null);
      var perOrigin = Object.create(null);
      var ways = [];
      var meterCounts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
      var choices = 0;
      var planted = 0;
      var forced = 0;
      var cardsWithMoves = 0;

      pack.origins.forEach(function (origin) { perOrigin[origin.id] = { all: 0, only: 0 }; });
      pack.ranks.forEach(function (rank) {
        perRank.push({ rank: rank.id, core: 0, sizes: { s: 0, m: 0, l: 0, xl: 0, number: 0 }, push: {} });
        pack.meters.forEach(function (meter) { perRank[perRank.length - 1].push[meter.id] = 0; });
      });

      core.concat(pack.deck.pressure).forEach(function (card) {
        var family = card.family || "(no tag)";
        var origins = originsOf(card, pack);
        families[family] = (families[family] || 0) + 1;
        origins.forEach(function (id) {
          perOrigin[id].all += 1;
          if (origins.length < pack.origins.length) { perOrigin[id].only += 1; }
        });
      });

      core.forEach(function (card) {
        var left = card.left[0];
        var right = card.right[0];
        var ranks = ranksOf(card, pack);
        var slotWays, textWays;
        ranks.forEach(function (i) {
          var row = perRank[i];
          row.core += 1;
          [left, right].forEach(function (choice) {
            Object.keys(choice.moves).forEach(function (id) {
              var move = choice.moves[id];
              row.sizes[move.size || "number"] += 1;
              row.push[id] += signed(move) * (pack.meters[pack.meterIndex[id]].wants === "up" ? 1 : -1);
            });
          });
        });
        [left, right].forEach(function (choice) {
          var n = Object.keys(choice.moves).length;
          choices += 1;
          meterCounts[Math.min(n, 4)] += 1;
          if (plants(choice)) { planted += 1; }
        });
        if (Object.keys(left.moves).length || Object.keys(right.moves).length) { cardsWithMoves += 1; }
        if (Object.keys(left.moves).some(function (id) { return right.moves[id] && Math.sign(signed(left.moves[id])) === Math.sign(signed(right.moves[id])); })) { forced += 1; }

        // How many ways the template can read: its fills times its texts.
        slotWays = card.slots.reduce(function (total, slot) {
          var n = 1;
          var def;
          if (slot.type === "pool") { n = slot.entries.length; }
          else if (slot.type === "person") {
            def = pack.people[slot.person];
            n = def.pronouns.reduce(function (sum, pronoun) {
              return sum + (pack.pools[def.first[pronoun]] || []).length * (def.last ? (pack.pools[def.last] || []).length : 1) *
                (def.nick > 0 && pack.pools[def.nicks] ? pack.pools[def.nicks].length + 1 : 1);
            }, 0);
          } else if (slot.type === "castWhere") { n = pack.castIds.length; }
          return total * Math.max(1, n);
        }, 1);
        textWays = card.text.reduce(function (sum, variant) {
          return sum + variant.parts.reduce(function (total, part) { return total * (part.alt ? part.alt.length : 1); }, 1);
        }, 0);
        ways.push(slotWays * Math.max(1, textWays));
      });

      counts.cards = { total: Object.keys(pack.cards).length, intro: pack.deck.intro.length, core: core.length, pressure: pack.deck.pressure.length, scheduled: pack.deck.scheduled.length };
      counts.twists = pack.twists.length;
      // Ledger (DESIGN.md 14.8): the share of schedule plans the player is told about.
      (function () {
        var plans = 0;
        var noted = 0;
        Object.keys(pack.cards).forEach(function (id) {
          ["left", "right"].forEach(function (side) {
            pack.cards[id][side].forEach(function (choice) {
              choice.schedule.forEach(function (plan) {
                plans += 1;
                if (plan.note) { noted += 1; }
              });
            });
          });
        });
        counts.planNotes = { plans: plans, noted: noted, share: share(noted, plans) };
      })();
      // Succession (DESIGN.md 14.9): cards that only come after a certain last life.
      // Pixel art (DESIGN.md 14.10): art keys with a sprite, a src, or still a shape.
      (function () {
        var keys = Object.keys(pack.art);
        var shapes = keys.filter(function (key) { return !pack.art[key].sprite && !pack.art[key].src; });
        counts.art = { total: keys.length, drawn: keys.length - shapes.length, shapes: shapes.length };
        if (shapes.length) {
          warn("14.10", "art", shapes.length + " of " + keys.length + " art keys are still drawn as shapes, such as " + shapes.slice(0, 3).join(", "));
        }
      })();
      counts.lastCards = Object.keys(pack.cards).filter(function (id) { return C.needsLast(pack.cards[id].when); }).length;
      // Lives you earn (DESIGN.md 14.13): origins open from the start, and
      // hints short enough for one line.
      // Ongoing effects and demotion (DESIGN.md 14.16).
      (function () {
        var ids = Object.create(null);
        var starts = 0;
        var stops = 0;
        var downs = 0;
        Object.keys(pack.cards).forEach(function (id) {
          pack.cards[id].left.concat(pack.cards[id].right).forEach(function (choice) {
            if (choice.ongoing) { ids[choice.ongoing.id] = true; starts++; }
            stops += choice.stop.length ? 1 : 0;
            downs += choice.down ? 1 : 0;
          });
        });
        counts.ongoing = { effects: Object.keys(ids).length, starts: starts, stops: stops, downs: downs,
          demoteRanks: pack.ranks.filter(function (rank) { return rank.demote; }).length };
      })();
      counts.openOrigins = { open: pack.origins.filter(function (origin) { return !origin.unlock; }).length, total: pack.origins.length };
      pack.origins.forEach(function (origin) {
        if (origin.unlock && origin.unlock.hint.length > 80) { warn("14.13", "origin " + origin.id + " unlock", "the hint is " + origin.unlock.hint.length + " characters; keep it to one line of 80 or fewer"); }
      });
      // Old age (DESIGN.md 17): a health card is one that counts something
      // from a set age on, as in when: { age: { min }, count }. Its age should
      // be tuning.oldAge, which the simulator reads.
      Object.keys(pack.cards).forEach(function (id) {
        var when = pack.cards[id].when;
        if (when && when.count && when.age && typeof when.age.min === "number" && when.age.min !== pack.tuning.oldAge) {
          warn("17", "card " + id, "it reads as a health card from age " + when.age.min + ", but tuning.oldAge is " + pack.tuning.oldAge + ", so the simulator reports old age from a different age");
        }
      });
      // The picker's words in content/packs.js (DESIGN.md 14.23) match the
      // pack's own, since a page that loads one pack shows them for the rest.
      (function () {
        var about = typeof Game._listed === "function" ? Game._listed(packId) : null;
        var words = raw.manifest && isPlain(raw.manifest.words) ? raw.manifest.words : {};
        var own = { title: raw.manifest && typeof raw.manifest.title === "string" ? raw.manifest.title : undefined, pitch: words.pitch, run: words.run, runs: words.runs };
        if (Game.packs().indexOf(packId) < 0) { return; }
        if (!about) { warn("14.23", "content/packs.js", "gives no words for " + packId + ", so the picker shows its id until the pack is played; add { title, pitch, run, runs }"); return; }
        ["title", "pitch", "run", "runs"].forEach(function (key) {
          if (typeof own[key] === "string" && own[key] !== about[key]) {
            warn("14.23", "content/packs.js", packId + "." + key + " is " + JSON.stringify(about[key] === undefined ? null : about[key]) + ", but the pack says " + JSON.stringify(own[key]));
          }
        });
      })();
      // Plural words (DESIGN.md 14.22): words.runs and words.turns, for a pack
      // whose run or turn word does not take a plain "s".
      ["runs", "turns"].forEach(function (key) {
        var words = raw.manifest && isPlain(raw.manifest.words) ? raw.manifest.words : {};
        if (key in words && (typeof words[key] !== "string" || !words[key].trim())) {
          warn("14.22", "manifest", "words." + key + " is empty, so the plural falls back to the singular with an s");
        }
      });
      // Languages (DESIGN.md 14.24): each language the pack is written in
      // needs a string table, or the shell cannot be shown in it.
      (function () {
        var codes = raw.manifest && Array.isArray(raw.manifest.languages) ? raw.manifest.languages : [];
        codes.forEach(function (code) {
          if (typeof code === "string" && typeof Game.hasLanguage === "function" && !Game.hasLanguage(code)) {
            warn("14.24", "manifest", "languages names " + JSON.stringify(code) + ", which has no string table; add lang/" + code + ".js and list it in lang/index.js");
          }
        });
      })();
      // Art in words (DESIGN.md 14.27): every art key wants one short
      // sentence; without one the game says a generic line.
      (function () {
        var bare = Object.keys(pack.art).filter(function (key) { return !pack.alt[key]; });
        if (bare.length) {
          warn("14.27", "alt", bare.length + " of " + Object.keys(pack.art).length + " art keys have no description, so a screen reader hears a generic line: " + bare.join(", "));
        }
        Object.keys(pack.alt).forEach(function (key) {
          if (pack.alt[key].length > 120) { warn("14.27", "alt " + key, "is " + pack.alt[key].length + " characters; keep it to one short sentence (120 at most)"); }
        });
      })();

      // Commendations (DESIGN.md 14.26): when takes only the listed keys,
      // and ids are unique (the reader skips a second one). A pack aims for
      // 12 to 16 (24 with many origins); a flag no card or origin sets can never be earned.
      (function () {
        var defs = raw.commendations || [];
        var known = ["origin", "rank", "ending", "type", "seasons", "legacy", "flags", "daily", "streak", "natural"];
        var ids = {};
        defs.forEach(function (def) {
          if (ids[def.id]) { error("14.26", "commendation " + def.id, "the id is used twice"); }
          ids[def.id] = true;
          if (isPlain(def.when)) {
            Object.keys(def.when).forEach(function (key) {
              if (known.indexOf(key) < 0) { error("14.26", "commendation " + def.id, "when has an unknown key \"" + key + "\"; the keys are " + known.join(", ")); }
            });
          }
          if (typeof def.hint !== "string" || !def.hint.trim()) { warn("14.26", "commendation " + def.id, "has no hint, so Records shows nothing while it is not yet earned"); }
        });
        Game.problems().forEach(function (line) {
          var m = /^\[([^\]]+)\] .*commendation id "([^"]+)" is registered twice/.exec(line);
          if (m && m[1] === packId) { error("14.26", "commendation " + m[2], "the id is used twice; the second one was ignored"); }
        });
        pack.commendations.forEach(function (c) {
          (c.when.flags || []).forEach(function (name) {
            if (!set[name]) { warn("14.26", "commendation " + c.id, "needs the flag \"" + name + "\", which no card or origin sets"); }
          });
        });
        // Up to 24 where coverage needs more: one per origin plus the
        // others outgrows 16 once a pack has more than 8 origins.
        var most = pack.origins.length > 8 ? 24 : 16;
        if (defs.length && (defs.length < 12 || defs.length > most)) { warn("14.26", "commendations", "the pack has " + defs.length + "; DESIGN.md 14.26 asks for 12 to " + most + " here"); }
      })();
      // Ending type names (DESIGN.md 14.21): words.endingTypes may rename the
      // three types for display, each with a one and a many.
      (function () {
        var names = raw.manifest && isPlain(raw.manifest.words) ? raw.manifest.words.endingTypes : undefined;
        if (names === undefined) { return; }
        if (!isPlain(names)) { warn("14.21", "manifest", "words.endingTypes must be an object like { death: { one, many } }"); return; }
        Object.keys(names).forEach(function (type) {
          var entry = names[type];
          if (ENDING_TYPES.indexOf(type) < 0) {
            warn("14.21", "manifest", "words.endingTypes names the type \"" + type + "\", but the types are " + ENDING_TYPES.join(", "));
            return;
          }
          ["one", "many"].forEach(function (form) {
            if (!isPlain(entry) || typeof entry[form] !== "string" || !entry[form].trim()) {
              warn("14.21", "manifest", "words.endingTypes." + type + "." + form + " is empty, so the " + type + " type keeps its usual name");
            }
          });
        });
      })();
      // Sound (DESIGN.md 14.12): effects, ending stings and ambiences, and
      // the scenes and ending types that would play in silence.
      (function () {
        var sounds = pack.sounds;
        var table = sounds ? Object.keys(sounds) : [];
        var covered = Object.create(null);
        var quiet, types;
        counts.sounds = { effects: 0, endings: 0, ambiences: 0, files: 0 };
        if (!sounds) {
          warn("14.12", "sounds", "the pack has no sounds table, so the game is silent");
          return;
        }
        table.forEach(function (key) {
          var family = key.split(".")[0];
          counts.sounds[family === "sfx" ? "effects" : family === "end" ? "endings" : "ambiences"] += 1;
          if (sounds[key].src) { counts.sounds.files += 1; }
          (sounds[key].scenes || []).forEach(function (scene) { covered[scene] = true; });
        });
        quiet = Object.keys(pack.art).filter(function (key) { return pack.art[key].shape.split("-")[0] === "scene" && !covered[key]; });
        if (quiet.length) {
          warn("14.12", "sounds", quiet.length + " scene art key" + (quiet.length === 1 ? " has" : "s have") + " no ambience: " + quiet.slice(0, 5).join(", ") + (quiet.length > 5 ? " and more" : ""));
        }
        types = [];
        pack.endingIds.forEach(function (id) {
          var type = pack.endings[id].type;
          if (type && types.indexOf(type) < 0 && !sounds["end." + type]) { types.push(type); }
        });
        if (types.length) {
          warn("14.12", "sounds", "no ending sting for the ending type" + (types.length === 1 ? " " : "s ") + types.join(", ") + " (keys " + types.map(function (type) { return "end." + type; }).join(", ") + ")");
        }
      })();
      // Reworded text (DESIGN.md 14.17): optional, so only counted.
      counts.alt = { described: Object.keys(pack.alt).length, total: Object.keys(pack.art).length };
      counts.flavor = pack.flavor ? { examples: pack.flavor.examples.length, denylist: pack.flavor.denylist.length, maxWait: pack.flavor.maxWait } : null;
      if (!pack.ledger) {
        warn("14.8", "manifest", "the pack has no ledger words (owed, settled, people, grudge, favor, looseEnds), so the Ledger panel has no headings");
      }
      counts.endings = pack.endingIds.length;
      counts.poolEntries = Object.keys(pack.pools).reduce(function (sum, name) { return sum + pack.pools[name].length; }, 0);
      counts.perOrigin = perOrigin;
      counts.perFamily = families;
      counts.perRank = perRank.map(function (row) {
        var total = row.sizes.s + row.sizes.m + row.sizes.l + row.sizes.xl + row.sizes.number;
        var push = {};
        Object.keys(row.push).forEach(function (id) { push[id] = row.core ? Math.round(row.push[id] / row.core * 10) / 10 : 0; });
        return { rank: row.rank, core: row.core, sizes: { s: share(row.sizes.s, total), m: share(row.sizes.m, total), l: share(row.sizes.l, total), xl: share(row.sizes.xl, total), number: share(row.sizes.number, total) }, pushPerCard: push };
      });
      counts.metersPerChoice = { one: share(meterCounts[1], choices), two: share(meterCounts[2], choices), three: share(meterCounts[3], choices), four: share(meterCounts[4], choices), none: share(meterCounts[0], choices) };
      counts.forcedMoves = share(forced, core.length);
      counts.plants = share(planted, choices);
      counts.ways = { median: median(ways), lowest: ways.length ? Math.min.apply(null, ways) : 0 };

      // Soft targets: warnings, so the numbers get looked at.
      counts.perRank.forEach(function (row) {
        if (row.core < TARGETS.cardsPerRank) { warn("11", "rank " + row.rank, row.core + " core cards can be drawn at this rank. About " + TARGETS.cardsPerRank + " are needed before it stops feeling repetitive"); }
        Object.keys(TARGETS.sizes).forEach(function (size) {
          if (row.core && Math.abs(row.sizes[size] - TARGETS.sizes[size]) > 0.15) {
            warn("4", "rank " + row.rank, Math.round(row.sizes[size] * 100) + "% of moves are " + size + ". The target is about " + Math.round(TARGETS.sizes[size] * 100) + "%");
          }
        });
        Object.keys(row.pushPerCard).forEach(function (id) {
          if (Math.abs(row.pushPerCard[id]) > 2) {
            warn("7", "rank " + row.rank, "the core cards push " + id + " " + (row.pushPerCard[id] > 0 ? "toward" : "away from") + " what the player wants by " + Math.abs(row.pushPerCard[id]) + " points a card on average. The target is close to zero");
          }
        });
      });
      if (choices && counts.metersPerChoice.one + counts.metersPerChoice.four + counts.metersPerChoice.none > 0.3) {
        warn("3", "core cards", Math.round((counts.metersPerChoice.one + counts.metersPerChoice.four + counts.metersPerChoice.none) * 100) + "% of choices move 0, 1, or 4 meters. A normal choice moves 2 or 3");
      }
      if (core.length && Math.abs(counts.forcedMoves - TARGETS.forced) > 0.1) {
        warn("5", "core cards", Math.round(counts.forcedMoves * 100) + "% are forced moves. The target is about " + Math.round(TARGETS.forced * 100) + "%");
      }
      if (choices && Math.abs(counts.plants - TARGETS.plants) > 0.12) {
        warn("6", "core cards", Math.round(counts.plants * 100) + "% of choices plant something for later. The target is about 1 in 3");
      }
      if (ways.length && counts.ways.median < TARGETS.waysMedian) {
        warn("20.2", "core cards", "the median core template reads " + counts.ways.median + " ways. The target is " + TARGETS.waysMedian + " or more");
      }
    })();

    report.ok = errors.length === 0;
    return report;
  };

  // The report as lines of text, for a terminal or a <pre>.
  // The length limits, for tools that check filled text (DESIGN.md 3.4).
  Game.validate.LIMITS = LIMITS;

  Game.validate.format = function (report, options) {
    var lines = [];
    var c = report.counts;
    var max = options && options.all ? Infinity : 40;
    function block(title, items) {
      if (!items.length) { return; }
      lines.push(title + " (" + items.length + "):");
      items.slice(0, max).forEach(function (item) { lines.push("  [" + item.rule + "] " + (item.where ? item.where + ": " : "") + item.message + "."); });
      if (items.length > max) { lines.push("  ... and " + (items.length - max) + " more. Use --all to see them."); }
      lines.push("");
    }
    lines.push("Pack " + report.pack + (report.ok ? ": passes." : ": fails."));
    lines.push("");
    block("Errors", report.errors);
    block("Warnings", report.warnings);
    if (c.cards) {
      lines.push("Counts:");
      lines.push("  cards " + c.cards.total + " (intro " + c.cards.intro + ", core " + c.cards.core + ", pressure " + c.cards.pressure + ", scheduled " + c.cards.scheduled +
        "), twists " + c.twists + ", endings " + c.endings + ", pool entries " + c.poolEntries);
      lines.push("  per origin (all / origin-only): " + Object.keys(c.perOrigin).map(function (id) { return id + " " + c.perOrigin[id].all + " / " + c.perOrigin[id].only; }).join(", "));
      lines.push("  per family: " + Object.keys(c.perFamily).sort().map(function (id) { return id + " " + c.perFamily[id]; }).join(", "));
      c.perRank.forEach(function (row) {
        lines.push("  rank " + row.rank + ": " + row.core + " core cards. Sizes s " + Math.round(row.sizes.s * 100) + "%, m " + Math.round(row.sizes.m * 100) + "%, l " +
          Math.round(row.sizes.l * 100) + "%, xl " + Math.round(row.sizes.xl * 100) + "%. Push per card: " +
          Object.keys(row.pushPerCard).map(function (id) { return id + " " + (row.pushPerCard[id] > 0 ? "+" : "") + row.pushPerCard[id]; }).join(", "));
      });
      lines.push("  meters per choice: none " + Math.round(c.metersPerChoice.none * 100) + "%, 1 " + Math.round(c.metersPerChoice.one * 100) + "%, 2 " + Math.round(c.metersPerChoice.two * 100) +
        "%, 3 " + Math.round(c.metersPerChoice.three * 100) + "%, 4 " + Math.round(c.metersPerChoice.four * 100) + "%");
      lines.push("  forced moves " + Math.round(c.forcedMoves * 100) + "% of core cards, plants " + Math.round(c.plants * 100) + "% of choices");
      lines.push("  ways a core template reads: median " + c.ways.median + ", lowest " + c.ways.lowest);
      lines.push("  cards gated on the last life: " + c.lastCards);
      lines.push("  art keys drawn as pixel art or images: " + c.art.drawn + " of " + c.art.total + " (" + c.art.shapes + " still shapes)");
      lines.push("  schedule plans with a note: " + c.planNotes.noted + " of " + c.planNotes.plans + " (" + Math.round(c.planNotes.share * 100) + "%)");
      lines.push("  ongoing effects: " + c.ongoing.effects + " (started by " + c.ongoing.starts + " choices, stopped by " + c.ongoing.stops + "); demotion: " +
        c.ongoing.demoteRanks + " ranks call their holder in, " + c.ongoing.downs + " choices step down");
      lines.push("  origins open from the start: " + c.openOrigins.open + " of " + c.openOrigins.total);
      lines.push("  sounds: " + c.sounds.effects + " effects, " + c.sounds.endings + " ending stings, " + c.sounds.ambiences + " ambiences (" + c.sounds.files + " from files)");
      if (c.alt) { lines.push("  art described in words: " + c.alt.described + " of " + c.alt.total); }
      lines.push("  flavor: " + (c.flavor ? c.flavor.examples + " examples, " + c.flavor.denylist + " denylist entries, waits up to " + c.flavor.maxWait + " ms" : "none, so cards are never reworded"));
    }
    return lines;
  };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
