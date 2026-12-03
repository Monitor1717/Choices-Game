/*
 * templates.js
 *
 * Text syntax, variants, slots, and generated people: the parts of the
 * template system that run during play (docs/DESIGN.md sections 10.3, 10.5
 * and 10.6). compile.js prepares the data these functions read.
 *
 * A filled slot is plain data, so a later card (and a saved run) can carry it:
 *   { kind: "pool", text, data }                  one pool entry
 *   { kind: "person", first, last, nick, name, pronoun, portrait, type }
 *   { kind: "cast", id }                          a recurring character
 */
(function (root) {
  "use strict";

  var Game = root.Game;
  var C = Game.conditions;

  // ---- Text -----------------------------------------------------------------

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  // Lookup tables have no prototype, so a token such as {x.constructor}
  // cannot find something that was never put there.
  function dict(source) {
    var out = Object.create(null);
    var key;
    for (key in source) {
      if (has(source, key)) { out[key] = source[key]; }
    }
    return out;
  }

  var PRONOUNS = dict({
    he:   dict({ he: "he",   him: "him",  his: "his",   hers: "his",    himself: "himself" }),
    she:  dict({ he: "she",  him: "her",  his: "her",   hers: "hers",   himself: "herself" }),
    they: dict({ he: "they", him: "them", his: "their", hers: "theirs", himself: "themself" })
  });
  var PERSON_FIELDS = dict({ name: true, first: true, last: true, nick: true });
  var CAST_FIELDS = dict({ name: true, short: true, line: true });
  var MEMORY_FIELDS = dict({ grudge: true, favor: true });   // the phrase of the latest memory of that kind

  var TOKEN = /^([A-Za-z_][A-Za-z0-9_]*)(?:\.([A-Za-z_][A-Za-z0-9_]*))?((?:\|[A-Za-z_]+)*)$/;
  var parsed = Object.create(null);

  function splitOptions(inner) {
    var out = [];
    var depth = 0;
    var current = "";
    var i, ch;
    for (i = 0; i < inner.length; i++) {
      ch = inner.charAt(i);
      if (ch === "{") { depth++; } else if (ch === "}" && depth > 0) { depth--; }
      if (ch === "|" && depth === 0) {
        out.push(current);
        current = "";
      } else {
        current += ch;
      }
    }
    out.push(current);
    return out;
  }

  // A parsed text is a list of parts. A part is a string, a token
  // { name, field, filters, raw }, a choice { alt: [parts, parts, ...] }, or
  // { bad: "..." } for braces the engine could not read.
  function parseParts(text) {
    var parts = [];
    var literal = "";
    var i = 0;
    var end, body, match;

    function flush() {
      if (literal) { parts.push(literal); literal = ""; }
    }

    while (i < text.length) {
      if (text.charAt(i) === "[" && text.charAt(i + 1) === "[") {
        end = text.indexOf("]]", i + 2);
        if (end >= 0) {
          flush();
          parts.push({ alt: splitOptions(text.slice(i + 2, end)).map(parseParts) });
          i = end + 2;
          continue;
        }
      } else if (text.charAt(i) === "{") {
        end = text.indexOf("}", i + 1);
        if (end >= 0) {
          body = text.slice(i + 1, end);
          match = TOKEN.exec(body);
          flush();
          if (match) {
            parts.push({
              name: match[1],
              field: match[2] || null,
              filters: match[3] ? match[3].slice(1).split("|") : [],
              raw: body
            });
          } else {
            parts.push({ bad: body });
          }
          i = end + 1;
          continue;
        }
      }
      literal += text.charAt(i);
      i++;
    }
    flush();
    return parts;
  }

  function parse(text) {
    text = String(text);
    if (!parsed[text]) { parsed[text] = parseParts(text); }
    return parsed[text];
  }

  // Every token in a parsed text, including those inside [[choices]].
  function tokens(parts, out) {
    var i, j;
    out = out || [];
    for (i = 0; i < parts.length; i++) {
      if (typeof parts[i] === "string") { continue; }
      if (parts[i].alt) {
        for (j = 0; j < parts[i].alt.length; j++) { tokens(parts[i].alt[j], out); }
      } else {
        out.push(parts[i]);
      }
    }
    return out;
  }

  // Raises the first letter, stepping over an opening quote. Text that starts
  // with a digit is left alone.
  function capitalize(text) {
    var match = /[A-Za-z0-9À-ɏ]/.exec(text);
    if (!match || /[0-9]/.test(match[0])) { return text; }
    return text.slice(0, match.index) + match[0].toUpperCase() + text.slice(match.index + 1);
  }

  function pronoun(key, field) {
    return (key && PRONOUNS[key] ? PRONOUNS[key] : PRONOUNS.they)[field];
  }

  function personValue(person, field) {
    if (!field || field === "name") { return person.name; }
    if (field === "first") { return person.first; }
    if (field === "last") { return person.last || person.first; }
    if (field === "nick") { return person.nick || person.first; }
    if (field in PRONOUNS.he) { return pronoun(person.pronoun, field); }
    return null;
  }

  // The phrase of a character's most recent memory of one kind, "grudge" or
  // "favor", or null if there is none.
  function memory(pack, id, s, kind) {
    var def = pack.cast[id];
    var live = s.cast[id];
    var i, entry;
    if (!def || !live) { return null; }
    for (i = live.memories.length - 1; i >= 0; i--) {
      entry = def.memories[live.memories[i]];
      if (entry && entry.kind === kind) { return entry.phrase; }
    }
    return null;
  }

  function castValue(id, field, scope) {
    var def = scope.pack.cast[id];
    var live = scope.s.cast[id];
    if (!def) { return null; }
    if (!field || field === "short") { return def.short; }
    if (field === "name") { return def.name; }
    if (field === "line") { return (live && live.line) || def.line || ""; }
    if (field in PRONOUNS.he) { return pronoun(def.pronoun, field); }
    if (field in MEMORY_FIELDS) { return memory(scope.pack, id, scope.s, field); }
    return null;
  }

  // {last.name}, {last.first}, {last.rank}, {last.ending} (DESIGN.md 14.9),
  // or null when there was no last life.
  function lastValue(field, scope) {
    var last = scope.s.last;
    var origin, rank, ending;
    if (!last) { return null; }
    if (field === "name") { return last.name; }
    if (field === "first") { return last.first; }
    if (field === "rank") {
      origin = last.origin in scope.pack.originIndex ? scope.pack.origins[scope.pack.originIndex[last.origin]] : null;
      rank = last.rank in scope.pack.rankIndex ? scope.pack.ranks[scope.pack.rankIndex[last.rank]] : null;
      return Game.store.rankTitle(origin, rank, last.rank);
    }
    if (field === "ending") {
      ending = scope.pack.endings[last.ending];
      return ending ? ending.title : last.ending;
    }
    return null;
  }

  function poolValue(filled, field) {
    var value;
    if (!field) { return filled.text; }
    value = filled.data ? filled.data[field] : undefined;
    return typeof value === "string" || typeof value === "number" ? String(value) : null;
  }

  // Fields that fill in a name, a place, or a title rather than a pronoun, a
  // memory, or a spoken line (DESIGN.md 14.17: rewrites must keep them).
  function naming(field, people) {
    if (!field) { return true; }
    if (field in PRONOUNS.he || field in MEMORY_FIELDS || field === "line") { return false; }
    return people ? field in PERSON_FIELDS || field in CAST_FIELDS : true;
  }

  // scope: { pack, s, fill, rank, where, names }. When scope.names is a list,
  // every name, place, and title filled in is added to it, as filled and
  // before |cap, once each, if it has a capital letter.
  function tokenValue(part, scope) {
    var filled = scope.fill && has(scope.fill, part.name) ? scope.fill[part.name] : null;
    var value = null;
    var named = false;
    var i;
    if (filled) {
      if (filled.kind === "cast") { value = castValue(filled.id, part.field, scope); named = naming(part.field, true); }
      else if (filled.kind === "person") { value = personValue(filled, part.field); named = naming(part.field, true); }
      else { value = poolValue(filled, part.field); named = true; }
    } else if (scope.pack.cast[part.name]) {
      value = castValue(part.name, part.field, scope);
      named = naming(part.field, true);
    } else if (part.name === "player") {
      value = personValue(scope.s.player, part.field);
      named = naming(part.field, true);
    } else if (part.name === "rank" && !part.field) {
      value = scope.rank;
      named = true;
    } else if (part.name === "last") {
      value = lastValue(part.field, scope);
      named = true;
    }
    if (named && value != null && scope.names && /[A-Z\u00c0-\u00de]/.test(value) && scope.names.indexOf(value) < 0) { scope.names.push(value); }
    if (value == null) {
      Game._problem("[" + scope.pack.id + "] " + (scope.where ? scope.where + ": " : "") + "{" + part.raw + "} could not be filled in.");
      return "{" + part.raw + "}";
    }
    for (i = 0; i < part.filters.length; i++) {
      if (part.filters[i] === "cap") { value = capitalize(value); }
    }
    return value;
  }

  function render(parts, scope, rng) {
    var out = "";
    var i, part;
    for (i = 0; i < parts.length; i++) {
      part = parts[i];
      if (typeof part === "string") {
        out += part;
      } else if (part.alt) {
        out += render(part.alt[part.alt.length > 1 ? rng.int(part.alt.length) : 0], scope, rng);
      } else if (part.bad != null) {
        out += "{" + part.bad + "}";
      } else {
        out += tokenValue(part, scope);
      }
    }
    return out;
  }

  // ---- Variants ---------------------------------------------------------------
  // Entries with a "when" are checked in order and the first that passes is
  // used. If none pass, one of the entries without a "when" is picked at
  // random. ok(entry), when given, can rule an entry out.

  function pick(list, s, ok, rng) {
    var plain = [];
    var i, entry;
    for (i = 0; i < list.length; i++) {
      entry = list[i];
      if (entry.when && (!ok || ok(entry)) && C.check(entry.when, s)) { return entry; }
    }
    for (i = 0; i < list.length; i++) {
      entry = list[i];
      if (!entry.when && (!ok || ok(entry))) { plain.push(entry); }
    }
    if (!plain.length) { return null; }
    return plain[plain.length > 1 ? rng.int(plain.length) : 0];
  }

  // Whether pick() would find something. Uses no randomness.
  function some(list, s, ok) {
    var i, entry;
    for (i = 0; i < list.length; i++) {
      entry = list[i];
      if (ok && !ok(entry)) { continue; }
      if (!entry.when || C.check(entry.when, s)) { return true; }
    }
    return false;
  }

  // ---- Roles, people, slots ----------------------------------------------------

  // The cast id that holds a role right now, or null.
  function role(pack, name, s) {
    var rules = pack.roles[name];
    var i;
    if (!rules) { return null; }
    for (i = 0; i < rules.length; i++) {
      if (!rules[i].when || C.check(rules[i].when, s)) { return rules[i].cast; }
    }
    return null;
  }

  // The active characters a castWhere slot can pick, in cast order.
  function castWhere(slot, s) {
    var pack = s.pack;
    var out = [];
    var cond = { cast: Object.create(null) };
    var i, id;
    for (i = 0; i < pack.castIds.length; i++) {
      id = pack.castIds[i];
      if (!s.cast[id] || s.cast[id].status !== "active") { continue; }
      cond.cast = {};
      cond.cast[id] = slot.where;
      if (C.check(cond, s)) { out.push(id); }
    }
    return out;
  }

  function drawEntry(entries, s, rng, skip) {
    var list = [];
    var weights = [];
    var i, entry;
    for (i = 0; i < entries.length; i++) {
      entry = entries[i];
      if (entry.when && !C.check(entry.when, s)) { continue; }
      if (skip && skip(entry)) { continue; }
      list.push(entry);
      weights.push(entry.weight);
    }
    if (!list.length) { return null; }
    return list[list.length > 1 ? rng.weighted(weights) : 0];
  }

  // A generated extra. options.pronoun forces the pronoun, and options.plain
  // leaves the nickname off.
  function person(pack, kind, s, rng, options) {
    var def = pack.people[kind];
    var key, first, last, nick, portrait, name, met;
    options = options || {};
    if (!def || !def.pronouns.length) { return null; }
    if (options.pronoun) {
      if (def.pronouns.indexOf(options.pronoun) < 0) { return null; }
      key = options.pronoun;
    } else {
      key = def.pronouns[def.pronouns.length > 1 ? rng.int(def.pronouns.length) : 0];
    }
    // A stranger does not take the player's first name, while the pool has
    // others; it would read as the player.
    first = (s && s.player && s.player.first ? drawEntry(pack.pools[def.first[key]] || [], s, rng, function (entry) {
      return entry.text === s.player.first;
    }) : null) || drawEntry(pack.pools[def.first[key]] || [], s, rng);
    if (!first) { return null; }
    // A stranger does not share a surname or a nickname with one this
    // career has shown, nor the player's surname, nor a first name and
    // nickname pair, while the pools allow (s.met, kept by the engine). The
    // skips leave the number of draws as it was.
    met = s && s.met ? s.met : null;
    last = null;
    if (def.last) {
      last = (met ? drawEntry(pack.pools[def.last] || [], s, rng, function (entry) {
        return met.last.indexOf(entry.text) >= 0 || (s.player && s.player.last === entry.text);
      }) : null) || drawEntry(pack.pools[def.last] || [], s, rng);
      if (!last) { return null; }
    }
    nick = null;
    if (!options.plain && def.nick > 0 && pack.pools[def.nicks] && rng.next() < def.nick) {
      if (met) {
        nick = drawEntry(pack.pools[def.nicks], s, rng, function (entry) {
          return met.nick.indexOf(entry.text) >= 0 || met.pair.indexOf(first.text + "|" + entry.text) >= 0;
        }) || drawEntry(pack.pools[def.nicks], s, rng, function (entry) {
          return met.pair.indexOf(first.text + "|" + entry.text) >= 0;
        });
      }
      if (!nick) { nick = drawEntry(pack.pools[def.nicks], s, rng); }
    }
    portrait = def.portraits.length ? def.portraits[def.portraits.length > 1 ? rng.int(def.portraits.length) : 0] : null;
    name = first.text + (nick ? " “" + nick.text + "”" : "") + (last ? " " + last.text : "");
    return {
      kind: "person",
      type: kind,
      pronoun: key,
      first: first.text,
      last: last ? last.text : "",
      nick: nick ? nick.text : null,
      name: name,
      portrait: portrait
    };
  }

  function same(a, b) {
    if (a.kind !== b.kind) { return false; }
    if (a.kind === "cast") { return a.id === b.id; }
    if (a.kind === "person") { return a.name === b.name; }
    return a.text === b.text;
  }

  function fillOne(slot, fill, s, rng) {
    var pack = s.pack;
    var others = [];
    var firsts = Object.create(null);
    var i, key, got, id;

    for (i = 0; i < slot.unlike.length; i++) {
      if (fill[slot.unlike[i]]) { others.push(fill[slot.unlike[i]]); }
    }
    function clash(candidate) {
      var j;
      for (j = 0; j < others.length; j++) {
        if (same(candidate, others[j])) { return true; }
      }
      return false;
    }

    if (slot.type === "pool") {
      got = drawEntry(slot.entries, s, rng, function (entry) {
        return others.length > 0 && clash({ kind: "pool", text: entry.text });
      });
      return got ? { kind: "pool", text: got.text, data: got.data } : null;
    }
    if (slot.type === "person") {
      // Two strangers on one card never share a first name, so the text
      // stays readable.
      for (key in fill) {
        if (fill[key].kind === "person") { firsts[fill[key].first] = true; }
      }
      for (i = 0; i < 12; i++) {
        got = person(pack, slot.person, s, rng);
        if (!got) { return null; }
        if (!firsts[got.first] && !clash(got)) { return got; }
      }
      return clash(got) ? null : got;
    }
    if (slot.type === "cast" || slot.type === "role") {
      id = slot.type === "cast" ? slot.cast : role(pack, slot.role, s);
      if (!id || !pack.cast[id]) { return null; }
      got = { kind: "cast", id: id };
      return clash(got) ? null : got;
    }
    if (slot.type === "castWhere") {
      // Never somebody another slot on the card already holds.
      for (key in fill) {
        if (fill[key].kind === "cast") { firsts[fill[key].id] = true; }
      }
      got = castWhere(slot, s).filter(function (candidate) {
        return !firsts[candidate] && !clash({ kind: "cast", id: candidate });
      });
      return got.length ? { kind: "cast", id: got[got.length > 1 ? rng.int(got.length) : 0] } : null;
    }
    return null;
  }

  // Fills every slot of a card, in the order the card declares them. Slots in
  // "carried" arrive already filled. Returns null if a slot cannot be filled.
  function fillSlots(card, s, rng, carried) {
    var fill = Object.create(null);
    var i, slot, got;
    for (i = 0; i < card.slots.length; i++) {
      slot = card.slots[i];
      if (carried && has(carried, slot.name)) {
        fill[slot.name] = carried[slot.name];
        continue;
      }
      got = fillOne(slot, fill, s, rng);
      if (!got) { return null; }
      fill[slot.name] = got;
    }
    return fill;
  }

  // Whether fillSlots would succeed. Uses no randomness, so the draw can ask
  // about every card without disturbing the run. Slots in "carried" are
  // already filled.
  function canFill(card, s, carried) {
    var pack = s.pack;
    var ids = Object.create(null);
    var i, j, slot, count, id;
    for (i = 0; i < card.slots.length; i++) {
      slot = card.slots[i];
      if (carried && has(carried, slot.name)) {
        if (carried[slot.name].kind === "cast") { ids[slot.name] = carried[slot.name].id; }
        continue;
      }
      if (slot.type === "pool") {
        if (slot.sure) { continue; }
        count = 0;
        for (j = 0; j < slot.entries.length && count < slot.need; j++) {
          if (!slot.entries[j].when || C.check(slot.entries[j].when, s)) { count++; }
        }
        if (count < slot.need) { return false; }
      } else if (slot.type === "person") {
        if (!slot.ok) { return false; }
      } else if (slot.type === "cast" || slot.type === "role") {
        id = slot.type === "cast" ? slot.cast : role(pack, slot.role, s);
        if (!id || !pack.cast[id]) { return false; }
        for (j = 0; j < slot.unlike.length; j++) {
          if (ids[slot.unlike[j]] === id) { return false; }
        }
        ids[slot.name] = id;
      } else if (slot.type === "castWhere") {
        count = castWhere(slot, s).filter(function (candidate) {
          var key;
          for (key in ids) {
            if (ids[key] === candidate) { return false; }
          }
          return true;
        }).length;
        if (!count) { return false; }
      } else {
        return false;
      }
    }
    return true;
  }

  Game.templates = {
    parse: parse,
    tokens: tokens,
    render: render,
    capitalize: capitalize,
    pick: pick,
    some: some,
    role: role,
    person: person,
    fillSlots: fillSlots,
    canFill: canFill,
    PRONOUNS: PRONOUNS,
    PERSON_FIELDS: PERSON_FIELDS,
    CAST_FIELDS: CAST_FIELDS,
    MEMORY_FIELDS: MEMORY_FIELDS,
    memory: memory,
    castWhere: castWhere
  };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
