/* ==========================================================================
   Brand Tectix — shared site script
   Developed by Syed Muhammad Tayyab
   Works on every page: preloader, cursor, nav, drawer, hero canvas,
   word-split headline, reveals, Impact Ledger counters, contact form,
   and optional CMS hydration (data-cms / data-cms-src).
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var body = doc.body;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = typeof window.gsap !== "undefined";

  // Config — override before this script loads with window.BT_CONFIG = {...}
  var CONFIG = Object.assign({
    cmsEndpoint: "/api/pages/",      // GET  {cmsEndpoint}{slug} -> { "hero.title": "...", ... }
    contactEndpoint: "/api/contact", // POST JSON { first_name, email, phonenumber, message, page }
    contactEmail: "brandtactix.co@gmail.com"
  }, window.BT_CONFIG || {});

  /* ---------------- Preloader ---------------- */
  body.classList.add("is-loading");
  var pre = $("#bt-preloader");
  var bar = pre && $(".bt-preloader-bar span", pre);
  var progress = 0;
  var tick = setInterval(function () {
    progress = Math.min(progress + Math.random() * 18, 90);
    if (bar) bar.style.width = progress + "%";
  }, 120);

  var finished = false;
  function finishLoading() {
    if (finished) return;
    finished = true;
    clearInterval(tick);
    if (bar) bar.style.width = "100%";
    setTimeout(function () {
      if (pre) pre.classList.add("is-done");
      body.classList.remove("is-loading");
      introAnimation();
    }, 280);
  }
  window.addEventListener("load", finishLoading);
  setTimeout(finishLoading, 4000); // never trap the visitor behind the loader

  /* ---------------- Active nav link ---------------- */
  var slug = body.getAttribute("data-page-slug") || "";
  $$(".bt-nav-links a, .bt-dd-panel a, .bt-drawer a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").replace(/\.html$/, "");
    if (slug && href === slug) a.classList.add("is-active");
  });
  if ($(".bt-dd-panel a.is-active")) {
    var ddTrigger = $(".has-dd > a");
    if (ddTrigger) ddTrigger.classList.add("is-active");
  }

  /* ---------------- Nav: scroll state + hide on scroll down ---------------- */
  var nav = $(".bt-nav");
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    if (nav) {
      nav.classList.toggle("is-scrolled", y > 40);
      var drawerOpen = drawer && drawer.classList.contains("is-open");
      nav.classList.toggle("is-hidden", y > lastY && y > 400 && !drawerOpen);
    }
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------------- Dropdown (keyboard / touch) ---------------- */
  $$(".has-dd").forEach(function (li) {
    var trigger = $("a", li);
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      var open = li.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  doc.addEventListener("click", function (e) {
    $$(".has-dd.is-open").forEach(function (li) {
      if (!li.contains(e.target)) li.classList.remove("is-open");
    });
  });

  /* ---------------- Mobile drawer ---------------- */
  var drawer = $(".bt-drawer");
  var burger = $(".bt-burger");
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    body.style.overflow = open ? "hidden" : "";
    if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { var c = $(".bt-drawer-close", drawer); if (c) c.focus(); }
  }
  if (burger) burger.addEventListener("click", function () { setDrawer(true); });
  if (drawer) {
    $(".bt-drawer-veil", drawer).addEventListener("click", function () { setDrawer(false); });
    $(".bt-drawer-close", drawer).addEventListener("click", function () { setDrawer(false); });
    $$("a", drawer).forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (a.getAttribute("href") === "#") { e.preventDefault(); return; }
        setDrawer(false);
      });
    });
  }
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setDrawer(false); });

  /* ---------------- Smooth anchor scrolling with nav offset ---------------- */
  $$('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    a.addEventListener("click", function (e) {
      var target = $(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ---------------- Custom cursor ---------------- */
  var cursor = $(".bt-cursor");
  if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var cx = 0, cy = 0, tx = 0, ty = 0;
    doc.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.add("is-visible");
    });
    doc.addEventListener("mouseleave", function () { cursor.classList.remove("is-visible"); });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cursor.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      requestAnimationFrame(loop);
    })();
    $$("a, button, [data-magnetic], input, textarea").forEach(function (el) {
      el.addEventListener("mouseenter", function () { cursor.classList.add("is-hover"); });
      el.addEventListener("mouseleave", function () { cursor.classList.remove("is-hover"); });
    });
  } else if (cursor) {
    cursor.remove();
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    $$("[data-magnetic]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width / 2) * 0.25;
        var dy = (e.clientY - r.top - r.height / 2) * 0.35;
        el.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transition = "transform .45s cubic-bezier(.22,1,.36,1)";
        el.style.transform = "";
        setTimeout(function () { el.style.transition = ""; }, 450);
      });
    });
  }

  /* ---------------- Word-split headline ---------------- */
  function splitWords(el) {
    if (!el || el.dataset.splitDone) return;
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map(function (w) {
      return '<span class="w" aria-hidden="true"><span>' + w.replace(/</g, "&lt;") + "</span></span>";
    }).join(" ");
    el.dataset.splitDone = "1";
  }

  function introAnimation() {
    var h1 = $("[data-split-words]");
    splitWords(h1);
    if (reduceMotion) return;
    var parts = [".bt-hero-eyebrow", ".bt-hero-sub", ".bt-hero-row", ".bt-scroll-cue"];
    if (hasGSAP) {
      var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".bt-hero-media img", { scale: 1.25, duration: 2.2 }, 0)
        .from(".bt-hero-eyebrow", { y: 20, opacity: 0, duration: 1 }, 0.1);
      if (h1) tl.from($$(".w > span", h1), { yPercent: 110, duration: 1.1, stagger: 0.06 }, 0.2);
      tl.from(".bt-hero-sub", { y: 24, opacity: 0, duration: 1 }, 0.6)
        .from(".bt-hero-row > *", { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.75)
        .from(".bt-scroll-cue", { opacity: 0, duration: 1 }, 1);

      if (window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        gsap.to(".bt-hero-media img", {
          yPercent: 12, ease: "none",
          scrollTrigger: { trigger: ".bt-hero", start: "top top", end: "bottom top", scrub: true }
        });
        gsap.to(".bt-hero-inner", {
          y: -80, opacity: 0.2, ease: "none",
          scrollTrigger: { trigger: ".bt-hero", start: "top top", end: "bottom top", scrub: true }
        });
      }
    } else {
      parts.forEach(function (s, i) {
        var el = $(s); if (!el) return;
        el.animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }],
          { duration: 900, delay: 150 * i, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
      });
    }
  }

  /* ---------------- Reveal on scroll ---------------- */
  var revealIO = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }) : null;
  $$(".bt-reveal").forEach(function (el) {
    if (revealIO && !reduceMotion) revealIO.observe(el); else el.classList.add("is-in");
  });

  /* ---------------- Impact Ledger counters + sparklines ---------------- */
  function runCounter(item) {
    var num = $(".num", item);
    var target = parseFloat(item.getAttribute("data-value")) || 0;
    var decimals = (String(item.getAttribute("data-value")).split(".")[1] || "").length;
    var path = $(".bt-ledger-spark path", item);
    if (path && path.getTotalLength) {
      var len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.getBoundingClientRect();
      path.style.transition = "stroke-dashoffset 1.8s cubic-bezier(.22,1,.36,1)";
      path.style.strokeDashoffset = 0;
    }
    if (reduceMotion) { num.textContent = target.toFixed(decimals); return; }
    var start = null, dur = 1800;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      num.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var ledgerItems = $$(".bt-ledger-item");
  if (ledgerItems.length) {
    if ("IntersectionObserver" in window) {
      var ledgerIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          ledgerItems.forEach(function (item, i) { setTimeout(function () { runCounter(item); }, i * 140); });
          ledgerIO.disconnect();
        });
      }, { threshold: 0.35 });
      ledgerIO.observe(ledgerItems[0].closest(".bt-ledger") || ledgerItems[0]);
    } else {
      ledgerItems.forEach(runCounter);
    }
  }

  /* ---------------- Hero canvas: Three.js particle network (2D fallback) ---------------- */
  var canvas = $(".bt-hero-canvas");
  if (canvas && !reduceMotion) {
    if (window.THREE) initThreeHero(canvas); else init2DHero(canvas);
  }

  function initThreeHero(cv) {
    var hero = cv.parentElement;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
    } catch (err) { init2DHero(cv); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(60, 1, 1, 2000);
    camera.position.z = 520;

    var COUNT = window.innerWidth < 760 ? 260 : 620;
    var positions = new Float32Array(COUNT * 3);
    var colors = new Float32Array(COUNT * 3);
    var indigo = new THREE.Color(0x6d64ff), gold = new THREE.Color(0xf2b544), white = new THREE.Color(0xffffff);
    for (var i = 0; i < COUNT; i++) {
      var r = 180 + Math.random() * 380;
      var th = Math.random() * Math.PI * 2;
      var ph = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.6;
      positions[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.8;
      positions[i * 3 + 2] = r * Math.cos(ph);
      var c = Math.random() < 0.12 ? gold : (Math.random() < 0.5 ? indigo : white);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    var mat = new THREE.PointsMaterial({ size: 3.2, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending });
    var points = new THREE.Points(geo, mat);
    var group = new THREE.Group();
    group.add(points);

    // Connection lines between near neighbours (computed once)
    var linePos = [];
    var maxDist = 70, maxLinks = 900;
    for (var a = 0; a < COUNT && linePos.length / 6 < maxLinks; a++) {
      for (var b = a + 1; b < COUNT; b++) {
        var dx = positions[a * 3] - positions[b * 3];
        var dy = positions[a * 3 + 1] - positions[b * 3 + 1];
        var dz = positions[a * 3 + 2] - positions[b * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < maxDist * maxDist) {
          linePos.push(positions[a * 3], positions[a * 3 + 1], positions[a * 3 + 2], positions[b * 3], positions[b * 3 + 1], positions[b * 3 + 2]);
        }
      }
    }
    var lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
    var lines = new THREE.LineSegments(lgeo, new THREE.LineBasicMaterial({ color: 0x6d64ff, transparent: true, opacity: 0.16 }));
    group.add(lines);
    scene.add(group);

    var mx = 0, my = 0;
    window.addEventListener("mousemove", function (e) {
      mx = (e.clientX / window.innerWidth - 0.5);
      my = (e.clientY / window.innerHeight - 0.5);
    });

    function resize() {
      var w = hero.clientWidth, h = hero.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(hero);
    }
    var clock = new THREE.Clock();
    (function animate() {
      requestAnimationFrame(animate);
      if (!visible || doc.hidden) return;
      var t = clock.getElapsedTime();
      group.rotation.y = t * 0.05 + mx * 0.4;
      group.rotation.x = Math.sin(t * 0.1) * 0.08 + my * 0.25;
      renderer.render(scene, camera);
    })();
  }

  function init2DHero(cv) {
    var ctx = cv.getContext("2d");
    if (!ctx) return;
    var hero = cv.parentElement, w, h, dpr = Math.min(window.devicePixelRatio || 1, 2), pts = [];
    function resize() {
      w = hero.clientWidth; h = hero.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round((w * h) / 16000);
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, g: Math.random() < .12 });
    }
    resize();
    window.addEventListener("resize", resize);
    (function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) { ctx.strokeStyle = "rgba(109,100,255," + (0.18 * (1 - d / 120)) + ")"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        ctx.fillStyle = p.g ? "rgba(242,181,68,.9)" : "rgba(255,255,255,.6)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.g ? 2 : 1.4, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(draw);
    })();
  }

  /* ---------------- Contact form ---------------- */
  var form = $("#bt-contact-form");
  if (form) {
    var note = $("#bt-form-note");
    var submit = $(".bt-submit", form);
    var setNote = function (msg, ok) {
      if (!note) return;
      note.textContent = msg;
      note.className = "bt-form-note " + (ok ? "is-ok" : "is-err");
    };
    form.setAttribute("novalidate", "");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      $$("input, textarea", form).forEach(function (f) {
        var bad = !f.checkValidity();
        if (f.name === "phonenumber" && f.value && !/^[+()\d\s-]{7,20}$/.test(f.value.trim())) bad = true;
        f.closest(".bt-field").classList.toggle("is-invalid", bad);
        if (bad) valid = false;
      });
      if (!valid) { setNote("Please fill in every field with a valid value.", false); return; }

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
      data.page = slug;
      submit.disabled = true;
      var label = submit.textContent;
      submit.textContent = "Sending…";

      fetch(CONFIG.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        setNote("Thanks, " + (data.first_name || "there") + ". We'll be in touch within one business day.", true);
      }).catch(function () {
        // No backend reachable (static hosting) — fall back to the visitor's email app.
        var subject = encodeURIComponent("Project enquiry — " + (data.first_name || "Website"));
        var bodyTxt = encodeURIComponent(
          "Name: " + data.first_name + "\nEmail: " + data.email + "\nPhone: " + data.phonenumber +
          "\nPage: " + data.page + "\n\n" + data.message);
        window.location.href = "mailto:" + CONFIG.contactEmail + "?subject=" + subject + "&body=" + bodyTxt;
        setNote("Opening your email app to send the request…", true);
      }).then(function () {
        submit.disabled = false;
        submit.textContent = label;
      });
    });
    $$("input, textarea", form).forEach(function (f) {
      f.addEventListener("input", function () { f.closest(".bt-field").classList.remove("is-invalid"); });
    });
  }

  /* ---------------- CMS hydration (optional) ---------------- */
  // Expects JSON like { "hero.title": "...", "hero.subtitle": "...", "hero.image": "https://..." }
  // or nested { hero: { title: "..." } }. Silently keeps the static copy if the API isn't there.
  function pick(obj, key) {
    if (obj == null) return undefined;
    if (Object.prototype.hasOwnProperty.call(obj, key)) return obj[key];
    return key.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  if (slug && CONFIG.cmsEndpoint && location.protocol !== "file:") {
    fetch(CONFIG.cmsEndpoint + encodeURIComponent(slug), { headers: { Accept: "application/json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) {
        if (!json) return;
        var data = json.content || json.data || json;
        $$("[data-cms]").forEach(function (el) {
          var v = pick(data, el.getAttribute("data-cms"));
          if (typeof v !== "string" || !v) return;
          el.textContent = v;
          if (el.hasAttribute("data-split-words")) { delete el.dataset.splitDone; splitWords(el); }
        });
        $$("[data-cms-src]").forEach(function (el) {
          var v = pick(data, el.getAttribute("data-cms-src"));
          if (typeof v === "string" && (/^https?:\/\//.test(v) || /^\/[^/]/.test(v))) el.src = v;
        });
      })
      .catch(function () { /* static copy stays */ });
  }

  /* ---------------- Footer year ---------------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
