/*
 * registry.js
 *
 * The one engine file a page loads by hand. It creates the global Game
 * object, takes content registrations (Game.pack), loads the rest of the
 * engine and every content file with script tags, and runs Game.ready
 * callbacks when the last file is in.
 *
 * Design: docs/DESIGN.md sections 10.1 (registration), 14.3 (loading) and
 * 14.4 (the interface).
 *
 * Only this file touches the page. Every other engine file is a plain script
 * that attaches to Game, so the Node tools in tools/ run the same code.
 * Nothing in the engine knows the theme: all names and text come from a pack.
 */
(function (root) {
  "use strict";

  if (root.Game && root.Game._registry) { return; }

  var Game = {};
  root.Game = Game;
  Game._registry = true;

  // The other engine files, in load order. This list is the only place that
  // names them.
  var ENGINE_DIR = "js/engine/";
  var ENGINE_FILES = ["rng.js", "lang.js", "text-checks.js", "conditions.js", "templates.js", "compile.js", "records.js", "engine.js"];
  var CONTENT_DIR = "content/";
  var PACKS_FILE = "content/packs.js";
  var LANG_DIR = "lang/";
  var LANG_INDEX = "lang/index.js";

  // ---- Problems -----------------------------------------------------------
  // Loading never throws. Anything wrong is written down here instead, and
  // Game.problems() hands the list to whoever wants to show it.

  var problems = [];
  var problemSeen = Object.create(null);

  function problem(message) {
    message = String(message);
    if (problemSeen[message]) { return; }
    problemSeen[message] = true;
    problems.push(message);
  }

  Game._problem = problem;

  Game.problems = function () {
    return problems.slice();
  };

  // ---- Plain data -----------------------------------------------------------
  // Content is data only. Everything registered is copied, so later changes to
  // the original cannot reach the engine, and anything JSON could not hold is
  // dropped with a note.

  function isPlain(value) {
    return Object.prototype.toString.call(value) === "[object Object]";
  }

  function clean(value, where, depth) {
    var type = typeof value;
    var out, i, key, item;
    depth = depth || 0;
    if (value === null || type === "string" || type === "boolean") { return value; }
    if (type === "number") {
      if (isFinite(value)) { return value; }
      problem(where + ": a number that is not finite was dropped.");
      return undefined;
    }
    if (depth > 40) {
      problem(where + ": data is nested too deeply and was dropped.");
      return undefined;
    }
    if (Array.isArray(value)) {
      out = [];
      for (i = 0; i < value.length; i++) {
        item = clean(value[i], where, depth + 1);
        if (item !== undefined) { out.push(item); }
      }
      return out;
    }
    if (isPlain(value)) {
      out = {};
      for (key in value) {
        if (Object.prototype.hasOwnProperty.call(value, key)) {
          item = clean(value[key], where, depth + 1);
          if (item !== undefined) { out[key] = item; }
        }
      }
      return out;
    }
    problem(where + ": content must be plain data. A " + (type === "object" ? "special object" : type) + " was dropped.");
    return undefined;
  }

  Game._isPlain = isPlain;

  // ---- Registration ---------------------------------------------------------

  var raw = Object.create(null);   // pack id -> everything its files registered
  var installed = [];              // pack ids, in the order content/packs.js lists them
  var listed = Object.create(null); // pack id -> { title, pitch, run, runs } from content/packs.js (14.23)
  var chosen = null;               // the pack ids the page loads, or null for every pack (14.23)
  var loadingFile = null;          // the file being loaded right now, for messages
  var version = 0;                 // goes up with every registration

  var PACK_ID = /^[a-z][a-z0-9_-]*$/;
  var LISTS = ["cast", "origins", "cards", "endings", "twists", "commendations"];
  var SINGULAR = { cast: "cast member", origins: "origin", cards: "card", endings: "ending", twists: "twist", commendations: "commendation" };

  function emptyPack(id) {
    var pack = {
      id: id,
      manifest: null,
      files: null,
      pools: {},
      people: {},
      sprites: null,              // { palette, parts } for pixel art (DESIGN.md 14.10)
      sounds: null,               // { key: recipe } for the UI to play (DESIGN.md 14.12)
      flavor: null,               // { system, examples, denylist, maxWait } for reworded text (DESIGN.md 14.17)
      alt: null,                  // { artKey: "one short sentence" } describing the art (DESIGN.md 14.27)
      from: Object.create(null)   // "cards:core_x" -> the file that registered it
    };
    var i;
    for (i = 0; i < LISTS.length; i++) { pack[LISTS[i]] = []; }
    return pack;
  }

  function place(packId) {
    return "[" + packId + "] " + (loadingFile ? loadingFile + ": " : "");
  }

  function addList(pack, kind, list) {
    var here = place(pack.id);
    var i, item, id, key;
    if (!Array.isArray(list)) {
      problem(here + kind + "() needs a list.");
      return;
    }
    for (i = 0; i < list.length; i++) {
      if (!isPlain(list[i])) {
        problem(here + kind + "() entry " + (i + 1) + " is not an object and was skipped.");
        continue;
      }
      id = list[i].id;
      if (typeof id !== "string" || !id) {
        problem(here + "a " + SINGULAR[kind] + " with no id was skipped (entry " + (i + 1) + ").");
        continue;
      }
      key = kind + ":" + id;
      if (key in pack.from) {
        problem(here + SINGULAR[kind] + " id \"" + id + "\" is registered twice. The second one was ignored.");
        continue;
      }
      item = clean(list[i], here + SINGULAR[kind] + " " + id);
      pack.from[key] = loadingFile;
      pack[kind].push(item);
    }
  }

  function builder(pack) {
    var api = {
      define: function (manifest) {
        var here = place(pack.id);
        if (!isPlain(manifest)) {
          problem(here + "define() needs an object.");
        } else if (pack.manifest) {
          problem(here + "define() was called twice. The second manifest was ignored.");
        } else {
          pack.manifest = clean(manifest, here + "manifest");
          pack.from.manifest = loadingFile;
        }
        version++;
        return api;
      },
      files: function (list) {
        var here = place(pack.id);
        var i;
        if (!Array.isArray(list)) {
          problem(here + "files() needs a list of file names.");
        } else {
          pack.files = pack.files || [];
          for (i = 0; i < list.length; i++) {
            if (typeof list[i] === "string" && list[i]) {
              pack.files.push(list[i]);
            } else {
              problem(here + "files() entry " + (i + 1) + " is not a file name and was skipped.");
            }
          }
        }
        version++;
        return api;
      },
      pools: function (pools) {
        var here = place(pack.id);
        var name, entries;
        if (!isPlain(pools)) {
          problem(here + "pools() needs an object of named lists.");
        } else {
          for (name in pools) {
            if (!Object.prototype.hasOwnProperty.call(pools, name)) { continue; }
            if (!Array.isArray(pools[name])) {
              problem(here + "pool \"" + name + "\" is not a list and was skipped.");
              continue;
            }
            entries = clean(pools[name], here + "pool " + name);
            // Lists add up: a later file may add entries to an existing pool.
            pack.pools[name] = (pack.pools[name] || []).concat(entries);
            if (!(("pools:" + name) in pack.from)) { pack.from["pools:" + name] = loadingFile; }
          }
        }
        version++;
        return api;
      },
      // The pixel art library: a shared palette and the parts portraits are
      // built from (DESIGN.md 14.10). Once per pack.
      sprites: function (sprites) {
        var here = place(pack.id);
        if (!isPlain(sprites)) {
          problem(here + "sprites() needs an object: { palette, parts }.");
        } else if (pack.sprites) {
          problem(here + "sprites() was called twice. The second one was ignored.");
        } else {
          pack.sprites = clean(sprites, here + "sprites");
          pack.from.sprites = loadingFile;
        }
        version++;
        return api;
      },
      // The sound table: recipes keyed sfx.*, end.*, amb.* (DESIGN.md 14.12).
      // Once per pack.
      sounds: function (sounds) {
        var here = place(pack.id);
        if (!isPlain(sounds)) {
          problem(here + "sounds() needs an object of recipes keyed like sfx.deal, end.death, amb.street.");
        } else if (pack.sounds) {
          problem(here + "sounds() was called twice. The second one was ignored.");
        } else {
          pack.sounds = clean(sounds, here + "sounds");
          pack.from.sounds = loadingFile;
        }
        version++;
        return api;
      },
      // The prompt for reworded card text: { system, examples, denylist,
      // maxWait } (DESIGN.md 14.17). Once per pack.
      flavor: function (flavor) {
        var here = place(pack.id);
        if (!isPlain(flavor)) {
          problem(here + "flavor() needs an object: { system, examples, denylist, maxWait }.");
        } else if (pack.flavor) {
          problem(here + "flavor() was called twice. The second one was ignored.");
        } else {
          pack.flavor = clean(flavor, here + "flavor");
          pack.from.flavor = loadingFile;
        }
        version++;
        return api;
      },
      // Descriptions of the art, for screen readers (DESIGN.md 14.27): a
      // map from an art key to one short sentence. Calls add up; a key given
      // twice keeps the first.
      alt: function (alt) {
        var here = place(pack.id);
        var key;
        if (!isPlain(alt)) {
          problem(here + "alt() needs an object: { artKey: \"one short sentence\" }.");
        } else {
          pack.alt = pack.alt || Object.create(null);
          for (key in alt) {
            if (!Object.prototype.hasOwnProperty.call(alt, key)) { continue; }
            if (key in pack.alt) { problem(here + "alt() describes \"" + key + "\" twice. The second one was ignored."); continue; }
            pack.alt[key] = alt[key];
            pack.from["alt:" + key] = loadingFile;
          }
        }
        version++;
        return api;
      },
      people: function (people) {
        var here = place(pack.id);
        var kind;
        if (!isPlain(people)) {
          problem(here + "people() needs an object.");
        } else {
          for (kind in people) {
            if (!Object.prototype.hasOwnProperty.call(people, kind)) { continue; }
            if (!isPlain(people[kind])) {
              problem(here + "person kind \"" + kind + "\" is not an object and was skipped.");
            } else if (kind in pack.people) {
              problem(here + "person kind \"" + kind + "\" is registered twice. The second one was ignored.");
            } else {
              pack.people[kind] = clean(people[kind], here + "person kind " + kind);
              pack.from["people:" + kind] = loadingFile;
            }
          }
        }
        version++;
        return api;
      }
    };
    LISTS.forEach(function (kind) {
      api[kind] = function (list) {
        addList(pack, kind, list);
        version++;
        return api;
      };
    });
    return api;
  }

  // Game.pack(id) returns the object content files register with.
  Game.pack = function (id) {
    if (typeof id !== "string" || !PACK_ID.test(id)) {
      problem((loadingFile ? loadingFile + ": " : "") + "Game.pack() needs a pack id, the name of its folder in content/. Got " + JSON.stringify(id === undefined ? null : id) + ".");
      return builder(emptyPack("invalid"));   // registrations go nowhere
    }
    if (!raw[id]) { raw[id] = emptyPack(id); }
    return builder(raw[id]);
  };

  // content/packs.js calls Game.packs([...pack ids], about). With no argument
  // it returns the installed pack ids. about is optional (DESIGN.md 14.23):
  // { <pack id>: { title, pitch, run, runs } }, the few words the title
  // screen's picker shows for a pack whose files the page has not loaded.
  var ABOUT_KEYS = ["title", "pitch", "run", "runs"];

  Game.packs = function (list, about) {
    var i, id;
    if (arguments.length === 0) { return installed.slice(); }
    if (!Array.isArray(list)) {
      problem((loadingFile ? loadingFile + ": " : "") + "Game.packs() needs a list of pack ids.");
      return installed.slice();
    }
    for (i = 0; i < list.length; i++) {
      id = list[i];
      if (typeof id !== "string" || !PACK_ID.test(id)) {
        problem((loadingFile ? loadingFile + ": " : "") + "Game.packs(): " + JSON.stringify(id === undefined ? null : id) + " is not a pack id and was skipped.");
      } else if (installed.indexOf(id) < 0) {
        installed.push(id);
      }
    }
    if (about != null && !isPlain(about)) {
      problem((loadingFile ? loadingFile + ": " : "") + "Game.packs(): the second argument should be { <pack id>: { title, pitch, run, runs } }.");
    } else if (about) {
      Object.keys(about).forEach(function (key) {
        var entry = about[key];
        var out = {};
        if (installed.indexOf(key) < 0) {
          problem((loadingFile ? loadingFile + ": " : "") + "Game.packs(): \"" + key + "\" has words but is not in the list of packs.");
          return;
        }
        if (!isPlain(entry)) { problem((loadingFile ? loadingFile + ": " : "") + "Game.packs(): the words for \"" + key + "\" should be { title, pitch, run, runs }."); return; }
        ABOUT_KEYS.forEach(function (word) {
          if (typeof entry[word] === "string" && entry[word].trim()) { out[word] = entry[word]; }
        });
        Object.keys(entry).forEach(function (word) {
          if (ABOUT_KEYS.indexOf(word) < 0) { problem((loadingFile ? loadingFile + ": " : "") + "Game.packs(): \"" + key + "\" has an unknown word \"" + word + "\", which was ignored."); }
        });
        listed[key] = out;
      });
    }
    version++;
    return installed.slice();
  };

  // What content/packs.js says about a pack: { title, pitch, run, runs }, each
  // only when given. For tools and the validator.
  Game._listed = function (id) {
    var out = {};
    var key;
    if (!listed[id]) { return null; }
    for (key in listed[id]) { out[key] = listed[id][key]; }
    return out;
  };

  // The packs whose files this page loaded: every installed pack, unless the
  // page asked for one (window.GameBoot.pack, DESIGN.md 14.23).
  Game.loadedPacks = function () {
    return installed.filter(function (id) { return !chosen || chosen.indexOf(id) >= 0; });
  };

  Game._raw = function (id) { return raw[id] || null; };
  Game._version = function () { return version; };

  // ---- Ready ----------------------------------------------------------------

  var loaded = false;      // every file has been tried
  var isReady = false;     // ready callbacks have run
  var readyFns = [];

  Game._loaded = function () { return loaded; };

  Game.ready = function (fn) {
    if (typeof fn !== "function") { return; }
    if (isReady) { fn(); } else { readyFns.push(fn); }
  };

  function fireReady() {
    var fns = readyFns;
    var errors = [];
    var i;
    if (isReady) { return; }
    isReady = true;
    readyFns = [];
    for (i = 0; i < fns.length; i++) {
      try { fns[i](); } catch (error) { errors.push(error); }
    }
    // One callback failing must not stop the others, but it must not be
    // swallowed either.
    errors.forEach(function (error) {
      if (typeof root.setTimeout === "function") {
        root.setTimeout(function () { throw error; }, 0);
      }
    });
    if (errors.length && typeof root.setTimeout !== "function") { throw errors[0]; }
  }

  // Until engine.js and records.js arrive, the interface still answers, so a
  // page never meets a missing function.
  function engineMissing() {
    var list = problems.length ? " " + problems.join(" ") : "";
    throw new Error("The game engine did not finish loading." + list);
  }

  Game.newRun = engineMissing;
  Game.records = function () {
    return {
      persistent: false, careers: 0, bestLegacy: 0, longestSeasons: 0, highestRank: null,
      endingsFound: 0, endingsTotal: 0, endings: [], lastOrigin: null, origins: {}
    };
  };
  Game.packInfo = function (id) {
    var manifest = raw[id] && raw[id].manifest;
    return {
      id: id,
      title: manifest && typeof manifest.title === "string" ? manifest.title : "",
      words: manifest && isPlain(manifest.words) ? clean(manifest.words, "words") : {}
    };
  };

  // The packInfo of an installed pack whose files this page did not load
  // (14.23): the words content/packs.js gives for it, and loaded false.
  Game._unloadedInfo = function (id) {
    var about = listed[id] || {};
    var words = {};
    ["pitch", "run", "runs"].forEach(function (key) { if (about[key]) { words[key] = about[key]; } });
    return { id: id, title: about.title || "", words: words, ledger: null, sounds: null, flavor: null, art: { title: null }, loaded: false };
  };
  Game._isUnloaded = function (id) {
    return installed.indexOf(id) >= 0 && !!chosen && chosen.indexOf(id) < 0;
  };

  // ---- The loader -----------------------------------------------------------
  // Files load one at a time, in order: the engine, lang/index.js and the
  // string tables, content/packs.js, then for each pack its index.js and
  // every file the index lists.
  //
  // options.load(path, done) loads one file by its path from the repository
  // root and calls done(error). The browser version adds a script tag. The
  // Node tools pass their own.

  var booted = false;

  function safeName(name) {
    return typeof name === "string" && name !== "" && name.charAt(0) !== "/" &&
      name.indexOf("..") < 0 && name.indexOf(":") < 0 && name.indexOf("\\") < 0;
  }

  // Every file the loader has loaded, in order (DESIGN.md 14.19: the service
  // worker caches exactly these, with the page's own files).
  var loadedFiles = [];

  // The repository paths of registry.js and every file it loaded, in load
  // order: the engine, the string tables, content/packs.js, then each pack's
  // index.js and files.
  Game.fileList = function () {
    return ["js/engine/registry.js"].concat(loadedFiles);
  };

  Game._boot = function (options) {
    var load = options.load;
    var queue = [];
    var running = false;
    var langWant = null;
    var i;

    if (booted) { return; }
    booted = true;

    for (i = 0; i < ENGINE_FILES.length; i++) {
      queue.push({ path: ENGINE_DIR + ENGINE_FILES[i], kind: "engine" });
    }
    if (options.lang !== false) {
      queue.push({ path: LANG_INDEX, kind: "langs" });
    }
    if (options.content !== false) {
      queue.push({ path: options.packsFile || PACKS_FILE, kind: "packs" });
    }

    function after(item, ok) {
      var next = [];
      var pack, files, j, want, langCodes;
      if (item.kind === "langs") {
        // English, which every other language falls back to, then the one
        // the page picks (options.lang(codes), DESIGN.md 14.24), or every
        // listed language when nothing picks (the Node tools).
        langCodes = Game._languageCodes ? Game._languageCodes() : [];
        if (typeof options.lang === "function") {
          try { want = options.lang(langCodes.slice()); } catch (error) { want = null; }
          langWant = typeof want === "string" ? want : null;
          langCodes = langCodes.filter(function (code) { return code === "en" || code === want; });
        }
        for (j = 0; j < langCodes.length; j++) {
          next.push({ path: LANG_DIR + langCodes[j] + ".js", kind: "lang", code: langCodes[j] });
        }
      } else if (item.kind === "packs") {
        if (ok && !installed.length) {
          problem(item.path + " did not list any pack. It should call Game.packs([\"...\"]).");
        }
        // The page may load one pack only (14.23): options.pack(installed)
        // names it. An id that is not installed falls back to the first.
        if (typeof options.pack === "function" && installed.length) {
          try { want = options.pack(installed.slice()); } catch (error) { want = null; }
          chosen = [typeof want === "string" && installed.indexOf(want) >= 0 ? want : installed[0]];
        }
        for (j = 0; j < installed.length; j++) {
          if (chosen && chosen.indexOf(installed[j]) < 0) { continue; }
          next.push({ path: CONTENT_DIR + installed[j] + "/index.js", kind: "index", pack: installed[j] });
        }
      } else if (item.kind === "index") {
        pack = raw[item.pack];
        files = pack && pack.files;
        if (ok && !files) {
          problem(item.path + " did not list any files. It should call Game.pack(\"" + item.pack + "\").files([...]).");
        }
        for (j = 0; files && j < files.length; j++) {
          if (safeName(files[j])) {
            next.push({ path: CONTENT_DIR + item.pack + "/" + files[j], kind: "content", pack: item.pack });
          } else {
            problem(item.path + ": \"" + files[j] + "\" is not a file inside the pack folder and was skipped.");
          }
        }
      }
      if (next.length) { queue = next.concat(queue); }
    }

    function finish() {
      var j;
      loadingFile = null;
      loaded = true;
      // Read every loaded pack now, so Game.problems() is complete before
      // anything starts a run.
      for (j = 0; j < installed.length; j++) {
        if (chosen && chosen.indexOf(installed[j]) < 0) { continue; }
        try {
          if (Game.compile) { Game.compile.get(installed[j]); }
        } catch (error) {
          problem("[" + installed[j] + "] the pack could not be read: " + (error && error.message ? error.message : error));
        }
      }
      // The page's language (14.24), once its table has loaded.
      if (typeof options.lang === "function" && Game.lang && langWant) { Game.lang(langWant); }
      if (typeof options.done === "function") { options.done(fireReady); } else { fireReady(); }
    }

    // A loop instead of recursion, so a loader that answers at once (Node)
    // does not build a deep stack.
    function step() {
      var item, answered, waiting;
      if (running) { return; }
      running = true;
      for (;;) {
        if (!queue.length) { running = false; finish(); return; }
        item = queue.shift();
        answered = false;
        waiting = false;
        loadingFile = item.path;
        /* eslint-disable no-loop-func */
        (function (current) {
          var called = false;
          try {
            load(current.path, function (error) {
              if (called) { return; }
              called = true;
              if (error) {
                problem(current.path + " could not be loaded" + (typeof error === "string" && error ? ": " + error : "."));
              } else {
                loadedFiles.push(current.path);
              }
              loadingFile = null;
              after(current, !error);
              answered = true;
              if (waiting) { running = false; step(); }
            });
          } catch (error) {
            if (!called) {
              called = true;
              problem(current.path + " could not be loaded: " + (error && error.message ? error.message : error));
              loadingFile = null;
              after(current, false);
              answered = true;
            }
          }
        })(item);
        if (!answered) { waiting = true; return; }
      }
    }

    step();
  };

  Game._loadingFile = function () { return loadingFile; };

  // ---- The page -------------------------------------------------------------

  function findRoot(doc) {
    var src = "";
    var scripts, i, cut, at;
    if (doc.currentScript && doc.currentScript.src) {
      src = doc.currentScript.src;
    } else {
      scripts = doc.getElementsByTagName("script");
      for (i = 0; i < scripts.length; i++) {
        if (/js\/engine\/registry\.js([?#]|$)/.test(scripts[i].src || "")) { src = scripts[i].src; }
      }
    }
    cut = src.replace(/[?#].*$/, "");
    at = cut.lastIndexOf("js/engine/registry.js");
    return at >= 0 ? cut.slice(0, at) : "";
  }

  function bootInPage(doc) {
    var base = findRoot(doc);
    var tag = null;   // the script tag of the file that is loading

    // A content file with a mistake in it still fires "load". The error
    // itself arrives here, and is filed under the file that was loading.
    function onError(event) {
      var file = loadingFile;
      var name, hidden;
      if (!file || !event || !event.message) { return; }
      // Somebody else's error: another script on the page was running.
      if (doc.currentScript && tag && doc.currentScript !== tag) { return; }
      name = String(event.filename || "");
      if (name && name.slice(-file.length) !== file) { return; }
      // A page opened from disk counts every other file as a different
      // origin, so the browser hides the message, the file, and the line.
      hidden = /^script error\.?$/i.test(String(event.message).trim()) || (!name && !event.lineno);
      if (hidden) {
        problem(file + " has a mistake that stopped it from running. The browser hides the details for a page opened from disk. Run node tools/smoke.js to see the message and the line.");
      } else {
        problem(file + ": " + event.message + (event.lineno ? " (line " + event.lineno + ")" : ""));
      }
    }

    if (typeof root.addEventListener === "function") { root.addEventListener("error", onError); }

    // A page that sets window.GameBoot = { pack: function (installed) { return id; } }
    // before this file loads gets only that pack's files (14.23); with
    // lang: function (codes) { return code; } it gets English and that
    // language's table, and starts in that language (14.24).
    var boot = root.GameBoot && typeof root.GameBoot === "object" ? root.GameBoot : null;

    Game._boot({
      pack: boot && typeof boot.pack === "function" ? boot.pack : null,
      lang: boot && typeof boot.lang === "function" ? boot.lang : null,
      load: function (path, done) {
        tag = doc.createElement("script");
        tag.src = base + path;
        tag.async = false;
        tag.charset = "utf-8";
        tag.onload = function () { done(null); };
        tag.onerror = function () { done("the file is missing or the browser refused it"); };
        (doc.head || doc.documentElement).appendChild(tag);
      },
      done: function (fire) {
        if (typeof root.removeEventListener === "function") { root.removeEventListener("error", onError); }
        // Callbacks expect a page they can draw on.
        if (doc.readyState === "loading" && typeof doc.addEventListener === "function") {
          doc.addEventListener("DOMContentLoaded", function () { fire(); });
        } else {
          fire();
        }
      }
    });
  }

  if (root.document && typeof root.document.createElement === "function") {
    bootInPage(root.document);
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
