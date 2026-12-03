/*
 * compile.js
 *
 * Turns what a pack's files registered into the form the engine runs:
 * defaults filled in, text parsed, references resolved. Everything the engine
 * cannot read is added to Game.problems() and left out, so a mistake in one
 * card never stops the game (docs/DESIGN.md section 14.3).
 *
 * This is the reading half of the data contract in DESIGN.md sections 9, 10
 * and 19. The authoring rules in 10.8 (costs, balance, text limits, the name
 * denylist) belong to the validator, which arrives with Milestone 2.
 *
 * What this engine supports is DESIGN.md 14.5, row 1. Keys that belong to a
 * later milestone are named in a problem line and ignored.
 */
(function (root) {
  "use strict";

  var Game = root.Game;
  var C = Game.conditions;
  var T = Game.templates;
  var isPlain = Game._isPlain;

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function dict(source) {
    var out = Object.create(null);
    var key;
    for (key in source) {
      if (has(source, key)) { out[key] = source[key]; }
    }
    return out;
  }

  function keys(text) {
    var out = Object.create(null);
    text.split(" ").forEach(function (key) { out[key] = true; });
    return out;
  }

  // Engine defaults from DESIGN.md section 17. A pack overrides any of them in
  // its manifest under "tuning", using these names.
  var TUNING = {
    meterStart: 50,                              // where a meter starts unless the origin says
    sizes: { s: 5, m: 10, l: 15, xl: 25 },       // card effect sizes
    bandEdges: [20, 39, 60, 79],                 // the top of each band but the last. The first and last bands are the danger zone.
    pressureChance: 0.35,                        // chance of a pressure card while a meter is in the danger zone
    cardWeight: 10,                              // default card weight
    cooldown: 12,                                // default turns before a card can repeat
    sameSpeakerMul: 0.2,                         // weight multiplier for the same speaker twice in a row
    unseenMul: 1.5,                              // weight multiplier for a card never shown on this device
    twistChance: 0.25,                           // chance a twist attaches to a card that allows twists
    arcGap: 4,                                   // turns between two cards of one arc
    reofferSeasons: 8,                           // seasons before a refused promotion is offered again
    lifelines: 2,                                // lifeline cards a run may use, at most
    startAge: 22,                                // unless the origin says
    oldAge: 68,                                  // the age old age begins; the pack's health cards carry it too
    lateStart: 36,                               // an origin starting at this age or older is a late starter (simulator only, 6.5)
    turnsPerYear: 4,
    seasons: ["spring", "summer", "autumn", "winter"],
    bondMin: -3,
    bondMax: 3
  };
  var POOL_WEIGHT = 10;
  var ORIGIN_WEIGHT = 10;

  var KINDS = keys("intro core pressure scheduled promotion lifeline demotion");
  var LATER_KINDS = {};   // kind -> milestone, for kinds a later engine adds

  var MANIFEST_KEYS = keys("title words meters endingPriority ranks roles tuning denylist art defaultBackground warner generator nicknames ledger succession languages");
  var SUCCESSION_KEYS = keys("carry");
  var CARRY_KEYS = keys("when bond remember");
  var LAST_FIELDS = keys("name first rank ending");
  var LEDGER_KEYS_LIST = ["owed", "settled", "people", "grudge", "favor", "looseEnds"];
  var LEDGER_KEYS = keys(LEDGER_KEYS_LIST.join(" "));
  var WARNER_KEYS = keys("cast when every lead");
  var GENERATOR_KEYS = keys("voice flags");
  var METER_KEYS = keys("id name wants art bands ends");
  var RANK_KEYS = keys("id title stakes legacy offer demote");
  var DEMOTE_KEYS = keys("when seasons card");
  var OFFER_KEYS = keys("card seasons when fallback");
  var FALLBACK_KEYS = keys("card seasons");
  var NICKNAME_KEYS = keys("at styles plain");
  var ROLE_KEYS = keys("when cast");
  var ART_KEYS = keys("shape tint src sprite parts palette");
  var SPRITE_KEYS = keys("w h palette rows");
  var SPRITES_KEYS = keys("palette parts");
  // Pixel art sizes by the entry's shape family (DESIGN.md 14.10): [w, h].
  var SPRITE_SIZES = { figure: [32, 32], icon: [12, 12], end: [32, 32], scene: [48, 64] };
  var SPRITE_NAMES = { figure: "a portrait", icon: "an icon", end: "an ending emblem", scene: "a scene" };
  var COLOR = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
  // Characters a flattened sprite's palette uses, in order.
  var PALETTE_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&*+-/:;<=>?@^_~";
  // Sound (DESIGN.md 14.12): recipes the UI plays; the engine only checks them.
  var WAVES = ["sine", "square", "triangle", "sawtooth"];
  var NOISES = ["white", "pink", "brown"];
  var TONE_KEYS = keys("wave notes filter volume attack decay at src");
  var NOISE_KEYS = keys("noise filter length volume attack decay at src");
  var LAYERED_KEYS = keys("layers volume scenes src");
  var SOUND_KEY = /^(sfx|end|amb)\.[a-z0-9][a-z0-9_.-]*$/;
  var NOTE_NAME = /^[A-G](#|b)?[0-8]$/;
  // Reworded card text (DESIGN.md 14.17).
  var FLAVOR_KEYS = keys("system examples denylist maxWait");
  var FLAVOR_EXAMPLE_KEYS = keys("written rewrite");
  var FLAVOR_WAIT = 2000;
  var FLAVOR_WAIT_RANGE = [250, 10000];
  var FLAVOR_EXAMPLES = [6, 10];
  var FLAVOR_SYSTEM_MAX = 1200;
  var EFFECT_SECONDS = 2;    // an effect or ending sting lasts less than this
  var LOOP_SECONDS = 12;     // one ambience layer repeats on a length up to this
  var PEOPLE_KEYS = keys("first last nick nicks portraits");
  var CAST_KEYS = keys("id name short line pronoun portrait bond status memories");
  var ORIGIN_KEYS = keys("id title blurb weight art player start intro ends endings rankTitles heir unlock");
  var HEIR_KEYS = keys("when chance start");
  var UNLOCK_KEYS = keys("when hint");
  var HEIR_START_KEYS = keys("meters flags schedule");
  var PLAYER_KEYS = keys("age pronoun nick person");
  var START_KEYS = keys("rank meters flags cast");
  var START_CAST_KEYS = keys("bond status remember line");
  var CARD_KEYS = keys("id title kind when weight cooldown maxPerRun priority arc tags twists speaker slots portrait background text left right intercepts warning");
  var CHOICE_KEYS = keys("label when meters set clear add cast schedule promote end result ongoing stop rank");
  var ONGOING_KEYS = keys("id label per seasons until note");
  var CAST_EFFECT_KEYS = keys("bond status remember");
  var SCHEDULE_KEYS = keys("card in chance carry note stack");
  var SLOT_KEYS = keys("pool tags person cast role castWhere unlike");
  var SAY_KEYS = keys("when say");
  var ENDING_KEYS = keys("id type title art text epitaph natural");
  // Commendations (DESIGN.md 14.26): read once, when a career ends.
  var COMMENDATION_KEYS = keys("id title text hint when");
  var COMMEND_WHEN_KEYS = keys("origin rank ending type seasons legacy flags daily streak natural");
  var ENDING_TYPES = ["death", "arrest", "betrayal"];   // DESIGN.md 7.1; a pack may rename them for display (14.21)
  var TWIST_KEYS = keys("id fits when weight text left right");
  var TWIST_FORBIDDEN = keys("set clear add cast schedule end promote result");
  var NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;

  function build(rawPack) {
    var warningSource = Object.create(null);   // card id -> its warning as written
    var id = rawPack.id;
    var manifest = rawPack.manifest || {};
    var reached = Object.create(null);   // ending id -> something can end a run with it
    var info;

    var pack = {
      id: id,
      title: typeof manifest.title === "string" ? manifest.title : "",
      words: { turn: "turn", run: "run" },
      languages: ["en"],
      tuning: null,
      art: Object.create(null),
      defaultBackground: null,
      meters: [],
      meterIndex: Object.create(null),
      endingPriority: [],
      ranks: [],
      rankIndex: Object.create(null),
      roles: Object.create(null),
      pools: Object.create(null),
      people: Object.create(null),
      cast: Object.create(null),
      castIds: [],
      endings: Object.create(null),
      endingIds: [],
      cards: Object.create(null),
      twists: [],
      warner: null,                     // { cast, when, every }, or null
      generator: { voice: [], flags: [] },  // read only by the card generator (21.3)
      nicknames: null,                  // { at: rank index, styles: [[counter, names]], plain: [names] } (14.7)
      ledger: null,                     // { owed, settled, people, grudge, favor, looseEnds } words, or null (14.8)
      commendations: [],                // [{ id, title, text, hint, when }] in pack order (14.26)
      sounds: null,                     // frozen { key: recipe } table for the UI, or null (14.12)
      flavor: null,                     // frozen { system, examples, denylist, maxWait }, or null (14.17)
      alt: Object.create(null),         // art key -> one short sentence describing it (14.27)
      succession: { carry: [] },        // [{ bond: range, add, remember }]: what the last life leaves (14.9)
      deck: { intro: [], core: [], pressure: [], scheduled: [], promotion: [], lifeline: [], demotion: [] },
      origins: [],
      originIndex: Object.create(null),
      fatal: []
    };

    function say(where, message) {
      Game._problem("[" + id + "] " + (where ? where + ": " : "") + message + ".");
    }

    function fatal(message) {
      pack.fatal.push(message + ".");
      say("", message);
    }

    function unknown(object, known, where) {
      Object.keys(object).forEach(function (key) {
        if (!(key in known)) { say(where, "unknown key \"" + key + "\" was ignored"); }
      });
    }

    function from(kind, itemId) {
      var file = rawPack.from[kind + ":" + itemId];
      return file ? " (" + file + ")" : "";
    }

    function artKey(key, where, what) {
      if (key == null) { return null; }
      if (typeof key !== "string" || !key) {
        say(where, what + " must be an art key");
        return null;
      }
      if (!(key in pack.art)) {
        say(where, what + " \"" + key + "\" is not in the manifest's art table, so it draws as the shape \"unknown\"");
      }
      return key;
    }

    function strings(value, where, what) {
      var list = typeof value === "string" ? [value] : value;
      var out = [];
      if (value == null) { return out; }
      if (!Array.isArray(list)) {
        say(where, what + " must be a list of text");
        return out;
      }
      list.forEach(function (item) {
        if (typeof item === "string" && item) { out.push(item); } else { say(where, what + " holds something that is not text"); }
      });
      return out;
    }

    function lintWhen(when, where) {
      C.lint(when, info, function (message) { say(where, "when: " + message); });
    }

    // ---- Tuning ---------------------------------------------------------------

    (function () {
      var over = manifest.tuning;
      var t = {
        sizes: dict(TUNING.sizes),
        bandEdges: TUNING.bandEdges.slice(),
        seasons: TUNING.seasons.slice()
      };
      Object.keys(TUNING).forEach(function (key) {
        if (typeof TUNING[key] === "number") { t[key] = TUNING[key]; }
      });
      if (over != null && !isPlain(over)) { say("manifest", "tuning must be an object"); }
      if (isPlain(over)) {
        Object.keys(over).forEach(function (key) {
          var value = over[key];
          var ok;
          if (!has(TUNING, key)) {
            say("manifest", "unknown tuning key \"" + key + "\" was ignored");
          } else if (typeof TUNING[key] === "number") {
            if (typeof value === "number") { t[key] = value; } else { say("manifest", "tuning." + key + " must be a number"); }
          } else if (key === "sizes") {
            if (!isPlain(value)) { say("manifest", "tuning.sizes must be an object"); return; }
            Object.keys(value).forEach(function (size) {
              if (size in t.sizes && typeof value[size] === "number" && value[size] > 0) { t.sizes[size] = value[size]; }
              else { say("manifest", "tuning.sizes." + size + " was ignored"); }
            });
          } else if (key === "bandEdges") {
            ok = Array.isArray(value) && value.length >= 2 && value.every(function (edge, i) {
              return typeof edge === "number" && edge >= 0 && edge < 100 && (i === 0 || edge > value[i - 1]);
            });
            if (ok) { t.bandEdges = value.slice(); } else { say("manifest", "tuning.bandEdges must be a rising list of numbers"); }
          } else if (key === "seasons") {
            ok = Array.isArray(value) && value.length >= 1 && value.every(function (season) { return typeof season === "string" && season; });
            if (ok) { t.seasons = value.slice(); } else { say("manifest", "tuning.seasons must be a list of season ids"); }
          }
        });
      }
      if (!(t.turnsPerYear >= 1)) { t.turnsPerYear = TUNING.turnsPerYear; }
      t.turnsPerYear = Math.round(t.turnsPerYear);
      t.dangerLow = t.bandEdges[0];
      t.dangerHigh = t.bandEdges[t.bandEdges.length - 1] + 1;
      pack.tuning = t;
    })();

    // ---- Manifest: words, art, meters, ranks ------------------------------------

    if (!rawPack.manifest) { fatal("The pack has no manifest. One of its files must call define({...})"); }
    unknown(manifest, MANIFEST_KEYS, "manifest");

    if (isPlain(manifest.words)) {
      Object.keys(manifest.words).forEach(function (key) {
        if (typeof manifest.words[key] === "string") { pack.words[key] = manifest.words[key]; }
      });
      // endingTypes (DESIGN.md 14.21): display names for the ending types,
      // { <type>: { one, many } }. Only whole entries are kept; the UI shows
      // its own names for a type the pack leaves out, and the validator warns
      // about the rest (an unknown type or an empty name).
      if (isPlain(manifest.words.endingTypes)) {
        pack.words.endingTypes = {};
        ENDING_TYPES.forEach(function (type) {
          var names = manifest.words.endingTypes[type];
          if (isPlain(names) && typeof names.one === "string" && names.one.trim() && typeof names.many === "string" && names.many.trim()) {
            pack.words.endingTypes[type] = { one: names.one, many: names.many };
          }
        });
      }
    }

    // languages (DESIGN.md 14.24): the languages the pack's own text is
    // written in. English when left out. The validator warns about a code
    // with no string table.
    if (manifest.languages != null) {
      if (Array.isArray(manifest.languages) && manifest.languages.length &&
          manifest.languages.every(function (code) { return typeof code === "string" && /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(code); })) {
        pack.languages = manifest.languages.filter(function (code, i, all) { return all.indexOf(code) === i; });
      } else {
        say("manifest", "languages must be a list of language codes, such as [\"en\"]");
      }
    }

    if (manifest.art != null && !isPlain(manifest.art)) { say("manifest", "art must be an object"); }
    // ---- Pixel art (DESIGN.md 14.10) ---------------------------------------------
    // A palette: single characters other than "." mapped to #rgb or #rrggbb.
    function readPalette(value, where) {
      var out = Object.create(null);
      if (value == null) { return out; }
      if (!isPlain(value)) { say(where, "palette must be an object of single characters and #colors"); return out; }
      Object.keys(value).forEach(function (ch) {
        if (ch.length !== 1 || ch === ".") { say(where, "palette key \"" + ch + "\" must be one character other than \".\""); return; }
        if (typeof value[ch] !== "string" || !COLOR.test(value[ch])) { say(where, "palette." + ch + " must be a color like #1b1a1f"); return; }
        out[ch] = value[ch].toLowerCase();
      });
      return out;
    }

    // { w, h, rows, palette }: rows exactly w characters, h of them. Every
    // character but "." must be in one of the palettes it can see (palettes
    // null: checked later, by the art entry). Returns the sprite or null.
    function readSprite(def, where, palettes) {
      var out, i;
      var bad = Object.create(null);
      if (!isPlain(def)) { say(where, "must be { w, h, rows, palette }"); return null; }
      unknown(def, SPRITE_KEYS, where);
      if (!(def.w === Math.round(def.w) && def.w > 0 && def.h === Math.round(def.h) && def.h > 0)) { say(where, "w and h must be whole numbers above 0"); return null; }
      if (!Array.isArray(def.rows) || !def.rows.every(function (row) { return typeof row === "string"; })) { say(where, "rows must be a list of strings"); return null; }
      if (def.rows.length !== def.h) { say(where, "has " + def.rows.length + " rows and h is " + def.h); return null; }
      out = { w: def.w, h: def.h, rows: def.rows.slice(), palette: readPalette(def.palette, where) };
      for (i = 0; i < out.rows.length; i++) {
        if (out.rows[i].length !== out.w) { say(where, "row " + (i + 1) + " is " + out.rows[i].length + " characters and w is " + out.w); return null; }
      }
      if (!palettes) { return out; }
      out.rows.join("").split("").forEach(function (ch) {
        if (ch === "." || ch in out.palette || palettes.some(function (p) { return ch in p; })) { return; }
        bad[ch] = true;
      });
      if (Object.keys(bad).length) { say(where, "uses " + Object.keys(bad).map(function (ch) { return "\"" + ch + "\""; }).join(", ") + ", not in any palette"); return null; }
      return out;
    }

    var library = { palette: Object.create(null), parts: Object.create(null) };
    if (rawPack.sprites != null) {
      (function () {
        var def = rawPack.sprites;
        var where = "sprites" + (rawPack.from.sprites ? " (" + rawPack.from.sprites + ")" : "");
        if (!isPlain(def)) { say(where, "must be { palette, parts }"); return; }
        unknown(def, SPRITES_KEYS, where);
        library.palette = readPalette(def.palette, where);
        if (def.parts != null && !isPlain(def.parts)) { say(where, "parts must be an object of named sprites"); return; }
        Object.keys(isPlain(def.parts) ? def.parts : {}).forEach(function (name) {
          // A part may use characters an art entry's palette fills in, so
          // only the shared palette and its own are checked here; the entry
          // checks the rest.
          var part = readSprite(def.parts[name], "sprites part " + name, null);
          if (part) { library.parts[name] = part; }
        });
      })();
    }

    // Flattens one grid of colors (null for transparent) into a frozen
    // { w, h, palette, rows } with characters of its own.
    function flatten(w, h, colors) {
      var palette = {};
      var index = Object.create(null);
      var rows = [];
      var y, x, row, color;
      for (y = 0; y < h; y++) {
        row = "";
        for (x = 0; x < w; x++) {
          color = colors[y * w + x];
          if (color == null) { row += "."; continue; }
          if (!(color in index)) {
            index[color] = PALETTE_CHARS.charAt(Object.keys(index).length);
            palette[index[color]] = color;
          }
          row += index[color];
        }
        rows.push(row);
      }
      return Object.freeze({ w: w, h: h, palette: Object.freeze(palette), rows: Object.freeze(rows) });
    }

    // Paints a sprite onto colors; a character takes its color from the
    // entry's palette, then the sprite's own, then the shared one.
    function paint(colors, sprite, entryPalette) {
      var y, x, ch;
      for (y = 0; y < sprite.h; y++) {
        for (x = 0; x < sprite.w; x++) {
          ch = sprite.rows[y].charAt(x);
          if (ch === ".") { continue; }
          colors[y * sprite.w + x] = entryPalette[ch] || sprite.palette[ch] || library.palette[ch] || null;
        }
      }
    }

    function artSprite(entry, where, shape) {
      var size = SPRITE_SIZES[shape.split("-")[0]] || null;
      var entryPalette = readPalette(entry.palette, where);
      var sprite, parts, colors, missing, unknownChars;
      if (entry.sprite != null && entry.parts != null) { say(where, "has both sprite and parts; the parts were ignored"); }
      if (entry.sprite != null) {
        sprite = readSprite(entry.sprite, where + " sprite", [library.palette, entryPalette]);
        if (!sprite) { return null; }
        if (size && (sprite.w !== size[0] || sprite.h !== size[1])) { say(where, "sprite is " + sprite.w + " by " + sprite.h + "; " + SPRITE_NAMES[shape.split("-")[0]] + " is " + size[0] + " by " + size[1]); return null; }
        colors = new Array(sprite.w * sprite.h);
        paint(colors, sprite, entryPalette);
        return flatten(sprite.w, sprite.h, colors);
      }
      if (entry.parts == null) {
        if (entry.palette != null) { say(where, "palette only belongs with sprite or parts"); }
        return null;
      }
      if (!Array.isArray(entry.parts) || !entry.parts.length || !entry.parts.every(function (name) { return typeof name === "string"; })) { say(where, "parts must be a list of part names"); return null; }
      missing = entry.parts.filter(function (name) { return !(name in library.parts); });
      if (missing.length) { say(where, "names " + missing.map(function (name) { return "\"" + name + "\""; }).join(", ") + ", not in sprites.parts"); return null; }
      parts = entry.parts.map(function (name) { return library.parts[name]; });
      size = size || [parts[0].w, parts[0].h];
      if (parts.some(function (part) { return part.w !== size[0] || part.h !== size[1]; })) {
        say(where, "parts must all be " + size[0] + " by " + size[1] + (SPRITE_SIZES[shape.split("-")[0]] ? " for " + SPRITE_NAMES[shape.split("-")[0]] : "")); return null;
      }
      unknownChars = Object.create(null);
      parts.forEach(function (part) {
        part.rows.join("").split("").forEach(function (ch) {
          if (ch !== "." && !(ch in entryPalette) && !(ch in part.palette) && !(ch in library.palette)) { unknownChars[ch] = true; }
        });
      });
      if (Object.keys(unknownChars).length) { say(where, "parts use " + Object.keys(unknownChars).map(function (ch) { return "\"" + ch + "\""; }).join(", ") + ", not in any palette"); return null; }
      colors = new Array(size[0] * size[1]);
      parts.forEach(function (part) { paint(colors, part, entryPalette); });
      return flatten(size[0], size[1], colors);
    }

    if (isPlain(manifest.art)) {
      Object.keys(manifest.art).forEach(function (key) {
        var entry = manifest.art[key];
        var shape;
        if (!isPlain(entry)) { say("art " + key, "must be { shape, tint, src }"); return; }
        unknown(entry, ART_KEYS, "art " + key);
        shape = typeof entry.shape === "string" && entry.shape ? entry.shape : "unknown";
        pack.art[key] = {
          shape: shape,
          tint: typeof entry.tint === "string" && entry.tint ? entry.tint : null,
          src: typeof entry.src === "string" && entry.src ? entry.src : null,
          sprite: artSprite(entry, "art " + key, shape)
        };
      });
    }
    // Descriptions of the art (DESIGN.md 14.27): one short sentence per key.
    if (rawPack.alt) {
      Object.keys(rawPack.alt).forEach(function (key) {
        var text = rawPack.alt[key];
        var where = "alt " + key + (rawPack.from["alt:" + key] ? " (" + rawPack.from["alt:" + key] + ")" : "");
        if (typeof text !== "string" || !text.trim()) { say(where, "must be one short sentence describing the art"); return; }
        if (!(key in pack.art)) { say(where, "describes \"" + key + "\", which is not in the manifest's art table"); return; }
        pack.alt[key] = text.trim();
      });
    }
    // The background for a card that names none: the manifest's
    // defaultBackground if it has one, otherwise the art key "bg.default".
    if (manifest.defaultBackground != null) {
      pack.defaultBackground = artKey(manifest.defaultBackground, "manifest", "defaultBackground");
    } else if ("bg.default" in pack.art) {
      pack.defaultBackground = "bg.default";
    }

    (Array.isArray(manifest.meters) ? manifest.meters : []).forEach(function (def, i) {
      var where = "meter " + (isPlain(def) && def.id ? def.id : i + 1);
      var bands = [];
      var ends, want;
      if (!isPlain(def) || typeof def.id !== "string" || !def.id) { say(where, "needs an id; it was skipped"); return; }
      if (def.id in pack.meterIndex) { say(where, "is defined twice; the second one was ignored"); return; }
      unknown(def, METER_KEYS, where);
      want = pack.tuning.bandEdges.length + 1;
      if (Array.isArray(def.bands)) { bands = def.bands.map(function (band) { return typeof band === "string" ? band : ""; }); }
      if (bands.length !== want) { say(where, "needs " + want + " band names and has " + bands.length); }
      while (bands.length < want) { bands.push(""); }
      ends = isPlain(def.ends) ? def.ends : {};
      if (def.wants != null && def.wants !== "up" && def.wants !== "down") { say(where, "wants must be \"up\" or \"down\""); }
      pack.meterIndex[def.id] = pack.meters.length;
      pack.meters.push({
        id: def.id,
        name: typeof def.name === "string" && def.name ? def.name : def.id,
        wants: def.wants === "down" ? "down" : "up",
        art: artKey(def.art, where, "art"),
        bands: bands,
        ends: { min: typeof ends.min === "string" ? ends.min : null, max: typeof ends.max === "string" ? ends.max : null }
      });
    });
    if (!pack.meters.length) {
      fatal("The manifest defines no meters");
    } else if (pack.meters.length !== 4) {
      say("manifest", "a pack defines exactly four meters (DESIGN.md section 13) and this one defines " + pack.meters.length);
    }

    strings(manifest.endingPriority, "manifest", "endingPriority").forEach(function (meter) {
      if (!(meter in pack.meterIndex)) { say("manifest", "endingPriority names meter \"" + meter + "\", which the pack does not define"); }
      else if (pack.endingPriority.indexOf(meter) < 0) { pack.endingPriority.push(meter); }
    });
    pack.meters.forEach(function (meter) {
      if (pack.endingPriority.indexOf(meter.id) < 0) { pack.endingPriority.push(meter.id); }
    });

    (Array.isArray(manifest.ranks) ? manifest.ranks : []).forEach(function (def, i) {
      var where = "rank " + (isPlain(def) && def.id ? def.id : i + 1);
      if (!isPlain(def) || typeof def.id !== "string" || !def.id) { say(where, "needs an id; it was skipped"); return; }
      if (def.id in pack.rankIndex) { say(where, "is defined twice; the second one was ignored"); return; }
      unknown(def, RANK_KEYS, where);
      if (def.stakes != null && !(typeof def.stakes === "number" && def.stakes > 0)) { say(where, "stakes must be a number above 0"); }
      if (def.legacy != null && typeof def.legacy !== "number") { say(where, "legacy must be a number"); }
      pack.rankIndex[def.id] = pack.ranks.length;
      pack.ranks.push({
        id: def.id,
        title: typeof def.title === "string" && def.title ? def.title : def.id,
        stakes: typeof def.stakes === "number" && def.stakes > 0 ? def.stakes : 1,
        legacy: typeof def.legacy === "number" ? def.legacy : 1,
        offer: null,   // { card, seasons, when }: the bar for being offered this rank, read once the cards are (8.4)
        rawOffer: def.offer,
        demote: null,  // { card, seasons, when }: when a holder of this rank is called in (14.16)
        rawDemote: def.demote
      });
    });
    if (!pack.ranks.length) { fatal("The manifest defines no ranks"); }

    // The ids conditions may name.
    info = {
      meters: pack.meterIndex,
      ranks: pack.rankIndex,
      origins: Object.create(null),
      cast: Object.create(null),
      seasons: Object.create(null),
      endings: Object.create(null),
      types: Object.create(null)
    };
    rawPack.origins.forEach(function (def) { info.origins[def.id] = true; });
    rawPack.endings.forEach(function (def) {
      if (isPlain(def) && typeof def.id === "string") { info.endings[def.id] = true; }
      if (isPlain(def) && typeof def.type === "string" && def.type) { info.types[def.type] = true; }
    });
    rawPack.cast.forEach(function (def) {
      var memories = Object.create(null);
      Object.keys(isPlain(def.memories) ? def.memories : {}).forEach(function (memory) { memories[memory] = true; });
      info.cast[def.id] = memories;
    });
    pack.tuning.seasons.forEach(function (season) { info.seasons[season] = true; });
    // Every ongoing effect id some choice starts (DESIGN.md 14.16).
    info.ongoing = Object.create(null);
    rawPack.cards.forEach(function (def) {
      if (!isPlain(def)) { return; }
      [def.left, def.right].forEach(function (side) {
        (Array.isArray(side) ? side : [side]).forEach(function (choice) {
          if (isPlain(choice) && isPlain(choice.ongoing) && typeof choice.ongoing.id === "string") { info.ongoing[choice.ongoing.id] = true; }
        });
      });
    });

    // ---- Pools and people -------------------------------------------------------

    Object.keys(rawPack.pools).forEach(function (name) {
      var where = "pool " + name;
      var entries = [];
      rawPack.pools[name].forEach(function (item, i) {
        var at = where + " entry " + (i + 1);
        var entry;
        if (typeof item === "string") {
          entry = { text: item, tags: [], weight: POOL_WEIGHT, when: null, data: { text: item } };
        } else if (isPlain(item) && typeof item.text === "string") {
          entry = { text: item.text, tags: strings(item.tags, at, "tags"), weight: POOL_WEIGHT, when: null, data: item };
          if (item.weight != null) {
            if (typeof item.weight === "number" && item.weight >= 0) { entry.weight = item.weight; } else { say(at, "weight must be a number, 0 or more"); }
          }
          if (item.when != null) {
            entry.when = item.when;
            lintWhen(item.when, at);
          }
          artKey(item.background, at, "background");
          artKey(item.portrait, at, "portrait");
        } else {
          say(at, "must be text, or an object with text; it was skipped");
          return;
        }
        if (!entry.text) { say(at, "is empty and was skipped"); return; }
        entries.push(entry);
      });
      if (!entries.length) { say(where, "the pool is empty"); }
      pack.pools[name] = entries;
    });

    function poolReady(name) {
      return typeof name === "string" && name in pack.pools && pack.pools[name].length > 0;
    }

    Object.keys(rawPack.people).forEach(function (kind) {
      var def = rawPack.people[kind];
      var where = "person kind " + kind;
      var out = { first: Object.create(null), pronouns: [], last: null, nick: 0, nicks: "name.nick", portraits: [] };
      unknown(def, PEOPLE_KEYS, where);
      if (isPlain(def.first)) {
        Object.keys(def.first).forEach(function (key) {
          if (!(key in T.PRONOUNS)) { say(where, "first." + key + " is not a pronoun the engine knows (he, she)"); return; }
          if (!poolReady(def.first[key])) { say(where, "first." + key + " names pool \"" + def.first[key] + "\", which is missing or empty"); return; }
          out.first[key] = def.first[key];
          out.pronouns.push(key);
        });
      } else {
        say(where, "first must map a pronoun to a pool of first names");
      }
      if (def.last != null) {
        if (poolReady(def.last)) { out.last = def.last; } else { say(where, "last names pool \"" + def.last + "\", which is missing or empty"); }
      }
      if (def.nick != null) {
        if (typeof def.nick === "number" && def.nick >= 0 && def.nick <= 1) { out.nick = def.nick; } else { say(where, "nick must be a chance from 0 to 1"); }
      }
      if (def.nicks != null) {
        if (typeof def.nicks === "string") { out.nicks = def.nicks; } else { say(where, "nicks must name a pool"); }
      }
      if (out.nick > 0 && !poolReady(out.nicks)) {
        say(where, "nick is above 0 but the nickname pool \"" + out.nicks + "\" is missing or empty, so nobody gets a nickname");
      }
      out.portraits = strings(def.portraits, where, "portraits");
      out.portraits.forEach(function (key) { artKey(key, where, "portrait"); });
      if (!out.pronouns.length) { say(where, "has no usable first names, so nobody of this kind can be generated"); }
      pack.people[kind] = out;
    });

    // ---- Cast and roles -----------------------------------------------------------

    rawPack.cast.forEach(function (def) {
      var where = "cast " + def.id + from("cast", def.id);
      var out = {
        id: def.id,
        name: typeof def.name === "string" && def.name ? def.name : def.id,
        short: "",
        line: typeof def.line === "string" && def.line ? def.line : null,
        pronoun: null,
        portrait: null,
        bond: 0,
        status: "active",
        memories: Object.create(null)   // memory id -> { kind: "grudge" or "favor", phrase }
      };
      unknown(def, CAST_KEYS, where);
      if (typeof def.name !== "string" || !def.name) { say(where, "needs a name"); }
      out.short = typeof def.short === "string" && def.short ? def.short : out.name;
      if (def.pronoun != null) {
        if (def.pronoun in T.PRONOUNS) { out.pronoun = def.pronoun; } else { say(where, "pronoun must be \"he\" or \"she\""); }
      }
      out.portrait = artKey(def.portrait, where, "portrait");
      if (def.bond != null) {
        if (typeof def.bond === "number" && def.bond >= pack.tuning.bondMin && def.bond <= pack.tuning.bondMax && def.bond === Math.round(def.bond)) { out.bond = def.bond; }
        else { say(where, "bond must be a whole number from " + pack.tuning.bondMin + " to " + pack.tuning.bondMax); }
      }
      if (def.status != null) {
        if (C.STATUSES.indexOf(def.status) >= 0) { out.status = def.status; } else { say(where, "status must be one of " + C.STATUSES.join(", ")); }
      }
      if (def.memories != null && !isPlain(def.memories)) { say(where, "memories must be an object"); }
      Object.keys(isPlain(def.memories) ? def.memories : {}).forEach(function (memory) {
        var entry = def.memories[memory];
        var kinds = isPlain(entry) ? Object.keys(entry) : [];
        if (!NAME.test(memory)) { say(where, "memory id \"" + memory + "\" uses letters, digits and underscores only"); }
        if (kinds.length !== 1 || (kinds[0] !== "grudge" && kinds[0] !== "favor") || typeof entry[kinds[0]] !== "string" || !entry[kinds[0]].trim()) {
          say(where, "memory " + memory + " must be { grudge: \"phrase\" } or { favor: \"phrase\" }");
          out.memories[memory] = { kind: null, phrase: "" };
          return;
        }
        out.memories[memory] = { kind: kinds[0], phrase: entry[kinds[0]] };
      });
      pack.cast[def.id] = out;
      pack.castIds.push(def.id);
    });

    if (manifest.roles != null && !isPlain(manifest.roles)) { say("manifest", "roles must be an object"); }
    Object.keys(isPlain(manifest.roles) ? manifest.roles : {}).forEach(function (name) {
      var where = "role " + name;
      var rules = manifest.roles[name];
      var out = [];
      if (!Array.isArray(rules)) { say(where, "needs a list of { when, cast }"); return; }
      rules.forEach(function (rule, i) {
        var at = where + " entry " + (i + 1);
        if (!isPlain(rule) || typeof rule.cast !== "string") { say(at, "needs a cast id; it was skipped"); return; }
        unknown(rule, ROLE_KEYS, at);
        if (!(rule.cast in pack.cast)) { say(at, "names \"" + rule.cast + "\", who is not in the cast; it was skipped"); return; }
        if (rule.when != null) { lintWhen(rule.when, at); }
        out.push({ when: rule.when || null, cast: rule.cast });
      });
      pack.roles[name] = out;
    });

    // ---- Text -------------------------------------------------------------------

    // Checks the tokens in one text. Returns the cast members it names
    // directly, as a set. slotMap is the card's slots by name, or null.
    function lintText(text, where, slotMap) {
      var mentions = {};
      lintMarks(T.parse(text), where);
      T.tokens(T.parse(text)).forEach(function (token) {
        var slot, field, missing;
        if (token.bad != null) { say(where, "cannot read {" + token.bad + "}"); return; }
        field = token.field;
        token.filters.forEach(function (filter) {
          if (filter !== "cap") { say(where, "unknown filter \"|" + filter + "\" in {" + token.raw + "}"); }
        });
        slot = slotMap ? slotMap[token.name] : null;
        if (slot) {
          if (!field) { return; }
          if (slot.type === "pool") {
            if (field === "text") { return; }
            missing = slot.entries.filter(function (entry) {
              return typeof entry.data[field] !== "string" && typeof entry.data[field] !== "number";
            }).length;
            if (missing) { say(where, "{" + token.raw + "}: " + missing + " of the " + slot.entries.length + " entries this slot can pick have no \"" + field + "\""); }
          } else if (slot.type === "person") {
            if (!(field in T.PERSON_FIELDS) && !(field in T.PRONOUNS.he)) { say(where, "{" + token.raw + "}: a person has no \"" + field + "\""); }
          } else if (slot.type === "cast" || slot.type === "role" || slot.type === "castWhere") {
            lintCastField(token, where, slot.type === "cast" ? slot.cast : null);
          }
          return;
        }
        if (token.name in pack.cast) {
          mentions[token.name] = true;
          lintCastField(token, where, token.name);
        } else if (token.name === "player") {
          if (field && !(field in T.PERSON_FIELDS) && !(field in T.PRONOUNS.he)) { say(where, "{" + token.raw + "}: the player has no \"" + field + "\""); }
        } else if (token.name === "rank") {
          if (field) { say(where, "{" + token.raw + "}: use {rank} with no field"); }
        } else if (token.name === "last") {
          if (!field || !(field in LAST_FIELDS)) { say(where, "{" + token.raw + "}: the last life has " + Object.keys(LAST_FIELDS).map(function (f) { return "{last." + f + "}"; }).join(", ")); }
        } else {
          say(where, "{" + token.raw + "} is not a slot, a cast member, or a built-in");
        }
      });
      return mentions;
    }

    // Brackets the parser could not pair are left in the text as they are,
    // so the player would see them.
    function lintMarks(parts, where) {
      var seen = {};
      (function walk(list) {
        list.forEach(function (part) {
          if (typeof part === "string") {
            if (part.indexOf("[[") >= 0) { seen["[["] = "a [[ with no ]] after it"; }
            if (part.indexOf("]]") >= 0) { seen["]]"] = "a ]] with no [[ before it"; }
            if (part.indexOf("{") >= 0) { seen["{"] = "a { with no } after it"; }
            if (part.indexOf("}") >= 0) { seen["}"] = "a } with no { before it"; }
          } else if (part.alt) {
            part.alt.forEach(walk);
          }
        });
      })(parts);
      Object.keys(seen).forEach(function (mark) { say(where, "has " + seen[mark] + ", which would show as it is"); });
    }

    // who: the character the token names, when it is known while reading.
    function lintCastField(token, where, who) {
      var field = token.field;
      if (!field || field in T.CAST_FIELDS || field in T.PRONOUNS.he) { return; }
      if (field in T.MEMORY_FIELDS) {
        if (who && !Object.keys(pack.cast[who].memories).some(function (memory) { return pack.cast[who].memories[memory].kind === field; })) {
          say(where, "{" + token.raw + "}: " + who + " has no " + field + " memories in the cast file, so this text is never used");
        }
      } else {
        say(where, "{" + token.raw + "}: a cast member has no \"" + field + "\"");
      }
    }

    // The {x.grudge} and {x.favor} tokens in a text, as [{ name, field }], or
    // null. A variant with one is only used when x has such a memory.
    // The text quotes the last life (DESIGN.md 14.9).
    function quotesLast(parts) {
      return T.tokens(parts).some(function (token) { return token.name === "last"; });
    }

    function memoryNeeds(parts) {
      var out = T.tokens(parts).filter(function (token) { return token.field && token.field in T.MEMORY_FIELDS; })
        .map(function (token) { return { name: token.name, field: token.field }; });
      return out.length ? out : null;
    }

    // "Text or variants" becomes a list of { index, when, parts, mentions, excuse }.
    function textVariants(value, where, slotMap) {
      var list = Array.isArray(value) ? value : (value == null ? [] : [value]);
      var out = [];
      list.forEach(function (item, i) {
        var at = list.length > 1 ? where + " (variant " + (i + 1) + ")" : where;
        var text;
        var when = null;
        if (typeof item === "string") {
          text = item;
        } else if (isPlain(item) && typeof item.say === "string") {
          text = item.say;
          unknown(item, SAY_KEYS, at);
          if (item.when != null) {
            when = item.when;
            lintWhen(when, at);
          }
        } else {
          say(at, "must be text, or { when, say }; it was skipped");
          return;
        }
        if (!text.trim()) {
          say(at, "is empty; it was skipped");
          return;
        }
        out.push({
          index: out.length,
          when: when,
          parts: T.parse(text),
          mentions: lintText(text, at, slotMap),
          excuse: when ? C.statusIds(when) : null,
          needs: memoryNeeds(T.parse(text)),
          last: quotesLast(T.parse(text))
        });
      });
      return out;
    }

    // ---- Endings ------------------------------------------------------------------

    rawPack.endings.forEach(function (def) {
      var where = "ending " + def.id + from("endings", def.id);
      unknown(def, ENDING_KEYS, where);
      if (typeof def.type !== "string" || !def.type) { say(where, "needs a type"); }
      if (typeof def.title !== "string" || !def.title) { say(where, "needs a title"); }
      pack.endings[def.id] = {
        id: def.id,
        type: typeof def.type === "string" ? def.type : "",
        title: typeof def.title === "string" && def.title ? def.title : def.id,
        art: artKey(def.art, where, "art"),
        text: textVariants(def.text, where + " text", null),
        epitaph: typeof def.epitaph === "string" ? T.parse(def.epitaph) : null,
        natural: def.natural === true,   // the pack's natural end, for commendations (DESIGN.md 14.26)
        originOnly: false
      };
      if (def.natural != null && typeof def.natural !== "boolean") { say(where, "natural must be true or false"); }
      if (!pack.endings[def.id].text.length) { say(where, "needs text"); }
      if (def.epitaph != null && typeof def.epitaph !== "string") { say(where, "epitaph must be text"); }
      if (typeof def.epitaph === "string") { lintText(def.epitaph, where + " epitaph", null); }
      pack.endingIds.push(def.id);
    });

    pack.meters.forEach(function (meter) {
      ["min", "max"].forEach(function (edge) {
        var ending = meter.ends[edge];
        if (!ending || !(ending in pack.endings)) {
          fatal("Meter \"" + meter.id + "\" has no ending for its " + (edge === "min" ? "bottom" : "top") + " edge" +
            (ending ? " (ends." + edge + " names \"" + ending + "\", which the pack does not define)" : " (ends." + edge + " is missing)"));
        } else {
          reached[ending] = true;
        }
      });
    });

    // ---- Cards ------------------------------------------------------------------

    function move(value, where) {
      var match, amount;
      if (typeof value === "number") {
        if (value !== Math.round(value)) { say(where, "meters are whole numbers; " + value + " was rounded"); }
        return Math.round(value) ? { amount: Math.round(value) } : null;
      }
      if (typeof value === "string") {
        match = /^\s*([+-]?)\s*(xl|s|m|l)\s*$/i.exec(value);
        if (match) {
          if (!match[1]) { say(where, "\"" + value + "\" has no sign and was read as \"+" + match[2].toLowerCase() + "\""); }
          return { sign: match[1] === "-" ? -1 : 1, size: match[2].toLowerCase() };
        }
        if (/^\s*[+-]?\d+\s*$/.test(value)) {
          say(where, "\"" + value + "\" should be a plain number without quotes");
          amount = parseInt(value, 10);
          return amount ? { amount: amount } : null;
        }
      }
      say(where, "cannot read " + JSON.stringify(value) + "; use a size such as \"+m\" or a plain number. It was ignored");
      return null;
    }

    function slotList(def, where) {
      var slots = [];
      var slotMap = Object.create(null);
      var broken = false;
      if (def.slots == null) { return { list: slots, map: slotMap, broken: false }; }
      if (!isPlain(def.slots)) {
        say(where, "slots must be an object");
        return { list: slots, map: slotMap, broken: true };
      }
      Object.keys(def.slots).forEach(function (name) {
        var source = def.slots[name];
        var at = where + " slot " + name;
        var slot = { name: name, type: null, unlike: [], entries: null, need: 1, sure: false, ok: false, pool: null, person: null, cast: null, role: null };
        var kinds, tags;
        if (!NAME.test(name)) { say(at, "a slot name uses letters, digits and underscores only"); }
        if (name === "player" || name === "rank") { say(at, "this name hides the built-in {" + name + "}"); }
        if (!isPlain(source)) { say(at, "must be an object such as { pool: \"...\" }"); broken = true; return; }
        unknown(source, SLOT_KEYS, at);
        kinds = ["pool", "person", "cast", "role", "castWhere"].filter(function (key) { return key in source; });
        if (kinds.length !== 1) {
          say(at, "needs exactly one of pool, person, cast, role, castWhere");
          broken = true;
          return;
        }
        if (kinds[0] === "pool") {
          tags = strings(source.tags, at, "tags");
          if (typeof source.pool !== "string" || !(source.pool in pack.pools)) {
            say(at, "names pool \"" + source.pool + "\", which the pack does not define");
            broken = true;
            return;
          }
          slot.type = "pool";
          slot.pool = source.pool;
          slot.entries = pack.pools[source.pool].filter(function (entry) {
            return tags.every(function (tag) { return entry.tags.indexOf(tag) >= 0; });
          });
          if (!slot.entries.length) {
            say(at, "no entry in pool \"" + source.pool + "\"" + (tags.length ? " has the tags " + tags.join(", ") : " exists"));
            broken = true;
            return;
          }
        } else if (kinds[0] === "person") {
          if (typeof source.person !== "string" || !(source.person in pack.people)) {
            say(at, "names person kind \"" + source.person + "\", which the pack does not define");
            broken = true;
            return;
          }
          slot.type = "person";
          slot.person = source.person;
          slot.ok = pack.people[source.person].pronouns.length > 0;
          if (!slot.ok) { broken = true; }
        } else if (kinds[0] === "cast") {
          if (typeof source.cast !== "string" || !(source.cast in pack.cast)) {
            say(at, "names \"" + source.cast + "\", who is not in the cast");
            broken = true;
            return;
          }
          slot.type = "cast";
          slot.cast = source.cast;
        } else if (kinds[0] === "role") {
          if (typeof source.role !== "string" || !(source.role in pack.roles)) {
            say(at, "names role \"" + source.role + "\", which the manifest does not define");
            broken = true;
            return;
          }
          slot.type = "role";
          slot.role = source.role;
        } else {
          if (!isPlain(source.castWhere)) {
            say(at, "castWhere needs an object such as { bond: { max: -2 } }");
            broken = true;
            return;
          }
          // Checked like the cast condition, against each character in turn.
          Object.keys(source.castWhere).forEach(function (key) {
            if (key !== "bond" && key !== "status" && key !== "remembers") { say(at, "castWhere has an unknown key \"" + key + "\""); }
          });
          if ("status" in source.castWhere) { say(at, "castWhere only picks active characters, so its status is ignored"); }
          if ("remembers" in source.castWhere) {
            (typeof source.castWhere.remembers === "string" ? [source.castWhere.remembers] : Array.isArray(source.castWhere.remembers) ? source.castWhere.remembers : [null]).forEach(function (memory) {
              var known = pack.castIds.some(function (who) { return typeof memory === "string" && memory in pack.cast[who].memories; });
              if (!known) { say(at, "castWhere.remembers names memory \"" + memory + "\", which no character has"); }
            });
          }
          slot.type = "castWhere";
          slot.where = {};
          if ("bond" in source.castWhere) { slot.where.bond = source.castWhere.bond; }
          if ("remembers" in source.castWhere) { slot.where.remembers = source.castWhere.remembers; }
        }
        slot.unlike = strings(source.unlike, at, "unlike");
        slots.push(slot);
        slotMap[name] = slot;
      });
      // "unlike" works both ways, whichever slot declares it.
      slots.forEach(function (slot) {
        slot.unlike = slot.unlike.filter(function (other) {
          if (other === slot.name || !(other in slotMap)) {
            say(where + " slot " + slot.name, "unlike names \"" + other + "\", which is not another slot on this card");
            return false;
          }
          return true;
        });
      });
      slots.forEach(function (slot) {
        slot.unlike.forEach(function (other) {
          if (slotMap[other].unlike.indexOf(slot.name) < 0) { slotMap[other].unlike.push(slot.name); }
        });
      });
      slots.forEach(function (slot) {
        var free;
        if (slot.type !== "pool") { return; }
        slot.need = 1 + slot.unlike.filter(function (other) { return slotMap[other].type === "pool"; }).length;
        free = slot.entries.filter(function (entry) { return !entry.when; }).length;
        slot.sure = free >= slot.need;
        if (slot.entries.length < slot.need) {
          say(where + " slot " + slot.name, "has " + slot.entries.length + " entries to pick from and needs " + slot.need + " to stay unlike the others");
          broken = true;
        }
      });
      return { list: slots, map: slotMap, broken: broken };
    }

    function flagNames(value, where) {
      return strings(value, where, "this");
    }

    // A choice's "schedule" (DESIGN.md 10.7 and 12). The card it names is
    // checked once every card is read, in checkSchedules().
    function scheduleList(value, where, slotMap, choice) {
      var list = Array.isArray(value) ? value : [value];
      var out = [];
      list.forEach(function (entry, i) {
        var at = where + " schedule" + (list.length > 1 ? " entry " + (i + 1) : "");
        var plan, delay;
        if (!isPlain(entry)) { say(at, "must be an object such as { card, in: [2, 6] }; it was skipped"); return; }
        unknown(entry, SCHEDULE_KEYS, at);
        if (typeof entry.card !== "string" || !entry.card) { say(at, "needs the id of a scheduled card; it was skipped"); return; }
        plan = { card: entry.card, min: 1, max: 1, chance: 1, carry: [], note: null, stack: entry.stack === true, where: at, slotMap: slotMap };
        delay = entry["in"];
        if (typeof delay === "number") { delay = [delay, delay]; }
        if (Array.isArray(delay) && delay.length === 2 && delay.every(function (n) { return typeof n === "number" && n >= 1 && n === Math.round(n); }) && delay[0] <= delay[1]) {
          plan.min = delay[0];
          plan.max = delay[1];
        } else {
          say(at, "in must be [min, max] turns from now, whole numbers from 1, such as [2, 6]; it was skipped");
          return;
        }
        if (entry.chance != null) {
          if (typeof entry.chance === "number" && entry.chance >= 0 && entry.chance <= 1) { plan.chance = entry.chance; } else { say(at, "chance must be a number from 0 to 1"); }
        }
        if (entry.stack != null && typeof entry.stack !== "boolean") { say(at, "stack must be true or false"); }
        strings(entry.carry, at, "carry").forEach(function (name) {
          if (slotMap && name in slotMap) { plan.carry.push(name); } else { say(at, "carry names \"" + name + "\", which is not a slot on this card"); }
        });
        if (entry.note != null) {
          if (typeof entry.note === "string" && entry.note.trim()) {
            plan.note = T.parse(entry.note);
            Object.keys(lintText(entry.note, at + " note", slotMap)).forEach(function (who) { choice.mentions[who] = true; });
          } else {
            say(at, "note must be text");
          }
        }
        out.push(plan);
        plans.push(plan);
      });
      return out;
    }

    // An ongoing effect: { id, label, per, seasons, until, note }. per is
    // plain numbers from -3 to 3 per meter, never sizes or stakes. Returns
    // the compiled effect, or null.
    function ongoingOf(def, at, slotMap) {
      var where = at + " ongoing";
      var out = { id: null, label: null, per: {}, seasons: null, until: null, note: null };
      var ok = true;
      if (!isPlain(def)) { say(where, "must be { id, label, per, seasons, until, note }"); return null; }
      unknown(def, ONGOING_KEYS, where);
      if (typeof def.id !== "string" || !NAME.test(def.id)) { say(where, "needs an id of letters, digits and _"); ok = false; } else { out.id = def.id; }
      if (typeof def.label !== "string" || !def.label.trim()) { say(where, "needs a label, which names it on result lines and in the Ledger"); ok = false; }
      else { out.label = T.parse(def.label); lintText(def.label, where + " label", slotMap); }
      if (!isPlain(def.per) || !Object.keys(def.per).length) { say(where, "per must name at least one meter and its move per season, like { <meter id>: -2 }"); ok = false; }
      else {
        Object.keys(def.per).forEach(function (meter) {
          var n = def.per[meter];
          if (!(meter in pack.meterIndex)) { say(where, "per names meter \"" + meter + "\", which the pack does not define"); ok = false; return; }
          if (typeof n !== "number" || n !== Math.round(n) || n < -3 || n > 3 || n === 0) { say(where, "per." + meter + " must be a whole number from -3 to 3, not 0 (plain points a season, not a size)"); ok = false; return; }
          out.per[meter] = n;
        });
      }
      if (def.seasons != null) {
        if (typeof def.seasons !== "number" || def.seasons !== Math.round(def.seasons) || def.seasons < 2 || def.seasons > 40) { say(where, "seasons must be a whole number from 2 to 40, or left out to run until stopped"); ok = false; }
        else { out.seasons = def.seasons; }
      }
      if (def.until != null) { out.until = def.until; lintWhen(def.until, where + " until"); }
      if (def.note != null) {
        if (typeof def.note === "string" && def.note.trim()) { out.note = T.parse(def.note); lintText(def.note, where + " note", slotMap); }
        else { say(where, "note must be text"); }
      }
      if (out.seasons == null && out.until == null) {
        // Fine: it runs until a choice stops it. Checked across the pack below.
      }
      return ok ? out : null;
    }

    // A choice, or variants of one, becomes a list of compiled choices.
    function choiceVariants(value, where, slotMap, cardKind) {
      var list = Array.isArray(value) ? value : (value == null ? [] : [value]);
      var out = [];
      list.forEach(function (def, i) {
        var at = list.length > 1 ? where + " (variant " + (i + 1) + ")" : where;
        var choice;
        if (!isPlain(def)) { say(at, "a choice must be an object; it was skipped"); return; }
        unknown(def, CHOICE_KEYS, at);
        if (typeof def.label !== "string" || !def.label.trim()) { say(at, "needs a label; it was skipped"); return; }
        choice = {
          index: out.length,
          when: null,
          excuse: null,
          label: T.parse(def.label),
          mentions: lintText(def.label, at + " label", slotMap),
          needs: memoryNeeds(T.parse(def.label)),
          last: quotesLast(T.parse(def.label)),
          moves: Object.create(null),
          set: flagNames(def.set, at + " set"),
          clear: flagNames(def.clear, at + " clear"),
          add: [],
          cast: [],
          end: null,
          schedule: [],
          result: textVariants(def.result, at + " result", slotMap)
        };
        if (def.when != null) {
          choice.when = def.when;
          choice.excuse = C.statusIds(def.when);
          lintWhen(def.when, at);
        }
        if (def.meters != null && !isPlain(def.meters)) { say(at, "meters must be an object"); }
        Object.keys(isPlain(def.meters) ? def.meters : {}).forEach(function (meter) {
          var parsedMove;
          if (!(meter in pack.meterIndex)) { say(at, "moves meter \"" + meter + "\", which the pack does not define"); return; }
          parsedMove = move(def.meters[meter], at + " meters." + meter);
          if (parsedMove) { choice.moves[meter] = parsedMove; }
        });
        if (def.add != null && !isPlain(def.add)) { say(at, "add must be an object of counter names and amounts"); }
        Object.keys(isPlain(def.add) ? def.add : {}).forEach(function (name) {
          if (typeof def.add[name] === "number") { choice.add.push([name, def.add[name]]); } else { say(at, "add." + name + " must be a number"); }
        });
        if (def.cast != null && !isPlain(def.cast)) { say(at, "cast must be an object"); }
        Object.keys(isPlain(def.cast) ? def.cast : {}).forEach(function (who) {
          var rule = def.cast[who];
          var effect = { id: who, bond: 0, status: null, remember: null };
          if (!(who in pack.cast)) { say(at, "cast names \"" + who + "\", who is not in the cast"); return; }
          if (!isPlain(rule)) { say(at, "cast." + who + " must be an object"); return; }
          unknown(rule, CAST_EFFECT_KEYS, at + " cast." + who);
          if (rule.bond != null) {
            if (typeof rule.bond === "number" && rule.bond === Math.round(rule.bond)) { effect.bond = rule.bond; } else { say(at, "cast." + who + ".bond must be a whole number such as 1 or -1"); }
          }
          if (rule.status != null) {
            if (C.STATUSES.indexOf(rule.status) >= 0) { effect.status = rule.status; } else { say(at, "cast." + who + ".status must be one of " + C.STATUSES.join(", ")); }
          }
          if (rule.remember != null) {
            if (typeof rule.remember !== "string") { say(at, "cast." + who + ".remember must be a memory id"); }
            else if (!(rule.remember in pack.cast[who].memories)) { say(at, "cast." + who + ".remember names memory \"" + rule.remember + "\", which " + who + " does not have in the cast file"); }
            else { effect.remember = rule.remember; }
          }
          choice.cast.push(effect);
          choice.mentions[who] = true;
        });
        if (def.schedule != null) { choice.schedule = scheduleList(def.schedule, at, slotMap, choice); }
        choice.promote = false;
        if (def.promote != null) {
          if (def.promote !== true && def.promote !== false) { say(at, "promote must be true or false"); }
          else if (cardKind !== "promotion") { if (def.promote) { say(at, "promote only belongs on a promotion card and was ignored"); } }
          else { choice.promote = def.promote; }
        }
        // Ongoing effects (DESIGN.md 14.16): one started, and ids stopped.
        choice.ongoing = def.ongoing != null ? ongoingOf(def.ongoing, at, slotMap) : null;
        choice.stop = [];
        if (def.stop != null) {
          (typeof def.stop === "string" ? [def.stop] : Array.isArray(def.stop) ? def.stop : [null]).forEach(function (id) {
            if (typeof id !== "string" || !id) { say(at, "stop must be an effect id or a list of them"); return; }
            if (!(id in info.ongoing)) { say(at, "stop names effect \"" + id + "\", which no choice starts"); return; }
            choice.stop.push(id);
          });
        }
        // Demotion: one rank down (14.16).
        choice.down = false;
        if (def.rank != null) {
          if (def.rank !== "down") { say(at, "rank must be \"down\"; it was ignored"); }
          else if (cardKind === "promotion") { say(at, "rank: \"down\" does not belong on a promotion card and was ignored"); }
          else { choice.down = true; }
        }
        if (def.end != null) {
          if (typeof def.end === "string" && def.end in pack.endings) {
            choice.end = def.end;
            reached[def.end] = true;
          } else {
            say(at, "end names ending \"" + def.end + "\", which the pack does not define");
          }
        }
        out.push(choice);
      });
      return out;
    }

    var plans = [];   // every schedule entry, checked once all cards are read

    rawPack.cards.forEach(function (def) {
      var where = "card " + def.id + from("cards", def.id);
      var kind = def.kind == null ? "core" : def.kind;
      var usable = true;
      var slots, card, weight, rankOnly;

      unknown(def, CARD_KEYS, where);
      if (kind in LATER_KINDS) {
        say(where, "kind \"" + kind + "\" is not supported until the Milestone " + LATER_KINDS[kind] + " engine, so the card is never shown");
        usable = false;
      } else if (!(kind in KINDS)) {
        say(where, "unknown kind \"" + kind + "\", so the card is never shown");
        usable = false;
      }
      if (typeof def.title !== "string" || !def.title) { say(where, "needs a title"); }

      slots = slotList(def, where);
      card = {
        id: def.id,
        title: typeof def.title === "string" && def.title ? def.title : def.id,
        kind: kind,
        when: null,
        excuse: Object.create(null),
        weight: pack.tuning.cardWeight,
        mods: [],
        cooldown: pack.tuning.cooldown,
        maxPerRun: null,
        priority: typeof def.priority === "number" ? def.priority : 0,
        arc: typeof def.arc === "string" && def.arc ? def.arc : null,
        tags: strings(def.tags, where, "tags"),
        slots: slots.list,
        slotMap: slots.map,
        speaker: null,
        portrait: null,
        background: null,
        text: [],
        left: [],
        right: [],
        uses: [],                        // cast ids the card always needs: its speaker and its cast slots
        roles: [],                       // role names it needs, resolved each turn
        everyone: Object.create(null),   // every cast id the card can name at all
        memory: false,                   // some variant quotes a memory: {x.grudge} or {x.favor}
        filler: false,
        twists: def.twists === true,     // a twist may attach (DESIGN.md 20.3)
        warning: null,                   // parsed text the warner says while the card waits (11.3)
        warningSlots: [],                // the slots that text uses: the schedule must carry them
        warningBare: null,               // the warning without the warner's lead, for a loose end nobody said (14.8)
        family: null                     // the first tag
      };
      card.family = card.tags.length ? card.tags[0] : null;
      if (def.warning != null) {
        if (kind !== "scheduled") {
          say(where, "warning only belongs on a scheduled card and was ignored");
        } else if (typeof def.warning !== "string" || !def.warning.trim()) {
          say(where, "warning must be text");
        } else {
          card.warning = T.parse(def.warning);
          warningSource[card.id] = def.warning;
          lintText(def.warning, where + " warning", card.slotMap);
          T.tokens(card.warning).forEach(function (token) {
            if (token.name in card.slotMap && card.warningSlots.indexOf(token.name) < 0) { card.warningSlots.push(token.name); }
          });
        }
      }
      if (def.twists != null && typeof def.twists !== "boolean") { say(where, "twists must be true or false"); }
      if (card.twists && !card.family) { say(where, "allows twists but has no tags, so no twist fits it. The first tag is the card's family"); }
      if (slots.broken) { usable = false; }

      if (def.when != null) {
        card.when = def.when;
        lintWhen(def.when, where);
        card.excuse = dict(C.statusIds(def.when));
      }

      weight = def.weight;
      if (typeof weight === "number") {
        card.weight = weight;
      } else if (isPlain(weight)) {
        if (typeof weight.base === "number") { card.weight = weight.base; } else if (weight.base != null) { say(where, "weight.base must be a number"); }
        (Array.isArray(weight.mods) ? weight.mods : []).forEach(function (mod, i) {
          if (!isPlain(mod) || typeof mod.mul !== "number" || mod.mul < 0) { say(where, "weight.mods entry " + (i + 1) + " needs { when, mul }; it was skipped"); return; }
          if (mod.when != null) { lintWhen(mod.when, where + " weight.mods entry " + (i + 1)); }
          card.mods.push({ when: mod.when || null, mul: mod.mul });
        });
      } else if (weight != null) {
        say(where, "weight must be a number, or { base, mods }");
      }
      if (!(card.weight >= 0)) { say(where, "weight cannot be below 0"); card.weight = 0; }
      if (def.cooldown != null) {
        if (typeof def.cooldown === "number" && def.cooldown >= 0) { card.cooldown = def.cooldown; } else { say(where, "cooldown must be a number, 0 or more"); }
      }
      if (def.maxPerRun != null) {
        if (typeof def.maxPerRun === "number" && def.maxPerRun >= 1) { card.maxPerRun = def.maxPerRun; } else { say(where, "maxPerRun must be a number, 1 or more"); }
      }
      if (def.arc != null && typeof def.arc !== "string") { say(where, "arc must be an arc id"); }
      card.intercepts = null;          // a lifeline's { meter, edge }
      if (def.intercepts != null && kind !== "lifeline") { say(where, "intercepts only belongs on a lifeline card and was ignored"); }
      if (kind === "lifeline") {
        if (!isPlain(def.intercepts) || !(def.intercepts.meter in pack.meterIndex) || (def.intercepts.edge !== "min" && def.intercepts.edge !== "max")) {
          say(where, "a lifeline needs intercepts: { meter, edge }, with a meter the pack defines and the edge \"min\" or \"max\", so the card is never shown");
          usable = false;
        } else {
          unknown(def.intercepts, keys("meter edge"), where + " intercepts");
          card.intercepts = { meter: def.intercepts.meter, edge: def.intercepts.edge };
        }
      }

      if (def.speaker === "narrator") {
        card.speaker = { type: "narrator" };
      } else if (typeof def.speaker === "string" && def.speaker in card.slotMap) {
        card.speaker = { type: "slot", name: def.speaker };
      } else if (typeof def.speaker === "string" && def.speaker in pack.cast) {
        card.speaker = { type: "cast", id: def.speaker };
        card.uses.push(def.speaker);
      } else {
        say(where, def.speaker == null ? "needs a speaker: a cast id, a slot name, or \"narrator\"" : "speaker \"" + def.speaker + "\" is not a cast member, a slot on this card, or \"narrator\"");
        card.speaker = { type: "narrator" };
        if (!slots.broken) { usable = false; }
      }
      card.slots.forEach(function (slot) {
        if (slot.type === "cast" && card.uses.indexOf(slot.cast) < 0) { card.uses.push(slot.cast); }
        if (slot.type === "role" && card.roles.indexOf(slot.role) < 0) { card.roles.push(slot.role); }
      });

      card.portrait = artKey(def.portrait, where, "portrait");
      card.background = artKey(def.background, where, "background");
      if (card.portrait && card.speaker.type === "narrator" && def.speaker === "narrator") {
        say(where, "portrait is ignored, because the narrator shows no portrait");
      }

      card.text = textVariants(def.text, where + " text", card.slotMap);
      card.left = choiceVariants(def.left, where + " left", card.slotMap, kind);
      card.right = choiceVariants(def.right, where + " right", card.slotMap, kind);
      if (!card.text.length) { say(where, "needs text"); usable = false; }
      if (!card.left.length) { say(where, "needs a left choice"); usable = false; }
      if (!card.right.length) { say(where, "needs a right choice"); usable = false; }

      card.uses.forEach(function (who) { card.everyone[who] = true; });
      // memory: some variant can only show when a memory, or a last life, is there.
      card.memory = card.text.concat(card.left, card.right).some(function (variant) {
        return variant.needs || variant.last || (variant.result || []).some(function (result) { return result.needs || result.last; });
      });
      card.text.concat(card.left, card.right).forEach(function (variant) {
        Object.keys(variant.mentions).forEach(function (who) { card.everyone[who] = true; });
        (variant.result || []).forEach(function (result) {
          Object.keys(result.mentions).forEach(function (who) { card.everyone[who] = true; });
        });
      });

      rankOnly = !card.when || Object.keys(card.when).every(function (key) { return key === "rank"; });
      card.filler = kind === "core" && rankOnly;

      pack.cards[def.id] = card;
      if (usable) { pack.deck[kind].push(card); } else if (kind in KINDS) { say(where, "the card cannot be shown until the problems above are fixed"); }
    });

    // Every schedule entry names a scheduled card, and carries slots that
    // card has, of a matching type. Every scheduled card is scheduled by
    // something.
    (function checkSchedules() {
      var scheduled = Object.create(null);
      // A seat fallback card is scheduled by its rank's offer.
      pack.ranks.forEach(function (rank) {
        var fallback = isPlain(rank.rawOffer) ? rank.rawOffer.fallback : null;
        if (isPlain(fallback) && typeof fallback.card === "string") { scheduled[fallback.card] = true; }
      });
      // So is a card an heir's start schedules (DESIGN.md 14.11); those plans
      // are checked with their origin.
      rawPack.origins.forEach(function (def) {
        var rules = isPlain(def) ? (Array.isArray(def.heir) ? def.heir : [def.heir]) : [];
        rules.forEach(function (rule) {
          var list = isPlain(rule) && isPlain(rule.start) ? rule.start.schedule : null;
          (Array.isArray(list) ? list : [list]).forEach(function (plan) {
            if (isPlain(plan) && typeof plan.card === "string") { scheduled[plan.card] = true; }
          });
        });
      });
      plans.forEach(function (plan) {
        var target = pack.cards[plan.card];
        plan.ok = false;
        if (!target) { say(plan.where, "names card \"" + plan.card + "\", which the pack does not define"); return; }
        if (target.kind !== "scheduled") { say(plan.where, "names card \"" + plan.card + "\", which is a " + target.kind + " card. Only scheduled cards can be scheduled"); return; }
        scheduled[plan.card] = true;
        plan.carry = plan.carry.filter(function (name) {
          var mine = plan.slotMap[name];
          var theirs = target.slotMap[name];
          var castLike = function (slot) { return slot.type === "cast" || slot.type === "role" || slot.type === "castWhere"; };
          if (!theirs) { say(plan.where, "carries \"" + name + "\", but card " + plan.card + " has no slot with that name"); return false; }
          if (mine.type !== theirs.type && !(castLike(mine) && castLike(theirs))) {
            say(plan.where, "carries \"" + name + "\" (a " + mine.type + " slot) into card " + plan.card + ", where it is a " + theirs.type + " slot");
            return false;
          }
          return true;
        });
        plan.ok = pack.deck.scheduled.indexOf(target) >= 0;
        delete plan.slotMap;
      });
      pack.deck.scheduled.forEach(function (card) {
        if (!scheduled[card.id]) { say("card " + card.id + from("cards", card.id), "is a scheduled card, but no choice schedules it, so it is never shown"); }
      });
    })();

    // ---- Promotion offers (DESIGN.md 8.3 and 8.4) -------------------------------------
    // An offer sits on the rank it leads to and is checked while the player
    // holds the rank below. Its card is a promotion card with a choice that
    // promotes; the other choice is the refusal.
    (function readOffers() {
      var offered = Object.create(null);
      pack.ranks.forEach(function (rank, i) {
        var def = rank.rawOffer;
        var where = "rank " + rank.id + " offer";
        var card;
        delete rank.rawOffer;
        if (def == null) { return; }
        if (!isPlain(def)) { say(where, "must be { card, seasons, when }"); return; }
        unknown(def, OFFER_KEYS, where);
        if (i === 0) { say(where, "is ignored: nobody is offered the lowest rank"); return; }
        card = typeof def.card === "string" ? pack.cards[def.card] : null;
        if (!card) { say(where, "names card \"" + def.card + "\", which the pack does not define"); return; }
        if (card.kind !== "promotion") { say(where, "names card " + def.card + ", which is a " + card.kind + " card. An offer needs a promotion card"); return; }
        if (def.seasons != null && !(typeof def.seasons === "number" && def.seasons >= 0)) { say(where, "seasons must be a number, 0 or more"); return; }
        if (def.when != null) { lintWhen(def.when, where); }
        offered[card.id] = true;
        if (pack.deck.promotion.indexOf(card) < 0) { return; }
        rank.offer = { card: card.id, seasons: def.seasons == null ? 0 : Math.round(def.seasons), when: def.when || null, fallback: null };
        if (def.fallback != null) {
          (function () {
            var fb = def.fallback;
            var target = isPlain(fb) && typeof fb.card === "string" ? pack.cards[fb.card] : null;
            if (!isPlain(fb)) { say(where, "fallback must be { card, seasons }"); return; }
            unknown(fb, FALLBACK_KEYS, where + " fallback");
            if (!target) { say(where, "fallback names card \"" + fb.card + "\", which the pack does not define"); return; }
            if (target.kind !== "scheduled") { say(where, "fallback names card " + fb.card + ", which is a " + target.kind + " card. A seat fallback is a scheduled card"); return; }
            if (!(typeof fb.seasons === "number" && fb.seasons >= 0)) { say(where, "fallback.seasons must be a number, 0 or more"); return; }
            if (!def.when) { say(where, "has a fallback but no when, so the fallback is never needed"); }
            if (pack.deck.scheduled.indexOf(target) >= 0) { rank.offer.fallback = { card: target.id, seasons: Math.round(fb.seasons) }; }
          })();
        }
      });
      pack.deck.promotion.forEach(function (card) {
        var where = "card " + card.id + from("cards", card.id);
        if (!offered[card.id]) { say(where, "is a promotion card, but no rank's offer names it, so it is never shown"); }
        ["left", "right"].forEach(function (side) {
          if (card[side].some(function (choice) { return choice.promote; }) && !card[side].every(function (choice) { return choice.promote; })) {
            say(where, side + ": some variants promote and some do not. A side either accepts or refuses");
          }
        });
        if (!card.left.concat(card.right).some(function (choice) { return choice.promote; })) {
          say(where, "is a promotion card with no choice that has promote: true, so nobody can accept it");
        } else if (card.left.concat(card.right).every(function (choice) { return choice.promote; })) {
          say(where, "is a promotion card where both sides promote. One side is the refusal");
        }
      });
    })();

    // ---- Demotion (DESIGN.md 14.16) -------------------------------------------------------
    // A rank above the lowest may call its holder in: when its when holds
    // for seasons turns in a row, its demotion card comes ahead of the draw.
    // The default when is any meter the offer of this rank bars, at the top
    // of the low danger zone or below; the default seasons is 4.
    (function readDemotions() {
      var named = Object.create(null);
      pack.ranks.forEach(function (rank, i) {
        var def = rank.rawDemote;
        var where = "rank " + rank.id + " demote";
        var card, when, barred;
        delete rank.rawDemote;
        if (def == null) { return; }
        if (!isPlain(def)) { say(where, "must be { card, seasons, when }"); return; }
        unknown(def, DEMOTE_KEYS, where);
        if (i === 0) { say(where, "is ignored: the lowest rank cannot drop"); return; }
        card = typeof def.card === "string" ? pack.cards[def.card] : null;
        if (!card) { say(where, "names card \"" + def.card + "\", which the pack does not define"); return; }
        if (card.kind !== "demotion") { say(where, "names card " + def.card + ", which is a " + card.kind + " card. A demotion needs a card of kind \"demotion\""); return; }
        named[card.id] = true;
        if (def.seasons != null && !(typeof def.seasons === "number" && def.seasons === Math.round(def.seasons) && def.seasons >= 1)) { say(where, "seasons must be a whole number, 1 or more"); return; }
        if (def.when != null) {
          lintWhen(def.when, where);
          when = def.when;
        } else {
          barred = rank.offer && isPlain(rank.offer.when) && isPlain(rank.offer.when.meters) ? Object.keys(rank.offer.when.meters) : [];
          if (!barred.length) { say(where, "needs a when: the offer of this rank bars no meter, so there is no default"); return; }
          when = { any: barred.map(function (meter) { var m = {}; m[meter] = { max: pack.tuning.dangerLow }; return { meters: m }; }) };
        }
        if (pack.deck.demotion.indexOf(card) < 0) { return; }
        rank.demote = { card: card.id, seasons: def.seasons == null ? 4 : def.seasons, when: when };
      });
      pack.deck.demotion.forEach(function (card) {
        var where = "card " + card.id + from("cards", card.id);
        var down = card.left.concat(card.right).filter(function (choice) { return choice.down; }).length;
        if (!named[card.id]) { say(where, "is a demotion card, but no rank's demote names it, so it is never shown"); }
        if (!down) { say(where, "is a demotion card with no choice that has rank: \"down\", so nobody can step down"); }
        else if (card.left.concat(card.right).every(function (choice) { return choice.down; })) { say(where, "is a demotion card where both sides step down. One side is the refusal"); }
      });
    })();

    // Every stop names an effect some choice starts (checked as it is read);
    // an effect with no seasons, no until, and no stop runs forever.
    (function checkOngoing() {
      var stopped = Object.create(null);
      var endless = Object.create(null);
      Object.keys(pack.cards).forEach(function (id) {
        pack.cards[id].left.concat(pack.cards[id].right).forEach(function (choice) {
          choice.stop.forEach(function (effect) { stopped[effect] = true; });
          if (choice.ongoing && choice.ongoing.seasons == null && !choice.ongoing.until) { endless[choice.ongoing.id] = "card " + id; }
        });
      });
      Object.keys(endless).forEach(function (effect) {
        if (!stopped[effect]) { say(endless[effect], "starts effect \"" + effect + "\" with no seasons and no until, and no choice stops it, so it never ends"); }
      });
    })();

    // ---- Nicknames (DESIGN.md 8.5 and 14.7) --------------------------------------------
    if (manifest.nicknames != null) {
      (function () {
        var def = manifest.nicknames;
        var where = "manifest nicknames";
        var out = { at: null, styles: [], plain: [] };
        if (!isPlain(def)) { say(where, "must be { at, styles, plain }"); return; }
        unknown(def, NICKNAME_KEYS, where);
        if (typeof def.at !== "string" || !(def.at in pack.rankIndex)) { say(where, "at names \"" + def.at + "\", which is not a rank, so nobody earns a nickname"); return; }
        out.at = pack.rankIndex[def.at];
        if (def.styles != null && !isPlain(def.styles)) { say(where, "styles must be an object of counter names and lists of nicknames"); }
        Object.keys(isPlain(def.styles) ? def.styles : {}).forEach(function (counter) {
          var names = strings(def.styles[counter], where + " styles." + counter, "the list");
          if (!NAME.test(counter)) { say(where, "styles: \"" + counter + "\" is not a counter name"); return; }
          if (!names.length) { say(where, "styles." + counter + " has no nicknames"); return; }
          out.styles.push([counter, names]);
        });
        out.plain = strings(def.plain, where + " plain", "the list");
        if (!out.plain.length) { say(where, "plain needs at least one nickname, for a career with no style"); return; }
        pack.nicknames = out;
      })();
    }

    // ---- Succession (DESIGN.md 14.9) ---------------------------------------------------
    // What a character who outlived the last life carries into this one: the
    // first rule whose when.bond matches their bond when it ended.
    if (manifest.succession != null) {
      (function () {
        var def = manifest.succession;
        var where = "manifest succession";
        if (!isPlain(def)) { say(where, "must be { carry: [{ when, bond, remember }] }"); return; }
        unknown(def, SUCCESSION_KEYS, where);
        if (!Array.isArray(def.carry)) { say(where, "carry must be a list of { when, bond, remember }"); return; }
        def.carry.forEach(function (rule, i) {
          var at = where + " carry " + (i + 1);
          var out = { bond: null, add: 0, remember: null };
          if (!isPlain(rule)) { say(at, "must be { when, bond, remember }; it was skipped"); return; }
          unknown(rule, CARRY_KEYS, at);
          if (rule.when != null) {
            if (!isPlain(rule.when)) { say(at, "when must be { bond }"); return; }
            Object.keys(rule.when).forEach(function (key) { if (key !== "bond") { say(at, "when has an unknown key \"" + key + "\""); } });
            if (rule.when.bond != null) {
              if (typeof rule.when.bond === "number" || (isPlain(rule.when.bond) && Object.keys(rule.when.bond).every(function (k) { return (k === "min" || k === "max") && typeof rule.when.bond[k] === "number"; }))) {
                out.bond = rule.when.bond;
              } else {
                say(at, "when.bond must be a number or { min, max }"); return;
              }
            }
          }
          if (rule.bond != null) {
            if (typeof rule.bond === "number" && rule.bond === Math.round(rule.bond)) { out.add = rule.bond; }
            else { say(at, "bond must be a whole number such as 1 or -1"); }
          }
          if (rule.remember != null) {
            if (typeof rule.remember !== "string" || !rule.remember) { say(at, "remember must be a memory id"); }
            else if (!pack.castIds.some(function (id) { return rule.remember in pack.cast[id].memories; })) { say(at, "remember names memory \"" + rule.remember + "\", which no character has, so nobody is carried by this rule"); }
            else { out.remember = rule.remember; }
          }
          pack.succession.carry.push(out);
        });
      })();
    }

    // ---- Ledger words (DESIGN.md 14.8) -------------------------------------------------
    // The panel's headings and kind words. A pack without the key has no
    // ledger words (packInfo gives null and the validator warns).
    if (manifest.ledger != null) {
      (function () {
        var def = manifest.ledger;
        var where = "manifest ledger";
        var out = {};
        if (!isPlain(def)) { say(where, "must be { " + LEDGER_KEYS_LIST.join(", ") + " }"); return; }
        unknown(def, LEDGER_KEYS, where);
        LEDGER_KEYS_LIST.forEach(function (key) {
          if (typeof def[key] !== "string" || !def[key].trim()) { say(where, key + " needs a word"); out[key] = key; return; }
          out[key] = def[key];
        });
        pack.ledger = out;
      })();
    }

    // ---- Sounds (DESIGN.md 14.12) -----------------------------------------------------
    // Checked and frozen for the UI, which plays them; nothing here makes a
    // sound. A key is sfx.*, end.* or amb.*. An entry is a tone, a noise, or
    // { layers, volume } of tones and noises played together; amb.* entries
    // are always layered and name the scene art keys they play under. src is
    // allowed anywhere and wins when present. A broken entry is left out.
    if (rawPack.sounds != null) {
      (function () {
        var table = rawPack.sounds;
        var top = "sounds" + (rawPack.from.sounds ? " (" + rawPack.from.sounds + ")" : "");
        var out = {};
        var sceneOf = Object.create(null);   // scene art key -> the amb key that plays under it
        if (!isPlain(table)) { say(top, "must be an object of sound recipes keyed like sfx.deal, end.death, amb.street"); return; }

        function seconds(value, where, name, above) {
          if (typeof value !== "number" || !isFinite(value) || value < 0 || (above && value === 0)) {
            say(where, name + " must be a number of seconds" + (above ? " above 0" : ", 0 or more"));
            return false;
          }
          return true;
        }

        function round(value) { return Math.round(value * 100) / 100; }

        function share(value, where, name) {
          if (typeof value !== "number" || !isFinite(value) || value < 0 || value > 1) { say(where, name + " must be a number from 0 to 1"); return false; }
          return true;
        }

        function src(value, where) {
          if (typeof value !== "string" || !value.trim()) { say(where, "src must be a file path"); return false; }
          return true;
        }

        // One tone or noise: a frozen copy and its length in seconds, or null.
        function recipe(def, where) {
          var copy = {};
          var ok = true;
          var length = 0;
          if (!isPlain(def)) { say(where, "must be a tone { wave, notes } or a noise { noise, filter, length }"); return null; }
          if (def.wave != null && def.noise != null) { say(where, "has both wave and noise; a recipe is one or the other"); return null; }
          if (def.wave == null && def.noise == null) {
            if (def.src != null && Object.keys(def).length === 1) { return src(def.src, where) ? { copy: Object.freeze({ src: def.src }), length: 0 } : null; }
            say(where, "needs a wave (" + WAVES.join(", ") + ") or a noise (" + NOISES.join(", ") + ")"); return null;
          }
          if (def.wave != null) {
            unknown(def, TONE_KEYS, where);
            if (WAVES.indexOf(def.wave) < 0) { say(where, "wave \"" + def.wave + "\" is not one of " + WAVES.join(", ")); ok = false; }
            copy.wave = def.wave;
            if (!Array.isArray(def.notes) || !def.notes.length) { say(where, "notes must be a list of [note, seconds], like [[\"C4\", 0.08], [\"-\", 0.05]]"); ok = false; }
            else {
              copy.notes = Object.freeze(def.notes.map(function (note, i) {
                var at = where + " note " + (i + 1);
                if (!Array.isArray(note) || note.length !== 2) { say(at, "must be [note, seconds]"); ok = false; return null; }
                if (typeof note[0] !== "string" || (note[0] !== "-" && !NOTE_NAME.test(note[0]))) {
                  say(at, "\"" + note[0] + "\" is not a note name; use a letter A to G, an optional # or b, and an octave 0 to 8 (like \"C4\" or \"Eb3\"), or \"-\" for a rest"); ok = false; return null;
                }
                if (!seconds(note[1], at, "its length", true)) { ok = false; return null; }
                length += note[1];
                return Object.freeze([note[0], note[1]]);
              }));
            }
          } else {
            unknown(def, NOISE_KEYS, where);
            if (NOISES.indexOf(def.noise) < 0) { say(where, "noise \"" + def.noise + "\" is not one of " + NOISES.join(", ")); ok = false; }
            copy.noise = def.noise;
            if (!seconds(def.length, where, "length", true)) { ok = false; }
            else { copy.length = def.length; length = def.length; }
          }
          // A lowpass filter: noise colors, and tones too (muted brass).
          if (def.filter != null) {
            if (typeof def.filter !== "number" || !(def.filter >= 20 && def.filter <= 20000)) { say(where, "filter must be a frequency in Hz from 20 to 20000"); ok = false; }
            else { copy.filter = def.filter; }
          }
          if (def.volume != null) { if (share(def.volume, where, "volume")) { copy.volume = def.volume; } else { ok = false; } }
          ["attack", "decay", "at"].forEach(function (name) {
            if (def[name] == null) { return; }
            if (seconds(def[name], where, name, false)) { copy[name] = def[name]; } else { ok = false; }
          });
          if (def.src != null) { if (src(def.src, where)) { copy.src = def.src; } else { ok = false; } }
          // The sound lasts from its start (at) to the end of its decay.
          length += (copy.at || 0) + (copy.decay || 0);
          return ok ? { copy: Object.freeze(copy), length: length } : null;
        }

        Object.keys(table).forEach(function (key) {
          var def = table[key];
          var where = "sound " + key;
          var family = SOUND_KEY.test(key) ? key.split(".")[0] : null;
          var ambience = family === "amb";
          var copy = {};
          var ok = true;
          var length = 0;
          var one;
          if (!family) { say(where, "key must start with sfx., end. or amb. (like sfx.deal, end.death, amb.street) and use lower-case letters, digits, dots, _ and -; it was left out"); return; }
          if (!isPlain(def)) { say(where, "must be a recipe object; it was left out"); return; }
          if (def.layers == null && ambience && def.src == null) { say(where, "an ambience must be { layers: [...], scenes: [...] }; it was left out"); return; }
          if (def.layers == null && !ambience) {
            if (def.scenes != null) { say(where, "scenes only belongs on amb. entries"); }
            one = recipe(def, where);
            if (!one) { return; }
            if (one.length >= EFFECT_SECONDS) { say(where, "lasts " + round(one.length) + " seconds; an effect must be under " + EFFECT_SECONDS); return; }
            out[key] = one.copy;
            return;
          }
          unknown(def, LAYERED_KEYS, where);
          if (def.layers != null && (!Array.isArray(def.layers) || !def.layers.length)) { say(where, "layers must be a list of tones and noises; it was left out"); return; }
          if (def.layers != null) {
            copy.layers = Object.freeze(def.layers.map(function (layer, i) {
              var at = where + " layer " + (i + 1);
              var made;
              if (isPlain(layer) && layer.layers != null) { say(at, "layers do not nest"); ok = false; return null; }
              made = recipe(layer, at);
              if (!made) { ok = false; return null; }
              if (ambience && made.length > LOOP_SECONDS) { say(at, "repeats every " + round(made.length) + " seconds; an ambience layer loops on " + LOOP_SECONDS + " or less"); ok = false; }
              length = Math.max(length, made.length);
              return made.copy;
            }));
          }
          if (!ambience && length >= EFFECT_SECONDS) { say(where, "lasts " + round(length) + " seconds; an effect must be under " + EFFECT_SECONDS); ok = false; }
          if (def.volume != null) { if (share(def.volume, where, "volume")) { copy.volume = def.volume; } else { ok = false; } }
          if (def.src != null) { if (src(def.src, where)) { copy.src = def.src; } else { ok = false; } }
          if (!ambience && def.scenes != null) { say(where, "scenes only belongs on amb. entries"); }
          if (ambience) {
            if (!Array.isArray(def.scenes) || !def.scenes.length || !def.scenes.every(function (scene) { return typeof scene === "string" && scene; })) {
              say(where, "scenes must list the scene art keys this ambience plays under"); ok = false;
            } else {
              copy.scenes = Object.freeze(def.scenes.filter(function (scene) {
                if (!(scene in pack.art) || pack.art[scene].shape.split("-")[0] !== "scene") { say(where, "scenes names \"" + scene + "\", which is not a scene art key"); ok = false; return false; }
                if (sceneOf[scene] && sceneOf[scene] !== key) { say(where, "scenes names \"" + scene + "\", which " + sceneOf[scene] + " already plays under"); ok = false; return false; }
                sceneOf[scene] = key;
                return true;
              }));
            }
          }
          if (!ok) { say(where, "it was left out"); return; }
          out[key] = Object.freeze(copy);
        });
        pack.sounds = Object.freeze(out);
      })();
    }

    // ---- Flavor: the prompt for reworded card text (DESIGN.md 14.17) -------------------
    // { system, examples: [{ written, rewrite }], denylist, maxWait }. system
    // is the voice guide; each example is a written card text and a rewrite
    // of it, both within the card limit, and the rewrite must pass the same
    // check the game runs, or the example is left out. maxWait is in
    // milliseconds.
    if (rawPack.flavor != null) {
      (function () {
        var def = rawPack.flavor;
        var top = "flavor" + (rawPack.from.flavor ? " (" + rawPack.from.flavor + ")" : "");
        var out = { system: "", examples: [], denylist: [], maxWait: FLAVOR_WAIT };
        var TX = Game.text;
        if (!isPlain(def)) { say(top, "must be an object: { system, examples, denylist, maxWait }"); return; }
        unknown(def, FLAVOR_KEYS, top);

        if (typeof def.system !== "string" || !def.system.trim()) {
          say(top, "system must be the voice guide, a few sentences of text");
        } else {
          out.system = def.system.trim();
          if (out.system.length > FLAVOR_SYSTEM_MAX) { say(top, "system is " + out.system.length + " characters. Keep it under " + FLAVOR_SYSTEM_MAX + " so a small model keeps all of it in mind"); }
          if (/\u2014/.test(out.system)) { say(top, "system has an em dash, and a model copies what it is shown"); }
        }

        if (def.denylist != null) {
          if (!Array.isArray(def.denylist)) {
            say(top, "denylist must be a list of words and phrases");
          } else {
            def.denylist.forEach(function (entry, i) {
              if (typeof entry !== "string" || !entry.trim()) { say(top, "denylist entry " + (i + 1) + " is not a word or phrase and was left out"); return; }
              if (out.denylist.indexOf(entry.trim().toLowerCase()) >= 0) { say(top, "denylist has \"" + entry.trim() + "\" twice"); return; }
              out.denylist.push(entry.trim().toLowerCase());
            });
          }
        }

        if (def.maxWait != null) {
          if (typeof def.maxWait !== "number" || !isFinite(def.maxWait) || def.maxWait < FLAVOR_WAIT_RANGE[0] || def.maxWait > FLAVOR_WAIT_RANGE[1]) {
            say(top, "maxWait must be milliseconds from " + FLAVOR_WAIT_RANGE[0] + " to " + FLAVOR_WAIT_RANGE[1] + ", so " + FLAVOR_WAIT + " is used");
          } else {
            out.maxWait = Math.round(def.maxWait);
          }
        }

        if (!Array.isArray(def.examples)) {
          say(top, "examples must be a list of { written, rewrite } pairs");
        } else {
          def.examples.forEach(function (pair, i) {
            var where = top + " example " + (i + 1);
            var bad = [];
            var result;
            if (!isPlain(pair) || typeof pair.written !== "string" || typeof pair.rewrite !== "string" || !pair.written || !pair.rewrite) {
              say(where, "must be { written, rewrite } with both as text, and was left out");
              return;
            }
            unknown(pair, FLAVOR_EXAMPLE_KEYS, where);
            if (pair.written.length > TX.CARD_LIMIT) { bad.push("the written text is " + pair.written.length + " characters, over the card limit of " + TX.CARD_LIMIT); }
            TX.faults(pair.written, true).forEach(function (fault) { bad.push("the written text has " + fault); });
            result = TX.flavor(pair.written, pair.rewrite, { limit: TX.CARD_LIMIT, denylist: out.denylist });
            result.reasons.forEach(function (reason) { bad.push("the rewrite fails the check: " + reason); });
            if (bad.length) { say(where, bad.join("; ") + ". It was left out"); return; }
            out.examples.push(Object.freeze({ written: pair.written, rewrite: pair.rewrite }));
          });
          if (out.examples.length < FLAVOR_EXAMPLES[0] || out.examples.length > FLAVOR_EXAMPLES[1]) {
            say(top, "has " + out.examples.length + " usable example" + (out.examples.length === 1 ? "" : "s") + ". " + FLAVOR_EXAMPLES[0] + " to " + FLAVOR_EXAMPLES[1] + " teach a small model the voice best");
          }
        }

        if (!out.system || !out.examples.length) { say(top, "needs a system text and at least one example, so the pack has no flavor"); return; }
        out.examples = Object.freeze(out.examples);
        out.denylist = Object.freeze(out.denylist);
        pack.flavor = Object.freeze(out);
      })();
    }

    // ---- Twists (DESIGN.md 20.3) ------------------------------------------------------

    rawPack.twists.forEach(function (def) {
      var where = "twist " + def.id + from("twists", def.id);
      var twist = { id: def.id, fits: [], when: null, weight: pack.tuning.cardWeight, text: null, left: Object.create(null), right: Object.create(null) };
      var text;
      unknown(def, TWIST_KEYS, where);
      Object.keys(def).forEach(function (key) {
        if (key in TWIST_FORBIDDEN) { say(where, "a twist cannot use \"" + key + "\". It adds a line and meter moves only"); }
      });
      twist.fits = strings(def.fits, where, "fits");
      if (!twist.fits.length) { say(where, "needs fits: the card families it can attach to"); return; }
      if (def.when != null) {
        twist.when = def.when;
        lintWhen(def.when, where);
      }
      if (def.weight != null) {
        if (typeof def.weight === "number" && def.weight >= 0) { twist.weight = def.weight; } else { say(where, "weight must be a number, 0 or more"); }
      }
      text = typeof def.text === "string" ? def.text.trim() : "";
      if (!text) { say(where, "needs text: one sentence"); return; }
      twist.text = T.parse(text);
      lintText(text, where + " text", null);
      ["left", "right"].forEach(function (side) {
        var moves = def[side];
        if (moves == null) { return; }
        if (!isPlain(moves)) { say(where, side + " must be an object of meter moves such as { <meter id>: \"+s\" }"); return; }
        Object.keys(moves).forEach(function (meter) {
          var parsed;
          if (!(meter in pack.meterIndex)) { say(where, side + " moves meter \"" + meter + "\", which the pack does not define"); return; }
          parsed = move(moves[meter], where + " " + side + "." + meter);
          if (parsed) { twist[side][meter] = parsed; }
        });
      });
      if (!Object.keys(twist.left).length && !Object.keys(twist.right).length) { say(where, "moves no meter on either side"); }
      pack.twists.push(twist);
    });
    (function checkTwists() {
      var families = Object.create(null);
      Object.keys(pack.cards).forEach(function (cardId) {
        if (pack.cards[cardId].twists && pack.cards[cardId].family) { families[pack.cards[cardId].family] = true; }
      });
      pack.twists.forEach(function (twist) {
        if (!twist.fits.some(function (family) { return families[family]; })) {
          say("twist " + twist.id + from("twists", twist.id), "fits " + twist.fits.join(", ") + ", but no card of those families allows twists, so it is never used");
        }
      });
    })();
    if (!pack.deck.core.length) { fatal("The pack has no core cards the engine can show"); }

    // The warner (DESIGN.md 11.3). A warning may only use slots that every
    // schedule of its card carries.
    if (manifest.warner != null) {
      (function () {
        var def = manifest.warner;
        var where = "manifest warner";
        if (!isPlain(def)) { say(where, "must be { cast, when, every }"); return; }
        unknown(def, WARNER_KEYS, where);
        if (typeof def.cast !== "string" || !(def.cast in pack.cast)) { say(where, "names \"" + def.cast + "\", who is not in the cast"); return; }
        if (def.when != null) { lintWhen(def.when, where); }
        if (def.every != null && !(typeof def.every === "number" && def.every >= 1)) { say(where, "every must be a number of turns, 1 or more"); return; }
        pack.warner = { cast: def.cast, when: def.when || null, every: def.every == null ? 8 : def.every, lead: null };
        // lead: the words every warning opens with ("{<cast id>} says "). A loose
        // end the player never heard drops them (DESIGN.md 14.8).
        if (def.lead != null) {
          if (typeof def.lead !== "string" || !def.lead.trim()) { say(where, "lead must be text"); return; }
          pack.warner.lead = def.lead;
          pack.deck.scheduled.forEach(function (card) {
            var source = warningSource[card.id];
            if (source && source.indexOf(def.lead) === 0 && source.slice(def.lead.length).trim()) {
              card.warningBare = T.parse(source.slice(def.lead.length));
            }
          });
        }
      })();
    }
    // What the card generator reads (DESIGN.md 21.3). The game ignores it.
    if (manifest.generator != null) {
      (function () {
        var def = manifest.generator;
        var where = "manifest generator";
        if (!isPlain(def)) { say(where, "must be { voice, flags }"); return; }
        unknown(def, GENERATOR_KEYS, where);
        pack.generator.voice = strings(def.voice, where, "voice");
        pack.generator.flags = strings(def.flags, where, "flags").filter(function (flag) {
          if (NAME.test(flag)) { return true; }
          say(where, "flags: \"" + flag + "\" is not a flag name");
          return false;
        });
      })();
    }

    plans.forEach(function (plan) {
      var target = pack.cards[plan.card];
      if (!plan.ok || !target.warning) { return; }
      target.warningSlots.forEach(function (name) {
        if (plan.carry.indexOf(name) < 0) { say(plan.where, "does not carry \"" + name + "\", which the warning on card " + plan.card + " uses, so that card is never warned about from here and is not a loose end"); }
      });
    });
    // A warning with no warner is still shown: as a loose end on the end
    // screen (DESIGN.md 14.8).

    // ---- Origins ------------------------------------------------------------------

    rawPack.origins.forEach(function (def) {
      var where = "origin " + def.id + from("origins", def.id);
      var player = isPlain(def.player) ? def.player : {};
      var start = isPlain(def.start) ? def.start : {};
      var t = pack.tuning;
      var origin = {
        id: def.id,
        title: typeof def.title === "string" && def.title ? def.title : def.id,
        blurb: T.parse(typeof def.blurb === "string" ? def.blurb : ""),
        weight: ORIGIN_WEIGHT,
        art: null,
        age: t.startAge,
        pronoun: "any",
        nick: null,
        person: null,
        rankIndex: 0,
        meters: Object.create(null),
        flags: [],
        cast: [],
        intro: [],
        ends: Object.create(null),
        endings: [],
        rankTitles: Object.create(null)
      };
      unknown(def, ORIGIN_KEYS, where);
      if (typeof def.title !== "string" || !def.title) { say(where, "needs a title"); }
      if (typeof def.blurb !== "string" || !def.blurb) { say(where, "needs a blurb"); } else { lintText(def.blurb, where + " blurb", null); }
      if (def.weight != null) {
        if (typeof def.weight === "number" && def.weight >= 0) { origin.weight = def.weight; } else { say(where, "weight must be a number, 0 or more"); }
      }
      origin.art = artKey(def.art, where, "art");

      if (def.player != null && !isPlain(def.player)) { say(where, "player must be an object"); }
      unknown(player, PLAYER_KEYS, where + " player");
      if (player.age != null) {
        if (typeof player.age === "number") { origin.age = Math.round(player.age); } else { say(where, "player.age must be a number"); }
      }
      if (player.pronoun != null) {
        if (player.pronoun === "he" || player.pronoun === "she" || player.pronoun === "any") { origin.pronoun = player.pronoun; } else { say(where, "player.pronoun must be \"he\", \"she\", or \"any\""); }
      }
      if (player.nick != null) {
        if (typeof player.nick === "string" && player.nick) { origin.nick = player.nick; } else { say(where, "player.nick must be text"); }
      }
      if (player.person != null) {
        if (typeof player.person === "string" && player.person in pack.people) { origin.person = player.person; } else { say(where, "player.person names person kind \"" + player.person + "\", which the pack does not define"); }
      }

      if (def.start != null && !isPlain(def.start)) { say(where, "start must be an object"); }
      unknown(start, START_KEYS, where + " start");
      if (start.rank != null) {
        if (start.rank in pack.rankIndex) { origin.rankIndex = pack.rankIndex[start.rank]; } else { say(where, "start.rank names rank \"" + start.rank + "\", which the pack does not define"); }
      }
      if (start.meters != null && !isPlain(start.meters)) { say(where, "start.meters must be an object"); }
      Object.keys(isPlain(start.meters) ? start.meters : {}).forEach(function (meter) {
        var value = start.meters[meter];
        if (!(meter in pack.meterIndex)) { say(where, "start.meters names meter \"" + meter + "\", which the pack does not define"); return; }
        if (typeof value !== "number") { say(where, "start.meters." + meter + " must be a number"); return; }
        if (value <= t.dangerLow || value >= t.dangerHigh) {
          say(where, "start.meters." + meter + " is " + value + ". No origin starts a meter in the danger zone (" + (t.dangerLow + 1) + " to " + (t.dangerHigh - 1) + " is allowed)");
        }
        origin.meters[meter] = Math.max(1, Math.min(99, Math.round(value)));
      });
      if (Array.isArray(start.flags) || typeof start.flags === "string") {
        flagNames(start.flags, where + " start.flags").forEach(function (name) { origin.flags.push([name, 1]); });
      } else if (isPlain(start.flags)) {
        Object.keys(start.flags).forEach(function (name) {
          if (typeof start.flags[name] === "number") { origin.flags.push([name, start.flags[name]]); } else { say(where, "start.flags." + name + " must be a number"); }
        });
      } else if (start.flags != null) {
        say(where, "start.flags must be a list of flag names");
      }
      if (start.cast != null && !isPlain(start.cast)) { say(where, "start.cast must be an object"); }
      Object.keys(isPlain(start.cast) ? start.cast : {}).forEach(function (who) {
        var rule = start.cast[who];
        var entry = { id: who, bond: null, status: null, remember: null, line: null };
        if (!(who in pack.cast)) { say(where, "start.cast names \"" + who + "\", who is not in the cast"); return; }
        if (!isPlain(rule)) { say(where, "start.cast." + who + " must be an object"); return; }
        unknown(rule, START_CAST_KEYS, where + " start.cast." + who);
        if (rule.bond != null) {
          if (typeof rule.bond === "number" && rule.bond >= t.bondMin && rule.bond <= t.bondMax && rule.bond === Math.round(rule.bond)) { entry.bond = rule.bond; }
          else { say(where, "start.cast." + who + ".bond must be a whole number from " + t.bondMin + " to " + t.bondMax); }
        }
        if (rule.status != null) {
          if (C.STATUSES.indexOf(rule.status) >= 0) { entry.status = rule.status; } else { say(where, "start.cast." + who + ".status must be one of " + C.STATUSES.join(", ")); }
        }
        if (typeof rule.remember === "string" && pack.cast[who] && rule.remember in pack.cast[who].memories) { entry.remember = rule.remember; }
        else if (typeof rule.remember === "string") { say(where, "start.cast." + who + ".remember names memory \"" + rule.remember + "\", which " + who + " does not have in the cast file"); }
        else if (rule.remember != null) { say(where, "start.cast." + who + ".remember must be a memory id"); }
        if (typeof rule.line === "string") { entry.line = rule.line; } else if (rule.line != null) { say(where, "start.cast." + who + ".line must be text"); }
        origin.cast.push(entry);
      });

      strings(def.intro, where, "intro").forEach(function (cardId) {
        var card = pack.cards[cardId];
        if (!card) { say(where, "intro names card \"" + cardId + "\", which the pack does not define"); return; }
        if (card.kind !== "intro") { say(where, "intro card \"" + cardId + "\" should have kind \"intro\""); }
        if (pack.deck.intro.indexOf(card) < 0 && card.kind === "intro") { say(where, "intro card \"" + cardId + "\" cannot be shown; see its own problems"); return; }
        origin.intro.push(cardId);
      });
      if (origin.intro.length !== 2) { say(where, "should have two intro cards and has " + origin.intro.length + " that can be shown"); }

      if (def.ends != null && !isPlain(def.ends)) { say(where, "ends must be an object"); }
      Object.keys(isPlain(def.ends) ? def.ends : {}).forEach(function (meter) {
        var edges = def.ends[meter];
        if (!(meter in pack.meterIndex)) { say(where, "ends names meter \"" + meter + "\", which the pack does not define"); return; }
        if (!isPlain(edges)) { say(where, "ends." + meter + " must be { min, max }"); return; }
        origin.ends[meter] = {};
        Object.keys(edges).forEach(function (edge) {
          if (edge !== "min" && edge !== "max") { say(where, "ends." + meter + " has an unknown key \"" + edge + "\""); return; }
          if (typeof edges[edge] !== "string" || !(edges[edge] in pack.endings)) { say(where, "ends." + meter + "." + edge + " names ending \"" + edges[edge] + "\", which the pack does not define"); return; }
          origin.ends[meter][edge] = edges[edge];
          pack.endings[edges[edge]].originOnly = true;
          reached[edges[edge]] = true;
        });
      });
      strings(def.endings, where, "endings").forEach(function (ending) {
        if (!(ending in pack.endings)) { say(where, "endings names \"" + ending + "\", which the pack does not define"); return; }
        origin.endings.push(ending);
        pack.endings[ending].originOnly = true;
      });
      if (origin.endings.length < 2) { say(where, "needs at least two endings of its own and lists " + origin.endings.length); }

      if (def.rankTitles != null && !isPlain(def.rankTitles)) { say(where, "rankTitles must be an object"); }
      Object.keys(isPlain(def.rankTitles) ? def.rankTitles : {}).forEach(function (rank) {
        if (!(rank in pack.rankIndex)) { say(where, "rankTitles names rank \"" + rank + "\", which the pack does not define"); return; }
        if (typeof def.rankTitles[rank] === "string") { origin.rankTitles[rank] = def.rankTitles[rank]; }
      });

      // Heirs (DESIGN.md 14.11): one rule or a list; the first whose when
      // passes is rolled for, once.
      origin.heir = [];
      if (def.heir != null) {
        (Array.isArray(def.heir) ? def.heir : [def.heir]).forEach(function (rule, i) {
          var at = where + " heir" + (Array.isArray(def.heir) ? " " + (i + 1) : "");
          var out = { when: null, chance: 1, meters: Object.create(null), flags: [], schedule: [] };
          var begin;
          if (!isPlain(rule)) { say(at, "must be { when, chance, start }; it was skipped"); return; }
          unknown(rule, HEIR_KEYS, at);
          if (rule.when != null) { out.when = rule.when; lintWhen(rule.when, at); }
          if (rule.chance != null) {
            if (typeof rule.chance === "number" && rule.chance >= 0 && rule.chance <= 1) { out.chance = rule.chance; } else { say(at, "chance must be a number from 0 to 1"); }
          }
          if (rule.start != null && !isPlain(rule.start)) { say(at, "start must be { meters, flags, schedule }"); }
          begin = isPlain(rule.start) ? rule.start : {};
          unknown(begin, HEIR_START_KEYS, at + " start");
          if (begin.meters != null && !isPlain(begin.meters)) { say(at, "start.meters must be an object of meters and amounts to add"); }
          Object.keys(isPlain(begin.meters) ? begin.meters : {}).forEach(function (meter) {
            if (!(meter in pack.meterIndex)) { say(at, "start.meters names meter \"" + meter + "\", which the pack does not define"); return; }
            if (typeof begin.meters[meter] !== "number") { say(at, "start.meters." + meter + " must be a number to add"); return; }
            out.meters[meter] = Math.round(begin.meters[meter]);
          });
          if (Array.isArray(begin.flags) || typeof begin.flags === "string") {
            flagNames(begin.flags, at + " start.flags").forEach(function (name) { out.flags.push([name, 1]); });
          } else if (isPlain(begin.flags)) {
            Object.keys(begin.flags).forEach(function (name) {
              if (typeof begin.flags[name] === "number") { out.flags.push([name, begin.flags[name]]); } else { say(at, "start.flags." + name + " must be a number"); }
            });
          } else if (begin.flags != null) {
            say(at, "start.flags must be a list of flag names");
          }
          if (begin.schedule != null) {
            out.schedule = scheduleList(begin.schedule, at + " start", null, { mentions: {} });
            plans.splice(plans.length - out.schedule.length, out.schedule.length);   // checked here, not with the cards
            out.schedule.forEach(function (plan) {
              var target = pack.cards[plan.card];
              delete plan.slotMap;
              if (!target) { say(plan.where, "names card \"" + plan.card + "\", which the pack does not define"); return; }
              if (target.kind !== "scheduled") { say(plan.where, "names card \"" + plan.card + "\", which is a " + target.kind + " card. Only scheduled cards can be scheduled"); return; }
              plan.ok = pack.deck.scheduled.indexOf(target) >= 0;
              if (target.warningSlots.length) { say(plan.where, "can carry nothing, but the warning on card " + plan.card + " uses slots, so it is never warned about from here and is not a loose end"); }
            });
          }
          origin.heir.push(out);
        });
      }

      // Lives you earn (DESIGN.md 14.13): a closed origin opens when a finished
      // life passes when, which is in the shape of a last condition (or a list
      // of them, or { any: [...] }, any of which opens it). No unlock: open
      // from the start.
      origin.unlock = null;
      if (def.unlock != null) {
        (function () {
          var at = where + " unlock";
          var list;
          if (!isPlain(def.unlock)) { say(at, "must be { when, hint }; the origin is open from the start"); return; }
          unknown(def.unlock, UNLOCK_KEYS, at);
          // { any: [...] } and a bare list both mean any one of them.
          list = Array.isArray(def.unlock.when) ? def.unlock.when :
            isPlain(def.unlock.when) && Object.keys(def.unlock.when).length === 1 && Array.isArray(def.unlock.when.any) ? def.unlock.when.any : [def.unlock.when];
          if (!list.length || !list.every(isPlain)) { say(at, "when must describe the finished life, like { type: \"death\", rank: { min: \"<rank id>\" } }, or be a list of them; the origin is open from the start"); return; }
          if (typeof def.unlock.hint !== "string" || !def.unlock.hint.trim()) { say(at, "needs a hint, one line the records screen shows while the origin is closed"); }
          list.forEach(function (want, i) {
            C.lint({ last: want }, info, function (message) { say(at + (list.length > 1 ? " when " + (i + 1) : ""), "when: " + message.replace(/^last\.?\s?/, "")); });
          });
          origin.unlock = {
            when: list.length === 1 ? { last: list[0] } : { any: list.map(function (want) { return { last: want }; }) },
            hint: typeof def.unlock.hint === "string" ? def.unlock.hint.trim() : ""
          };
        })();
      }

      pack.originIndex[def.id] = pack.origins.length;
      pack.origins.push(origin);
    });
    if (!pack.origins.length) { fatal("The pack has no origins"); }
    if (pack.origins.length && pack.origins.every(function (origin) { return origin.unlock; })) {
      fatal("Every origin has an unlock, so a new player has none to start with. Leave at least one without");
    }

    // ---- Commendations (DESIGN.md 14.26) ------------------------------------------------
    // { id, title, text, hint, when }, in pack order. when holds only the
    // keys below, every one read from the finished career; all must hold.

    pack.commendations = [];
    rawPack.commendations.forEach(function (def) {
      var where = "commendation " + def.id + from("commendations", def.id);
      var when = def.when == null ? {} : def.when;
      var out = { id: def.id, title: "", text: "", hint: "", when: {} };
      var ok = true;
      unknown(def, COMMENDATION_KEYS, where);
      ["title", "text"].forEach(function (key) {
        if (typeof def[key] === "string" && def[key].trim()) { out[key] = def[key]; } else { say(where, "needs " + key); ok = false; }
      });
      if (def.hint != null) {
        if (typeof def.hint === "string") { out.hint = def.hint; } else { say(where, "hint must be text"); }
      }
      if (!isPlain(when)) { say(where, "when must be an object, such as { rank: { min: \"" + (pack.ranks.length ? pack.ranks[pack.ranks.length - 1].id : "top") + "\" } }"); return; }
      Object.keys(when).forEach(function (key) {
        var value = when[key];
        var w = where + " when." + key;
        if (!(key in COMMEND_WHEN_KEYS)) { say(where, "when has an unknown key \"" + key + "\" (14.26: " + Object.keys(COMMEND_WHEN_KEYS).join(", ") + ")"); ok = false; return; }
        if (key === "origin" || key === "ending") {
          var list = typeof value === "string" ? [value] : value;
          var index = key === "origin" ? pack.originIndex : pack.endings;
          if (!Array.isArray(list) || !list.length || !list.every(function (v) { return typeof v === "string" && v in index; })) {
            say(w, "must name " + (key === "origin" ? "an origin" : "an ending") + " of the pack, or a list of them"); ok = false; return;
          }
          out.when[key] = list.slice();
        } else if (key === "type") {
          if (ENDING_TYPES.indexOf(value) < 0) { say(w, "must be one of " + ENDING_TYPES.join(", ")); ok = false; return; }
          out.when.type = value;
        } else if (key === "rank") {
          if (!isPlain(value) || Object.keys(value).join() !== "min" || !(value.min in pack.rankIndex)) { say(w, "must be { min: <rank id> }"); ok = false; return; }
          out.when.rank = { min: pack.rankIndex[value.min] };
        } else if (key === "seasons" || key === "legacy" || key === "streak") {
          var allowed = key === "seasons" ? ["min", "max"] : ["min"];
          if (!isPlain(value) || !Object.keys(value).length || !Object.keys(value).every(function (k) { return allowed.indexOf(k) >= 0 && typeof value[k] === "number" && isFinite(value[k]) && value[k] >= 0; })) {
            say(w, "must be { " + allowed.join(" or ") + ": <number> }"); ok = false; return;
          }
          out.when[key] = { min: value.min == null ? null : value.min, max: value.max == null ? null : value.max };
        } else if (key === "flags") {
          var flags = typeof value === "string" ? [value] : value;
          if (!Array.isArray(flags) || !flags.length || !flags.every(function (f) { return typeof f === "string" && f; })) { say(w, "must be a flag name or a list of them"); ok = false; return; }
          out.when.flags = flags.slice();
        } else if (value !== true) {
          say(w, "must be true"); ok = false; return;
        } else {
          out.when[key] = true;
        }
      });
      if (out.when.natural && !pack.endingIds.some(function (endingId) { return pack.endings[endingId].natural; })) {
        say(where, "when.natural needs an ending marked natural: true, and the pack has none");
      }
      if (ok) { pack.commendations.push(out); }
    });

    // ---- Checks across the pack ---------------------------------------------------

    pack.endingIds.forEach(function (ending) {
      if (!reached[ending]) {
        say("ending " + ending, "nothing reaches it: no meter edge, no origin replacement, and no card choice with end: \"" + ending + "\"");
      }
    });

    // Every rank a career can be at needs filler cards, or the draw can run
    // dry (DESIGN.md 9.2). Promotions arrive later, so for now that means the
    // ranks origins start at.
    (function () {
      var seen = {};
      pack.origins.forEach(function (origin) {
        var rank = pack.ranks[origin.rankIndex];
        var state, count;
        if (!rank || seen[rank.id]) { return; }
        seen[rank.id] = true;
        state = { pack: pack, rankIndex: origin.rankIndex };
        count = pack.deck.core.filter(function (card) {
          return card.filler && (!card.when || C.check(card.when, state));
        }).length;
        if (count < 3) {
          say("rank " + rank.id, "has " + count + " filler cards and needs at least 3 (core cards with no conditions except rank)");
        }
      });
    })();

    return pack;
  }

  // ---- Access ---------------------------------------------------------------------

  var cache = Object.create(null);   // pack id -> { version, pack }

  // The compiled pack, or null if nothing registered under that id.
  function get(id) {
    var rawPack = typeof id === "string" ? Game._raw(id) : null;
    var version = Game._version();
    if (!rawPack) { return null; }
    if (!cache[id] || cache[id].version !== version) {
      cache[id] = { version: version, pack: build(rawPack) };
    }
    return cache[id].pack;
  }

  // Art always arrives resolved: a key, a shape, a tint, a src that is null
  // until real art exists, and a sprite ({ w, h, palette, rows }, frozen and
  // shared) or null. An unknown key has the shape "unknown".
  //
  // alt is the art in words for screen readers (DESIGN.md 14.27), in the
  // language in use: the pack's sentence for the key, or else a line by the
  // art's family with the name given (a speaker, an origin, an ending, a
  // meter) filled in.
  function art(pack, key, fallbackShape, name) {
    var entry = key != null ? pack.art[key] : null;
    var out = entry ? { key: key, shape: entry.shape, tint: entry.tint, src: entry.src, sprite: entry.sprite }
      : { key: key == null ? null : key, shape: fallbackShape || "unknown", tint: null, src: null, sprite: null };
    out.alt = alt(pack, out, name);
    return out;
  }

  var ALT_FAMILIES = { figure: "figure", end: "end", icon: "icon", scene: "scene" };

  // The words for an art object ({ key, shape }) or an art key.
  function alt(pack, artOrKey, name) {
    var key = artOrKey && typeof artOrKey === "object" ? artOrKey.key : artOrKey;
    var shape = artOrKey && typeof artOrKey === "object" ? artOrKey.shape : (key != null && pack.art[key] ? pack.art[key].shape : null);
    var family = typeof shape === "string" ? ALT_FAMILIES[shape.split("-")[0]] || "other" : "other";
    var named = typeof name === "string" && name.trim() !== "";
    if (typeof key === "string" && pack.alt[key]) { return pack.alt[key]; }
    if (family === "scene") { return Game.t("engine.alt.scene"); }
    return named ? Game.t("engine.alt." + family, { name: name.trim() }) : Game.t("engine.alt." + family + "Unnamed");
  }

  Game.compile = { get: get, art: art, alt: alt, TUNING: TUNING };

  // Game.artAlt(packId, key, name): the art in words, as the view gives it,
  // for art drawn outside a run.
  Game.artAlt = function (packId, key, name) {
    var pack = get(packId);
    return pack ? alt(pack, key, name) : "";
  };

  function copyLedger(ledger) {
    var out = {};
    if (!ledger) { return null; }
    LEDGER_KEYS_LIST.forEach(function (key) { out[key] = ledger[key]; });
    return out;
  }

  Game.packInfo = function (id) {
    var pack = get(id);
    var words = {};
    var key;
    // A pack this page did not load (14.23): what content/packs.js says.
    if (!pack && Game._isUnloaded && Game._isUnloaded(id)) { return Game._unloadedInfo(id); }
    if (!pack) { return { id: id, title: "", words: { turn: "turn", run: "run" }, languages: ["en"], ledger: null, sounds: null, flavor: null, art: { title: null }, loaded: false }; }
    for (key in pack.words) { words[key] = pack.words[key]; }
    if (pack.words.endingTypes) {
      words.endingTypes = {};
      for (key in pack.words.endingTypes) { words.endingTypes[key] = { one: pack.words.endingTypes[key].one, many: pack.words.endingTypes[key].many }; }
    }
    // sounds is the compiled table itself: frozen all the way down, so shared.
    // flavor is frozen too (14.17). art.title is the pack's "scene.title" art
    // object for the title screen, or null when the pack draws none (14.20).
    // languages are the ones the pack's own text is written in (14.24).
    return { id: pack.id, title: pack.title, words: words, languages: pack.languages.slice(), ledger: copyLedger(pack.ledger), sounds: pack.sounds, flavor: pack.flavor,
      art: { title: pack.art["scene.title"] ? art(pack, "scene.title") : null }, loaded: true };
  };

  // Checks a reworded card text (DESIGN.md 14.17): { ok, reasons }. card is
  // the view's card, whose names and limit make the checks exact; without
  // it the names are found by their capitals. packId picks the denylist and
  // the cast names a rewrite may not bring in; it defaults to the first pack.
  Game.flavorCheck = function (written, rewrite, card, packId) {
    var pack = get(packId != null ? packId : Game.loadedPacks()[0]);
    var known = [];
    var id;
    if (pack) {
      for (id in pack.cast) { known.push(pack.cast[id].name, pack.cast[id].short); }
    }
    return Game.text.flavor(written, rewrite, {
      limit: card && typeof card.limit === "number" ? card.limit : Game.text.CARD_LIMIT,
      names: card && Array.isArray(card.names) ? card.names : null,
      denylist: pack && pack.flavor ? pack.flavor.denylist : [],
      known: known
    });
  };
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
