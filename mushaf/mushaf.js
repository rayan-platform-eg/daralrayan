/* Mushaf viewer: Madinah Mushaf (Hafs, KFGQPC QCF V1 page fonts), 3D page turning.
   Pages: 1 (Al-Fatiha) and 542-604 (juz 28, 29, 30). Usage: openMushaf(containerEl, {page:1, sound:true}) */
(function () {
  "use strict";
  var SRC = (document.currentScript && document.currentScript.src) || (location.href.replace(/[^\/]*$/, "") + "mushaf/mushaf.js");
  var BASE = SRC.replace(/[^\/]*$/, "");
  var PW = 460, PH = 690, N_END = 604;
  var PAGES = [1]; for (var q = 542; q <= 604; q++) PAGES.push(q);
  var DATA = null, dataP = null;
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); }
  function pad(n) { return ("00" + n).slice(-3); }
  function $c(cls, tag, html) { var e = document.createElement(tag || "div"); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function ensureCss() {
    if (document.querySelector('link[data-mushaf]')) return;
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = BASE + "mushaf.css?v=2"; l.setAttribute("data-mushaf", "1");
    document.head.appendChild(l);
  }
  function loadData() {
    return dataP || (dataP = fetch(BASE + "data/pages.json").then(function (r) { return r.json(); }).then(function (d) { DATA = d; return d; }));
  }
  var fontP = {};
  function loadFont(p) {
    var fam = "QPC1_p" + pad(p);
    if (fontP[fam]) return fontP[fam];
    var ff = new FontFace(fam, "url(" + BASE + "fonts/p" + pad(p) + ".woff2) format('woff2')");
    document.fonts.add(ff);
    return (fontP[fam] = ff.load().then(function () { return fam; }));
  }
  function bsml() { return document.fonts.load("20px QPC1BSML"); }

  /* ---- render a Quran page into el ---- */
  function renderPage(el, p) {
    return Promise.all([loadData(), loadFont(p), bsml(), document.fonts.load("20px MkAmiri")]).then(function (r) {
      var fam = r[1], lines = DATA[p];
      el.innerHTML = "";
      var pg = $c("mk-page " + (p % 2 ? "mk-odd" : "mk-even") + (p === 1 ? " mk-p1" : ""));
      var box = $c("mk-lines"); pg.appendChild(box);
      var texts = [];
      lines.forEach(function (l) {
        if (l.t === "h") { var h = $c("mk-hd"); h.appendChild($c("", "b", l.n)); box.appendChild(h); texts.push({ hd: h }); }
        else if (l.t === "b") { var b = $c("mk-ln mk-bsml mk-c"); b.appendChild($c("", "span", l.g)); box.appendChild(b); texts.push({ b: b }); }
        else {
          var d = $c("mk-ln"); d.style.fontFamily = "'" + fam + "'";
          l.g.forEach(function (g) { d.appendChild($c("", "span", g)); });
          d.setAttribute("data-w", l.w[0] + ".." + l.w[l.w.length - 1]);
          box.appendChild(d); texts.push({ t: d, n: l.g.length });
        }
      });
      pg.appendChild($c("mk-num", "div", ar(p)));
      el.appendChild(pg);
      // measure at 20px
      pg.style.fontSize = "20px";
      var cw = box.clientWidth, rowH = box.clientHeight / 15, maxNat = 1;
      texts.forEach(function (x) {
        if (!x.t) return;
        var s = 0; Array.prototype.forEach.call(x.t.children, function (c) { s += c.offsetWidth; });
        x.nat = s + (x.n - 1) * 3.6; if (x.nat > maxNat) maxNat = x.nat;
      });
      var fs = Math.min(20 * cw / maxNat * 0.995, p === 1 ? 40 : 34);
      texts.forEach(function (x) {
        if (x.t) {
          x.t.style.fontSize = fs + "px";
          var nat = x.nat * fs / 20;
          if (p === 1 || nat < cw * 0.86) x.t.classList.add("mk-c");
        } else if (x.b) {
          var sp = x.b.firstChild; x.b.style.fontSize = "20px";
          var w20 = sp.offsetWidth || 200;
          x.b.style.fontSize = Math.min(rowH * 0.78, 20 * cw * 0.66 / w20) + "px";
        } else if (x.hd) {
          x.hd.firstChild.style.fontSize = Math.min(rowH * 0.5, 26) + "px";
          if (p === 1) x.hd.firstChild.style.fontSize = "30px";
        }
      });
      pg.style.fontSize = "";
      return pg;
    });
  }

  /* ---- special faces ---- */
  function coverFace() {
    return $c("mk-cover", "div", '<div class="mk-orn">۞</div><h1>المصحف الشريف</h1><p>دار الريان لتحفيظ القرآن</p><p>الفاتحة · قد سمع · تبارك · عمّ</p><div class="mk-orn">۞</div>');
  }
  function tocFace(go) {
    var pg = $c("mk-page mk-even mk-toc");
    pg.appendChild($c("", "h2", "فهرس المصحف"));
    [["الفاتحة", "أمّ الكتاب", 1], ["جزء قد سمع", "الجزء ٢٨", 542], ["جزء تبارك", "الجزء ٢٩", 562], ["جزء عمّ", "الجزء ٣٠", 582]].forEach(function (r) {
      var b = $c("", "button", "<span>" + r[0] + " <small>" + r[1] + "</small></span><small>صفحة " + ar(r[2]) + "</small>");
      b.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
      b.addEventListener("click", function (e) { e.stopPropagation(); go(r[2]); });
      pg.appendChild(b);
    });
    return pg;
  }
  function endFace() { return $c("mk-page mk-odd mk-end", "div", "صَدَقَ اللَّهُ الْعَظِيمُ<br>۞"); }
  function blankPaper(odd) { return $c("mk-page " + (odd ? "mk-odd" : "mk-even")); }

  /* ---- the viewer ---- */
  function openMushaf(container, opts) {
    opts = opts || {};
    ensureCss();
    container.innerHTML = "";
    var root = $c("mk-root"), vp = $c("mk-viewport"), bar = $c("mk-bar");
    root.appendChild(vp); root.appendChild(bar); container.appendChild(root);
    var book = $c("mk-book"), shift = $c("mk-shift"), stage = $c("mk-stage");
    var bl = $c("mk-board mk-board-l"), br = $c("mk-board mk-board-r"), el_ = $c("mk-edge mk-edge-l"), er = $c("mk-edge mk-edge-r");
    shift.appendChild(bl); shift.appendChild(br); shift.appendChild(el_); shift.appendChild(er); shift.appendChild(stage);
    book.appendChild(shift); vp.appendChild(book);

    var sound = opts.sound !== false && localStorage.getItem("mushaf.sound") !== "0";
    var btnNext = $c("", "button", "التالي ›"), btnPrev = $c("", "button", "‹ السابق"), pn = $c("mk-pn"), btnSnd = $c("", "button", sound ? "🔊" : "🔇");
    var sel = $c("", "select"); var ph = $c("", "option", "انتقل إلى…"); ph.value = ""; ph.disabled = true; sel.appendChild(ph);
    [["غلاف", -1], ["الفهرس", 0], ["الفاتحة — صفحة ١", 1], ["جزء قد سمع — ٥٤٢", 542], ["جزء تبارك — ٥٦٢", 562], ["جزء عمّ — ٥٨٢", 582]].forEach(function (o) {
      var op = $c("", "option", o[0]); op.value = o[1]; sel.appendChild(op);
    });
    // RTL bar: first child on the right. prev on right, next on left.
    bar.appendChild(btnPrev); bar.appendChild(pn); bar.appendChild(btnNext); bar.appendChild(sel); bar.appendChild(btnSnd);

    var pending = null, single = false, leaves = [], f = 0, scale = 1, destroyed = false, busy = 0;
    /* paper flip: decoded once, played through WebAudio so it fires on the same frame as the touch */
    var AC = null, buf = null, bufP = null;
    function ctx() {
      if (AC) return AC;
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      try { AC = new C(); } catch (e) { AC = null; }
      return AC;
    }
    function loadBuf() {
      if (bufP) return bufP;
      var c = ctx(); if (!c) return null;
      bufP = fetch(BASE + "flip2.mp3").then(function (r) { return r.arrayBuffer(); }).then(function (b) {
        return new Promise(function (res, rej) { c.decodeAudioData(b, res, rej); });
      }).then(function (d) { buf = d; return d; }).catch(function () { return null; });
      return bufP;
    }
    function paper(g, rate) {
      if (!sound) return;
      var c = ctx(); if (!c) return;
      if (c.state === "suspended") { try { c.resume(); } catch (e) {} }
      var fire = function () {
        if (!buf) return;
        try {
          var s = c.createBufferSource(); s.buffer = buf;
          s.playbackRate.value = rate || (0.97 + Math.random() * 0.06);
          var gn = c.createGain(); gn.gain.value = (g == null ? 1 : g) * 0.5;
          s.connect(gn); gn.connect(c.destination); s.start(0);
        } catch (e) {}
      };
      if (buf) fire(); else if (bufP) bufP.then(fire);
    }
    function play() { paper(); }
    if (sound) { try { loadBuf(); } catch (e) {} }

    /* leaf list: each {front:fn, back:fn, hard:bool, pages:[front,back]} */
    function spec() {
      var L = [];
      if (!single) {
        L.push({ hard: true, front: coverFace, back: function () { return $c("mk-endpaper"); }, fp: -1, bp: -1 });
        L.push({ front: function () { return tocFace(goto); }, back: { p: 1 }, fp: 0, bp: 1 });
        for (var k = 2; k <= 33; k++) { var fr = 540 + 2 * (k - 1); L.push({ front: { p: fr }, back: k < 33 ? { p: fr + 1 } : endFace, fp: fr, bp: fr + 1 }); }
        L[33].bp = 605;
      } else {
        L.push({ hard: true, front: coverFace, back: function () { return $c("mk-endpaper"); }, fp: -1, bp: -2 });
        L.push({ front: function () { return tocFace(goto); }, back: function () { return blankPaper(); }, fp: 0, bp: -2 });
        PAGES.forEach(function (p) { L.push({ front: { p: p }, back: function () { return blankPaper(); }, fp: p, bp: -2 }); });
        L.push({ front: endFace, back: function () { return blankPaper(); }, fp: 605, bp: -2 });
      }
      return L;
    }
    function fill(face, def, odd) {
      if (typeof def === "function") { face.appendChild(def()); return; }
      var ld = $c("mk-load", "div", "…"); face.appendChild(ld);
      var holder = $c(""); holder.style.cssText = "position:absolute;inset:0"; face.appendChild(holder);
      renderPage(holder, def.p).then(function () { ld.remove(); }).catch(function () { ld.textContent = "تعذر التحميل"; });
    }
    function build() {
      stage.innerHTML = ""; leaves = [];
      var S = spec();
      stage.style.width = (single ? PW : 2 * PW) + "px"; stage.style.height = PH + "px";
      book.style.width = shift.style.width = (single ? PW : 2 * PW) + "px"; book.style.height = shift.style.height = PH + "px";
      root.classList.toggle("mk-single", single);
      S.forEach(function (s, i) {
        var lf = $c("mk-leaf"); lf.style.width = PW + "px"; lf.style.height = PH + "px";
        var fr = $c("mk-face"), bk = $c("mk-face mk-bk");
        fr.appendChild($c("mk-shade")); bk.appendChild($c("mk-shade"));
        lf.appendChild(fr); lf.appendChild(bk); stage.appendChild(lf);
        leaves.push({ el: lf, fr: fr, bk: bk, s: s, a: 0, done: false, i: i });
      });
      render();
    }
    function ensure(i) {
      var l = leaves[i]; if (!l || l.done) return; l.done = true;
      fill(l.fr, l.s.front); fill(l.bk, l.s.back);
    }
    function setAngle(l, a) {
      l.a = a;
      l.el.style.transform = "rotateY(" + a + "deg)";
      var s = Math.sin(a * Math.PI / 180), sh = l.fr.firstChild, sb = l.bk.firstChild;
      sh.style.opacity = a < 90 ? (s * 0.6).toFixed(3) : 0; sb.style.opacity = a >= 90 ? (s * 0.6).toFixed(3) : 0;
      l.el.style.visibility = (single && a >= 179.9 && !l.moving) ? "hidden" : "visible";
    }
    var NL = function () { return leaves.length; };
    function layout() {
      var n = NL();
      leaves.forEach(function (l, i) {
        if (!l.moving) { setAngle(l, i < f ? 180 : 0); l.el.style.zIndex = i < f ? i : n - i; }
      });
      el_.style.width = (Math.max(0, n - f) * 0.45 + 1) + "px"; er.style.width = (Math.max(0, f) * 0.45 + 1) + "px";
      br.style.opacity = (!single && f === 0) ? 0 : 1; er.style.opacity = (!single && f === 0) ? 0 : 1;
      var closed = f === 0;
      shift.style.transform = (!single && closed) ? "translateX(" + (PW / 2) + "px)" : "translateX(0)";
      if (!single && f >= n) shift.style.transform = "translateX(" + (-PW / 2) + "px)";
      for (var d = -3; d <= 3; d++) ensure(f + d - (d < 0 ? 0 : 0));
      for (var d2 = -3; d2 <= 2; d2++) ensure(f + d2);
    }
    function curPage() {
      // main visible page (right for spread / top for single)
      var S = leaves; if (!S.length) return null;
      var l = S[Math.max(0, Math.min(f - 1, S.length - 1))];
      return l;
    }
    function label() {
      var l = single ? leaves[Math.min(f, leaves.length - 1)] : leaves[Math.max(0, f - 1)];
      var t;
      if (!single) {
        var R = f > 0 ? leaves[f - 1].s.bp : -9, Lp = f < leaves.length ? leaves[f].s.fp : -9;
        if (f === 0) t = "الغلاف";
        else {
          var arr = []; if (R >= 1 && R <= 604) arr.push(R); if (Lp >= 1 && Lp <= 604) arr.push(Lp);
          t = arr.length ? "صفحة " + arr.map(ar).join(" · ") : (R === 0 || Lp === 0 ? "الفهرس" : "نهاية المصحف");
          if (R === -1 && Lp === 0) t = "الفهرس";
        }
      } else {
        var p = l.s.fp; t = p === -1 ? "الغلاف" : p === 0 ? "الفهرس" : p > 604 ? "نهاية المصحف" : "صفحة " + ar(p);
      }
      pn.textContent = t;
      btnNext.disabled = f >= (single ? leaves.length - 1 : leaves.length);
      btnPrev.disabled = f <= 0;
    }
    function render() { layout(); label(); }

    /* animation */
    function animate(l, to, dur, done) {
      var from = l.a, t0 = performance.now(); l.moving = true; l.el.style.zIndex = 1000; busy++;
      (function step(now) {
        if (destroyed) return;
        var t = Math.min(1, (now - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        setAngle(l, from + (to - from) * e);
        if (t < 1) requestAnimationFrame(step); else { l.moving = false; busy--; if (done) done(); }
      })(t0);
    }
    function flipForward(fast) {
      if (f >= leaves.length) return false; if (single && f >= leaves.length - 1) return false;
      var l = leaves[f]; ensure(f); ensure(f + 1); ensure(f + 2); f++; play();
      animate(l, 180, fast ? 380 : 800, function () { render(); });
      label(); return true;
    }
    function flipBack(fast) {
      if (f <= 0) return false;
      f--; var l = leaves[f]; ensure(f); ensure(f - 1); play();
      animate(l, 0, fast ? 380 : 800, function () { render(); });
      label(); return true;
    }
    function pageToF(p) {
      if (p === -1) return 0;
      if (single) { if (p === 0) return 1; if (p === 1) return 2; return 2 + PAGES.indexOf(p); }
      if (p === 0) return 1;
      if (p === 1) return 2;
      if (p % 2 === 0) return (p - 540) / 2 + 1;
      return (p - 541) / 2 + 1 + 1;
    }
    function goto(p, instant) {
      if (!leaves.length) { pending = p; return; }
      var target = pageToF(p); if (target < 0 || isNaN(target)) return;
      target = Math.max(0, Math.min(target, leaves.length - (single ? 1 : 0)));
      var diff = target - f;
      if (!diff) return;
      if (Math.abs(diff) > 4 || instant) {
        leaves.forEach(function (l) { l.moving = false; }); f = target; play(); render();
        return;
      }
      var go = diff > 0 ? flipForward : flipBack, k = Math.abs(diff), i = 0;
      (function nxt() { if (i++ >= k || destroyed) return; go(true); setTimeout(nxt, 170); })();
    }

    /* sizing */
    function fit() {
      var w = vp.clientWidth, h = vp.clientHeight; if (!w || !h) return;
      var wantSingle = !(w >= 760 && w / h >= 1.15);
      var curPageNow = pending != null ? pending : currentPageId(); pending = null;
      if (wantSingle !== single || !leaves.length) { single = wantSingle; f = 0; build(); if (curPageNow != null) f = Math.max(0, Math.min(pageToF(curPageNow), leaves.length - (single ? 1 : 0))); render(); }
      var bw = (single ? PW : 2 * PW) + 40, bh = PH + 90;
      scale = Math.min(w / bw, h / bh);
      book.style.transform = "translate(-50%,-50%) scale(" + scale + ")";
    }
    function currentPageId() {
      if (!leaves.length) return null;
      if (single) { var p = leaves[Math.min(f, leaves.length - 1)].s.fp; return p; }
      if (f === 0) return -1;
      var R = leaves[f - 1].s.bp; return R;
    }

    /* input: tap + drag */
    var drag = null;
    vp.addEventListener("pointerdown", function (e) {
      if (busy || e.button > 0) return;
      var r = vp.getBoundingClientRect();
      var c = ctx(); if (c && c.state === "suspended") { try { c.resume(); } catch (_) {} } loadBuf();
      drag = { x0: e.clientX, t0: performance.now(), dx: 0, leaf: null, dir: 0, id: e.pointerId, moved: false, x: e.clientX };
      try { vp.setPointerCapture(e.pointerId); } catch (_) {}
    });
    vp.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x0; drag.dx = dx; drag.x = e.clientX;
      var half = (single ? PW : 2 * PW) * scale / 2;
      if (!drag.leaf && Math.abs(dx) > 8) {
        var sr = stage.getBoundingClientRect(), onLeft = drag.x0 < sr.left + sr.width / 2;
        var dir = dx > 0 ? 1 : -1;
        if (!single && ((dir > 0) !== onLeft)) return;
        if (dir > 0 && (f >= leaves.length || (single && f >= leaves.length - 1))) return;
        if (dir < 0 && f <= 0) return;
        drag.dir = dir;
        if (dir > 0) { drag.leaf = leaves[f]; ensure(f); ensure(f + 1); ensure(f + 2); }
        else { drag.leaf = leaves[f - 1]; ensure(f - 1); ensure(f - 2); }
        drag.leaf.moving = true; drag.leaf.el.style.zIndex = 1000; drag.moved = true; drag.x0 = e.clientX; dx = 0; drag.base = drag.dir > 0 ? 0 : 180;
        paper();
      }
      if (drag.leaf) {
        var a = Math.max(0, Math.min(180, drag.base + (e.clientX - drag.x0) / half * 90));
        setAngle(drag.leaf, a); e.preventDefault();
      }
    });
    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      var dt = performance.now() - d.t0;
      if (d.leaf) {
        var l = d.leaf, v = (e.clientX - d.x0) / Math.max(1, dt);
        var fwd = d.dir > 0;
        var complete = fwd ? (l.a > 55 || v > 0.5) : (l.a < 125 && !(v > 0.5) ? true : (v < -0.5));
        if (!fwd) complete = l.a < 125 || v < -0.5;
        if (fwd && v < -0.5) complete = false;
        var target = fwd ? (complete ? 180 : 0) : (complete ? 0 : 180);
        l.moving = true; busy++;
        var newF = fwd ? (complete ? f + 1 : f) : (complete ? f - 1 : f);
        if (!complete) paper(0.32, 0.9);
        busy--; f = newF;
        animate(l, target, 350, function () { render(); });
        label();
      } else if (Math.abs(d.dx) < 8 && dt < 600 && e.type === "pointerup") {
        var sr = stage.getBoundingClientRect(), x = (e.clientX - sr.left) / sr.width;
        if (!single) { if (x < 0.5) flipForward(); else flipBack(); }
        else { if (x < 0.4) flipForward(); else if (x > 0.6) flipBack(); }
      }
    }
    vp.addEventListener("pointerup", endDrag); vp.addEventListener("pointercancel", endDrag);
    function key(e) {
      if (e.key === "ArrowLeft" || e.key === "PageDown") flipForward(); else if (e.key === "ArrowRight" || e.key === "PageUp") flipBack();
    }
    document.addEventListener("keydown", key);
    btnNext.onclick = function () { if (!busy) flipForward(); };
    btnPrev.onclick = function () { if (!busy) flipBack(); };
    btnSnd.onclick = function () { sound = !sound; btnSnd.textContent = sound ? "🔊" : "🔇"; try { localStorage.setItem("mushaf.sound", sound ? "1" : "0"); } catch (_) {} };
    sel.onchange = function () { if (sel.value !== "") goto(+sel.value); sel.selectedIndex = 0; };
    sel.selectedIndex = 0;
    var ro = window.ResizeObserver ? new ResizeObserver(fit) : null; if (ro) ro.observe(vp); else window.addEventListener("resize", fit);

    if (opts.page != null) pending = opts.page;
    fit();
    // idle preload of all pages (offline support: a service worker caches these requests)
    var pre = PAGES.slice(); (function idle() {
      if (destroyed || !pre.length) return; var p = pre.shift();
      loadFont(p).then(function () { setTimeout(idle, 60); }, function () { setTimeout(idle, 500); });
    })();
    loadData();

    return {
      goto: goto, next: flipForward, prev: flipBack,
      destroy: function () { destroyed = true; document.removeEventListener("keydown", key); if (ro) ro.disconnect(); container.innerHTML = ""; },
      _pose: function (a, i) { var l = leaves[i == null ? f : i]; l.moving = true; l.el.style.zIndex = 1000; setAngle(l, a); },
      state: function () { return { f: f, single: single, label: pn.textContent }; }
    };
  }
  openMushaf._renderPage = renderPage;
  window.openMushaf = openMushaf;
})();
