/* Cook page. Plain ES5 on purpose so it runs on old iPads (Safari 16) and
   current browsers alike. No build step, no libraries. */
(function () {
  "use strict";

  var DATA = window.COOKBOOK || { week: [], recipes: [] };
  var app = document.getElementById("app");
  var video = document.getElementById("awake");
  var wakeLock = null;
  var cooking = false;

  /* ---------- helpers ---------- */

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    var k;
    if (attrs) {
      for (k in attrs) {
        if (!attrs.hasOwnProperty(k)) { continue; }
        if (k === "text") { n.textContent = attrs[k]; }
        else if (k === "cls") { n.className = attrs[k]; }
        else if (k.indexOf("on") === 0) { n.addEventListener(k.substring(2), attrs[k], false); }
        else { n.setAttribute(k, attrs[k]); }
      }
    }
    if (kids) {
      for (var i = 0; i < kids.length; i++) {
        if (kids[i] === null || kids[i] === undefined) { continue; }
        n.appendChild(typeof kids[i] === "string" ? document.createTextNode(kids[i]) : kids[i]);
      }
    }
    return n;
  }

  function clear() { while (app.firstChild) { app.removeChild(app.firstChild); } }

  function go(hash) { window.location.hash = hash; }

  function findRecipe(id) {
    for (var i = 0; i < DATA.recipes.length; i++) {
      if (DATA.recipes[i].id === id) { return DATA.recipes[i]; }
    }
    return null;
  }

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function niceDate(key) {
    var p = key.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return days[d.getDay()] + ", " + months[d.getMonth()] + " " + d.getDate();
  }

  function isApple() {
    var ua = navigator.userAgent || "";
    if (/iPad|iPhone|iPod/.test(ua)) { return true; }
    /* iPadOS 13+ says "Macintosh", and Macs use the same sms format, so both count. */
    return /Macintosh/.test(ua);
  }

  function smsLink(recipeName) {
    var body = encodeURIComponent("Change for \"" + recipeName + "\": ");
    /* No phone number on purpose: the person picks who to text. */
    return isApple() ? "sms:&body=" + body : "sms:?body=" + body;
  }

  function list(items, cls) {
    var ul = el("ul", { cls: cls || "dots" });
    for (var i = 0; i < items.length; i++) { ul.appendChild(el("li", { text: items[i] })); }
    return ul;
  }

  function suggestButton(r) {
    return el("a", { cls: "btn btn-ghost", href: smsLink(r.name), text: "Suggest a change" });
  }

  /* ---------- servings ---------- */

  var SCALES = [
    { v: 0.5, label: "½x" },
    { v: 1, label: "1x" },
    { v: 1.5, label: "1½x" },
    { v: 2, label: "2x" }
  ];
  var scale = 1;
  try {
    var saved = parseFloat(window.localStorage.getItem("cookScale"));
    for (var si = 0; si < SCALES.length; si++) { if (SCALES[si].v === saved) { scale = saved; } }
  } catch (e) {}

  function setScale(v) {
    scale = v;
    try { window.localStorage.setItem("cookScale", String(v)); } catch (e) {}
  }

  /* Buttons read as people fed: recipe.serves (default 4) times the scale. */
  function feedsFor(r, v) {
    var n = (r && r.serves ? r.serves : 4) * v;
    return "Feeds " + (Math.round(n) === n ? String(n) : String(Math.round(n * 2) / 2));
  }
  function scaleLabel(r) { return feedsFor(r, scale); }

  var GLYPH = { "¼": 0.25, "½": 0.5, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3, "⅛": 0.125 };
  var FRACS = [[0, ""], [0.125, "⅛"], [0.25, "¼"], [1 / 3, "⅓"], [0.375, "⅜"], [0.5, "½"],
               [0.625, "⅝"], [2 / 3, "⅔"], [0.75, "¾"], [0.875, "⅞"], [1, ""]];
  var PLURAL = { "cup": "cups", "clove": "cloves", "can": "cans", "lime": "limes", "lemon": "lemons",
                 "onion": "onions", "bell pepper": "bell peppers", "tenderloin": "tenderloins",
                 "orange": "oranges", "bay leaf": "bay leaves", "green onion": "green onions",
                 "pork tenderloin": "pork tenderloins", "adult": "adults" };

  function parseNum(t) {
    var m = t.match(/^(\d+(?:\.\d+)?)?([¼½¾⅓⅔⅛])?$/);
    if (!m || (!m[1] && !m[2])) { return null; }
    return (m[1] ? parseFloat(m[1]) : 0) + (m[2] ? GLYPH[m[2]] : 0);
  }

  function fmt(n, step) {
    if (step >= 1) { n = Math.max(1, Math.round(n)); return String(n); }
    if (step === 0.5) { n = Math.max(0.5, Math.round(n * 2) / 2); }
    var whole = Math.floor(n);
    var rest = n - whole;
    var best = FRACS[0];
    for (var i = 1; i < FRACS.length; i++) {
      if (Math.abs(FRACS[i][0] - rest) < Math.abs(best[0] - rest)) { best = FRACS[i]; }
    }
    if (best[0] === 1) { whole += 1; best = FRACS[0]; }
    if (whole === 0 && !best[1]) { return FRACS[1][1]; }
    return (whole ? String(whole) : "") + best[1];
  }

  function fixUnit(unit, n) {
    var u = unit.replace(/^\s+/, "");
    var lead = unit.substring(0, unit.length - u.length);
    var k;
    for (k in PLURAL) {
      if (!PLURAL.hasOwnProperty(k)) { continue; }
      if (u === k || u === PLURAL[k]) { return lead + (n > 1 ? PLURAL[k] : k); }
    }
    return unit;
  }

  function scaleAmount(inner) {
    var m = inner.match(/^(\S+)(?: to (\S+))?(.*)$/);
    if (!m) { return inner; }
    var a = parseNum(m[1]);
    var b = m[2] ? parseNum(m[2]) : null;
    if (a === null || (m[2] && b === null)) { return inner; }
    var unit = m[3];
    var u = unit.replace(/^\s+/, "");
    var step = 0.125;
    if (/^(lb|oz)$/.test(u)) { step = 0.25; }
    else if (/^cloves?$/.test(u) || u === "") { step = 1; }
    else if (!/^(cups?|tbsp|tsp)$/.test(u)) { step = 0.5; }
    var na = a * scale;
    var nb = b !== null ? b * scale : null;
    var big = nb !== null ? nb : na;
    /* Small amounts read better in a smaller spoon. */
    if (u === "tbsp" && big < 1) { na *= 3; if (nb !== null) { nb *= 3; } unit = " tsp"; }
    else if (/^cups?$/.test(u) && big < 0.25) { na *= 16; if (nb !== null) { nb *= 16; } unit = " tbsp"; }
    var out = fmt(na, step);
    var top = na;
    if (nb !== null) { top = nb; out += " to " + fmt(top, step); }
    var shown = parseNum(out.split(" ")[out.split(" ").length - 1]);
    return out + fixUnit(unit, shown === null ? top : shown);
  }

  /* Amounts wrapped in {braces} in recipes.js grow with the servings button. */
  function sc(text) {
    if (!text) { return text; }
    return text.replace(/\{([^}]*)\}/g, function (all, inner) {
      return scale === 1 ? inner : scaleAmount(inner);
    });
  }

  function scaleRow(onChange, r) {
    var row = el("div", { cls: "scales" });
    for (var i = 0; i < SCALES.length; i++) {
      (function (s) {
        row.appendChild(el("button", {
          type: "button",
          cls: "scale" + (s.v === scale ? " on" : ""),
          text: feedsFor(r, s.v),
          onclick: function () { setScale(s.v); onChange(); }
        }));
      })(SCALES[i]);
    }
    return row;
  }

  /* ---------- keep the screen awake ---------- */

  function requestLock() {
    try {
      if (navigator.wakeLock && navigator.wakeLock.request) {
        navigator.wakeLock.request("screen").then(function (lock) {
          wakeLock = lock;
        })["catch"](function () {});
      }
    } catch (e) {}
  }

  function keepAwake() {
    cooking = true;
    requestLock();
    /* Backup for browsers where the wake lock is missing or ignored
       (older iPads, Home Screen apps): a tiny silent looping video. */
    try {
      var p = video.play();
      if (p && p["catch"]) { p["catch"](function () {}); }
    } catch (e) {}
  }

  function letSleep() {
    cooking = false;
    try { video.pause(); } catch (e) {}
    try { if (wakeLock) { wakeLock.release(); } } catch (e) {}
    wakeLock = null;
  }

  document.addEventListener("visibilitychange", function () {
    if (cooking && document.visibilityState === "visible") { keepAwake(); }
  }, false);

  /* ---------- screens ---------- */

  function showToday() {
    letSleep();
    clear();
    var key = todayKey();
    var wrap = el("div", { cls: "wrap" });
    wrap.appendChild(el("div", { cls: "eyebrow", text: niceDate(key) }));

    var todays = [];
    var nextUp = null;
    for (var i = 0; i < DATA.week.length; i++) {
      var w = DATA.week[i];
      if (w.date === key) { todays.push(w); }
      else if (w.date > key && !w.prepOnly && (!nextUp || w.date < nextUp.date)) { nextUp = w; }
    }

    var cooked = false;
    for (var j = 0; j < todays.length; j++) {
      var t = todays[j];
      var r = findRecipe(t.recipe);
      if (t.prep) { wrap.appendChild(el("div", { cls: "prep" }, [el("strong", { text: "Prep due: " }), t.prep])); }
      if (!r) {
        if (t.note) {
          wrap.appendChild(el("div", { cls: "card" }, [
            el("div", { cls: "eyebrow", text: t.meal }),
            el("p", { text: t.note })
          ]));
        }
        continue;
      }
      if (t.prepOnly || t.meal === "Leftovers") {
        wrap.appendChild(el("div", { cls: "card" }, [
          el("div", { cls: "eyebrow", text: t.meal }),
          el("p", { text: t.note || r.name })
        ]));
        if (t.prepOnly) {
          wrap.appendChild(el("a", { cls: "btn", href: "#/r/" + r.id, text: "Open " + r.name }));
        }
        continue;
      }
      cooked = true;
      wrap.appendChild(el("div", { cls: "card" }, [
        el("div", { cls: "eyebrow", text: "Today's " + t.meal.toLowerCase() }),
        el("div", { cls: "today-name", text: r.name }),
        el("p", { cls: "muted", text: r.time }),
        el("a", { cls: "btn btn-big", href: "#/r/" + r.id, text: "Start" })
      ]));
    }

    if (!todays.length) {
      wrap.appendChild(el("h1", { text: "Nothing planned for today" }));
      if (nextUp && findRecipe(nextUp.recipe)) {
        wrap.appendChild(el("p", { cls: "muted", text: "Next up: " + findRecipe(nextUp.recipe).name + " on " + niceDate(nextUp.date) + "." }));
      } else {
        wrap.appendChild(el("p", { cls: "muted", text: "No week is loaded past today. Pick any recipe below." }));
      }
    }

    wrap.appendChild(el("h2", { text: cooked ? "Other recipes" : "All recipes" }));
    wrap.appendChild(recipeList());
    wrap.appendChild(el("p", { cls: "muted small", text: "Recipes updated " + DATA.updated + "." }));
    app.appendChild(wrap);
    window.scrollTo(0, 0);
  }

  function recipeList() {
    var box = el("div");
    for (var i = 0; i < DATA.recipes.length; i++) {
      var r = DATA.recipes[i];
      box.appendChild(el("a", { cls: "recipe-link", href: "#/r/" + r.id }, [
        r.name,
        el("span", { cls: "muted", text: r.status + " · " + r.method })
      ]));
    }
    return box;
  }

  function showBefore(r) {
    letSleep();
    clear();
    var wrap = el("div", { cls: "wrap" });
    wrap.appendChild(el("a", { cls: "btn btn-ghost", href: "#/", text: "‹ Today" }));
    wrap.appendChild(el("div", { cls: "eyebrow", text: "Before you start" }));
    wrap.appendChild(el("h1", { text: r.name }));
    wrap.appendChild(el("p", { cls: "muted", text: r.method + ". " + r.time }));

    wrap.appendChild(el("h2", { text: "Servings" }));
    wrap.appendChild(scaleRow(function () {
      var y = window.pageYOffset || 0;
      showBefore(r);
      window.scrollTo(0, y);
    }, r));
    wrap.appendChild(el("p", { cls: "small", text: sc(r.batch) }));
    wrap.appendChild(el("p", { cls: "muted small", text: scale === 1 ? feedsFor(r, 1) + " is the recipe as written. Pick another number and every amount in the steps changes to match." : "Amounts now make enough to " + scaleLabel(r).toLowerCase().replace("feeds", "feed") + " (the recipe as written " + feedsFor(r, 1).toLowerCase() + "). Plate sizes stay the same." }));

    if (r.ahead && r.ahead.length) {
      wrap.appendChild(el("h2", { text: "Do ahead" }));
      wrap.appendChild(list(r.ahead));
    }
    if (r.cues && r.cues.length) {
      wrap.appendChild(el("h2", { text: "Timing" }));
      wrap.appendChild(list(r.cues));
    }

    var cols = el("div", { cls: "cols" }, [
      el("div", { cls: "col" }, [el("h2", { text: "Pull out" }), list(r.gear || [])]),
      el("div", { cls: "col" }, [el("h2", { text: "Ingredients" }), list(r.ingredients || [])])
    ]);
    wrap.appendChild(cols);
    wrap.appendChild(el("p", { cls: "muted small", text: "Amounts are inside each step." }));

    if (r.plates && r.plates.length) {
      wrap.appendChild(el("h2", { text: "Plates (2 adults)" }));
      var ul = el("ul", { cls: "plain" });
      for (var i = 0; i < r.plates.length; i++) {
        ul.appendChild(el("li", {}, [el("strong", { text: r.plates[i].who + ": " }), r.plates[i].what]));
      }
      wrap.appendChild(ul);
    }
    if (r.notes) {
      wrap.appendChild(el("h2", { text: "Heads up" }));
      wrap.appendChild(el("p", { text: r.notes }));
    }

    wrap.appendChild(el("button", { cls: "btn btn-big", type: "button", text: "Start cooking", onclick: function () {
      keepAwake();
      go("#/r/" + r.id + "/cook/1");
    } }));
    wrap.appendChild(el("p", { cls: "muted small", text: r.steps.length + " steps. Tap anywhere for the next step, swipe right to go back." }));
    wrap.appendChild(suggestButton(r));
    app.appendChild(wrap);
    window.scrollTo(0, 0);
  }

  function fact(label, val) {
    if (!val) { return null; }
    return el("div", { cls: "fact" }, [el("div", { cls: "fact-in" }, [
      el("div", { cls: "fact-label", text: label }),
      el("div", { cls: "fact-val", text: val })
    ])]);
  }

  function showStep(r, n) {
    var total = r.steps.length;
    if (n < 1) { n = 1; }
    if (n > total) { showDone(r); return; }
    if (!cooking) { keepAwake(); }
    var s = r.steps[n - 1];
    clear();

    function next() { go("#/r/" + r.id + "/cook/" + (n + 1)); }
    function back() { if (n > 1) { go("#/r/" + r.id + "/cook/" + (n - 1)); } else { go("#/r/" + r.id); } }

    var screen = el("div", { cls: "cook" }, [
      el("div", { cls: "cook-top" }, [
        el("span", { cls: "count", text: "Step " + n + " of " + total + " · " + r.name + " · " + scaleLabel(r) }),
        el("button", { cls: "exit", type: "button", text: "Exit", onclick: function (e) { e.stopPropagation(); go("#/r/" + r.id); } })
      ]),
      el("div", { cls: "cook-body" }, [
        el("div", { cls: "step-name", text: s.name }),
        el("p", { cls: "step-text", text: sc(s.text) }),
        el("div", { cls: "facts" }, [fact("Heat", s.temp), fact("Time", s.time), fact("Done when", s.done)])
      ]),
      el("div", { cls: "cook-bottom" }, [
        el("button", { cls: "back", type: "button", text: "‹ Back", onclick: function (e) { e.stopPropagation(); back(); } }),
        el("button", { cls: "next", type: "button", text: n === total ? "Finish ✓" : "Next ›", onclick: function (e) { e.stopPropagation(); next(); } })
      ]),
      el("div", { cls: "hint", text: "Tap anywhere for next · swipe right to go back" })
    ]);

    /* Tap anywhere = next. Swipe right = back, swipe left = next. */
    var sx = 0, sy = 0, swiped = false;
    screen.addEventListener("touchstart", function (e) {
      if (!e.touches || !e.touches.length) { return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiped = false;
    }, false);
    screen.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) { return; }
      var dx = e.changedTouches[0].clientX - sx;
      var dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        swiped = true;
        if (dx > 0) { back(); } else { next(); }
      } else if (Math.abs(dy) > 20) {
        swiped = true; /* a scroll, not a tap */
      }
    }, false);
    screen.addEventListener("click", function () {
      if (swiped) { swiped = false; return; }
      next();
    }, false);

    app.appendChild(screen);
  }

  function showDone(r) {
    letSleep();
    clear();
    var wrap = el("div", { cls: "wrap" });
    wrap.appendChild(el("div", { cls: "eyebrow", text: "All steps done" }));
    wrap.appendChild(el("h1", { text: r.name }));
    if (r.plates && r.plates.length) {
      wrap.appendChild(el("h2", { text: "Plates (2 adults)" }));
      var ul = el("ul", { cls: "plain" });
      for (var i = 0; i < r.plates.length; i++) {
        ul.appendChild(el("li", {}, [el("strong", { text: r.plates[i].who + ": " }), r.plates[i].what]));
      }
      wrap.appendChild(ul);
    }
    wrap.appendChild(el("a", { cls: "btn btn-big", href: "#/", text: "Back to today" }));
    wrap.appendChild(suggestButton(r));
    app.appendChild(wrap);
    window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */

  function route() {
    var h = (window.location.hash || "").replace(/^#\/?/, "");
    var parts = h ? h.split("/") : [];
    if (parts[0] === "r" && parts[1]) {
      var r = findRecipe(decodeURIComponent(parts[1]));
      if (!r) { showToday(); return; }
      if (parts[2] === "cook") { showStep(r, parseInt(parts[3], 10) || 1); return; }
      if (parts[2] === "done") { showDone(r); return; }
      showBefore(r);
      return;
    }
    showToday();
  }

  document.addEventListener("keydown", function (e) {
    var m = (window.location.hash || "").match(/^#\/r\/([^\/]+)\/cook\/(\d+)/);
    if (!m) { return; }
    var n = parseInt(m[2], 10);
    if (e.keyCode === 39 || e.keyCode === 32) { e.preventDefault(); go("#/r/" + m[1] + "/cook/" + (n + 1)); }
    else if (e.keyCode === 37) { go(n > 1 ? "#/r/" + m[1] + "/cook/" + (n - 1) : "#/r/" + m[1]); }
    else if (e.keyCode === 27) { go("#/r/" + m[1]); }
  }, false);

  window.addEventListener("hashchange", route, false);
  route();
})();
