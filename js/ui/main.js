/*
 * The interface's entry point (docs/DESIGN.md 4, 14.4, and 15).
 *
 * It asks the engine for a view and draws it, and it turns input into the two
 * calls that change the game: run.choose(side) and run.next(). No game rule
 * lives here.
 *
 * Choosing is always two steps, so the preview is seen first:
 *   1. Lean: drag the card, press the left or right arrow key, or point at a
 *      button (on a touch screen, tap it). The meters show what would move.
 *   2. Choose: let go of the card past the edge, press the same key again,
 *      or press the button.
 *
 * For testing, the address can carry a seed, an origin, or a pack:
 *   index.html?seed=20261112&origin=nephew
 * They apply to the first career after the page loads.
 */
(function () {
  "use strict";

  const UI = (window.UI = window.UI || {});
  UI.booted = true;

  const dom = UI.dom;
  const screens = UI.screens;

  // The shell's own words for a pack that names none, from the language table.
  const DEFAULT_WORDS = { get turn() { return t("ui.word.turn"); }, get run() { return t("ui.word.run"); } };

  // Short pauses that stop one press from doing two things, such as a double
  // click that would choose on a card nobody has read yet.
  const WAIT = { newCard: 300, result: 250, ending: 800, autoNext: 1300 };

  const query = new URLSearchParams(window.location.search);

  // Every word the shell shows comes from the language table (DESIGN.md 14.24).
  function t(key, slots) { return UI.lang.t(key, slots); }
  // The pack in play (DESIGN.md 14.20): ?pack= forces one; otherwise the last
  // one played, else the first installed. Settled when the engine is ready;
  // until then, the shell's best guess, so the shared settings can be read.
  let packId = UI.shell.choosePack(null, query.get("pack"));
  let firstRunOptions = {};
  if (query.get("seed") !== null && query.get("seed") !== "" && isFinite(Number(query.get("seed")))) {
    firstRunOptions.seed = Number(query.get("seed"));
  }
  if (query.get("origin")) firstRunOptions.origin = query.get("origin");

  // The interface's own small store, per pack: the last name the player typed
  // (DESIGN.md 14.4 lets the UI remember it and offer it again). The settings
  // every pack shares (text size, sound, assists, flavor) are in UI.shell.
  function prefsKey() { return "game.ui." + packId; }

  let words = DEFAULT_WORDS;
  let packInfo = null;      // Game.packInfo(packId), for the Ledger's words
  let run = null;
  let view = null;
  let meters = null;
  let card = null;

  let lean = null;          // "left", "right", or null
  let leanSource = null;    // "drag", "key", "hover", "focus", or "press"
  let leanArmed = false;
  let hoverSide = null;     // the choice button the mouse is resting on
  let leanAtPress;          // what was leaning when a button press began
  let lastSide = "left";
  let previews = {};
  let busy = false;         // true while the card is flying off
  let lockedUntil = 0;
  let autoTimer = null;
  let firstCareer = false;
  let drawnOrigin = null;      // the origin this career drew, before any choosing (DESIGN.md 14.14)
  let chooserPicked = false;
  // DESIGN.md 14.15: the two assists, and the auto-advance timer's state.
  let assists = { advance: false, danger: false };
  let autoDue = 0;          // when the running auto-advance fires, or 0
  let autoLeft = null;      // ms left on a paused auto-advance, or null
  let assistHinted = false; // the first career's assist hint has been shown
  let saved = null;         // what Game.savedRun said when the title was drawn
  let savedDaily = null;    // the same for the daily slot (DESIGN.md 14.25)
  let confirming = false;   // the New career button is asking before it replaces a save
  let introCount = 0;
  // DESIGN.md 14.17: the rewrite asked for the card being dealt.
  let flavorJob = null;     // { view, promise } started as the card is drawn from the deck
  let dealToken = 0;        // bumps whenever a deal waiting on flavor is abandoned
  let dealing = false;      // a card is waiting on its rewrite

  const el = {};

  // ---- small helpers -------------------------------------------------------

  function messageOf(error) {
    return error && error.message ? String(error.message) : String(error);
  }

  /** True when focus is nowhere useful: on the page itself, or on something now hidden. */
  function focusLost() {
    const active = document.activeElement;
    return !active || active === document.body || !!(active.closest && active.closest("[hidden]"));
  }

  function lock(ms) {
    lockedUntil = Date.now() + ms;
  }

  function locked() {
    return busy || Date.now() < lockedUntil;
  }

  function announce(text) {
    // Clearing first makes a screen reader speak the same words twice in a row.
    el.announcer.textContent = "";
    window.setTimeout(function () { el.announcer.textContent = text; }, 30);
  }

  function safeRecords() {
    try {
      const r = Game.records(packId);
      return r && typeof r === "object" ? r : null;
    } catch (e) {
      return null;
    }
  }

  function safeProblems() {
    try {
      const list = Game.problems();
      return Array.isArray(list) ? list.map(String) : [];
    } catch (e) {
      return [];
    }
  }

  function readPrefs() {
    try {
      const raw = window.localStorage.getItem(prefsKey());
      const prefs = raw ? JSON.parse(raw) : null;
      return prefs && typeof prefs === "object" ? prefs : {};
    } catch (e) {
      return {};
    }
  }

  function writePrefs(prefs) {
    try {
      window.localStorage.setItem(prefsKey(), JSON.stringify(prefs));
    } catch (e) {
      // Storage is off or full. The name simply is not remembered.
    }
  }

  function rememberName(name) {
    const prefs = readPrefs();
    if (name) prefs.name = name;
    else delete prefs.name;
    writePrefs(prefs);
  }

  const SCALES = [0.9, 1, 1.15];

  /** Apply the story text size from the interface's own store. */
  function applyTextScale(scale) {
    const value = SCALES.indexOf(scale) >= 0 ? scale : 1;
    document.documentElement.style.setProperty("--text-scale", String(value));
    document.querySelectorAll("#menu [data-scale]").forEach(function (button) {
      button.setAttribute("aria-pressed", Number(button.getAttribute("data-scale")) === value ? "true" : "false");
    });
    return value;
  }

  function setTextScale(scale) {
    const value = applyTextScale(scale);
    UI.shell.set("textScale", value);
    // The card's text may now run past its bottom, or no longer.
    if (card) card.refit();
  }

  // ---- sound (DESIGN.md 14.12) ---------------------------------------------

  function sfx(key, delay) {
    if (UI.sound) UI.sound.play(key, delay);
  }

  function drawSoundControls() {
    if (!UI.sound) return;
    const off = UI.sound.muted();
    const button = dom.byId("btn-sound");
    button.setAttribute("aria-pressed", off ? "true" : "false");
    button.setAttribute("aria-label", t(off ? "ui.sound.unmute" : "ui.sound.mute"));
    button.title = t(off ? "ui.sound.unmuteTitle" : "ui.sound.muteTitle");
    dom.byId("menu-mute").setAttribute("aria-pressed", off ? "true" : "false");
    dom.byId("menu-quiet").setAttribute("aria-pressed", UI.sound.quiet() ? "true" : "false");
  }

  function setSound(muted, quiet) {
    if (!UI.sound) return;
    UI.sound.setMuted(muted);
    UI.sound.setQuiet(quiet);
    UI.shell.set("muted", !!muted);
    UI.shell.set("quiet", !!quiet);
    drawSoundControls();
  }

  function toggleMute() {
    if (!UI.sound) return;
    setSound(!UI.sound.muted(), UI.sound.quiet());
    announce(t(UI.sound.muted() ? "ui.sound.off" : "ui.sound.on"));
  }

  // ---- assists (DESIGN.md 14.15) --------------------------------------------

  /**
   * A word the pack may set (words.<key>), else the shell's: ui.word.<key>.
   * The pack's own words count only when the pack is written in the language
   * in play (DESIGN.md 14.24); otherwise the shell says it in that language.
   */
  function packOrShell(key) {
    const w = speaksWords();
    return typeof w[key] === "string" && w[key].trim() ? w[key].trim() : t("ui.word." + key);
  }

  /** The pack's words when it speaks the language in play, else none. */
  function speaksWords() {
    return UI.lang.speaks(packInfo) ? (packInfo && packInfo.words) || {} : {};
  }

  function assistWord(key) { return packOrShell(key); }

  function drawAssistControls() {
    dom.setText(dom.byId("menu-assists-label"), assistWord("assists"));
    [["menu-assist-advance", "advance", "assistAdvance"], ["menu-assist-danger", "danger", "assistDanger"]].forEach(function (x) {
      const button = dom.byId(x[0]);
      const on = assists[x[1]];
      button.setAttribute("aria-checked", on ? "true" : "false");
      dom.setText(button.querySelector(".switch-text"), assistWord(x[2]));
      dom.setText(button.querySelector(".switch-state"), t(on ? "ui.on" : "ui.off"));
    });
    dom.byId("career-meters").classList.toggle("assist-danger", assists.danger);
  }

  // ---- high contrast (DESIGN.md 14.27) ----------------------------------------

  function drawContrastControl() {
    const button = dom.byId("menu-contrast");
    const on = document.documentElement.getAttribute("data-contrast") === "high";
    button.setAttribute("aria-checked", on ? "true" : "false");
    dom.setText(button.querySelector(".switch-text"), t("ui.menu.highContrast"));
    dom.setText(button.querySelector(".switch-state"), t(on ? "ui.on" : "ui.off"));
  }

  function setContrast(on) {
    UI.shell.set("contrast", on ? "high" : undefined);
    UI.shell.applyContrast();
    drawContrastControl();
  }

  function setAssist(key, on) {
    assists[key] = !!on;
    UI.shell.set("assists", { advance: assists.advance, danger: assists.danger });
    drawAssistControls();
    // Turned off mid-result: nothing moves on by itself any more.
    if (key === "advance" && !on && autoLeft !== null) stopAuto();
    if (key === "advance" && on && view && view.phase === "result" && autoLeft === null && !autoDue) planAuto(view.result || {});
  }

  // ---- phones (DESIGN.md 14.19) ------------------------------------------------

  function phoneWord(key) { return packOrShell(key); }

  /** A short vibration on a phone, only while sound is on (DESIGN.md 14.19). */
  function buzz(pattern) {
    if (!UI.install || (UI.sound && UI.sound.muted())) return;
    UI.install.vibrate(pattern);
  }

  function hasMover() {
    return !!(window.Game && Game.store && typeof Game.store.exportData === "function" && typeof Game.store.importData === "function");
  }

  function moverOpen() {
    return !!el.mover && el.mover.open;
  }

  let moverFrom = null;      // what had focus before the dialog opened
  let moverText = null;      // a file read and waiting for the player's yes

  function drawPhoneWords() {
    dom.setText(dom.byId("turn-phone-text"), phoneWord("turnPhone"));
    dom.setText(dom.byId("btn-move"), phoneWord("moveProgress"));
    dom.setText(dom.byId("menu-move"), phoneWord("moveProgress"));
    dom.setText(dom.byId("mover-title"), phoneWord("moveProgress"));
    dom.setText(dom.byId("mover-note"), phoneWord("moveProgressHint"));
    dom.setText(dom.byId("mover-save"), phoneWord("exportProgress"));
    dom.setText(dom.byId("mover-load"), phoneWord("importProgress"));
    dom.setText(dom.byId("mover-replace"), phoneWord("importYes"));
    dom.setText(dom.byId("mover-keep"), phoneWord("importNo"));
    dom.setText(dom.byId("menu-install"), phoneWord("install"));
    dom.show(dom.byId("btn-move"), hasMover());
    dom.show(dom.byId("menu-move"), hasMover());
    drawInstall();
  }

  /** The menu's install line: a button where the browser offers one, a hint on a phone that cannot. */
  function drawInstall() {
    const i = UI.install;
    const offer = !!i && i.served && !i.installed() && i.canOffer();
    dom.show(dom.byId("menu-install"), offer);
    const hint = dom.byId("menu-install-hint");
    dom.setText(hint, phoneWord("installHint"));
    dom.show(hint, !!i && i.served && !i.installed() && !offer && i.touch());
  }

  /** A refusal as the player reads it: the pack's line for a known code, else the engine's reason. */
  function refusal(result) {
    // Game.store's reason is a code; message is its plain English fallback.
    const code = result && typeof result.reason === "string" ? result.reason : "";
    const key = { other_pack: "importWrongPack", newer_version: "importNewer", unreadable: "importUnreadable" }[code];
    return key ? phoneWord(key) : (result && result.message) || phoneWord("importUnreadable");
  }

  function moverStatus(text, bad) {
    const line = dom.byId("mover-status");
    dom.setText(line, text || "");
    line.classList.toggle("is-bad", !!bad);
    if (text) announce(text);
  }

  function openMover() {
    if (!el.mover || !hasMover() || busy) return;
    const fromMenu = menuOpen();
    if (!fromMenu && dialogOpen()) return;
    if (fromMenu) closeMenu();
    pauseAuto();
    moverFrom = fromMenu ? null : document.activeElement;
    moverText = null;
    dom.show(dom.byId("mover-confirm"), false);
    dom.show(dom.byId("mover-actions"), true);
    moverStatus("");
    if (typeof el.mover.showModal === "function") el.mover.showModal();
    else el.mover.setAttribute("open", "");
    dom.byId("mover-save").focus();
  }

  function closeMover() {
    if (!moverOpen()) return;
    if (typeof el.mover.close === "function") el.mover.close();
    else el.mover.removeAttribute("open");
  }

  function saveProgress() {
    let text;
    try {
      text = Game.store.exportData(packId);
    } catch (error) {
      moverStatus(messageOf(error), true);
      return;
    }
    const day = new Date().toISOString().slice(0, 10);
    const name = (packInfo && typeof packInfo.title === "string" && packInfo.title ? packInfo.title : packId)
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-progress-" + day + ".json";
    try {
      const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
      const a = dom.el("a", { href: url, download: name });
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
      moverStatus(phoneWord("moveSaved"));
    } catch (error) {
      moverStatus(messageOf(error), true);
    }
  }

  /** What a file holds, before anything is replaced. */
  function previewProgress(text) {
    if (typeof Game.store.readData === "function") {
      try { return Game.store.readData(packId, text) || { ok: false }; } catch (error) { return { ok: false, message: messageOf(error) }; }
    }
    try { JSON.parse(text); return { ok: true }; } catch (e) { return { ok: false }; }
  }

  function describeProgress(info) {
    const here = safeRecords() || {};
    const parts = [];
    if (typeof info.careers === "number") parts.push(screens.plural(info.careers, words.run));
    if (typeof info.endingsFound === "number") parts.push(t("ui.move.endingsFound", { n: info.endingsFound }));
    if (typeof info.bestLegacy === "number") parts.push(t("ui.move.bestLegacy", { n: info.bestLegacy }));
    const holds = parts.join(t("ui.listComma"));
    const file = parts.length ? (typeof info.date === "string" && info.date
      ? t("ui.move.fileHoldsDated", { what: holds, date: info.date.slice(0, 10) })
      : t("ui.move.fileHolds", { what: holds })) + " " : "";
    const mine = t("ui.move.deviceHas", { what: screens.plural(Number(here.careers) || 0, words.run) }) + " ";
    return file + mine + phoneWord("importConfirm");
  }

  function readProgressFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      const text = String(reader.result || "");
      const info = previewProgress(text);
      if (!info.ok) {
        moverStatus(refusal(info), true);
        return;
      }
      moverText = text;
      dom.setText(dom.byId("mover-summary"), describeProgress(info));
      dom.show(dom.byId("mover-actions"), false);
      dom.show(dom.byId("mover-confirm"), true);
      moverStatus("");
      dom.byId("mover-keep").focus();
    };
    reader.onerror = function () { moverStatus(phoneWord("importUnreadable"), true); };
    reader.readAsText(file);
  }

  function endConfirm(focusId) {
    moverText = null;
    dom.show(dom.byId("mover-confirm"), false);
    dom.show(dom.byId("mover-actions"), true);
    dom.byId("mover-file").value = "";
    dom.byId(focusId).focus();
  }

  function replaceProgress() {
    if (moverText === null) return;
    let result;
    try {
      result = Game.store.importData(packId, moverText);
    } catch (error) {
      result = { ok: false, message: messageOf(error) };
    }
    endConfirm("mover-load");
    if (result && (result === true || result.ok)) {
      moverStatus(phoneWord("importDone"));
      if (screens.current() === "title") {
        // The title counts careers and offers Records: draw it from the new records.
        const keep = document.activeElement;
        showTitle();
        if (keep && keep.isConnected) keep.focus();
      }
    } else {
      moverStatus(refusal(result), true);
    }
  }

  function wirePhone() {
    el.mover = dom.byId("mover");
    dom.byId("btn-move").addEventListener("click", openMover);
    dom.byId("menu-move").addEventListener("click", openMover);
    dom.byId("mover-close").addEventListener("click", closeMover);
    dom.byId("mover-save").addEventListener("click", saveProgress);
    dom.byId("mover-load").addEventListener("click", function () { dom.byId("mover-file").click(); });
    dom.byId("mover-file").addEventListener("change", function (event) { readProgressFile(event.target.files && event.target.files[0]); });
    dom.byId("mover-replace").addEventListener("click", replaceProgress);
    dom.byId("mover-keep").addEventListener("click", function () { endConfirm("mover-load"); moverStatus(phoneWord("moveKept")); });
    el.mover.addEventListener("close", function () {
      moverText = null;
      if (screens.current() === "career") card.node.focus();
      else if (moverFrom && moverFrom.isConnected && !moverFrom.hidden) moverFrom.focus();
      moverFrom = null;
      resumeAuto();
    });
    dom.byId("menu-install").addEventListener("click", function () {
      if (UI.install) UI.install.offer().then(drawInstall);
    });
    if (UI.install) UI.install.onOffer(drawInstall);
  }

  // ---- flavor text (DESIGN.md 14.17) ------------------------------------------

  /** The menu's Flavor group, drawn from UI.flavor.status(). */
  function drawFlavorControls() {
    if (!UI.flavor || !el.next) return;
    const st = UI.flavor.status();
    const set = st.settings;
    const button = dom.byId("menu-flavor-on");
    button.setAttribute("aria-checked", set.on ? "true" : "false");
    dom.setText(button.querySelector(".switch-state"), t(set.on ? "ui.on" : "ui.off"));
    dom.show(dom.byId("flavor-panel"), set.on);
    if (!set.on) return;
    // No WebGPU at all (most phones, DESIGN.md 14.19): the browser way is not
    // offered, and the local server is the way.
    const webgpu = typeof navigator !== "undefined" && !!navigator.gpu;
    dom.show(dom.byId("flavor-way-browser").closest("label"), webgpu);
    if (!webgpu && set.way === "browser") {
      UI.flavor.set({ way: "server" });
      return;
    }
    dom.byId("flavor-way-browser").checked = set.way === "browser";
    dom.byId("flavor-way-server").checked = set.way === "server";
    dom.show(dom.byId("flavor-browser"), set.way === "browser");
    dom.show(dom.byId("flavor-server"), set.way === "server");

    // In the browser: WebGPU, the model and its size, Download and Remove.
    const select = dom.byId("flavor-model");
    if (select.options.length !== st.models.length) {
      dom.swap(select, st.models.map(function (m) { return dom.el("option", { value: m.id, text: t("ui.flavor.modelOption", { label: m.label, size: t("ui.flavor.size." + m.id) }) }); }));
    }
    select.value = set.model;
    const noGpu = st.webgpu === false;
    dom.setText(dom.byId("flavor-gpu"), noGpu
      ? t("ui.flavor.noBrowserWay", { why: t("ui.flavor.why." + (st.webgpuWhyCode || "none"), { error: st.webgpuError }) })
      : t(st.webgpu === null ? "ui.flavor.checkingGpu" : "ui.flavor.gpuReady"));
    dom.byId("flavor-gpu").classList.toggle("is-bad", noGpu);
    const p = st.progress;
    const working = !!p && !p.failed;
    const download = dom.byId("flavor-download");
    download.disabled = noGpu || working || st.ready;
    dom.setText(download, t(st.ready ? "ui.flavor.loaded" : st.downloaded ? "ui.flavor.load" : "ui.flavor.download"));
    dom.byId("flavor-remove").disabled = working || !(st.downloaded || st.ready);
    const bar = dom.byId("flavor-progress");
    dom.show(bar, working);
    bar.value = working ? Math.max(0, Math.min(1, p.fraction)) : 0;
    let line = "";
    if (p && p.failed) line = t("ui.flavor.failed", { error: p.text });
    else if (working) line = t("ui.flavor.progress", { percent: Math.round(p.fraction * 100), text: p.text || t("ui.flavor.starting") });
    else if (st.ready) line = t("ui.flavor.isLoaded", { model: st.model.label });
    else if (st.downloaded) line = t("ui.flavor.isDownloaded", { model: st.model.label });
    else if (!noGpu) line = t("ui.flavor.notDownloaded", { model: st.model.label, size: t("ui.flavor.size." + st.model.id) });
    dom.setText(dom.byId("flavor-status"), line);

    // A local server: the address, the model, and Test.
    const address = dom.byId("flavor-address");
    if (document.activeElement !== address) address.value = set.server;
    const model = dom.byId("flavor-server-model");
    if (document.activeElement !== model) model.value = set.serverModel;
    const server = dom.byId("flavor-server-status");
    dom.setText(server, st.server ? t("ui.flavor.server." + st.server.code, st.server) : t("ui.flavor.serverHint"));
    server.classList.toggle("is-bad", !!st.server && !st.server.ok && st.server.code !== "asking");
  }

  function wireFlavorControls() {
    if (!UI.flavor) return;
    dom.byId("menu-flavor-on").addEventListener("click", function () {
      const on = !UI.flavor.on();
      UI.flavor.set(on && !navigator.gpu ? { on: true, way: "server" } : { on: on });
      if (UI.flavor.on() && UI.flavor.status().settings.way === "browser") UI.flavor.refresh();
    });
    ["flavor-way-browser", "flavor-way-server"].forEach(function (id) {
      dom.byId(id).addEventListener("change", function (event) {
        UI.flavor.set({ way: event.target.value });
        if (event.target.value === "browser") UI.flavor.refresh();
      });
    });
    dom.byId("flavor-model").addEventListener("change", function (event) {
      UI.flavor.set({ model: event.target.value });
      UI.flavor.refresh();
    });
    dom.byId("flavor-download").addEventListener("click", function () { UI.flavor.download().catch(function () { /* the status line says why */ }); });
    dom.byId("flavor-remove").addEventListener("click", function () { UI.flavor.remove().catch(function () { /* the status line says why */ }); });
    dom.byId("flavor-address").addEventListener("change", function (event) { UI.flavor.set({ server: event.target.value }); });
    dom.byId("flavor-server-model").addEventListener("change", function (event) { UI.flavor.set({ serverModel: event.target.value }); });
    dom.byId("flavor-test").addEventListener("click", function () {
      // Take what is typed even if the field has not been left yet.
      UI.flavor.set({ server: dom.byId("flavor-address").value, serverModel: dom.byId("flavor-server-model").value });
      UI.flavor.testServer();
    });
  }

  /** Ask for the rewrite of a card being dealt, once per view. Null with flavor off. */
  function flavorFor(next) {
    if (!UI.flavor || !UI.flavor.on() || !next || next.phase !== "card" || !next.card) return null;
    if (!flavorJob || flavorJob.view !== next) flavorJob = { view: next, promise: UI.flavor.rewrite(next.card) };
    return flavorJob.promise;
  }

  /** A card waiting on its rewrite will not be shown: the player went elsewhere. */
  function abandonDeal() {
    dealToken += 1;
    flavorJob = null;
    if (dealing) {
      dealing = false;
      busy = false;
      document.body.classList.remove("is-dealing");
    }
  }

  /** O, or the mark: show the written text, or the reworded one again. */
  function swapFlavor() {
    if (!card || !card.isReworded()) return false;
    const now = card.toggleWritten();
    if (now) announce(now);
    return !!now;
  }

  /** The preview as the meters show it: danger marks only with the assist on. */
  function shownMoves(moves) {
    if (!Array.isArray(moves)) return moves;
    if (assists.danger) return moves;
    return moves.map(function (m) {
      if (!m || m.danger === undefined) return m;
      const copy = {};
      Object.keys(m).forEach(function (k) { if (k !== "danger") copy[k] = m[k]; });
      return copy;
    });
  }

  /** About 1.5 s plus 50 ms a word, at most 6 s. */
  function readingMs(result) {
    const text = [result.text || ""].concat(result.notes || [])
      .concat(UI.card.ongoingLines(result, meterNames(), speaksWords()).map(function (l) { return l.text; })).join(" ");
    const words = text.split(/\s+/).filter(Boolean).length;
    return Math.min(6000, 1500 + 50 * words);
  }

  /** A result that waits for the player even with the assist on. */
  function holdsResult(result) {
    if (result.promoted && result.promoted.title) return true;
    if (result.demoted && result.demoted.title) return true;
    if (result.nickname) return true;
    if (result.ends === true || result.lifeline === true) return true;
    const c = view && view.card;
    return !!c && (c.kind === "lifeline" || !!(c.stops && c.stops.title));
  }

  function planAuto(result) {
    if (!assists.advance || holdsResult(result)) return;
    startAuto(readingMs(result));
  }

  function startAuto(ms) {
    stopAuto();
    autoDue = Date.now() + ms;
    autoTimer = window.setTimeout(fireAuto, ms);
    el.next.style.setProperty("--auto-ms", ms + "ms");
    el.next.classList.remove("is-auto", "is-paused");
    void el.next.offsetWidth;   // restart the bar's animation
    el.next.classList.add("is-auto");
    if (dialogOpen()) pauseAuto();
  }

  function fireAuto() {
    autoDue = 0;
    if (dialogOpen()) { autoLeft = 0; el.next.classList.add("is-paused"); return; }
    el.next.classList.remove("is-auto", "is-paused");
    advance(true);
  }

  function stopAuto() {
    window.clearTimeout(autoTimer);
    autoDue = 0;
    autoLeft = null;
    if (el.next) el.next.classList.remove("is-auto", "is-paused");
  }

  /** The menu or the Ledger opened: hold the reading time where it is. */
  function pauseAuto() {
    if (!autoDue) return;
    window.clearTimeout(autoTimer);
    autoLeft = Math.max(0, autoDue - Date.now());
    autoDue = 0;
    el.next.classList.add("is-paused");
  }

  function resumeAuto() {
    if (autoLeft === null || dialogOpen()) return;
    if (!view || view.phase !== "result") { stopAuto(); return; }
    const ms = Math.max(autoLeft, 700);
    autoLeft = null;
    autoDue = Date.now() + ms;
    autoTimer = window.setTimeout(fireAuto, ms);
    el.next.classList.remove("is-paused");
  }

  // Danger before the last result, so only a crossing into danger sounds.
  let dangerBefore = {};

  function noteDanger(list) {
    const now = {};
    (list || []).forEach(function (m) { if (m && m.danger) now[m.id] = true; });
    const crossed = Object.keys(now).some(function (id) { return !dangerBefore[id]; });
    dangerBefore = now;
    return crossed;
  }

  function safeEndings() {
    try {
      const list = typeof Game.endings === "function" ? Game.endings(packId) : null;
      return Array.isArray(list) ? list : null;
    } catch (e) {
      return null;
    }
  }

  function safeSavedDaily() {
    if (!UI.daily.available()) return null;
    try {
      const out = Game.savedRun(packId, { daily: true });
      return out && typeof out === "object" ? out : null;
    } catch (e) {
      return null;
    }
  }

  function safeSaved() {
    try {
      const out = typeof Game.savedRun === "function" ? Game.savedRun(packId) : null;
      return out && typeof out === "object" ? out : null;
    } catch (e) {
      return null;
    }
  }

  function loadWords() {
    let info = null;
    try {
      info = typeof Game.packInfo === "function" ? Game.packInfo(packId) : null;
    } catch (e) {
      info = null;
    }
    packInfo = info;
    if (UI.sound) UI.sound.setTable(info && info.sounds);
    if (el.next) drawAssistControls();
    if (UI.flavor) UI.flavor.configure(packId, info, drawFlavorControls);
    if (el.next) drawFlavorControls();
    if (el.mover) drawPhoneWords();
    // The pack's words only when it is written in the language in play (14.24).
    const w = UI.lang.speaks(info) ? (info && info.words) || {} : {};
    screens.setEndingTypes(w.endingTypes);
    words = {
      turn: typeof w.turn === "string" && w.turn ? w.turn : DEFAULT_WORDS.turn,
      run: typeof w.run === "string" && w.run ? w.run : DEFAULT_WORDS.run,
      // The heading over the origins in Records (DESIGN.md 14.22).
      origins: typeof w.origins === "string" && w.origins.trim() ? w.origins.trim() : t("ui.word.origins")
    };
    if (UI.meters.setTurnWord) UI.meters.setTurnWord(words.turn);
    screens.setPlurals({
      run: words.run, runs: typeof w.run === "string" && w.run ? w.runs : t("ui.word.runs"),
      turn: words.turn, turns: typeof w.turn === "string" && w.turn ? w.turns : t("ui.word.turns")
    });
    drawHelp();
    return info && typeof info.title === "string" ? info.title : "";
  }

  /** The menu's How to play, in the pack's words (DESIGN.md 14.20 and 14.21). */
  function drawHelp() {
    const a = function (type) { return screens.typeWithArticle(type); };
    dom.setText(dom.byId("help-turn"), t("ui.help.turn", { turn: words.turn }));
    dom.setText(dom.byId("help-ends"), t("ui.help.ends", { run: words.run, death: a("death"), arrest: a("arrest"), betrayal: a("betrayal") }));
  }

  function meterNames() {
    const names = {};
    ((view && view.meters) || []).forEach(function (m) { names[m.id] = m.name; });
    return names;
  }

  function fatal(error) {
    stopAuto();
    busy = false;
    run = null;
    view = null;
    const problems = safeProblemsOrNone();
    screens.error(messageOf(error), problems, true);
    dom.byId("error-title").focus();
    if (window.console && console.error) console.error(error);
  }

  function safeProblemsOrNone() {
    return window.Game && typeof Game.problems === "function" ? safeProblems() : [];
  }

  // ---- packs (DESIGN.md 14.20) ------------------------------------------------

  function installedPacks() {
    try {
      const list = typeof Game.packs === "function" ? Game.packs() : null;
      return Array.isArray(list) ? list.slice() : null;
    } catch (e) {
      return null;
    }
  }

  /** The packs the engine loaded, or null from an engine that loads them all. */
  function loadedPacks() {
    try {
      const list = typeof Game.loadedPacks === "function" ? Game.loadedPacks() : null;
      return Array.isArray(list) ? list.slice() : null;
    } catch (e) {
      return null;
    }
  }

  /** Which pack this page plays, now the engine knows what is installed. */
  function settlePack() {
    const list = installedPacks();
    packId = UI.shell.choosePack(list, query.get("pack"));
    // The engine loaded one pack (DESIGN.md 14.23): play that one.
    const loaded = loadedPacks();
    if (loaded && loaded.length && loaded.indexOf(packId) < 0) packId = loaded[0];
    if (!list || list.indexOf(packId) >= 0) UI.shell.rememberPack(packId);
    if (UI.install && packId) UI.install.usePack(packId);
    // The flavor and phone words now come from this pack.
    loadWords();
  }

  function packWord(info, key) {
    const w = (info && info.words) || {};
    return typeof w[key] === "string" && w[key].trim() ? w[key].trim() : "";
  }

  /** The pack's title scene, packInfo.art.title, or null for the shell's skyline. */
  function titleArt() {
    const a = packInfo && packInfo.art && typeof packInfo.art === "object" ? packInfo.art.title : null;
    return a && typeof a === "object" && (a.sprite || a.src) ? a : null;
  }

  /** One line per installed pack for the title's picker, or [] with only one. */
  function packChoices() {
    const list = installedPacks();
    if (!list || list.length < 2) return [];
    return list.map(function (id) {
      let info = null, records = null, saved = null;
      try { info = Game.packInfo(id); } catch (e) { info = null; }
      try { records = Game.records(id); } catch (e) { records = null; }
      // Another pack is not loaded, so ask storage only (DESIGN.md 14.23).
      try {
        saved = typeof Game.hasSavedRun === "function" ? Game.hasSavedRun(id)
          : typeof Game.savedRun === "function" ? Game.savedRun(id) : null;
      } catch (e) { saved = null; }
      const speaks = UI.lang.speaks(info);
      const run = (speaks && packWord(info, "run")) || DEFAULT_WORDS.run;
      const runs = speaks && packWord(info, "run") ? packWord(info, "runs") : t("ui.word.runs");
      const parts = [];
      if (records && records.careers > 0) {
        parts.push(screens.plural(records.careers, run, runs));
        if (typeof records.bestLegacy === "number") parts.push(t("ui.move.bestLegacy", { n: records.bestLegacy }));
      }
      if (saved) parts.push(t("ui.title.inProgress", { run: run }));
      return {
        id: id,
        title: (info && typeof info.title === "string" && info.title) || id,
        pitch: packWord(info, "pitch"),
        summary: parts.length ? parts.join("  \u00b7  ") : t("ui.title.notPlayed"),
        current: id === packId
      };
    });
  }

  /** Play another pack: remember it and open the page on it. */
  function pickPack(id) {
    if (!id || id === packId || locked()) return;
    UI.shell.set("pack", id);
    UI.shell.notePicked(id);
    const url = new URL(window.location.href);
    url.searchParams.delete("pack");
    window.location.replace(url.toString());
  }

  // ---- title ---------------------------------------------------------------

  function showTitle(focusPack) {
    abandonDeal();
    closeLedger();
    if (UI.sound) UI.sound.scene(null);
    const packTitle = loadWords();
    const problems = safeProblems();
    saved = safeSaved();
    confirming = false;
    const gameTitle = packWord(packInfo, "gameTitle");
    if (packTitle || gameTitle) document.title = gameTitle && packTitle && gameTitle !== packTitle ? gameTitle + ": " + packTitle : gameTitle || packTitle;
    screens.title({
      gameTitle: gameTitle, packTitle: packTitle, words: words, records: safeRecords(), problems: problems, saved: saved,
      packs: packChoices(), onPick: pickPack, titleArt: titleArt()
    });
    drawPackLanguage(packTitle || gameTitle);
    drawDailyTitle();
    problems.forEach(function (line) { if (window.console && console.warn) console.warn("[content] " + line); });
    const picked = typeof focusPack === "string" && Array.prototype.find.call(document.querySelectorAll("#pack-list .pack-choice"), function (b) {
      return b.getAttribute("data-pack") === focusPack;
    });
    (picked || (saved ? el.resume : savedDaily ? el.resumeDaily : el.start)).focus();
  }

  // ---- the daily career (DESIGN.md 14.25) ----------------------------------

  /** The title's daily buttons: Continue for a daily in progress, and Daily. */
  function drawDailyTitle() {
    savedDaily = safeSavedDaily();
    // The engine says { daily: { date } }; a plain date is read too.
    const savedDate = savedDaily ? savedDaily.date || (savedDaily.daily && savedDaily.daily.date) || "" : "";
    const today = UI.daily.today();
    const resume = el.resumeDaily;
    dom.show(resume, !!savedDaily);
    if (savedDaily) {
      const cal = savedDaily.calendar || {};
      dom.setText(dom.byId("btn-resume-daily-label"), t("ui.daily.continue", { run: words.run }));
      dom.setText(dom.byId("btn-resume-daily-detail"), [
        // Today's needs no date; one left from an earlier day says which.
        savedDate && savedDate !== today ? UI.daily.longDate(savedDate) : "",
        savedDaily.origin && savedDaily.origin.title,
        cal.season && cal.year ? t("ui.date.seasonYear", { season: cal.season, year: cal.year }) : ""
      ].filter(Boolean).join("  \u00b7  "));
      resume.setAttribute("aria-label", dom.byId("btn-resume-daily-label").textContent + ": " + dom.byId("btn-resume-daily-detail").textContent);
    }
    // Continue comes first; with only a daily saved, that Continue leads.
    resume.classList.toggle("btn-primary", !!savedDaily && !saved);
    if (savedDaily && !saved) el.start.classList.remove("btn-primary");

    // Today's daily, unless today's is the one in progress.
    const daily = el.daily;
    const show = !!today && savedDate !== today;
    dom.show(daily, show);
    if (!show) return;
    const played = UI.daily.playedToday(UI.daily.record(packId));
    dom.setText(dom.byId("btn-daily-label"), t("ui.daily.button", { run: words.run }));
    dom.setText(dom.byId("btn-daily-detail"), played
      ? t("ui.daily.playedDetail", { date: UI.daily.longDate(today), result: UI.daily.resultLine(played, words) })
      : UI.daily.longDate(today));
    daily.setAttribute("aria-label", dom.byId("btn-daily-label").textContent + ": " + dom.byId("btn-daily-detail").textContent);
  }

  function startDaily() {
    if (locked()) return;
    const today = UI.daily.today();
    if (!today) return;
    const before = safeRecords();
    firstCareer = !!before && before.careers === 0;
    introCount = 0;
    assistHinted = false;
    loadWords();
    try {
      // The name is part of the daily: everyone gets the same one.
      run = Game.newRun({ pack: packId, daily: today });
      const first = run.view();
      drawnOrigin = null;
      draw(first);
    } catch (error) {
      fatal(error);
    }
  }

  function continueDaily() {
    if (locked() || !savedDaily) return;
    const before = safeRecords();
    firstCareer = !!before && before.careers === 0;
    introCount = 0;
    assistHinted = false;
    loadWords();
    try {
      run = Game.resumeRun(packId, { daily: true });
      drawnOrigin = null;
      draw(run.view());
    } catch (error) {
      fatal(error);
    }
  }

  function isDaily() {
    return !!view && typeof view.daily === "string" && !!view.daily;
  }

  /** The origin screen's line for a daily career. */
  function drawDailyOrigin() {
    const line = dom.byId("origin-daily");
    const on = isDaily();
    dom.setText(line, on ? t("ui.daily.originLine", { date: UI.daily.longDate(view.daily), run: words.run }) : "");
    dom.show(line, on);
  }

  /** The ending's share line, and the practice tag for a second try. */
  function drawDailyEnding() {
    const box = dom.byId("ending-share");
    const daily = view.ending && view.ending.daily && typeof view.ending.daily === "object" ? view.ending.daily : null;
    const on = isDaily() || !!daily;
    dom.show(box, on);
    dom.setText(dom.byId("ending-share-status"), "");
    if (!on) return;
    const date = (daily && daily.date) || view.daily;
    dom.setText(dom.byId("ending-share-text"), UI.daily.shareLine({
      pack: (packInfo && packInfo.title) || "",
      date: date,
      ending: view.ending && view.ending.title,
      seasons: view.turn,
      rank: view.rank && view.rank.title,
      legacy: view.legacy
    }, words));
    if (daily && daily.practice) {
      const tags = dom.byId("ending-tags");
      tags.appendChild(dom.el("li", { class: "tag", text: t("ui.daily.practice") }));
      dom.show(tags, true);
    }
  }

  function copyShare() {
    const text = dom.byId("ending-share-text").textContent;
    const status = dom.byId("ending-share-status");
    UI.daily.copy(text).then(function (ok) {
      dom.setText(status, t(ok ? "ui.daily.copied" : "ui.daily.copyFailed"));
    });
  }

  // ---- language (DESIGN.md 14.24) ------------------------------------------

  /** A one-line note when the pack's cards are not in the language in play. */
  function drawPackLanguage(title) {
    const note = dom.byId("notice-lang");
    if (!note) return;
    const langs = packInfo && Array.isArray(packInfo.languages) && packInfo.languages.length ? packInfo.languages : ["en"];
    const off = !UI.lang.speaks(packInfo);
    dom.setText(note, off ? t("ui.title.packLanguage", { pack: title || "", language: languageName(langs[0]) }) : "");
    dom.show(note, off);
  }

  /** A language's name in the language in play ("inglés"), else its own name. */
  function languageName(code) {
    const key = "ui.langName." + code;
    const said = t(key);
    return said !== key ? said : UI.lang.nameOf(code);
  }

  /** The Language setting: one button per table, each in its own language. */
  function drawLanguages() {
    const group = dom.byId("menu-lang");
    if (!group) return;
    const list = UI.lang.list();
    const now = UI.lang.code();
    dom.swap(dom.byId("menu-lang-row"), list.map(function (l) {
      const button = dom.el("button", {
        class: "btn", type: "button", lang: l.code, "data-lang": l.code,
        "aria-pressed": l.code === now ? "true" : "false", title: t("ui.menu.languageNote"), text: l.name || l.code
      });
      button.addEventListener("click", function () { setLanguage(l.code); });
      return button;
    }));
    dom.show(group, list.length > 1);
  }

  /** Keep the choice in game.shell and reopen the page in it. */
  function setLanguage(code) {
    if (code === UI.lang.code()) return;
    UI.shell.set("lang", code);
    let url = null;
    try {
      url = new URL(window.location.href);
      // A ?lang= in the address would win over the setting; when the browser
      // keeps nothing, it is the only way the choice survives the reload.
      if ((UI.shell.readJson("game.shell") || {}).lang === code) url.searchParams.delete("lang");
      else url.searchParams.set("lang", code);
    } catch (e) { url = null; }
    if (url && url.href !== window.location.href) window.location.replace(url.href);
    else window.location.reload();
  }

  // ---- a career ------------------------------------------------------------

  let recordsFrom = "title";   // where Back on the records screen goes

  function showRecords(from) {
    if (from !== "career" && locked()) return;
    recordsFrom = from === "career" ? "career" : "title";
    stopConfirming();
    screens.records(safeRecords(), words, safeEndings());
    UI.daily.drawRecords(packId, words);
    UI.commend.drawRecords(packId, packInfo);
    dom.byId("records-title").focus();
  }

  function backFromRecords() {
    if (recordsFrom === "career" && run && view) {
      recordsFrom = "title";
      screens.show("career");
      card.node.focus();
      return;
    }
    backToTitle();
  }

  // ---- the menu during a career -------------------------------------------

  function menuOpen() {
    return !!el.menu && el.menu.open;
  }

  /** The menu, the Ledger, or the chooser is up: the run does not move until it closes. */
  function dialogOpen() {
    return menuOpen() || ledgerOpen() || chooserOpen() || moverOpen();
  }

  function openMenu() {
    if (!el.menu || dialogOpen() || screens.current() !== "career" || busy) return;
    setLean(null);
    const kept = !!safeSaved();
    dom.setText(el.menuNote, t(kept ? "ui.menu.kept" : "ui.menu.notKept", { run: words.run }));
    dom.setText(el.menuTitle, t(kept ? "ui.menu.backToTitle" : "ui.menu.quit", { run: words.run }));
    if (typeof el.menu.showModal === "function") el.menu.showModal();
    else el.menu.setAttribute("open", "");
    pauseAuto();
    el.menuResume.focus();
  }

  function closeMenu() {
    if (!menuOpen()) return;
    if (typeof el.menu.close === "function") el.menu.close();
    else el.menu.removeAttribute("open");
  }

  // ---- the Ledger (DESIGN.md 14.8) ------------------------------------------

  function ledgerOpen() {
    return !!el.ledger && el.ledger.open;
  }

  function hasLedger() {
    return !!view && !!view.ledger && typeof view.ledger === "object";
  }

  /** The footer button: shown when the engine keeps a ledger, with the open count. */
  function drawLedgerButton() {
    const on = hasLedger();
    dom.show(el.ledgerButton, on);
    if (!on) return;
    const n = UI.ledger.openCount(view.ledger);
    dom.setText(el.ledgerBadge, n > 99 ? "99+" : String(n));
    dom.show(el.ledgerBadge, n > 0);
    el.ledgerButton.setAttribute("aria-label", n ? t("ui.ledger.buttonOwed", { n: n }) : t("ui.ledger.title"));
  }

  function openLedger() {
    if (!el.ledger || dialogOpen() || screens.current() !== "career" || busy || !hasLedger()) return;
    setLean(null);
    sfx("sfx.ledger");
    UI.ledger.draw(el.ledgerBody, view, packInfo);
    if (typeof el.ledger.showModal === "function") el.ledger.showModal();
    else el.ledger.setAttribute("open", "");
    pauseAuto();
    el.ledgerBody.scrollTop = 0;
    el.ledgerBody.focus();
  }

  function closeLedger() {
    if (!ledgerOpen()) return;
    if (typeof el.ledger.close === "function") el.ledger.close();
    else el.ledger.removeAttribute("open");
  }

  // ---- choosing your origin (DESIGN.md 14.14) --------------------------------

  function chooserOpen() {
    return !!el.chooser && el.chooser.open;
  }

  /** From the second career on, with two or more lives open, and an engine that takes `chosen`. */
  function canChoose() {
    if (!run || !view || view.phase !== "origin" || firstCareer || isDaily()) return false;
    const records = safeRecords();
    return !!records && records.careers > 0 && UI.chooser.openCount(records) > 1;
  }

  function drawChooseButton() {
    const words = UI.chooser.wordsOf(packInfo);
    dom.setText(el.choose, words.choose);
    dom.show(el.choose, canChoose());
  }

  function openChooser() {
    if (!el.chooser || dialogOpen() || screens.current() !== "origin" || busy || !canChoose()) return;
    const words2 = UI.chooser.wordsOf(packInfo);
    dom.setText(dom.byId("chooser-title"), words2.title);
    dom.show(el.chooserError, false);
    const current = view.origin && view.origin.id;
    el.chooserButtons = UI.chooser.draw(el.chooserList, safeRecords(), { drawn: drawnOrigin, current: current }, words2, words.run);
    el.chooserButtons.forEach(function (button) {
      button.addEventListener("click", function () { pickOrigin(button.getAttribute("data-origin")); });
    });
    chooserPicked = false;
    if (typeof el.chooser.showModal === "function") el.chooser.showModal();
    else el.chooser.setAttribute("open", "");
    el.chooserBody.scrollTop = 0;
    const first = el.chooserButtons.filter(function (b) { return b.classList.contains("is-current"); })[0] || el.chooserButtons[0];
    if (first) {
      first.focus();
      first.scrollIntoView({ block: "nearest" });
    }
  }

  function closeChooser() {
    if (!chooserOpen()) return;
    if (typeof el.chooser.close === "function") el.chooser.close();
    else el.chooser.removeAttribute("open");
  }

  /** Arrow keys, Home, and End move between the lives that can be picked. */
  function chooserKey(event) {
    const buttons = el.chooserButtons || [];
    if (!buttons.length) return;
    const key = event.key;
    let i = buttons.indexOf(document.activeElement);
    if (key === "ArrowDown" || key === "ArrowRight") i = i < 0 ? 0 : Math.min(buttons.length - 1, i + 1);
    else if (key === "ArrowUp" || key === "ArrowLeft") i = i < 0 ? 0 : Math.max(0, i - 1);
    else if (key === "Home") i = 0;
    else if (key === "End") i = buttons.length - 1;
    else return;
    event.preventDefault();
    buttons[i].focus();
    buttons[i].scrollIntoView({ block: "nearest" });
  }

  /** Start the chosen life in place of the one on screen. It counts as no career. */
  function pickOrigin(id) {
    if (!id || !view || view.phase !== "origin") return;
    if (view.origin && id === view.origin.id) { closeChooser(); return; }
    const options = { pack: packId, origin: id, chosen: true };
    const typed = el.nameInput.value.trim();
    const name = typed || readPrefs().name;
    if (typeof name === "string" && name.trim()) options.name = name.trim();
    let next;
    try {
      try {
        next = Game.newRun(options);
      } catch (error) {
        if (!options.name) throw error;
        delete options.name;
        next = Game.newRun(options);
      }
    } catch (error) {
      // A closed origin, or an engine that cannot replace the run: keep the drawn one.
      dom.setText(el.chooserError, messageOf(error));
      dom.show(el.chooserError, true);
      return;
    }
    run = next;
    chooserPicked = true;
    closeChooser();
    sfx("sfx.choose");
    try {
      draw(run.view());
    } catch (error) {
      fatal(error);
    }
  }

  function backToTitle() {
    closeMenu();
    try {
      showTitle();
      const button = dom.byId("btn-records");
      if (!button.hidden) button.focus();
    } catch (error) {
      fatal(error);
    }
  }

  /** The New career button. With a saved career it asks once first. */
  function pressNew() {
    if (locked()) return;
    if (screens.current() === "title" && saved && !confirming) {
      confirming = true;
      screens.confirmNew(true, words);
      announce(dom.byId("title-confirm").textContent);
      return;
    }
    startCareer();
  }

  function stopConfirming() {
    if (!confirming) return;
    confirming = false;
    screens.confirmNew(false, words);
  }

  function continueCareer() {
    if (locked() || !saved) return;
    const before = safeRecords();
    firstCareer = !!before && before.careers === 0;
    introCount = 0;
    assistHinted = false;
    loadWords();
    try {
      run = Game.resumeRun(packId);
      const resumed = run.view();
      drawnOrigin = resumed && resumed.origin && resumed.chosen !== true ? resumed.origin.id : null;
      draw(resumed);
    } catch (error) {
      fatal(error);
    }
  }

  function startCareer() {
    if (locked()) return;
    const options = { pack: packId };
    if (firstRunOptions) {
      if (firstRunOptions.seed !== undefined) options.seed = firstRunOptions.seed;
      if (firstRunOptions.origin) options.origin = firstRunOptions.origin;
      firstRunOptions = null;
    }
    const before = safeRecords();
    firstCareer = !!before && before.careers === 0;
    introCount = 0;
    assistHinted = false;
    loadWords();
    const name = readPrefs().name;
    if (typeof name === "string" && name.trim()) options.name = name.trim();
    try {
      try {
        run = Game.newRun(options);
      } catch (error) {
        // A remembered name the engine will not take should not stop a career.
        if (!options.name) throw error;
        delete options.name;
        rememberName("");
        run = Game.newRun(options);
      }
      const first = run.view();
      drawnOrigin = first && first.origin ? first.origin.id : null;
      draw(first);
    } catch (error) {
      fatal(error);
    }
  }

  // ---- the name, on the origin screen ---------------------------------------

  function canRename() {
    return !!run && typeof run.rename === "function" && !!view && view.phase === "origin" && !isDaily();
  }

  /**
   * Use what is in the name field. An empty field rolls a name. Returns false
   * when the engine refused the name, and shows why under the field.
   */
  function applyName() {
    if (!canRename()) return true;
    const typed = el.nameInput.value.trim();
    const current = (view.player && view.player.name) || "";
    if (typed === current) {
      screens.originName(view, "");
      return true;
    }
    try {
      view = typed ? run.rename(typed) : run.rename();
    } catch (error) {
      screens.originName(view, messageOf(error));
      return false;
    }
    rememberName(typed);
    screens.originName(view, "");
    announce(t("ui.origin.yourName", { name: screens.fullName(view.player) }));
    return true;
  }

  function rollName() {
    if (!canRename()) return;
    try {
      view = run.rename();
    } catch (error) {
      screens.originName(view, messageOf(error));
      return;
    }
    rememberName("");
    screens.originName(view, "");
    announce(t("ui.origin.yourName", { name: screens.fullName(view.player) }));
  }

  function draw(next) {
    view = next;
    stopAuto();
    if (!view || typeof view !== "object") throw new Error("The engine returned no view.");
    if (view.phase === "origin") drawOrigin();
    else if (view.phase === "card") dealCard();
    else if (view.phase === "result") drawResult();
    else if (view.phase === "ended") drawEnding();
    else throw new Error("The engine returned a phase the interface does not know: " + view.phase);
  }

  function drawOrigin() {
    if (UI.sound) UI.sound.scene(null);
    dangerBefore = {};
    (view.meters || []).forEach(function (m) { if (m && m.danger) dangerBefore[m.id] = true; });
    screens.origin(view, words);
    dom.show(dom.byId("origin-name-input").closest(".origin-name"), canRename());
    drawDailyOrigin();
    drawChooseButton();
    lock(WAIT.result);
    dom.byId("origin-title").focus();
  }

  function setChoices(on) {
    dom.show(el.left, on);
    dom.show(el.right, on);
    dom.show(el.next, !on);
  }

  function drawStatus() {
    const cal = view.calendar || {};
    whenText = [cal.season, t("ui.status.year", { year: cal.year }), t("ui.status.age", { age: cal.age }), t("ui.status.yearShort", { year: cal.year })];
    dom.setText(el.when, whenText.slice(0, 3).join("  ·  "));
    el.when.removeAttribute("title");
    dom.setText(el.legacy, t("ui.status.legacy", { legacy: view.legacy }));
    dom.setText(el.who, screens.fullName(view.player));
    drawLedgerButton();
    fitStatus();
  }

  // The rank always shows. The origin follows it only while the name, with
  // any nickname, still fits beside them: the name is what the player made.
  let whenText = null;

  function fitStatus() {
    if (!view) return;
    // The date tightens before it is cut: thinner separators, then "Y1".
    if (whenText && screens.current() === "career") {
      // A phone's 44 px buttons leave less room: then a short season, and
      // last of all no season (the full date stays in the title).
      const year = whenText[3];
      const full = whenText.slice(0, 3);
      const tries = [full.join("  ·  "), full.join(" · "),
        [whenText[0], year, whenText[2]].join(" · "),
        [String(whenText[0]).slice(0, 3), year, whenText[2]].join(" · "),
        [year, whenText[2]].join(" · ")];
      for (let i = 0; i < tries.length; i++) {
        dom.setText(el.when, tries[i]);
        if (el.when.scrollWidth <= el.when.clientWidth + 1) break;
      }
      if (el.when.textContent !== tries[0]) el.when.title = tries[0];
      else el.when.removeAttribute("title");
    }
    const rank = view.rank && view.rank.title;
    const origin = view.origin && view.origin.title;
    dom.setText(el.rank, [rank, origin].filter(Boolean).join("  ·  "));
    if (screens.current() !== "career" || !rank || !origin) return;
    // The rank and origin cut short, or crowding the name: the rank alone.
    if (el.who.scrollWidth > el.who.clientWidth + 1 || el.rank.scrollWidth > el.rank.clientWidth + 1) dom.setText(el.rank, rank);
  }

  // DESIGN.md 6.1: on a first career the intro cards also teach the controls,
  // the preview, and the cost rule.
  function drawHint() {
    let text = "";
    if (firstCareer && view.card && view.card.kind === "intro") {
      introCount += 1;
      if (introCount === 1) {
        text = t(dom.coarsePointer() ? "ui.hint.drag" : "ui.hint.keys");
      } else if (introCount === 2) {
        text = t("ui.hint.marks", { run: words.run });
      } else if (introCount === 3 && !assistHinted) {
        text = assistWord("assistHint");
        assistHinted = true;
      }
    } else if (firstCareer && introCount > 0 && !assistHinted && view.card) {
      // A short intro: the assist hint goes on the first card after it.
      text = assistWord("assistHint");
      assistHinted = true;
    }
    dom.setText(el.hint, text);
    dom.show(el.hint, !!text);
  }

  /**
   * Deal the card in `view`. With flavor on, wait for its rewrite first, at
   * most the pack's maxWait (UI.flavor.rewrite resolves by then, with the
   * written text if nothing better came back). The text that shows first is
   * never swapped for another while the player reads it.
   */
  function dealCard() {
    const job = flavorFor(view);
    if (!job) {
      drawCard(null);
      return;
    }
    const dealt = view;
    const token = ++dealToken;
    dealing = true;
    busy = true;
    // Only a wait that lasts gets a sign of it, so a kept rewrite does not flicker.
    const sign = window.setTimeout(function () { if (token === dealToken) document.body.classList.add("is-dealing"); }, 250);
    job.then(function (r) {
      window.clearTimeout(sign);
      if (token !== dealToken || view !== dealt) return;
      dealing = false;
      busy = false;
      document.body.classList.remove("is-dealing");
      flavorJob = null;
      try {
        drawCard(r && r.reworded ? r : null);
      } catch (error) {
        fatal(error);
      }
    });
  }

  function drawCard(reworded) {
    const data = view.card;
    if (!data) throw new Error("The engine is in phase \"card\" but sent no card.");
    const hadFocus = document.activeElement === el.next || focusLost();
    screens.show("career");
    previews = {};
    meters.render(view.meters);
    meters.drift(view.ongoing);
    meters.clearMarks();
    card.show(data, reworded);
    card.enter();
    if (UI.sound) UI.sound.scene((data.background && data.background.key) || "");
    sfx(data.kind === "lifeline" ? "sfx.lifeline" : data.because ? "sfx.due" : "sfx.deal");
    noteDanger(view.meters);
    dom.setText(el.leftLabel, data.left.label);
    dom.setText(el.rightLabel, data.right.label);
    setChoices(true);
    drawStatus();
    drawHint();
    lean = null;
    leanSource = null;
    leanArmed = false;
    applyLean(false);
    lock(WAIT.newCard);
    announce((data.stops && data.stops.title ? t("ui.card.stops", { title: data.stops.title }) + " " : "") +
      (data.speaker ? data.speaker.name + ". " : "") + (reworded ? reworded.text + " " + t("ui.card.rewordedSpoken") : data.text) +
      " " + t("ui.card.sidesSpoken", { left: sideSpoken("left"), right: sideSpoken("right") }));
    // Keep keyboard and screen reader users on the card, not lost on the page.
    if (hadFocus || focusLost()) card.node.focus();
    // A mouse that is already resting on a button leans the new card at once.
    if (hoverSide) setLean(hoverSide, "hover", false);
  }

  /** A choice in words with what it moves (DESIGN.md 14.27): "Pay him: Heat up, small." */
  function sideSpoken(side) {
    const choice = view && view.card && view.card[side];
    if (!choice) return "";
    const slots = { label: choice.label, moves: UI.meters.describeMoves(shownMoves(previewOf(side)), meterNames()) };
    // A label that already ends a sentence takes no colon after it.
    return t(/[.!?\u2026:;"\u201d\u2019)]$/.test(String(choice.label).trim()) ? "ui.card.sideSpokenEnds" : "ui.card.sideSpoken", slots);
  }

  function drawResult() {
    const result = view.result;
    if (!result) throw new Error("The engine is in phase \"result\" but sent no result.");
    const hadFocus = document.activeElement === el.left || document.activeElement === el.right;
    lean = null;
    leanSource = null;
    leanArmed = false;
    el.left.classList.remove("is-leaning", "is-dimmed", "is-armed");
    el.right.classList.remove("is-leaning", "is-dimmed", "is-armed");
    if (screens.current() !== "career") {
      // A career continued from a save can open on a result: draw its card first.
      if (!view.card) throw new Error("The engine is in phase \"result\" but sent no card.");
      screens.show("career");
      card.show(view.card);
      dom.setText(el.leftLabel, view.card.left.label);
      dom.setText(el.rightLabel, view.card.right.label);
      lastSide = result.side === "right" ? "right" : "left";
    }
    meters.render(view.meters);
    meters.drift(view.ongoing);
    meters.changes(result.changes);
    const demoted = result.demoted && result.demoted.title ? result.demoted : null;
    if (result.promoted && result.promoted.title) sfx("sfx.promote", 0.15);
    else if (demoted) { sfx("sfx.danger", 0.15); buzz([20, 60, 20]); }
    else if (result.nickname) sfx("sfx.nickname", 0.15);
    else if (noteDanger(view.meters)) { sfx("sfx.danger", 0.1); buzz([20, 60, 20]); }
    noteDanger(view.meters);
    // The hint goes first: the card measures its own room when it shows a result.
    dom.show(el.hint, false);
    setChoices(false);
    card.showResult(result, meterNames(), speaksWords());
    drawStatus();
    lock(WAIT.result);
    if (hadFocus) el.next.focus();

    const label = view.card ? view.card[result.side === "right" ? "right" : "left"].label : "";
    const moment = (result.promoted && result.promoted.title ? " " + t("ui.result.promotedSpoken", { title: result.promoted.title }) : "") +
      (demoted ? " " + (demoted.from && demoted.from.title
        ? t("ui.result.demotedFromSpoken", { from: demoted.from.title, title: demoted.title })
        : t("ui.result.demotedSpoken", { title: demoted.title })) : "") +
      (result.nickname ? " " + t("ui.result.nicknameSpoken", { nick: result.nickname }) : "");
    const running = UI.card.ongoingLines(result, meterNames(), speaksWords()).map(function (l) { return l.text; });
    announce(t("ui.result.choseSpoken", { label: label }) + " " + (result.text || "") + " " +
      UI.meters.describeChanges(result.changes, meterNames()) + " " + (result.notes || []).concat(running).join(" ") + moment);

    // DESIGN.md 4: a result line stays up until the player continues.
    // With nothing to read, the game moves on by itself after a beat.
    if (!result.text && !(result.notes && result.notes.length) && !running.length && !moment) {
      autoTimer = window.setTimeout(function () { advance(true); }, WAIT.autoNext);
    } else {
      planAuto(result);
    }
  }

  function drawEnding() {
    closeLedger();
    if (UI.sound) UI.sound.scene(null);
    const type = view.ending && view.ending.type;
    if (type === "death" || type === "arrest" || type === "betrayal") sfx("end." + type);
    const newRecords = view.ending && Array.isArray(view.ending.newRecords) && view.ending.newRecords.length > 0;
    if (newRecords) sfx("sfx.record", 1.4);
    // A life this one opened (DESIGN.md 14.13) gets its own small moment.
    if (view.ending && Array.isArray(view.ending.opened) && view.ending.opened.length) sfx("sfx.nickname", newRecords ? 2.4 : 1.4);
    screens.ending(view, safeRecords(), words);
    drawDailyEnding();
    UI.commend.drawEnding(view, packInfo);
    UI.ledger.looseEnds(dom.byId("ending-loose"), view, packInfo);
    lock(WAIT.ending);
    dom.byId("ending-title").focus();
    // Said once with the focus on the title (DESIGN.md 14.27).
    announce(endingSpoken());
  }

  function endingSpoken() {
    const e = view.ending || {};
    // The name, then the kind of end, the text, and the epitaph (DESIGN.md 14.27).
    const sentence = function (x) { x = String(x || "").trim(); return x && !/[.!?\u2026"\u201d]$/.test(x) ? x + "." : x; };
    const parts = [sentence(e.title), sentence(dom.byId("ending-type").textContent), e.text || "", e.epitaph || ""];
    const met = Array.isArray(e.commendations) ? e.commendations.filter(function (c) { return c && c.title; }) : [];
    if (met.length) {
      parts.push(t("ui.commend.spoken", { head: t("ui.commend.earnedHead", { n: met.length }), list: met.map(function (c) { return c.title; }).join(", ") }));
    }
    (Array.isArray(e.opened) ? e.opened : []).forEach(function (o) {
      if (o && o.title) parts.push(t("ui.ending.opened.one", { title: o.title }));
    });
    return parts.filter(Boolean).join(" ");
  }

  // ---- leaning and choosing ------------------------------------------------

  function previewOf(side) {
    if (!(side in previews)) {
      try {
        const moves = run.preview(side);
        previews[side] = Array.isArray(moves) ? moves : [];
      } catch (e) {
        previews[side] = [];
      }
    }
    return previews[side];
  }

  let buzzedLean = null;     // the lean that last buzzed for a danger mark

  function applyLean(speak) {
    const moves = lean ? shownMoves(previewOf(lean)) : null;
    // A lean that shows a danger mark gives a short buzz, once per lean.
    const marked = !!moves && Array.isArray(moves) && moves.some(function (m) { return m && m.danger; });
    if (marked && buzzedLean !== lean) buzz(20);
    buzzedLean = marked ? lean : null;
    meters.preview(moves);
    card.lean(lean, leanArmed);
    el.left.classList.toggle("is-leaning", lean === "left");
    el.right.classList.toggle("is-leaning", lean === "right");
    el.left.classList.toggle("is-dimmed", lean === "right");
    el.right.classList.toggle("is-dimmed", lean === "left");
    el.left.classList.toggle("is-armed", lean === "left" && leanArmed);
    el.right.classList.toggle("is-armed", lean === "right" && leanArmed);
    if (speak && lean && view && view.card) {
      announce(view.card[lean].label + " " + UI.meters.describeMoves(moves, meterNames()));
    }
  }

  function setLean(side, source, armed) {
    if (!view || view.phase !== "card" || busy) side = null;
    armed = !!side && !!armed;
    if (side === lean && armed === leanArmed) {
      if (side) leanSource = source;
      return;
    }
    const changedSide = side !== lean;
    if (side && changedSide) sfx("sfx.lean");
    lean = side;
    leanSource = side ? source : null;
    leanArmed = armed;
    applyLean(changedSide);
  }

  function choose(side) {
    if (locked() || !run || !view || view.phase !== "card" || dialogOpen()) return;
    let next;
    try {
      next = run.choose(side);
    } catch (error) {
      fatal(error);
      return;
    }
    lastSide = side;
    sfx("sfx.choose");
    buzz(12);
    try {
      draw(next);
    } catch (error) {
      fatal(error);
    }
  }

  /** Move on from the origin screen or a result. `force` skips the short lock. */
  function advance(force) {
    if (busy || !run || !view || dialogOpen()) return;
    if (!force && locked()) return;
    if (view.phase !== "origin" && view.phase !== "result") return;
    if (view.phase === "origin" && !applyName()) {
      el.nameInput.focus();
      return;
    }
    stopAuto();
    const wasResult = view.phase === "result";
    if (view.phase === "origin") sfx("sfx.begin");
    let next;
    try {
      next = run.next();
    } catch (error) {
      fatal(error);
      return;
    }
    // With flavor on, the rewrite starts now, while the old card flies off.
    flavorFor(next);
    const finish = function () {
      busy = false;
      try {
        draw(next);
      } catch (error) {
        fatal(error);
      }
    };
    const wait = wasResult ? card.leave(lastSide) : 0;
    if (wait > 0) {
      busy = true;
      window.setTimeout(finish, wait);
    } else {
      finish();
    }
  }

  // ---- input ---------------------------------------------------------------

  function wireChoice(button) {
    const side = button.getAttribute("data-side");

    // Pointing at a button leans toward it. A finger cannot point without pressing.
    button.addEventListener("pointerenter", function (event) {
      if (event.pointerType === "touch") return;
      hoverSide = side;
      setLean(side, "hover", false);
    });
    button.addEventListener("pointerleave", function (event) {
      if (event.pointerType === "touch") return;
      if (hoverSide === side) hoverSide = null;
      if (lean === side && leanSource === "hover") setLean(null);
    });
    button.addEventListener("pointerdown", function () { leanAtPress = lean; });

    // Reaching a button with the Tab key leans toward it too.
    button.addEventListener("focus", function () {
      let viaKeyboard = false;
      try { viaKeyboard = button.matches(":focus-visible"); } catch (e) { viaKeyboard = false; }
      if (viaKeyboard) setLean(side, "focus", false);
    });
    button.addEventListener("blur", function () {
      if (lean === side && leanSource === "focus") setLean(null);
    });

    // A press chooses only if that side was already leaning, so the preview
    // has been on screen. Otherwise the first press leans.
    button.addEventListener("click", function (event) {
      const was = event.detail === 0 || leanAtPress === undefined ? lean : leanAtPress;
      leanAtPress = undefined;
      if (was === side) choose(side);
      else setLean(side, "press", false);
    });
  }

  function onKey(event) {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    if (ledgerOpen() && (key === "l" || key === "L")) {
      event.preventDefault();
      closeLedger();
      return;
    }
    const target = event.target;
    const typing = !!(target && target.closest && target.closest("input, textarea, select"));
    if ((key === "m" || key === "M") && !typing) {
      event.preventDefault();
      toggleMute();
      return;
    }
    if (dialogOpen()) return;   // the dialog handles its own keys, Escape closes it
    const onControl = !!(target && target.closest && target.closest("button, a, summary, input, textarea, select"));
    const confirm = (key === "Enter" || key === " " || key === "Spacebar") && !onControl;
    const screen = screens.current();

    if (screen === "career" && view && (key === "o" || key === "O") && !typing && card.isReworded()) {
      event.preventDefault();
      swapFlavor();
      return;
    }

    if (screen === "career" && view && (key === "l" || key === "L") && hasLedger()) {
      event.preventDefault();
      openLedger();
      return;
    }

    if (screen === "career" && view) {
      if (view.phase === "card") {
        if (key === "ArrowLeft" || key === "ArrowRight") {
          event.preventDefault();
          const side = key === "ArrowLeft" ? "left" : "right";
          if (lean === side) choose(side);
          else setLean(side, "key", false);
        } else if (confirm && lean) {
          event.preventDefault();
          choose(lean);
        } else if ((key === "Escape" || key === "ArrowDown" || key === "ArrowUp") && lean) {
          event.preventDefault();
          setLean(null);
        } else if (key === "Escape") {
          event.preventDefault();
          openMenu();
        }
      } else if (view.phase === "result") {
        if (key === "ArrowLeft" || key === "ArrowRight" || confirm) {
          event.preventDefault();
          advance(false);
        } else if (key === "Escape") {
          event.preventDefault();
          openMenu();
        }
      }
    } else if (screen === "origin" && confirm) {
      event.preventDefault();
      advance(false);
    } else if (screen === "title" && confirm) {
      event.preventDefault();
      if (saved) continueCareer();
      else if (savedDaily) continueDaily();
      else startCareer();
    } else if (screen === "title" && key === "Escape") {
      stopConfirming();
    } else if (screen === "records" && (confirm || key === "Escape" || key === "Backspace")) {
      event.preventDefault();
      backFromRecords();
    } else if (screen === "ending" && confirm) {
      event.preventDefault();
      startCareer();
    }
  }

  // ---- start ---------------------------------------------------------------

  function boot() {
    ["announcer"].forEach(function (id) { el[id] = dom.byId(id); });
    el.start = dom.byId("btn-start");
    el.nameInput = dom.byId("origin-name-input");
    el.resume = dom.byId("btn-resume");
    el.resumeDaily = dom.byId("btn-resume-daily");
    el.daily = dom.byId("btn-daily");
    el.begin = dom.byId("btn-begin");
    el.again = dom.byId("btn-again");
    el.retry = dom.byId("btn-retry");
    el.next = dom.byId("btn-continue");
    el.left = dom.byId("choice-left");
    el.right = dom.byId("choice-right");
    el.leftLabel = dom.byId("choice-left-label");
    el.rightLabel = dom.byId("choice-right-label");
    el.hint = dom.byId("hint");
    el.when = dom.byId("status-when");
    el.legacy = dom.byId("status-legacy");
    el.who = dom.byId("status-who");
    el.rank = dom.byId("status-rank");

    if (!window.Game || typeof Game.ready !== "function" || typeof Game.newRun !== "function") {
      screens.error("The game engine did not load. index.html expects the file js/engine/registry.js in the folder beside it.", [], false);
      return;
    }

    meters = UI.meters.create(dom.byId("career-meters"));
    card = UI.card.create({
      canDrag: function () { return !!view && view.phase === "card" && !busy; },
      onLean: function (side, armed) { setLean(side, "drag", armed); },
      onChoose: function (side) { lockedUntil = 0; choose(side); },
      onTap: function () { if (view && view.phase === "result") advance(false); },
      onSwap: function (written, text) { announce(text); }
    });

    el.start.addEventListener("click", pressNew);
    el.start.addEventListener("blur", stopConfirming);
    el.resume.addEventListener("click", continueCareer);
    el.resumeDaily.addEventListener("click", continueDaily);
    el.daily.addEventListener("click", startDaily);
    dom.byId("btn-share-copy").addEventListener("click", copyShare);
    dom.byId("btn-records").addEventListener("click", function () { showRecords("title"); });
    dom.byId("btn-roll-name").addEventListener("click", rollName);
    el.nameInput.addEventListener("change", applyName);
    el.nameInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        // The first Enter uses the typed name. Another Enter begins.
        event.preventDefault();
        const current = (view && view.player && view.player.name) || "";
        const changed = el.nameInput.value.trim() !== current;
        if (applyName() && !changed) advance(false);
      } else if (event.key === "Escape") {
        el.nameInput.value = (view && view.player && view.player.name) || "";
        if (view) screens.originName(view, "");
        el.nameInput.blur();
      }
    });
    dom.byId("btn-records-back").addEventListener("click", backFromRecords);
    el.menu = dom.byId("menu");
    el.menuNote = dom.byId("menu-note");
    el.menuTitle = dom.byId("menu-title-btn");
    el.menuResume = dom.byId("menu-resume");
    dom.byId("btn-menu").addEventListener("click", openMenu);
    document.querySelectorAll("#menu [data-scale]").forEach(function (button) {
      button.addEventListener("click", function () { setTextScale(Number(button.getAttribute("data-scale"))); });
    });
    applyTextScale(Number(UI.shell.get("textScale")) || 1);
    el.menuResume.addEventListener("click", function () { closeMenu(); });
    dom.byId("menu-records").addEventListener("click", function () { closeMenu(); showRecords("career"); });
    el.menuTitle.addEventListener("click", backToTitle);
    el.menu.addEventListener("close", function () {
      if (screens.current() === "career") card.node.focus();
      resumeAuto();
    });
    el.choose = dom.byId("btn-choose");
    el.chooser = dom.byId("chooser");
    el.chooserBody = dom.byId("chooser-body");
    el.chooserList = dom.byId("chooser-list");
    el.chooserError = dom.byId("chooser-error");
    el.choose.addEventListener("click", openChooser);
    dom.byId("chooser-close").addEventListener("click", closeChooser);
    el.chooserList.addEventListener("keydown", chooserKey);
    el.chooser.addEventListener("close", function () {
      // After a pick the new reveal takes focus; otherwise back to the button.
      if (!chooserPicked && screens.current() === "origin" && !el.choose.hidden) el.choose.focus();
      chooserPicked = false;
    });
    el.ledger = dom.byId("ledger");
    el.ledgerBody = dom.byId("ledger-body");
    el.ledgerButton = dom.byId("btn-ledger");
    el.ledgerBadge = dom.byId("ledger-badge");
    el.ledgerButton.addEventListener("click", openLedger);
    dom.byId("ledger-close").addEventListener("click", closeLedger);
    el.ledger.addEventListener("close", function () {
      if (screens.current() === "career") card.node.focus();
      resumeAuto();
    });

    if (UI.sound) {
      UI.sound.setMuted(UI.shell.get("muted") === true);
      UI.sound.setQuiet(UI.shell.get("quiet") === true);
    }
    drawSoundControls();
    const keptAssists = UI.shell.get("assists");
    const savedAssists = keptAssists && typeof keptAssists === "object" ? keptAssists : {};
    assists = { advance: savedAssists.advance === true, danger: savedAssists.danger === true };
    drawAssistControls();
    dom.byId("menu-contrast").addEventListener("click", function () { setContrast(document.documentElement.getAttribute("data-contrast") !== "high"); });
    drawContrastControl();
    dom.byId("menu-assist-advance").addEventListener("click", function () { setAssist("advance", !assists.advance); });
    dom.byId("menu-assist-danger").addEventListener("click", function () { setAssist("danger", !assists.danger); });
    wireFlavorControls();
    wirePhone();
    drawPhoneWords();
    dom.byId("btn-sound").addEventListener("click", toggleMute);
    dom.byId("menu-mute").addEventListener("click", toggleMute);
    dom.byId("menu-quiet").addEventListener("click", function () {
      if (UI.sound) setSound(UI.sound.muted(), !UI.sound.quiet());
    });

    el.again.addEventListener("click", startCareer);
    el.begin.addEventListener("click", function () { advance(false); });
    el.next.addEventListener("click", function () { advance(false); });
    el.retry.addEventListener("click", function () {
      try { showTitle(); } catch (error) { fatal(error); }
    });
    wireChoice(el.left);
    wireChoice(el.right);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", fitStatus);

    Game.ready(function () {
      try {
        // The tables are in now: words drawn before this were still keys.
        UI.lang.apply();
        drawLanguages();
        drawSoundControls();
        drawAssistControls();
        drawContrastControl();
        drawPhoneWords();
        settlePack();
        showTitle(UI.shell.takePicked());
      } catch (error) { fatal(error); }
    });
  }

  boot();
})();
