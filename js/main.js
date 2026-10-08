/* ==========================================================================
   MAIN — shared chrome, theme, loader, transitions, cursor, motion,
   and page renderers driven by js/data.js
   ========================================================================== */
(function () {
  var S = window.SITE;
  var doc = document.documentElement;
  var body = document.body;
  var page = body.getAttribute("data-page");
  var hasGSAP = !!window.gsap;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  doc.classList.remove("no-js");

  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function sess(k, v) {
    try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; }
  }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }

  /* ---------- theme ---------- */
  var THEMES = {
    dark: { label: "Void", bg: "#050507", sw: ["#050507", "#ff4d2e"] },
    ink: { label: "Ink", bg: "#0b0c10", sw: ["#0b0c10", "#00e5d4"] },
    light: { label: "Ivory", bg: "#fbf8ee", sw: ["#fbf8ee", "#946d0a"] }
  };
  var ORDER = ["dark", "ink", "light"];
  function curTheme() { var t = doc.getAttribute("data-theme"); return THEMES[t] ? t : "dark"; }
  function setTheme(t) {
    doc.setAttribute("data-theme", t);
    store("sp-theme", t);
    window.dispatchEvent(new Event("themechange"));
  }

  /* ---------- chrome (header / menu / footer / dock) ---------- */
  var NAV = [
    { href: "index.html", id: "home", n: "00", label: "Launch" },
    { href: "about.html", id: "about", n: "01", label: "Origin" },
    { href: "work.html", id: "work", n: "02", label: "Missions" },
    { href: "journey.html", id: "journey", n: "03", label: "Trajectory" },
    { href: "contact.html", id: "contact", n: "04", label: "Transmit" }
  ];
  var current = page === "project" ? "work" : page;

  var mark = window.LOGO_SVG || "";
  function themeSwitch() {
    return '<div class="theme-switch" role="radiogroup" aria-label="Colour theme">' + ORDER.map(function (t) {
      var on = t === curTheme();
      return '<button type="button" role="radio" aria-checked="' + on + '" data-theme-set="' + t + '" title="' + THEMES[t].label + ' theme">' +
        '<span class="sw" style="background:linear-gradient(135deg,' + THEMES[t].sw[0] + ' 50%,' + THEMES[t].sw[1] + ' 50%)"></span><span class="label">' + THEMES[t].label + '</span></button>';
    }).join("") + '</div>';
  }

  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<a class="brand" href="index.html" aria-label="Home">' + mark + '<span class="brand__text">Suryaprakash<br><small>Product &amp; UI/UX</small></span></a>' +
    '<nav class="nav" aria-label="Primary">' + NAV.map(function (n) {
      return '<a href="' + n.href + '" class="scramble' + (n.id === current ? ' is-active' : '') + '" data-text="' + n.label + '"><i>' + n.n + '</i><span>' + n.label + '</span></a>';
    }).join("") + '</nav>' +
    '<div class="header-tools">' +
      themeSwitch() +
      '<button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span></button>' +
    '</div>';
  body.insertBefore(header, body.firstChild);

  var progress = document.createElement("div");
  progress.className = "progress"; progress.innerHTML = "<span></span>";
  body.insertBefore(progress, body.firstChild);

  var menu = document.createElement("div");
  menu.className = "mobile-menu"; menu.setAttribute("aria-hidden", "true");
  menu.innerHTML = '<div>' + NAV.map(function (n) {
    return '<a class="big" href="' + n.href + '">' + n.label + '<small>' + n.n + '</small></a>';
  }).join("") + '</div><div class="mt-m"><span class="eyebrow">Theme</span><div class="mt-s">' + themeSwitch() + '</div></div><div class="btn-row mt-m"><a class="btn btn--solid" href="' + S.resume + '" target="_blank" rel="noopener">Resume <span class="arrow">→</span></a></div>';
  body.appendChild(menu);

  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="footer__cta"><span class="eyebrow">End of transmission</span>' +
      '<a href="contact.html" class="display mt-s" style="display:block">Let\'s build <span class="outline">the next</span> world.</a></div>' +
    '<div class="footer__grid">' +
      '<div><h5>Signal</h5><a href="mailto:' + S.email + '" style="text-transform:none">' + S.email + '</a><a href="tel:' + S.phoneRaw + '">' + S.phone + '</a><p class="muted mono mt-s" style="font-size:12px">' + S.location + '</p></div>' +
      '<div><h5>Navigate</h5>' + NAV.map(function (n) { return '<a href="' + n.href + '">' + n.label + '</a>'; }).join("") + '</div>' +
      '<div><h5>Social</h5>' + S.socials.map(function (s) { return '<a href="' + s.url + '" target="_blank" rel="noopener">' + s.label + ' ↗</a>'; }).join("") + '</div>' +
      '<div><h5>Dossier</h5><a href="' + S.resume + '" target="_blank" rel="noopener">Resume ↗</a><a href="work.html">Case studies</a><a href="' + S.socials[1].url + '" target="_blank" rel="noopener">Behance ↗</a></div>' +
    '</div>' +
    '<div class="footer__bottom"><span class="footer__sig"><span class="footer__logo" data-logo></span>© <span data-year></span> ' + S.name + '</span><span>Designed in orbit · Bengaluru · Imagery: NASA</span><span><a href="#top" data-top>Back to top ↑</a></span></div>';
  var mainEl = $("main");
  if (mainEl) mainEl.id = mainEl.id || "top";
  body.appendChild(footer);

  var dock = document.createElement("div");
  dock.className = "dock";
  dock.innerHTML = '<a class="cv" href="' + S.resume + '" target="_blank" rel="noopener">Resume ↗</a>' +
    S.socials.slice(0, 3).map(function (s) { return '<a href="' + s.url + '" target="_blank" rel="noopener" aria-label="' + s.label + '">' + s.short + '</a>'; }).join("");
  body.appendChild(dock);
  if ($(".hero, .contact-hero")) {
    var dockToggle = function () { dock.classList.toggle("is-hidden", scrollY < innerHeight * 0.6); };
    dockToggle(); window.addEventListener("scroll", dockToggle, { passive: true });
  }

  $$("[data-logo]").forEach(function (e) { e.innerHTML = mark; });
  $$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  $$("[data-top]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }); });

  function markTheme(t) {
    $$("[data-theme-set]").forEach(function (b) { b.setAttribute("aria-checked", String(b.getAttribute("data-theme-set") === t)); });
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme-set]");
    if (!btn) return;
    var next = btn.getAttribute("data-theme-set");
    if (next === curTheme()) return;
    markTheme(next);
    var r = btn.getBoundingClientRect(), at = Math.round(r.left + r.width / 2) + "px " + Math.round(r.top + r.height / 2) + "px";
    if (hasGSAP && !reduce) {
      var flash = document.createElement("div");
      flash.style.cssText = "position:fixed;inset:0;z-index:9500;pointer-events:none;background:" + THEMES[next].bg;
      body.appendChild(flash);
      gsap.fromTo(flash, { clipPath: "circle(0% at " + at + ")" }, {
        clipPath: "circle(150% at " + at + ")", duration: .8, ease: "expo.inOut",
        onComplete: function () { setTheme(next); gsap.to(flash, { opacity: 0, duration: .5, onComplete: function () { flash.remove(); } }); }
      });
    } else { setTheme(next); }
  });

  var menuBtn = $(".menu-toggle");
  menuBtn.addEventListener("click", function () {
    var open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    body.style.overflow = open ? "hidden" : "";
  });

  /* ---------- photos: one duotone treatment, re-coloured by each theme (see .photo in CSS) ---------- */
  function photo(src, alt, caption, cls) {
    return '<figure class="photo' + (cls ? " " + cls : "") + '"><img src="' + src + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async">' +
      (caption ? '<figcaption>' + caption + '</figcaption>' : '') + '</figure>';
  }

  /* ---------- project visual: content photo + glass device frames ---------- */
  function viz(p, label) {
    var b = "var(--orb-b)";
    var kind = p ? p.kind : "mobile";
    var screen = function (i) {
      return '<div class="bar"><i></i><i></i><i></i></div><div class="blk s"></div><div class="blk"></div>' +
        (i % 2 ? '<div class="dots"><b class="on"></b><b></b><b class="on"></b><b></b><b></b><b class="on"></b><b></b><b></b></div>' : '<div class="blk l"></div>') +
        '<div class="blk s"></div>';
    };
    var devices = kind === "web"
      ? '<div class="viz__device browser" style="left:8%;top:16%">' + screen(0) + '</div>' +
        '<div class="viz__device phone" style="right:9%;top:24%;width:20%">' + screen(1) + '</div>'
      : '<div class="viz__device phone" style="left:16%;top:14%">' + screen(0) + '</div>' +
        '<div class="viz__device phone" style="left:44%;top:26%">' + screen(1) + '</div>' +
        '<div class="viz__device phone" style="left:72%;top:6%;width:20%;opacity:.8">' + screen(2) + '</div>';
    return '<div class="viz" aria-hidden="true">' + (p && p.image ? photo(p.image, "") : '') + '<div class="viz__grid"></div><div class="viz__inner">' +
      '<span class="viz__orb" style="width:46%;height:60%;left:52%;top:-10%;opacity:.35;background:' + b + '"></span>' +
      '<span class="viz__ring" style="width:70%;aspect-ratio:1;left:40%;top:-30%"></span>' +
      devices + '</div><span class="viz__label">' + esc(label || (p ? p.code + " · " + p.subtitle : "")) + '</span></div>';
  }
  window.vizMarkup = viz;

  function card(p) {
    return '<a class="card glass brutal-hover" href="project.html?id=' + p.id + '" data-tilt data-cursor="Open">' +
      '<div class="card__media">' + viz(p) + '</div>' +
      '<div class="card__body"><div class="card__head"><h3 class="card__title">' + esc(p.title) + '</h3><span class="card__code">' + p.code + ' / ' + p.year + '</span></div>' +
      '<p class="card__sub">' + esc(p.subtitle) + '</p><p>' + esc(p.summary) + '</p>' +
      '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
      '<div class="card__cta"><span>Read mission log</span><span>→</span></div></div></a>';
  }

  /* ---------- page renderers ---------- */
  $$("[data-render='projects']").forEach(function (el) { el.innerHTML = S.projects.map(card).join(""); });
  $$("[data-render='skills']").forEach(function (el) {
    el.innerHTML = S.skills.map(function (g) {
      return '<div class="skill" data-reveal><h4>' + esc(g.group) + '</h4><ul>' + g.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join("") + '</ul></div>';
    }).join("");
  });
  $$("[data-render='explorations']").forEach(function (el) {
    el.innerHTML = S.explorations.map(function (x, i) {
      return '<a href="' + x.url + '" target="_blank" rel="noopener" data-cursor="Behance"><span class="n">X-0' + (i + 1) + '</span><span><span class="t">' + esc(x.title) + '</span><br><span class="mono muted" style="font-size:12px">' + esc(x.note) + '</span></span><span class="x">View ↗</span></a>';
    }).join("");
  });
  $$("[data-render='experience']").forEach(function (el) {
    el.innerHTML = '<div class="timeline__line"><span></span></div>' + S.experience.map(function (x) {
      var org = x.url ? '<a href="' + x.url + '" target="_blank" rel="noopener">' + esc(x.org) + ' ↗</a>' : esc(x.org);
      return '<article class="stop"><div class="stop__when">' + esc(x.when) + '</div><div><h3 class="stop__role">' + esc(x.role) + '</h3><div class="stop__org">' + org + '</div><p>' + esc(x.text) + '</p></div></article>';
    }).join("");
  });
  $$("[data-render='education']").forEach(function (el) {
    el.innerHTML = S.education.map(function (e) {
      return '<a class="glass brutal-hover" href="' + e.url + '" target="_blank" rel="noopener" data-reveal><span class="tag">' + esc(e.when) + '</span><h4>' + esc(e.what) + '</h4><p class="mono">' + esc(e.where) + ' ↗</p></a>';
    }).join("");
  });
  $$("[data-render='viz']").forEach(function (el) {
    var p = S.projects[+el.getAttribute("data-index") || 0];
    el.insertAdjacentHTML("afterbegin", viz(p, el.getAttribute("data-label")));
  });

  if (page === "project") renderProject();
  function renderProject() {
    var id = new URLSearchParams(location.search).get("id");
    var idx = Math.max(0, S.projects.findIndex(function (p) { return p.id === id; }));
    var p = S.projects[idx];
    var next = S.projects[(idx + 1) % S.projects.length];
    document.title = p.title + " — " + S.name;
    var root = $("#project");
    root.innerHTML =
      '<section class="p-hero">' +
        '<a href="work.html" class="eyebrow">Missions / ' + p.code + '</a>' +
        '<h1 class="display p-hero__title mt-s" data-split>' + esc(p.title) + '</h1>' +
        '<p class="lead mt-s">' + esc(p.summary) + '</p>' +
        '<div class="p-meta" data-reveal><div><span>Role</span><b>' + esc(p.role) + '</b></div><div><span>Timeline</span><b>' + esc(p.duration) + '</b></div><div><span>Platform</span><b>' + esc(p.platform) + '</b></div><div><span>Focus</span><b>' + esc(p.tags.join(" · ")) + '</b></div></div>' +
      '</section>' +
      '<div class="p-cover" data-reveal>' + viz(p) + '</div>' +
      '<section class="section"><div class="chapter"><span class="chapter__num">01</span><h2 class="chapter__title">The anomaly</h2><span class="chapter__meta">Problem<br>statement</span></div>' +
        '<div class="split"><p class="quote" data-reveal>' + esc(p.challenge.split(".")[0]) + '.</p><div class="prose" data-reveal><p>' + esc(p.challenge) + '</p>' +
        (p.link ? '<div class="btn-row mt-m"><a class="btn btn--solid" href="' + p.link + '" target="_blank" rel="noopener" data-magnetic>Visit live site <span class="arrow">→</span></a></div>' : '') +
        '</div></div></section>' +
      '<section class="section" style="padding-top:0"><div class="chapter"><span class="chapter__num">02</span><h2 class="chapter__title">Flight plan</h2><span class="chapter__meta">Process<br>' + p.approach.length + ' phases</span></div>' +
        '<div class="steps">' + p.approach.map(function (s, i) { return '<div class="step glass brutal-hover" data-reveal><b>PHASE 0' + (i + 1) + '</b><h4>' + esc(s[0]) + '</h4><p>' + esc(s[1]) + '</p></div>'; }).join("") + '</div></section>' +
      '<section class="section" style="padding-top:0"><div class="chapter"><span class="chapter__num">03</span><h2 class="chapter__title">Touchdown</h2><span class="chapter__meta">Outcome</span></div>' +
        '<div class="split"><div data-reveal>' + photo(p.outcomeImage, p.outcomeAlt, '<b>' + p.code + '</b>Touchdown · ' + esc(p.title), "photo--tall") + '</div><div><p class="quote" data-reveal>' + esc(p.outcome) + '</p>' +
        '<div class="tags mt-m">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
        '<div class="btn-row mt-m"><a class="btn" href="' + S.socials[1].url + '" target="_blank" rel="noopener">More on Behance <span class="arrow">→</span></a><a class="btn btn--solid" href="contact.html">Start a project <span class="arrow">→</span></a></div></div></div></section>' +
      '<a class="next-mission" href="project.html?id=' + next.id + '" data-cursor="Next"><span><span class="eyebrow">Next mission · ' + next.code + '</span><span class="display" style="display:block">' + esc(next.title) + '</span></span><span class="display outline" style="font-size:clamp(40px,8vw,120px)">→</span></a>';
  }

  /* ---------- text splitting ---------- */
  function splitChars(el) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = "1";
    var html = "";
    el.innerHTML.split(/(<br\s*\/?>)/i).forEach(function (part) {
      if (/^<br/i.test(part)) { html += part; return; }
      var tmp = document.createElement("div"); tmp.innerHTML = part;
      Array.prototype.forEach.call(tmp.childNodes, function (node) {
        var text = node.textContent, wrapOpen = "", wrapClose = "";
        if (node.nodeType === 1) { wrapOpen = '<span class="' + node.className + '">'; wrapClose = "</span>"; }
        html += wrapOpen + text.split(" ").map(function (w) {
          return w ? '<span class="word" style="white-space:nowrap">' + w.split("").map(function (c) { return '<span class="char">' + esc(c) + '</span>'; }).join("") + '</span>' : "";
        }).join(" ") + wrapClose;
      });
    });
    el.innerHTML = html;
  }
  $$("[data-split]").forEach(splitChars);

  /* story statement — words light up as you scroll */
  $$("[data-words]").forEach(function (el) {
    var tmp = document.createElement("div"); tmp.innerHTML = el.innerHTML; var out = "";
    Array.prototype.forEach.call(tmp.childNodes, function (n) {
      var words = n.textContent.split(/\s+/).filter(Boolean);
      words.forEach(function (w) { out += (n.nodeType === 1 ? '<em><span class="w">' + esc(w) + '</span></em>' : '<span class="w">' + esc(w) + '</span>') + " "; });
    });
    el.innerHTML = out;
  });

  /* ---------- scramble text on hover ---------- */
  var GLYPHS = "!<>-_\\/[]{}—=+*^?#01";
  function scramble(el) {
    var target = el.getAttribute("data-text"); var span = el.querySelector("span") || el;
    var frame = 0, total = 14;
    clearInterval(el._sc);
    el._sc = setInterval(function () {
      span.textContent = target.split("").map(function (c, i) {
        return i < (frame / total) * target.length ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }).join("");
      if (++frame > total) { clearInterval(el._sc); span.textContent = target; }
    }, 28);
  }
  $$(".scramble").forEach(function (el) { el.addEventListener("mouseenter", function () { scramble(el); }); });

  /* ---------- cursor ---------- */
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine && !reduce) {
    body.classList.add("has-cursor");
    var dot = document.createElement("div"); dot.className = "cursor";
    var ring = document.createElement("div"); ring.className = "cursor-ring";
    var lab = document.createElement("div"); lab.className = "cursor-label";
    body.append(dot, ring, lab);
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      dot.style.transform = "translate(" + mx + "px," + my + "px) translate(-50%,-50%)";
      ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%)";
      lab.style.transform = "translate(" + (mx + 22) + "px," + (my + 22) + "px)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest("a, button, [data-cursor]");
      ring.classList.toggle("is-hover", !!t);
      lab.textContent = t && t.getAttribute("data-cursor") ? "[ " + t.getAttribute("data-cursor") + " ]" : "";
    });
  }

  /* ---------- magnetic + tilt ---------- */
  if (fine && !reduce) {
    $$("[data-magnetic], .btn").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.translate = ((e.clientX - r.left - r.width / 2) * 0.25) + "px " + ((e.clientY - r.top - r.height / 2) * 0.35) + "px";
      });
      el.addEventListener("mouseleave", function () { el.style.translate = "0 0"; });
    });
    $$("[data-tilt]").forEach(function (el) {
      el.style.transformStyle = "preserve-3d";
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(900px) rotateY(" + x * 10 + "deg) rotateX(" + -y * 10 + "deg) translate(-5px,-5px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- HUD clock ---------- */
  $$("[data-clock]").forEach(function (el) {
    function upd() { el.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false }) + " IST"; }
    upd(); setInterval(upd, 1000);
  });
  $$("[data-scrollpct]").forEach(function (el) {
    window.addEventListener("scroll", function () {
      var max = Math.max(1, doc.scrollHeight - innerHeight);
      el.textContent = String(Math.round(scrollY / max * 100)).padStart(3, "0") + "%";
    }, { passive: true });
  });

  /* ---------- progress bar ---------- */
  var bar = progress.firstChild;
  window.addEventListener("scroll", function () {
    var max = Math.max(1, doc.scrollHeight - innerHeight);
    bar.style.transform = "scaleX(" + (scrollY / max) + ")";
  }, { passive: true });

  /* ---------- contact form → mailto ---------- */
  var form = $("#contact-form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var subject = "Project enquiry — " + (d.get("type") || "Hello") + " — " + (d.get("name") || "");
    var bodyTxt = d.get("message") + "\n\n— " + d.get("name") + "\n" + d.get("email");
    location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyTxt);
  });

  /* ---------- page transitions ---------- */
  var wipe = document.createElement("div");
  wipe.className = "wipe"; wipe.innerHTML = "<span></span><span></span><span></span><span></span><span></span>";
  body.appendChild(wipe);
  var cols = $$("span", wipe);

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var href = a.getAttribute("href");
    if (!href || href[0] === "#" || /^(mailto:|tel:|https?:)/.test(href)) return;
    e.preventDefault();
    menu.classList.remove("is-open"); body.style.overflow = "";
    if (window.SPACE) SPACE.warp(true);
    if (!hasGSAP || reduce) { location.href = href; return; }
    gsap.set(cols, { transformOrigin: "bottom" });
    gsap.to(cols, { scaleY: 1, duration: .55, ease: "expo.inOut", stagger: .06, onComplete: function () { location.href = href; } });
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted && hasGSAP) gsap.set(cols, { scaleY: 0 }); });

  /* ---------- loader + intro ---------- */
  var firstVisit = !sess("sp-launched");
  function intro() {
    if (!hasGSAP || reduce) { $$("[data-reveal]").forEach(function (e) { e.classList.add("is-in"); }); return; }
    var tl = gsap.timeline();
    tl.to(cols, { scaleY: 0, transformOrigin: "top", duration: .7, ease: "expo.inOut", stagger: .06 }, 0);
    var heroChars = $$(".hero__title .char, [data-split] .char").slice(0, 400);
    tl.from(heroChars, { yPercent: 120, rotate: 12, opacity: 0, duration: 1, ease: "expo.out", stagger: { each: .018 } }, .25);
    tl.from(".site-header", { yPercent: -100, duration: .8, ease: "expo.out" }, .3);
    tl.from(".dock", { y: 100, opacity: 0, duration: .8, ease: "expo.out" }, .6);
    tl.from("[data-intro]", { y: 40, opacity: 0, duration: 1, ease: "expo.out", stagger: .1 }, .5);
    setupScroll();
  }

  if (hasGSAP) gsap.set(cols, { scaleY: 1 });
  var loader = $(".loader");
  if (loader && firstVisit && hasGSAP && !reduce) {
    sess("sp-launched", "1");
    var count = $(".loader__count", loader), fill = $(".loader__bar span", loader), log = $(".loader__log", loader);
    var logs = ["Initialising thrusters", "Calibrating star map", "Loading mission log", "Syncing with Bengaluru", "All systems nominal"];
    var o = { v: 0 };
    gsap.set(cols, { scaleY: 0 });
    gsap.to(o, {
      v: 100, duration: 2.4, ease: "power2.inOut",
      onUpdate: function () {
        var v = Math.round(o.v);
        count.textContent = String(v).padStart(3, "0");
        fill.style.width = v + "%";
        log.textContent = "> " + logs[Math.min(logs.length - 1, Math.floor(v / 21))];
      },
      onComplete: function () {
        if (window.SPACE) SPACE.warp(true);
        gsap.to(loader, { clipPath: "inset(0 0 100% 0)", duration: .9, ease: "expo.inOut", onComplete: function () { loader.remove(); } });
        intro();
      }
    });
  } else {
    if (loader) loader.remove();
    intro();
  }

  /* ---------- scroll choreography ---------- */
  function setupScroll() {
    if (!window.ScrollTrigger) { $$("[data-reveal]").forEach(function (e) { e.classList.add("is-in"); }); return; }

    $$("[data-reveal]").forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });

    $$(".chapter").forEach(function (el) {
      gsap.from(el.querySelector(".chapter__num"), { xPercent: -40, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      gsap.from(el.querySelector(".chapter__title"), { yPercent: 100, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });

    $$("[data-words]").forEach(function (el) {
      gsap.to(el.querySelectorAll(".w"), { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true } });
    });

    $$(".photo img").forEach(function (img) {
      gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
    });

    $$("[data-parallax]").forEach(function (el) {
      var amt = parseFloat(el.getAttribute("data-parallax")) || 80;
      gsap.fromTo(el, { y: amt }, { y: -amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    $$("[data-count]").forEach(function (el) {
      var end = +el.getAttribute("data-count"), o = { v: 0 };
      gsap.to(o, { v: end, duration: 2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" }, onUpdate: function () { el.textContent = Math.round(o.v) + (el.getAttribute("data-suffix") || ""); } });
    });

    // horizontal mission rail (desktop)
    var rail = $(".rail");
    if (rail && innerWidth > 760) {
      gsap.to(rail, {
        x: function () { return -(rail.scrollWidth - innerWidth); }, ease: "none",
        scrollTrigger: { trigger: ".rail-wrap", start: "top top", end: function () { return "+=" + (rail.scrollWidth - innerWidth); }, scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1 }
      });
    }

    // timeline line + nodes
    var tl = $(".timeline");
    if (tl) {
      gsap.to(".timeline__line span", { scaleY: 1, ease: "none", scrollTrigger: { trigger: tl, start: "top 60%", end: "bottom 60%", scrub: true } });
      $$(".stop", tl).forEach(function (s) {
        ScrollTrigger.create({ trigger: s, start: "top 60%", onEnter: function () { s.classList.add("is-on"); }, onLeaveBack: function () { s.classList.remove("is-on"); } });
        gsap.from(s.children, { x: 60, opacity: 0, duration: 1, ease: "expo.out", stagger: .12, scrollTrigger: { trigger: s, start: "top 85%" } });
      });
    }

    // cards stagger in with 3D flip
    $$("[data-render='projects'] .card").forEach(function (c, i) {
      gsap.from(c, { y: 120, rotateX: -25, opacity: 0, transformPerspective: 1000, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 92%" } });
    });

    $$(".marquee").forEach(function (m) {
      gsap.fromTo(m, { xPercent: -4 }, { xPercent: 4, ease: "none", scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true } });
    });

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }
})();
