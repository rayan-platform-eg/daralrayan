(function () {
  "use strict";

  var KEY = "daralrayan.v1";
  var APP_VER = "٢٤";   /* رقم النسخة المعروضة؛ يتغيّر مع كل نشر، ومعه CACHE في sw.js */
  var state = {
    reciter: "h",
    mode: "listen",
    repeat: 1,
    fontSize: 2,
    stars: {},        // surah -> stars
    done: {},         // surah -> true
    stickers: [],     // ids
    last: null,       // {surah, ayah}
    gameStars: {},    // surah -> stars from activities
    sound: true       // sound effects on
  };
  var DB = null;
  var cur = { surah: null, ayah: 0, playing: false, left: 1, revealed: false, raf: null };
  var audio = document.getElementById("audio");
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ---------- storage ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); for (var k in o) if (k in state) state[k] = o[k]; }
    } catch (e) {}
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  var REC = [
    { k: "h", name: "الحصري — المصحف المعلم", mic: "🎙️" },
    { k: "t", name: "المنشاوي — المصحف المعلم (تكرار)", mic: "🧑‍🏫" },
    { k: "f", name: "مشاري العفاسي", mic: "🎧" }
  ];

  /* ---------- audio source: the only place a clip URL is built ---------- */
  var AUDIO_BASE = "https://everyayah.com/data/";
  var AUDIO_DIR = { h: "Husary_Muallim_128kbps", t: "Minshawy_Teacher_128kbps", f: "Alafasy_128kbps" };
  function pad3(n) { n = String(n); return n.length >= 3 ? n : ("00" + n).slice(-3); }
  function audioSrc(rec, surahN, ayahN) {
    return AUDIO_BASE + (AUDIO_DIR[rec] || AUDIO_DIR.h) + "/" + pad3(surahN) + pad3(ayahN) + ".mp3";
  }
  var JUZ = [
    { id: "30", name: "جزء عمّ", sub: "الجزء الثلاثون", cls: "green", emoji: "🌿" },
    { id: "29", name: "جزء تبارك", sub: "الجزء التاسع والعشرون", cls: "gold", emoji: "🌙" },
    { id: "28", name: "جزء قد سمع", sub: "الجزء الثامن والعشرون", cls: "teal", emoji: "💧" },
    { id: "fatiha", name: "الفاتحة", sub: "أمّ الكتاب", cls: "rose", emoji: "🌹" }
  ];
  var STICKERS = [
    { id: "s1", emoji: "🌟", label: "أول سورة", test: function (s) { return countDone() >= 1; } },
    { id: "s5", emoji: "🌙", label: "٥ سور", test: function () { return countDone() >= 5; } },
    { id: "s10", emoji: "🕌", label: "١٠ سور", test: function () { return countDone() >= 10; } },
    { id: "s20", emoji: "📖", label: "٢٠ سورة", test: function () { return countDone() >= 20; } },
    { id: "s30", emoji: "🏅", label: "٣٠ سورة", test: function () { return countDone() >= 30; } },
    { id: "jz", emoji: "🕋", label: "جزء كامل", test: function () { return juzDone("30") || juzDone("29") || juzDone("28"); } },
    { id: "s45", emoji: "💚", label: "٤٥ سورة", test: function () { return countDone() >= 45; } },
    { id: "all", emoji: "🎉", label: "كل السور", test: function () { return countDone() >= 58; } }
  ];

  function countDone() { return Object.keys(state.done).length; }
  function juzDone(id) {
    var list = surahsOf(id);
    return list.length > 0 && list.every(function (s) { return state.done[s.n]; });
  }
  function surahsOf(juz) {
    return Object.keys(DB.surahs).map(function (k) { return DB.surahs[k]; })
      .filter(function (s) { return s.juz === juz; })
      .sort(function (a, b) { return a.n - b.n; });
  }

  /* ---------- nav ---------- */
  var backStack = [];
  function show(id, push) {
    var el = document.querySelector(".screen.is-on");
    if (el && push !== false) {
      backStack.push(el.id);
      try { history.pushState({ app: 1, depth: backStack.length }, ""); } catch (e) {}
    }
    $$(".screen").forEach(function (s) { s.classList.toggle("is-on", s.id === id); });
    if (id !== "screen-play") stopAudio();
    window.scrollTo(0, 0);
  }
  function applyScreen(prev) {
    $$(".screen").forEach(function (s) { s.classList.toggle("is-on", s.id === prev); });
    if (prev !== "screen-play") stopAudio();
    if (prev === "screen-home") renderHome();
    if (prev === "screen-list") renderList(listMode || (cur.surah ? DB.surahs[cur.surah].juz : "all"));
    window.scrollTo(0, 0);
  }
  function back() {
    var cel = document.getElementById("celebrate");
    if (cel && !cel.hidden) { hideCel(); return; }
    var sh = document.getElementById("sheet");
    if (sh && !sh.hidden) { sh.hidden = true; return; }
    if (backStack.length) {
      try { history.back(); return; } catch (e) {}
      applyScreen(backStack.pop() || "screen-home");
      return;
    }
    /* nothing inside the app to go back to: let the browser leave */
  }
  window.addEventListener("popstate", function () {
    if (mushafOpen()) { closeMushaf(); return; }
    var cel = document.getElementById("celebrate");
    if (cel && !cel.hidden) {
      hideCel();
      try { history.pushState({ app: 1, depth: backStack.length }, ""); } catch (e) {}
      return;
    }
    var stScreen = document.getElementById("screen-stories");
    if (stScreen && stScreen.classList.contains("is-on")) {
      var stBack = stScreen.querySelector(".st-read .st-back");
      if (stBack) {
        stBack.click();
        try { history.pushState({ app: 1, depth: backStack.length }, ""); } catch (e) {}
        return;
      }
    }
    var prev = backStack.pop();
    if (prev) applyScreen(prev);
  });

  /* ---------- home ---------- */
  function renderHome() {
    $("#stars-count").textContent = countDone();
    var g = $("#juz-grid");
    g.innerHTML = "";
    JUZ.forEach(function (j) {
      var list = surahsOf(j.id);
      var doneN = list.filter(function (s) { return state.done[s.n]; }).length;
      var b = document.createElement("button");
      b.className = "juz-card " + j.cls;
      b.innerHTML = '<div class="jc-meta">' + doneN + " / " + list.length + " سورة</div>" +
        "<div><b>" + j.emoji + " " + j.name + "</b><span class='jc-sub'>" + j.sub + "</span></div>";
      b.onclick = function () { renderList(j.id); show("screen-list"); };
      g.appendChild(b);
    });
    var last = state.last;
    var btn = $("#btn-continue");
    if (last && DB.surahs[last.surah]) {
      btn.hidden = false;
      $("#continue-label").textContent = "كمّل " + DB.surahs[last.surah].name + " — آية " + ar(last.ayah);
    } else btn.hidden = true;
  }

  var listMode = null;
  function allSurahs() {
    return Object.keys(DB.surahs).map(function (k) { return DB.surahs[k]; })
      .sort(function (a, b) { return a.n - b.n; });
  }
  function renderList(juzId) {
    listMode = juzId;
    var list = juzId === "all" ? allSurahs() : surahsOf(juzId);
    var j = JUZ.filter(function (x) { return x.id === juzId; })[0];
    $("#list-title").textContent = juzId === "all" ? "اختَر السورة" : (j ? j.name : "");
    $("#list-count").textContent = list.length + " سورة";
    var box = $("#surah-list");
    box.innerHTML = "";
    list.forEach(function (s) {
      var b = document.createElement("button");
      b.className = "surah-item" + (state.done[s.n] ? " done" : "");
      b.innerHTML = '<span class="snum">' + ar(s.n) + "</span>" +
        '<span class="sname">' + s.name + '<span class="smeta">' + s.a.length + " آية</span></span>" +
        '<span class="sstar">' + (state.done[s.n] ? "⭐" : "☆") + "</span>";
      b.onclick = function () { openSurah(s.n, 1); };
      box.appendChild(b);
    });
  }

  /* ---------- player ---------- */
  function openSurah(n, ayah) {
    cur.surah = String(n);
    cur.ayah = Math.max(0, Math.min((ayah || 1) - 1, DB.surahs[n].a.length - 1));
    cur.playing = false;
    cur.revealed = false;
    var s = DB.surahs[n];
    $("#play-title").textContent = "سورة " + s.name;
    $("#bismillah").hidden = !s.b || s.n === 1 || s.n === 9;
    renderAyat();
    applyFont();
    show("screen-play");
    syncGames();
    if (pickIntent) {
      var intent = pickIntent;
      pickIntent = null;
      showTabsFor(intent);
      applyMode(intent === "hifz" ? "listen" : "test");
    } else {
      showTabsFor(null);
    }
    loadAudio();
    cacheSurahAudio(n);
  }

  function renderAyat() {
    var s = DB.surahs[cur.surah];
    var box = $("#ayat");
    box.className = "ayat" + (state.mode === "test" && !cur.revealed ? " hide" : "");
    box.innerHTML = "";
    s.a.forEach(function (a, idx) {
      var p = document.createElement("p");
      p.className = "ayah" + (idx === cur.ayah ? " cur" : "");
      p.dataset.i = idx;
      var html = "";
      a.w.forEach(function (w, wi) {
        html += '<span class="w" data-w="' + (wi + 1) + '">' + w + "</span> ";
      });
      html += '<span class="num">' + ar(a.i) + "</span>";
      p.innerHTML = html;
      box.appendChild(p);
    });
    if (state.mode === "test" && !cur.revealed) {
      $("#test-cover").hidden = false;
    } else $("#test-cover").hidden = true;
    markAyah();
  }

  function markAyah() {
    $$("#ayat .ayah").forEach(function (p) {
      p.classList.toggle("cur", Number(p.dataset.i) === cur.ayah);
    });
    var s = DB.surahs[cur.surah];
    $("#play-sub").textContent = "آية " + ar(cur.ayah + 1) + " من " + ar(s.a.length);
    $("#sp-bar").style.width = (((cur.ayah) / s.a.length) * 100) + "%";
    $("#sp-text").textContent = ar(cur.ayah) + " / " + ar(s.a.length);
    var el = document.querySelector('#ayat .ayah[data-i="' + cur.ayah + '"]');
    if (el && el.scrollIntoView) {
      var r = el.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 24 || r.top < 130) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  function audioUrl() {
    var s = DB.surahs[cur.surah];
    return audioSrc(state.reciter, s.n, s.a[cur.ayah].i);
  }

  var preloads = {};
  function preloadNext() {
    if (!DB || !cur.surah) return;
    var s = DB.surahs[cur.surah];
    for (var k = 1; k <= 2; k++) {
      var idx = cur.ayah + k;
      if (idx >= s.a.length) break;
      var url = audioSrc(state.reciter, s.n, s.a[idx].i);
      if (preloads[url]) continue;
      try {
        var a = new Audio();
        a.preload = "auto";
        a.src = url;
        preloads[url] = a;
      } catch (e) {}
    }
  }

  function loadAudio() {
    audio.src = audioUrl();
    audio.load();
    setPlayIcon(false);
    preloadNext();
  }

  function setPlayIcon(on) {
    cur.playing = on;
    $("#btn-play").textContent = on ? "❚❚" : "▶";
  }

  function play() {
    if (state.mode === "test" && !cur.revealed) { /* still allow listening */ }
    cur.left = state.repeat;
    var p = audio.play();
    if (p && p.catch) p.catch(function () { setPlayIcon(false); });
    setPlayIcon(true);
    tick();
  }
  function pause() { audio.pause(); setPlayIcon(false); }
  function stopAudio() {
    try { audio.pause(); } catch (e) {}
    try { audio.currentTime = 0; } catch (e) {}
    if (cur.raf) { try { cancelAnimationFrame(cur.raf); } catch (e) {} cur.raf = null; }
    cur.left = state.repeat;
    setPlayIcon(false);
  }
  function onPlayScreen() {
    var el = document.getElementById("screen-play");
    return !!(el && el.classList.contains("is-on"));
  }

  $("#btn-play").onclick = function () {
    if (cur.playing) pause(); else play();
  };
  $("#btn-prev").onclick = function () { goAyah(cur.ayah - 1); };
  $("#btn-next").onclick = function () { goAyah(cur.ayah + 1); };

  function goAyah(i) {
    var n = DB.surahs[cur.surah].a.length;
    if (i < 0) i = 0;
    if (i >= n) i = n - 1;
    cur.ayah = i;
    cur.revealed = false;
    renderAyat();
    markAyah();
    loadAudio();
    refreshMode();
    if (cur.playing) play();
  }

  audio.addEventListener("pause", function () { setPlayIcon(false); });
  audio.addEventListener("playing", function () { setPlayIcon(true); });
  audio.addEventListener("ended", function () {
    cur.left--;
    if (cur.left > 0) {
      audio.currentTime = 0;
      audio.play().catch(function () {});
      return;
    }
    var s = DB.surahs[cur.surah];
    if (cur.ayah < s.a.length - 1) {
      cur.ayah++;
      cur.revealed = false;
      renderAyat();
      markAyah();
      refreshMode();
      audio.src = audioUrl();
      cur.left = state.repeat;
      audio.play().catch(function () { setPlayIcon(false); });
      setPlayIcon(true);
    } else {
      finishSurah();
    }
  });
  audio.addEventListener("error", function () { setPlayIcon(false); });

  function finishSurah() {
    setPlayIcon(false);
    var s = DB.surahs[cur.surah];
    var isNew = !state.done[s.n];
    state.done[s.n] = true;
    state.stars[s.n] = 3;
    state.last = { surah: s.n, ayah: s.a.length };
    var newStickers = [];
    STICKERS.forEach(function (st) {
      if (state.stickers.indexOf(st.id) === -1 && st.test()) { state.stickers.push(st.id); newStickers.push(st); }
    });
    save();
    celebrate(s, isNew, newStickers);
    renderHome();
  }

  function celebrate(s, isNew, newStickers) {
    $("#cel-emoji").textContent = newStickers.length ? newStickers[0].emoji : "🎉";
    $("#cel-title").textContent = newStickers.length ? "ملصق جديد!" : (isNew ? "أحسنت!" : "ما شاء الله!");
    $("#cel-text").textContent = "أتممت سورة " + s.name +
      (newStickers.length ? " — حصلت على ملصق " + newStickers[0].label : "");
    $("#cel-stars").textContent = "⭐⭐⭐";
    var idx = Object.keys(DB.surahs).map(function (k) { return DB.surahs[k]; })
      .sort(function (a, b) { return a.n - b.n; })
      .map(function (x) { return x.n; }).indexOf(s.n);
    var all = Object.keys(DB.surahs).map(function (k) { return DB.surahs[k]; }).sort(function (a, b) { return a.n - b.n; });
    var next = all[idx + 1];
    var nb = $("#cel-next");
    if (next) { nb.hidden = false; nb.textContent = "سورة " + next.name; nb.onclick = function () { hideCel(); openSurah(next.n, 1); }; }
    else nb.hidden = true;
    $("#cel-again").onclick = function () { hideCel(); openSurah(s.n, 1); };
    $("#celebrate").hidden = false;
    party(16, true);
  }
  function hideCel() { $("#celebrate").hidden = true; }

  /* ---------- word highlight ---------- */
  function tick() {
    if (cur.raf) cancelAnimationFrame(cur.raf);
    var step = function () {
      if (!audio.paused && !audio.ended) {
        var t = audio.currentTime * 1000;
        var a = DB.surahs[cur.surah].a[cur.ayah];
        var segs = a.s[state.reciter];
        var active = 0;
        if (segs) {
          for (var i = 0; i < segs.length; i++) {
            if (t >= segs[i][1] && t < segs[i][2]) { active = segs[i][0]; break; }
          }
        }
        paintWord(active);
        var d = audio.duration || 0;
        $("#ayah-bar").style.width = d ? Math.min(100, (audio.currentTime / d) * 100) + "%" : "0%";
        cur.raf = requestAnimationFrame(step);
      }
    };
    cur.raf = requestAnimationFrame(step);
  }
  var lastWord = 0;
  function paintWord(idx) {
    if (idx === lastWord) return;
    var prev = document.querySelector('#ayat .ayah[data-i="' + cur.ayah + '"] .w.on');
    if (prev) prev.classList.remove("on");
    if (idx) {
      var el = document.querySelector('#ayat .ayah[data-i="' + cur.ayah + '"] .w[data-w="' + idx + '"]');
      if (el) el.classList.add("on");
    }
    lastWord = idx;
  }

  /* tap a word: play from that word */
  document.addEventListener("click", function (e) {
    var w = e.target.closest ? e.target.closest("#ayat .w") : null;
    if (!w) return;
    var a = DB.surahs[cur.surah].a[cur.ayah];
    var segs = a.s[state.reciter];
    var wi = Number(w.dataset.w);
    if (!segs) return;
    for (var i = 0; i < segs.length; i++) {
      if (segs[i][0] === wi) { audio.currentTime = segs[i][1] / 1000; if (!cur.playing) play(); else tick(); return; }
    }
  });

  /* ---------- modes ---------- */
  function applyMode(m) {
    state.mode = m;
    $$(".mode").forEach(function (x) { x.classList.toggle("is-on", x.dataset.mode === m); });
    cur.revealed = false;
    renderAyat();
    applyFont();
    syncGames();
    save();
  }
  $$(".mode").forEach(function (b) {
    b.onclick = function () { applyMode(b.dataset.mode); };
  });
  var pickIntent = null;
  function startIntent(kind) {
    pickIntent = kind;
    renderList("all");
    show("screen-list");
  }
  /* which tabs the surah screen shows depends on the card that opened it */
  function showTabsFor(kind) {
    var hifzGroup = (kind !== "test");
    var testGroup = (kind !== "hifz");
    $$(".mode").forEach(function (b) {
      var m = b.dataset.mode;
      var isHifz = (m === "listen" || m === "hifz");
      b.hidden = isHifz ? !hifzGroup : !testGroup;
    });
  }
  $("#btn-reveal").onclick = function () {
    cur.revealed = true;
    $("#test-cover").hidden = true;
    $("#ayat").classList.remove("hide");
  };

  function applyFont() {
    var sizes = [22, 26, 31, 37];
    var base = sizes[state.fontSize - 1] || 26;
    $("#ayat").style.fontSize = (state.mode === "hifz" ? base + 3 : base) + "px";
    $$(".mode").forEach(function (x) { x.classList.toggle("is-on", x.dataset.mode === state.mode); });
  }
  $("#font-plus").onclick = function () { state.fontSize = Math.min(4, state.fontSize + 1); applyFont(); save(); };
  $("#font-minus").onclick = function () { state.fontSize = Math.max(1, state.fontSize - 1); applyFont(); save(); };

  $$("#repeat-opts button").forEach(function (b) {
    b.onclick = function () {
      state.repeat = Number(b.dataset.rep);
      cur.left = state.repeat;
      $$("#repeat-opts button").forEach(function (x) { x.classList.toggle("on", x === b); });
      save();
    };
  });

  /* ---------- offline audio ---------- */
  var AUDIO_CACHE = "daralrayan-audio";
  /* متوسط حجم الآية بالكيلوبايت لكل قارئ، مقاس من الملفات الحقيقية */
  var AVG_KB = { h: 282, t: 370, f: 177 };
  function surahMB(rec, n) {
    var c = (DB && DB.surahs[n]) ? DB.surahs[n].a.length : 0;
    return Math.max(1, Math.round(c * (AVG_KB[rec] || AVG_KB.h) / 1024));
  }
  var dlBusy = false;
  function surahAudioUrls(rec, n) {
    var out = [];
    if (!DB || !DB.surahs[n]) return out;
    DB.surahs[n].a.forEach(function (a) { out.push(audioSrc(rec, n, a.i)); });
    return out;
  }
  function cacheSurahAudio(n) {
    if (!window.caches || !DB || !navigator.onLine) return;
    caches.open(AUDIO_CACHE).then(function (c) {
      DB.surahs[n].a.forEach(function (a) {
        var u = audioSrc(state.reciter, n, a.i);
        c.match(u).then(function (hit) {
          if (hit) return;
          return fetch(u, { mode: "no-cors", cache: "reload" }).then(function (r) { if (r && (r.ok || r.type === "opaque")) return c.put(u, r); }).catch(function () {});
        }).catch(function () {});
      });
    }).catch(function () {});
  }
  function cachedCount(rec, n) {
    if (!window.caches) return Promise.resolve(0);
    var tag = "/" + (AUDIO_DIR[rec] || AUDIO_DIR.h) + "/" + pad3(n);
    return caches.open(AUDIO_CACHE).then(function (c) { return c.keys(); }).then(function (keys) {
      return keys.filter(function (r) { return r.url.indexOf(tag) !== -1; }).length;
    }).catch(function () { return 0; });
  }
  function offStatus() {
    var el = $("#off-status");
    var b = $("#off-dl");
    var n = cur.surah;
    if (!DB || !n || !DB.surahs[n]) {
      if (el) el.textContent = "افتح سورة الأول عشان تنزّل صوتها وتسمعه من غير نت.";
      if (b && !dlBusy) { b.textContent = "نزّل صوت السورة"; b.disabled = true; }
      return;
    }
    var s = DB.surahs[n];
    if (el) {
      cachedCount(state.reciter, n).then(function (c) {
        el.textContent = "سورة " + s.name + ": متخزّن " + ar(c) + " آية من " + ar(s.a.length) + " على الجهاز.";
      });
    }
    if (b && !dlBusy) {
      b.disabled = false;
      b.textContent = "نزّل صوت سورة " + s.name + " (≈" + ar(surahMB(state.reciter, n)) + " ميجا)";
    }
  }
  function startDownload() {
    if (dlBusy || !window.caches) return;
    var n = cur.surah;
    if (!DB || !n || !DB.surahs[n]) { feed("افتح سورة الأول"); return; }
    var surahName = DB.surahs[n].name;
    dlBusy = true;
    var urls = surahAudioUrls(state.reciter, n), total = urls.length, done = 0, i = 0;
    var fill = $("#off-fill"), bar = $("#off-bar"), btn = $("#off-dl");
    if (bar) bar.hidden = false;
    if (btn) { btn.disabled = true; btn.textContent = "جاري التنزيل… ٠٪"; }
    caches.open(AUDIO_CACHE).then(function (c) {
      function step() {
        if (i >= total) return Promise.resolve();
        var u = urls[i++];
        return c.match(u).then(function (hit) {
          if (hit) return;
          return fetch(u, { mode: "no-cors", cache: "reload" }).then(function (r) { if (r && (r.ok || r.type === "opaque")) return c.put(u, r); }).catch(function () {});
        }).then(function () {
          done++;
          if (done % 5 === 0 || done === total) {
            var pct = Math.round(done / total * 100);
            if (fill) fill.style.width = pct + "%";
            if (btn) btn.textContent = "جاري التنزيل… " + ar(pct) + "٪";
          }
          return step();
        });
      }
      var lanes = [];
      for (var k = 0; k < 4; k++) lanes.push(step());
      return Promise.all(lanes);
    }).then(function () {
      dlBusy = false;
      if (btn) { btn.disabled = false; btn.textContent = "تم التنزيل ✓"; }
      if (fill) fill.style.width = "100%";
      feed("تم تنزيل صوت سورة " + surahName + "، دلوقتي هيشتغل من غير نت");
      setTimeout(function () { dlBusy = false; offStatus(); }, 2500);
    }).catch(function () {
      dlBusy = false;
      if (btn) { btn.disabled = false; btn.textContent = "حصلت مشكلة، جرّب تاني"; }
    });
  }
  function clearAudio() {
    if (!window.caches) return;
    caches.delete(AUDIO_CACHE).then(function () {
      if ($("#off-bar")) { $("#off-bar").hidden = true; $("#off-fill").style.width = "0"; }
      offStatus();
    }).catch(function () {});
  }
  if ($("#off-dl")) $("#off-dl").onclick = startDownload;
  if ($("#off-clear")) $("#off-clear").onclick = clearAudio;

  /* ---------- reciter sheet ---------- */
  function renderReciters() {
    var box = $("#reciter-opts");
    box.innerHTML = "";
    REC.forEach(function (r) {
      var b = document.createElement("button");
      b.className = "rec-opt" + (state.reciter === r.k ? " on" : "");
      b.innerHTML = '<span class="mic">' + r.mic + "</span><span>" + r.name + "</span>";
      b.onclick = function () {
        state.reciter = r.k;
        save();
        renderReciters();
        $("#sheet").hidden = true;
        offStatus();
        if (document.getElementById("screen-settings") && document.getElementById("screen-settings").classList.contains("is-on")) renderSettings();
        if (cur.surah) { loadAudio(); if (cur.playing) play(); }
      };
      box.appendChild(b);
    });
    var ul = $("#reciter-list");
    ul.innerHTML = "";
    REC.forEach(function (r) { var li = document.createElement("li"); li.textContent = r.name; ul.appendChild(li); });
  }
  $("#btn-settings").onclick = function () { $("#sheet").hidden = false; offStatus(); };
  $("#sheet-close").onclick = function () { $("#sheet").hidden = true; };

  /* ---------- stars screen ---------- */
  function renderStars() {
    $("#stars-total").textContent = countDone() + " ⭐";
    $("#stars-big").textContent = ar(countDone());
    $("#surah-done-text").textContent = ar(countDone()) + " سورة أتممتها من " + ar(58);
    var box = $("#stickers");
    box.innerHTML = "";
    STICKERS.forEach(function (st) {
      var on = state.stickers.indexOf(st.id) !== -1;
      var d = document.createElement("div");
      d.className = "sticker" + (on ? "" : " locked");
      d.innerHTML = "<div>" + st.emoji + "</div><small>" + st.label + "</small>";
      box.appendChild(d);
    });
  }

  /* ---------- arabic digits ---------- */
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; });
  }


  /* ================= activities ================= */
  var gm = { type: "fill", solved: false };

  function gameStarsTotal() {
    var t = 0;
    for (var k in state.gameStars) t += state.gameStars[k];
    return t;
  }
  var streakGood = 0;
  function addGameStar() {
    if (!cur.surah) return;
    state.gameStars[cur.surah] = (state.gameStars[cur.surah] || 0) + 1;
    save();
    sfxGood();
    streakGood++;
    if (streakGood % 5 === 0) {
      party(12, true);
      feed("ما شاء الله! نجحت في الاختبار \u2b50\u2b50\u2b50");
    }
    paintStars();
  }

  function syncGames() {
    var on = state.mode === "games";
    var test = state.mode === "test";
    var wrap = document.getElementById("ayat-wrap");
    var panel = document.getElementById("game-panel");
    var tp = document.getElementById("test-panel");
    if (!panel) return;
    if (wrap) wrap.hidden = on || test;
    panel.hidden = !on;
    if (tp) tp.hidden = !test;
    if (on) renderGame();
    if (test) renderTest();
  }

  /* the test tab: a real memorisation question, filled the moment it opens */
  function renderTest() {
    if (!DB || !cur.surah) return;
    var a = DB.surahs[cur.surah].a[cur.ayah];
    var box = document.getElementById("test-body");
    if (!box) return;
    box.innerHTML = "";
    feedIn("test-feed", "");
    paintStars();
    var t = document.getElementById("test-title");
    if (t) t.textContent = "اختبار الحفظ: كمّل الآية";
    buildFill(a, box, {
      feed: function (m, bad) { feedIn("test-feed", m, bad); },
      star: function () {
        addGameStar();
        var full = document.createElement("div");
        full.className = "g-ayah test-full";
        full.textContent = a.w.join(" ");
        box.appendChild(full);
        feedIn("test-feed", "ما شاء الله! الآية كاملة \u2b50");
      }
    });
  }

  function refreshMode() {
    if (state.mode === "test") renderTest();
    else if (state.mode === "games") renderGame();
  }

  function feedIn(id, msg, bad) {
    var f = document.getElementById(id);
    if (!f) return;
    f.textContent = msg || "";
    f.className = "game-feed" + (bad ? " bad" : "");
  }
  function feed(msg, bad) { feedIn("game-feed", msg, bad); }
  function paintStars() {
    var t = "\u2b50 " + ar(gameStarsTotal());
    ["game-stars", "test-stars"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = t;
    });
  }

  function renderGame() {
    if (!DB || !cur.surah) return;
    var a = DB.surahs[cur.surah].a[cur.ayah];
    var box = document.getElementById("game-body");
    if (!box) return;
    box.innerHTML = "";
    feed("");
    var st = document.getElementById("game-stars");
    if (st) st.textContent = "\u2b50 " + ar(gameStarsTotal());
    var t = document.getElementById("game-title");
    if (t) t.textContent = gm.type === "fill" ? "اختر الكلمة الناقصة"
      : gm.type === "order" ? "رتّب الكلمات بالترتيب"
      : gm.type === "listen" ? "اسمع واختار الآية"
      : "اختار الآية اللي بعدها";
    gm.solved = false;
    if (gm.type === "fill") buildFill(a, box);
    else if (gm.type === "order") buildOrder(a, box);
    else if (gm.type === "listen") buildListen(a, box);
    else buildNext(a, box);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function playAyah() {
    if (!onPlayScreen()) return;
    audio.src = audioUrl();
    audio.currentTime = 0;
    var p = audio.play();
    if (p && p.catch) p.catch(function () { setPlayIcon(false); });
  }

  function buildFill(a, box, ui) {
    ui = ui || { feed: feed, star: addGameStar };
    var done = false;
    var words = a.w;
    var cand = [];
    for (var i = 0; i < words.length; i++) {
      var bare = words[i].replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, "");
      if (bare.length >= 3) cand.push(i);
    }
    if (!cand.length) { for (var k = 0; k < words.length; k++) cand.push(k); }
    var bi = cand[Math.floor(Math.random() * cand.length)];
    var correct = words[bi];

    var line = document.createElement("div");
    line.className = "g-ayah";
    var blank = null;
    for (var w = 0; w < words.length; w++) {
      var sp = document.createElement("span");
      if (w === bi) {
        sp.className = "g-blank";
        sp.textContent = "____";
        blank = sp;
      } else {
        sp.className = "g-word";
        sp.textContent = words[w];
      }
      line.appendChild(sp);
      line.appendChild(document.createTextNode(" "));
    }
    box.appendChild(line);

    var pool = [];
    for (var n in DB.surahs) {
      var arr = DB.surahs[n].a;
      for (var q = 0; q < arr.length && pool.length < 400; q++) {
        var ws = arr[q].w;
        for (var z = 0; z < ws.length; z++) {
          if (ws[z] !== correct && ws[z].length > 2) pool.push(ws[z]);
        }
      }
    }
    var opts = [correct];
    var guard = 0;
    while (opts.length < 4 && guard++ < 300) {
      var cand2 = pool[Math.floor(Math.random() * pool.length)];
      if (opts.indexOf(cand2) === -1) opts.push(cand2);
    }
    opts = shuffle(opts);

    var grid = document.createElement("div");
    grid.className = "g-opts";
    opts.forEach(function (o) {
      var b = document.createElement("button");
      b.className = "g-opt";
      b.textContent = o;
      b.onclick = function () {
        if (done) return;
        if (o === correct) {
          b.classList.add("good");
          blank.textContent = correct;
          blank.classList.add("filled");
          done = true;
          ui.star();
          ui.feed("ما شاء الله! إجابة صحيحة \u2b50");
          playAyah();
        } else {
          b.classList.add("bad");
          sfxBad();
          setTimeout(function () { b.classList.remove("bad"); }, 400);
          ui.feed("حاول تاني، اسمع الآية الأول \ud83d\udc4d", true);
        }
      };
      grid.appendChild(b);
    });
    box.appendChild(grid);
  }

  function buildOrder(a, box) {
    var words = a.w.slice();
    if (words.length < 2 && cur.surah) {
      var arr2 = DB.surahs[cur.surah].a;
      if (arr2[cur.ayah + 1]) words = words.concat(arr2[cur.ayah + 1].w).slice(0, 6);
    }
    var win = words.length > 6 ? 6 : words.length;
    var start = Math.floor(Math.random() * Math.max(1, words.length - win + 1));
    var target = words.slice(start, start + win);

    var slots = document.createElement("div");
    slots.className = "g-slots";
    var slotEls = [];
    for (var i = 0; i < target.length; i++) {
      var sl = document.createElement("div");
      sl.className = "g-slot";
      slots.appendChild(sl);
      slotEls.push(sl);
    }
    box.appendChild(slots);

    var chips = document.createElement("div");
    chips.className = "g-chips";
    box.appendChild(chips);

    var pos = 0;
    shuffle(target.map(function (w, i) { return { w: w, i: i }; })).forEach(function (item) {
      var c = document.createElement("button");
      c.className = "g-chip";
      c.textContent = item.w;
      c.onclick = function () {
        if (gm.solved || c.classList.contains("used")) return;
        if (item.w === target[pos]) {
          c.classList.add("used");
          slotEls[pos].textContent = item.w;
          slotEls[pos].classList.add("filled");
          pos++;
          if (pos === target.length) {
            gm.solved = true;
            addGameStar();
            feed("ما شاء الله! رتّبت الآية صح \u2b50");
            playAyah();
          } else {
            feed("تمام، كمّل \ud83d\udc4d");
          }
        } else {
          c.classList.add("bad");
          setTimeout(function () { c.classList.remove("bad"); }, 400);
          feed("مش المكان ده، جرّب تاني", true);
        }
      };
      chips.appendChild(c);
    });
  }


  function ayahText(a) { return a.w.join(" "); }

  function pickDistractors(correct, count) {
    var pool = [];
    var arr = DB.surahs[cur.surah].a;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] !== correct) pool.push(arr[i]);
    }
    if (pool.length < count) {
      for (var k in DB.surahs) {
        if (k === cur.surah) continue;
        var other = DB.surahs[k].a;
        for (var q = 0; q < other.length; q++) pool.push(other[q]);
      }
    }
    var out = [];
    var guard = 0;
    while (out.length < count && guard++ < 400 && pool.length) {
      var pick = pool[Math.floor(Math.random() * pool.length)];
      if (out.indexOf(pick) === -1 && pick !== correct) out.push(pick);
    }
    return out;
  }

  function textOptions(correct, box, onWin) {
    var opts = shuffle([correct].concat(pickDistractors(correct, 2)));
    var grid = document.createElement("div");
    grid.className = "g-opts text";
    opts.forEach(function (o) {
      var b = document.createElement("button");
      b.className = "g-opt";
      b.textContent = ayahText(o);
      b.onclick = function () {
        if (gm.solved) return;
        if (o === correct) {
          b.classList.add("good");
          gm.solved = true;
          addGameStar();
          feed(onWin);
          playAyah();
        } else {
          b.classList.add("bad");
          setTimeout(function () { b.classList.remove("bad"); }, 400);
          feed("حاول تاني، اسمعها كويس \ud83d\udc4d", true);
        }
      };
      grid.appendChild(b);
    });
    box.appendChild(grid);
  }

  function buildListen(a, box) {
    var p = document.createElement("div");
    p.className = "g-prompt";
    p.textContent = "دوس اسمع، وبعدين اختار الآية الصح";
    box.appendChild(p);
    var big = document.createElement("button");
    big.className = "g-big";
    big.textContent = "\ud83d\udd0a اسمع الآية";
    big.onclick = function () { playAyah(); };
    box.appendChild(big);
    textOptions(a, box, "ما شاء الله! دي الآية الصح \u2b50");
    setTimeout(function () { playAyah(); }, 250);
  }

  function buildNext(a, box) {
    var arr = DB.surahs[cur.surah].a;
    var next = arr[cur.ayah + 1] || arr[0];
    var cur2 = document.createElement("div");
    cur2.className = "g-ayah small";
    cur2.textContent = ayahText(a);
    box.appendChild(cur2);
    var p = document.createElement("div");
    p.className = "g-prompt";
    p.textContent = "إيه الآية اللي بعدها؟";
    box.appendChild(p);
    textOptions(next, box, "صح! دي الآية اللي بعدها \u2b50");
  }

  var dockEl = document.getElementById("play-sticky");
  if (dockEl) {
    window.addEventListener("scroll", function () {
      var top = dockEl.getBoundingClientRect().top;
      dockEl.classList.toggle("stuck", top <= 1);
    }, { passive: true });
  }

  /* ---------- sound effects ---------- */
  var actx = null;
  function ac() {
    if (!actx) {
      try {
        var C = window.AudioContext || window.webkitAudioContext;
        if (C) actx = new C();
      } catch (e) { actx = null; }
    }
    if (actx && actx.state === "suspended") { try { actx.resume(); } catch (e) {} }
    return actx;
  }
  function tone(f1, f2, dur, gain, type) {
    if (state.sound === false) return;
    var c = ac();
    if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(f1, c.currentTime);
      if (f2 && f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, c.currentTime + dur);
      g.gain.setValueAtTime(0.0001, c.currentTime);
      g.gain.exponentialRampToValueAtTime(gain || 0.1, c.currentTime + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      o.connect(g); g.connect(c.destination);
      o.start(); o.stop(c.currentTime + dur + 0.03);
    } catch (e) {}
  }
  function noise(dur, freq, gain, q) {
    if (state.sound === false) return;
    var c = ac();
    if (!c) return;
    try {
      var len = Math.floor(c.sampleRate * dur);
      var buf = c.createBuffer(1, len, c.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = c.createBufferSource();
      src.buffer = buf;
      var bp = c.createBiquadFilter();
      bp.type = "bandpass"; bp.frequency.value = freq || 2400; bp.Q.value = q || 0.8;
      var g = c.createGain(); g.gain.value = gain || 0.16;
      src.connect(bp); bp.connect(g); g.connect(c.destination);
      src.start();
    } catch (e) {}
  }
  function sfxTap() { tone(540, 540, 0.045, 0.016, "sine"); }
  function sfxGood() {
    tone(660, 660, 0.09, 0.05);
    setTimeout(function () { tone(880, 880, 0.12, 0.045); }, 85);
    setTimeout(function () { tone(1040, 1040, 0.14, 0.035); }, 175);
  }
  function sfxBad() { tone(300, 260, 0.16, 0.04, "sine"); }
  function sfxPage() { noise(0.2, 2400, 0.05, 0.9); }
  function playApplause() {
    if (state.sound === false) return;
    var a = document.getElementById("sfx-applause");
    if (!a) return;
    try { a.currentTime = 0; var p = a.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  function party(n, applause) {
    var layer = document.getElementById("balloons");
    if (layer) {
      var colors = ["#2fb37a", "#f2b533", "#e8574a", "#3aa7c8", "#8e5bd4", "#f07ea6"];
      for (var i = 0; i < n; i++) {
        var b = document.createElement("div");
        b.className = "balloon";
        b.style.left = (4 + Math.random() * 88) + "%";
        b.style.background = "radial-gradient(circle at 35% 30%, rgba(255,255,255,.75), " + colors[i % colors.length] + ")";
        b.style.animationDelay = (Math.random() * 0.9).toFixed(2) + "s";
        b.style.animationDuration = (3 + Math.random() * 1.5).toFixed(2) + "s";
        layer.appendChild(b);
        (function (el) {
          setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 5400);
        })(b);
      }
      for (var s = 0; s < 6; s++) {
        var st = document.createElement("div");
        st.className = "burst-star";
        st.textContent = "\u2b50";
        st.style.left = (8 + Math.random() * 84) + "%";
        st.style.bottom = (12 + Math.random() * 45) + "%";
        st.style.animationDelay = (Math.random() * 0.5).toFixed(2) + "s";
        layer.appendChild(st);
        (function (el) {
          setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4600);
        })(st);
      }
    }
    if (applause !== false) playApplause();
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var b = t.closest("button");
    if (b && !b.disabled) sfxTap();
  }, true);


  /* ---------- mushaf reader ---------- */
  var mushafInst = null;
  function mushafOpen() {
    var b = document.getElementById("mushaf-box");
    return !!(b && !b.hidden);
  }
  function openMushafScreen() {
    var box = document.getElementById("mushaf-box");
    var cl = document.getElementById("mushaf-close");
    if (!box || typeof window.openMushaf !== "function") return;
    box.hidden = false;
    if (cl) cl.hidden = false;
    if (!mushafInst) {
      try { mushafInst = window.openMushaf(box, { page: 0, sound: true }); } catch (e) { mushafInst = null; }
    }
    try { history.pushState({ app: 1, mushaf: 1 }, ""); } catch (e) {}
  }
  function closeMushaf() {
    if (mushafInst && mushafInst.destroy) { try { mushafInst.destroy(); } catch (e) {} }
    mushafInst = null;
    var box = document.getElementById("mushaf-box");
    var cl = document.getElementById("mushaf-close");
    if (box) { box.hidden = true; box.innerHTML = ""; }
    if (cl) cl.hidden = true;
  }

  /* ---------- الإعدادات ---------- */
  var FS_LABELS = { 1: "صغير", 2: "عادي", 3: "كبير", 4: "أكبر" };
  function reciterLabel() {
    var n = "";
    REC.forEach(function (r) { if (r.k === state.reciter) n = r.name; });
    return n;
  }
  function resetProgress() {
    state.stars = {}; state.done = {}; state.stickers = []; state.last = null; state.gameStars = {};
    save(); renderHome(); renderStars();
  }
  function setSwRow(id, ico, label, sub, on) {
    return '<div class="set-row"><span class="sr-ico" aria-hidden="true">' + ico + "</span>" +
      '<span class="sr-lbl">' + label + (sub ? '<span class="sr-sub">' + sub + "</span>" : "") + "</span>" +
      '<button class="switch' + (on ? " on" : "") + '" id="' + id + '" type="button" role="switch" aria-checked="' +
      (on ? "true" : "false") + '" aria-label="' + label + '"></button></div>';
  }
  function setBtnRow(ico, label, sub, btns, subId) {
    return '<div class="set-row"><span class="sr-ico" aria-hidden="true">' + ico + "</span>" +
      '<span class="sr-lbl">' + label + '<span class="sr-sub"' + (subId ? ' id="' + subId + '"' : "") + ">" +
      (sub || "") + "</span></span>" +
      '<span class="set-btns">' + btns + "</span></div>";
  }
  function renderSettings() {
    var root = document.getElementById("settings-root");
    if (!root) return;
    var q = function (s) { return root.querySelector(s); };
    var qa = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var fsBtns = "";
    for (var i = 1; i <= 4; i++) {
      fsBtns += '<button class="mini-btn' + (state.fontSize === i ? " on" : "") + '" type="button" data-fs="' + i + '">' + FS_LABELS[i] + "</button>";
    }
    root.innerHTML =
      '<div class="set-card">' +
        setSwRow("sw-dark", "🌙", "الوضع الليلي", "ريّح عينك بالليل", dark) +
        setSwRow("sw-sound", "🔊", "الأصوات والمؤثرات", "كليكات وأصوات التشجيع", state.sound !== false) +
        '<div class="set-row col"><div class="sr-head"><span class="sr-ico" aria-hidden="true">🔤</span>' +
          '<span class="sr-lbl">حجم خط المصحف<span class="sr-sub">كبّر الكلام لو طفلك محتاج</span></span></div>' +
          '<div class="fs-opts">' + fsBtns + "</div></div>" +
      "</div>" +
      '<div class="set-card">' +
        setBtnRow("🎙️", "القارئ", reciterLabel(), '<button class="mini-btn" id="set-reciter" type="button">تغيير</button>') +
        setBtnRow("📥", "الصوت من غير إنترنت", "بيتحسب من التخزين على الجهاز", '<button class="mini-btn" id="set-offline" type="button">إدارة</button>', "set-off-sub") +
      "</div>" +
      '<div class="set-card">' +
        setBtnRow("⭐", "نجومي", ar(countDone()) + " سورة أتممتها", '<button class="mini-btn" id="set-stars" type="button">شوف</button>') +
        setBtnRow("🧹", "مسح التقدّم", "هيمسح النجوم والسور المحفوظة من الجهاز", '<button class="mini-btn danger" id="set-reset" type="button">مسح</button>') +
      "</div>" +
      '<div class="set-card">' +
        setBtnRow("📲", "ثبّت التطبيق", "على الموبايل أو الكمبيوتر", '<button class="mini-btn" id="set-install" type="button">تثبيت</button>', "set-inst-sub") +
        '<div class="set-row"><span class="sr-ico" aria-hidden="true">ℹ️</span><span class="sr-lbl">دار الريان لتحفيظ القرآن<span class="sr-sub">النسخة ' + APP_VER + ' · بدون إعلانات · يشتغل أوفلاين</span></span></div>' +
      "</div>" +
      '<p class="set-note">كل حاجة محفوظة على جهازك بس. مفيش حسابات ولا إعلانات.</p>';

    var offSub = q("#set-off-sub");
    if (offSub) {
      if (DB && cur.surah && DB.surahs[cur.surah]) {
        var sn = cur.surah;
        cachedCount(state.reciter, sn).then(function (c) {
          if (offSub) offSub.textContent = "متخزّن " + ar(c) + " آية من سورة " + DB.surahs[sn].name;
        });
      } else {
        offSub.textContent = "افتح سورة عشان تنزّل صوتها";
      }
    }

    var swD = q("#sw-dark");
    if (swD) swD.onclick = function () {
      var m = window.DR_THEME ? window.DR_THEME.toggle() : (dark ? "light" : "dark");
      var on = m === "dark";
      swD.classList.toggle("on", on);
      swD.setAttribute("aria-checked", on ? "true" : "false");
    };

    var swS = q("#sw-sound");
    if (swS) swS.onclick = function () {
      state.sound = !(state.sound !== false);
      save();
      var on = state.sound !== false;
      swS.classList.toggle("on", on);
      swS.setAttribute("aria-checked", on ? "true" : "false");
      if (on) sfxGood();
    };

    qa("[data-fs]").forEach(function (b) {
      b.onclick = function () {
        state.fontSize = Number(b.getAttribute("data-fs"));
        save(); applyFont();
        qa("[data-fs]").forEach(function (x) { x.classList.toggle("on", x === b); });
      };
    });

    var recBtn = q("#set-reciter");
    if (recBtn) recBtn.onclick = function () { openSheet(); };
    var offBtn = q("#set-offline");
    if (offBtn) offBtn.onclick = function () { openSheet(); };

    var starsBtn = q("#set-stars");
    if (starsBtn) starsBtn.onclick = function () { renderStars(); show("screen-stars"); };

    var rst = q("#set-reset");
    if (rst) rst.onclick = function () {
      if (confirm("هنمسح النجوم والسور المحفوظة من الجهاز ده. متأكد؟")) {
        resetProgress();
        renderSettings();
      }
    };

    var ins = q("#set-install");
    var insSub = q("#set-inst-sub");
    if (ins) ins.onclick = function () {
      if (deferred) { deferred.prompt(); deferred = null; if (insSub) insSub.textContent = "اتطلب التثبيت، كمّل من رسالة المتصفح"; }
      else if (insSub) insSub.textContent = "من قائمة المتصفح: «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»";
    };
  }
  function openSheet() {
    var sh = document.getElementById("sheet");
    if (sh) sh.hidden = false;
    offStatus();
  }

  /* ---------- boot ---------- */
  function boot(data) {
    DB = data;
    load();
    $$("#repeat-opts button").forEach(function (x) { x.classList.toggle("on", Number(x.dataset.rep) === state.repeat); });
    renderReciters();
    renderHome();
    renderStars();
    renderSettings();
    $("#btn-continue").onclick = function () {
      if (state.last && DB.surahs[state.last.surah]) openSurah(state.last.surah, state.last.ayah);
    };
    $$("[data-back]").forEach(function (b) { b.onclick = back; });
    var gnext = document.getElementById("game-next");
    if (gnext) gnext.onclick = function () { renderGame(); };
    var glisten = document.getElementById("game-listen");
    if (glisten) glisten.onclick = function () { playAyah(); };
    $$("#game-tabs button").forEach(function (b) {
      b.onclick = function () {
        gm.type = b.dataset.g;
        $$("#game-tabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
        renderGame();
      };
    });
    var tNextBtn = document.getElementById("test-next");
    if (tNextBtn) tNextBtn.onclick = function () {
      var n = DB.surahs[cur.surah].a.length;
      cur.ayah = (cur.ayah + 1) % n;
      renderAyat();
      markAyah();
      loadAudio();
      renderTest();
    };
    var tListenBtn = document.getElementById("test-listen");
    if (tListenBtn) tListenBtn.onclick = function () { playAyah(); };
    var tRevealBtn = document.getElementById("test-reveal");
    if (tRevealBtn) tRevealBtn.onclick = function () {
      var box = document.getElementById("test-body");
      if (!box || box.querySelector(".test-full")) return;
      var a2 = DB.surahs[cur.surah].a[cur.ayah];
      var d = document.createElement("div");
      d.className = "g-ayah test-full";
      d.textContent = a2.w.join(" ");
      box.appendChild(d);
      feedIn("test-feed", "دي الآية كاملة، اقراها كويس");
    };

    var mfBtn = document.getElementById("btn-mushaf");
    if (mfBtn) mfBtn.onclick = openMushafScreen;
    var mfClose = document.getElementById("mushaf-close");
    if (mfClose) mfClose.onclick = closeMushaf;
    var hBtn = document.getElementById("btn-hifz");
    if (hBtn) hBtn.onclick = function () { startIntent("hifz"); };
    var tBtn = document.getElementById("btn-test");
    if (tBtn) tBtn.onclick = function () { startIntent("test"); };
    var stBtn = document.getElementById("btn-stories");
    if (stBtn) {
      stBtn.onclick = function () {
        var root = document.getElementById("stories-root");
        if (root && !root.dataset.ready && typeof window.openStories === "function") {
          window.openStories(root);
          root.dataset.ready = "1";
        }
        show("screen-stories");
      };
    }
    var vBtn = document.getElementById("btn-videos");
    if (vBtn) {
      vBtn.onclick = function () {
        var root = document.getElementById("stories-root");
        if (root && !root.dataset.ready && typeof window.openStories === "function") {
          window.openStories(root, "video");
          root.dataset.ready = "1";
        } else if (typeof window.storiesGo === "function") {
          window.storiesGo("video");
        }
        show("screen-stories");
      };
    }
    $$("[data-go]").forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.go === "stars") { renderStars(); show("screen-stars"); }
        else if (b.dataset.go === "settings") { renderSettings(); show("screen-settings"); }
        else show("screen-sources");
      };
    });
    $("#btn-reset").onclick = function () {
      if (confirm("سيتم مسح كل النجوم والتقدّم من هذا الجهاز. متأكد؟")) {
        resetProgress();
        renderSettings();
      }
    };
  }

  fetch("data.json").then(function (r) { return r.json(); }).then(boot).catch(function (e) {
    document.body.insertAdjacentHTML("afterbegin", '<p style="padding:20px;text-align:center">تعذر تحميل البيانات. افتح التطبيق مرة أخرى مع اتصال بالإنترنت.</p>');
  });

  /* ---------- PWA ---------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
        try { reg.update(); } catch (e) {}
      }).catch(function () {});
    });
    var swReloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (swReloading) return;
      swReloading = true;
      if (sessionStorage.getItem("swReloaded") === "1") return;
      try { sessionStorage.setItem("swReloaded", "1"); } catch (e) {}
      location.reload();
    });
  }
  /* ---------- شريط التثبيت ---------- */
  var deferred = null;
  var IB_KEY = "daralrayan.ib.off";
  var IB_DAYS = 7;
  function ibDismissed() {
    try {
      var t = parseInt(localStorage.getItem(IB_KEY) || "0", 10);
      return !!t && (Date.now() - t) < IB_DAYS * 864e5;
    } catch (e) { return false; }
  }
  function ibStandalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }
  function ibIOS() {
    var ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  }
  function ibMeasure() {
    var b = document.getElementById("install-bar");
    var h = b && !b.hidden ? Math.round(b.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty("--ib-h", h + "px");
  }
  function ibHide() {
    var b = document.getElementById("install-bar");
    if (b) b.hidden = true;
    document.body.classList.remove("has-ib");
    document.documentElement.style.setProperty("--ib-h", "0px");
    ibSyncChip();
  }
  /* الشريط هو الأساس: زرار التثبيت القديم يظهر بس لو الشريط مش ظاهر */
  function ibSyncChip() {
    var c = document.getElementById("btn-install");
    if (!c) return;
    var b = document.getElementById("install-bar");
    c.hidden = !(deferred && !(b && !b.hidden));
  }
  function ibShow() {
    if (ibStandalone() || ibDismissed()) return;
    var b = document.getElementById("install-bar");
    if (!b) {
      b = document.createElement("div");
      b.id = "install-bar";
      b.setAttribute("role", "region");
      b.innerHTML = '<span class="ib-txt"></span>' +
        '<button type="button" class="ib-go">تثبيت</button>' +
        '<button type="button" class="ib-x" aria-label="إغلاق">\u00d7</button>';
      document.body.appendChild(b);
      b.querySelector(".ib-x").onclick = function () {
        try { localStorage.setItem(IB_KEY, String(Date.now())); } catch (e) {}
        ibHide();
      };
      b.querySelector(".ib-go").onclick = function () {
        if (!deferred) return;
        var d = deferred; deferred = null;
        try { d.prompt(); } catch (e) {}
        try {
          if (d.userChoice && d.userChoice.then) d.userChoice.then(function (r) {
            if (r && r.outcome === "accepted") {
              try { localStorage.setItem(IB_KEY, String(Date.now())); } catch (e) {}
              ibHide();
            }
          }).catch(function () {});
        } catch (e) {}
      };
    }
    var txt = b.querySelector(".ib-txt"), go = b.querySelector(".ib-go");
    if (ibIOS()) {
      txt.textContent = "من زر المشاركة \u2b06\ufe0f \u2190 إضافة إلى الشاشة الرئيسية";
      go.hidden = true;
    } else {
      txt.textContent = "ثبّت التطبيق على الموبايل";
      go.hidden = false;
    }
    b.hidden = false;
    document.body.classList.add("has-ib");
    ibMeasure();
    setTimeout(ibMeasure, 300);
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(ibMeasure).catch(function () {}); } catch (e) {}
    ibSyncChip();
  }
  window.addEventListener("resize", ibMeasure);
  window.addEventListener("orientationchange", function () { setTimeout(ibMeasure, 250); });

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferred = e;
    var b = document.getElementById("btn-install");
    b.onclick = function () { if (!deferred) return; deferred.prompt(); deferred = null; b.hidden = true; };
    ibShow();
    ibSyncChip();
  });
  window.addEventListener("appinstalled", function () {
    try { localStorage.removeItem(IB_KEY); } catch (e) {}
    deferred = null;
    document.getElementById("btn-install").hidden = true;
    ibHide();
  });
  if (!ibStandalone() && !ibDismissed() && ibIOS()) ibShow();
})();
