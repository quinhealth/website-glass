/* Hero scroll handover: once the hero UI has faded, the CSS glass stack crossfades into real liquid glass
   (the same three.js glass as the feature panel: Clear v3 Lens Edges). The canvas sits inside the hero's 1920x1080 stage,
   so it inherits the stage's drift, zoom, scroll-away and feather; each frame it copies the CSS camera (#cam's transform)
   and the layer spacing (#gh1's transform), so the swap lines up with the CSS sheets it replaces. */
import * as THREE from 'three';

const $ = id => document.getElementById(id);
const LOFF = +(window.__LOFF ?? 410), KEYX = +(window.__KEYX || 256), ENVY = +(window.__ENVY ?? 3.14);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const dbg = (type, data) => { const d = window.__glassDebug; if (d) d.log(type, data); };

let built = false;
function start() {
  const stage = $('stage'), camEl = $('cam'), world = $('world'), gx = $('gx');
  if (!stage || !camEl || !window.__heroGlass) return false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if (built) return true;
  if (!window.__heroGlass.booted) return false; /* wait until the hero has measured itself (it sets .run on #gx) */
  /* v0.3.4: phones and other narrow/portrait screens never get the 3D handover (#gx has no .run there), so the WebGL scene,
     its environment map and render targets are not built at all. Building them anyway, plus the feature glass, ran iOS Safari
     out of memory ("A problem repeatedly occurred"). If the screen later turns wide (tablet rotated), it is built then */
  if (!gx.classList.contains('run')) {
    if (!gx.__s3wait) { gx.__s3wait = new MutationObserver(() => { if (gx.classList.contains('run')) { gx.__s3wait.disconnect(); start(); } });
      gx.__s3wait.observe(gx, { attributes: true, attributeFilter: ['class'] }); dbg('webgl-skipped', { reason: 'narrow screen' }); }
    return true;
  }
  built = true;
  const coarse = matchMedia('(pointer: coarse)').matches; /* touch devices (tablets): lower resolution cap */
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'default' /* v0.4.5: was 'high-performance'; on dual-GPU Macs Chrome can drop that context when it switches GPU while the page sits idle, then rebuild it mid-scroll */ }); /* no MSAA on the main canvas: the glass passes are already smoothed */ } catch (e) { return true; }
  let dirty = 1; /* set when a texture finishes drawing, so the next frame redraws */
  const W0 = 1920, H0 = 1080, D = 540 / Math.tan(13.5 * Math.PI / 180), OX = 960, OY = 486; /* the stage's CSS perspective and its 50% 45% origin */
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.transmissionResolutionScale = .6;
  renderer.setClearColor(0xfaf9f6, 1);
  const cv = renderer.domElement;
  Object.assign(cv.style, { position: 'absolute', left: 0, top: 0, width: W0 + 'px', height: H0 + 'px', opacity: 0, visibility: 'hidden', pointerEvents: 'none' });
  stage.insertBefore(cv, $('cursor'));
  let lost = false; /* if the browser drops the WebGL context (memory pressure), fall back to the CSS sheets instead of a blank canvas */
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; shown = false; cv.style.visibility = 'hidden'; cv.style.opacity = 0; world.style.visibility = ''; dbg('webgl-lost', {}); }); cv.addEventListener('webglcontextrestored', () => { dbg('webgl-restored', { kept: 'css' }); }); /* v0.4.5: stay on the CSS sheets once the context has gone: a restored context has to recompile and re-upload everything, which showed as flicker on the next scroll */

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  /* a bright studio surround (not the grey room): on this off-white page the glass should reflect light, not turn grey.
     Soft white field with two long light panels and a faint warm floor, so edges catch crisp highlights */
  /* clear studio: a bright, neutral sky (so the glass stays totally clear, not gloomy), a white key light on the left,
     and the Assistant gradient colours as coloured lights round the horizon, which is what the glass edges reflect */
  { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#e9ecf0'); g.addColorStop(.3, '#c3c8cf'); g.addColorStop(.45, '#8d939c'); g.addColorStop(.55, '#7b818b'); g.addColorStop(.65, '#d5d8dc'); g.addColorStop(1, '#efede9');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
    x.filter = 'blur(26px)'; x.fillStyle = '#ffffff'; x.fillRect(KEYX - 170, 90, 340, 200);
    /* as in the feature panel: soft peach, pink and purple lights, here off to the LEFT (beside the white key), low on the horizon so they
       only catch the glass rims as a faint coloured reflection; the rest of the horizon stays neutral */
    x.filter = 'blur(16px)'; [['#FFDCB1', -150], ['#FB94C7', 0], ['#C09EFE', 150]].forEach(([col, dx]) => { x.fillStyle = col; x.fillRect((KEYX + LOFF + dx + 2048) % 1024 - 80, 200, 160, 125); });
    const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
    scene.environment = pmrem.fromEquirectangular(t).texture; }
  scene.environmentRotation.set(.35, ENVY, 0);
  scene.environmentIntensity = 1.05;

  /* camera = the CSS perspective: eye at (960, 486, D) in stage pixels, an off-centre frustum over the 1920x1080 stage. Three is y-up, CSS y-down */
  const cam = new THREE.PerspectiveCamera(27, W0 / H0, 1, 20000);
  cam.position.set(OX, -OY, D); cam.lookAt(OX, -OY, 0); cam.updateMatrixWorld();
  const setProj = () => { const n = 1, f = 20000; cam.projectionMatrix.makePerspective(-OX * n / D, (W0 - OX) * n / D, OY * n / D, -(H0 - OY) * n / D, n, f);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); };
  setProj();

  /* glass (feature panel settings), with the top sheet a touch see-through and faintly aqua like natural glass */
  const glass = { color: 0xffffff, /* totally clear */ transmission: 1, roughness: .03, thickness: 60, ior: 1.5, dispersion: .75, iridescence: .55, iridescenceIOR: 1.3,
    iridescenceThicknessRange: [120, 480], clearcoat: .55, clearcoatRoughness: 0, specularIntensity: 1, envMapIntensity: 1.8, side: THREE.DoubleSide,
    attenuationColor: new THREE.Color('#ffffff'), attenuationDistance: 1e6 };
  /* see-through glass: three's transmission only refracts opaque things, so on its own each sheet would hide the sheets and the
     etched plan beneath it (the milky look). Like the Glass Layers page, each sheet instead refracts its own render of everything
     below it: the bottom sheet the floor, the middle one the bottom sheet and its plan, the top one both lower sheets */
  const seeThrough = m => { m.userData.see = { value: null }; m.onBeforeCompile = sh => { sh.uniforms.uSeeMap = m.userData.see;
      sh.fragmentShader = sh.fragmentShader.replace('#include <transmission_pars_fragment>', THREE.ShaderChunk.transmission_pars_fragment
        .replace('uniform sampler2D transmissionSamplerMap;', 'uniform sampler2D transmissionSamplerMap;\nuniform sampler2D uSeeMap;')
        .replace('return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );', 'return textureBicubic( uSeeMap, fragCoord.xy, lod );')); };
    m.customProgramCacheKey = () => 'seeglass'; return m; };
  const matBot = new THREE.MeshPhysicalMaterial(glass);
  const matMid = seeThrough(new THREE.MeshPhysicalMaterial(glass));
  const matTop = seeThrough(new THREE.MeshPhysicalMaterial(glass));
  const rtOpts = { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, samples: 2, colorSpace: THREE.LinearSRGBColorSpace };
  const rtMid = new THREE.WebGLRenderTarget(4, 4, rtOpts), rtTop = new THREE.WebGLRenderTarget(4, 4, rtOpts);
  matMid.userData.see.value = rtMid.texture; matTop.userData.see.value = rtTop.texture;

  /* slab: the CSS sheet's 1200 x 1050, r42 outline, 30 thick, with a wide rounded lens edge */
  const PW = 1200, PH = 1050, R = 42, TH = 30, BT = 12, EDGE = 20; /* thicker, rounder lens edge for a bolder rim */
  const sh = new THREE.Shape(); { const x0 = EDGE, y0 = EDGE, x1 = PW - EDGE, y1 = PH - EDGE, r = R - EDGE;
    sh.moveTo(x0 + r, y0); sh.lineTo(x1 - r, y0); sh.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0); sh.lineTo(x1, y1 - r); sh.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2);
    sh.lineTo(x0 + r, y1); sh.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI); sh.lineTo(x0, y0 + r); sh.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5); }
  const geo = new THREE.ExtrudeGeometry(sh, { depth: TH - 2 * BT, bevelEnabled: true, bevelThickness: BT, bevelSize: EDGE, bevelSegments: 8, curveSegments: 18 });
  geo.translate(0, 0, BT);
  const mk = (m, ro) => { const o = new THREE.Mesh(geo, m); o.matrixAutoUpdate = false; o.renderOrder = ro; scene.add(o); return o; };
  const layers = [mk(matTop, 3), mk(matMid, 2), mk(matBot, 1)];

  /* printed layers: the app icons on the top sheet, the hospital plan on the bottom one (both drawn from the page's own artwork) */
  const printed = (draw, z) => { const c = document.createElement('canvas'); c.width = PW * 2; c.height = PH * 2; const x = c.getContext('2d'); x.scale(2, 2);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.flipY = false; tex.anisotropy = 8;
    const g = new THREE.PlaneGeometry(PW, PH); g.translate(PW / 2, PH / 2, 0);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0, side: THREE.DoubleSide }));
    m.matrixAutoUpdate = false; m.renderOrder = 10; m.userData.z = z; scene.add(m); draw(x, () => { tex.needsUpdate = true; dirty = 1; }); return m; };
  const makeApps = style => printed((x, done) => {
    const G = window.__lunarGlyphs || {}, keys = ['care', 'lab', 'pharmacy', 'revenue', 'operations', 'insight', 'it-suite', 'sentinel', 'myrecord'];
    /* Rim style (Glass Layers, Hospital): clear pane, neutral etched glyph, and a thin brand-colour gradient rim */
    const TC = { care: '#29b7cd', revenue: '#8a5cf0', insight: '#12b1ce', sentinel: '#fc109b', operations: '#ffaa00', 'it-suite': '#44c061', lab: '#ff7e74', pharmacy: '#4f7cf7', myrecord: '#7a6cf0' };
    keys.forEach((k, i) => { const c = i % 5, r = i / 5 | 0, X = 102 + c * 210, Y = 250 + r * 300, round = k === 'myrecord', tc = TC[k];
      const tile = (inset, rad) => { x.beginPath(); round ? x.arc(X + 78, Y + 78, 78 - inset, 0, Math.PI * 2) : x.roundRect(X + inset, Y + inset, 156 - 2 * inset, 156 - 2 * inset, rad); };
      if (style === 'glow') {
        /* glow style (the gloss icon renders): no tile, just two soft brand-colour lights pooled under the glyph */
        const GL = { care: ['#8db6f6', '#8ed9ea'], lab: ['#ffb1a9', '#ffd3b2'], pharmacy: ['#9cb2fb', '#b6c6ff'], revenue: ['#b8a1f7', '#d6bdfb'], operations: ['#ffcf86', '#ffe2b4'],
          insight: ['#8edee2', '#a9e9c9'], 'it-suite': ['#a3e29d', '#c6edb1'], sentinel: ['#f9b0d3', '#d5c1fb'], myrecord: ['#bab1f7', '#d8cafb'] }[k];
        [[GL[0], -11, -10], [GL[1], 11, 11]].forEach(([col, dx, dy]) => { const cx = X + 78 + dx, cy = Y + 78 + dy, g = x.createRadialGradient(cx, cy, 0, cx, cy, 74); /* tight to the glyph */
          g.addColorStop(0, col + '4a'); g.addColorStop(.45, col + '22'); g.addColorStop(.8, col + '08'); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(cx - 74, cy - 74, 148, 148); });
      } else if (style === 'tiles') {
      /* embossed glass tile: lifted off the sheet by a soft shadow, lit edge top-left, shaded edge bottom-right */
      tile(0, 40); x.save(); x.shadowColor = 'rgba(30,40,60,.16)'; x.shadowBlur = 16; x.shadowOffsetX = 2; x.shadowOffsetY = 7; x.fillStyle = 'rgba(255,255,255,.14)'; x.fill(); x.restore();
      x.save(); tile(0, 40); x.clip();
      tile(0, 40); x.save(); x.translate(-2, -2.5); x.lineWidth = 5; x.strokeStyle = 'rgba(255,255,255,.9)'; x.stroke(); x.restore();
      tile(0, 40); x.save(); x.translate(2, 2.5); x.lineWidth = 5; x.strokeStyle = 'rgba(40,50,72,.16)'; x.stroke(); x.restore();
      /* privacy glass: a frosted band round the inside of the pane, clear in the middle, one thin bevel line where frost meets clear */
      const PV = 15; x.beginPath();
      if (round) { x.arc(X + 78, Y + 78, 78, 0, Math.PI * 2); x.moveTo(X + 78 + 78 - PV, Y + 78); x.arc(X + 78, Y + 78, 78 - PV, 0, Math.PI * 2); }
      else { x.roundRect(X, Y, 156, 156, 40); x.roundRect(X + PV, Y + PV, 156 - 2 * PV, 156 - 2 * PV, 26); }
      const fr = x.createLinearGradient(X, Y, X, Y + 156); fr.addColorStop(0, 'rgba(255,255,255,.5)'); fr.addColorStop(.55, 'rgba(244,247,252,.3)'); fr.addColorStop(1, 'rgba(255,255,255,.42)');
      x.fillStyle = fr; x.fill('evenodd');
      x.restore();
      tile(PV, 26); x.lineWidth = 1.2; x.strokeStyle = 'rgba(70,80,96,.3)'; x.stroke();
      x.save(); x.translate(0, 1.2); tile(PV, 26); x.lineWidth = 1; x.strokeStyle = 'rgba(255,255,255,.75)'; x.stroke(); x.restore();
      /* brand-colour rim, dimmed */
      const rg = x.createLinearGradient(X, Y, X + 156, Y + 156); rg.addColorStop(0, 'rgba(255,255,255,.7)'); rg.addColorStop(.3, tc + '30'); rg.addColorStop(1, tc + '99');
      tile(1, 39.5); x.lineWidth = 2; x.strokeStyle = rg; x.stroke();
      }
      if (!G[k]) return; const p = new Path2D(G[k]), sc = 88 / 24.7, rule = round ? 'nonzero' : 'evenodd';
      const at = (dx, dy, fn) => { x.save(); x.translate(X + 34 + dx, Y + 34 + dy); x.scale(sc, sc); fn(); x.restore(); };
      if (style === 'glow') { /* the raised glyph's shadow, cast on the glass below it */
        x.save(); x.filter = 'blur(1.4px)'; at(1.4, 2.4, () => { x.fillStyle = 'rgba(20,24,36,.28)'; x.fill(p, rule); }); x.restore(); return; } /* tight contact shadow: it sits on the glass */
      /* black gloss glyph, kept crisp: solid graphite body with no bevel strokes or blurred shadow, and a soft light falling over the top-left to suggest gloss */
      if (style === 'glyphs') /* embossed height: the glyph's side wall, a few stacked dark copies stepping down-right */
        for (let d = 3; d >= 1; d--) at(d * .5, d * .75, () => { x.fillStyle = d === 3 ? '#050506' : '#0a0b0d'; x.fill(p, rule); });
      at(0, 0, () => { const bg = x.createLinearGradient(0, 0, 0, 24.7); bg.addColorStop(0, '#26272b'); bg.addColorStop(1, '#0e0f11'); x.fillStyle = bg; x.fill(p, rule);
        x.save(); x.clip(p, rule);
        const gl = x.createRadialGradient(6, 4, 0, 6, 4, 16); gl.addColorStop(0, 'rgba(255,255,255,.34)'); gl.addColorStop(.45, 'rgba(255,255,255,.1)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gl; x.fillRect(0, 0, 24.7, 24.7);
        const st = x.createLinearGradient(0, 0, 24.7, 24.7); st.addColorStop(.3, 'rgba(255,255,255,0)'); st.addColorStop(.36, 'rgba(255,255,255,.12)'); st.addColorStop(.42, 'rgba(255,255,255,0)'); x.fillStyle = st; x.fillRect(0, 0, 24.7, 24.7);
        if (style === 'glyphs') { /* glow version: crisp bevel lips (no blurred shadow), bright top-left, dark bottom-right */
          x.lineJoin = 'round';
          x.save(); x.translate(.22, .26); x.lineWidth = .5; x.strokeStyle = 'rgba(0,0,0,.7)'; x.stroke(p); x.restore();
          x.save(); x.translate(-.18, -.2); x.lineWidth = .4; x.strokeStyle = 'rgba(255,255,255,.38)'; x.stroke(p); x.restore(); }
        x.restore(); }); });
    done(); }, TH + .8);
  /* app icons: Rim style (privacy-glass tiles with brand-colour rims) */
  const appsTiles = makeApps('tiles'); /* Rim icons only (the Glow option was dropped) */
  const iconStyle = 'tiles';

  const plan = printed((x, done) => {
    const s = window.__HPLAN; if (!s) return;
    const svg = s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1050" ').replace('>', '><style>*{fill:none;stroke:rgba(58,66,84,.42);stroke-linecap:round}</style>');
    const img = new Image(); img.onload = () => { x.drawImage(img, 0, 0, PW, PH); done(); }; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }, TH + .8);

  /* floor: page ground with the soft peach to purple glow under the stack, so the glass has something to bend */
  { const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d');
    x.fillStyle = '#faf9f6'; x.fillRect(0, 0, 1024, 1024);
    const g = x.createRadialGradient(512, 512, 0, 512, 512, 210); g.addColorStop(0, 'rgba(255,206,176,.3)'); g.addColorStop(.5, 'rgba(206,180,250,.13)'); g.addColorStop(.8, 'rgba(206,180,250,.03)'); g.addColorStop(1, 'rgba(250,249,246,0)');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
    /* a soft cool shadow under the stack: gives the clear glass a darker ground to read against */
    const sh2 = x.createRadialGradient(512, 512, 0, 512, 512, 150); sh2.addColorStop(0, 'rgba(70,84,110,.22)'); sh2.addColorStop(1, 'rgba(70,84,110,0)'); x.fillStyle = sh2; x.fillRect(0, 0, 1024, 1024);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const fg = new THREE.PlaneGeometry(9000, 9000); fg.translate(PW / 2, PH / 2, 0);
    var floor = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: t, toneMapped: false, side: THREE.DoubleSide })); floor.matrixAutoUpdate = false; scene.add(floor); }

  const F = new THREE.Matrix4().makeScale(1, -1, 1), M = new THREE.Matrix4(), T = new THREE.Matrix4();
  const place = (o, z) => { T.makeTranslation(0, 0, z); o.matrix.copy(F).multiply(M).multiply(T); o.matrixWorldNeedsUpdate = true; };
  let lastCam = '', lastGp = -1, fitPR = 0, shown = false, lastSig = '';
  let firstReal = true;
  const frame = force => { /* force: draw once while hidden (the warm-up below), without showing the canvas */
    if (lost) return;
    const f0 = performance.now();
    const hg = window.__heroGlass, sp = hg ? hg.sp : 0, x = seg(sp, .3, .55);
    const vis = force || (x > 0 && gx.style.visibility !== 'hidden' && !document.hidden);
    if (!vis) { if (shown) { shown = false; cv.style.visibility = 'hidden'; cv.style.opacity = 0; world.style.visibility = ''; } return; }
    if (!force) { if (!shown) { shown = true; cv.style.visibility = ''; }
    cv.style.opacity = x.toFixed(3); world.style.visibility = x >= 1 ? 'hidden' : ''; } /* once the glass has fully taken over, the CSS sheets stop drawing */
    /* resolution follows the stage's on-screen scale */
    const sc = stage.getBoundingClientRect().width / W0, pr = Math.min(coarse ? 1 : 1.25, Math.max(.5, sc * (window.devicePixelRatio || 1))); /* capped at 1.25x (was 1.6x): about 40% fewer pixels */
    if (Math.abs(pr - fitPR) > .02) { fitPR = pr; renderer.setPixelRatio(pr); renderer.setSize(W0, H0, false); }
    const ct = camEl.style.transform, gp = (() => { const m = /translateZ\((-?[\d.]+)px\)/.exec(($('gh1') || {}).style ? $('gh1').style.transform : ''); return m ? -parseFloat(m[1]) : 212; })();
    if (ct !== lastCam || gp !== lastGp) { lastCam = ct; lastGp = gp; M.fromArray(new DOMMatrix(ct).toFloat64Array());
      layers.forEach((o, i) => place(o, -gp * i)); place(appsTiles, appsTiles.userData.z); place(plan, -gp * 2 + plan.userData.z); place(floor, -gp * 2 - 700); }
    /* dark theme: the stage is shown through an invert filter, so ground colours that come out as anthracite #21242d */
    { const dk = document.documentElement.dataset.theme === 'dark'; if (dk !== floor.userData.dk) { floor.userData.dk = dk;
      renderer.setClearColor(dk ? 0xd8dbe4 : 0xfaf9f6, 1); floor.material.color.setRGB(dk ? .718 : 1, dk ? .748 : 1, dk ? .842 : 1); /* linear-space factors: #faf9f6 to #d8dbe4 */ } }
    { const ao = seg(sp, .3, .7); appsTiles.material.opacity = ao; } plan.material.opacity = seg(sp, .35, .9);
    /* a slow light sweep so the reflections move as you scroll, like the CSS sheet's moving light bar */
    scene.environmentRotation.y = ENVY - (sp - 1) * .6;
    /* nothing in this scene moves on its own (the stage's drift is a CSS transform on the canvas), so only redraw when scroll, theme or size changed */
    const sig = ct + '|' + gp + '|' + sp.toFixed(4) + '|' + iconStyle + '|' + floor.userData.dk + '|' + fitPR;
    if (sig === lastSig && !dirty) return; lastSig = sig; dirty = 0;
    /* bottom-up: render what's beneath each see-through sheet into its own target, then the full frame */
    const sz = renderer.getDrawingBufferSize(new THREE.Vector2()), w = Math.max(4, sz.x * .5 | 0), h = Math.max(4, sz.y * .5 | 0); /* see-through passes at half resolution */
    if (rtTop.width !== w || rtTop.height !== h) { rtMid.setSize(w, h); rtTop.setSize(w, h); }
    const tm = renderer.toneMapping;
    layers[0].visible = layers[1].visible = false; appsTiles.visible = false;
    renderer.setRenderTarget(rtMid); renderer.render(scene, cam);
    layers[1].visible = true; renderer.setRenderTarget(rtTop); renderer.render(scene, cam);
    layers[0].visible = true; appsTiles.visible = true; renderer.setRenderTarget(null);
    renderer.render(scene, cam);
    if (force) lastSig = ''; else if (firstReal) { firstReal = false; dbg('webgl-first-frame', { ms: Math.round(performance.now() - f0), warmed: warm, sp: +sp.toFixed(3) }); }
  };
  /* v0.2 warm-up: until now nothing was drawn in WebGL until the scroll reached the 3D stack, so the first visit
     compiled every shader and uploaded every texture in the middle of the transition (later visits are fast because
     the browser caches compiled shaders, which is why the stutter was hard to reproduce). Compile and draw one hidden
     frame while the page is idle instead. */
  let warm = false;
  const warmUp = async () => { if (warm) return; const w0 = performance.now();
    try { if (renderer.compileAsync) await renderer.compileAsync(scene, cam); } catch (e) { }
    const c0 = performance.now(); try { frame(true); } catch (e) { }
    warm = true; dbg('webgl-warm', { compileMs: Math.round(c0 - w0), drawMs: Math.round(performance.now() - c0) }); };
  let warmAsked = false; /* after the hero glass has started and faded in, when the page is idle */
  const loop = () => { requestAnimationFrame(loop); const hg = window.__heroGlass;
    if (!warm && hg && hg.booted && !warmAsked) { warmAsked = true; setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 50)))(warmUp, { timeout: 2000 }), 700); }
    if (!warm && hg && hg.sp > .2) warmUp(); /* scrolling fast: warm now, before the stack shows at .3 */
    frame(); };
  requestAnimationFrame(loop);
  window.__stack3d = { renderer, scene };
  return true;
}
/* wait for the hero engine to build its stage */
(function wait(n) { if (!start() && n < 400) setTimeout(() => wait(n + 1), n < 200 ? 100 : 1000); })(0); /* the hero can boot late (on idle or first scroll), so keep checking for a few minutes */
