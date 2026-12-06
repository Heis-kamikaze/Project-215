/*
 * Viewer: scene, camera, hover and selection, exploded view, cut-away, dimensions
 * and the load path. The model itself comes from model.js and the text from parts.js.
 */
(function () {
  'use strict';
  var T = THREE, R = window.ROVER, D = R.dims;
  if (T.ColorManagement) T.ColorManagement.legacyMode = false;   // colours are given as sRGB
  var stage = document.getElementById('stage'), tip = document.getElementById('tip'), tagBox = document.getElementById('tags');
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* --------------------------------------------------------------- scene */
  var renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true });
  } catch (e) {
    document.getElementById('fallback').hidden = false;
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  stage.insertBefore(renderer.domElement, stage.firstChild);
  var canvas = renderer.domElement;

  var scene = new T.Scene();
  scene.add(new T.HemisphereLight(0xffffff, 0x8f98a6, 0.85));
  var sun = new T.DirectionalLight(0xffffff, 1.0);
  sun.position.set(420, 900, 520);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  var sc = sun.shadow.camera; sc.left = -700; sc.right = 700; sc.top = 700; sc.bottom = -700; sc.near = 100; sc.far = 2400;
  sun.shadow.bias = -0.0008;
  scene.add(sun);
  var fill = new T.DirectionalLight(0xffffff, 0.35); fill.position.set(-500, 300, -600); scene.add(fill);

  var groundY = -D.groundClearance;
  var ground = new T.Mesh(new T.PlaneGeometry(4000, 4000), new T.ShadowMaterial({ opacity: 0.2 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = groundY; ground.receiveShadow = true; scene.add(ground);
  var grid = new T.GridHelper(2000, 40, 0xb9c2ce, 0xd3d9e2); grid.position.y = groundY - 0.2; scene.add(grid);

  var camera = new T.PerspectiveCamera(32, 1, 10, 20000);
  var controls = new T.OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.09; controls.minDistance = 180; controls.maxDistance = 4500;
  var VIEWS = {
    iso: [[690, 470, 800], [0, 25, 0]],
    front: [[1350, 110, 0.01], [0, 30, 0]],
    side: [[0, 110, 1350], [0, 30, 0]],
    top: [[0.01, 1500, 0], [0, 0, 0]],
    under: [[420, -820, 560], [0, 20, 0]],
    cut: [[1050, 190, 430], [150, 20, 60]]
  };
  camera.position.fromArray(VIEWS.iso[0]); controls.target.fromArray(VIEWS.iso[1]);

  var model = window.buildRover();
  scene.add(model.root);
  var instances = model.instances;

  /* --------------------------------------------------------------- state */
  var state = { explode: 0, explodeTo: 0, load: false, cut: false, dims: false, labels: false, hidden: {}, hover: null, selected: null };
  var loadSet = {}; R.loadPath.forEach(function (s) { loadSet[s.part] = true; });
  loadSet.bracketBolt = true; loadSet.wheelNut = true; loadSet.topCrossRail = true;

  /* ----------------------------------------------------------- materials */
  var variants = {};
  var ghost = new T.MeshStandardMaterial({ color: 0x9aa4b2, transparent: true, opacity: 0.09, depthWrite: false, side: T.DoubleSide, roughness: 1 });
  function variant(base, kind) {
    if (Array.isArray(base)) return base.map(function (b) { return variant(b, kind); });
    if (kind === 'ghost') return ghost;
    var key = base.uuid + '|' + kind;
    if (!variants[key]) {
      var m = base.clone();
      if (kind.indexOf('load') >= 0) { m.color.lerp(new T.Color(0xff7a1a), 0.72); m.emissive = new T.Color(0x5a2400); m.emissiveIntensity = 0.5; }
      if (kind.indexOf('sel') >= 0) { m.emissive = new T.Color(0x1d4ed8); m.emissiveIntensity = 0.55; }
      if (kind.indexOf('hover') >= 0) { m.emissive = new T.Color(0x2f7df6); m.emissiveIntensity = 0.85; }
      variants[key] = m;
    }
    return variants[key];
  }
  function refresh() {
    instances.forEach(function (inst) {
      var p = R.parts[inst.partId];
      inst.group.visible = !state.hidden[p.group] && !(inst.partId === 'wiring' && state.explode > 0.03);
      var kind = '';
      if (state.load) kind = loadSet[inst.partId] ? 'load' : 'ghost';
      var hot = inst === state.hover ? 'hover' : (inst.partId === state.selected ? 'sel' : '');
      if (hot) kind = (kind === 'ghost' ? '' : kind) + hot;
      inst.group.traverse(function (c) { if (c.isMesh) c.material = kind ? variant(c.userData.base, kind) : c.userData.base; });
    });
    loadMarks.visible = state.load && state.explode < 0.03;
    dimLines.visible = state.dims && state.explode < 0.03;
  }

  /* ------------------------------------------------------ overlay labels */
  var tags = [];
  function addTag(cls, text, pos, show) {
    var el = document.createElement('div'); el.className = 'tag ' + cls; el.textContent = text; el.style.display = 'none';
    tagBox.appendChild(el); tags.push({ el: el, pos: pos, show: show });
  }
  var v3 = new T.Vector3();
  function updateTags() {
    var w = stage.clientWidth, h = stage.clientHeight;
    tags.forEach(function (t) {
      if (!t.show()) { t.el.style.display = 'none'; return; }
      v3.copy(t.pos()); model.root.localToWorld(v3); v3.project(camera);
      if (v3.z > 1 || Math.abs(v3.x) > 1.05 || Math.abs(v3.y) > 1.05) { t.el.style.display = 'none'; return; }
      t.el.style.display = ''; t.el.style.left = ((v3.x + 1) / 2 * w) + 'px'; t.el.style.top = ((1 - v3.y) / 2 * h) + 'px';
    });
  }

  // dimensions, in the rover's own axes
  var W2 = D.frameWidth / 2, L2 = D.frameLength / 2, AX = D.wheelbase / 2, G = -D.groundClearance;
  var track = D.frameWidth + 2 * (D.tyreGap + D.tyreWidth / 2), YW = track / 2;
  var DIMS = [
    ['Frame length ' + D.frameLength, [-L2, -W2 - 95, 90], [L2, -W2 - 95, 90]],
    ['Frame width ' + D.frameWidth, [L2 + 75, -W2, 90], [L2 + 75, W2, 90]],
    ['Height ' + D.frameHeight, [-L2 - 60, -W2 - 30, 0], [-L2 - 60, -W2 - 30, D.frameHeight]],
    ['Wheelbase ' + D.wheelbase, [-AX, -YW - 70, G], [AX, -YW - 70, G]],
    ['Track about ' + Math.round(track / 5) * 5, [-AX - 100, -YW, G], [-AX - 100, YW, G]],
    ['Clearance ' + D.groundClearance, [0, -W2 - 30, G], [0, -W2 - 30, 0]],
    ['Wheel ' + D.wheelDiameter, [AX + 85, YW + 30, G], [AX + 85, YW + 30, G + D.wheelDiameter]]
  ];
  var dimPts = [];
  DIMS.forEach(function (d) {
    var a = new T.Vector3().fromArray(d[1]), b = new T.Vector3().fromArray(d[2]), mid = a.clone().add(b).multiplyScalar(0.5);
    dimPts.push(a, b);
    var dir = b.clone().sub(a).normalize(), tick = new T.Vector3(0, 0, 1).cross(dir);
    if (tick.lengthSq() < 0.01) tick.set(1, 0, 0);
    tick.normalize().multiplyScalar(9);
    [a, b].forEach(function (p) { dimPts.push(p.clone().add(tick), p.clone().sub(tick)); });
    addTag('dim', d[0], function () { return mid; }, function () { return state.dims && state.explode < 0.03; });
  });
  var dimLines = new T.LineSegments(new T.BufferGeometry().setFromPoints(dimPts), new T.LineBasicMaterial({ color: 0x1f5fd1, depthTest: false, transparent: true }));
  dimLines.renderOrder = 20; model.root.add(dimLines);

  // part labels: one for each kind of part that is worth naming on screen
  var NAMED = ['topSideRail', 'topCrossRail', 'post', 'bottomCrossTube', 'floor', 'bracket', 'motor', 'hexAdapter', 'wheel', 'strap',
    'battery', 'bms', 'fuseBlock', 'busBar', 'conv20', 'driver', 'bumper', 'ultrasonic', 'estop', 'isolator'];
  NAMED.forEach(function (id) {
    var inst = instances.filter(function (i) { return i.partId === id; })[0];
    if (!inst) return;
    var p = new T.Vector3();
    addTag('', R.parts[id].name, function () { return p.copy(inst.explode).multiplyScalar(state.explode).add(inst.centre); },
      function () { return state.labels && inst.group.visible; });
  });

  // load path arrows and step numbers, at the front right wheel (the near one in the 3D view)
  var loadMarks = new T.Group(); loadMarks.renderOrder = 30; model.root.add(loadMarks);
  var AZ = D.motorAxisHeight, yc = W2 + D.tyreGap + D.tyreWidth / 2;
  function arrow(from, to) {
    var a = new T.Vector3(from[0], -from[1], from[2]), b = new T.Vector3(to[0], -to[1], to[2]), len = a.distanceTo(b);
    var h = new T.ArrowHelper(b.clone().sub(a).normalize(), a, len, 0x7a2e00, Math.min(16, len * 0.45), Math.min(11, len * 0.32));
    [h.line.material, h.cone.material].forEach(function (m) { m.depthTest = false; m.transparent = true; });
    h.line.renderOrder = 30; h.cone.renderOrder = 30;
    loadMarks.add(h);
  }
  arrow([AX, yc, G - 60], [AX, yc, G + 4]);
  arrow([AX, yc + 22, AZ], [AX, W2 + 6, AZ]);
  arrow([AX, W2 - 4, AZ - 4], [AX, W2 - 16, 4]);
  arrow([AX + 6, W2 - 16, 1], [190, W2 - 16, 10]); arrow([AX - 6, W2 - 16, 1], [110, W2 - 16, 10]);
  arrow([190, W2 - 12.5, 28], [190, W2 - 12.5, 66]); arrow([110, W2 - 12.5, 28], [110, W2 - 12.5, 66]);
  arrow([196, W2 - 12.5, 77.5], [258, W2 - 12.5, 77.5]); arrow([104, W2 - 12.5, 77.5], [6, W2 - 12.5, 77.5]);
  var STEP_AT = [[AX, yc + 30, G - 30], [AX - 40, yc + 24, AZ + 50], [AX, W2 + 14, AZ + 78], [AX + 34, W2 + 8, AZ + 30], [AX - 34, W2 + 2, AZ - 2],
    [AX, W2 - 34, -8], [222, W2 - 44, 14], [190, W2 + 14, 48], [50, W2 - 12.5, 104]];
  STEP_AT.forEach(function (p, i) {
    var v = new T.Vector3(p[0], -p[1], p[2]);
    addTag('step', String(i + 1), function () { return v; }, function () { return state.load && state.explode < 0.03; });
  });

  /* ------------------------------------------------------------ explode */
  function applyExplode() {
    var t = state.explode;
    instances.forEach(function (inst) { inst.group.position.copy(inst.explode).multiplyScalar(t); });
    model.root.position.y = 40 * t;
  }

  // pull the camera back and raise its aim as the model opens up, so that it stays in view
  var zoomFor = function (t) { return 1 + 0.62 * t; }, liftFor = function (t) { return 105 * t; };
  function fitExplode(from, to) {
    var off = camera.position.clone().sub(controls.target).multiplyScalar(zoomFor(to) / zoomFor(from));
    controls.target.y += liftFor(to) - liftFor(from);
    camera.position.copy(controls.target).add(off);
  }

  /* ---------------------------------------------------- hover and select */
  var ray = new T.Raycaster(), mouse = new T.Vector2(), down = null, cutX = AX;
  function pick(ev) {
    var r = canvas.getBoundingClientRect();
    mouse.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(mouse, camera);
    var hits = ray.intersectObject(model.root, true);
    for (var i = 0; i < hits.length; i++) {
      var o = hits[i].object, owner = o.userData.owner;
      if (!owner || !owner.visible) continue;
      if (state.cut && hits[i].point.x > cutX) continue;
      return owner.userData.inst;
    }
    return null;
  }
  function showTip(inst, ev) {
    if (!inst) { tip.hidden = true; return; }
    var p = R.parts[inst.partId], r = stage.getBoundingClientRect();
    tip.innerHTML = '';
    var b = document.createElement('b'); b.textContent = p.name; tip.appendChild(b);
    if (inst.label) { var i = document.createElement('i'); i.textContent = inst.label; tip.appendChild(i); }
    var s = document.createElement('span'); s.textContent = p.attach; tip.appendChild(s);
    tip.hidden = false;
    var x = ev.clientX - r.left + 16, y = ev.clientY - r.top + 16;
    if (x + tip.offsetWidth > r.width - 8) x = ev.clientX - r.left - tip.offsetWidth - 12;
    if (y + tip.offsetHeight > r.height - 8) y = ev.clientY - r.top - tip.offsetHeight - 12;
    tip.style.left = Math.max(8, x) + 'px'; tip.style.top = Math.max(8, y) + 'px';
  }
  canvas.addEventListener('pointermove', function (ev) {
    if (ev.buttons) { tip.hidden = true; return; }
    var inst = pick(ev);
    if (inst !== state.hover) { state.hover = inst; canvas.classList.toggle('over', !!inst); refresh(); }
    showTip(inst, ev);
  });
  canvas.addEventListener('pointerleave', function () { tip.hidden = true; if (state.hover) { state.hover = null; refresh(); } });
  canvas.addEventListener('pointerdown', function (ev) { down = [ev.clientX, ev.clientY]; });
  canvas.addEventListener('pointerup', function (ev) {
    if (!down || Math.abs(ev.clientX - down[0]) + Math.abs(ev.clientY - down[1]) > 5) return;
    var inst = pick(ev);
    select(inst ? inst.partId : null, inst);
  });

  function field(dl, label, text) {
    if (!text) return;
    var dt = document.createElement('dt'); dt.textContent = label; var dd = document.createElement('dd'); dd.textContent = text;
    dl.appendChild(dt); dl.appendChild(dd);
  }
  function select(id, inst) {
    state.selected = id;
    var card = $('#card'); card.innerHTML = '';
    $$('.row').forEach(function (r) { r.classList.toggle('sel', r.dataset.part === id); });
    $$('#steps li').forEach(function (li) { li.classList.toggle('sel', li.dataset.part === id); });
    if (!id) {
      card.className = 'card empty';
      var m = document.createElement('p'); m.className = 'muted';
      m.textContent = 'Hover a part in the model to see how it is fixed. Click it, or pick it from the list below, for its material, size, fixings and what it carries.';
      card.appendChild(m); refresh(); return;
    }
    var p = R.parts[id]; card.className = 'card';
    var x = document.createElement('button'); x.className = 'close'; x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Close');
    x.onclick = function () { select(null); }; card.appendChild(x);
    var h = document.createElement('h2'); h.textContent = p.name; card.appendChild(h);
    var s = document.createElement('p'); s.className = 'sub';
    s.textContent = 'Quantity ' + p.qty + (inst && inst.label ? ' · selected: ' + inst.label : '') + (loadSet[id] ? ' · carries wheel load' : '');
    card.appendChild(s);
    var dl = document.createElement('dl');
    field(dl, 'What it is', p.material); field(dl, 'Size', p.size); field(dl, 'Where it goes', p.attach);
    field(dl, 'How it is fixed', p.fixing); field(dl, 'What it carries', p.carries); field(dl, 'Why it holds', p.why);
    card.appendChild(dl);
    if (p.confirm) { var c = document.createElement('p'); c.className = 'confirm'; c.textContent = 'To confirm on the real part: ' + p.confirm; card.appendChild(c); }
    if ($('#panel-parts').hidden === false) card.scrollIntoView({ block: 'nearest' });
    refresh();
  }

  /* ----------------------------------------------------------------- UI */
  var list = $('#list');
  R.groups.forEach(function (g) {
    var box = document.createElement('div'); box.className = 'group';
    var lab = document.createElement('label'), cb = document.createElement('input');
    cb.type = 'checkbox'; cb.checked = true;
    cb.onchange = function () { state.hidden[g.id] = !cb.checked; refresh(); };
    lab.appendChild(cb); lab.appendChild(document.createTextNode(g.name)); box.appendChild(lab);
    Object.keys(R.parts).forEach(function (id) {
      var p = R.parts[id]; if (p.group !== g.id) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'row'; b.dataset.part = id;
      var n = document.createElement('span'); n.textContent = p.name;
      if (p.confirm) { var f = document.createElement('span'); f.className = 'flag'; f.textContent = 'to confirm'; n.appendChild(f); }
      var q = document.createElement('span'); q.className = 'q'; q.textContent = '× ' + p.qty;
      b.appendChild(n); b.appendChild(q);
      b.onclick = function () { select(state.selected === id ? null : id); };
      box.appendChild(b);
    });
    list.appendChild(box);
  });
  var steps = $('#steps');
  R.loadPath.forEach(function (s) {
    var li = document.createElement('li'); li.dataset.part = s.part;
    var b = document.createElement('b'); b.textContent = s.title; var sp = document.createElement('span'); sp.textContent = s.text;
    li.appendChild(b); li.appendChild(sp);
    li.onclick = function () { if (!state.load) setToggle('load', true); select(s.part); };
    steps.appendChild(li);
  });

  $$('.tabs button').forEach(function (b) {
    b.onclick = function () {
      $$('.tabs button').forEach(function (o) { o.setAttribute('aria-selected', o === b ? 'true' : 'false'); });
      ['parts', 'load', 'about'].forEach(function (t) { $('#panel-' + t).hidden = t !== b.dataset.tab; });
    };
  });

  var fly = null;
  function goView(name) {
    var v = VIEWS[name], q1 = new T.Vector3().fromArray(v[1]), off = new T.Vector3().fromArray(v[0]).sub(q1).multiplyScalar(zoomFor(state.explodeTo));
    q1.y += liftFor(state.explodeTo);                     // keep the opened-up model in view
    fly = { t: 0, p0: camera.position.clone(), p1: q1.clone().add(off), q0: controls.target.clone(), q1: q1 };
    $$('[data-view]').forEach(function (b) { b.classList.toggle('on', b.dataset.view === name); });
  }
  $$('[data-view]').forEach(function (b) { b.onclick = function () { goView(b.dataset.view); }; });

  var slider = $('#explode');
  function setExplode(v) { state.explodeTo = v; slider.value = Math.round(v * 100); }
  slider.oninput = function () { state.explodeTo = slider.value / 100; };

  var clip = new T.Plane(new T.Vector3(-1, 0, 0), cutX);
  function setToggle(name, on) {
    state[name] = on;
    $$('[data-toggle="' + name + '"]').forEach(function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    if (name === 'cut') { renderer.clippingPlanes = on ? [clip] : []; grid.visible = !on; if (on) goView('cut'); }
    if (name === 'load') {
      $('#loadBtn').setAttribute('aria-pressed', on ? 'true' : 'false');
      $('#loadBtn').textContent = on ? 'Hide the load path' : 'Show the load path in the model';
      if (on) setExplode(0);
    }
    if (name === 'dims' && on) setExplode(0);
    refresh();
  }
  $$('[data-toggle]').forEach(function (b) { b.onclick = function () { setToggle(b.dataset.toggle, !state[b.dataset.toggle]); }; });
  $('#loadBtn').onclick = function () { setToggle('load', !state.load); };
  $('#reset').onclick = function () {
    ['labels', 'dims', 'cut', 'load'].forEach(function (n) { setToggle(n, false); });
    setExplode(0); select(null); goView('iso');
  };

  /* ---------------------------------------------------------------- loop */
  function resize() {
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  resize(); refresh(); applyExplode();

  // A link can open the viewer in a given state, for example
  // index.html?explode=1&labels=1  or  index.html?load=1&part=bracket&view=front
  (function () {
    var q = new URLSearchParams(window.location.search), e = parseFloat(q.get('explode'));
    ['labels', 'dims', 'cut', 'load'].forEach(function (n) { if (q.get(n) === '1') setToggle(n, true); });
    if (e > 0) { state.explode = state.explodeTo = Math.min(1, e); slider.value = Math.round(state.explode * 100); applyExplode(); }
    var opened = state.explode;
    if (q.get('part') && R.parts[q.get('part')]) select(q.get('part'));
    if (q.get('tab')) $$('.tabs button').forEach(function (b) { if (b.dataset.tab === q.get('tab')) b.onclick(); });
    var v = VIEWS[q.get('view')] || (state.cut ? VIEWS.cut : null);
    if (v) {
      fly = null; camera.position.fromArray(v[0]); controls.target.fromArray(v[1]);
      $$('[data-view]').forEach(function (b) { b.classList.toggle('on', b.dataset.view === q.get('view')); });
    }
    if (opened > 0) fitExplode(0, opened);
    refresh();
  })();

  function frame() {
    requestAnimationFrame(frame);
    if (Math.abs(state.explodeTo - state.explode) > 0.0005) {
      var was = state.explode;
      state.explode += (state.explodeTo - state.explode) * 0.18;
      if (Math.abs(state.explodeTo - state.explode) < 0.002) state.explode = state.explodeTo;
      applyExplode(); if (!fly) fitExplode(was, state.explode);
      if ((was < 0.03) !== (state.explode < 0.03)) refresh();
    }
    if (fly) {
      fly.t = Math.min(1, fly.t + 0.045);
      var k = fly.t * fly.t * (3 - 2 * fly.t);
      camera.position.lerpVectors(fly.p0, fly.p1, k); controls.target.lerpVectors(fly.q0, fly.q1, k);
      if (fly.t >= 1) fly = null;
    }
    controls.update();
    grid.visible = !state.cut && camera.position.y > groundY;   // no grid across the model when looking from below
    renderer.render(scene, camera);
    updateTags();
  }
  frame();

  // for checking the page from a script
  window.viewer = { state: state, setExplode: setExplode, setToggle: setToggle, select: select, goView: goView, instances: instances, pick: pick, camera: camera, root: model.root };
})();
