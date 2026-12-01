/*
 * text-checks.js
 *
 * Checks on text the player reads, shared by the game, the tools, and the
 * card generator so all three agree. The game loads it as an engine file
 * (Game.text); Node tools require it (tools/lib/text-checks.js passes it on).
 *
 *   faults(text, sentence)
 *     The names of what is wrong with filled text, or []. With sentence true
 *     it also wants a capital first letter and punctuation at the end, which
 *     card text, result lines, notes, blurbs, and endings need and choice
 *     labels do not.
 *
 *   flavor(written, rewrite, options)
 *     Checks a reworded card text against the written one (DESIGN.md 14.17).
 *     Returns { ok, reasons }. options, all optional:
 *       limit     the most characters the card's text may have (default 240)
 *       names     the names filled into the written text, exactly as filled
 *       denylist  more words and phrases the rewrite may not use
 *       known     every name the pack has (its cast): one of them in the
 *                 rewrite that the written text does not have is a new name,
 *                 even where it starts a sentence
 *     Game.flavorCheck (compile.js) fills these in from a view's card and the
 *     pack.
 */
(function (root) {
  "use strict";

  // ---- Faults in filled text -------------------------------------------------------

  // Letters and digits, accented Latin letters among them, so "Mar\u00eda
  // Alvarado" is one word and then another, not "a Alvarado". \b and \w in
  // JavaScript see only ASCII, so the rules below spell their edges out: BEFORE
  // is the start of the text or a character that is not a letter or digit
  // (it is part of the match and is stepped over), AFTER looks ahead for the
  // same.
  var ALNUM = "A-Za-z0-9\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u024f";
  var BEFORE = "(?:^|[^" + ALNUM + "])";
  var AFTER = "(?![" + ALNUM + "])";
  function rule(source, flags) { return new RegExp(source, flags); }

  // The third entry, when there is one, says which matches are fine ("a unit",
  // "an hour"). Each match is judged on its own, so a fine one does not hide a
  // fault elsewhere in the text.
  var ANY = [
    [/[{}]/, "a { or } that was not filled in"],
    [/\[\[|\]\]/, "a [[ or ]] that was not resolved"],
    [/\[object Object\]/, "an object where text belongs"],
    [rule(BEFORE + "(undefined|null|NaN)" + AFTER), "undefined, null, or NaN"],
    [/\u2014/, "an em dash"],
    [/\S {2,}\S/, "a double space"],
    [/ [,.;:!?]/, "a space before punctuation"],
    [rule(BEFORE + "([" + ALNUM + "]+) \\1" + AFTER, "gi"), "a doubled word", /^(had had|that that|very very|no no|knock knock|go go)$/i],
    [rule(BEFORE + "(a [aeiou][" + ALNUM + "]+|an [bcdfgjklmnpqrstvwxz][" + ALNUM + "]+)", "gi"), "\"a\" before a vowel or \"an\" before a consonant",
      /^(a u[bcdfgjklmnpqrstvwxz][aeiouy]|a (one|once|eu|ewe)|an (hour|honest|honor|honour|heir))/i],
    [rule(BEFORE + "(he|she)\\/(she|he)" + AFTER, "i"), "a he/she slip"],
    [rule(BEFORE + "(her himself|his herself|him herself)" + AFTER, "i"), "mixed pronouns"]
  ];

  var SENTENCE = [
    [/^["'\u201c\u2018]?[a-z\u00df-\u00f6\u00f8-\u00ff]/, "a lowercase first letter"],
    [/[A-Za-z0-9]$/, "no punctuation at the end"]
  ];

  // A match without the character before it that BEFORE stepped over.
  function stripped(found) {
    return found.replace(new RegExp("^[^" + ALNUM + "]"), "");
  }

  function faults(text, sentence) {
    if (typeof text !== "string") { return ["something that is not text"]; }
    return ANY.concat(sentence ? SENTENCE : []).filter(function (rule) {
      return rule[2] ? (text.match(rule[0]) || []).some(function (found) { return !rule[2].test(stripped(found)); }) : rule[0].test(text);
    }).map(function (rule) { return rule[1]; });
  }

  // ---- Denylists, matched without accents ------------------------------------------

  // The text with each accented letter as its plain letter ("Guzm\u00e1n" reads
  // "Guzman"), one character for one, so an index into the folded text is an
  // index into the text. A denylist entry matches with or without its accents.
  function fold(text) {
    return String(text).replace(/[^\u0000-\u007f]/g, function (c) {
      var plain = typeof c.normalize === "function" ? c.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : c;
      return plain.length === 1 ? plain : c;
    });
  }

  // ---- Reworded card text (DESIGN.md 14.17) ---------------------------------------

  var CARD_LIMIT = 240;

  // Words and phrases a small model leaves behind that never belong on a card:
  // talk about itself or the task, a few words no period piece uses, and two
  // words small models overuse. Kept short so ordinary dialogue ("I can't",
  // "here's the deal") passes. A pack's flavor denylist adds to these.
  var DENYLIST = [
    "as an ai", "language model", "chatbot", "rewrite", "rewritten", "reworded", "rephrased", "paraphrase",
    "original text", "internet", "online", "email", "e-mail", "smartphone", "cell phone", "selfie", "delve", "tapestry"
  ];

  // Number words a rewrite has to keep. "one" is left out: it is as often a
  // pronoun ("the one who talked") as a number.
  var NUMBER_WORDS = ["two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
    "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "thirty", "forty",
    "fifty", "sixty", "seventy", "eighty", "ninety", "hundred", "thousand", "million", "dozen"];
  var NUMBER_WORD = new RegExp("\\b(" + NUMBER_WORDS.join("|") + ")\\b", "gi");
  var DIGITS = /\d+(?:[.,:]\d+)*/g;

  var LETTER = "A-Za-z\u00c0-\u024f";
  var WORD = new RegExp("[" + LETTER + "][" + LETTER + "0-9'\u2019-]*", "g");
  var UPPER = /^[A-Z\u00c0-\u00de]/;
  var LEADING_ARTICLE = /^(The|A|An)$/;
  var SELF = /^I(['\u2019](m|ll|ve|d))?$/;
  // What may come before a word that starts a sentence: the start of the text,
  // or the end of a sentence, each with any opening quotes or brackets; or an
  // opening quote mark, where speech starts.
  var STARTS = /(^|[.!?]["'\u201d\u2019)\]]*\s+)["'\u201c\u2018(\[]*$|(^|\s)["\u201c\u2018]$/;
  // Plain English: printable ASCII and the curly quotes, apostrophes, and
  // ellipsis a writer types. A character the written text already has (an
  // accent in a name) is fine too.
  var PLAIN = /[ -~\u2018\u2019\u201c\u201d\u2026]/;

  // "Sal's" counts as "Sal".
  function bare(word) {
    return word.replace(/['\u2019]s$/, "").replace(/['\u2019-]+$/, "");
  }

  // Every word of a text, with whether it starts a sentence.
  function words(text) {
    var out = [];
    var match;
    WORD.lastIndex = 0;
    while ((match = WORD.exec(text))) {
      out.push({ word: bare(match[0]), start: STARTS.test(text.slice(0, match.index)) });
    }
    return out;
  }

  // The capitalized words a name brings, without a leading article: "the
  // Judge" brings "Judge", "Port Vale" both of its words.
  function nameWords(name) {
    return words(String(name)).map(function (w) { return w.word; }).filter(function (w) {
      return UPPER.test(w) && !LEADING_ARTICLE.test(w) && !SELF.test(w);
    });
  }

  function count(text, re) {
    return (text.match(re) || []).length;
  }

  function flavor(written, rewrite, options) {
    var reasons = [];
    var limit, have, haveLower, keep, named, seen, extra, i;
    options = options || {};
    function add(reason) { if (reasons.indexOf(reason) < 0) { reasons.push(reason); } }

    if (typeof written !== "string" || !written) { return { ok: false, reasons: ["the written text is missing"] }; }
    if (typeof rewrite !== "string" || !rewrite) { return { ok: false, reasons: ["the rewrite is empty"] }; }

    // Length: within the card's limit (or the written length, when the
    // written text itself runs over) and at least half the written length.
    limit = typeof options.limit === "number" && options.limit > 0 ? options.limit : CARD_LIMIT;
    if (written.length > limit) { limit = written.length; }
    if (rewrite.length > limit) { add("it is " + rewrite.length + " characters, over the limit of " + limit); }
    if (rewrite.length < Math.ceil(written.length / 2)) { add("it is " + rewrite.length + " characters, under half the written " + written.length); }

    // One paragraph, no stray space, nothing wrapped around it.
    if (/[\r\n\u2028\u2029]/.test(rewrite)) { add("it is more than one paragraph"); }
    if (/^\s|\s$/.test(rewrite)) { add("it starts or ends with a space"); }
    if (/^["\u201c][^]*["\u201d]$/.test(rewrite) && !/^["\u201c][^]*["\u201d]$/.test(written)) { add("it is wrapped in quotation marks"); }

    // Plain English characters.
    // Line breaks and em dashes have checks of their own.
    for (i = 0; i < rewrite.length; i++) {
      if (!PLAIN.test(rewrite.charAt(i)) && !/[\r\n\u2028\u2029\u2014]/.test(rewrite.charAt(i)) && written.indexOf(rewrite.charAt(i)) < 0) {
        add("it has a character that is not plain English: \"" + rewrite.charAt(i) + "\"");
        break;
      }
    }

    // Quotes closed.
    if (count(rewrite, /"/g) % 2 || count(rewrite, /\u201c/g) !== count(rewrite, /\u201d/g)) { add("a quotation mark is left open"); }

    // The faults every filled text is checked for, em dashes among them.
    faults(rewrite, true).forEach(function (fault) { add("it has " + fault); });

    // Numbers, as digits or words.
    (written.match(DIGITS) || []).forEach(function (number) {
      if (rewrite.indexOf(number) < 0) { add("it drops the number " + number); }
    });
    haveLower = (rewrite.match(NUMBER_WORD) || []).map(function (w) { return w.toLowerCase(); });
    (written.match(NUMBER_WORD) || []).forEach(function (number) {
      if (haveLower.indexOf(number.toLowerCase()) < 0) { add("it drops the number " + number.toLowerCase()); }
    });

    // Names: every name the card filled in, and every capitalized word inside
    // a sentence of the written text, must still be there. A capitalized word
    // inside a sentence of the rewrite must be one of those.
    have = Object.create(null);
    words(rewrite).forEach(function (w) { have[w.word] = true; });
    keep = Object.create(null);
    named = Object.create(null);
    seen = Object.create(null);
    words(written).forEach(function (w) { seen[w.word] = true; });
    // "Mondays" keeps "Monday".
    function within(set, w) { return !!(set[w] || set[w + "s"] || set[w.replace(/s$/, "")]); }
    (Array.isArray(options.names) ? options.names : []).forEach(function (name) {
      if (typeof name !== "string") { return; }
      nameWords(name).forEach(function (w) {
        named[w] = true;
        if (within(seen, w)) { keep[w] = name; }
      });
    });
    words(written).forEach(function (w) {
      if (!w.start && UPPER.test(w.word) && !SELF.test(w.word) && !(w.word in keep)) { keep[w.word] = w.word; }
    });
    Object.keys(keep).forEach(function (w) {
      if (!within(have, w)) { add("it drops the name " + keep[w]); }
    });
    extra = words(rewrite).filter(function (w) {
      return !w.start && UPPER.test(w.word) && !SELF.test(w.word) && !within(seen, w.word) && !within(named, w.word);
    });
    extra.forEach(function (w) { add("it adds the name " + w.word); });
    (Array.isArray(options.known) ? options.known : []).forEach(function (name) {
      if (typeof name !== "string") { return; }
      nameWords(name).forEach(function (w) {
        if (have[w] && !within(seen, w) && !within(named, w)) { add("it adds the name " + w); }
      });
    });

    // The denylists: whole words and phrases, in any case.
    DENYLIST.concat(Array.isArray(options.denylist) ? options.denylist : []).forEach(function (entry) {
      var phrase, re;
      if (typeof entry !== "string" || !entry.trim()) { return; }
      phrase = entry.trim().toLowerCase();
      re = new RegExp("(^|[^" + LETTER + "0-9'\u2019])" + fold(phrase).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['\u2019]") +
        (/[A-Za-z0-9]$/.test(phrase) ? "(?![" + LETTER + "0-9])" : ""), "i");
      if (re.test(fold(rewrite)) && !re.test(fold(written))) { add("it uses \"" + phrase + "\""); }
    });

    return { ok: reasons.length === 0, reasons: reasons };
  }

  var api = { faults: faults, flavor: flavor, nameWords: nameWords, fold: fold, ALNUM: ALNUM, DENYLIST: DENYLIST, CARD_LIMIT: CARD_LIMIT };
  if (typeof module === "object" && module && module.exports) { module.exports = api; }
  if (root && root.Game) { root.Game.text = api; }
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));
