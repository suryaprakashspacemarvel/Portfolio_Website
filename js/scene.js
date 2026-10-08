/* ==========================================================================
   SPACE SCENE — Three.js backdrop shared by every page.
   Each page (body[data-page]) gets its own "location" in the system:
   home → planet + particle ring    about → reactor core
   work/project → asteroid field    journey → orbital system
   contact → wormhole
   Colours follow the active theme (re-read on "themechange").
   ========================================================================== */
(function () {
  var canvas = document.getElementById("space");
  if (!canvas || !window.THREE) return;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) { canvas.style.display = "none"; return; }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = window.innerWidth < 760;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  var page = document.body.getAttribute("data-page") || "home";
  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.012);
  var camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1200);
  camera.position.set(0, 0, 34);

  var themed = [];   // {mat, key, prop}
  function theme(mat, key, prop) { themed.push({ mat: mat, key: key, prop: prop || "color" }); return mat; }

  function palette() {
    var s = getComputedStyle(document.documentElement);
    var light = document.documentElement.getAttribute("data-theme") === "light";
    return {
      light: light,
      ink: new THREE.Color(s.getPropertyValue("--ink").trim() || "#ff4d2e"),
      tint: new THREE.Color(s.getPropertyValue("--glass-tint").trim() || "#4b2bd6"),
      bg: new THREE.Color(s.getPropertyValue("--bg").trim() || "#050507"),
      star: new THREE.Color(light ? "#102148" : "#ffffff")
    };
  }

  /* ---------- helpers ---------- */
  function dotTexture() {
    var c = document.createElement("canvas"); c.width = c.height = 64;
    var g = c.getContext("2d");
    var grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.35, "rgba(255,255,255,.65)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    var t = new THREE.CanvasTexture(c); return t;
  }
  var DOT = dotTexture();

  function points(count, fn, size, key) {
    var geo = new THREE.BufferGeometry();
    var pos = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) { var p = fn(i); pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2]; }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    var mat = theme(new THREE.PointsMaterial({ size: size, map: DOT, transparent: true, depthWrite: false, sizeAttenuation: true, opacity: 0.9 }), key);
    return new THREE.Points(geo, mat);
  }
  function rand(a, b) { return a + Math.random() * (b - a); }

  /* ---------- lights ---------- */
  var amb = new THREE.AmbientLight(0xffffff, 0.35); scene.add(amb);
  var key = new THREE.PointLight(0xff4d2e, 2.2, 200); key.position.set(20, 18, 30); scene.add(key);
  var rim = new THREE.PointLight(0x4b2bd6, 2.4, 200); rim.position.set(-30, -10, 10); scene.add(rim);

  /* ---------- starfield (all pages) ---------- */
  var starCount = small ? 1800 : 4200;
  var stars = points(starCount, function () {
    var r = rand(80, 420), th = Math.random() * Math.PI * 2, ph = Math.acos(rand(-1, 1));
    return [r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)];
  }, 1.4, "star");
  scene.add(stars);
  var dust = points(small ? 300 : 700, function () { return [rand(-60, 60), rand(-40, 40), rand(-80, 30)]; }, 0.35, "ink");
  dust.material.opacity = 0.35;
  scene.add(dust);

  /* warp streaks — fire during page transitions & fast scroll */
  var warpCount = small ? 160 : 360;
  var warpGeo = new THREE.BufferGeometry();
  var warpPos = new Float32Array(warpCount * 6);
  for (var w = 0; w < warpCount; w++) {
    var x = rand(-70, 70), y = rand(-45, 45), z = rand(-300, 20);
    warpPos.set([x, y, z, x, y, z - 1], w * 6);
  }
  warpGeo.setAttribute("position", new THREE.BufferAttribute(warpPos, 3));
  var warpMat = theme(new THREE.LineBasicMaterial({ transparent: true, opacity: 0 }), "ink");
  var warp = new THREE.LineSegments(warpGeo, warpMat);
  scene.add(warp);
  var warpPower = 0, warpTarget = 0;

  /* ---------- page-specific worlds ---------- */
  var world = new THREE.Group(); scene.add(world);
  var tick = [];  // per-frame callbacks (t, scroll)

  function wirePlanet(radius, detail) {
    var g = new THREE.Group();
    var core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(radius, detail),
      theme(new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.6, metalness: 0.4, flatShading: true }), "bgSolid")
    );
    var wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(radius * 1.004, detail),
      theme(new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.42 }), "ink")
    );
    var halo = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 1.25, 32, 32),
      theme(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.07, side: THREE.BackSide }), "tint")
    );
    g.add(core, wire, halo);
    g.userData = { wire: wire, core: core };
    return g;
  }

  if (page === "home") {
    var planet = wirePlanet(7, 2);
    var home = function () { return small ? { x: 4, y: 12, z: -16 } : { x: 14, y: 1, z: 0 }; };
    planet.position.set(home().x, home().y, home().z);
    world.add(planet);

    var ring = points(small ? 2200 : 5200, function () {
      var a = Math.random() * Math.PI * 2, r = rand(10, 17) + Math.pow(Math.random(), 3) * 3;
      return [Math.cos(a) * r, rand(-0.25, 0.25), Math.sin(a) * r];
    }, 0.22, "ink");
    ring.material.opacity = 0.55;
    ring.rotation.x = 1.2; ring.rotation.y = 0.35;
    planet.add(ring);

    var moon = wirePlanet(1.2, 1); planet.add(moon);
    var sats = [];
    for (var i = 0; i < 5; i++) {
      var s = new THREE.Mesh(new THREE.OctahedronGeometry(rand(0.25, 0.5)), theme(new THREE.MeshBasicMaterial({ wireframe: true }), i % 2 ? "ink" : "tint"));
      s.userData = { r: rand(11, 20), sp: rand(0.15, 0.5), off: Math.random() * 6, tilt: rand(-0.6, 0.6) };
      planet.add(s); sats.push(s);
    }
    tick.push(function (t, sc) {
      planet.rotation.y = t * 0.08 + sc * 2.5;
      planet.userData.wire.rotation.x = t * 0.03;
      ring.rotation.z = t * 0.05;
      moon.position.set(Math.cos(t * 0.4) * 22, Math.sin(t * 0.4) * 5, Math.sin(t * 0.4) * 22);
      sats.forEach(function (s) {
        var a = t * s.userData.sp + s.userData.off;
        s.position.set(Math.cos(a) * s.userData.r, Math.sin(a) * s.userData.r * s.userData.tilt, Math.sin(a) * s.userData.r);
        s.rotation.x = s.rotation.y = t;
      });
      // story: planet drifts across and recedes as you scroll the narrative
      var h = home();
      planet.position.x = h.x - sc * (small ? 0 : 24);
      planet.position.z = h.z - sc * 40;
      planet.position.y = h.y + Math.sin(sc * Math.PI) * 4;
    });
  }

  if (page === "about") {
    var knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(5.5, 1.4, 220, 18, 2, 3),
      theme(new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.45 }), "ink")
    );
    var inner = new THREE.Mesh(new THREE.IcosahedronGeometry(3.2, 0), theme(new THREE.MeshStandardMaterial({ flatShading: true, metalness: 0.6, roughness: 0.3 }), "tint"));
    var shell = new THREE.Mesh(new THREE.IcosahedronGeometry(4.2, 1), theme(new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.6 }), "ink"));
    var reactor = new THREE.Group(); reactor.add(knot, inner, shell);
    reactor.position.set(small ? 2 : -15, small ? 10 : 0, small ? -14 : -4);
    world.add(reactor);
    var swarm = points(small ? 900 : 2200, function () {
      var r = rand(9, 16), th = Math.random() * Math.PI * 2, ph = Math.acos(rand(-1, 1));
      return [r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)];
    }, 0.18, "ink");
    reactor.add(swarm);
    tick.push(function (t, sc) {
      knot.rotation.x = t * 0.15 + sc * 3; knot.rotation.y = t * 0.1;
      inner.rotation.y = -t * 0.6; inner.rotation.z = t * 0.3;
      shell.rotation.x = -t * 0.2;
      var pulse = 1 + Math.sin(t * 2) * 0.06; inner.scale.setScalar(pulse);
      swarm.rotation.y = t * 0.05;
      reactor.position.y = (small ? 10 : 0) + sc * 20;
      reactor.rotation.z = sc * 1.2;
    });
  }

  if (page === "work" || page === "project") {
    var rocks = [];
    var n = small ? 24 : 55;
    for (var r = 0; r < n; r++) {
      var size = rand(0.4, page === "project" ? 2.2 : 3);
      var geo = new THREE.DodecahedronGeometry(size, 0);
      var p = geo.attributes.position;
      for (var k = 0; k < p.count; k++) p.setXYZ(k, p.getX(k) * rand(0.75, 1.25), p.getY(k) * rand(0.75, 1.25), p.getZ(k) * rand(0.75, 1.25));
      geo.computeVertexNormals();
      var rock = new THREE.Mesh(geo, theme(new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.8, metalness: 0.2 }), "bgSolid"));
      var edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), theme(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.8 }), r % 4 === 0 ? "tint" : "ink"));
      rock.add(edges);
      var side = Math.random() < 0.5 ? -1 : 1;
      rock.position.set(side * rand(small ? 14 : 20, 50), rand(-30, 30), rand(-220, 10));
      rock.userData = { rx: rand(-0.6, 0.6), ry: rand(-0.6, 0.6), base: rock.position.clone() };
      world.add(rock); rocks.push(rock);
    }
    var lane = points(small ? 300 : 800, function () { return [rand(-50, 50), rand(-30, 30), rand(-240, 20)]; }, 0.25, "tint");
    world.add(lane);
    tick.push(function (t, sc) {
      rocks.forEach(function (o, i) {
        o.rotation.x += o.userData.rx * 0.01; o.rotation.y += o.userData.ry * 0.01;
        o.position.y = o.userData.base.y + Math.sin(t * 0.3 + i) * 0.8;
      });
      camera.position.z = 34 - sc * 190;   // fly through the field
    });
  }

  if (page === "journey") {
    var system = new THREE.Group(); world.add(system);
    var sun = wirePlanet(2.6, 1); system.add(sun);
    var orbits = [];
    for (var o = 0; o < 6; o++) {
      var rad = 6 + o * 4.2;
      var curve = new THREE.EllipseCurve(0, 0, rad, rad, 0, Math.PI * 2);
      var pts = curve.getPoints(160).map(function (v) { return new THREE.Vector3(v.x, 0, v.y); });
      var line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), theme(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.5 }), o % 2 ? "tint" : "ink"));
      system.add(line);
      var body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 + (o % 3) * 0.25, 0), theme(new THREE.MeshBasicMaterial({ wireframe: true }), "ink"));
      body.userData = { r: rad, sp: 0.5 / (o + 1), off: o * 1.3 };
      system.add(body); orbits.push(body);
    }
    system.rotation.x = 0.5;
    system.position.set(small ? 0 : 14, 0, small ? -18 : -6);
    tick.push(function (t, sc) {
      orbits.forEach(function (b) {
        var a = t * b.userData.sp + b.userData.off;
        b.position.set(Math.cos(a) * b.userData.r, 0, Math.sin(a) * b.userData.r);
        b.rotation.y = t;
      });
      sun.rotation.y = t * 0.2;
      system.rotation.x = 0.5 + sc * 0.9;
      system.rotation.z = sc * 0.6;
      system.position.y = -sc * 6;
    });
  }

  if (page === "contact") {
    var pts2 = [];
    for (var c = 0; c < 12; c++) pts2.push(new THREE.Vector3(Math.sin(c * 0.9) * 10, Math.cos(c * 0.6) * 6, -c * 40));
    var path = new THREE.CatmullRomCurve3(pts2);
    var tube = new THREE.Mesh(
      new THREE.TubeGeometry(path, 400, 6, 18, false),
      theme(new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.14 }), "ink")
    );
    var tube2 = new THREE.Mesh(
      new THREE.TubeGeometry(path, 200, 9, 10, false),
      theme(new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.12 }), "tint")
    );
    world.add(tube, tube2);
    var look = new THREE.Vector3();
    tick.push(function (t, sc) {
      var u = ((t * 0.012) + sc * 0.3) % 0.92;
      var p = path.getPointAt(u); path.getPointAt(Math.min(u + 0.03, 1), look);
      camera.position.copy(p);
      camera.lookAt(look);
      camera.rotation.z += t * 0.0; // keep upright
    });
  }

  /* ---------- theme ---------- */
  function applyTheme() {
    var pal = palette();
    scene.fog.color.copy(pal.bg);
    themed.forEach(function (e) {
      var c = e.key === "ink" ? pal.ink : e.key === "tint" ? pal.tint : e.key === "star" ? pal.star : e.key === "bgSolid" ? (pal.light ? pal.tint.clone().lerp(pal.bg, 0.12) : pal.bg.clone().lerp(pal.tint, 0.12)) : pal.ink;
      if (e.mat[e.prop]) e.mat[e.prop].copy(c);
    });
    key.color.copy(pal.ink); rim.color.copy(pal.tint);
    stars.material.opacity = pal.light ? 0.55 : 0.9;
    stars.material.blending = pal.light ? THREE.NormalBlending : THREE.AdditiveBlending;
    stars.material.needsUpdate = true;
  }
  applyTheme();
  window.addEventListener("themechange", applyTheme);

  /* ---------- input ---------- */
  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener("pointermove", function (e) {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  var scroll = 0, scrollT = 0, lastY = window.scrollY;
  function readScroll() {
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollT = Math.min(1, Math.max(0, window.scrollY / max));
    var v = Math.abs(window.scrollY - lastY); lastY = window.scrollY;
    if (v > 60) warpTarget = Math.min(1, v / 300);
  }
  window.addEventListener("scroll", readScroll, { passive: true });
  readScroll();

  window.SPACE = {
    warp: function (on) { warpTarget = on ? 1 : 0; }
  };

  function resize() {
    small = window.innerWidth < 760;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", resize);

  /* ---------- loop ---------- */
  var clock = new THREE.Clock();
  var visible = true;
  document.addEventListener("visibilitychange", function () { visible = !document.hidden; if (visible) clock.getDelta(); });

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    var t = clock.getElapsedTime() * (reduce ? 0.15 : 1);
    scroll += (scrollT - scroll) * 0.06;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    stars.rotation.y = t * 0.006 + scroll * 0.4;
    stars.rotation.x = mouse.y * 0.05;
    dust.position.z = (t * 2 + scroll * 60) % 40;

    warpPower += (warpTarget - warpPower) * 0.08;
    warpTarget *= 0.94;
    warpMat.opacity = warpPower * 0.8;
    var arr = warpGeo.attributes.position.array;
    var speed = 1 + warpPower * 14, len = 1 + warpPower * 26;
    for (var i = 0; i < warpCount; i++) {
      var j = i * 6;
      arr[j + 2] += speed; if (arr[j + 2] > camera.position.z + 10) arr[j + 2] = camera.position.z - 300;
      arr[j + 5] = arr[j + 2] - len;
    }
    warpGeo.attributes.position.needsUpdate = true;
    warp.position.z = 0;

    for (var k = 0; k < tick.length; k++) tick[k](t, scroll);

    if (page !== "contact") {
      camera.position.x += (mouse.x * 3 - camera.position.x) * 0.05;
      camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, camera.position.z - 34);
    } else {
      camera.rotation.z = mouse.x * 0.15;
    }
    var depth = Math.min(1, window.scrollY / window.innerHeight);
    var base = page === "contact" ? 0.75 : 1;
    canvas.style.opacity = (base * (1 - depth * 0.55)).toFixed(3);
    renderer.render(scene, camera);
  }
  frame();
})();
