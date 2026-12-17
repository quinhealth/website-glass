/* Lunar liquid glass for the website feature panel.
   Same glass as "Glass Layers (Clear v3, Lens Edges)": three.js MeshPhysicalMaterial transmission glass
   (transmission 1, roughness .03, ior 1.5, dispersion .2, clearcoat 1, attenuation #eef1f4), extruded with a wide rounded lens edge,
   in three stacked layers. The layers' outline is a smooth-union of rounded rectangles, so the three panels flow together
   into one sheet and pull apart again (the "merge"). Behind the glass, the panel's own gradient is drawn as the scene
   background so the glass refracts it. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const host = document.getElementById('fglass3d');
/* v0.3.4: on phones and touch screens the glass is drawn lighter (1x pixels, no MSAA, smaller refraction pass) and only built
   once the panel comes within a screen of view, so it isn't holding GPU memory alongside the hero while the page loads */
const lite = matchMedia('(pointer: coarse)').matches || innerWidth < 768;
if (host) { if (lite && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); boot(host); } }, { rootMargin: '100% 0px' }); io.observe(host); } else boot(host); }

function boot(host) {
  const panel = host.parentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: !lite, alpha: false, powerPreference: 'default' /* v0.4.5: was 'high-performance'; on dual-GPU Macs Chrome can drop that context when it switches GPU while the page sits idle, then rebuild it mid-scroll */ }); }
  catch (e) { host.remove(); return; } /* no WebGL: the CSS gradient panel stays as it was */
  renderer.setPixelRatio(lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.transmissionResolutionScale = lite ? .5 : .75;
  host.appendChild(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); renderer.setAnimationLoop(null); host.remove(); }); /* out of GPU memory: drop back to the CSS gradient panel */

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  /* the Assistants watching over the platform: soft peach, pink and lavender lights placed off to the right of the glass, so they
     glance faintly across its faces and edges from that side. Kept dim so it stays subtle */
  const room = new RoomEnvironment();
  { const W = 2, walls = [[13.5, 0, 1, 0], [-14.5, 0, -1, 0], [0, 13, 0, 1], [0, -12, 0, -1]], [wx, wz, nx, nz] = walls[W];
    [['#FFDCB1', -5.5], ['#FB94C7', 0], ['#C09EFE', 5.5]].forEach(([col, off]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(60) }));
      m.position.set(wx + (nz ? off : 0), 15, wz + (nx ? off : 0)); m.scale.set(nx ? .1 : 4.6, 9, nz ? .1 : 4.6); room.add(m); }); }
  scene.environment = pmrem.fromScene(room, .04).texture;
  scene.environmentRotation.set(.5, 1.75, 0); /* light turned so the brightest rim glints fall away from the text side */
  scene.environmentIntensity = .34; /* on this dark panel a full-strength room reflection turns the grazing glass flat grey; dimmed it stays crystal clear with bright edge highlights */

  /* the panel's gradient (same stops as the .feature CSS) painted as the background the glass refracts */
  const bgC = document.createElement('canvas'), bgX = bgC.getContext('2d');
  const bgT = new THREE.CanvasTexture(bgC); bgT.colorSpace = THREE.SRGBColorSpace;
  const paintBg = (w, h) => {
    bgC.width = Math.max(2, Math.round(w)); bgC.height = Math.max(2, Math.round(h));
    const g = bgX.createLinearGradient(0, 0, w * .34, h * .94); /* 160deg */
    g.addColorStop(0, '#3f3429'); g.addColorStop(.45, '#7a7a72'); g.addColorStop(.75, '#6a6a64'); g.addColorStop(1, '#6b5f52');
    bgX.fillStyle = g; bgX.fillRect(0, 0, w, h);
    const rad = (cx, cy, rx, ry, col) => { bgX.save(); bgX.translate(cx, cy); bgX.scale(rx, ry); const r = bgX.createRadialGradient(0, 0, 0, 0, 0, 1);
      r.addColorStop(0, col); r.addColorStop(.7, col.replace(/[\d.]+\)$/, '0)')); r.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); bgX.fillStyle = r; bgX.fillRect(-1, -1, 2, 2); bgX.restore(); };
    rad(w * .3, 0, w * .45, h * .6, 'rgba(176,130,90,1)'); rad(w * .85, h * .35, w * .4, h * .6, 'rgba(154,162,156,1)');
    bgT.needsUpdate = true;
  };

  /* glass: the reference page's Clear v3 layer material */
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xf3f7ff, transmission: 1, roughness: .03, thickness: 60, ior: 1.5, dispersion: .75, /* stronger than the reference's .2 so the lens edges split light into a spectrum */
    iridescence: .55, iridescenceIOR: 1.3, iridescenceThicknessRange: [120, 480], /* thin-film rainbow in the grazing edge reflections */
    clearcoat: .55, clearcoatRoughness: 0, specularIntensity: 1, envMapIntensity: 1.8, attenuationColor: new THREE.Color('#eef1f4'), attenuationDistance: 900 });

  /* three layers, 30 apart, sharing one morphing outline; turned 45deg like the reference stack */
  const stack = new THREE.Group(); stack.rotation.y = -Math.PI / 4; scene.add(stack);
  /* top layer: a little see-through, so the two layers beneath read through it (transmission alone can't see other glass) */
  const topMat = mat.clone(); topMat.transparent = true; topMat.opacity = .8;
  const GAP = 34, layers = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.BufferGeometry(), i ? mat : topMat); m.position.y = -GAP * i; stack.add(m); return m; });

  /* layouts, in the 840 x 840 layer: split = one tall panel and two stacked; merged = one sheet */
  const H = 420, G = 26, R = 56;
  const SPLIT = [[-H, -H + 300, -H, H], [-H + 300 + G, H, -H, -G / 2], [-H + 300 + G, H, G / 2, H]];
  const MERGED = [[-H, H, -H, H], [-H, H, -H, H], [-H, H, -H, H]];
  const sdBox = (x, z, b) => { const cx = (b[0] + b[1]) / 2, cz = (b[2] + b[3]) / 2, hx = (b[1] - b[0]) / 2, hz = (b[3] - b[2]) / 2, r = Math.min(R, hx, hz);
    const qx = Math.abs(x - cx) - hx + r, qz = Math.abs(z - cz) - hz + r; return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - r; };
  const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };

  /* marching squares over the smooth-union field, linked into closed outlines */
  const N = 150, X0 = -H - 40, S = (2 * H + 80) / N, F = new Float32Array((N + 1) * (N + 1));
  const outline = (boxes, k) => {
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const x = X0 + i * S, z = X0 + j * S; let d = sdBox(x, z, boxes[0]);
      for (let b = 1; b < boxes.length; b++) d = smin(d, sdBox(x, z, boxes[b]), k); F[j * (N + 1) + i] = d; }
    const f = (i, j) => F[j * (N + 1) + i], pts = new Map(), adj = new Map();
    const key = (i, j, v) => ((j * (N + 2) + i) * 2 + v) + 1;
    const pt = (i, j, v) => { const kk = key(i, j, v); if (!pts.has(kk)) { const a = f(i, j), b = v ? f(i, j + 1) : f(i + 1, j), t = a / (a - b);
      pts.set(kk, v ? [X0 + i * S, X0 + (j + t) * S] : [X0 + (i + t) * S, X0 + j * S]); } return kk; };
    const link = (a, b) => { (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); };
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const c = (f(i, j) < 0 ? 1 : 0) | (f(i + 1, j) < 0 ? 2 : 0) | (f(i + 1, j + 1) < 0 ? 4 : 0) | (f(i, j + 1) < 0 ? 8 : 0);
      if (c === 0 || c === 15) continue;
      const T = () => pt(i, j, 0), Rr = () => pt(i + 1, j, 1), B = () => pt(i, j + 1, 0), L = () => pt(i, j, 1);
      if (c === 5 || c === 10) { const mid = (f(i, j) + f(i + 1, j) + f(i + 1, j + 1) + f(i, j + 1)) / 4 < 0;
        if ((c === 5) === mid) { link(L(), T()); link(Rr(), B()); } else { link(L(), B()); link(T(), Rr()); } continue; }
      ({ 1: [[L, T]], 2: [[T, Rr]], 3: [[L, Rr]], 4: [[Rr, B]], 6: [[T, B]], 7: [[L, B]], 8: [[B, L]], 9: [[B, T]], 11: [[B, Rr]], 12: [[Rr, L]], 13: [[Rr, T]], 14: [[T, L]] })[c]
        .forEach(([a, b]) => link(a(), b()));
    }
    const loops = [], seen = new Set();
    for (const s of adj.keys()) { if (seen.has(s)) continue; const loop = []; let prev = null, cur = s;
      while (cur && !seen.has(cur)) { seen.add(cur); loop.push(pts.get(cur)); const n = adj.get(cur), nx = n[0] !== prev ? n[0] : n[1]; prev = cur; cur = nx; }
      if (loop.length > 8) loops.push(loop); }
    return loops;
  };
  /* wide, fully rounded lens edge (the "Lens Edges" look): the rim bends whatever is behind it */
  const TH = 16, EDGE = 11, BT = 7;
  const build = (boxes, k) => {
    const lp = outline(boxes, k); window.__fgxState = { loops: lp }; window.__fgx?.loops?.(lp); /* hooks for the bold homepage's blueprint (home-bold.js); no-ops without window.__fgx */
    const shapes = lp.map(l => new THREE.Shape(l.map(([x, z]) => new THREE.Vector2(x, -z))));
    const geo = new THREE.ExtrudeGeometry(shapes, { depth: TH - 2 * BT, bevelEnabled: true, bevelThickness: BT, bevelSize: EDGE, bevelSegments: 8, curveSegments: 1 });
    geo.rotateX(-Math.PI / 2); geo.translate(0, -(TH - 2 * BT) - BT, 0);
    layers.forEach(m => { if (m.geometry !== geo) { const old = m.geometry; m.geometry = geo; if (old && !layers.some(o => o.geometry === old)) old.dispose(); } });
  };

  /* camera: low and close, the stack big and cropped by the panel's left, top and bottom edges */
  const cam = new THREE.PerspectiveCamera(24, 1, 10, 8000);
  /* the gradient sits on a screen-filling card far behind the glass (an opaque mesh, so the transmission pass refracts it the right way up) */
  const BGD = 6000, bgM = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: bgT, toneMapped: false, depthWrite: false }));
  bgM.position.z = -BGD; bgM.renderOrder = -1; cam.add(bgM); scene.add(cam);
  const fitBg = () => { const hh = 2 * BGD * Math.tan(cam.fov * Math.PI / 360); bgM.scale.set(hh * cam.aspect, hh, 1); };
  const target = new THREE.Vector3(250, -70, 200);
  const place = (t) => { const az = .12 + Math.sin(t * .05) * .05, el = (27 + Math.sin(t * .037) * 1.5) * Math.PI / 180, d = 870;
    cam.position.set(target.x + d * Math.cos(el) * Math.sin(az), target.y + d * Math.sin(el), target.z + d * Math.cos(el) * Math.cos(az)); cam.lookAt(target);
    /* the glass itself slowly glides and turns, so its bright rims never sit still over the text */
    stack.position.set(110 * Math.sin(t * .11), 0, 80 * Math.sin(t * .083 + 1.3)); stack.rotation.y = -Math.PI / 4 + .14 * Math.sin(t * .067 + .6); };

  /* timeline: hold split, flow into one sheet, hold, pull apart (slow) */
  const HOLD = 6, MOVE = 4.5, CYCLE = 2 * (HOLD + MOVE);
  const ease = x => x < .5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2;
  let lastSig = '';
  const layoutAt = t => { const c = t % CYCLE; let p;
    if (c < HOLD) p = 0; else if (c < HOLD + MOVE) p = ease((c - HOLD) / MOVE); else if (c < 2 * HOLD + MOVE) p = 1; else p = 1 - ease((c - 2 * HOLD - MOVE) / MOVE);
    return p; };
  const apply = p => { const boxes = SPLIT.map((b, i) => b.map((v, j) => v + (MERGED[i][j] - v) * p)), k = 30 + 50 * Math.sin(Math.PI * p);
    const sig = boxes.flat().map(v => v.toFixed(1)).join() + k.toFixed(1); if (sig !== lastSig) { lastSig = sig; build(boxes, k); } };

  const resize = () => { const w = panel.clientWidth, h = panel.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    cam.aspect = w / h; cam.updateProjectionMatrix(); fitBg(); paintBg(w, h); };
  new ResizeObserver(resize).observe(panel); resize();

  let t = 0, last = performance.now(), on = false;
  /* v0.4.4: the homepage's closing section can take over the morph once the panel has gone (window.__fgx.morph(t, default)) */
  const mz = t => (window.__fgx && window.__fgx.morph) ? window.__fgx.morph(t, layoutAt(t), on) : layoutAt(t);
  const frame = () => { window.__fgx?.pre?.(cam, host); renderer.render(scene, cam); window.__fgx?.frame?.(cam, stack, layers, host); };
  apply(0); place(0); frame();
  if (reduce) return;
  new IntersectionObserver(es => { on = es[0].isIntersecting; last = performance.now(); }).observe(host);
  renderer.setAnimationLoop(now => {
    if (!on || document.hidden) return;
    const dt = Math.min(.1, (now - last) / 1000); if (dt < 1 / 30) return; /* 30fps is plenty for this slow drift */ last = now; t += dt;
    apply(mz(t)); place(t); frame();
  });
  host.classList.add("on"); window.__fg = { get t() { return t; }, get on() { return on; }, seek: x => { t = x; apply(mz(t)); place(t); frame(); } };
}
