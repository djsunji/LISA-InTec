/* LISA inTec · Vorschlag 2 · Interaktionen, ohne Bibliotheken */
(function () {
  "use strict";
  var doc = document;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* Fotos: Lädt ein Bild nicht, wird es ausgeblendet und die Ersatzgrafik bleibt sichtbar */
  each(doc.querySelectorAll("img[data-photo]"), function (img) {
    var hide = function () { img.hidden = true; };
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });

  /* Kopfzeile: Linie und Schatten erst nach dem Scrollen */
  var header = doc.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Mobiles Menü */
  var menuBtn = doc.querySelector(".menu-btn");
  var nav = doc.getElementById("nav");
  if (menuBtn && nav) {
    var menuLabel = menuBtn.querySelector("span");
    var setMenu = function (open, returnFocus) {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (menuLabel) menuLabel.textContent = open ? "Schliessen" : "Menü";
      if (!open && returnFocus) menuBtn.focus();
    };
    menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) setMenu(false, true);
    });
    doc.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !e.target.closest(".header-row")) setMenu(false);
    });
  }

  /* Kopieren (Telefon, E-Mail, Anfrage-Text) */
  function fallbackCopy(text) {
    var ta = doc.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.top = "0"; ta.style.opacity = "0";
    doc.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = doc.execCommand("copy"); } catch (e) { ok = false; }
    doc.body.removeChild(ta);
    return ok;
  }
  function copyText(text, button) {
    if (!button.getAttribute("data-label")) button.setAttribute("data-label", button.textContent);
    var label = button.getAttribute("data-label");
    var done = function (ok) {
      button.textContent = ok ? "Kopiert" : "Bitte von Hand kopieren";
      clearTimeout(button._t);
      button._t = setTimeout(function () { button.textContent = label; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  }
  each(doc.querySelectorAll("[data-copy]"), function (b) {
    b.addEventListener("click", function () { copyText(b.getAttribute("data-copy"), b); });
  });

  /* Jetzt erreichbar? Schweizer Zeit, Mo–Fr 08–12 und 13–17 Uhr */
  var statuses = doc.querySelectorAll(".open-now");
  if (statuses.length) {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Zurich", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(new Date());
      var part = function (type) {
        for (var i = 0; i < parts.length; i++) { if (parts[i].type === type) return parts[i].value; }
        return "";
      };
      var mins = parseInt(part("hour"), 10) * 60 + parseInt(part("minute"), 10);
      var workday = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(part("weekday")) !== -1;
      var isOpen = workday && ((mins >= 480 && mins < 720) || (mins >= 780 && mins < 1020));
      if (!isNaN(mins)) {
        each(statuses, function (s) {
          s.classList.toggle("is-open", isOpen);
          s.textContent = isOpen ? "Jetzt erreichbar" : "Zurzeit geschlossen, E-Mail jederzeit möglich";
          s.hidden = false;
        });
      }
    } catch (e) { /* Anzeige bleibt verborgen */ }
  }

  /* Jahr in der Fusszeile */
  each(doc.querySelectorAll("[data-year]"), function (el) { el.textContent = String(new Date().getFullYear()); });

  /* Einblenden beim Scrollen, nur für Elemente unterhalb des ersten Bildschirms */
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("armed");
        entry.target.classList.add("shown");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    each(doc.querySelectorAll(".reveal"), function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("armed"); io.observe(el); }
    });
  }

  /* Schnittzeichnung und Stationen hängen zusammen */
  var drawing = doc.querySelector(".drawing");
  var stations = doc.querySelectorAll(".station[data-n]");
  if (drawing) {
    var spots = drawing.querySelectorAll(".hs[data-n]");
    var setActive = function (n) {
      if (n) drawing.setAttribute("data-active", n); else drawing.removeAttribute("data-active");
      each(spots, function (s) { s.classList.toggle("is-on", s.getAttribute("data-n") === n); });
      each(stations, function (s) { s.classList.toggle("is-active", s.getAttribute("data-n") === n); });
    };
    each(spots, function (spot) {
      var n = spot.getAttribute("data-n");
      spot.addEventListener("mouseenter", function () { setActive(n); });
      spot.addEventListener("mouseleave", function () { setActive(null); });
      spot.addEventListener("focus", function () { setActive(n); });
      spot.addEventListener("blur", function () { setActive(null); });
      spot.addEventListener("click", function () {
        var st = doc.getElementById("station-" + n);
        if (!st) return;
        st.classList.remove("flash");
        void st.offsetWidth;
        st.classList.add("flash");
      });
    });
    each(stations, function (st) {
      var n = st.getAttribute("data-n");
      st.addEventListener("mouseenter", function () { setActive(n); });
      st.addEventListener("mouseleave", function () { setActive(null); });
      st.addEventListener("animationend", function () { st.classList.remove("flash"); });
    });
  }

  /* Reiter (Zielgruppen) mit Pfeiltasten, Pos1 und Ende */
  each(doc.querySelectorAll("[data-tabs]"), function (box) {
    var list = box.querySelector('[role="tablist"]');
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = doc.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
      if (list && list.scrollWidth > list.clientWidth + 2) {
        var l = tab.offsetLeft - list.offsetLeft, r = l + tab.offsetWidth;
        if (l < list.scrollLeft || r > list.scrollLeft + list.clientWidth) {
          list.scrollTo({ left: Math.max(0, l - 16), behavior: reduce ? "auto" : "smooth" });
        }
      }
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var j = -1;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") j = 0;
        else if (e.key === "End") j = tabs.length - 1;
        if (j < 0) return;
        e.preventDefault();
        select(tabs[j], true);
      });
    });
  });

  /* Spleissgerät: Statuszeile im Takt der 6-Sekunden-Animation */
  var spliceState = doc.querySelector(".splice-state");
  var feeder = doc.querySelector(".widget .fiber-l");
  if (spliceState && feeder && !reduce) {
    var timers = [];
    var phase = function (t) { return t < 2100 ? "Fasern ausrichten" : t < 3360 ? "Lichtbogen" : "Signal durchgängig"; };
    var schedule = function (t) {
      timers.forEach(clearTimeout); timers = [];
      spliceState.textContent = phase(t);
      [2100, 3360].forEach(function (at) {
        if (at > t) timers.push(setTimeout(function () { spliceState.textContent = phase(at); }, at - t));
      });
    };
    feeder.addEventListener("animationstart", function () { schedule(0); });
    feeder.addEventListener("animationiteration", function () { schedule(0); });
    var running = feeder.getAnimations ? feeder.getAnimations()[0] : null;
    if (running && running.currentTime != null) schedule(running.currentTime % 6000);
  }

  /* Anfrage zusammenstellen: Es wird nichts übertragen, nur eine E-Mail vorbereitet */
  var form = doc.getElementById("anfrage-form");
  if (form) {
    var err = doc.getElementById("anfrage-err");
    var out = doc.getElementById("anfrage-out");
    var outTitle = doc.getElementById("anfrage-out-title");
    var outText = doc.getElementById("anfrage-text");
    var mailLink = doc.getElementById("anfrage-mail");
    var copyBtn = doc.getElementById("anfrage-copy");
    var val = function (name) { var el = form.elements[name]; return el && el.value ? String(el.value).trim() : ""; };
    var joinDe = function (items) {
      return items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + " und " + items[items.length - 1];
    };
    var mark = function (name, bad) {
      var el = form.elements[name];
      if (!el) return;
      if (bad) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
    };
    form.addEventListener("input", function (e) { if (e.target.removeAttribute) e.target.removeAttribute("aria-invalid"); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var topics = Array.prototype.slice.call(form.querySelectorAll('input[name="anliegen"]:checked')).map(function (c) { return c.value; });
      var name = val("name"), tel = val("telefon"), email = val("email");
      var emailOk = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var missing = [];
      if (!name) missing.push("Ihren Namen");
      if (!tel && !email) missing.push("eine Telefonnummer oder E-Mail-Adresse");
      if (!emailOk) missing.push("eine gültige E-Mail-Adresse");
      mark("name", !name);
      mark("telefon", !tel && !email);
      mark("email", (!tel && !email) || !emailOk);
      if (missing.length) {
        err.textContent = "Bitte ergänzen Sie " + joinDe(missing) + ".";
        err.hidden = false;
        out.hidden = true;
        err.focus();
        return;
      }
      err.hidden = true;

      var lines = ["Guten Tag", ""];
      lines.push(val("nachricht") || "Ich interessiere mich für Ihre Leistungen und bitte Sie um Kontaktaufnahme.");
      lines.push("");
      var facts = [
        ["Anliegen", topics.join(", ")],
        ["Ich bin", val("rolle")],
        ["Adresse des Objekts", val("adresse")],
        ["Anzahl Wohnungen oder Büros", val("einheiten")],
        ["Zeitraum", val("zeitraum")]
      ].filter(function (f) { return f[1]; });
      if (facts.length) {
        facts.forEach(function (f) { lines.push(f[0] + ": " + f[1]); });
        lines.push("");
      }
      lines.push("Sie erreichen mich unter:");
      if (tel) lines.push("Telefon: " + tel);
      if (email) lines.push("E-Mail: " + email);
      lines.push("", "Freundliche Grüsse", name);

      var body = lines.join("\n");
      var subject = "Anfrage" + (topics.length ? ": " + topics.join(", ") : "") + " (" + name + ")";
      outText.value = body;
      mailLink.href = "mailto:info@lisa-intec.ch?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      out.hidden = false;
      outTitle.focus();
    });
    if (copyBtn) copyBtn.addEventListener("click", function () { copyText(outText.value, copyBtn); });
  }

  /* Startbild: ein leuchtendes Glasfaserband in den Logofarben, das sanft wogt */
  (function () {
    var cv = doc.querySelector(".hero-fibers");
    if (!cv || !cv.getContext) return;
    var c2 = cv.getContext("2d");
    var hex = ["#e7b021", "#86b833", "#cf006a", "#2390e6", "#003094", "#e7b021", "#86b833", "#cf006a", "#2390e6"];
    var tone = hex.map(function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; });
    var m = hex.length, w = 0, h = 0, time = 0, frame = 0, seen = false, prev = 0, dots = [];

    // Höhe einer Faser an der Stelle x: gemeinsame Welle, dazu ein Auf- und Zufächern entlang des Bandes
    function fy(i, x) {
      var k = i - (m - 1) / 2, p = x / Math.max(w, 640);
      var spread = h * (0.03 + 0.026 * (0.5 + 0.5 * Math.sin(p * 5.4 + time * 0.00032)));
      return h * 0.52 + k * spread
        + Math.sin(p * 8 + time * 0.00042 + k * 0.12) * h * 0.15
        + Math.sin(p * 17 - time * 0.00027 + k * 0.35) * h * 0.03;
    }
    function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
    function paint() {
      var step = 6;
      c2.clearRect(0, 0, w, h);
      c2.lineCap = "round"; c2.lineJoin = "round";
      for (var pass = 0; pass < 2; pass++) {
        c2.lineWidth = pass ? 1.6 : 6;
        for (var i = 0; i < m; i++) {
          c2.beginPath();
          for (var x = -step; x <= w + step; x += step) {
            if (x === -step) c2.moveTo(x, fy(i, x)); else c2.lineTo(x, fy(i, x));
          }
          c2.strokeStyle = rgba(tone[i], pass ? 0.62 : 0.1);
          c2.stroke();
        }
      }
      for (var j = 0; j < dots.length; j++) {
        var d = dots[j], c = tone[d.i], px = d.x, py = fy(d.i, px);
        var g = c2.createRadialGradient(px, py, 0, px, py, 12);
        g.addColorStop(0, "rgba(255,255,255,1)");
        g.addColorStop(0.28, rgba(c, 0.95));
        g.addColorStop(1, rgba(c, 0));
        c2.globalAlpha = Math.max(0, Math.min(1, px / 90, (w - px) / 90));
        c2.fillStyle = g;
        c2.beginPath(); c2.arc(px, py, 12, 0, Math.PI * 2); c2.fill();
      }
      c2.globalAlpha = 1;
    }
    function fit() {
      var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr)); cv.height = Math.max(1, Math.round(h * dpr));
      c2.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    }
    function loop(ts) {
      var dt = prev ? Math.min(50, ts - prev) : 16; prev = ts;
      time += dt;
      if (Math.random() < 0.03 && dots.length < 7) dots.push({ i: Math.floor(Math.random() * m), x: -12, v: 0.11 + Math.random() * 0.1 });
      for (var j = dots.length - 1; j >= 0; j--) { dots[j].x += dots[j].v * dt; if (dots[j].x > w + 12) dots.splice(j, 1); }
      paint();
      frame = requestAnimationFrame(loop);
    }
    function play() { if (!frame && !reduce && seen && !doc.hidden) { prev = 0; frame = requestAnimationFrame(loop); } }
    function pause() { if (frame) { cancelAnimationFrame(frame); frame = 0; } }

    fit();
    for (var s = 0; s < 4; s++) dots.push({ i: (s * 2 + 1) % m, x: w * (0.16 + s * 0.22), v: 0.13 });
    paint();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(cv);
    else window.addEventListener("resize", fit);
    if (reduce) return;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        seen = entries[0].isIntersecting;
        if (seen) play(); else pause();
      }).observe(cv);
    } else { seen = true; play(); }
    doc.addEventListener("visibilitychange", function () { if (doc.hidden) pause(); else play(); });
  })();

  /* Schlussaufruf: Glasfasern in den Logofarben, gebündelt von links, aufgefächert nach rechts */
  var canvas = doc.querySelector(".cta canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var cols = ["#e7b021", "#86b833", "#cf006a", "#2390e6", "#003094", "#e7b021", "#86b833", "#cf006a", "#2390e6", "#003094"];
  var rgb = cols.map(function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; });
  var n = cols.length, W = 0, H = 0, pulses = [], raf = 0, visible = false, last = 0;

  function geometry() {
    var narrow = W < 720;
    return narrow
      ? { sx: W * 0.32, sy: H * 0.86, top: H * 0.62, bottom: H * 1.04 }
      : { sx: W * 0.56, sy: H * 0.5, top: H * 0.06, bottom: H * 0.94 };
  }
  // t 0..1: gebündelte Strecke bis zur Aufteilung, t 1..2: Bogen zum eigenen Endpunkt
  function point(i, t, g) {
    var off = (i - (n - 1) / 2) * 2.6;
    if (t <= 1) return [-20 + (g.sx + 20) * t, g.sy + off];
    var u = t - 1, v = 1 - u;
    var ey = g.top + (g.bottom - g.top) * (i / (n - 1));
    var x0 = g.sx, y0 = g.sy + off, x1 = g.sx + (W - g.sx) * 0.38, y1 = y0, x2 = g.sx + (W - g.sx) * 0.55, y2 = ey, x3 = W + 20, y3 = ey;
    return [
      v * v * v * x0 + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3,
      v * v * v * y0 + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3
    ];
  }
  function draw() {
    var g = geometry();
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = "round";
    ctx.lineWidth = 1.7;
    for (var i = 0; i < n; i++) {
      ctx.beginPath();
      for (var s = 0; s <= 80; s++) {
        var p = point(i, (s / 80) * 2, g);
        if (s === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
      }
      ctx.strokeStyle = cols[i];
      ctx.globalAlpha = 0.6;
      ctx.stroke();
    }
    // Spleissschutz an der Aufteilung
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#b9c6da";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(g.sx - 40, g.sy - 17, 54, 34, 6); else ctx.rect(g.sx - 40, g.sy - 17, 54, 34);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#dde4ef";
    ctx.fillRect(g.sx - 34, g.sy - 1.5, 42, 3);
    // Lichtimpulse
    for (var j = 0; j < pulses.length; j++) {
      var pl = pulses[j], q = point(pl.f, pl.t, g), c = rgb[pl.f];
      var grad = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 13);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.25, "rgba(" + c[0] + "," + c[1] + "," + c[2] + ",0.95)");
      grad.addColorStop(1, "rgba(" + c[0] + "," + c[1] + "," + c[2] + ",0)");
      ctx.globalAlpha = Math.min(1, (2 - pl.t) * 3, pl.t * 6);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(q[0], q[1], 13, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function resize() {
    var r = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.max(1, Math.round(W * dpr)); canvas.height = Math.max(1, Math.round(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  function tick(ts) {
    var dt = last ? Math.min(50, ts - last) : 16; last = ts;
    if (Math.random() < 0.045 && pulses.length < 9) pulses.push({ f: Math.floor(Math.random() * n), t: 0, v: 0.00032 + Math.random() * 0.00022 });
    for (var i = pulses.length - 1; i >= 0; i--) { pulses[i].t += pulses[i].v * dt; if (pulses[i].t > 2) pulses.splice(i, 1); }
    draw();
    raf = requestAnimationFrame(tick);
  }
  function start() { if (!raf && !reduce && visible && !doc.hidden) { last = 0; raf = requestAnimationFrame(tick); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

  resize();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize", resize);
  if (reduce) return;
  for (var k = 0; k < 5; k++) pulses.push({ f: (k * 3) % n, t: 0.2 + k * 0.33, v: 0.0004 });
  draw();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }).observe(canvas);
  } else { visible = true; start(); }
  doc.addEventListener("visibilitychange", function () { if (doc.hidden) stop(); else start(); });
  var cta = canvas.parentElement, lastSpawn = 0;
  cta.addEventListener("pointermove", function (e) {
    if (e.timeStamp - lastSpawn < 140 || pulses.length > 18) return;
    lastSpawn = e.timeStamp;
    var r = cta.getBoundingClientRect(), g = geometry();
    var rel = ((e.clientY - r.top) - g.top) / Math.max(1, g.bottom - g.top);
    pulses.push({ f: Math.max(0, Math.min(n - 1, Math.round(rel * (n - 1)))), t: 0, v: 0.0006 + Math.random() * 0.0003 });
  });
})();
