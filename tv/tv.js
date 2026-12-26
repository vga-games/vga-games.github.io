(function() {
  "use strict";
  const doc = document, root = doc.documentElement, GAME = root.dataset.game || "", MODE = root.dataset.tv, HOME = new URL("/tv/", location.href).href;
  const TV = window.TV = {};
  if (!Object.fromEntries) Object.fromEntries = (it) => {
    const o = {};
    for (const [k, v] of it) o[k] = v;
    return o;
  };
  if (!Array.prototype.flat) Array.prototype.flat = function(d = 1) {
    return this.reduce((a, x) => a.concat(Array.isArray(x) && d > 0 ? x.flat(d - 1) : [x]), []);
  };
  if (!Array.prototype.flatMap) Array.prototype.flatMap = function(f, t) {
    return this.map(f, t).flat();
  };
  if (window.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
    let a = Array.isArray(r) ? r : [r || 0];
    a = a.length === 1 ? [a[0], a[0], a[0], a[0]] : a.length === 2 ? [a[0], a[1], a[0], a[1]] : a.length === 3 ? [a[0], a[1], a[2], a[1]] : a;
    const k = Math.min(1, w / (a[0] + a[1] || 1), w / (a[2] + a[3] || 1), h / (a[0] + a[3] || 1), h / (a[1] + a[2] || 1));
    a = a.map((v) => v * k);
    this.moveTo(x + a[0], y);
    this.lineTo(x + w - a[1], y);
    this.arcTo(x + w, y, x + w, y + a[1], a[1]);
    this.lineTo(x + w, y + h - a[2]);
    this.arcTo(x + w, y + h, x + w - a[2], y + h, a[2]);
    this.lineTo(x + a[3], y + h);
    this.arcTo(x, y + h, x, y + h - a[3], a[3]);
    this.lineTo(x, y + a[0]);
    this.arcTo(x, y, x + a[0], y, a[0]);
    this.closePath();
  };
  if (!Element.prototype.getAnimations) {
    const an = Element.prototype.animate, all = /* @__PURE__ */ new WeakMap();
    const REST = { transform: "none", opacity: "1", filter: "none" };
    const full = (k) => {
      if (!Array.isArray(k) || !k.length) return k;
      const f = k.map((x) => {
        const y = Object.assign({}, x);
        for (const p of ["translate", "scale", "rotate"]) delete y[p];
        return y;
      });
      if (f.length === 1) f.unshift({});
      const l = f[f.length - 1], ps = /* @__PURE__ */ new Set();
      f.forEach((x) => Object.keys(x).forEach((p) => {
        if (p in REST) ps.add(p);
      }));
      ps.forEach((p) => {
        if (f[0][p] === void 0) f[0][p] = REST[p];
        if (l[p] === void 0) l[p] = REST[p];
      });
      return f;
    };
    Element.prototype.animate = function(k, o) {
      const a = an.call(this, full(k), o);
      if (!a.finished) try {
        Object.defineProperty(a, "finished", { value: new Promise((r) => {
          a.addEventListener("finish", () => r(a));
          a.addEventListener("cancel", () => r(a));
        }) });
      } catch (e) {
      }
      all.set(this, (all.get(this) || []).concat(a));
      return a;
    };
    Element.prototype.getAnimations = function() {
      return (all.get(this) || []).filter((a) => a.playState !== "idle");
    };
  }
  for (const n of ["setPointerCapture", "releasePointerCapture"]) {
    const f = Element.prototype[n];
    Element.prototype[n] = function(id) {
      try {
        f.call(this, id);
      } catch (e) {
      }
    };
  }
  if (!window.ResizeObserver) window.ResizeObserver = function(f) {
    const l = /* @__PURE__ */ new Map();
    let t = 0;
    const look = () => {
      let hit = false;
      l.forEach((v, e) => {
        const n = e.offsetWidth + "x" + e.offsetHeight;
        if (n !== v) {
          l.set(e, n);
          hit = true;
        }
      });
      if (hit) f([]);
    };
    this.observe = (e) => {
      l.set(e, "");
      requestAnimationFrame(look);
      if (!t) t = setInterval(look, 250);
    };
    this.unobserve = (e) => {
      l.delete(e);
    };
    this.disconnect = () => {
      l.clear();
      clearInterval(t);
      t = 0;
    };
  };
  const css = (p, v) => window.CSS && CSS.supports(p, v);
  let clipN = 0, clipSvg = null;
  TV.clip = (el, d) => {
    if (css("clip-path", "path('M0 0')")) return `path('${d}')`;
    const NS = "http://www.w3.org/2000/svg";
    if (!el._cp) {
      if (!clipSvg || !clipSvg.isConnected) {
        clipSvg = doc.createElementNS(NS, "svg");
        clipSvg.setAttribute("width", 0);
        clipSvg.setAttribute("height", 0);
        clipSvg.style.position = "absolute";
        doc.body.append(clipSvg);
      }
      const c = doc.createElementNS(NS, "clipPath");
      c.id = "tvclip" + ++clipN;
      el._cp = doc.createElementNS(NS, "path");
      c.append(el._cp);
      clipSvg.append(c);
      el._id = c.id;
    }
    el._cp.setAttribute("d", d);
    return `url("${location.href.split("#")[0]}#${el._id}")`;
  };
  {
    const t = doc.createElement("div");
    t.style.cssText = "display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden";
    t.innerHTML = "<i></i><i></i>";
    root.append(t);
    if (t.scrollHeight !== 1) root.classList.add("nofg");
    t.remove();
  }
  if (!css("aspect-ratio", "1") && window.TV_RATIOS) {
    const seen = /* @__PURE__ */ new Map();
    const fit = () => {
      seen.clear();
      for (const [sel, r] of TV_RATIOS) doc.querySelectorAll(sel).forEach((e) => seen.set(e, r));
      seen.forEach((r, e) => {
        if (e.tagName === "CANVAS" && MODE === "canvas") return;
        if (!r) {
          if (e._ar) {
            e.style.height = "";
            e._ar = 0;
          }
          return;
        }
        const w = e.offsetWidth;
        if (!w) return;
        const h = (w / r).toFixed(1) + "px";
        if (e._ar !== h) {
          e.style.height = h;
          e._ar = h;
        }
      });
    };
    let q = 0;
    const later = () => {
      if (!q) q = requestAnimationFrame(() => {
        q = 0;
        fit();
      });
    };
    doc.addEventListener("DOMContentLoaded", () => {
      fit();
      new MutationObserver((l) => {
        if (l.some((m) => m.addedNodes.length)) {
          fit();
          later();
        }
      }).observe(doc.body, { childList: true, subtree: true });
    });
    addEventListener("resize", later);
    addEventListener("load", later);
  }
  const CODE = { 37: "left", 38: "up", 39: "right", 40: "down", 13: "ok", 461: "back", 27: "back", 8: "back", 403: "red", 404: "green", 405: "yellow", 406: "blue", 415: "play", 19: "play", 10252: "play", 413: "back", 10009: "back", 166: "back", 23: "ok", 65376: "ok", 65385: "back", 179: "play" };
  const $ = (s) => doc.querySelector(s), $$ = (s) => [...doc.querySelectorAll(s)];
  const NAME = { left: "ArrowLeft", right: "ArrowRight", up: "ArrowUp", down: "ArrowDown", ok: "Enter" };
  const fire = (type, key) => {
    const e = new KeyboardEvent(type, { key, bubbles: true, cancelable: true });
    e.tv = true;
    window.dispatchEvent(e);
  };
  const tap = (key) => {
    fire("keydown", key);
    fire("keyup", key);
  };
  const point = (el, type, x, y) => {
    const r = el.getBoundingClientRect();
    el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 77, pointerType: "touch", button: 0, clientX: x === void 0 ? r.left + r.width / 2 : x, clientY: y === void 0 ? r.top + r.height / 2 : y }));
  };
  const L = (a, e) => root.lang === "en" ? e : a;
  const SEL = "button:not([disabled]):not(.zs),a[href]:not([target=_blank]),input:not([type=file]),select,textarea,summary,.zone,.hole,.pzp:not(.done)";
  const layer = () => {
    for (const s of [".tvpair", ".tvmenu", ".askbox", ".intro", ".royal", ".chwin", ".party", ".lvlup", "#xoq", ".result"]) {
      const l = $$(s).filter((e) => e.children.length && e.offsetParent !== null || e.children.length && getComputedStyle(e).position === "fixed");
      if (l.length) return l[l.length - 1];
    }
    return doc.body;
  };
  const shown = (e) => {
    const r = e.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== "hidden" && !e.classList.contains("gone") && e.tabIndex !== -2;
  };
  const items = () => {
    const l = [...layer().querySelectorAll(SEL)].filter(shown);
    return grab ? l.filter((e) => e === grab) : l;
  };
  let cur = null, last = "", lastRect = null;
  const sig = (e) => {
    if (!e || !e.isConnected) return "";
    if (e.id) return "#" + e.id;
    for (const a of ["i", "k", "g", "id", "l", "h", "n", "s", "v", "a", "bg", "mode", "lv", "sd"]) if (e.dataset[a] !== void 0) return `${e.tagName.toLowerCase()}[data-${a}="${CSS.escape(e.dataset[a])}"]`;
    return "";
  };
  function mark(e, how) {
    if (cur && cur !== e) cur.classList.remove("tvf");
    cur = e;
    if (!e) return;
    e.classList.add("tvf");
    last = sig(e);
    lastRect = e.getBoundingClientRect();
    if (/^(INPUT|TEXTAREA)$/.test(e.tagName) && e.type !== "range" && !how) e.readOnly = true;
    if (e.tabIndex < 0 && !e.hasAttribute("tabindex")) e.tabIndex = -1;
    if (doc.activeElement !== e) try {
      e.focus({ preventScroll: true });
    } catch (x) {
    }
    const r = lastRect, m = innerHeight * 0.06;
    if (r.top < m || r.bottom > innerHeight - m || clipped(e)) e.scrollIntoView({ block: "center", inline: "nearest" });
  }
  const clipped = (e) => {
    for (let p = e.parentElement; p && p !== doc.body; p = p.parentElement) {
      if (p.scrollHeight > p.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(p).overflowY)) {
        const a = e.getBoundingClientRect(), b = p.getBoundingClientRect();
        if (a.top < b.top || a.bottom > b.bottom) return true;
      }
    }
    return false;
  };
  const FIRST = [".tvmenu .btn1", ".splash #msg", "#exNo", "#rAgain", "#cAgain", ".tfnext", ".xoa", ".skipb", "#go:not([disabled])", "#cGo", "#gBack", "#exBack", "#gIn", "#guest", ".tfy", ".tile2:not(.used)", '.sq[data-k="52"]', ".hc:not(.gone)", ".pzp:not(.done)", ".btn.primary[data-l]", ".wsnd", ".hole", "#board .btn.primary", "#board button", ".face", ".c"];
  function first() {
    const l = items();
    if (!l.length) {
      if (cur) cur.classList.remove("tvf");
      cur = null;
      return;
    }
    const lay = layer();
    if (last && lay === doc.body) {
      const e = $(last);
      if (e && l.includes(e)) return mark(e);
      if (lastRect && GAME === "wadi" && cur && cur._page === pageKey()) {
        return mark(near(l, lastRect));
      }
    }
    for (const s of FIRST) {
      const e = l.find((x) => x.matches(s));
      if (e) return mark(e);
    }
    mark(l[0]);
  }
  const pageKey = () => doc.title + $$(".plate").map((p) => p.textContent).join("|");
  const near = (l, r) => l.slice().sort((a, b) => dist(a, r) - dist(b, r))[0], dist = (e, r) => {
    const b = e.getBoundingClientRect();
    return Math.hypot(b.left + b.width / 2 - r.left - r.width / 2, b.top + b.height / 2 - r.top - r.height / 2);
  };
  function move(d) {
    if (!cur || !cur.isConnected || !layer().contains(cur) || !shown(cur)) {
      first();
      return;
    }
    const a = cur.getBoundingClientRect(), H = d === "left" || d === "right", S = d === "right" || d === "down" ? 1 : -1;
    let best = null, bs = 1e9;
    const ac = [a.left + a.width / 2, a.top + a.height / 2];
    for (const e of items()) {
      if (e === cur) continue;
      const b = e.getBoundingClientRect(), bc = [b.left + b.width / 2, b.top + b.height / 2];
      const along = H ? (bc[0] - ac[0]) * S : (bc[1] - ac[1]) * S;
      if (along <= 2) continue;
      const edge = Math.max(0, H ? S > 0 ? b.left - a.right : a.left - b.right : S > 0 ? b.top - a.bottom : a.top - b.bottom);
      const over = H ? Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) : Math.min(a.right, b.right) - Math.max(a.left, b.left);
      if (H ? b.left < a.right - 2 && b.right > a.left + 2 && over <= 0 : b.top < a.bottom - 2 && b.bottom > a.top + 2 && over <= 0) continue;
      const side = over > 0 ? 0 : -over, off = H ? Math.abs(bc[1] - ac[1]) : Math.abs(bc[0] - ac[0]);
      const s = edge + along * 0.15 + side * (H ? 4 : 2) + off * (over > 0 ? 0.12 : 0.35);
      if (s < bs) {
        bs = s;
        best = e;
      }
    }
    if (best) mark(best);
    else if (!H && $(".tvmenu")) {
      const l = items();
      mark(S > 0 ? l[0] : l[l.length - 1]);
    } else if (!H) {
      const sc = scroller();
      sc.scrollBy({ top: S * innerHeight * 0.45, behavior: "smooth" });
    }
  }
  const scroller = () => $$(".credits,.txt,.dlg .list").find((e) => e.scrollHeight > e.clientHeight + 4) || doc.scrollingElement;
  function press() {
    const e = cur, lay = layer();
    if (lay !== doc.body && !items().length) {
      lay.click();
      return;
    }
    if (!e || !e.isConnected) {
      first();
      return;
    }
    if (e.classList.contains("pzp")) {
      grabPiece(e);
      return;
    }
    if (e.classList.contains("hole")) {
      point(e, "pointerdown");
      return;
    }
    if (e.classList.contains("hc")) {
      point(e, "pointerdown");
      point(e, "pointerup");
      const z = $(".zone");
      if (z && e.classList.contains("on")) setTimeout(() => mark(near($$(".zone"), e.getBoundingClientRect())), 60);
      return;
    }
    if (e.classList.contains("zone")) {
      e.click();
      const c = $$(".hc").filter(shown);
      if (c.length) setTimeout(() => mark(near($$(".hc").filter(shown), e.getBoundingClientRect())), 350);
      return;
    }
    if (/^(INPUT|TEXTAREA)$/.test(e.tagName) && e.type !== "range") {
      if (e.readOnly) {
        e.readOnly = false;
        e.blur();
        e.focus();
      }
      return "native";
    }
    if (e.tagName === "SELECT") {
      step(e, 1);
      return;
    }
    if (e.type === "range") return;
    e.click();
  }
  function step(e, by) {
    if (e.tagName === "SELECT") {
      e.selectedIndex = (e.selectedIndex + by + e.options.length) % e.options.length;
      e.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
    e.value = Math.max(+e.min, Math.min(+e.max, +e.value + by * 0.1));
    e.dispatchEvent(new Event("input", { bubbles: true }));
    clearTimeout(e._t);
    e._t = setTimeout(() => e.dispatchEvent(new Event("change", { bubbles: true })), 400);
  }
  let grab = null, slot = [0, 0], ghost = null;
  const pzN = () => Math.round(Math.sqrt($(".pzgrid").children.length));
  function slotRect() {
    const b = $("#pzb").getBoundingClientRect(), n = pzN();
    return { left: b.left + slot[1] * b.width / n, top: b.top + slot[0] * b.height / n, width: b.width / n, height: b.height / n };
  }
  function showSlot() {
    const r = slotRect();
    if (!ghost) {
      ghost = doc.createElement("div");
      ghost.className = "tvslot";
      doc.body.append(ghost);
    }
    Object.assign(ghost.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
  }
  function letGo() {
    if (grab) grab.classList.remove("tvgrab");
    grab = null;
    if (ghost) {
      ghost.remove();
      ghost = null;
    }
  }
  function grabPiece(e) {
    grab = e;
    e.classList.add("tvgrab");
    const n = pzN();
    slot = [Math.floor(n / 2), Math.floor(n / 2)];
    showSlot();
    hint();
  }
  function dropPiece() {
    const e = grab, inn = e.firstElementChild, a = e.getBoundingClientRect(), s = slotRect(), x = a.left + a.width / 2, y = a.top + a.height / 2, X = s.left + s.width / 2, Y = s.top + s.height / 2;
    letGo();
    point(inn, "pointerdown", x, y);
    point(inn, "pointermove", X, Y);
    point(inn, "pointerup", X, Y);
    if (!e.classList.contains("done")) {
      setTimeout(() => {
        point(inn, "pointerdown", X, Y);
        point(inn, "pointermove", x, y);
        point(inn, "pointerup", x, y);
        e.classList.remove("tvno");
        void e.offsetWidth;
        e.classList.add("tvno");
        mark(e);
      }, 350);
    } else {
      const l = $$(".pzp:not(.done)");
      if (l.length) mark(near(l, a));
    }
    hint();
  }
  function backDom() {
    if ($(".tvmenu")) {
      closeMenu();
      return;
    }
    if (grab) {
      letGo();
      hint();
      return;
    }
    if (GAME === "mines") {
      go(HOME + "?g=mines");
      return;
    }
    const f = doc.activeElement;
    if (f && /^(INPUT|TEXTAREA)$/.test(f.tagName) && f.type !== "range" && !f.readOnly) {
      f.readOnly = true;
      f.blur();
      mark(f, 1);
      return;
    }
    const lay = layer();
    if (lay !== doc.body) {
      const b2 = lay.querySelector("#pairNo,#exNo,.xoback,#cShut,.skipb,#rGames");
      if (b2) {
        b2.click();
        return;
      }
      if (lay.matches(".party,.royal,.lvlup")) {
        lay.click();
        return;
      }
    }
    if ($("#mFacts")) {
      if ($("#tExit")) $("#tExit").click();
      return;
    }
    const b = $("#tCat") || $("#tLevel") || $("#tGames:not([data-main])");
    if (b && !$("#cat")) {
      b.click();
      return;
    }
    const h = $("#tHome") || $("#cancel") || $("#cBack") || $("#gBack") || $("#gCancel") || $("#mBack");
    if (h) {
      h.click();
      return;
    }
    go(HOME + "?g=wadi");
  }
  const btn = (id) => doc.getElementById(id), playing = () => /إيقاف/.test((btn("bStart") || {}).textContent || "");
  let resume = false, hold = 0;
  function openMenu() {
    if ($(".tvmenu")) return;
    resume = playing();
    if (resume) btn("bStart").click();
    clearInterval(hold);
    hold = setInterval(() => {
      if (!$(".tvmenu")) clearInterval(hold);
      else if (playing()) btn("bStart").click();
    }, 120);
    const m = doc.createElement("div");
    m.className = "tvmenu";
    m.dir = "rtl";
    const picks = $$("#pick .opts").map((o, i) => `<button data-pick="${i}"></button>`).join("");
    m.innerHTML = `<div class="box"><h2>${$("h1").textContent}</h2><button class="btn1" data-do="go"></button><button data-do="mute"></button><button data-do="music"></button>${picks}<button data-do="new">ابدأ من الأول</button><button data-do="help">طريقة اللعب</button><button data-do="home">كل الألعاب</button></div>`;
    doc.body.append(m);
    label();
    m.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset.do;
      if (b.dataset.pick !== void 0) {
        const l = [...$$("#pick .opts")[+b.dataset.pick].children], i = l.findIndex((x) => x.getAttribute("aria-pressed") === "true");
        l[(i + 1) % l.length].click();
        label();
        mark(b);
      } else if (d === "go") closeMenu();
      else if (d === "mute") {
        btn("bMute").click();
        label();
      } else if (d === "music") {
        btn("bMusic").click();
        label();
      } else if (d === "new") location.reload();
      else if (d === "home") go(HOME + "?g=" + GAME);
      else if (d === "help") {
        m.querySelector(".box").innerHTML = `<h2>طريقة اللعب</h2>${$$(".help .card").filter((c) => !/موبايل/.test(c.querySelector("h2").textContent)).map((c) => `<div class="card">${c.innerHTML}</div>`).join("")}<p class="keys">${KEYS[GAME]}</p><p class="keys">${MORE}</p><button class="btn1" data-do="back">رجوع</button>`;
        last = "";
        first();
      } else if (d === "back") {
        m.remove();
        const r = resume;
        openMenu();
        resume = r;
      }
    });
    last = "";
    first();
  }
  function label() {
    const m = $(".tvmenu");
    if (!m) return;
    const q = (s) => m.querySelector(s);
    if (!q("[data-do=go]")) return;
    q("[data-do=go]").textContent = resume ? "كمّل اللعب" : "ارجع للعبة";
    q("[data-do=mute]").textContent = btn("bMute").textContent;
    q("[data-do=music]").textContent = btn("bMusic").textContent;
    $$("#pick .opts").forEach((o, i) => {
      const on = [...o.children].find((x) => x.getAttribute("aria-pressed") === "true");
      q(`[data-pick="${i}"]`).textContent = $$("#pick h2")[i].textContent + ": " + (on ? on.textContent.trim() : "");
    });
  }
  function closeMenu() {
    clearInterval(hold);
    const m = $(".tvmenu");
    if (m) m.remove();
    if (cur && !cur.isConnected) cur = null;
    if (resume && btn("bStart") && !playing()) btn("bStart").click();
    resume = false;
    if (MODE === "canvas" && doc.activeElement) doc.activeElement.blur();
  }
  const K = (k, t) => `<b>${k}</b> ${t}`, A = '<b class="ar">◀▲▼▶</b> ', KEYS = {
    sandline: A + "ارسم الخط · " + K("OK", "وقوف"),
    wallbreaker: '<b class="ar">◀▶</b> المضرب · ' + K("OK", "إطلاق الكورة"),
    scarab: A + "الحركة · " + K("OK", "إيقاف مؤقت"),
    snake: A + "الحركة · " + K("OK", "إيقاف مؤقت"),
    invaders: '<b class="ar">◀▶</b> الحركة · ' + K("OK", "ضرب نار"),
    frog: A + "نط · " + K("OK", "إيقاف مؤقت"),
    mines: A + "التنقل · " + K("OK", "احفر") + " · " + K("OK مطوّل", "علّم اللغم")
  };
  const MORE = "<b>دراع اللعب</b> العصاية للحركة · <b>A</b> = OK · <b>B</b> = رجوع · <b>Start</b> القائمة<br><b>كيبورد</b> الأسهم · المسافة = OK · <b>Esc</b> = رجوع<br><b>ماوس</b> " + (/^(wallbreaker|invaders)$/.test(GAME) ? "حرّكه يمين وشمال، والضغطة = OK" : "اضغط في الناحية اللي عايز تروحها");
  function hint() {
    let h = $(".tvhint");
    if (MODE === "dom" && GAME !== "mines" && GAME !== "wadi") return;
    if (GAME === "wadi") {
      const s = $("#status");
      if (!$("#pz") || !s) return;
      s.textContent = grab ? L("اختار مكان القطعة بالأسهم، واضغط OK تحطها", "Choose the place with the arrows, then press OK") : L("اختار قطعة بالأسهم، واضغط OK تمسكها", "Choose a piece with the arrows, then press OK to lift it");
      return;
    }
    if (!h) {
      h = doc.createElement("div");
      h.className = "tvhint";
      h.dir = "rtl";
      doc.body.append(h);
    }
    h.innerHTML = KEYS[GAME] + " · " + K("رجوع", MODE === "canvas" ? "القائمة" : "كل الألعاب");
  }
  let okAt = 0, okCell = null, backAt = 0;
  const OKSP = (k) => k === "ok" && (GAME === "invaders" || GAME === "sandline") ? " " : NAME[k];
  const editing = () => {
    const ed = doc.activeElement;
    return ed && /^(INPUT|TEXTAREA)$/.test(ed.tagName) && ed.type !== "range" && !ed.readOnly ? ed : null;
  };
  const input = () => {
    root.classList.add("keys");
    root.classList.remove("mouse");
    guard();
  };
  function back() {
    if (TV.onBack && TV.onBack()) return;
    if (MODE === "canvas" && !$(".tvmenu")) openMenu();
    else backDom();
  }
  function down(k, rep) {
    if (k === "back") {
      if (!rep) {
        backAt = Date.now();
        back();
      }
      return;
    }
    if (k === "red" || k === "yellow") {
      if (rep) return;
      const b = btn(k === "red" ? "bMute" : "bMusic");
      if (b) {
        b.click();
        label();
      } else if (k === "yellow" && $("#tBg")) $("#tBg").click();
      return;
    }
    if (MODE === "canvas" && !$(".tvmenu")) {
      if (k === "blue") {
        if (!rep) openMenu();
        return;
      }
      if (k === "green" || k === "play") {
        if (!rep) tap("Enter");
        return;
      }
      if (k === "ok" && rep && GAME !== "invaders") return;
      const ev = new KeyboardEvent("keydown", { key: OKSP(k), bubbles: true, cancelable: true, repeat: rep });
      ev.tv = true;
      window.dispatchEvent(ev);
      return;
    }
    if (k === "blue" || k === "green" || k === "play") {
      if (!rep && k === "green" && GAME === "mines" && btn("bNew")) btn("bNew").click();
      return;
    }
    if (k === "ok") {
      if (rep) return;
      if (grab) {
        dropPiece();
        return;
      }
      if (cur && cur.classList.contains("c") && GAME === "mines") {
        okCell = cur;
        okAt = Date.now();
        point(cur, "pointerdown");
        return;
      }
      press();
      return;
    }
    const ed = editing();
    if (ed) ed.readOnly = true;
    if (grab) {
      const n = pzN();
      slot = [Math.max(0, Math.min(n - 1, slot[0] + (k === "down") - (k === "up"))), Math.max(0, Math.min(n - 1, slot[1] + (k === "right") - (k === "left")))];
      showSlot();
      return;
    }
    if (cur && cur.isConnected && (cur.type === "range" || cur.tagName === "SELECT") && (k === "left" || k === "right")) {
      step(cur, k === "right" === (cur.tagName === "SELECT" ? root.dir !== "rtl" : getComputedStyle(cur).direction !== "rtl") ? 1 : -1);
      return;
    }
    if (TV.onMove && TV.onMove(k)) return;
    move(k);
  }
  function up(k) {
    if (okCell && k === "ok") {
      const c = okCell;
      okCell = null;
      if (c.isConnected) point(c, "pointerup");
      return;
    }
    if (MODE === "canvas" && !$(".tvmenu")) {
      const key = OKSP(k);
      if (key) fire("keyup", key);
    }
  }
  const PLACE = { KeyW: "up", KeyA: "left", KeyS: "down", KeyD: "right", Space: "ok", NumpadEnter: "ok", KeyM: "red", KeyN: "yellow", KeyP: "blue" };
  const WORD = { GoBack: "back", BrowserBack: "back", XF86Back: "back", Select: "ok", Accept: "ok", MediaPlayPause: "play", MediaPlay: "play", ColorF0Red: "red", ColorF1Green: "green", ColorF2Yellow: "yellow", ColorF3Blue: "blue" };
  const keyOf = (e) => CODE[e.keyCode] || WORD[e.key] || (e.ctrlKey || e.altKey || e.metaKey ? "" : PLACE[e.code]);
  addEventListener("keydown", (e) => {
    if (e.tv) return;
    const k = keyOf(e);
    if (!k) return;
    const ed = editing();
    const eat = () => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    if (ed) {
      const plain = PLACE[e.code] && e.code !== "NumpadEnter";
      if (plain || e.keyCode === 8 || k === "left" || k === "right" || k === "ok" && (ed.tagName === "TEXTAREA" || e.isComposing)) return;
      if (k === "ok") {
        ed.readOnly = true;
        return;
      }
    }
    input();
    if (k === "ok" && MODE === "dom" && cur && /^(INPUT|TEXTAREA)$/.test(cur.tagName) && cur.type !== "range" && !e.repeat) {
      eat();
      press();
      return;
    }
    eat();
    down(k, e.repeat);
  }, true);
  addEventListener("keyup", (e) => {
    if (e.tv || editing()) return;
    const k = keyOf(e);
    if (!k) return;
    e.stopImmediatePropagation();
    up(k);
  }, true);
  try {
    const t = window.tizen && tizen.tvinputdevice;
    if (t) for (const n of ["ColorF0Red", "ColorF1Green", "ColorF2Yellow", "ColorF3Blue", "MediaPlayPause", "MediaPlay"]) try {
      t.registerKey(n);
    } catch (e) {
    }
  } catch (e) {
  }
  let leave = "";
  const guarded = () => !!(history.state && history.state.tvg);
  function guard() {
    if (GAME !== "portal" && !guarded() && !leave) try {
      history.pushState({ tvg: 1 }, "");
    } catch (e) {
    }
  }
  function go(u) {
    if (leave) return;
    leave = u;
    if (!guarded()) {
      location.replace(u);
      return;
    }
    setTimeout(() => location.replace(u), 600);
    history.back();
  }
  addEventListener("popstate", () => {
    if (leave) {
      location.replace(leave);
      return;
    }
    if (guarded()) return;
    if (Date.now() - backAt > 700) back();
    if (!leave) guard();
  });
  const PADB = { 0: "ok", 1: "back", 2: "yellow", 3: "flag", 8: "red", 9: "blue", 12: "up", 13: "down", 14: "left", 15: "right" }, held = {};
  let padOn = false;
  function padKeys(p) {
    const s = /* @__PURE__ */ new Set(), a = p.axes;
    p.buttons.forEach((b, i) => {
      if ((b.pressed || b.value > 0.5) && PADB[i]) s.add(PADB[i]);
    });
    const x = a[0] || 0, y = a[1] || 0;
    if (Math.max(Math.abs(x), Math.abs(y)) > 0.55) s.add(Math.abs(x) > Math.abs(y) ? x < 0 ? "left" : "right" : y < 0 ? "up" : "down");
    if (p.mapping !== "standard" && a.length > 9 && Math.abs(a[9]) <= 1.01 && a[9] !== 0) {
      const h = Math.round((a[9] + 1) * 3.5);
      if (h <= 1 || h === 7) s.add("up");
      else if (h >= 3 && h <= 5) s.add("down");
      else s.add(h === 2 ? "right" : "left");
    }
    return s;
  }
  function pads() {
    const now = Date.now(), want = /* @__PURE__ */ new Set();
    let any = false;
    for (const p of navigator.getGamepads() || []) if (p && p.connected !== false) {
      any = true;
      padKeys(p).forEach((k) => want.add(k));
    }
    for (const k in held) if (!want.has(k)) {
      delete held[k];
      if (k !== "flag") up(k);
    }
    want.forEach((k) => {
      if (!held[k]) {
        held[k] = now + 380;
        input();
        if (k === "flag") flag();
        else down(k, false);
      } else if (now > held[k] && /^(up|down|left|right|ok)$/.test(k)) {
        held[k] = now + 110;
        down(k, true);
      }
    });
    padOn = any;
    if (any) requestAnimationFrame(pads);
  }
  const flag = () => {
    const c = cur;
    if (GAME === "mines" && c && c.classList.contains("c")) {
      point(c, "pointerdown");
      setTimeout(() => point(c, "pointerup"), 520);
    } else down("green", false);
  };
  if (navigator.getGamepads) {
    const go1 = () => {
      if (!padOn) {
        padOn = true;
        hint();
        requestAnimationFrame(pads);
      }
    };
    addEventListener("gamepadconnected", go1);
    setInterval(() => {
      if (!padOn && [...navigator.getGamepads() || []].some(Boolean)) go1();
    }, 1500);
  }
  const STEER = /^(snake|scarab|frog|sandline)$/.test(GAME);
  let mx = null;
  addEventListener("mousemove", (e) => {
    const m = e.screenX + "," + e.screenY, old = mx;
    mx = m;
    if (old === null || old === m) return;
    root.classList.remove("keys");
    root.classList.add("mouse");
  }, true);
  addEventListener("mousedown", (e) => {
    guard();
    const t = e.target;
    if (t && /^(INPUT|TEXTAREA)$/.test(t.tagName)) t.readOnly = false;
  }, true);
  if (STEER) addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.target.id !== "scr" || !playing()) return;
    e.stopImmediatePropagation();
    const r = e.target.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tap(Math.abs(x) > Math.abs(y) ? x < 0 ? "ArrowLeft" : "ArrowRight" : y < 0 ? "ArrowUp" : "ArrowDown");
  }, true);
  addEventListener("mouseover", (e) => {
    if (MODE === "canvas" && !$(".tvmenu")) return;
    const t = e.target.closest && e.target.closest(SEL);
    if (t && t !== cur && !grab && layer().contains(t) && shown(t) && !/^(INPUT|TEXTAREA)$/.test(t.tagName) && root.classList.contains("mouse")) mark(t);
  }, true);
  TV.go = go;
  TV.first = first;
  TV.mark = mark;
  TV.items = items;
  TV.layer = layer;
  doc.addEventListener("DOMContentLoaded", () => {
    hint();
    if (GAME && GAME !== "portal" && (MODE === "canvas" || GAME === "mines")) {
      const b = doc.createElement("button");
      b.className = "tvm";
      b.tabIndex = -2;
      b.textContent = MODE === "canvas" ? "☰ القائمة" : "كل الألعاب";
      b.onclick = () => {
        b.blur();
        back();
      };
      doc.body.append(b);
    }
    if (MODE === "canvas") return;
    let q = 0, lay = null;
    const check = () => {
      q = 0;
      if (grab && !grab.isConnected) letGo();
      const l = layer();
      if (l !== lay || !cur || !cur.isConnected || !shown(cur) || cur.disabled) {
        const back2 = l === doc.body && lay !== doc.body;
        lay = l;
        if (!cur || !cur.isConnected || !l.contains(cur) || !shown(cur) || cur.disabled || l !== doc.body) {
          if (!(back2 && cur && cur.isConnected && shown(cur) && !cur.disabled)) first();
        }
      } else if (doc.activeElement === doc.body) try {
        cur.focus({ preventScroll: true });
      } catch (e) {
      }
      if (cur && !cur.classList.contains("tvf")) cur.classList.add("tvf");
      if ($("#pz") && !TV._pz) {
        TV._pz = $("#pz");
        hint();
      } else if (!$("#pz")) TV._pz = null;
    };
    new MutationObserver(() => {
      if (!q) q = setTimeout(check, 40);
    }).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "disabled", "hidden"] });
    setTimeout(check, 60);
  });
})();
