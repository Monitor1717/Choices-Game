/*
 * The screens around the game: title, origin, ending, and the error screen
 * (docs/DESIGN.md 6.1, 6.3, and 15). The career screen is drawn by main.js
 * with meters.js and card.js.
 *
 * `words` carries the pack's own words for a turn and a run ("season" and
 * "career" in the first pack), from Game.packInfo.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});

  // Every word the shell shows comes from the language table (DESIGN.md 14.24).
  function t(key, slots) { return UI.lang.t(key, slots); }
  const dom = UI.dom;

  const NAMES = ["loading", "error", "title", "origin", "career", "ending", "records"];
  let current = "loading";
  let originMeters = null;
  let endingMeters = null;

  /** Show one screen and hide the rest. */
  function show(name) {
    NAMES.forEach(function (n) { dom.show(dom.byId("screen-" + n), n === name); });
    dom.byId("app").setAttribute("data-screen", name);
    current = name;
  }

  // The plurals the pack in play gives for its own words, by the word
  // (words.runs and words.turns, DESIGN.md 14.22): "life" counts as "lives".
  let plurals = {};

  function setPlurals(w) {
    plurals = {};
    if (!w) return;
    [["run", "runs"], ["turn", "turns"]].forEach(function (k) {
      if (typeof w[k[0]] === "string" && w[k[0]] && typeof w[k[1]] === "string" && w[k[1]]) plurals[w[k[0]]] = w[k[1]];
    });
  }

  /** More than one `word`: `given` when there is one, else the pack's, else the word plus "s". */
  function many(word, given) {
    word = String(word || "");
    return (typeof given === "string" && given) || plurals[word] || word + "s";
  }

  function plural(count, word, given) {
    return t("ui.count", { n: count, one: word, many: many(word, given) });
  }

  function fullName(player) {
    const name = (player && player.name) || "";
    const nick = player && player.nick ? "“" + player.nick + "”" : "";
    return [name, nick].filter(Boolean).join(" ");
  }

  function problemItems(problems) {
    return (problems || []).map(function (line) { return dom.el("li", { text: line }); });
  }

  // ---- title ---------------------------------------------------------------

  /**
   * The games installed, when there is more than one: each pack's title, its
   * pitch, and how far the player has got in it. The one in play is pressed.
   */
  const COMPACT_PICKER = 4;

  function packPicker(packs, onPick) {
    const box = dom.byId("pack-picker");
    dom.show(box, packs.length > 1);
    // Four games or more make a compact list (DESIGN.md 14.23): one line a
    // game, the pitch only under the one in play, so New stays in reach.
    dom.byId("pack-list").classList.toggle("is-compact", packs.length >= COMPACT_PICKER);
    // Five or more go two to a row on a short screen (DESIGN.md 14.28).
    dom.byId("pack-list").classList.toggle("is-many", packs.length >= COMPACT_PICKER + 1);
    dom.swap(dom.byId("pack-list"), packs.map(function (p) {
      const button = dom.el("button", {
        class: "pack-choice", type: "button", "data-pack": p.id,
        "aria-pressed": p.current ? "true" : "false"
      }, [
        dom.el("span", { class: "pack-name", text: p.title }),
        p.pitch ? dom.el("span", { class: "pack-pitch", text: p.pitch }) : null,
        dom.el("span", { class: "pack-summary", text: p.summary })
      ].filter(Boolean));
      button.addEventListener("click", function () { if (!p.current && typeof onPick === "function") onPick(p.id); });
      return button;
    }));
  }

  /** options: { gameTitle, packTitle, words, records, problems, saved, packs, onPick } */
  /** Ask before a new career replaces the saved one, or stop asking. */
  function confirmNew(on, words) {
    words = words || { run: "career" };
    dom.setText(dom.byId("btn-start"), on ? t("ui.title.startOver") : t("ui.title.new", { run: words.run }));
    dom.setText(dom.byId("title-confirm"), on ? t("ui.title.confirm", { run: words.run }) : "");
    dom.show(dom.byId("title-confirm"), on);
    dom.byId("btn-start").classList.toggle("is-confirming", on);
  }

  function title(options) {
    const words = options.words;
    const records = options.records;

    // The pack's game title, else its title, else the app's name; the pack's
    // title goes under a game title that differs from it (DESIGN.md 14.20).
    const appName = document.querySelector('meta[name="application-name"]');
    const head = options.gameTitle || options.packTitle || (appName && appName.getAttribute("content")) || "";
    const sub = options.gameTitle && options.packTitle && options.packTitle !== options.gameTitle ? options.packTitle : "";
    dom.setText(dom.byId("game-title"), head);
    // Its longest line in letters, so the heading can fit it on one (screens.css).
    dom.byId("game-title").style.setProperty("--title-ch", String(Math.max(1, String(head).length)));
    dom.setText(dom.byId("game-pack"), sub);
    dom.show(dom.byId("game-pack"), !!sub);
    packPicker(options.packs || [], options.onPick);
    dom.setText(dom.byId("game-tagline"), t("ui.title.tagline", { turn: words.turn, run: words.run }));
    // A saved career comes first. Starting a new one replaces it, so that
    // button asks once before it does (see main.js).
    const saved = options.saved || null;
    const resume = dom.byId("btn-resume");
    const start = dom.byId("btn-start");
    dom.show(resume, !!saved);
    start.classList.toggle("btn-primary", !saved);
    if (saved) {
      const cal = saved.calendar || {};
      dom.setText(dom.byId("btn-resume-label"), t("ui.title.continue"));
      dom.setText(dom.byId("btn-resume-detail"), [
        saved.origin && saved.origin.title,
        saved.rank && saved.rank.title,
        cal.season && cal.year ? t("ui.date.seasonYear", { season: cal.season, year: cal.year }) : ""
      ].filter(Boolean).join("  ·  "));
      resume.setAttribute("aria-label", t("ui.title.continueLabel", { detail: dom.byId("btn-resume-detail").textContent }));
    }
    confirmNew(false, words);
    dom.show(dom.byId("btn-records"), !!records && records.careers > 0);

    const line = dom.byId("title-records");
    if (records && records.careers > 0) {
      dom.setText(line, [
        plural(records.careers, words.run),
        t("ui.move.bestLegacy", { n: records.bestLegacy }),
        t("ui.title.endingsOf", { found: records.endingsFound, total: records.endingsTotal })
      ].join("  ·  "));
      dom.show(line, true);
    } else {
      dom.show(line, false);
    }

    // DESIGN.md 16: the game plays normally without storage and says so once.
    const storage = dom.byId("notice-storage");
    dom.setText(storage, t("ui.title.noStorage"));
    dom.show(storage, !!records && records.persistent === false);

    UI.art.titleScene(dom.byId("title-scene"), options.titleArt || null);

    const problems = options.problems || [];
    dom.show(dom.byId("title-problems"), problems.length > 0);
    dom.setText(dom.byId("title-problems-summary"), t("ui.title.problems", { n: problems.length }));
    dom.swap(dom.byId("title-problems-list"), problemItems(problems));

    show("title");
  }

  // ---- origin --------------------------------------------------------------

  /**
   * A life's name with its nickname in the middle, as the cast names read:
   * "Prospero \u201cDime\u201d Ferrante". From a records life or view.last.
   */
  function lifeName(life) {
    const name = String((life && life.name) || "");
    const nick = life && life.nick ? "\u201c" + life.nick + "\u201d" : "";
    const first = String((life && life.first) || "");
    if (!nick) return name;
    if (first && name.indexOf(first + " ") === 0) return first + " " + nick + name.slice(first.length);
    return [name, nick].filter(Boolean).join(" ");
  }

  /** A title from `{ id, title }`, or a bare id or title. */
  function titleOf(x) {
    return x && typeof x === "object" ? String(x.title || x.id || "") : String(x || "");
  }

  /**
   * "Before you: Ottavia Sabatino, Capo, Alone (Betrayal)." from view.last
   * (DESIGN.md 14.9), or "" when there was no life before.
   */
  function beforeLine(last) {
    if (!last || typeof last !== "object" || !last.name) return "";
    const type = last.type ? typeOne(last.type) : "";
    const ending = titleOf(last.ending).replace(/[.!?]+$/, "");
    const parts = [lifeName(last), titleOf(last.rank), ending ? (type ? t("ui.origin.endingTyped", { ending: ending, type: type }) : ending) : ""];
    return t("ui.origin.before", { who: parts.filter(Boolean).join(t("ui.listComma")) });
  }

  /**
   * "Heir to Ottavia Sabatino, Capo." when this run is the heir of view.last
   * (view.heir, DESIGN.md 14.11), or "" when there is no last life.
   */
  function heirLine(last) {
    if (!last || typeof last !== "object" || !last.name) return "";
    return t("ui.origin.heir", { who: [lifeName(last), titleOf(last.rank)].filter(Boolean).join(t("ui.listComma")) });
  }

  /** Who you are this time. `view` is in phase "origin". */
  function origin(view, words) {
    const o = view.origin || {};
    const before = view.heir === true ? heirLine(view.last) || beforeLine(view.last) : beforeLine(view.last);
    dom.setText(dom.byId("origin-before"), before);
    dom.show(dom.byId("origin-before"), !!before);
    UI.art.portrait(dom.byId("origin-art"), o.art || null);
    UI.art.describe(dom.byId("origin-art"), o.art || null);
    dom.setText(dom.byId("origin-title"), o.title || "");
    originName(view, "");
    if (!originMeters) originMeters = UI.meters.create(dom.byId("origin-meters"));
    originMeters.render(view.meters);
    originMeters.clearMarks();
    dom.setText(dom.byId("btn-begin"), t("ui.origin.begin"));
    show("origin");
    dom.byId("screen-origin").querySelector(".origin-scroll").scrollTop = 0;
  }

  /**
   * The parts of the origin screen that follow the name: who you are, the
   * blurb (which can use the name), and the name field. `error` is a message
   * to show under the field, or "".
   */
  function originName(view, error) {
    const o = view.origin || {};
    dom.setText(dom.byId("origin-who"), [
      fullName(view.player),
      view.calendar ? t("ui.status.age", { age: view.calendar.age }) : "",
      view.rank ? view.rank.title : ""
    ].filter(Boolean).join("  ·  "));
    dom.setText(dom.byId("origin-blurb"), o.blurb || "");
    const input = dom.byId("origin-name-input");
    if (!error) input.value = (view.player && view.player.name) || "";
    input.setAttribute("aria-invalid", error ? "true" : "false");
    dom.setText(dom.byId("origin-name-error"), error || "");
    dom.show(dom.byId("origin-name-error"), !!error);
  }

  // ---- ending --------------------------------------------------------------

  // DESIGN.md 14.21: the three ending types keep their ids (death, arrest,
  // betrayal) in data, sound, and art, but a pack may name them for display
  // in words.endingTypes: { death: { one: "Downfall", many: "downfalls" }, ... }.
  const TYPE_DEFAULTS = {};
  ["death", "arrest", "betrayal"].forEach(function (id) {
    Object.defineProperty(TYPE_DEFAULTS, id, {
      enumerable: true,
      get: function () { return { one: t("ui.type." + id + ".one"), many: t("ui.type." + id + ".many") }; }
    });
  });
  let typeNames = {};

  /** Take the pack's words.endingTypes; anything missing keeps the defaults. */
  function setEndingTypes(map) {
    typeNames = {};
    if (!map || typeof map !== "object") return;
    Object.keys(TYPE_DEFAULTS).forEach(function (id) {
      const t = map[id];
      if (!t || typeof t !== "object") return;
      const one = typeof t.one === "string" ? t.one.trim() : "";
      const many = typeof t.many === "string" ? t.many.trim() : "";
      if (one || many) typeNames[id] = { one: one, many: many };
    });
  }

  /** "Downfall": a type's name for one, capitalized. */
  function typeOne(type) {
    const t = typeNames[type];
    const word = (t && t.one) || (TYPE_DEFAULTS[type] && TYPE_DEFAULTS[type].one) || String(type || "");
    return dom.capital(word);
  }

  /** "downfalls": a type's name in a count of more than one. */
  function typeMany(type) {
    const t = typeNames[type];
    if (t && t.many) return t.many;
    if (t && t.one) return t.one.toLowerCase() + "s";
    return (TYPE_DEFAULTS[type] && TYPE_DEFAULTS[type].many) || String(type || "") + "s";
  }

  /** "1 downfall", "3 downfalls". */
  function typeCount(n, type) {
    return t("ui.count", { n: n, one: typeOne(type).toLowerCase(), many: typeMany(type) });
  }

  /** "a downfall", "an arrest": a type with its article, for How to play. */
  function typeWithArticle(type) {
    if (!typeNames[type]) return t("ui.type." + type + ".a");
    const word = typeOne(type).toLowerCase();
    return t(/^[aeiou]/i.test(word) ? "ui.article.vowel" : "ui.article.consonant", { word: word });
  }

  const RECORD_WORDS = {
    bestLegacy: function (r) { return t("ui.record.bestLegacy", { n: r.bestLegacy }); },
    longestSeasons: function (r, words) { return t("ui.record.longest", { run: words.run, length: plural(r.longestSeasons, words.turn) }); },
    highestRank: function (r) { return t("ui.record.highestRank", { rank: r.highestRank ? r.highestRank.title : "" }); }
  };

  /**
   * A season named inside a sentence ("hasta el verano"): the table's
   * ui.season.inLine.<id>, found from the engine's name in either the language
   * in play or English; any other name is used as it comes.
   */
  const SEASON_IDS = ["spring", "summer", "autumn", "winter"];
  const SEASON_EN = ["Spring", "Summer", "Autumn", "Winter"];
  function seasonInLine(name) {
    const i = SEASON_IDS.findIndex(function (id, n) { return name === t("engine.season." + id) || name === SEASON_EN[n]; });
    return i < 0 ? name : t("ui.season.inLine." + SEASON_IDS[i]);
  }

  /** "The Bake Sale: “Buy the whole table.”": the card and the choice that ended it. */
  function causeOf(cause) {
    return cause.choice ? t("ui.ending.cardChoice", { card: cause.card, choice: cause.choice }) : cause.card;
  }

  function row(label, value) {
    return [dom.el("dt", { text: label }), dom.el("dd", { text: value })];
  }

  /**
   * The ending, the career summary, and the records.
   * `view` is in phase "ended". `records` is Game.records() read after the end.
   */
  function ending(view, records, words) {
    const e = view.ending || {};
    const cal = view.calendar || {};

    UI.art.endingIcon(dom.byId("ending-icon"), e.art || null, e.type);
    UI.art.describe(dom.byId("ending-icon"), e.art || null);
    dom.byId("screen-ending").setAttribute("data-type", e.type || "");
    dom.setText(dom.byId("ending-type"), e.type ? typeOne(e.type) : t("ui.ending.theEnd"));
    dom.setText(dom.byId("ending-title"), e.title || "");

    const tags = [];
    if (e.isNew) tags.push(t("ui.ending.new"));
    if (e.originOnly && view.origin) tags.push(t("ui.ending.originOnly", { origin: view.origin.title }));
    dom.swap(dom.byId("ending-tags"), tags.map(function (x) { return dom.el("li", { class: "tag", text: x }); }));
    dom.show(dom.byId("ending-tags"), tags.length > 0);

    dom.setText(dom.byId("ending-text"), e.text || "");
    dom.setText(dom.byId("ending-epitaph"), e.epitaph || "");
    dom.show(dom.byId("ending-epitaph"), !!e.epitaph);

    drawOpened(e.opened);

    let summary = [];
    summary = summary.concat(row(t("ui.ending.name"), fullName(view.player) || t("ui.ending.nobody")));
    if (view.origin) summary = summary.concat(row(t("ui.ending.origin"), view.origin.title));
    if (view.rank) summary = summary.concat(row(t("ui.ending.rank"), view.rank.title));
    summary = summary.concat(row(t("ui.ending.lasted"),
      plural(view.turn, words.turn) + (cal.season ? t("ui.ending.lastedTo", { season: seasonInLine(cal.season), year: cal.year }) : "") +
      (cal.age !== undefined ? t("ui.ending.lastedAge", { age: cal.age }) : "")));
    summary = summary.concat(row(t("ui.ending.legacy"), String(view.legacy)));
    const drift = e.cause && e.cause.ongoing && typeof e.cause.ongoing === "object" ? e.cause.ongoing : null;
    if (drift && (drift.label || drift.id)) {
      // DESIGN.md 14.16: a running effect took the meter to its end.
      summary = summary.concat(row(t("ui.ending.because"), [
        drift.label || drift.id,
        e.cause.card ? t("ui.ending.from", { card: causeOf(e.cause) }) : "",
        typeof e.cause.ago === "string" ? e.cause.ago : ""
      ].filter(Boolean).join(t("ui.listComma"))));
    } else if (e.cause && e.cause.card) {
      summary = summary.concat(row(t("ui.ending.endedBy"), causeOf(e.cause)));
    }
    dom.swap(dom.byId("ending-summary"), summary);

    if (!endingMeters) endingMeters = UI.meters.create(dom.byId("ending-meters"));
    endingMeters.render(view.meters);
    endingMeters.clearMarks();
    UI.chart.career(dom.byId("ending-chart"), view.history, view.meters, words);

    const lines = [];
    if (records) {
      // On a first career every record is new, which says nothing.
      if (records.careers > 1) {
        (e.newRecords || []).forEach(function (key) {
          if (RECORD_WORDS[key]) lines.push(dom.el("li", { class: "is-new", text: t("ui.record.new", { record: RECORD_WORDS[key](records, words) }) }));
        });
      }
      lines.push(dom.el("li", { text: t("ui.record.endingsFound", { found: records.endingsFound, total: records.endingsTotal }) }));
      lines.push(dom.el("li", { text: t("ui.record.runs", { runs: dom.capital(many(words.run)), n: records.careers, best: records.bestLegacy }) }));
    }
    dom.swap(dom.byId("ending-records"), lines);
    dom.setText(dom.byId("ending-seed"), t("ui.ending.seed", { seed: view.seed }));
    dom.setText(dom.byId("btn-again"), t("ui.title.new", { run: words.run }));

    show("ending");
    dom.byId("ending-scroll").scrollTop = 0;
  }

  /**
   * DESIGN.md 14.13: one line for each origin this life opened, "A new life
   * is open: The Widow.", with its portrait when the engine gives one.
   */
  function openedList(opened) {
    if (!Array.isArray(opened)) return [];
    const seen = {};
    return opened.filter(function (o) {
      if (!o || typeof o !== "object") return false;
      const key = String(o.id || o.title || "");
      if (!key || seen[key]) return false;
      seen[key] = true;
      return true;
    });
  }

  function drawOpened(opened) {
    const list = dom.byId("ending-opened");
    const shown = openedList(opened);
    dom.swap(list, shown.map(function (o) {
      const face = o.art ? dom.el("div", { class: "opened-face", "aria-hidden": "true" }) : null;
      if (face) UI.art.portrait(face, o.art);
      return dom.el("li", { class: "opened" + (face ? " has-face" : "") }, [
        face,
        dom.el("span", { class: "opened-text", text: t("ui.ending.opened.one", { title: o.title || o.id }) })
      ]);
    }));
    dom.show(list, shown.length > 0);
  }

  // ---- error ---------------------------------------------------------------

  /** Shown instead of a blank page (docs/DESIGN.md 14.3). */
  function error(message, problems, canRetry) {
    dom.setText(dom.byId("error-message"), message || t("ui.error.unknown"));
    const list = dom.byId("error-problems");
    dom.swap(list, problemItems(problems));
    dom.show(list, !!(problems && problems.length));
    dom.show(dom.byId("btn-retry"), canRetry !== false);
    show("error");
  }

  // ---- records ------------------------------------------------------------

  /** The records screen (DESIGN.md 6.4 and 15). `records` is Game.records(). */

  /**
   * The endings gallery (DESIGN.md 14.4, Game.endings). A found ending opens
   * to its text and epitaph. Endings not found yet are only counted, by type
   * and by the life that can reach them, never shown by title or text.
   */
  function drawGallery(endings, origins) {
    const head = dom.byId("records-endings-head");
    const list = dom.byId("records-endings");
    const ok = Array.isArray(endings) && endings.length > 0;
    dom.show(head, ok);
    if (!ok) {
      dom.show(list, false);
      dom.clear(list);
      drawToFind([], origins);
      return;
    }
    const found = endings.filter(function (e) { return e && e.found; });
    dom.setText(head, t("ui.records.endingsCount", { found: found.length, total: endings.length }));
    // Found endings as tiles that open to their text, in the pack's order.
    dom.show(list, found.length > 0);
    dom.swap(list, found.map(function (e) {
      const type = e.type ? typeOne(e.type) : t("ui.records.ending");
      const originTitle = e.origin ? ((origins[e.origin] && origins[e.origin].title) || e.origin) : "";
      const icon = dom.el("span", { class: "end-tile-icon", "aria-hidden": "true" });
      UI.art.endingIcon(icon, e.art || null, e.type);
      const body = [dom.el("p", { class: "end-tile-text", text: e.text || "" })];
      if (e.epitaph) body.push(dom.el("p", { class: "end-tile-epitaph", text: e.epitaph }));
      const tile = dom.el("details", { class: "end-tile" }, [
        dom.el("summary", {}, [
          icon,
          dom.el("span", { class: "end-tile-title", text: e.title || e.id }),
          dom.el("span", { class: "end-tile-type", text: [type, originTitle && t("ui.records.onlyOrigin", { origin: originTitle })].filter(Boolean).join("  ·  ") })
        ]),
        dom.el("div", { class: "end-tile-body" }, body)
      ]);
      const item = dom.el("li", {}, [tile]);
      // An open ending takes the full row (a class, not :has, for older browsers).
      tile.addEventListener("toggle", function () { item.classList.toggle("is-open", tile.open); });
      return item;
    }));
    drawToFind(endings.filter(function (e) { return e && !e.found; }), origins);
  }

  /**
   * The endings not found yet, as one short line per life: how many of each
   * type are left. Any life first, then each origin in the pack's order.
   * Never a title or text, the same as a locked tile showed before.
   */
  function drawToFind(locked, origins) {
    const head = dom.byId("records-tofind-head");
    const list = dom.byId("records-tofind");
    const groups = [{ id: "", title: t("ui.records.anyLife"), left: {}, total: 0 }];
    const byId = { "": groups[0] };
    Object.keys(origins).forEach(function (id) {
      byId[id] = { id: id, title: (origins[id] && origins[id].title) || id, left: {}, total: 0 };
      groups.push(byId[id]);
    });
    locked.forEach(function (e) {
      const key = e.origin || "";
      if (!byId[key]) { byId[key] = { id: key, title: key, left: {}, total: 0 }; groups.push(byId[key]); }
      const g = byId[key];
      const type = e.type || "ending";
      g.left[type] = (g.left[type] || 0) + 1;
      g.total += 1;
    });
    const rows = groups.filter(function (g) { return g.total > 0; });
    dom.show(head, rows.length > 0);
    dom.show(list, rows.length > 0);
    dom.setText(head, t("ui.records.toFindCount", { n: locked.length }));
    dom.swap(list, rows.map(function (g) {
      const order = ["death", "arrest", "betrayal"];
      const types = Object.keys(g.left).sort(function (a, b) {
        const ia = order.indexOf(a), ib = order.indexOf(b);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || (a < b ? -1 : a > b ? 1 : 0);
      });
      const counts = types.map(function (type) {
        return typeCount(g.left[type], type);
      }).join(t("ui.listComma"));
      return dom.el("li", { class: "to-find-row" + (g.id ? "" : " is-any") }, [
        dom.el("span", { class: "to-find-who", text: g.title }),
        dom.el("span", { class: "to-find-what", text: counts })
      ]);
    }));
  }

  /**
   * The portrait wall (DESIGN.md 14.9): the last lives, newest first, each
   * with its portrait, name, origin, rank, ending, and Legacy. Hidden when the
   * records have none (a first career, or an engine from before 14.9).
   */
  function drawWall(lives, words) {
    const head = dom.byId("records-wall-head");
    const list = dom.byId("records-wall");
    const shown = Array.isArray(lives) ? lives.filter(function (l) { return l && typeof l === "object"; }).slice(0, 12) : [];
    dom.show(head, shown.length > 0);
    dom.show(list, shown.length > 0);
    dom.setText(head, t("ui.records.wallHead", { runs: many(words.run), n: shown.length }));
    // A family (DESIGN.md 14.11): life i is the heir of life i + 1 when it
    // says so. Every life in a chain gets the family rail, and an heir names
    // the life before it, so the chain reads without color too.
    const family = shown.map(function () { return false; });
    shown.forEach(function (life, i) {
      if (life.heir === true && shown[i + 1]) { family[i] = true; family[i + 1] = true; }
    });
    dom.swap(list, shown.map(function (life, i) {
      const heirOf = life.heir === true && shown[i + 1] ? shown[i + 1] : null;
      const art = dom.el("span", { class: "wall-art", "aria-hidden": "true" });
      UI.art.portrait(art, (life.origin && typeof life.origin === "object" && life.origin.art) || null);
      const type = life.type ? typeOne(life.type) : "";
      const ending = titleOf(life.ending);
      const legacy = Number(life.legacy);
      return dom.el("li", { class: "wall-life" + (life.type ? " is-" + life.type : "") + (family[i] ? " in-family" : "") + (heirOf ? " is-heir" : "") }, [
        dom.el("span", { class: "wall-top" }, [
          art,
          isFinite(legacy) ? dom.el("span", { class: "wall-legacy", text: t("ui.status.legacy", { legacy: legacy }) }) : null
        ]),
        dom.el("span", { class: "wall-name", text: lifeName(life) || t("ui.records.unknown") }),
        dom.el("span", { class: "wall-origin" }, [
          titleOf(life.origin),
          // DESIGN.md 14.14: a life the player picked rather than drew.
          life.chosen === true ? dom.el("span", { class: "wall-chosen", text: t("ui.word.chosen") }) : null
        ]),
        dom.el("span", { class: "wall-rank", text: titleOf(life.rank) +
          // DESIGN.md 14.16: a life that stepped down shows how high it got.
          (life.peak && life.rank && life.peak.id && life.peak.id !== life.rank.id && titleOf(life.peak) ? "  \u00b7  " + t("ui.records.once", { rank: titleOf(life.peak) }) : "") }),
        dom.el("span", { class: "wall-end", text: [ending, type].filter(Boolean).join("  \u00b7  ") }),
        heirOf ? dom.el("span", { class: "wall-heir", text: t("ui.records.heirTo", { who: lifeName(heirOf) || t("ui.records.theOneBefore") }) }) : null
      ]);
    }));
  }

  /**
   * DESIGN.md 14.13: the origins not open yet, as id -> { hint, art }. Read
   * from records.closed [{ id, hint }], else origins[id].open === false, else
   * the ids missing from records.open. Empty for an engine from before.
   */
  function closedOrigins(r, origins) {
    const out = {};
    const text = function (x) { return typeof x === "string" ? x : ""; };
    const add = function (id, c) {
      if (!(id in origins) || out[id]) return;
      const o = origins[id] || {};
      out[id] = { hint: text(c && c.hint) || text(o.hint), art: (c && c.art) || o.art || null };
    };
    if (Array.isArray(r.closed)) {
      r.closed.forEach(function (c) {
        if (c && typeof c === "object" && typeof c.id === "string") add(c.id, c);
        else if (typeof c === "string") add(c, null);
      });
    } else if (Array.isArray(r.open)) {
      Object.keys(origins).forEach(function (id) { if (r.open.indexOf(id) < 0) add(id, null); });
    } else {
      Object.keys(origins).forEach(function (id) { if (origins[id] && origins[id].open === false) add(id, null); });
    }
    // A life already lived is never shown as closed.
    Object.keys(out).forEach(function (id) { if (origins[id] && Number(origins[id].careers) > 0) delete out[id]; });
    return out;
  }

  function recordsScreen(records, words, endings) {
    const r = records || {};
    let summary = [];
    summary = summary.concat(row(dom.capital(many(words.run)), String(r.careers || 0)));
    summary = summary.concat(row(t("ui.records.bestLegacy"), String(r.bestLegacy || 0)));
    summary = summary.concat(row(t("ui.records.longest"), plural(r.longestSeasons || 0, words.turn)));
    summary = summary.concat(row(t("ui.records.highestRank"), r.highestRank && r.highestRank.title ? r.highestRank.title : t("ui.records.noneYet")));
    summary = summary.concat(row(t("ui.records.endingsFound"), t("ui.records.ofTotal", { n: r.endingsFound || 0, total: r.endingsTotal || 0 })));
    dom.swap(dom.byId("records-summary"), summary);

    const origins = r.origins && typeof r.origins === "object" ? r.origins : {};
    const closed = closedOrigins(r, origins);
    const ids = Object.keys(origins);
    const openIds = ids.filter(function (id) { return !closed[id]; });
    const closedIds = ids.filter(function (id) { return !!closed[id]; });
    const lived = ids.filter(function (id) { return origins[id] && origins[id].careers > 0; }).length;
    const livesHead = (words && typeof words.origins === "string" && words.origins) || t("ui.word.origins");
    dom.setText(dom.byId("records-lives-head"), closedIds.length
      ? t("ui.records.livesOpen", { head: livesHead, lived: lived, open: openIds.length, total: ids.length })
      : t("ui.records.livesLived", { head: livesHead, lived: lived, total: ids.length }));
    dom.swap(dom.byId("records-lives"), openIds.map(function (id) {
      const o = origins[id] || {};
      const careers = Number(o.careers) || 0;
      const detail = careers > 0
        ? plural(careers, words.run) + (r.lastOrigin === id ? "  ·  " + t("ui.records.lastPlayed") : "")
        : t("ui.records.notLived");
      return dom.el("li", { class: "life" + (careers > 0 ? "" : " is-unlived") }, [
        dom.el("span", { class: "life-title", text: o.title || id }),
        dom.el("span", { class: "life-best", text: careers > 0 ? t("ui.records.bestLegacyOf", { n: Number(o.bestLegacy) || 0 }) : "" }),
        dom.el("span", { class: "life-detail", text: detail })
      ]);
    }).concat(closedIds.map(function (id) {
      const c = closed[id];
      const face = dom.el("div", { class: "life-face", "aria-hidden": "true" });
      UI.art.silhouette(face, c.art);
      return dom.el("li", { class: "life is-closed" }, [
        face,
        dom.el("span", { class: "life-title", text: t("ui.records.notOpen") }),
        c.hint ? dom.el("span", { class: "life-hint", text: c.hint }) : null
      ]);
    })));

    drawWall(r.lives, words);
    drawGallery(endings, origins);

    show("records");
    dom.byId("records-scroll").scrollTop = 0;
  }

  UI.screens = {
    show: show,
    current: function () { return current; },
    title: title,
    origin: origin,
    originName: originName,
    ending: ending,
    error: error,
    records: recordsScreen,
    confirmNew: confirmNew,
    fullName: fullName,
    plural: plural,
    typeWithArticle: typeWithArticle,
    many: many,
    setPlurals: setPlurals,
    setEndingTypes: setEndingTypes,
    typeOne: typeOne,
    closedOrigins: closedOrigins
  };
})();
