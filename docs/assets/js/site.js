/* Fiel v3, phase 2 (13 Dec 2026). Progressive enhancement only: the page reads in full without this file. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Portada B (DEC-92, DEC-100): the conversation plays once, in sequence, when it is on screen.
     The toggle replays the answer it shows. The chat keeps one height (both answers share one cell). */
  var st = document.querySelector(".stage");
  if (st) {
    var timers = [];
    var at = function (ms, f) { timers.push(setTimeout(f, ms)); };
    var final = function () {
      timers.forEach(clearTimeout); timers = [];
      st.classList.remove("is-anim", "is-typing");
      st.querySelectorAll(".rv,.claim").forEach(function (x) { x.classList.add("on"); });
    };
    var play = function () {
      if (reduce.matches) { final(); return; }
      timers.forEach(clearTimeout); timers = [];
      st.classList.remove("is-typing"); st.classList.add("is-anim");
      st.querySelectorAll(".rv,.claim").forEach(function (x) { x.classList.remove("on"); });
      var A = st.querySelector(".ans--" + st.getAttribute("data-mode"));
      var parts = [].slice.call(A.querySelectorAll(".rv")), claims = [].slice.call(A.querySelectorAll(".claim"));
      var after = parts.filter(function (x) { return x.closest(".cites,.cites--none"); });
      parts = parts.filter(function (x) { return after.indexOf(x) < 0; });
      at(150, function () { st.querySelector(".bubble").classList.add("on"); });
      at(600, function () { st.classList.add("is-typing"); st.querySelector(".ai__who").classList.add("on"); });
      var t = 1600;
      at(t, function () { st.classList.remove("is-typing"); });
      parts.forEach(function (x, k) { at(t + 60 + k * 360, function () { x.classList.add("on"); }); });
      t += 60 + parts.length * 360 + 150;
      claims.forEach(function (c, k) { at(t + k * 140, function () { c.classList.add("on"); }); });
      t += claims.length * 140 + 300;
      after.forEach(function (c, k) { at(t + k * 140, function () { c.classList.add("on"); }); });
      var end = t + Math.max(after.length * 140 + 350, 560);
      at(end + 50, function () { st.classList.remove("is-anim"); });
    };
    st.querySelectorAll("[data-set]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (st.getAttribute("data-mode") === b.getAttribute("data-set")) return;
        st.setAttribute("data-mode", b.getAttribute("data-set"));
        st.querySelectorAll("[data-set]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        play();
      });
    });
    if (reduce.matches || !("IntersectionObserver" in window)) final();
    else {
      st.classList.add("is-anim");
      st.querySelectorAll(".rv,.claim").forEach(function (x) { x.classList.remove("on"); });
      var seen = false;
      var io0 = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting && !seen) { seen = true; io0.disconnect(); play(); } });
      }, { threshold: 0.4 });
      io0.observe(st);
    }
  }

  /* How it works (DEC-97, DEC-100, DEC-151): each piece plays once when it is on screen.
     The stack: modules settle from the bottom up, the cables connect, the lights come on.
     The machine: the plates light up, the wave settles on the cream band, the tape advances.
     The knob: it turns to its second and third positions, the lights follow and the approval button comes up.
     The failure: the wave breaks, the light comes on, the signal goes back to Memory, you approve and the tape grows.
     With reduced motion or without JS the final state shows (it is the markup's own state). */
  var still = false;   /* the visitor paused the motion: what has not played yet goes straight to its final state */
  function clock(svg) {   /* the steps of one piece: at() schedules them, or runs them now when the motion is paused */
    var T = [];
    return {
      at: function (ms, f) { if (still) f(); else T.push(setTimeout(f, ms)); },
      stop: function () { T.forEach(clearTimeout); T = []; },
      end: function () { svg.classList.remove("is-anim"); tend(); }
    };
  }
  function nums(d) { return d.match(/-?\d+(\.\d+)?/g).map(Number); }
  function morph(path, to, ms) {
    var a = nums(path.getAttribute("d")), b = nums(path.getAttribute(to)), run = path._m = (path._m || 0) + 1;
    if (still || a.length !== b.length) { path.setAttribute("d", path.getAttribute(to)); return; }
    var t0 = performance.now();
    (function step(now) {
      if (path._m !== run) return;
      var k = Math.max(0, Math.min(1, (now - t0) / ms)), o = "";
      k = 1 - Math.pow(1 - k, 3);
      for (var i = 0; i < a.length; i += 2) o += (i ? "L" : "M") + (a[i] + (b[i] - a[i]) * k).toFixed(1) + " " + (a[i + 1] + (b[i + 1] - a[i + 1]) * k).toFixed(1);
      path.setAttribute("d", k < 1 ? o : path.getAttribute(to));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  function machine(svg) {
    var c = clock(svg), at = c.at;
    return {
      reset: function () {
        svg.classList.add("is-anim"); svg.classList.remove("is-lit");
        svg.querySelectorAll(".rk,.tf,.lamp").forEach(function (x) { x.classList.remove("on"); });
        svg.querySelectorAll(".scr-ai").forEach(function (p) { p.setAttribute("d", p.getAttribute("data-without")); });
      },
      play: function () {
        var rk = svg.querySelectorAll(".rk"), tf = svg.querySelectorAll(".tf"), t = 250;
        rk.forEach(function (x, k) { at(t + k * 170, function () { x.classList.add("on"); }); });
        t += rk.length * 170;
        at(t, function () {
          svg.classList.add("is-lit");
          svg.querySelectorAll(".scr-ai").forEach(function (p) { morph(p, "data-with", 900); });
          svg.querySelectorAll(".lamp").forEach(function (x) { x.classList.add("on"); });
        });
        t += 950;
        tf.forEach(function (x, k) { at(t + k * 140, function () { x.classList.add("on"); }); });
        t += tf.length * 140 + 300;
        at(t, c.end);
      }
    };
  }
  function stack(svg) {
    var c = clock(svg), at = c.at;
    return {
      reset: function () {
        svg.classList.add("is-anim"); svg.classList.remove("is-lit", "wires-on");
        svg.querySelectorAll(".mod").forEach(function (x) { x.classList.remove("on"); });
      },
      play: function () {
        var mods = [].slice.call(svg.querySelectorAll(".mod")).sort(function (x, y) { return x.getAttribute("data-j") - y.getAttribute("data-j"); }), t = 200;
        mods.forEach(function (x, k) { at(t + k * 260, function () { x.classList.add("on"); }); });
        t += mods.length * 260 + 300;
        at(t, function () { svg.classList.add("wires-on"); });
        t += 700;
        at(t, function () { svg.classList.add("is-lit"); });
        t += 500;
        at(t, c.end);
      }
    };
  }
  function flag(svg, sel, on) { svg.querySelectorAll(sel).forEach(function (x) { x.classList.toggle("on", on); }); }
  function knob(svg) {
    var c = clock(svg), at = c.at;
    return {
      reset: function () { svg.classList.add("is-anim"); svg.setAttribute("data-pos", "1"); flag(svg, ".lp", false); },
      play: function () {
        at(450, function () { svg.setAttribute("data-pos", "2"); });
        svg.querySelectorAll('.lp[data-on="2"]').forEach(function (x, k) { at(640 + k * 70, function () { x.classList.add("on"); }); });
        at(1250, function () { svg.setAttribute("data-pos", "3"); });
        svg.querySelectorAll('.lp[data-on="3"]').forEach(function (x, k) { at(1450 + k * 70, function () { x.classList.add("on"); }); });
        at(2000, c.end);
      }
    };
  }
  function fault(svg) {
    var c = clock(svg), at = c.at, btn = svg.querySelector(".ok"), ai = svg.querySelectorAll(".scr-ai"), tf = [].slice.call(svg.querySelectorAll(".tf"));
    var wave = function (to, ms) { ai.forEach(function (p) { morph(p, to, ms); }); };
    return {
      reset: function () {
        svg.classList.add("is-anim", "no-ghost", "no-way"); flag(svg, ".fl,.mem,.tf", false); tf[0].classList.add("on"); btn.classList.remove("is-down");
      },
      play: function () {
        at(200, function () { wave("data-bad", 260); });
        at(320, function () { flag(svg, ".fl", true); });
        at(620, function () { svg.classList.remove("no-way"); });
        at(1180, function () { flag(svg, ".mem", true); });
        at(1500, function () { btn.classList.add("is-down"); });
        at(1720, function () { svg.classList.remove("no-ghost"); wave("data-good", 420); });
        tf.slice(1).forEach(function (x, k) { at(1980 + k * 130, function () { x.classList.add("on"); }); });
        at(2800, c.end);
      }
    };
  }
  var KIND = { machine: machine, stack: stack, knob: knob, fault: fault };
  var pieces = [];
  if (!reduce.matches && "IntersectionObserver" in window) {
    document.querySelectorAll("svg[data-anim]").forEach(function (svg) {
      var c = KIND[svg.getAttribute("data-anim")](svg);
      c.reset(); svg._c = c; svg._played = false; pieces.push(svg);
    });
  }
  function shown(svg) {   /* inside the sticky frame, a piece plays only when its step is the active one */
    var kf = svg.closest(".kf"); if (!kf) return true;
    var fr = kf.closest(".how__frame");
    return !!fr && fr.getAttribute("data-active") === kf.getAttribute("data-step");
  }
  function tryPlay(svg) {
    if (svg._played) return;
    var r = svg.getBoundingClientRect();
    if (r.width < 2 || r.top > innerHeight * 0.75 || r.bottom < innerHeight * 0.2) return;
    if (!shown(svg)) return;
    svg._played = true;
    if (still) svg.classList.add("is-still");
    svg._c.play();
  }
  if (pieces.length) {
    var io1 = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) tryPlay(en.target); }); }, { threshold: [0.3, 0.6] });
    pieces.forEach(function (x) { io1.observe(x); });
    addEventListener("scroll", function () { pieces.forEach(tryPlay); }, { passive: true });
    document.addEventListener("fiel:active", function () { pieces.forEach(tryPlay); });
  }

  /* DEC-153 (28 Dec 2026): once they have played, the drawings of steps 1 and 5 keep a small movement: the reels turn a
     third and the wave breathes, 2.6 s every 8. It stops off screen, in a hidden tab, in the other steps and with the
     pause button (WCAG 2.2.2). With reduced motion, or without JS, there is no movement and no button. */
  var EVERY = 8000, MOVE = 2600, loops = [], pauses = [];
  var session = document.querySelector(".how__part--session"), frame = document.querySelector(".how__frame--steps");
  function free(s) { return !still && !document.hidden && s._in && s._played && !s.classList.contains("is-anim") && shown(s); }
  function cycle(s) {
    s._t = 0;
    if (!free(s)) return;
    s._an = [].map.call(s.querySelectorAll(".rl"), function (r) {
      return r.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(120deg)" }], { duration: MOVE, easing: "cubic-bezier(.45,.05,.25,1)" });
    }).concat([].map.call(s.querySelectorAll(".scr-ai,.scr-band"), function (w) {
      return w.animate([{ transform: "scaleY(1)", easing: "ease-in-out" }, { transform: "scaleY(1.14)", easing: "ease-in-out" }, { transform: "scaleY(1)" }], { duration: MOVE });
    }));
    s._t = setTimeout(function () { cycle(s); }, EVERY);
  }
  function tend() {   /* what may move, moves; what may not, holds where it is and picks up from there */
    loops.forEach(function (s) {
      var by = function (state) { return (s._an || []).filter(function (a) { return a.playState === state; }); };
      if (free(s)) {
        var held = by("paused");
        held.forEach(function (a) { a.play(); });
        if (!s._t) s._t = setTimeout(function () { cycle(s); }, held.length ? EVERY : s._an ? 3000 : 700);
      } else {
        clearTimeout(s._t); s._t = 0;
        by("running").forEach(function (a) { a.pause(); });
      }
    });
    pauses.forEach(function (b) { b.el.hidden = !b.on(); });
  }
  function pauseButton(host, on) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "pzb";
    b.addEventListener("click", function () { still = !still; face(); tend(); });
    host.appendChild(b); pauses.push({ el: b, on: on });
  }
  function face() {
    var d = still ? "M2 1l9 5-9 5z" : "M2 1h3v10H2zM7 1h3v10H7z", word = session.getAttribute(still ? "data-go" : "data-pause");
    pauses.forEach(function (b) { b.el.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="' + d + '"/></svg><span></span>'; b.el.lastChild.textContent = word; });
  }
  if (pieces.length && session && frame && Element.prototype.animate) {
    loops = pieces.filter(function (s) { return /^(machine|fault)$/.test(s.getAttribute("data-anim")); });
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (en) { en.target._in = en.isIntersecting; }); tend(); }, { rootMargin: "-20% 0px -20% 0px" });
    loops.forEach(function (s) {
      io2.observe(s);
      if (!s.closest(".kf")) pauseButton(s.parentNode, function () { return true; });
    });
    pauseButton(frame.parentNode, function () { return /^[15]$/.test(frame.getAttribute("data-active")); });
    face(); tend();
    document.addEventListener("visibilitychange", tend);
    document.addEventListener("fiel:active", tend);
  }

  /* How it works, a session (P-05, 21 Dec 2026): the sticky frame follows the step being read. Steps 3 and 4 show the
     same board, before and after an answer (DEC-151). The pieces have one frame. */
  var steps = document.querySelectorAll(".how__part--session .step");
  if (frame && steps.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = en.target.getAttribute("data-step");
        frame.setAttribute("data-active", n);
        steps.forEach(function (s) { s.classList.toggle("is-active", s === en.target); });
        document.dispatchEvent(new Event("fiel:active"));
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(function (s) { io.observe(s); });
    steps[0].classList.add("is-active");
  }

  /* Copy buttons on the install commands */
  if (navigator.clipboard) {
    document.querySelectorAll(".cmd__copy").forEach(function (b) {
      b.hidden = false;
      var label = b.textContent;
      b.addEventListener("click", function () {
        navigator.clipboard.writeText(b.getAttribute("data-copy")).then(function () {
          b.textContent = b.getAttribute("data-done");
          setTimeout(function () { b.textContent = label; }, 1600);
        });
      });
    });
  }

  /* The phone's menu closes when a section is chosen; it used to stay open over the first screen (P-46, 29 Dec 2026) */
  document.querySelectorAll('.mnav a[href^="#"]').forEach(function (x) {
    x.addEventListener("click", function () { x.closest("details").open = false; });
  });

  /* DEC-106 (14 Dec): the Tipo case opens in a modal. Without this code the case reads in place as a section and the
     CTA is a plain link to #tipo. Here the section moves into a native <dialog> opened with showModal(): the page
     behind is inert and does not scroll, Esc and the backdrop close it, and focus goes back to what opened it. */
  var tipo = document.getElementById("tipo");
  if (tipo && window.HTMLDialogElement) {
    var dlg = document.createElement("dialog");
    dlg.className = "tipo-dlg";
    dlg.setAttribute("aria-labelledby", "tipo-h");
    var bar = document.createElement("div");
    bar.className = "tipo-dlg__bar";
    var shut = document.createElement("button");
    shut.type = "button";
    shut.className = "btn tipo-dlg__close";
    shut.textContent = tipo.getAttribute("data-close-label") || "Close";
    bar.appendChild(shut);
    var scroller = document.createElement("div");
    scroller.className = "tipo-dlg__scroll";
    tipo.parentNode.insertBefore(dlg, tipo);
    scroller.appendChild(bar);
    scroller.appendChild(tipo);
    dlg.appendChild(scroller);
    var cta = document.querySelector("[data-tipo-open]");
    var opener = null, pageY = 0;
    /* P-33 (28 Dec 2026). The open case is one step in the history: Back closes it, a second Back leaves the site.
       Closing with the button, Esc or the backdrop walks that step back, so no extra steps are left. */
    var STEP = { fielCase: true };
    var base = function () { return location.pathname + location.search; };
    var goTo = function (y) { window.scrollTo({ top: y, behavior: "instant" }); };
    var open = function (from, stepIsThere) {
      if (dlg.open) return;
      opener = from || cta;
      pageY = window.scrollY;
      if (!stepIsThere) history.pushState(STEP, "", "#tipo");
      document.documentElement.style.setProperty("--bar-w", (window.innerWidth - document.documentElement.clientWidth) + "px");
      document.documentElement.classList.add("dlg-open");
      dlg.showModal();
      scroller.scrollTop = 0;
      shut.focus();
    };
    var settle = function () {   /* the page stays where it was, with the focus on what opened the case */
      var back = opener && document.contains(opener) && opener.offsetParent !== null ? opener : cta;
      goTo(pageY);
      if (back) back.focus({ preventScroll: true });
    };
    dlg.addEventListener("close", function () {
      document.documentElement.classList.remove("dlg-open");
      settle();
      if (location.hash === "#tipo") history.back();
      else opener = null;   /* closed with Back: that step is already gone, so the next Back is the browser's (P-44, 29 Dec 2026) */
    });
    window.addEventListener("popstate", function () {
      if (location.hash === "#tipo") {   /* Forward, or the address typed by hand: the step already exists */
        if (!history.state) history.replaceState(STEP, "", "#tipo");
        open(cta, true);
      } else if (dlg.open) dlg.close();
      else if (opener) {   /* closed from the page: undo the browser's own scroll. Going back to an address like #how, Chrome
                              jumps to that section after this event, so once more on the next frame (P-46, 29 Dec 2026) */
        settle();
        requestAnimationFrame(function () { settle(); opener = null; });
      }
    });
    shut.addEventListener("click", function () { dlg.close(); });
    /* the backdrop is the dialog itself, outside its box. It closes only when the click starts and ends there,
       so selecting text and letting go outside does not close the case */
    var outside = function (ev) {
      var r = dlg.getBoundingClientRect();
      return ev.target === dlg && (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom);
    };
    var downOutside = false;
    dlg.addEventListener("pointerdown", function (ev) { downOutside = outside(ev); });
    dlg.addEventListener("click", function (ev) {
      if (downOutside && outside(ev)) dlg.close();
      downOutside = false;
    });
    document.addEventListener("click", function (ev) {
      var link = ev.target.closest && ev.target.closest('a[href="#tipo"]');
      if (!link) return;
      ev.preventDefault();
      var menu = link.closest("details");
      if (menu) { menu.open = false; open(menu.querySelector("summary")); return; }
      open(link);
    });
    if (location.hash === "#tipo") {
      /* arriving at #tipo: the page goes under the case as its own step, on the block that opens it */
      if (!history.state || !history.state.fielCase) {
        history.replaceState(null, "", base());
        cta.scrollIntoView({ block: "center", behavior: "instant" });
        open(cta);
      } else open(cta, true);
      /* at the end of the load the browser jumps to #tipo and drops the focus: put both back, once */
      var fix = function () {
        requestAnimationFrame(function () {
          if (!dlg.open) return;
          scroller.scrollTop = 0; shut.focus();
        });
      };
      if (document.readyState === "complete") fix(); else window.addEventListener("load", fix, { once: true });
    }
  }
})();
