/*
 * Builds the drivetrain as Three.js objects from the dimensions in parts.js.
 *
 * Everything is built in the rover's own axes (x forwards, y left, z up, millimetres).
 * The returned root group is turned so that z points up on screen.
 *
 * Each physical part is one "instance": a group that can be hovered, selected and
 * moved outwards for the exploded view.
 */
(function () {
  'use strict';
  var T = THREE;

  window.buildRover = function () {
    var D = window.ROVER.dims;
    var root = new T.Group();
    root.rotation.x = -Math.PI / 2;            // rover z-up -> screen y-up
    var instances = [];

    /* ------------------------------------------------------------ materials */
    var cache = {};
    function mat(hex, o) {
      o = o || {};
      var key = hex + '|' + (o.rough || '') + '|' + (o.metal || '') + '|' + (o.flat ? 1 : 0) + '|' + (o.opacity || '');
      if (!cache[key]) {
        cache[key] = new T.MeshStandardMaterial({
          color: hex, roughness: o.rough === undefined ? 0.62 : o.rough, metalness: o.metal === undefined ? 0.1 : o.metal,
          flatShading: !!o.flat, side: T.DoubleSide,
          transparent: o.opacity !== undefined, opacity: o.opacity === undefined ? 1 : o.opacity
        });
      }
      return cache[key];
    }
    var ALU = mat(0xc9ced6, { metal: 0.45, rough: 0.5 }), SHEET = mat(0xa3aab6, { metal: 0.3, rough: 0.65 });
    var STEEL = mat(0x9a9ea8, { metal: 0.7, rough: 0.4 }), DARKSTEEL = mat(0x4b4f58, { metal: 0.6, rough: 0.45 });
    var BRKT = mat(0x6f7786, { metal: 0.65, rough: 0.45 }), BLACK = mat(0x1d1f24, { rough: 0.8 });
    var RUBBER = mat(0x26272b, { rough: 0.95, metal: 0 }), BRASS = mat(0xc9a44e, { metal: 0.8, rough: 0.35 });
    var RED = mat(0xc62828, { rough: 0.6 }), BLUE = mat(0x1f55b5, { rough: 0.6 }), WHITE = mat(0xe9e9e4, { rough: 0.7 });
    var PCB_RED = mat(0xb32424, { rough: 0.7 }), PCB_BLUE = mat(0x1c4fa0, { rough: 0.7 }), PCB_GREEN = mat(0x1f7a52, { rough: 0.7 });
    var COPPER = mat(0xb87333, { metal: 0.7, rough: 0.4 }), YELLOW = mat(0xf0c230, { rough: 0.6 });

    /* ------------------------------------------------------------- geometry */
    function box(x0, x1, y0, y1, z0, z1, m) {
      var me = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m);
      me.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      return me;
    }
    function cyl(a, b, r, m, seg, r2) {
      var va = new T.Vector3(a[0], a[1], a[2]), vb = new T.Vector3(b[0], b[1], b[2]);
      var me = new T.Mesh(new T.CylinderGeometry(r2 === undefined ? r : r2, r, va.distanceTo(vb), seg || 20), m);
      me.position.copy(va).add(vb).multiplyScalar(0.5);
      me.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
      return me;
    }
    function hexMat(m) { return mat(m.color.getHex(), { flat: true, metal: m.metalness, rough: m.roughness }); }
    function hex(a, b, r, m) { return cyl(a, b, r, hexMat(m), 6); }
    // hollow square tube, centred, lying along the named axis
    function sqTube(len, axis, m) {
      var h = D.tube / 2, i = h - D.tubeWall, s = new T.Shape();
      s.moveTo(-h, -h); s.lineTo(h, -h); s.lineTo(h, h); s.lineTo(-h, h); s.closePath();
      var hole = new T.Path();
      hole.moveTo(-i, -i); hole.lineTo(-i, i); hole.lineTo(i, i); hole.lineTo(i, -i); hole.closePath();
      s.holes.push(hole);
      var g = new T.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
      g.translate(0, 0, -len / 2);
      if (axis === 'x') g.rotateY(Math.PI / 2);
      if (axis === 'y') g.rotateX(Math.PI / 2);
      return new T.Mesh(g, m);
    }
    // flat plate in the x-z plane with round holes, thickness along -y from y = 0
    function plateXZ(w, z0, z1, thick, holes, m) {
      var s = new T.Shape();
      s.moveTo(-w / 2, z0); s.lineTo(w / 2, z0); s.lineTo(w / 2, z1 - 6); s.lineTo(w / 2 - 6, z1); s.lineTo(-w / 2 + 6, z1); s.lineTo(-w / 2, z1 - 6); s.closePath();
      holes.forEach(function (h) { var p = new T.Path(); p.absarc(h[0], h[1], h[2], 0, Math.PI * 2, true); s.holes.push(p); });
      var g = new T.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 20 });
      g.rotateX(Math.PI / 2);
      return new T.Mesh(g, m);
    }
    function wedge(x0, x1, y0, y1, z0, z1, m) {       // right-angled gusset: full height at y1, zero at y0
      var p = [[x0, y1, z0], [x0, y0, z0], [x0, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y1, z1]];
      var f = [[0, 1, 2], [3, 5, 4], [0, 3, 4], [0, 4, 1], [1, 4, 5], [1, 5, 2], [0, 2, 5], [0, 5, 3]], v = [];
      f.forEach(function (t) { t.forEach(function (k) { v.push(p[k][0], p[k][1], p[k][2]); }); });
      var g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
      g.computeVertexNormals();
      return new T.Mesh(g, m);
    }
    function lathe(pts, m, seg) {                       // revolved about the y axis; pts are [radius, y]
      return new T.Mesh(new T.LatheGeometry(pts.map(function (p) { return new T.Vector2(p[0], p[1]); }), seg || 48), m);
    }
    function wireTube(pts, r, m) {
      var c = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), false, 'catmullrom', 0.35);
      return new T.Mesh(new T.TubeGeometry(c, pts.length * 14, r, 8, false), m);
    }

    /* ------------------------------------------------------------ instances */
    function part(partId, label, explode, build) {
      var g = new T.Group();
      g.userData = { partId: partId, label: label };
      build(g);
      g.updateMatrixWorld(true);
      var centre = new T.Box3().setFromObject(g).getCenter(new T.Vector3());
      g.traverse(function (c) {
        if (c.isMesh) { c.userData.owner = g; c.userData.base = c.material; c.castShadow = true; c.receiveShadow = true; }
      });
      root.add(g);
      var inst = { group: g, partId: partId, label: label, explode: new T.Vector3(explode[0], explode[1], explode[2]), centre: centre };
      g.userData.inst = inst;
      instances.push(inst);
      return inst;
    }
    function sub(g, x, y, z, rotZ) { var s = new T.Group(); s.position.set(x, y, z); s.rotation.z = rotZ || 0; g.add(s); return s; }

    var W2 = D.frameWidth / 2, L2 = D.frameLength / 2, FT = D.floorThickness, TB = D.tube;
    var zBot = FT + TB / 2, zPost = FT + TB + D.postLength / 2, zTop = D.frameHeight - TB / 2, ySide = W2 - TB / 2;
    var AX = D.wheelbase / 2, AXZ = D.motorAxisHeight;
    var tubeNames = ['rear axle, outer', 'rear axle, inner', 'middle', 'front axle, inner', 'front axle, outer'];

    /* ================================================================ frame */
    part('floor', '', [0, 0, 0], function (g) { g.add(box(-D.floorLength / 2, D.floorLength / 2, -W2, W2, 0, FT, SHEET)); });

    D.bottomTubeX.forEach(function (x, i) {
      part('bottomCrossTube', tubeNames[i], [0, 0, 60], function (g) { var t = sqTube(D.frameWidth, 'y', ALU); t.position.set(x, 0, zBot); g.add(t); });
      part('rivet', 'row under the ' + tubeNames[i] + ' tube', [0, 0, -45], function (g) {
        for (var k = 0; k < 9; k++) {
          var y = -190 + k * 47.5;
          g.add(cyl([x, y, -1.3], [x, y, 0], 3.7, STEEL, 14, 2.4));
          g.add(cyl([x, y, 0], [x, y, FT + D.tubeWall + 2.5], 2, STEEL, 10));
        }
      });
      [-1, 1].forEach(function (s) {
        part('post', tubeNames[i] + ', ' + (s > 0 ? 'left' : 'right'), [0, 0, 105], function (g) { var p = sqTube(D.postLength, 'z', ALU); p.position.set(x, s * ySide, zPost); g.add(p); });
      });
    });
    [-1, 1].forEach(function (s) {
      part('topSideRail', s > 0 ? 'left' : 'right', [0, s * 30, 160], function (g) { var t = sqTube(D.frameLength, 'x', ALU); t.position.set(0, s * ySide, zTop); g.add(t); });
      [-236, 0, 236].forEach(function (x) {
        part('insert', (x > 0 ? 'front' : x < 0 ? 'rear' : 'middle') + ', ' + (s > 0 ? 'left' : 'right'), [0, s * 30, 205], function (g) {
          g.add(cyl([x, s * ySide, D.frameHeight - 6], [x, s * ySide, D.frameHeight + 0.6], 3.6, DARKSTEEL, 16));
          g.add(cyl([x, s * ySide, D.frameHeight + 0.6], [x, s * ySide, D.frameHeight + 1.2], 5, STEEL, 16));
        });
      });
    });
    D.topCrossX.forEach(function (x) {
      part('topCrossRail', x > 0 ? 'front' : x < 0 ? 'back' : 'middle', [0, 0, 205], function (g) { var t = sqTube(D.frameWidth - 2 * TB, 'y', ALU); t.position.set(x, 0, zTop); g.add(t); });
    });

    /* ================================================================ drive */
    // Each corner is built facing outwards along local +y, with its origin on the motor
    // axis at the side of the frame, then placed and turned for its wheel.
    var tb = D.bracketThickness, zf = FT - AXZ;         // zf: top of the floor, measured from the axis
    function corner(ax, s, name) {
      var rot = s > 0 ? 0 : Math.PI, o = function (g) { return sub(g, ax, s * W2, AXZ, rot); };

      part('bracket', name, [0, 0, 30], function (g) {
        var c = o(g), holes = [[0, 0, 6.5]];
        for (var k = 0; k < 6; k++) holes.push([15.5 * Math.cos(k * Math.PI / 3), 15.5 * Math.sin(k * Math.PI / 3), 1.7]);
        c.add(plateXZ(46, zf, 21, tb, holes, BRKT));
        c.add(box(-23, 23, -30, -tb, zf, zf + 3, BRKT));
        c.add(wedge(-23, -20.5, -30, -tb, zf + 3, 8, BRKT));
        c.add(wedge(20.5, 23, -30, -tb, zf + 3, 8, BRKT));
      });
      part('bracketBolt', name + ', bolts', [0, 0, -45], function (g) {
        var c = o(g);
        [[-15, -12], [15, -12], [-15, -23], [15, -23]].forEach(function (p) {
          c.add(cyl([p[0], p[1], -AXZ - 1.6], [p[0], p[1], -AXZ], 2.9, DARKSTEEL, 14, 2.2));
          c.add(cyl([p[0], p[1], -AXZ], [p[0], p[1], zf + 7.5], 1.5, DARKSTEEL, 10));
        });
      });
      part('bracketBolt', name + ', washers and nuts', [0, 0, 52], function (g) {
        var c = o(g);
        [[-15, -12], [15, -12], [-15, -23], [15, -23]].forEach(function (p) {
          c.add(cyl([p[0], p[1], zf + 3], [p[0], p[1], zf + 3.5], 3.5, STEEL, 14));
          c.add(hex([p[0], p[1], zf + 3.5], [p[0], p[1], zf + 6.5], 3.2, STEEL));
        });
      });
      part('motor', name, [0, -s * 70, 30], function (g) {
        var c = o(g), f = -tb;                          // f: the gearbox face
        c.add(cyl([0, f, 0], [0, 3, 0], 6, STEEL, 24));                               // boss
        c.add(cyl([0, f - 26.5, 0], [0, f, 0], 18.5, mat(0xc4c7cd, { metal: 0.75, rough: 0.35 }), 40));   // gearbox
        c.add(cyl([0, f - 57.5, 0], [0, f - 26.5, 0], 17.3, mat(0x5b5e66, { metal: 0.6, rough: 0.45 }), 40)); // motor can
        c.add(cyl([0, f - 72.5, 0], [0, f - 57.5, 0], 17.6, BLACK, 40));              // encoder cap
        c.add(box(-9, 9, f - 74.5, f - 72.5, -7, 7, PCB_GREEN));                       // encoder board
        c.add(box(-8, 8, f - 81, f - 74.5, -3.2, 3.2, WHITE));                         // six-pin connector
        c.add(box(-13.5, -11.5, f - 78, f - 72.5, 6, 10, BRASS)); c.add(box(11.5, 13.5, f - 78, f - 72.5, 6, 10, BRASS)); // motor tabs
        c.add(cyl([0, 3, 0], [0, f + 22, 0], 3, STEEL, 18));                           // shaft
        c.add(box(-2.2, 2.2, 6, f + 22.05, 2.45, 3.05, DARKSTEEL));                    // the flat of the D
      });
      part('motorScrew', name, [0, s * 45, 30], function (g) {
        var c = o(g);
        for (var k = 0; k < 6; k++) {
          var x = 15.5 * Math.cos(k * Math.PI / 3), z = 15.5 * Math.sin(k * Math.PI / 3);
          c.add(cyl([x, 0, z], [x, 2, z], 2.75, DARKSTEEL, 14));
          c.add(cyl([x, -tb - 3.2, z], [x, 0, z], 1.5, DARKSTEEL, 10));
        }
      });
      part('strap', name, [0, -s * 70, 80], function (g) {
        var c = o(g), y0 = -tb - 50, sh = new T.Shape();
        sh.absarc(0, 0, 19.2, 0, Math.PI, false); sh.absarc(0, 0, 18.2, Math.PI, 0, true);
        var arc = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 12, bevelEnabled: false, curveSegments: 24 }), STEEL);
        arc.geometry.rotateX(Math.PI / 2); arc.position.set(0, y0 + 12, 0); c.add(arc);
        [-1, 1].forEach(function (q) {
          c.add(box(q > 0 ? 18.2 : -19.2, q > 0 ? 19.2 : -18.2, y0, y0 + 12, zf + 1, 0, STEEL));
          c.add(box(q > 0 ? 18.2 : -31, q > 0 ? 31 : -18.2, y0, y0 + 12, zf, zf + 1, STEEL));
          c.add(cyl([q * 26, y0 + 6, zf + 1], [q * 26, y0 + 6, zf + 2.6], 2.6, DARKSTEEL, 12));
        });
        c.add(box(-12, 12, y0 - 6, y0 + 18, zf, -17.3 * 0.94, RUBBER));                // pad under the can
      });
      part('hexAdapter', name, [0, s * 95, 30], function (g) {
        var c = o(g);
        c.add(cyl([0, 4.5, 0], [0, 6.5, 0], 9, mat(0xb7bcc6, { metal: 0.7, rough: 0.4 }), 28));
        c.add(hex([0, 6.5, 0], [0, 13.5, 0], 6.93, mat(0xb7bcc6, { metal: 0.7, rough: 0.4 })));
        c.add(cyl([0, 13.5, 0], [0, 26, 0], 2, DARKSTEEL, 14));                        // M4 thread
        c.add(cyl([0, 5.5, 6], [0, 5.5, 9.4], 1.5, BLACK, 10));                        // grub screw
      });
      part('wheel', name, [0, s * 185, 30], function (g) {
        var c = o(g), w = sub(c, 0, D.tyreGap, 0), R0 = D.wheelDiameter / 2;
        w.add(lathe([[0, 6], [24, 6], [24, 0], [31, 0], [31, 40], [27, 40], [27, 12], [0, 12]], mat(0xbfc3cb, { metal: 0.75, rough: 0.35 }), 56)); // rim
        w.add(lathe([[31, 0], [R0 - 7, 0], [R0 - 2.5, 4], [R0 - 2.5, 36], [R0 - 7, 40], [31, 40]], RUBBER, 64));                                   // tyre
        w.add(lathe([[27, 40], [27, 41.4], [31.5, 41.4], [31.5, 40]], DARKSTEEL, 48));                                                             // bead ring
        var lug = new T.InstancedMesh(new T.BoxGeometry(10.4, 14, 4.5), mat(0x1e1f22, { rough: 1, metal: 0 }), 44), m4 = new T.Matrix4(), q = new T.Quaternion(), k;
        for (k = 0; k < 44; k++) {
          var row = k % 2, a = (Math.floor(k / 2) + row * 0.5) * 2 * Math.PI / 22, rr = R0 - 0.9;
          q.setFromAxisAngle(new T.Vector3(0, 1, 0), Math.PI / 2 - a);
          m4.compose(new T.Vector3(rr * Math.cos(a), row ? 28 : 12, rr * Math.sin(a)), q, new T.Vector3(1, 1, 1));
          lug.setMatrixAt(k, m4);
        }
        w.add(lug);
        var bolt = new T.InstancedMesh(new T.CylinderGeometry(1.6, 1.6, 1.4, 8), STEEL, 12);
        for (k = 0; k < 12; k++) { m4.makeTranslation(29.2 * Math.cos(k * Math.PI / 6 + 0.26), 42.1, 29.2 * Math.sin(k * Math.PI / 6 + 0.26)); bolt.setMatrixAt(k, m4); }
        w.add(bolt);
        for (k = 0; k < 6; k++) {
          var hole = new T.Mesh(new T.CircleGeometry(5.2, 18), mat(0x2d2f35, { rough: 0.9 }));
          hole.geometry.rotateX(-Math.PI / 2);
          hole.position.set(17 * Math.cos(k * Math.PI / 3 + 0.52), 12.15, 17 * Math.sin(k * Math.PI / 3 + 0.52));
          w.add(hole);
        }
      });
      part('wheelNut', name, [0, s * 260, 30], function (g) {
        var c = o(g);
        c.add(hex([0, D.tyreGap + 12, 0], [0, D.tyreGap + 16.5, 0], 4.05, STEEL));
        c.add(cyl([0, D.tyreGap + 16.5, 0], [0, D.tyreGap + 17.5, 0], 3.2, BLUE, 14));
      });
    }
    corner(AX, 1, 'front left'); corner(AX, -1, 'front right'); corner(-AX, 1, 'rear left'); corner(-AX, -1, 'rear right');

    /* ================================================================ power */
    part('battery', '', [0, 0, 45], function (g) {
      var c = sub(g, 22, 0, FT), wrap = mat(0x1d5fd0, { rough: 0.5 }), j, k;
      for (j = 0; j < 4; j++) for (k = 0; k < 3; k++) {
        var y = (j - 1.5) * 18.5, z = 9.3 + k * 18.5;
        c.add(cyl([1, y, z], [66, y, z], 9.15, wrap, 22));
        c.add(cyl([0.3, y, z], [1, y, z], 8.4, STEEL, 20));
        c.add(cyl([66, y, z], [66.7, y, z], k % 2 ? 4.2 : 8.4, STEEL, 20));
      }
      for (k = 0; k < 3; k++) {                                                        // nickel strips joining each row of four
        c.add(box(-0.1, 0.3, -32, 32, 5.8 + k * 18.5, 12.8 + k * 18.5, mat(0xd8dade, { metal: 0.8, rough: 0.3 })));
        c.add(box(66.7, 67.1, -32, 32, 5.8 + k * 18.5, 12.8 + k * 18.5, mat(0xd8dade, { metal: 0.8, rough: 0.3 })));
      }
      c.add(box(-0.15, 0.25, 22, 30, 9.3, 27.8, mat(0xd8dade, { metal: 0.8, rough: 0.3 })));           // series links
      c.add(box(66.75, 67.15, -30, -22, 27.8, 46.3, mat(0xd8dade, { metal: 0.8, rough: 0.3 })));
      [14, 48].forEach(function (x) {                                                  // strapping bands
        c.add(box(x, x + 6, -37.6, 37.6, 55.6, 56.4, BLACK)); c.add(box(x, x + 6, -37.6, -36.8, 0.2, 56.4, BLACK)); c.add(box(x, x + 6, 36.8, 37.6, 0.2, 56.4, BLACK));
      });
      c.add(box(26, 42, 37.8, 46, 40, 48, YELLOW));                                    // XT60
      c.add(box(8, 20, 37.8, 41, 44, 50, WHITE));                                      // balance connector
    });
    part('bms', '', [0, 0, 38], function (g) {
      var c = sub(g, 22, 50, FT);
      c.add(box(0, 61, 0, 80, 0, 12, mat(0x16181d, { rough: 0.75 })));
      c.add(box(5, 56, 7, 73, 12, 14, mat(0xaeb3bc, { metal: 0.7, rough: 0.4 })));
      c.add(box(46, 58, 2, 8, 12, 16, WHITE));                                         // balance lead socket
      c.add(box(4, 14, 74, 79, 12, 15.5, BLUE));                                       // serial and Bluetooth port
      c.add(cyl([30, -6, 6], [30, 0, 6], 3, BLUE, 12)); c.add(cyl([0, 60, 6], [-6, 60, 6], 3, BLACK, 12));   // B- and P- leads
    });
    part('mainFuse', '', [0, 0, 40], function (g) {
      var c = sub(g, 20, 132, FT);
      c.add(box(0, 45, 0, 20, 0, 12, mat(0x24262b, { rough: 0.8 })));
      c.add(box(6, 39, 3, 17, 12, 16, mat(0xe07a1f, { rough: 0.5, opacity: 0.85 })));  // 40 A, orange
      c.add(box(18, 27, 6, 14, 16, 17, mat(0xd8dade, { metal: 0.8, rough: 0.3 })));
    });
    part('conv20', '', [0, 0, 45], function (g) {
      var c = sub(g, 22, 156, FT), k;
      [[4, 4], [56, 4], [4, 49], [56, 49]].forEach(function (p) { c.add(cyl([p[0], p[1], 0], [p[0], p[1], 5], 2.5, BRASS, 10)); });
      c.add(box(0, 60, 0, 53, 5, 6.6, PCB_GREEN));
      [10, 38].forEach(function (x) {                                                  // two finned heat sinks
        c.add(box(x, x + 12, 8, 31, 6.6, 9, ALU));
        for (k = 0; k < 6; k++) c.add(box(x + 0.4 + k * 2.1, x + 1.5 + k * 2.1, 8, 31, 9, 27, ALU));
      });
      var tor = new T.Mesh(new T.TorusGeometry(8.5, 4.6, 14, 28), COPPER); tor.position.set(30, 42, 11.4); c.add(tor);
      [[8, 42], [50, 42]].forEach(function (p) { c.add(cyl([p[0], p[1], 6.6], [p[0], p[1], 26], 5, BLACK, 20)); c.add(cyl([p[0], p[1], 26], [p[0], p[1], 26.3], 4.6, STEEL, 20)); });
      c.add(box(1, 9, 4, 20, 6.6, 16.6, PCB_GREEN)); c.add(box(51, 59, 4, 20, 6.6, 16.6, PCB_GREEN));   // terminal blocks
      c.add(box(25, 34.5, 3, 7.8, 6.6, 16.6, BLUE)); c.add(cyl([33, 5.4, 16.6], [33, 5.4, 17.8], 1.2, BRASS, 8));
    });
    part('fuseBlock', '', [0, 0, 45], function (g) {
      var c = sub(g, 20, -140, FT), cols = [0xd32f2f, 0xd32f2f, 0xd32f2f, 0xd32f2f, 0x8d5a2b, 0xc9a66b, 0x8e44ad, 0x8e44ad];
      c.add(box(0, 60, 0, 80, 0, 13, mat(0x1d1f24, { rough: 0.8 })));
      cols.forEach(function (col, i) {
        var y = 5.5 + i * 9;
        c.add(box(20, 39, y, y + 5.2, 13, 24, mat(col, { rough: 0.5, opacity: 0.9 })));
        c.add(box(26, 33, y + 1.6, y + 3.6, 24, 24.6, mat(0xd8dade, { metal: 0.8, rough: 0.3 })));
        c.add(cyl([50, y + 2.6, 13], [50, y + 2.6, 15.5], 2.6, BRASS, 10));              // output screw
      });
      c.add(hex([9, 40, 13], [9, 40, 17], 5.8, STEEL)); c.add(cyl([9, 40, 13], [9, 40, 21], 3, BRASS, 12));   // input stud
    });
    part('xl4015', '', [0, 0, 38], function (g) {
      var c = sub(g, 18, -170, FT);
      [[3, 3], [51, 20]].forEach(function (p) { c.add(cyl([p[0], p[1], 0], [p[0], p[1], 3], 2, BRASS, 10)); });
      c.add(box(0, 54, 0, 23, 3, 4.6, PCB_BLUE));
      var tor = new T.Mesh(new T.TorusGeometry(4.8, 2.9, 12, 24), COPPER); tor.position.set(16, 11.5, 7.6); c.add(tor);
      [5, 46].forEach(function (x) { c.add(cyl([x, 11.5, 4.6], [x, 11.5, 15], 4, BLACK, 18)); c.add(cyl([x, 11.5, 15], [x, 11.5, 15.3], 3.6, STEEL, 18)); });
      c.add(box(26, 36, 6, 16, 4.6, 9, BLACK));                                        // regulator chip
      c.add(box(38, 42.8, 3, 12.5, 4.6, 14.6, BLUE)); c.add(cyl([40.4, 5, 14.6], [40.4, 5, 15.8], 1.1, BRASS, 8));   // trimmer
    });
    [18, 46].forEach(function (x, i) {
      part('mp1584', i ? 'cellular rail' : 'control rail', [0, 0, 34], function (g) {
        var c = sub(g, x, -196, FT);
        c.add(box(0, 22, 0, 17, 0.8, 2, PCB_GREEN));
        c.add(box(8, 14.5, 5, 11.5, 2, 5, mat(0x5f636b, { rough: 0.7 })));
        c.add(box(2, 6.5, 5.5, 9.5, 2, 3.4, BLACK)); c.add(box(16.5, 20, 11, 14.5, 2, 3.8, mat(0xc9ced6, { metal: 0.6 })));
      });
    });
    [[-88, RED, 'positive'], [-44, BLACK, 'negative']].forEach(function (b) {
      part('busBar', b[2], [0, 0, 38], function (g) {
        var c = sub(g, b[0], -48, FT);
        c.add(box(0, 22, 0, 96, 0, 8, b[1]));
        c.add(box(6, 16, 5, 91, 8, 10.5, BRASS));
        for (var k = 0; k < 5; k++) { var y = 12 + k * 18; c.add(hex([11, y, 10.5], [11, y, 15.5], 5.8, STEEL)); c.add(cyl([11, y, 10.5], [11, y, 19.5], 3, BRASS, 12)); }
      });
    });
    // The isolator and the emergency stop face sideways from the right top side rail, between
    // the wheels: the upper body covers the top of the frame. Built facing outwards along local +y.
    part('isolator', '', [0, -110, 160], function (g) {
      var c = sub(g, 45, -W2, zTop, Math.PI);
      c.add(box(-25, 25, 0, 3, -27.5, 12.5, DARKSTEEL));                               // plate on the rail's outer face
      c.add(cyl([0, 3, -7.5], [0, 17, -7.5], 19, BLACK, 32));
      c.add(cyl([0, 17, -7.5], [0, 27, -7.5], 11, RED, 24)); c.add(box(-17, 17, 27, 38, -11.5, -3.5, RED));
    });
    part('wiring', '', [0, 0, 0], function (g) {
      var HV = 2.7, LV = 1.5, rw = mat(0xc62828, { rough: 0.7 }), bw = mat(0x1d1f24, { rough: 0.7 });
      g.add(wireTube([[84, 38, 46], [84, 52, 40], [80, 110, 32], [72, 138, 20], [65, 142, 9]], HV, rw));                       // battery + to the main fuse
      g.add(wireTube([[20, 142, 9], [12, 142, 28], [0, 138, 33], [-14, 128, 32], [-52, 70, 26], [-77, 44, 22], [-77, 36, 21]], HV, rw)); // fuse to the positive bar
      g.add(wireTube([[70, 38, 46], [66, 46, 34], [56, 44, 14], [52, 40, 8]], HV, bw));                                        // battery - to the BMS
      g.add(wireTube([[16, 106, 8], [10, 106, 28], [0, 102, 33], [-12, 96, 31], [-28, 64, 25], [-33, 44, 22], [-33, 36, 21]], HV, bw)); // BMS to the negative bar
      [-1, 1].forEach(function (s) {
        [0, 4].forEach(function (d, i) {
          var m = i ? bw : rw;
          g.add(wireTube([[-60 + d, s * 199, 50], [-72 + d, s * 190, 52], [-92, s * (180 - d), 42], [-112, s * (176 - d), 33], [-134, s * (166 - d), 31], [-150 + d, s * 148, 29], [-150 + d, s * 134, 31]], LV, m)); // rear motor
          g.add(wireTube([[-60 + d, s * 101, 50], [-46, s * (88 - d), 46], [-14, s * (76 - d), 34], [14, s * (76 - d), 34], [80, s * (88 - d), 34], [110, s * (118 - d), 33], [134, s * (134 - d), 31], [150 + d, s * 134, 31]], LV, m)); // front motor
        });
      });
    });

    /* ============================================================== control */
    function driver(g, x, y, flip) {
      var c = sub(g, x + (flip ? 50 : 0), y + (flip ? 50 : 0), FT, flip ? Math.PI : 0), k;
      [[4, 4], [46, 4], [4, 46], [46, 46]].forEach(function (p) { c.add(cyl([p[0], p[1], 0], [p[0], p[1], 37], 2.4, BRASS, 10)); });
      c.add(box(0, 50, 0, 50, 37, 38.6, PCB_RED));
      c.add(box(8, 42, 8, 42, 33.5, 37, ALU));                                         // heat sink, under the board
      for (k = 0; k < 9; k++) c.add(box(8 + k * 4.08, 9.4 + k * 4.08, 8, 42, 5, 33.5, ALU));
      c.add(box(5, 25.4, 1, 9, 38.6, 48.6, BLUE));                                     // four-way screw terminal
      for (k = 0; k < 4; k++) c.add(cyl([7.6 + k * 5.08, 5, 48.6], [7.6 + k * 5.08, 5, 49.2], 1.7, STEEL, 10));
      c.add(box(30, 40.2, 2, 7, 38.6, 47, BLACK));                                     // 2 x 4 pin header
      c.add(box(14, 24, 20, 26.5, 38.6, 40.3, BLACK)); c.add(box(30, 40, 20, 26.5, 38.6, 40.3, BLACK));
      c.add(cyl([40, 38, 38.6], [40, 38, 47], 4, BLACK, 16)); c.add(cyl([40, 38, 47], [40, 38, 47.3], 3.6, STEEL, 16));
    }
    [[-205, false, 'rear right motor'], [-145, true, 'front right motor'], [95, false, 'front left motor'], [155, true, 'rear left motor']].forEach(function (d) {
      part('driver', 'for the ' + d[2], [0, 0, 48], function (g) { driver(g, -80, d[0], d[1]); });
    });

    /* =============================================================== safety */
    var stripeCanvas = document.createElement('canvas'); stripeCanvas.width = 512; stripeCanvas.height = 48;
    (function () {
      var c = stripeCanvas.getContext('2d'); c.fillStyle = '#f2c230'; c.fillRect(0, 0, 512, 48); c.fillStyle = '#1b1c20';
      for (var x = -60; x < 560; x += 46) { c.beginPath(); c.moveTo(x, 48); c.lineTo(x + 22, 48); c.lineTo(x + 46, 0); c.lineTo(x + 24, 0); c.closePath(); c.fill(); }
    })();
    var stripeTex = new T.CanvasTexture(stripeCanvas);
    stripeTex.encoding = T.sRGBEncoding; stripeTex.center.set(0.5, 0.5); stripeTex.rotation = Math.PI / 2;   // run the stripes along the strip
    var stripes = new T.MeshStandardMaterial({ map: stripeTex, roughness: 0.6, side: T.DoubleSide });
    [1, -1].forEach(function (d) {
      var xr = d * L2, name = d > 0 ? 'front' : 'back', lo = function (a, b) { return Math.min(xr + d * a, xr + d * b); }, hi = function (a, b) { return Math.max(xr + d * a, xr + d * b); };
      part('bumper', name, [d * 150, 0, 205], function (g) {
        var m = new T.Mesh(new T.BoxGeometry(3, D.frameWidth, 40), [stripes, stripes, YELLOW, YELLOW, YELLOW, YELLOW]);
        m.position.set(xr + d * 17.5, 0, 65); g.add(m);
      });
      [-112.5, 112.5].forEach(function (y) {
        part('bumperSpring', name + ', ' + (y > 0 ? 'left' : 'right'), [d * 80, 0, 205], function (g) {
          var pts = [], k;
          for (k = 0; k <= 96; k++) { var a = k / 96 * 5 * 2 * Math.PI; pts.push(new T.Vector3(xr + d * (1 + k / 96 * 14), y + 4.6 * Math.cos(a), 75 + 4.6 * Math.sin(a))); }
          g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 160, 0.7, 6, false), STEEL));
          g.add(cyl([xr - d * 4, y, 75], [xr + d * 21, y, 75], 2, DARKSTEEL, 12));
          g.add(cyl([xr + d * 19, y, 75], [xr + d * 22, y, 75], 3.6, DARKSTEEL, 14));
        });
      });
      [-185, 185].forEach(function (y) {
        part('microswitch', name + ', ' + (y > 0 ? 'left' : 'right'), [d * 35, 0, 205], function (g) {
          g.add(box(lo(0, 10), hi(0, 10), y - 14, y + 14, 68, 84, BLACK));
          g.add(box(lo(10, 11), hi(10, 11), y - 13, y + 9, 73, 79, STEEL));
          g.add(cyl([xr + d * 13.5, y + 11, 73], [xr + d * 13.5, y + 11, 79], 2.4, DARKSTEEL, 12));
          [-9, 0, 9].forEach(function (q) { g.add(box(lo(3, 7), hi(3, 7), y + q - 1.2, y + q + 1.2, 64, 68, BRASS)); });
        });
      });
    });
    function sonar(g, x, y, rotZ) {
      var c = sub(g, x, y, D.frameHeight, rotZ);
      c.add(box(-10, 10, -14, 3, 0, 2, ALU)); c.add(box(-10, 10, -3.6, -1.6, 2, 9, ALU));           // bracket
      c.add(box(-22.5, 22.5, -1.6, 0, 4, 24, PCB_BLUE));
      [-13, 13].forEach(function (q) {
        c.add(cyl([q, 0, 14], [q, 12, 14], 8, mat(0xd2d5da, { metal: 0.6, rough: 0.4 }), 28));
        c.add(cyl([q, 12, 14], [q, 12.2, 14], 6.6, mat(0x2a2c31, { rough: 0.9 }), 24));
      });
      c.add(box(-5.5, 5.5, 0, 3.6, 19.5, 23, STEEL));                                    // crystal
      c.add(box(-5.1, 5.1, -4.1, -1.6, 4.5, 7, BLACK));
      [-3.81, -1.27, 1.27, 3.81].forEach(function (q) { c.add(cyl([q, -10, 5.7], [q, -4.1, 5.7], 0.35, BRASS, 6)); });
    }
    [[250, 0, -Math.PI / 2, 'front, facing ahead'], [246, 200, -Math.PI / 4, 'front left corner'], [246, -200, -3 * Math.PI / 4, 'front right corner'], [-250, 0, Math.PI / 2, 'rear']].forEach(function (u) {
      part('ultrasonic', u[3], [u[0] > 0 ? 60 : -60, u[1] > 0 ? 50 : u[1] < 0 ? -50 : 0, 250], function (g) { sonar(g, u[0], u[1], u[2]); });
    });
    part('estop', '', [0, -110, 160], function (g) {
      var c = sub(g, -45, -W2, zTop, Math.PI);
      c.add(box(-20, 20, 0, 3, -27.5, 12.5, DARKSTEEL)); c.add(box(-16, 16, 3, 20, -23.5, 8.5, YELLOW));
      c.add(cyl([0, 20, -7.5], [0, 27, -7.5], 11, BLACK, 24));
      var cap = lathe([[0, 27], [20, 27], [20, 31], [14, 38], [0, 39.5]], RED, 32); cap.position.z = -7.5; c.add(cap);
    });

    return { root: root, instances: instances };
  };
})();
