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
    credItems.push({ i: "i-shoe", t: "Runners, sport and everyday aches" });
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
     6. The runner: a stick figure driven by real gait curves. The hero plays
        a short story (limping on a sore knee, a careful jog, then a smooth,
        steady stride); the body map uses one still pose. Angles are measured
        from straight down; positive means forward (to the right).
     ------------------------------------------------------------------------ */
  var D2R = Math.PI / 180;
  function dir(a) { return [Math.sin(a), Math.cos(a)]; }
  function frontOf(a) { return [Math.cos(a), -Math.sin(a)]; }
  function backOf(a) { return [-Math.cos(a), Math.sin(a)]; }
  function along(p, d, l) { return [p[0] + d[0] * l, p[1] + d[1] * l]; }
  function lerp(a, b, w) { return a + (b - a) * w; }
  function smooth(x) { return x * x * (3 - 2 * x); }
  function bump(e, a, b) { return e > a && e < b ? Math.pow(Math.sin((e - a) / (b - a) * Math.PI), 2) : 0; }

  // A smooth looping curve through [phase, degrees] keys (phase 0 to 1)
  function curve(keys) {
    var n = keys.length;
    function K(k) { var m = ((k % n) + n) % n; return [keys[m][0] + Math.floor(k / n), keys[m][1]]; }
    return function (e) {
      e -= Math.floor(e);
      var i = -1;
      while (i + 1 < n && keys[i + 1][0] <= e) i++;
      var a = K(i - 1), b = K(i), c = K(i + 1), d = K(i + 2);
      var h = c[0] - b[0], s = (e - b[0]) / h, s2 = s * s, s3 = s2 * s;
      var m1 = (c[1] - a[1]) / (c[0] - a[0]) * h, m2 = (d[1] - b[1]) / (d[0] - b[0]) * h;
      return (2 * s3 - 3 * s2 + 1) * b[1] + (s3 - 2 * s2 + s) * m1 + (3 * s2 - 2 * s3) * c[1] + (s3 - s2) * m2;
    };
  }

  // One leg's cycle: 0 = foot lands, 0.5 = toe-off, then the swing back to 1.
  // th = thigh from vertical, kn = knee bend, an = ankle (+ = toes pointing down)
  var WALK = {
    th: curve([[0, 24], [0.13, 18], [0.27, 6], [0.43, -9], [0.5, -7], [0.62, 6], [0.75, 20], [0.88, 27]]),
    kn: curve([[0, 4], [0.1, 16], [0.22, 11], [0.34, 6], [0.43, 14], [0.5, 36], [0.64, 60], [0.8, 34], [0.94, 5]]),
    an: curve([[0, 0], [0.1, 0], [0.27, -8], [0.43, -12], [0.5, 12], [0.6, 4], [0.7, -4], [0.85, 0]])
  };
  var RUN = {
    th: curve([[0, 24], [0.22, 16], [0.5, -19], [0.56, -19], [0.64, -8], [0.72, 8], [0.8, 23], [0.88, 32], [0.95, 29]]),
    kn: curve([[0, 15], [0.22, 38], [0.5, 18], [0.6, 62], [0.7, 90], [0.8, 70], [0.9, 30], [0.97, 16]]),
    an: curve([[0, 2], [0.22, -22], [0.5, 15], [0.6, 12], [0.7, 5], [0.8, 0], [0.9, -2]])
  };
  var TH_MID = 7;

  // Gaits. run: walk (0) to run (1) curves; hz: strides a second; S: share of
  // the stride a foot is down; limp: how much the near knee is guarded.
  var GAIT = {
    limp: { run: 0, hz: 0.68, S: 0.60, amp: 0.78, knee: 0.95, limp: 1, lean: 0.10, neck: 0.34, armC: 0.06, armK: 0.55, elbow: 0.30, elbowK: 0.15 },
    shuffle: { run: 1, hz: 1.2, S: 0.45, amp: 0.6, knee: 0.74, limp: 0.55, lean: 0.05, neck: 0.22, armC: -0.06, armK: 0.5, elbow: 1.05, elbowK: 0.2 },
    jog: { run: 1, hz: 1.30, S: 0.42, amp: 0.82, knee: 0.86, limp: 0.12, lean: 0.09, neck: 0.13, armC: -0.10, armK: 0.8, elbow: 1.35, elbowK: 0.25 },
    run: { run: 1, hz: 1.42, S: 0.38, amp: 1, knee: 1, limp: 0, lean: 0.12, neck: 0.14, armC: -0.14, armK: 0.95, elbow: 1.45, elbowK: 0.3 }
  };
  // The hero's story, in seconds: hobbling, then a careful jog, then building
  // to good form, which it keeps from the last mark on
  var STORY = [[0, "limp"], [3.8, "limp"], [5.4, "shuffle"], [8.0, "shuffle"], [10.4, "jog"], [12.6, "run"]];
  function gaitAt(t) {
    var i = 0;
    while (i < STORY.length - 1 && STORY[i + 1][0] <= t) i++;
    if (i === STORY.length - 1) return GAIT[STORY[i][1]];
    var a = STORY[i], b = STORY[i + 1], w = smooth((t - a[0]) / (b[0] - a[0]));
    var A = GAIT[a[1]], B = GAIT[b[1]], G = {};
    for (var k in A) G[k] = lerp(A[k], B[k], w);
    return G;
  }

  function legAngles(e, G, injured) {
    var w = G.run, L = injured ? G.limp : 0;
    var th = lerp(WALK.th(e), RUN.th(e), w), kn = lerp(WALK.kn(e), RUN.kn(e), w), an = lerp(WALK.an(e), RUN.an(e), w);
    th = TH_MID + (th - TH_MID) * G.amp * (1 - 0.15 * L);
    kn *= G.knee * (1 - 0.45 * L);
    // A sore knee: a soft push-off, then the hip lifts the stiff leg through
    var push = bump(e, 0.32, 0.68), sw = bump(e, 0.45, 1);
    an -= L * (16 * push + 12 * sw); th += L * 11 * sw;
    if (!injured) kn += G.limp * 12 * bump(e, 0, 0.4); // and drops onto the good leg
    return [th * D2R, kn * D2R, an * D2R];
  }
  function legGeo(a, s) {
    var th = a[0], sh = a[0] - a[1], fa = sh - a[2];
    var K = along([0, 0], dir(th), 104 * s), A = along(K, dir(sh), 100 * s);
    var f = [Math.cos(fa), -Math.sin(fa)];
    return { th: th, sh: sh, K: K, A: A, f: f, T: along(A, f, 30 * s), B: along(A, f, -8 * s) };
  }
  function low(l) { return Math.max(l.T[1], l.B[1]); }
  // Bend the knee so the leg's lowest point sits at height y (the toe stays put)
  function shorten(l, y, s) {
    var P = l.T[1] > l.B[1] ? l.T : l.B;
    var ax = l.A[0], ay = l.A[1] - (P[1] - y), a = 104 * s, b = 100 * s;
    var d = Math.min(Math.sqrt(ax * ax + ay * ay), 203.9 * s);
    var kn = Math.PI - Math.acos((a * a + b * b - d * d) / (2 * a * b));
    var th = Math.atan2(ax, ay) + Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
    l.th = th; l.sh = th - kn;
    l.K = along([0, 0], dir(th), a); l.A = along(l.K, dir(l.sh), b);
    l.T = along(l.A, l.f, 30 * s); l.B = along(l.A, l.f, -8 * s);
  }

  function poseAt(p, G, o) {
    var s = o.scale, Sn = G.S - 0.1 * G.limp, Sf = G.S + 0.08 * G.limp, phi = 0.5 - 0.1 * G.limp;
    var qn = p - Math.floor(p), qf = p - phi; qf -= Math.floor(qf);
    function legAt(q, S, inj) {
      return legGeo(legAngles(q < S ? 0.5 * q / S : 0.5 + 0.5 * (q - S) / (1 - S), G, inj), s);
    }
    var n = legAt(qn, Sn, true), fl = legAt(qf, Sf, false);
    var inN = qn < Sn, inF = qf < Sf, reach, support = inN ? "near" : inF ? "far" : null;
    if (inN && inF) {
      // Both feet down: the weight passes to the leading foot
      var lead = qn < qf, ql = lead ? qn : qf, qt = lead ? qf : qn, St = lead ? Sf : Sn;
      var w = Math.min(1, 1.6 * ql / Math.max(1e-6, ql + St - qt));
      reach = lerp(low(lead ? fl : n), low(lead ? n : fl), smooth(w));
      support = (w > 0.5) === lead ? "near" : "far";
    } else if (inN) reach = low(n);
    else if (inF) reach = low(fl);
    else {
      // In the air: carry the hip from toe-off to the next landing, with a small hop
      var dn = qn - Sn, df = qf - Sf, aN = dn < df;
      var da = aN ? dn : df, qb = aN ? qf : qn, gap = da + 1 - qb, f = da / gap, T = gap / G.hz;
      var h0 = low(aN ? legAt(Sn, Sn, true) : legAt(Sf, Sf, false));
      var h1 = low(aN ? legAt(0, Sf, false) : legAt(0, Sn, true));
      reach = lerp(h0, h1, f) + 2200 * s * T * T / 8 * 4 * f * (1 - f);
    }
    // A leg that would dig into the track bends at the knee instead
    [n, fl].forEach(function (l) { if (low(l) > reach + 0.01) shorten(l, reach, s); });
    // A planted foot left short of the track rises onto its toes
    [[n, inN, qn / Sn], [fl, inF, qf / Sf]].forEach(function (c) {
      var l = c[0];
      if (!c[1] || c[2] < 0.3 || low(l) >= reach - 0.01) return;
      var fa = Math.asin(Math.max(-1, Math.min(1, (l.A[1] - reach) / (30 * s))));
      if (fa < -Math.asin(l.f[1])) { l.f = [Math.cos(fa), -Math.sin(fa)]; l.T = along(l.A, l.f, 30 * s); l.B = along(l.A, l.f, -8 * s); }
    });
    var hx = o.hx, hy = o.ground - reach;
    [n, fl].forEach(function (l) { ["K", "A", "T", "B"].forEach(function (k) { l[k] = [l[k][0] + hx, l[k][1] + hy]; }); });
    // Loading the sore knee: a wince, the body folding forward a little
    var load = inN ? Math.sin(Math.PI * qn / Sn) : 0;
    var lean = G.lean + 0.1 * G.limp * load, neck = G.neck + 0.12 * G.limp * load;
    var H = [hx, hy], u = [Math.sin(lean), -Math.cos(lean)];
    var Sh = along(H, u, 118 * s), C = along(Sh, [Math.sin(neck), -Math.cos(neck)], 50 * s);
    function arm(thLeg) { // each arm swings against its own side's leg
      var dev = -(thLeg - TH_MID * D2R) * G.armK, ua = G.armC + dev;
      var root = along(Sh, u, -8 * s), E = along(root, dir(ua), 66 * s);
      return { root: root, E: E, W: along(E, dir(ua + G.elbow + G.elbowK * dev), 56 * s) };
    }
    return {
      H: H, S: Sh, C: C, u: u, back: [-Math.cos(lean), -Math.sin(lean)], s: s,
      near: n, far: fl, nearArm: arm(n.th), farArm: arm(fl.th), support: support
    };
  }

  function buildRunner(g, c, s) {
    function seg(col, w) { return svgEl("line", { stroke: col, "stroke-width": w * s, "stroke-linecap": "round" }, g); }
    var r = {};
    r.farUpper = seg(c.far, 19); r.farFore = seg(c.far, 16);
    r.farThigh = seg(c.far, 30); r.farShorts = seg(c.shortsFar, 36); r.farShin = seg(c.far, 24); r.farShoe = seg(c.shoeFar, 15);
    r.torso = seg(c.vest, 42);
    r.head = svgEl("circle", { r: 25 * s, fill: c.near }, g);
    r.nearThigh = seg(c.near, 30); r.nearShorts = seg(c.shorts, 36); r.nearShin = seg(c.near, 24); r.nearShoe = seg(c.shoe, 15);
    r.nearUpper = seg(c.near, 19); r.nearFore = seg(c.near, 16);
    return r;
  }
  function setLine(l, a, b) {
    l.setAttribute("x1", a[0].toFixed(1)); l.setAttribute("y1", a[1].toFixed(1));
    l.setAttribute("x2", b[0].toFixed(1)); l.setAttribute("y2", b[1].toFixed(1));
  }
  function drawRunner(r, P) {
    var s = P.s;
    setLine(r.farUpper, P.farArm.root, P.farArm.E); setLine(r.farFore, P.farArm.E, P.farArm.W);
    setLine(r.farThigh, P.H, P.far.K); setLine(r.farShorts, P.H, along(P.H, dir(P.far.th), 40 * s));
    setLine(r.farShin, P.far.K, P.far.A); setLine(r.farShoe, P.far.B, P.far.T);
    setLine(r.torso, along(P.H, P.u, 4 * s), P.S);
    r.head.setAttribute("cx", P.C[0].toFixed(1)); r.head.setAttribute("cy", P.C[1].toFixed(1));
    setLine(r.nearThigh, P.H, P.near.K); setLine(r.nearShorts, P.H, along(P.H, dir(P.near.th), 40 * s));
    setLine(r.nearShin, P.near.K, P.near.A); setLine(r.nearShoe, P.near.B, P.near.T);
    setLine(r.nearUpper, P.nearArm.root, P.nearArm.E); setLine(r.nearFore, P.nearArm.E, P.nearArm.W);
  }

  // Where each body area sits on a pose
  function spotAt(P, id) {
    var n = P.near, s = P.s;
    switch (id) {
      case "neck": return along(along(P.S, P.u, -4 * s), P.back, 24 * s);
      case "back": return along(along(P.H, P.u, 38 * s), P.back, 25 * s);
      case "hip": return along(along(P.H, P.u, -10 * s), P.back, 25 * s);
      case "ham": return along(along(P.H, dir(n.th), 56 * s), backOf(n.th), 17 * s);
      case "knee":
      case "kneeFront": return along(n.K, frontOf((n.th + n.sh) / 2), 16 * s);
      case "kneeOut": return along(n.K, dir(n.th), -30 * s);
      case "shin": return along(along(n.K, dir(n.sh), 46 * s), frontOf(n.sh), 13 * s);
      case "calf": return along(along(n.K, dir(n.sh), 58 * s), backOf(n.sh), 14 * s);
      case "achilles": return along(along(n.K, dir(n.sh), 86 * s), backOf(n.sh), 12 * s);
      case "heel": return along(n.B, dir(n.sh), 10 * s);
    }
    return P.H;
  }

  function makeSpot(parent, id, r) {
    var g = svgEl("g", { "class": "spot", "data-spot": id }, parent);
    svgEl("circle", { "class": "spot-pulse", r: r + 2, fill: "none", stroke: "#F0532C", "stroke-width": 2 }, g);
    svgEl("circle", { "class": "spot-ring", r: r, fill: "#F0532C", "fill-opacity": ".22", stroke: "#F0532C", "stroke-width": 2 }, g);
    svgEl("circle", { r: r * 0.36, fill: "#FFFFFF" }, g);
    return g;
  }
  function placeSpot(g, p) { g.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")"); }

  var COLORS = {
    near: "#F6EFE6", far: "#59616C", vest: "#F0532C",
    shorts: "#2B59C3", shortsFar: "#1D3A80", shoe: "#F0532C", shoeFar: "#8E3420"
  };

  /* ---- 6a. Hero: limps in on a sore knee, eases into a careful jog, then
          builds to a smooth, steady stride and keeps it ---- */
  (function hero() {
    var body = $("#runnerBody"), spotsG = $("#runnerSpots"), ticksG = $("#trackTicks"), scan = $("#scan");
    if (!body || !spotsG) return;
    var R = buildRunner(body, COLORS, 1);
    var order = ["knee", "shin", "achilles", "ham", "back"];
    var spots = {};
    order.forEach(function (id) { spots[id] = makeSpot(spotsG, id, 12); });
    var chips = {};
    $$("#heroChips li").forEach(function (li) { chips[li.getAttribute("data-spot")] = li; });

    for (var x = 0; x <= 720; x += 120) {
      svgEl("rect", { x: x, y: 503, width: 34, height: 4, rx: 2 }, ticksG);
      svgEl("rect", { x: x + 60, y: 529, width: 20, height: 3, rx: 1.5 }, ticksG);
    }

    var cfg = { scale: 1, hx: 282, ground: 463 };
    var inForm = STORY[STORY.length - 1][0]; // good form from here on
    var clock = 0, phase = 0.1, speed = 0, tickX = 0, prev = null;
    var active = 0, chipClock = 0, last = 0, raf = 0;

    function setActive(i) {
      active = i;
      order.forEach(function (id, j) {
        spots[id].classList.toggle("is-on", j === i);
        if (chips[id]) chips[id].classList.toggle("is-on", j === i);
      });
    }
    function render(P) {
      drawRunner(R, P);
      order.forEach(function (id) { placeSpot(spots[id], spotAt(P, id)); });
      if (ticksG) ticksG.setAttribute("transform", "translate(" + (-tickX).toFixed(1) + " 0)");
    }
    function frame(ts) {
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
      last = ts;
      clock += dt;
      var G = gaitAt(clock);
      phase += dt * G.hz;
      var P = poseAt(phase, G, cfg), leg = P.support;
      // The track moves with whichever foot carries the weight, so feet don't skid
      if (leg && prev && dt) {
        var L = P[leg], pt = L.T[1] > L.B[1] ? "T" : "B";
        var v = Math.max(0, (prev[leg][pt][0] - L[pt][0]) / dt);
        speed += (v - speed) * Math.min(1, dt / 0.08);
      }
      prev = P;
      tickX = (tickX + speed * dt) % 120;
      // The sore knee stays lit until the stride is back, then the areas take turns
      if (clock >= inForm) {
        chipClock += dt;
        if (chipClock > 2.4) { chipClock = 0; setActive((active + 1) % order.length); }
      }
      render(P);
      raf = requestAnimationFrame(frame);
    }
    // One loop at most: a quick tab switch must not leave a second one running
    function start() { if (!raf && !reduceMotion) { last = 0; raf = requestAnimationFrame(frame); } }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

    setActive(0);
    if (reduceMotion) { render(poseAt(0.93, GAIT.run, cfg)); return; }
    render(poseAt(phase, gaitAt(0), cfg));

    var visible = true;
    if ("IntersectionObserver" in window && scan) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible && !doc.hidden) start(); else stop();
      }).observe(scan);
    } else start();
    doc.addEventListener("visibilitychange", function () {
      if (doc.hidden) stop(); else if (visible) start();
    });
  })();

  /* ------------------------------------------------------------------------
     7. "Sound familiar?" checklist + repair ticket
     ------------------------------------------------------------------------ */
  var TICKS = [
    { say: "My knee aches on the stairs after a long run", note: "Knee sore on stairs after long runs" },
    { say: "My calves are tight, especially first thing", note: "Tight calves, worse in the morning" },
    { say: "I'm stiff for days after a race or a hard session", note: "Stiff for days after races and hard sessions" },
    { say: "Knots in my back or neck from the desk or the car", note: "Back and neck knots from desk / driving" },
    { say: "An old injury that keeps coming back", note: "Old injury that keeps coming back" },
    { say: "I'm training for a race and something's starting to hurt", note: "Training for a race, something starting to hurt" },
    { say: "I find it hard to switch off", note: "Hard to switch off and wind down" }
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
  var ICONS = { acupuncture: "i-needle", massage: "i-hands", electro: "i-bolt", ear: "i-ear", unsure: "i-sparkle" };
  var treatments = (S.treatments || []).filter(function (t) { return t && t.name; });
  var UNSURE = { id: "unsure", name: "Not sure yet", line: "Tell Steve what's going on and he'll suggest what suits." };
  function treatById(id) {
    if (id === "unsure") return UNSURE;
    for (var i = 0; i < treatments.length; i++) if (treatments[i].id === id) return treatments[i];
    return null;
  }
  function metaHtml(t) {
    var m = [];
    if (t.duration) m.push("<span>" + icon("i-clock") + esc(t.duration) + "</span>");
    if (t.price) m.push("<span>" + esc(t.price) + "</span>");
    return m.length ? '<div class="treat-meta">' + m.join("") + "</div>" : "";
  }

  if ($("#treatGrid") && treatments.length) {
    $("#treatGrid").innerHTML = treatments.map(function (t, i) {
      return '<article class="treat" data-reveal="up">' +
        '<span class="treat-lane" aria-hidden="true">' + pad(i + 1) + "</span>" +
        '<span class="treat-ico">' + icon(ICONS[t.id] || "i-needle") + "</span>" +
        (t.tag ? '<span class="treat-tag">' + esc(t.tag) + "</span>" : "") +
        "<h3>" + esc(t.name) + "</h3><p>" + esc(t.line) + "</p>" + metaHtml(t) +
        '<button class="treat-cta" type="button" data-book data-treat="' + esc(t.id) + '" aria-label="Book ' + esc(t.name) + '">Book this ' + icon("i-arrow") + "</button>" +
        "</article>";
    }).join("");
    $$("#treatGrid [data-reveal]").forEach(function (el, i) {
      el.style.transitionDelay = (i * 0.07) + "s";
      if (typeof rio !== "undefined" && rio) rio.observe(el); else el.classList.add("is-in");
    });
  }
  if ($("#footTreat") && treatments.length) {
    $("#footTreat").innerHTML = treatments.map(function (t) { return '<li><a href="#treatments">' + esc(t.name) + "</a></li>"; }).join("");
  }
  if ($("#bookGrid")) {
    $("#bookGrid").innerHTML = treatments.concat([UNSURE]).map(function (t) {
      return '<button type="button" class="bk' + (t.id === "unsure" ? " bk-unsure" : "") + '" data-book data-treat="' + esc(t.id) + '">' +
        icon(ICONS[t.id] || "i-needle") + "<b>" + esc(t.name) + "</b>" +
        "<span>" + esc([t.duration, t.price].filter(Boolean).join(" · ") || t.tag || "Steve will help you choose") + "</span>" +
        "<em>Book " + icon("i-arrow") + "</em></button>";
    }).join("");
  }

  /* ------------------------------------------------------------------------
     9. Where does it hurt? Body map
     ------------------------------------------------------------------------ */
  var ZONES = [
    { id: "neck", label: "Neck & shoulders", tag: "Desk & car", title: "Tight neck and shoulders", aka: "Knots, stiffness and tension",
      what: "Sore, tight muscles across the top of the shoulders and up into the neck. Some people get headaches with it.",
      why: "Hours at a desk or behind the wheel, stress, and shoulders creeping up towards your ears when you run tired.",
      help: "Hands-on massage to the neck and shoulders, and acupuncture to ease tight spots and help you switch off.",
      tryFirst: "Get up every half hour, raise your screen to eye level, and let your shoulders drop on long runs.",
      flag: "you have numbness, pins and needles or weakness down an arm, or the pain started after a fall or an accident." },
    { id: "back", label: "Lower back", tag: "Very common", title: "Lower back pain", aka: "Stiff, achy or \u2018locked up\u2019",
      what: "An ache or tightness across the low back, often worse after sitting or first thing in the morning.",
      why: "Long days sitting, then running or lifting on tight hips. Weak glutes and core can play a part too.",
      help: "Massage to the back and hips, and acupuncture for pain and muscle tension, with advice on keeping moving.",
      tryFirst: "Keep gently active rather than resting in bed, break up long sits, and walk most days.",
      flag: "you have numbness around your groin or bottom, trouble with your bladder or bowels, pain with a fever, or pain after a fall. Those need a doctor urgently." },
    { id: "hip", label: "Hip & glutes", tag: "Runners", title: "Sore hip or glute", aka: "Tight hips, a pain in the backside",
      what: "Aching deep in the buttock or around the side of the hip, sometimes worse lying on that side.",
      why: "Tight hip flexors from sitting, weak glutes, or a sudden jump in hills or mileage.",
      help: "Deep massage to the glutes and hips, and acupuncture to settle tight, overworked muscles.",
      tryFirst: "Ease back on hills and speed work for a week, and add simple glute exercises like bridges.",
      flag: "you can't put weight on the leg, there's deep groin pain that keeps getting worse, or it followed a fall." },
    { id: "ham", label: "Hamstring", tag: "Speed work", title: "Tight or sore hamstring", aka: "Back-of-the-thigh tightness",
      what: "Tightness or an ache down the back of the thigh, sometimes right up near the sit bone.",
      why: "Sprints, hills and speed sessions, or going hard without warming up properly.",
      help: "Sports massage to release the hamstring and the muscles around it, plus acupuncture if it suits you.",
      tryFirst: "Drop the fast stuff for a few days and keep runs short and easy.",
      flag: "you felt a sudden sharp pain or a \u2018pop\u2019 mid-run, there's bruising, or you can't walk normally." },
    { id: "kneeFront", label: "Front of knee", tag: "Common in runners", title: "Pain around the kneecap", aka: "Often called runner's knee",
      what: "A dull ache around or behind the kneecap, worse on stairs, hills, squatting or after sitting for a while.",
      why: "Upping the miles too fast, lots of downhill, and tight or tired thigh and hip muscles.",
      help: "Massage to the quads, hips and calves, and acupuncture for the pain, with advice on building back up.",
      tryFirst: "Cut back the distance and the hills for a while, and strengthen your thighs and hips.",
      flag: "the knee is swollen, locks or gives way, or you can't fully straighten it." },
    { id: "kneeOut", label: "Outside of knee", tag: "Long runs", title: "Pain on the outside of the knee", aka: "Often blamed on the IT band",
      what: "A sharp or burning pain on the outside of the knee that tends to start at the same point in every run.",
      why: "Long runs, downhill running, always running on the same side of a cambered road, and a big jump in mileage.",
      help: "Massage to the outer thigh, hip and glutes, and acupuncture around the area.",
      tryFirst: "Shorten your runs, skip the downhills for a bit, and vary your routes.",
      flag: "the knee is swollen, locks or gives way, or the pain started with a twist or a knock." },
    { id: "shin", label: "Shin", tag: "New runners", title: "Shin pain", aka: "Often called shin splints",
      what: "An ache along the inside edge of the shin bone, usually worst at the start of a run.",
      why: "Doing too much too soon, hard surfaces and worn-out shoes. Very common when starting out or coming back.",
      help: "Massage to the calves and the muscles along the shin, and acupuncture for pain.",
      tryFirst: "Cut back for a week or two, run on grass or trails, and build up more gradually.",
      flag: "the pain is in one exact spot on the bone, hurts when you press it, or aches at rest or at night. That can be a stress fracture." },
    { id: "calf", label: "Calf & Achilles", tag: "Stiff mornings", title: "Tight calf or sore Achilles", aka: "Achilles tendon pain",
      what: "Tight calves, or a stiff, sore Achilles that's worst first thing and eases as you warm up.",
      why: "More hills, speed work or mileage, a switch to lighter or flatter shoes, and tight calves.",
      help: "Massage to the calves to take the load off, and acupuncture for pain and tightness.",
      tryFirst: "Ease off hills and speed work, and do slow calf raises every day.",
      flag: "you felt a sudden snap or a kick in the back of the ankle, you can't stand on tiptoe, or the calf is hot, swollen and red." },
    { id: "heel", label: "Heel & arch", tag: "First steps", title: "Heel or arch pain", aka: "Plantar heel pain",
      what: "Sharp pain under the heel or along the arch, worst with your first steps in the morning.",
      why: "A jump in mileage, a lot of standing, tight calves, and worn or unsupportive shoes.",
      help: "Massage to the calves and the sole of the foot, and acupuncture for pain.",
      tryFirst: "Wear supportive shoes rather than going barefoot, stretch your calves, and roll your foot on a bottle.",
      flag: "the heel is swollen or bruised, it followed a fall or a jump, or there's numbness or tingling in the foot." }
  ];
  var currentZone = null;
  (function bodyMap() {
    var body = $("#mapBody"), spotsG = $("#mapSpots"), list = $("#zoneList"), report = $("#report");
    if (!body || !list || !report) return;
    var P = poseAt(0.93, GAIT.run, { scale: 1.12, hx: 280, ground: 492 });
    drawRunner(buildRunner(body, COLORS, 1.1), P);
    var spotEls = {};
    ZONES.forEach(function (z) {
      var g = makeSpot(spotsG, z.id, 13);
      g.setAttribute("aria-hidden", "true");
      placeSpot(g, spotAt(P, z.id));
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
    select("kneeFront", false);
    $("#rBook").addEventListener("click", function () {
      openSheet({ notes: currentZone ? "Sore " + currentZone.label.toLowerCase() + " (" + currentZone.title.toLowerCase() + ")" : "" });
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
