/* ==========================================================================
   RUNNING REPAIRS: page behaviour
   Every business detail comes from js/config.js (window.SITE).
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SITE || {};
  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var NS = "http://www.w3.org/2000/svg";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(id) { return '<svg class="i" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function svgEl(tag, attrs, parent) {
    var el = doc.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ------------------------------------------------------------------------
     1. Fill the page from config
     ------------------------------------------------------------------------ */
  var addressParts = [S.showStreet ? S.street : "", S.area, S.district, S.eircode].filter(Boolean);
  var addressFull = addressParts.join(", ");
  var mapQuery = [S.name].concat(addressParts).join(", ");

  function social(v, base) {
    if (!v) return "";
    return /^https?:\/\//.test(v) ? v : base + String(v).replace(/^@/, "");
  }

  var LINKS = {
    tel: S.phoneIntl ? "tel:" + S.phoneIntl : "",
    sms: S.phoneIntl && S.sms !== false ? "sms:" + S.phoneIntl : "",
    whatsapp: S.whatsapp ? "https://wa.me/" + S.whatsapp : "",
    email: S.email ? "mailto:" + S.email : "",
    facebook: social(S.facebook, "https://www.facebook.com/"),
    instagram: social(S.instagram, "https://www.instagram.com/"),
    reviews: S.placeId ? "https://search.google.com/local/reviews?placeid=" + S.placeId : "",
    writeReview: S.placeId ? "https://search.google.com/local/writereview?placeid=" + S.placeId : "",
    directions: "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(mapQuery) +
      (S.placeId ? "&destination_place_id=" + S.placeId : "")
  };

  $$("[data-site]").forEach(function (el) {
    var v = S[el.getAttribute("data-site")];
    if (v !== undefined && v !== null && v !== "") el.textContent = v;
  });
  $$("[data-href]").forEach(function (el) {
    var v = LINKS[el.getAttribute("data-href")];
    if (v) el.setAttribute("href", v);
    else el.hidden = true;
  });
  $$("[data-show-if]").forEach(function (el) {
    el.hidden = !S[el.getAttribute("data-show-if")];
  });

  // Memberships (hero proof line + About badges)
  var members = (S.memberships || []).filter(function (m) { return m && m.show && m.name; });
  var heroMember = $('[data-membership="0"]');
  if (heroMember) {
    if (members[0]) $("span", heroMember).textContent = members[0].name + " member";
    else heroMember.hidden = true;
  }
  var creds = $("#creds");
  if (creds) {
    var credItems = members.map(function (m) { return { i: "i-shield", t: m.name + " member" }; });
    credItems.push({ i: "i-heart", t: "Whole health, for everyone" });
    credItems.push({ i: "i-pin", t: [S.area, S.district].filter(Boolean).join(", ") });
    creds.innerHTML = credItems.map(function (c) { return "<li>" + icon(c.i) + esc(c.t) + "</li>"; }).join("");
  }

  // Review quote (word for word from config)
  var reviews = (S.reviews || []).filter(function (r) { return r && r.text; });
  var quote = $(".quote");
  if (quote) {
    if (!reviews.length) quote.hidden = true;
    else {
      var qi = 0;
      var showQuote = function () {
        var r = reviews[qi];
        $("#quoteText").textContent = "\u201C" + r.text + "\u201D";
        $("#quoteName").textContent = [r.name, r.source].filter(Boolean).join(", ");
      };
      showQuote();
      if (reviews.length > 1 && !reduceMotion) {
        setInterval(function () { qi = (qi + 1) % reviews.length; showQuote(); }, 8000);
      }
    }
  }

  // Address, hours, parking, map
  if ($("#addrLine") && addressFull) $("#addrLine").textContent = addressFull;
  var hourKeys = Object.keys(S.hours || {});
  if (hourKeys.length && $("#hoursLine")) {
    $("#hoursLine").textContent = hourKeys.map(function (k) { return k + ": " + S.hours[k]; }).join(" · ");
  }
  if (S.parking && $("#parkingRow")) { $("#parkingLine").textContent = S.parking; $("#parkingRow").hidden = false; }
  if ($("#mapFrame")) {
    $("#mapFrame").src = "https://www.google.com/maps?q=" + encodeURIComponent(mapQuery) + "&z=15&output=embed";
  }
  if ($("#year")) $("#year").textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     2. Concept bar
     ------------------------------------------------------------------------ */
  var bar = $("#conceptBar");
  if (bar && S.conceptBanner) {
    var hidden = false;
    try { hidden = sessionStorage.getItem("rr-concept-hidden") === "1"; } catch (e) {}
    if (!hidden) bar.hidden = false;
    $("#conceptClose").addEventListener("click", function () {
      bar.hidden = true;
      try { sessionStorage.setItem("rr-concept-hidden", "1"); } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     3. Header: scrolled state, progress bar, scroll-spy, mobile menu
     ------------------------------------------------------------------------ */
  var header = $("#siteHeader");
  var scrollBar = $("#scrollBar");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle("is-scrolled", y > 8);
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar) scrollBar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  var navLinks = $$(".main-nav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) {
      var sec = $(a.getAttribute("href"));
      if (sec) spy.observe(sec);
    });
  }

  var menu = $("#mobileMenu");
  var menuToggle = $("#menuToggle");
  if (menu && menuToggle && menu.showModal) {
    menuToggle.addEventListener("click", function () {
      menu.showModal();
      menuToggle.setAttribute("aria-expanded", "true");
    });
    $("#menuClose").addEventListener("click", function () { menu.close(); });
    menu.addEventListener("close", function () { menuToggle.setAttribute("aria-expanded", "false"); });
    $$("nav a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.close(); }); });
  }

  /* ------------------------------------------------------------------------
     4. Reveal on scroll
     ------------------------------------------------------------------------ */
  var reveals = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); rio.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { rio.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ------------------------------------------------------------------------
     5. Marquee: duplicate the strip so it loops without a gap
     ------------------------------------------------------------------------ */
  var mq = $("#marquee");
  if (mq) mq.innerHTML += mq.innerHTML;

  /* ------------------------------------------------------------------------
     6. The figure: a simple side-on person built from a handful of poses.
        The hero plays a short story (bent over with a hand on a sore lower
        back, slowly straightening, a long stretch, then calm, easy
        breathing); the body map uses the relaxed pose. Body and neck angles
        are measured from straight up, arm angles from straight down;
        positive means forward (to the right).
     ------------------------------------------------------------------------ */
  function dir(a) { return [Math.sin(a), Math.cos(a)]; }
  function upward(a) { return [Math.sin(a), -Math.cos(a)]; }
  function along(p, d, l) { return [p[0] + d[0] * l, p[1] + d[1] * l]; }
  function lerp(a, b, w) { return a + (b - a) * w; }
  function mixPt(a, b, w) { return [lerp(a[0], b[0], w), lerp(a[1], b[1], w)]; }
  function smooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function unit(p, q) { var dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; }
  function frontOf(p, q) { var v = unit(p, q); return [v[1], -v[0]]; } // the forward side of a limb
  function backOf(p, q) { var v = unit(p, q); return [-v[1], v[0]]; }

  // Two-bone reach from p towards q. side +1 bends the joint forward (knees),
  // -1 bends it back (elbows). Returns [joint, end].
  function reach(p, q, l1, l2, side) {
    var v = unit(p, q), d = Math.max(1e-3, Math.min(Math.hypot(q[0] - p[0], q[1] - p[1]), (l1 + l2) * 0.999));
    var c = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))), sn = Math.sqrt(1 - c * c);
    var perp = [side * v[1], -side * v[0]];
    return [[p[0] + (v[0] * c + perp[0] * sn) * l1, p[1] + (v[1] * c + perp[1] * sn) * l1], along(p, v, d)];
  }

  // Poses. hipX: hip ahead of the feet; drop: knees bent; lean, neck: angles
  // (radians); hunch: how rounded the back is; rise: up on the toes; ache:
  // how sore; calm: how much easy breathing shows. Arms are [angle, reach]
  // or a place on the body: "back" (hand on the lower back), "thigh".
  var POSES = {
    sore: { hipX: -16, drop: 12, lean: 0.56, hunch: 1, neck: 0.7, rise: 0, ache: 1, calm: 0, near: "back", far: "thigh" },
    wince: { hipX: -18, drop: 15, lean: 0.63, hunch: 1.1, neck: 0.82, rise: 0, ache: 1, calm: 0, near: "back", far: "thigh" },
    easing: { hipX: -8, drop: 7, lean: 0.24, hunch: 0.55, neck: 0.3, rise: 0, ache: 0.45, calm: 0.2, near: "back", far: [0.16, 118] },
    tall: { hipX: 0, drop: 1.5, lean: 0.02, hunch: 0.08, neck: 0.06, rise: 0, ache: 0, calm: 0.6, near: [0.07, 119], far: [-0.03, 119] },
    open: { hipX: -2, drop: 1, lean: -0.04, hunch: -0.2, neck: -0.05, rise: 0, ache: 0, calm: 1, near: [-0.22, 118], far: [-0.3, 118] },
    stretch: { hipX: 2, drop: 0, lean: -0.07, hunch: -0.28, neck: -0.16, rise: 9, ache: 0, calm: 1, near: [2.96, 121], far: [2.86, 121] },
    relax: { hipX: 0, drop: 1.5, lean: 0.03, hunch: 0.05, neck: 0.08, rise: 0, ache: 0, calm: 1, near: [0.1, 117], far: [0.01, 117] },
    // body map: the near arm a little forward so it doesn't hide the back and hip
    stand: { hipX: 0, drop: 1, lean: 0.03, hunch: 0.05, neck: 0.08, rise: 0, ache: 0, calm: 0, near: [0.24, 116], far: [-0.06, 117] }
  };
  var NUM = ["hipX", "drop", "lean", "hunch", "neck", "rise", "ache", "calm"];
  function pose(name, t) {
    if (name !== "sore") return POSES[name];
    // Sore: short, guarded breaths that make it fold a little further
    var w = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / 1.9), A = POSES.sore, B = POSES.wince, P = {};
    NUM.forEach(function (k) { P[k] = lerp(A[k], B[k], w); });
    P.near = A.near; P.far = A.far;
    return P;
  }

  // The hero's story in seconds, then a gentle loop of stretches for good
  var STORY = [[0, "sore"], [2.8, "sore"], [4.8, "easing"], [5.6, "easing"], [7.2, "tall"], [7.6, "tall"],
    [8.6, "open"], [9.2, "open"], [10.8, "stretch"], [11.6, "stretch"], [13.4, "relax"]];
  var CALM = STORY[STORY.length - 1][0];
  var IDLE = [[0, "relax"], [5, "relax"], [6.2, "open"], [6.8, "open"], [8.8, "stretch"], [9.8, "stretch"], [12.2, "relax"], [15, "relax"]];
  function keysAt(keys, t, clock) {
    var i = 0;
    while (i < keys.length - 1 && keys[i + 1][0] <= t) i++;
    if (i === keys.length - 1) return { A: pose(keys[i][1], clock), B: null, w: 0 };
    var a = keys[i], b = keys[i + 1];
    return { A: pose(a[1], clock), B: pose(b[1], clock), w: smooth((t - a[0]) / (b[0] - a[0])) };
  }
  function storyAt(t) {
    return t < CALM ? keysAt(STORY, t, t) : keysAt(IDLE, (t - CALM) % IDLE[IDLE.length - 1][0], t);
  }

  function bezAt(G, k) {
    var a = (1 - k) * (1 - k), b = 2 * k * (1 - k), c = k * k;
    return [a * G.H0[0] + b * G.ctrl[0] + c * G.S[0], a * G.H0[1] + b * G.ctrl[1] + c * G.S[1]];
  }
  // Body, legs and head for a pose; o = { scale, hx, ground }
  function bodyAt(P, o, breath) {
    var s = o.scale, G = { s: s, ache: P.ache, breath: breath, rise: P.rise };
    // Feet: toes stay put; rising onto them lifts the ankles
    var th = Math.asin(Math.min(1, P.rise / 30)), f = [Math.cos(th), Math.sin(th)];
    function foot(x) {
      var T = [x + 30 * s, o.ground - 8 * s], A = along(T, f, -30 * s);
      return { A: A, T: T, B: along(A, f, -8 * s) };
    }
    var nf = foot(o.hx + 8 * s), ff = foot(o.hx - 10 * s);
    var lean = P.lean - 0.025 * breath, neck = P.neck - 0.03 * breath;
    G.u = upward(lean); G.front = [Math.cos(lean), Math.sin(lean)]; G.back = [-G.front[0], -G.front[1]];
    G.H = [o.hx + P.hipX * s, (nf.A[1] + ff.A[1]) / 2 - (203.4 - P.drop) * s];
    var len = (118 + 3 * breath) * s;
    G.H0 = along(G.H, G.u, 6 * s);
    G.S = along(G.H, G.u, len);
    G.ctrl = along(along(G.H, G.u, len * 0.55), G.back, P.hunch * 24 * s);
    G.neckDir = upward(neck);
    G.C = along(G.S, G.neckDir, 44 * s);
    G.R = along(along(G.S, G.u, -8 * s), G.front, Math.max(0, P.hunch) * 4 * s);
    [["near", nf], ["far", ff]].forEach(function (x) {
      var r = reach(G.H, x[1].A, 104 * s, 100 * s, 1);
      G[x[0]] = { K: r[0], A: r[1], T: x[1].T, B: x[1].B };
    });
    return G;
  }
  // Where an arm points: [angle from straight down, reach in px]
  function armAim(spec, G, breath) {
    var s = G.s, to;
    if (spec === "back") to = along(bezAt(G, 0.2), G.back, 23 * s);
    else if (spec === "thigh") to = along(mixPt(G.H, G.far.K, 0.74), frontOf(G.H, G.far.K), 13 * s);
    else return [spec[0] + 0.035 * breath, spec[1] * s];
    return [Math.atan2(to[0] - G.R[0], to[1] - G.R[1]), Math.hypot(to[0] - G.R[0], to[1] - G.R[1])];
  }
  function armAt(G, a, b, w, breath) {
    var p = armAim(a, G, breath), q = b ? armAim(b, G, breath) : p;
    var W = along(G.R, dir(lerp(p[0], q[0], w)), lerp(p[1], q[1], w));
    var r = reach(G.R, W, 66 * G.s, 56 * G.s, -1);
    return { E: r[0], W: r[1] };
  }
  function figureAt(k, o, breathClock) {
    var P = {}, B = k.B || k.A;
    NUM.forEach(function (n) { P[n] = lerp(k.A[n], B[n], k.w); });
    var breath = breathClock == null ? 0 : (0.5 - 0.5 * Math.cos(2 * Math.PI * breathClock / 5)) * P.calm;
    var G = bodyAt(P, o, breath);
    G.nearArm = armAt(G, k.A.near, B.near, k.w, breath);
    G.farArm = armAt(G, k.A.far, B.far, k.w, breath);
    return G;
  }
  function stillFigure(name, o) { return figureAt({ A: POSES[name], B: null, w: 0 }, o, null); }

  function buildFigure(g, c, s) {
    function line(col, w) { return svgEl("line", { stroke: col, "stroke-width": (w * s).toFixed(1), "stroke-linecap": "round" }, g); }
    var f = {};
    f.farUpper = line(c.skinFar, 16); f.farFore = line(c.skinFar, 14);
    f.farThigh = line(c.pantsFar, 29); f.farShin = line(c.pantsFar, 24); f.farFoot = line(c.shoeFar, 13);
    f.nearThigh = line(c.pants, 30); f.nearShin = line(c.pants, 25); f.nearFoot = line(c.shoe, 13);
    f.neck = line(c.skin, 13);
    f.torso = svgEl("path", { fill: "none", stroke: c.top, "stroke-width": (44 * s).toFixed(1), "stroke-linecap": "round" }, g);
    f.head = svgEl("circle", { r: (24 * s).toFixed(1), fill: c.skin }, g);
    f.nearUpper = line(c.skin, 17); f.nearFore = line(c.skin, 15);
    return f;
  }
  function setLine(l, a, b) {
    l.setAttribute("x1", a[0].toFixed(1)); l.setAttribute("y1", a[1].toFixed(1));
    l.setAttribute("x2", b[0].toFixed(1)); l.setAttribute("y2", b[1].toFixed(1));
  }
  function pt(p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }
  function drawFigure(f, G) {
    setLine(f.farUpper, G.R, G.farArm.E); setLine(f.farFore, G.farArm.E, G.farArm.W);
    setLine(f.farThigh, G.H, G.far.K); setLine(f.farShin, G.far.K, G.far.A); setLine(f.farFoot, G.far.B, G.far.T);
    setLine(f.nearThigh, G.H, G.near.K); setLine(f.nearShin, G.near.K, G.near.A); setLine(f.nearFoot, G.near.B, G.near.T);
    setLine(f.neck, G.S, G.C);
    f.torso.setAttribute("d", "M" + pt(G.H0) + "Q" + pt(G.ctrl) + " " + pt(G.S));
    f.head.setAttribute("cx", G.C[0].toFixed(1)); f.head.setAttribute("cy", G.C[1].toFixed(1));
    setLine(f.nearUpper, G.R, G.nearArm.E); setLine(f.nearFore, G.nearArm.E, G.nearArm.W);
  }

  // Where each area sits on a figure (body-map zones and the hero's four pillars)
  function spotAt(G, id) {
    var s = G.s, n = G.near;
    switch (id) {
      case "wellbeing": return along(G.C, G.neckDir, 46 * s); // just above the head: the mind
      case "head": return along(along(G.C, G.front, 10 * s), G.neckDir, -9 * s); // jaw
      case "neck": return along(along(G.S, G.neckDir, 4 * s), G.back, 17 * s);
      case "health": return along(along(G.S, G.u, -38 * s), G.front, 16 * s);
      case "back": case "pain": return along(bezAt(G, 0.24), G.back, 19 * s);
      case "hip": return along(along(G.H, G.u, -4 * s), G.back, 22 * s);
      case "ham": return along(mixPt(G.H, n.K, 0.55), backOf(G.H, n.K), 13 * s);
      case "knee": case "sports": return along(n.K, frontOf(G.H, n.A), 14 * s);
      case "calf": return along(mixPt(n.K, n.A, 0.36), backOf(n.K, n.A), 11 * s);
      case "heel": return along(n.B, [1, 0], 3 * s);
    }
    return G.H;
  }

  function makeSpot(parent, id, r, col) {
    var g = svgEl("g", { "class": "spot", "data-spot": id }, parent);
    svgEl("circle", { "class": "spot-pulse", r: r + 2, fill: "none", stroke: col, "stroke-width": 2 }, g);
    svgEl("circle", { "class": "spot-ring", r: r, fill: col, "fill-opacity": ".25", stroke: col, "stroke-width": 2 }, g);
    svgEl("circle", { r: r * 0.36, fill: "#FFFFFF" }, g);
    return g;
  }
  function placeSpot(g, p) { g.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")"); }

  var HERO_COLORS = { skin: "#3A322C", skinFar: "#A39789", top: "#B4613C", pants: "#4F6B5A", pantsFar: "#93A898", shoe: "#3A322C", shoeFar: "#A39789" };
  var MAP_COLORS = { skin: "#F3EDE3", skinFar: "#6F7E76", top: "#C96A43", pants: "#8FAE98", pantsFar: "#4D6357", shoe: "#F3EDE3", shoeFar: "#6F7E76" };

  /* ---- 6a. Hero: stiff and sore, then straightening, a long stretch and
          calm, easy breathing, which it keeps ---- */
  (function hero() {
    var body = $("#figBody"), spotsG = $("#figSpots"), scene = $("#scene");
    if (!body || !spotsG) return;
    var glow = $("#soreGlow"), sun = $("#heroFigure .sun"), shadow = $("#figShadow");
    var cfg = { scale: 0.94, hx: 292, ground: 472 };
    var F = buildFigure(body, HERO_COLORS, cfg.scale);
    var order = ["pain", "wellbeing", "health", "sports"];
    var spots = {};
    order.forEach(function (id) { spots[id] = makeSpot(spotsG, id, 11, "#3F6B55"); });
    var chips = {};
    $$("#heroChips li").forEach(function (li) { chips[li.getAttribute("data-spot")] = li; });
    var clock = 0, active = -1, last = 0, raf = 0;

    function setActive(i) {
      active = i;
      order.forEach(function (id, j) {
        spots[id].classList.toggle("is-on", j === i);
        if (chips[id]) chips[id].classList.toggle("is-on", j === i);
      });
    }
    function render(G, t) {
      drawFigure(F, G);
      order.forEach(function (id) { placeSpot(spots[id], spotAt(G, id)); });
      if (glow) {
        var p = spotAt(G, "pain");
        glow.setAttribute("cx", p[0].toFixed(1)); glow.setAttribute("cy", p[1].toFixed(1));
        glow.setAttribute("opacity", (G.ache * (0.8 + 0.2 * Math.sin(t * 4.2))).toFixed(3));
      }
      if (sun) sun.setAttribute("r", (190 + 8 * G.breath).toFixed(1));
      if (shadow) shadow.setAttribute("rx", (74 - 1.4 * G.rise).toFixed(1));
      // "Pain relief" stays lit while it's sore, then the four take turns
      var i = t < CALM ? 0 : Math.floor((t - CALM) / 2.8 + 1) % order.length;
      if (i !== active) setActive(i);
    }
    function frame(ts) {
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
      last = ts;
      clock += dt;
      render(figureAt(storyAt(clock), cfg, clock), clock);
      raf = requestAnimationFrame(frame);
    }
    // One loop at most: a quick tab switch must not leave a second one running
    function start() { if (!raf && !reduceMotion) { last = 0; raf = requestAnimationFrame(frame); } }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

    if (reduceMotion) { render(stillFigure("relax", cfg), CALM + 1); setActive(0); return; }
    render(figureAt(storyAt(0), cfg, 0), 0);

    var visible = true;
    if ("IntersectionObserver" in window && scene) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible && !doc.hidden) start(); else stop();
      }).observe(scene);
    } else start();
    doc.addEventListener("visibilitychange", function () {
      if (doc.hidden) stop(); else if (visible) start();
    });
  })();

  /* ------------------------------------------------------------------------
     7. "Sound familiar?" checklist + repair ticket
     ------------------------------------------------------------------------ */
  var TICKS = [
    { say: "My back, neck or shoulders are stiff from the desk or the car", note: "Stiff back, neck or shoulders (desk / driving)" },
    { say: "I carry a lot of stress and find it hard to switch off", note: "Stress, hard to switch off" },
    { say: "I'm not sleeping as well as I'd like", note: "Not sleeping as well as I'd like" },
    { say: "Aches and pains that have hung around for weeks", note: "Aches and pains for weeks" },
    { say: "An old injury that keeps coming back", note: "Old injury that keeps coming back" },
    { say: "I run or play sport, and something's starting to hurt", note: "Running / sport, something starting to hurt" },
    { say: "I'd like to move more freely, without the stiffness", note: "Would like to move more freely" },
    { say: "I'd like to look and feel more refreshed", note: "Interested in facial renewal acupuncture" }
  ];
  var picked = [];
  (function ticket() {
    var box = $("#ticks");
    if (!box) return;
    var lines = $("#ticketLines"), empty = $("#ticketEmpty"), stamp = $("#ticketStamp"), btn = $("#ticketBook");
    var now = new Date();
    $("#ticketDate").textContent = now.toLocaleDateString("en-IE", { day: "numeric", month: "short", year: "numeric" });
    $("#ticketNo").textContent = String(1000 + (Math.floor(now.getTime() / 86400000) % 9000));

    box.innerHTML = TICKS.map(function (t, i) {
      return '<button type="button" class="tick" aria-pressed="false" data-i="' + i + '">' +
        '<span class="box">' + icon("i-check") + "</span><span>" + esc(t.say) + "</span></button>";
    }).join("");

    function update() {
      lines.innerHTML = picked.map(function (i) { return "<li>" + esc(TICKS[i].note) + "</li>"; }).join("");
      empty.hidden = picked.length > 0;
      stamp.classList.toggle("is-ready", picked.length > 0);
      btn.disabled = picked.length === 0;
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".tick");
      if (!b) return;
      var i = +b.getAttribute("data-i");
      var at = picked.indexOf(i);
      if (at === -1) picked.push(i); else picked.splice(at, 1);
      b.setAttribute("aria-pressed", at === -1 ? "true" : "false");
      update();
    });
    btn.addEventListener("click", function () {
      openSheet({ notes: picked.map(function (i) { return TICKS[i].note; }).join("; ") });
    });
    update();
  })();

  /* ------------------------------------------------------------------------
     8. Treatments, footer list and the Book section, all from config
     ------------------------------------------------------------------------ */
  var ICONS = {
    acupuncture: "i-needle", massage: "i-hands", facial: "i-face", somatics: "i-wave",
    bowen: "i-feather", activation: "i-power", electro: "i-bolt", ear: "i-ear", unsure: "i-sparkle"
  };
  var treatments = (S.treatments || []).filter(function (t) { return t && t.name; });
  var UNSURE = { id: "unsure", name: "Not sure yet", line: "Tell Steve what's going on and he'll suggest what suits." };
  function treatById(id) {
    if (id === "unsure") return UNSURE;
    for (var i = 0; i < treatments.length; i++) if (treatments[i].id === id) return treatments[i];
    return null;
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }
  function metaHtml(t) {
    var m = [];
    if (t.duration) m.push("<span>" + icon("i-clock") + esc(t.duration) + "</span>");
    if (t.price) m.push("<span>" + esc(t.price) + "</span>");
    return m.length ? '<div class="treat-meta">' + m.join("") + "</div>" : "";
  }
  function treatCard(t, big) {
    return '<article class="treat' + (big ? " treat-big" : "") + '" data-reveal="up">' +
      '<span class="treat-ico">' + icon(ICONS[t.id] || "i-sparkle") + "</span>" +
      (big && t.tag ? '<span class="treat-tag">' + esc(t.tag) + "</span>" : "") +
      "<h3>" + esc(t.name) + "</h3>" +
      (t.card ? '<p class="treat-card">\u201C' + esc(cap(t.card)) + '\u201D</p>' : "") +
      "<p>" + esc(t.line) + "</p>" +
      (t.options && t.options.length ? '<p class="treat-opts"><span>Also:</span> ' + t.options.map(function (o) { return "<b>" + esc(o) + "</b>"; }).join("") + "</p>" : "") +
      metaHtml(t) +
      '<button class="treat-cta" type="button" data-book data-treat="' + esc(t.id) + '" aria-label="Book ' + esc(t.name) + '">Book this ' + icon("i-arrow") + "</button>" +
      "</article>";
  }
  var mainT = treatments.filter(function (t) { return t.group !== "other"; });
  var otherT = treatments.filter(function (t) { return t.group === "other"; });
  [["#treatMain", mainT, true], ["#treatOther", otherT, false]].forEach(function (x) {
    var box = $(x[0]);
    if (!box) return;
    if (!x[1].length) { box.hidden = true; if (x[0] === "#treatOther" && $(".other-head")) $(".other-head").hidden = true; return; }
    box.innerHTML = x[1].map(function (t) { return treatCard(t, x[2]); }).join("");
    $$("[data-reveal]", box).forEach(function (el, i) {
      el.style.transitionDelay = (i * 0.07) + "s";
      if (typeof rio !== "undefined" && rio) rio.observe(el); else el.classList.add("is-in");
    });
  });
  if ($("#footTreat") && treatments.length) {
    $("#footTreat").innerHTML = treatments.map(function (t) { return '<li><a href="#treatments">' + esc(t.name) + "</a></li>"; }).join("");
  }
  if ($("#bookGrid")) {
    $("#bookGrid").innerHTML = treatments.concat([UNSURE]).map(function (t) {
      var sub = [t.duration, t.price].filter(Boolean).join(" \u00B7 ") || (t.card ? cap(t.card) : t.tag) || "Steve will help you choose";
      return '<button type="button" class="bk' + (t.id === "unsure" ? " bk-unsure" : "") + '" data-book data-treat="' + esc(t.id) + '">' +
        icon(ICONS[t.id] || "i-sparkle") + "<b>" + esc(t.name) + "</b>" +
        "<span>" + esc(sub) + "</span>" +
        "<em>Book " + icon("i-arrow") + "</em></button>";
    }).join("");
  }

  /* ------------------------------------------------------------------------
     9. Where do you feel it? Body map
     ------------------------------------------------------------------------ */
  var ZONES = [
    { id: "head", label: "Head & jaw", tag: "Stress", title: "Tension in the head and jaw", aka: "Tension headaches, a clenched jaw",
      what: "A tight band around the forehead or temples, or an aching, clenched jaw. It often comes with tight shoulders.",
      why: "Stress, long hours at a screen, poor sleep, and clenching or grinding your teeth.",
      help: "Gentle acupuncture and massage to the neck, shoulders and jaw to ease tension, in a calm, quiet session.",
      tryFirst: "Take regular screen breaks, notice when you clench and let your jaw drop, and drink enough water.",
      flag: "the headache is sudden and severe, comes with a fever and stiff neck, follows a knock to the head, or comes with changes in your vision, speech or strength. Those need urgent medical help." },
    { id: "neck", label: "Neck & shoulders", tag: "Desk & car", title: "Tight neck and shoulders", aka: "Knots, stiffness and tension",
      what: "Sore, tight muscles up the neck and across the tops of the shoulders, sometimes with a headache or stiffness reaching up or behind you.",
      why: "Hours at a desk or behind the wheel, looking down at a phone, stress, lifting and carrying, and sports like swimming or racquets.",
      help: "Hands-on massage to the neck, shoulders and upper back, and acupuncture to ease tight spots and help you switch off.",
      tryFirst: "Get up every half hour, raise your screen to eye level, and keep your shoulders moving gently.",
      flag: "you have numbness, pins and needles or weakness down an arm, or the pain started after a fall or an accident. If it comes with chest pain or breathlessness, ring 112 or 999." },
    { id: "back", label: "Lower back", tag: "Very common", title: "Lower back pain", aka: "Stiff, achy or \u2018locked up\u2019",
      what: "An ache or tightness across the low back, often worse after sitting or first thing in the morning.",
      why: "Long days sitting, lifting, gardening, stress, and tight hips. Weak glutes and core can play a part too.",
      help: "Massage to the back and hips, and acupuncture for pain and muscle tension, with advice on keeping moving.",
      tryFirst: "Keep gently active rather than resting in bed, break up long sits, and walk most days.",
      flag: "you have numbness around your groin or bottom, trouble with your bladder or bowels, pain with a fever, or pain after a fall. Those need a doctor urgently." },
    { id: "hip", label: "Hip & glutes", tag: "Sitting & sport", title: "Sore hip or glute", aka: "Tight hips, a pain in the backside",
      what: "Aching deep in the buttock or around the side of the hip, sometimes worse lying on that side.",
      why: "Long hours sitting, weak glutes, a lot of standing, or a sudden jump in walking, running or training.",
      help: "Deep massage to the glutes and hips, and acupuncture to settle tight, overworked muscles.",
      tryFirst: "Break up long sits, ease back on hills and hard sessions for a week, and add simple exercises like bridges.",
      flag: "you can't put weight on the leg, there's deep groin pain that keeps getting worse, or it followed a fall." },
    { id: "ham", label: "Hamstring", tag: "Sport", title: "Tight or sore hamstring", aka: "Back-of-the-thigh tightness",
      what: "Tightness or an ache down the back of the thigh, sometimes right up near the sit bone.",
      why: "Sprinting, kicking and quick changes of direction, going hard without warming up, or long hours sitting.",
      help: "Sports massage to release the hamstring and the muscles around it, plus acupuncture if it suits you.",
      tryFirst: "Drop the fast stuff for a few days and keep moving gently.",
      flag: "you felt a sudden sharp pain or a \u2018pop\u2019, there's bruising, or you can't walk normally." },
    { id: "knee", label: "Knee", tag: "Stairs & sport", title: "Sore knee", aka: "Aching around or behind the kneecap",
      what: "A dull ache around or behind the kneecap, worse on stairs, hills, squatting or after sitting for a while.",
      why: "Doing more walking, running or sport than you're used to, a lot of kneeling or squatting, and tight or tired thigh and hip muscles.",
      help: "Massage to the thighs, hips and calves, and acupuncture for the pain, with advice on building back up.",
      tryFirst: "Ease back on whatever sets it off for a while, and keep your thighs and hips strong.",
      flag: "the knee is swollen, locks or gives way, you can't fully straighten it, or it started with a twist or a knock." },
    { id: "calf", label: "Calf & Achilles", tag: "Stiff mornings", title: "Tight calf or sore Achilles", aka: "Achilles tendon pain",
      what: "Tight calves, or a stiff, sore Achilles that's worst first thing and eases as you warm up.",
      why: "More walking, hills, running or sport than usual, a change of shoes, and tight calves.",
      help: "Massage to the calves to take the load off, and acupuncture for pain and tightness.",
      tryFirst: "Ease off hills and hard sessions, and do slow calf raises every day.",
      flag: "you felt a sudden snap or a kick in the back of the ankle, you can't stand on tiptoe, or the calf is hot, swollen and red." },
    { id: "heel", label: "Heel & foot", tag: "First steps", title: "Heel or arch pain", aka: "Plantar heel pain",
      what: "Sharp pain under the heel or along the arch, worst with your first steps in the morning.",
      why: "A lot of standing or walking, a jump in activity, tight calves, and worn or unsupportive shoes.",
      help: "Massage to the calves and the sole of the foot, and acupuncture for pain.",
      tryFirst: "Wear supportive shoes rather than going barefoot, stretch your calves, and roll your foot on a bottle.",
      flag: "the heel is swollen or bruised, it followed a fall or a jump, or there's numbness or tingling in the foot." }
  ];
  var currentZone = null;
  (function bodyMap() {
    var body = $("#mapBody"), spotsG = $("#mapSpots"), list = $("#zoneList"), report = $("#report");
    if (!body || !list || !report) return;
    var cfg = { scale: 1.3, hx: 290, ground: 540 };
    var G = stillFigure("stand", cfg);
    drawFigure(buildFigure(body, MAP_COLORS, cfg.scale), G);
    var spotEls = {};
    ZONES.forEach(function (z) {
      var g = makeSpot(spotsG, z.id, 12, "#F2B48F");
      g.setAttribute("aria-hidden", "true");
      placeSpot(g, spotAt(G, z.id));
      g.addEventListener("click", function () { select(z.id, true); });
      spotEls[z.id] = g;
    });
    list.innerHTML = ZONES.map(function (z) {
      return '<button type="button" aria-pressed="false" data-zone="' + z.id + '">' + esc(z.label) + "</button>";
    }).join("");
    list.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-zone]");
      if (b) select(b.getAttribute("data-zone"), true);
    });

    function select(id, animate) {
      var z = ZONES.filter(function (q) { return q.id === id; })[0];
      if (!z) return;
      currentZone = z;
      $("#rZone").textContent = z.label;
      $("#rTag").textContent = z.tag;
      $("#rTitle").textContent = z.title;
      $("#rAka").textContent = z.aka;
      $("#rWhat").textContent = z.what;
      $("#rWhy").textContent = z.why;
      $("#rHelp").textContent = z.help;
      $("#rTry").textContent = z.tryFirst;
      $("#rFlag").textContent = z.flag;
      $$("button", list).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-zone") === id ? "true" : "false"); });
      Object.keys(spotEls).forEach(function (k) {
        spotEls[k].classList.toggle("is-on", k === id);
        if (k === id) spotsG.appendChild(spotEls[k]); // bring to front
      });
      if (animate && !reduceMotion) {
        report.classList.remove("swap");
        void report.offsetWidth;
        report.classList.add("swap");
      }
    }
    select("back", false);
    $("#rBook").addEventListener("click", function () {
      openSheet({ notes: currentZone ? currentZone.label + ": " + currentZone.title.toLowerCase() : "" });
    });
  })();

  /* ------------------------------------------------------------------------
     10. Race planner
     ------------------------------------------------------------------------ */
  function today0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseYmd(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function daysBetween(a, b) { return Math.round((b - a) / 86400000); }
  function wkd(d) { return d.toLocaleDateString("en-IE", { weekday: "short" }); }
  function dm(d) { return d.toLocaleDateString("en-IE", { day: "numeric", month: "short" }); }
  function longDate(d) { return d.toLocaleDateString("en-IE", { weekday: "long", day: "numeric", month: "long" }); }

  var DIST = {
    "5k": { label: "5k", deep: 5, light: 2, rec: 2 },
    "10k": { label: "10k", deep: 5, light: 2, rec: 2 },
    half: { label: "half marathon", deep: 7, light: 3, rec: 3 },
    marathon: { label: "marathon", deep: 10, light: 3, rec: 4 }
  };
  var race = { date: null, dist: "half" };
  (function planner() {
    var input = $("#raceDate"), seg = $("#raceDist"), plan = $("#plan"), count = $("#raceCount");
    if (!input || !plan) return;
    var t0 = today0();
    input.min = ymd(t0);
    // Default race: the first Sunday at least eight weeks away
    var first = addDays(t0, 56);
    input.value = ymd(addDays(first, (7 - first.getDay()) % 7));

    function row(d, small, title, text, cls) {
      return '<li class="' + (cls || "") + '"><span class="plan-date"><small>' + esc(small) + "</small><b>" + esc(d) + "</b></span>" +
        '<span class="plan-what"><b>' + esc(title) + "</b><span>" + esc(text) + "</span></span></li>";
    }
    function render() {
      var t = today0();
      var rd = parseYmd(input.value);
      var D = DIST[race.dist];
      race.date = rd;
      if (!rd) { count.textContent = "Pick your race date."; plan.innerHTML = ""; return; }
      var n = daysBetween(t, rd);
      if (n < 0) {
        count.textContent = "That date's passed. Pick an upcoming race.";
        plan.innerHTML = row(dm(rd), wkd(rd), "Race done?", "If you're sore and stiff, a recovery massage can help you get going again.", "is-key");
        return;
      }
      count.innerHTML = n === 0 ? "Race day is today. Good luck!" :
        n === 1 ? "Race day is <b>tomorrow</b>" : "<b>" + n + "</b> days to race day";

      var rows = [];
      if (n > 42) rows.push(row("now", "From", "Get anything sore looked at", "Six weeks or more out is the time to sort a sore knee or tight calf, ideally before " + dm(addDays(rd, -42)) + ".", "is-key"));
      else if (n > D.deep) rows.push(row("week", "This", "Book in now", "Under six weeks to go, so if something's sore, get it looked at this week.", "is-key"));

      var deep = addDays(rd, -D.deep), light = addDays(rd, -D.light), rec = addDays(rd, D.rec);
      var deepPast = daysBetween(t, deep) < 0, lightPast = daysBetween(t, light) < 0;
      rows.push(row(dm(deep), wkd(deep), "Last deep massage" + (deepPast ? " (missed)" : ""),
        deepPast ? "Too close to race day for deep work now. Stick to light sessions." : "Firm work, with " + D.deep + " days for any soreness to settle before the start.",
        deepPast ? "is-past" : ""));
      rows.push(row(dm(light), wkd(light), "Light flush-out (optional)" + (lightPast ? " (missed)" : ""),
        "A short, light session to loosen off. Nothing deep and nothing new.", lightPast ? "is-past" : ""));
      rows.push(row(dm(rd), wkd(rd), "Race day: " + D.label, "Nothing new on the day. Enjoy it.", "is-race"));
      rows.push(row(dm(rec), wkd(rec), "Recovery session", "Easy massage once the worst of the stiffness has gone.", ""));
      plan.innerHTML = rows.join("");
    }
    input.addEventListener("change", render);
    input.addEventListener("input", render);
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-dist]");
      if (!b) return;
      race.dist = b.getAttribute("data-dist");
      $$("button", seg).forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
      render();
    });
    radioKeys(seg);
    $("#raceBook").addEventListener("click", function () {
      var D = DIST[race.dist];
      openSheet({ notes: race.date ? "Training for a " + D.label + " on " + longDate(race.date) + "." : "" });
    });
    render();
  })();

  // Arrow keys move between options in a radiogroup made of buttons
  function radioKeys(group) {
    group.addEventListener("keydown", function (e) {
      if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].indexOf(e.key) === -1) return;
      var items = $$('[role="radio"]', group);
      var i = items.indexOf(doc.activeElement);
      if (i === -1) return;
      e.preventDefault();
      var next = items[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length];
      next.focus();
      next.click();
    });
  }

  /* ------------------------------------------------------------------------
     11. Booking sheet
     ------------------------------------------------------------------------ */
  var sheet = $("#sheet");
  var form = $("#sheetForm");
  var state = { step: 1, treat: null, day: "First available", time: "Any time" };
  var TITLES = { 1: "What would you like?", 2: "When suits you?", 3: "Where should Steve reply?" };

  function buildOptions() {
    var opt = $("#optTreat");
    opt.innerHTML = treatments.concat([UNSURE]).map(function (t) {
      var sub = [t.line, [t.duration, t.price].filter(Boolean).join(" · ")].filter(Boolean).join(" ");
      return '<button type="button" class="opt" role="radio" aria-checked="false" data-v="' + esc(t.id) + '">' +
        '<span class="opt-ico">' + icon(ICONS[t.id] || "i-needle") + "</span>" +
        "<span><b>" + esc(t.name) + "</b><small>" + esc(sub) + "</small></span>" +
        '<span class="tickmark">' + icon("i-check") + "</span></button>";
    }).join("");

    var days = ['<button type="button" class="day any" role="radio" aria-checked="false" data-v="First available"><small>Soonest</small><b>First free</b></button>'];
    var open = S.openDays && S.openDays.length ? S.openDays : [1, 2, 3, 4, 5, 6];
    var d = today0();
    for (var i = 1; i <= (S.daysAhead || 21); i++) {
      var x = addDays(d, i);
      if (open.indexOf(x.getDay()) === -1) continue;
      var label = wkd(x) + " " + dm(x);
      days.push('<button type="button" class="day" role="radio" aria-checked="false" data-v="' + esc(label) + '" aria-label="' + esc(longDate(x)) + '">' +
        "<small>" + esc(wkd(x)) + "</small><b>" + x.getDate() + "</b><span>" + esc(x.toLocaleDateString("en-IE", { month: "short" })) + "</span></button>");
    }
    $("#optDay").innerHTML = days.join("");

    $("#optTime").innerHTML = (S.timesOfDay || []).concat(["Any time"]).map(function (t) {
      return '<button type="button" role="radio" aria-checked="false" data-v="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("");

    var send = [];
    if (S.formEndpoint) send.push('<button type="button" class="btn btn-primary btn-lg" data-via="form">Send request ' + icon("i-arrow") + "</button>");
    if (S.whatsapp) send.push('<button type="button" class="btn btn-wa btn-lg" data-via="whatsapp">' + icon("i-wa") + " Send on WhatsApp</button>");
    if (S.phoneIntl && S.sms !== false) send.push('<button type="button" class="btn btn-ink btn-lg" data-via="sms">' + icon("i-chat") + " Send as a text</button>");
    if (S.email) send.push('<button type="button" class="btn btn-line btn-lg" data-via="email">' + icon("i-mail") + " Send by email</button>");
    send.push('<p class="send-note">Steve will reply to confirm a time. Nothing is booked until he does.</p>');
    $("#sendBtns").innerHTML = send.join("");
  }

  function mark(groupSel, value) {
    $$('[role="radio"]', $(groupSel)).forEach(function (b) {
      b.setAttribute("aria-checked", b.getAttribute("data-v") === value ? "true" : "false");
    });
  }
  function syncNav() {
    var next1 = $('[data-step="1"] [data-next]');
    if (next1) next1.disabled = !state.treat;
  }
  function goStep(n) {
    state.step = n;
    $$(".step", form).forEach(function (s) { s.hidden = +s.getAttribute("data-step") !== n; });
    $$("[data-step-dot]", form).forEach(function (li) {
      var k = +li.getAttribute("data-step-dot");
      li.classList.toggle("on", k === n);
      li.classList.toggle("done", k < n);
    });
    $("#sheetTitle").textContent = TITLES[n];
    syncNav();
    var stepEl = $('[data-step="' + n + '"]', form);
    var focusEl = n === 3 ? $("#fName") : $('[aria-checked="true"]', stepEl) || $('[role="radio"]', stepEl);
    if (focusEl && sheet.open) focusEl.focus({ preventScroll: true });
    sheet.scrollTop = 0;
  }

  function openSheet(opts) {
    opts = opts || {};
    if (S.bookingUrl) { window.open(S.bookingUrl, "_blank", "noopener"); return; }
    if (!sheet || !sheet.showModal) { location.href = LINKS.tel || "#find"; return; }
    if (menu && menu.open) menu.close();
    if (opts.treat) state.treat = opts.treat;
    mark("#optTreat", state.treat);
    mark("#optDay", state.day);
    mark("#optTime", state.time);
    if (opts.notes) $("#fNotes").value = opts.notes;
    $("#previewMsg").hidden = true;
    $("#formErr").hidden = true;
    var ok = $(".sent-ok", form);
    if (ok) ok.remove();
    $("#sendBtns").hidden = false;
    if (!sheet.open) sheet.showModal();
    doc.body.classList.add("sheet-open");
    goStep(opts.treat ? 2 : 1);
  }
  window.openBooking = openSheet;

  if (sheet && form) {
    buildOptions();
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    $("#sheetClose").addEventListener("click", function () { sheet.close(); });
    sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });
    sheet.addEventListener("close", function () { doc.body.classList.remove("sheet-open"); });

    $("#optTreat").addEventListener("click", function (e) {
      var b = e.target.closest("[data-v]");
      if (!b) return;
      state.treat = b.getAttribute("data-v");
      mark("#optTreat", state.treat);
      syncNav();
    });
    $("#optDay").addEventListener("click", function (e) {
      var b = e.target.closest("[data-v]");
      if (!b) return;
      state.day = b.getAttribute("data-v");
      mark("#optDay", state.day);
    });
    $("#optTime").addEventListener("click", function (e) {
      var b = e.target.closest("[data-v]");
      if (!b) return;
      state.time = b.getAttribute("data-v");
      mark("#optTime", state.time);
    });
    radioKeys($("#optTreat")); radioKeys($("#optDay")); radioKeys($("#optTime"));

    form.addEventListener("click", function (e) {
      if (e.target.closest("[data-next]")) {
        if (state.step === 1 && !state.treat) return;
        goStep(Math.min(3, state.step + 1));
      } else if (e.target.closest("[data-back]")) {
        goStep(Math.max(1, state.step - 1));
      }
    });

    $("#sendBtns").addEventListener("click", function (e) {
      var b = e.target.closest("[data-via]");
      if (b) send(b.getAttribute("data-via"));
    });
    ["fName", "fPhone"].forEach(function (id) {
      $("#" + id).addEventListener("input", function () { this.removeAttribute("aria-invalid"); $("#formErr").hidden = true; });
    });
  }

  function message() {
    var t = treatById(state.treat);
    var lines = [
      "Hi " + (S.firstName || "there") + ", I'd like to book a session at " + (S.name || "Running Repairs") + ".",
      "",
      "Treatment: " + (t ? t.name : "Not sure yet"),
      "Day: " + state.day,
      "Time: " + state.time,
      "Name: " + $("#fName").value.trim(),
      "Mobile: " + $("#fPhone").value.trim()
    ];
    var notes = $("#fNotes").value.trim();
    if (notes) lines.push("About: " + notes);
    lines.push("", "(Sent from the " + (S.name || "Running Repairs") + " website)");
    return lines.join("\n");
  }

  function send(via) {
    var name = $("#fName"), phone = $("#fPhone");
    var okName = name.value.trim().length > 0;
    var okPhone = phone.value.replace(/\D/g, "").length >= 7;
    name.setAttribute("aria-invalid", okName ? "false" : "true");
    phone.setAttribute("aria-invalid", okPhone ? "false" : "true");
    if (!okName || !okPhone) {
      $("#formErr").hidden = false;
      (okName ? phone : name).focus();
      return;
    }
    $("#formErr").hidden = true;
    var msg = message();
    var VIA = { whatsapp: "WhatsApp", sms: "your text messages", email: "your email app", form: "a booking request sent straight to Steve" };

    if (S.previewMode) {
      $("#pvVia").textContent = VIA[via];
      $("#pvText").textContent = msg;
      var pv = $("#previewMsg");
      pv.hidden = false;
      pv.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    if (via === "whatsapp") window.open("https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    else if (via === "sms") location.href = "sms:" + S.phoneIntl + "?&body=" + encodeURIComponent(msg);
    else if (via === "email") location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Booking request") + "&body=" + encodeURIComponent(msg);
    else if (via === "form") sendForm(msg);
  }

  function sendForm(msg) {
    var btn = $('[data-via="form"]');
    if (btn) { btn.disabled = true; btn.textContent = "Sending\u2026"; }
    fetch(S.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: S.formAccessKey || undefined,
        subject: "Booking request from the website",
        from_name: S.name,
        name: $("#fName").value.trim(),
        phone: $("#fPhone").value.trim(),
        message: msg
      })
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      $("#sendBtns").hidden = true;
      var ok = doc.createElement("div");
      ok.className = "sent-ok";
      ok.innerHTML = icon("i-check") + "<h3>Request sent</h3><p>Thanks. " + esc(S.firstName || "Steve") + " will be in touch to confirm a time.</p>";
      $("#sendBtns").parentNode.insertBefore(ok, $("#sendBtns"));
    }).catch(function () {
      $("#formErr").textContent = "That didn't go through. Please try WhatsApp or text instead, or ring " + (S.phoneDisplay || "") + ".";
      $("#formErr").hidden = false;
    }).then(function () {
      if (btn) { btn.disabled = false; btn.innerHTML = "Send request " + icon("i-arrow"); }
    });
  }

  // Every [data-book] on the page opens the sheet (with a treatment if it names one)
  doc.addEventListener("click", function (e) {
    var b = e.target.closest("[data-book]");
    if (!b) return;
    e.preventDefault();
    openSheet({ treat: b.getAttribute("data-treat") || null });
  });

  /* ------------------------------------------------------------------------
     12. Floating book button: shows after the hero, hides at the Book section
     ------------------------------------------------------------------------ */
  var float = $("#float");
  if (float && "IntersectionObserver" in window) {
    var heroIn = true, bookIn = false;
    var fio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target.id === "hero") heroIn = en.isIntersecting;
        if (en.target.id === "book") bookIn = en.isIntersecting;
      });
      float.classList.toggle("is-on", !heroIn && !bookIn);
    }, { rootMargin: "0px 0px -10% 0px" });
    if ($("#hero")) fio.observe($("#hero"));
    if ($("#book")) fio.observe($("#book"));
  }
})();
