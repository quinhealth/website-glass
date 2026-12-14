/* Lunar hero glass engine: the four CSS glass scenes (Med rec, Analytics, Assistant, Claims) and the scroll into the glass stack.
   Extracted unchanged from the v4 prototype except: it runs when mounted (not on page load), and the two page hooks
   (the section the stack settles beside, and the element it feathers out above) come from options. */
export function runHero(host, opts) {
const $ = id => document.getElementById(id);
const dbg = (type, data) => { const d = window.__glassDebug; if (d) d.log(type, data); };
const gx = $('gx'), stage = $('stage'), cam = $('cam'), cursor = $('cursor'), panel = $('panel');
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eo = x => 1 - Math.pow(1 - x, 3);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const win = (t, a, b, f = .4) => Math.min(seg(t, a, a + f), 1 - seg(t, b - f, b));
const lerp = (a, b, k) => a + (b - a) * k;
const RAD = Math.PI / 180;
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${clamp(a, 0, 1).toFixed(3)})`; };

/* settings: same keys, ranges and defaults as the glass pages */
/* site default: floor glow turned down from .6 (glass pages) so the tint under the glass is only slight, pink and lavender least of all */
const LDEF = [{ az: -46, el: 22, floor: .22 }, { az: -40, el: 55, floor: .1 }, { az: 89, el: 3, floor: .08 }, { az: 156, el: 50, floor: .22 }].map(p => Object.assign({ on: 1, glint: 4, refl: 2.5, size: 1, floor: .6, glowR: 380, tx: 0, tz: 0, beam: 20, gglow: .6 }, p));
const ROWS = [['gSize', .4, 2, 1], ['gInt', 0, 1.2, 0], ['gSpeed', 0, 4, 1], ['bgNoise', 0, 1, 0], ['light', .3, 2.5, .9], ['lightAz', -180, 180, 0], ['lightTilt', -40, 40, 0], ['under', 0, .8, 0], ['spill', 0, 1, 0],
  ['tileRim', 0, 2, 1], ['haze', 0, 1.5, 1], ['tileFrost', 0, 30, 0], ['tintAmt', 0, 1, .5], ['gNoise', 0, 1, 0], ['tileLift', 0, 2, 1], ['pvW', 2, 16, 7], ['pvB', 0, 14, 5], ['thick', .4, 3, 2], ['round', 0, 1, 1], ['printSh', 0, 3, 1]];
const STEP = {}; ROWS.forEach(r => STEP[r[0]] = r);
const defaults = () => { const o = { pv: 1, edge: 'round', colours: ['#b9c9cc', '#dbc8fd', '#fb94c7', '#ffdcb1'], bg: '#fafafa', /* site: page ground (glass pages use #dfe2e6); warms with the page on scroll */ tint: '#d7e3ee', lights: { on: 1, L: LDEF.map(l => Object.assign({}, l)) } }; ROWS.forEach(r => o[r[0]] = r[3]); return o; };
const KEY = 'lunarSiteGlass';
let S = defaults();
const load = o => { const s = defaults(); let n = 0;
  Object.entries(o || {}).forEach(([k, v]) => {
    if (STEP[k] && typeof v === 'number') { s[k] = clamp(v, STEP[k][1], STEP[k][2]); n++; }
    else if (k === 'colours' && Array.isArray(v)) { v.slice(0, 4).forEach((c, i) => { if (/^#[0-9a-f]{6}$/i.test(c)) s.colours[i] = c; }); n++; }
    else if ((k === 'bg' || k === 'tint') && /^#[0-9a-f]{6}$/i.test(v)) { s[k] = v; n++; }
    else if (k === 'lights' && v && Array.isArray(v.L)) { s.lights = { on: v.on ? 1 : 0, L: LDEF.map((d, i) => Object.assign({}, d, v.L[i] || {})) }; n++; }
    else if (k === 'pv') s.pv = v ? 1 : 0; else if (k === 'edge' && (v === 'round' || v === 'flat')) s.edge = v; });
  return [s, n]; };
try { const st = JSON.parse(localStorage.getItem(KEY) || 'null'); if (st) S = load(st)[0]; } catch (e) {}

/* slab, rim rings and floor: built once at boot. Scenes are swapped in and out of #ui and #key */
const NE = 14, NR = 4; /* 4 rim rings (glass page: 28). Each ring is a full-size GPU layer that only draws a 2px line, so they were most of the page's GPU memory */
const SPARK = '<svg viewBox="0 0 24 24"><defs><linearGradient id="agr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".5" stop-color="#C09EFE"/><stop offset="1" stop-color="#FB94C7"/></linearGradient></defs><path fill="url(#agr)" d="M10 4c.5 4.4 3.1 7 7.5 7.5-4.4.5-7 3.1-7.5 7.5-.5-4.4-3.1-7-7.5-7.5 4.4-.5 7-3.1 7.5-7.5z"/><path fill="url(#agr)" d="M18.5 2c.2 1.7 1.2 2.7 2.9 2.9-1.7.2-2.7 1.2-2.9 2.9-.2-1.7-1.2-2.7-2.9-2.9 1.7-.2 2.7-1.2 2.9-2.9z"/></svg>';
let ui, key, anchor;
function buildSlab() {
  let html = `<div id="floor"><i id="uglow"></i><i id="under"></i><i id="floorP"></i></div>${[1, 2].map(k => `<div class="pl ghost" id="gh${k}"><div class="edge gedge" data-g="1"></div><div class="gface"><i class="gbev"></i></div>${k === 2 ? `<div class="hplan" id="hplan">${HPLAN}</div>` : ''}</div>`).join('')}<div class="pl" id="slab"><i id="spill"></i><div class="back"></div>`;
  for (let i = 1; i <= NR; i++) html += `<div class="edge" data-e="${i}"></div>`;
  html += `<div class="face" id="face"><i class="layer" id="frostL"></i><i class="layer" id="tintL"></i><i class="layer" id="blueL"></i><i class="layer" id="glossL"></i><i class="layer" id="reflL"></i><i class="layer grain" id="noiseL"></i><i class="layer" id="pvL"></i><i id="bevel"></i><i class="layer" id="crim"></i>` +
    `<i class="layer ring" id="ggL"></i><i class="layer ring" id="glintL"></i><div class="ui" id="ui"></div><div class="apps" id="apps">${window.__lunarApps || ''}</div><i class="layer spec"><i id="spec"></i></i><i id="anchor"></i></div><div class="pl" id="key"></div></div>`;
  panel.innerHTML = html;
  $('noiseL').style.backgroundImage = getComputedStyle($('bgGrain')).backgroundImage;
  ui = $('ui'); key = $('key'); anchor = $('anchor');
}

/* only touch the DOM when a value changes (repainting the glass face every frame is what flickered) */
const W = (el, k, v) => { const c = el.__w || (el.__w = {}); if (c[k] === v) return; c[k] = v;
  if (k === 'text') el.textContent = v; else if (k[0] === '@') el.setAttribute(k.slice(1), v); else if (k[0] === '-') el.style.setProperty(k, v); else el.style[k] = v; };
const f3 = x => (+x).toFixed(3);
const pathAt = (P, t) => { let p = P[0].slice(1); for (let i = 0; i < P.length - 1; i++) if (t >= P[i][0]) { const q = P[i + 1], k = ease(seg(t, P[i][0], q[0])); p = [lerp(P[i][1], q[1], k), lerp(P[i][2], q[2], k)]; } return p; };
const pulse = (t, k) => clamp(t < k + .15 ? eo(seg(t, k - .04, k + .06)) : 1 - eo(seg(t, k + .15, k + .45)));
let zS = 1, curOn = true, stageRot = 0, fitS = 1, wide = true, dX = 0, dY = 0, gW = 1920, gH = 1080, specPh = 0;
const cover = (x, y, r) => { const a = r * RAD, c = Math.cos(a), s = Math.sin(a); let k = 0;
  for (const qx of [-gW / 2 - x, gW / 2 - x]) for (const qy of [-gH / 2 - y, gH / 2 - y]) k = Math.max(k, Math.abs(c * qx + s * qy) / 960, Math.abs(-s * qx + c * qy) / 540);
  return k * 1.01; };
function placeCursor(p, op, sc) {
  W(cursor, 'opacity', f3(curOn ? op : 0)); if (!curOn || op <= 0) return; /* no layout reads while hidden */
  anchor.style.left = p[0] + 'px'; anchor.style.top = p[1] + 'px';
  const gr = gx.getBoundingClientRect(), ar = anchor.getBoundingClientRect(), vx = ar.left - (gr.left + gr.width / 2) - dX, vy = ar.top - (gr.top + gr.height / 2) - dY, ang = -stageRot * RAD;
  const sx = 960 + (vx * Math.cos(ang) - vy * Math.sin(ang)) / (fitS * zS), sy = 540 + (vx * Math.sin(ang) + vy * Math.cos(ang)) / (fitS * zS);
  cursor.style.transform = `translate(${(sx - 3).toFixed(1)}px,${(sy - 2).toFixed(1)}px) rotate(${(-stageRot).toFixed(3)}deg) scale(${f3(sc)})`;
}
const keyZ = () => W(key, 'transform', `translateZ(${((NE + 1) * S.thick + .8).toFixed(2)}px)`);
/* a raised glass key in the key layer: rises on hover, sinks on click, its sides stacked in 3D */
function raise(wrap, btn, hov, pr, done, shK, tint) {
  const [sh, ax, a, b] = wrap.children, H = 9 * btn + 2 * hov, z = H - pr * (H + 2), hz = Math.max(0, z);
  W(a, 'opacity', f3(btn * (1 - done))); W(b, 'opacity', f3(btn * done)); W(a, '--p', f3(pr));
  [a, b].forEach(el => W(el, 'transform', `translateZ(${z.toFixed(2)}px) scale(${(1 - pr * .025).toFixed(4)})`));
  W(sh, 'opacity', f3(btn * clamp(hz / 9) * shK)); W(sh, 'filter', `blur(${(3 + hz).toFixed(1)}px)`);
  W(sh, 'transform', `translate(${(hz * .25).toFixed(1)}px,${(hz * .8).toFixed(1)}px) scale(${(.96 + hz * .004).toFixed(3)})`);
  W(ax, 'opacity', f3(btn * (1 - done * .6))); if (tint) W(wrap, '--d', f3(done));
  [...ax.children].forEach((e, j) => { W(e, 'transform', `translateZ(${(z * (j + 1) / 7).toFixed(2)}px)`); W(e, 'opacity', f3(clamp(Math.abs(z) / 3) * .8)); });
}
const KEYBTN = (id, style, a, b) => `<div class="abw" id="${id}"${style ? ` style="${style}"` : ''}><i class="ash"></i><i class="ax">${'<b></b>'.repeat(6)}</i><span class="abtn a">${a}</span><span class="abtn b"><svg viewBox="0 0 24 24"><path d="M5.5 12.5l4.2 4.2 8.8-9.4"/></svg>${b}</span></div>`;
const INPUT = `<div class="inp"><span class="ph">Ask the Assistant</span><span class="tx"></span><i class="caret"></i><i class="send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></i></div>`;
const chatRefs = () => { const q = s => ui.querySelector(s); return { ph: q('.ph'), tx: q('.tx'), caret: q('.caret'), send: q('.send'), sendSvg: q('.send svg'), ub: q('.ubub'), th: q('.think'), ths: q('.think span'), am: q('.amsg') }; };
/* typing the prompt, sending it, the thinking shimmer and the Assistant's reply (shared by the Assistant and Analytics scenes) */
function chat(o, t, clock, P, T0, T1, SEND, TH) {
  const n = t < SEND + .1 ? Math.round(P.length * clamp((t - T0) / (T1 - T0))) : 0, blink = (clock * 1.6 % 1) < .55;
  const sp = t < SEND ? 0 : Math.sin(Math.PI * seg(t, SEND, SEND + .3)), ub = eo(seg(t, SEND + .05, SEND + .55)), th = win(t, SEND + .5, TH, .25), am = eo(seg(t, TH, TH + .6));
  W(o.tx, 'text', P.slice(0, n)); W(o.ph, 'opacity', f3(n ? 0 : (t > SEND ? seg(t, SEND + .2, SEND + .5) : 1)));
  W(o.caret, 'opacity', t > T0 - .3 && t < SEND + .05 && (blink || (t > T0 && t < T1)) ? '1' : '0'); W(o.caret, 'display', n || (t > T0 - .3 && t < SEND) ? '' : 'none');
  W(o.send, '--on', f3((n ? 1 : 0) * (1 - seg(t, SEND + .2, SEND + .4)))); W(o.sendSvg, 'stroke', n ? 'var(--ink)' : '#8a90a2'); W(o.send, 'transform', `scale(${f3(1 - sp * .12)})`);
  W(o.ub, 'opacity', f3(ub)); W(o.ub, 'transform', `translateY(${((1 - ub) * 60).toFixed(1)}px)`);
  W(o.th, 'opacity', f3(th)); if (th > 0) W(o.ths, 'backgroundPosition', `${(100 - (clock * 60 % 200)).toFixed(1)}% 0`);
  W(o.am, 'opacity', f3(am)); W(o.am, 'clipPath', `inset(-10% ${((1 - am) * 100).toFixed(1)}% -10% 0)`);
}

/* ---------- scene 1: Assistant returns lab results, added to the H&P note ---------- */
const PROMPT = 'Show today’s CBC and BMP results';
const LABS = [['Hemoglobin', '10.2 g/dL', '12.0–15.5', 'Low'], ['WBC', '13.8 K/µL', '4.5–11.0', 'High'], ['Platelets', '245 K/µL', '150–400', ''], ['Sodium', '138 mmol/L', '135–145', ''], ['Potassium', '3.2 mmol/L', '3.5–5.1', 'Low']];
const ASST = { name: 'asst', dur: 10.65, /* was 15: fades out the moment the button turns to Added to H&P note (click 9.35 + .6), .7s fade */
  cam: { aim: [1330, 375], s: .96, ry: 0, rx: 38, rz: 13, px: 600, py: 525 },
  html: () => `<div class="as-ico">${SPARK}</div><div class="as-title">Assistant</div>` +
    `<div class="pcap"><b>Maria Lopez</b><span>Mar-14-1958</span><span>MRN 00482913</span><span class="age">68y F</span></div><div class="hdiv" style="top:170px"></div>` +
    `<div class="ubub">${PROMPT}</div><div class="think"><i class="av2">${SPARK}</i><span>Pulling today’s results…</span></div>` +
    `<div class="amsg"><i class="av2">${SPARK}</i><p>Here are Maria’s results from this morning. Three values are outside the reference range.</p></div>` +
    `<div class="lab"><div class="lt">CBC and BMP<span>Collected Dec-10-2026 06:40a</span></div><div class="lr lh"><span>Test</span><span>Result</span><span>Range</span><span>Flag</span></div>` +
    LABS.map(([n, v, r, f]) => `<div class="lr"><span>${n}</span><span>${v}</span><span class="rg">${r}</span>${f ? `<span class="fl">${f}</span>` : '<span></span>'}</div>`).join('') + `</div>` +
    `<div class="conf">Inserted under Results in the H&amp;P note</div>` + INPUT,
  key: () => KEYBTN('abw', '', '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M12 10v6"/></svg>Add results to H&amp;P note', 'Added to H&amp;P note'),
  bind: () => Object.assign(chatRefs(), { lab: ui.querySelector('.lab'), rows: [...ui.querySelectorAll('.lr:not(.lh)')], conf: ui.querySelector('.conf'), btn: $('abw') }),
  render(o, t, clock) {
    const CLICK = 9.35, lab = eo(seg(t, 5.4, 6.2)), btn = eo(seg(t, 6.6, 7.3)), hov = win(t, 8.8, 10.2, .3), pr = pulse(t, CLICK);
    const done = eo(seg(t, CLICK + .2, CLICK + .6)), cf = eo(seg(t, CLICK + .6, CLICK + 1.2));
    chat(o, t, clock, PROMPT, .8, 3.0, 3.3, 5.0);
    W(o.lab, 'opacity', f3(lab)); W(o.lab, 'transform', `translateY(${((1 - lab) * 24).toFixed(1)}px)`);
    o.rows.forEach((r, i) => { const k = eo(seg(t, 5.8 + i * .12, 6.2 + i * .12)); W(r, 'opacity', f3(k)); W(r, 'transform', `translateY(${((1 - k) * 10).toFixed(1)}px)`); });
    W(o.conf, 'opacity', f3(cf)); W(o.conf, 'transform', `translateX(${((1 - cf) * -12).toFixed(1)}px)`);
    keyZ(); raise(o.btn, btn, hov, pr, done, .3 * (1 - done * .85), true);
    placeCursor(pathAt([[7.2, 1250, 1080], [8.7, 380, 837], [9.1, 344, 824], [10.0, 348, 828], [11.4, 900, 1090]], t), win(t, 7.2, 11.6, .4), 1 - pr * .12);
  } };

/* ---------- scene 2: Claims. A denied claim is opened, the Assistant fixes and resubmits it ---------- */
const CL_ROWS = [['C-18272', '$7,842.63'], ['C-56856', '$18,967.41'], ['C-736211', '$52,384.77'], ['C-98362', '$5,276.84'], ['C-562119', '$8,967.41'], ['C-56888', '$12,822.00'], ['C-52561', '$7,299.20']];
const OP0 = [1, 1, .44, .38, .32, .2, .11], CTOP = 170, RH = 96, CX = [84, 420, 800];
const GLOW = { d: 'linear-gradient(90deg,transparent 30%,color-mix(in srgb,var(--critical) 15%,transparent) 80%,color-mix(in srgb,var(--critical) 6%,transparent))',
  w: 'linear-gradient(90deg,color-mix(in srgb,var(--a-cyan) 13%,transparent),color-mix(in srgb,var(--a-lav) 16%,transparent) 55%,color-mix(in srgb,var(--a-pink) 8%,transparent))',
  s: 'linear-gradient(90deg,color-mix(in srgb,var(--a-cyan) 10%,transparent),color-mix(in srgb,var(--success) 15%,transparent) 55%,transparent 95%)' };
const ACC = { d: 'linear-gradient(var(--a-pink),var(--critical))', w: 'linear-gradient(var(--a-cyan),var(--a-lav),var(--a-pink))', s: 'linear-gradient(var(--a-cyan),var(--success))' };
const CLAIMS = { name: 'claims', dur: 11.25, /* was 12.4 (16 before that): fades out the moment the Submitted tag is revealed; the check draws in during the fade */
  cam: { aim: [1370, 250], s: .7, ry: -10, rx: 30, rz: -5, px: 620, py: 360 },
  html: () => `<div class="hd" style="left:${CX[0]}px">Claims</div><div class="hd" style="left:${CX[1]}px">Billed</div><div class="hd" style="left:${CX[2]}px">Status</div><div class="hdiv" style="top:162px"></div>` +
    CL_ROWS.map(([id, amt], i) => `<div class="row"><i class="glow"></i><i class="acc"></i><span class="c" style="left:${CX[0]}px">${id}</span><span class="c" style="left:${CX[1]}px">${amt}</span>` +
      `<span class="c st">${i === 1 ? '<i class="tagbg"></i><span class="skel"><i></i></span><span class="w-den">Denied</span><span class="pill">Working</span><span class="pill">Submitted</span><i class="tagsh"></i><i class="tagx">' + '<b></b>'.repeat(7) + '</i>' : ''}</span>${i === 1 ? '' : `<span class="pill" style="left:${CX[2]}px">Paid</span>`}<i class="div"></i></div>`).join('') +
    ['Identifying Issues', 'Fixing Issues', 'Resubmitting Claim', 'Revised Claim Submitted'].map(s => `<div class="cap">${s}</div>`).join('') +
    `<svg id="beat" viewBox="0 0 160 70"><defs><linearGradient id="bgC" x1="0" x2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".5" stop-color="#C09EFE"/><stop offset="1" stop-color="#FB94C7"/></linearGradient></defs><path d="M0 35H52L62 12L78 60L92 22L100 35H160" fill="none" stroke="rgba(30,38,54,.10)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path id="beatP" d="M0 35H52L62 12L78 60L92 22L100 35H160" fill="none" stroke="url(#bgC)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" pathLength="300" stroke-dasharray="120 300"/></svg>` +
    `<svg id="chk" viewBox="0 0 70 70"><defs><linearGradient id="cgC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset="1" stop-color="#2f9e6e"/></linearGradient></defs><circle id="chkC" cx="35" cy="35" r="27" fill="none" stroke="url(#cgC)" stroke-width="3.5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 35 35)"/><path id="chkP" d="M24 36l8 8 15-17" fill="none" stroke="#2f9e6e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>`,
  key: () => `<div class="row" id="krow"><span class="c st" id="kst"></span></div>`,
  bind() { const rows = [...ui.querySelectorAll('.row')], parts = [...rows[1].querySelectorAll('.st>*')], [tag, , den, , , sh, tx] = parts;
    $('kst').append(sh, tx, tag, den); /* the Denied key lives in the raised key layer so it never z-fights the face */
    const size = () => $('kst').style.setProperty('--pw', (Math.ceil(den.scrollWidth) + 48) + 'px'); size(); if (document.fonts) document.fonts.ready.then(size);
    return { rows, parts, caps: [...ui.querySelectorAll('.cap')], krow: $('krow'), gl: rows[1].querySelector('.glow'), ac: rows[1].querySelector('.acc'), beat: $('beat'), beatP: $('beatP'), chk: $('chk'), chkC: $('chkC'), chkP: $('chkP') }; },
  render(o, t) {
    t = t < 2.6 ? t : t + 3.6; /* Denied shows for about a second, then the Assistant moves straight into fixing it */
    const a = ease(seg(t, 6.6, 7.6)), b = ease(seg(t, 7.6, 8.7)), lift = Math.sin(Math.PI * seg(t, 7.5, 8.8)) * 80, dip = Math.sin(Math.PI * seg(t, 7.6, 8.7)), CLICK = 5.2;
    const press = 0, _wasPress = t < CLICK + .2 ? eo(seg(t, CLICK - .04, CLICK + .05)) : 1 - eo(seg(t, CLICK + .2, CLICK + .5)) - Math.sin(Math.PI * seg(t, CLICK + .4, CLICK + .62)) * .12;
    keyZ();
    o.rows.forEach((row, i) => { let y = CTOP + i * RH - RH * a, op = OP0[i], z = 0;
      if (i === 0) op *= 1 - a;
      if (i === 1) { y += 2 * RH * b; z = lift - press * 4; }
      if (i === 2 || i === 3) { y -= RH * b; op = lerp(op, i === 2 ? .4 : .34, b) * (1 - dip * .6); }
      if (i >= 4) { y -= RH * b; op *= 1 - b; }
      W(row, 'transform', `translate3d(0,${y.toFixed(1)}px,${z.toFixed(2)}px)`); W(row, 'opacity', f3(op));
      if (i === 1) W(o.krow, 'transform', `translate3d(0,${y.toFixed(1)}px,0)`); });
    const [tag, sk, den, wk, sub, sh, tx] = o.parts, th2 = 0 /* no click: the Denied tag no longer lifts for a cursor */, pr = clamp(press), H = 10 * eo(th2), z = H - press * (H + 3), hz = Math.max(0, z);
    W(tag, '--p', f3(pr)); W(tag, 'transform', `translateY(-50%) translateZ(${z.toFixed(2)}px) scale(${(1 - pr * .02).toFixed(4)})`);
    W(den, 'transform', `translateY(-50%) translateZ(${(z + .6).toFixed(2)}px) scale(${(1 - press * .05).toFixed(4)})`);
    W(sh, 'opacity', f3(th2 * clamp(hz / 10) * .32)); W(sh, 'filter', `blur(${(3 + hz * .9).toFixed(1)}px)`); W(sh, 'transform', `translateY(-50%) translate(${(hz * .25).toFixed(2)}px,${(hz * .7).toFixed(2)}px) translateZ(.3px) scale(${(.96 + hz * .004).toFixed(4)})`);
    W(tx, 'opacity', f3(th2)); [...tx.children].forEach((bb, j) => { W(bb, 'transform', `translateZ(${(z * (j + 1) / (tx.children.length + 1)).toFixed(2)}px)`); W(bb, 'opacity', f3(clamp(Math.abs(z) / 3) * (z < 0 ? .9 : .7))); });
    W(sk, 'opacity', f3(1 - seg(t, 1.5, 1.8))); if (t < 1.9) W(sk.firstChild, 'left', (-60 + ((t * 170) % 180)).toFixed(0) + 'px');
    const reveal = (el, a0, a1) => { const k = eo(seg(t, a0, a0 + .45)); W(el, 'opacity', f3(Math.min(seg(t, a0, a0 + .12), 1 - seg(t, a1, a1 + .2)))); W(el, 'clipPath', `inset(-20% ${(100 - k * 100).toFixed(1)}% -20% 0)`); };
    reveal(den, 1.6, 10.1); reveal(wk, 10.3, 13.5); reveal(sub, 13.7, 99);
    W(tag, 'opacity', den.__w.opacity); W(tag, 'clipPath', seg(t, 1.6, 2.05) >= 1 ? 'none' : den.__w.clipPath);
    const kD = win(t, 1.6, 10.3, .5), kW = win(t, 10.2, 13.8, .5), kS = seg(t, 13.6, 14.2), kind = kS > 0 ? 's' : kW > 0 && t > 10.2 ? 'w' : 'd', k = kind === 's' ? kS : kind === 'w' ? kW : kD;
    W(o.gl, 'background', GLOW[kind]); W(o.gl, 'opacity', f3(k)); W(o.ac, 'background', ACC[kind]); W(o.ac, 'opacity', f3(k));
    [[8.5, 10.2], [10.2, 12.2], [12.2, 13.6], [13.6, 99]].forEach(([s0, s1], i) => { const cp = o.caps[i], k2 = eo(seg(t, s0, s0 + .5));
      W(cp, 'opacity', f3(Math.min(seg(t, s0, s0 + .25), 1 - seg(t, s1 - .25, s1)))); W(cp, 'clipPath', `inset(-20% ${((1 - k2) * 50).toFixed(1)}% -20% ${((1 - k2) * 50).toFixed(1)}%)`); W(cp, 'transform', `translateY(${((1 - k2) * 8).toFixed(1)}px)`); });
    const bo = win(t, 8.5, 13.7, .3); W(o.beat, 'opacity', f3(bo)); if (bo > 0) W(o.beatP, 'strokeDashoffset', (120 - ((t * 190) % 420)).toFixed(1));
    W(o.chk, 'opacity', f3(seg(t, 13.8, 14.1))); W(o.chkC, 'strokeDashoffset', (100 - 100 * eo(seg(t, 13.8, 14.6))).toFixed(1)); W(o.chkP, 'strokeDashoffset', (100 - 100 * eo(seg(t, 14.4, 14.9))).toFixed(1));
    placeCursor([0, 0], 0, 1); /* no-click: the Assistant opens, fixes and resubmits the denied claim on its own */
    if (0) placeCursor(pathAt([[3.0, 1260, 780], [4.5, 880, 330], [5.0, 862, 318], [5.6, 864, 320], [6.9, 1180, 700]], t), win(t, 3.0, 7.0, .4), 1 - pr * .12);
  } };

/* ---------- scene 3: Analytics. The Assistant draws average AR days (sample data) ---------- */
const PROMPTC = 'What’s our average AR days over the last 12 months?';
const MON = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'], YR = [2025, 2026, 2026, 2026, 2026, 2026, 2026, 2026, 2026, 2026, 2026, 2026];
const ARD = [52.4, 51.0, 50.3, 49.1, 47.8, 46.9, 46.1, 45.2, 44.6, 43.1, 41.8, 40.2], TGT = 45, PL = 46, PT = 10, PWc = 846, PHc = 272, YMIN = 36, YMAX = 56;
const cxp = i => PL + i * PWc / 11, cyp = v => PT + (YMAX - v) / (YMAX - YMIN) * PHc;
const LINE = ARD.map((v, i) => `${i ? 'L' : 'M'}${cxp(i).toFixed(1)} ${cyp(v).toFixed(1)}`).join('');
const CX0 = 180, CY0 = 530;
const CHART = { name: 'chart', dur: 11.5, /* was 14: fades out once the hover reaches the latest month (10.8) */
  cam: { aim: [1450, 330], s: .86, ry: -22, rx: 18, rz: 5, px: 640, py: 560 },
  html: () => `<div class="as-ico">${SPARK}</div><div class="as-title">Assistant</div><div class="ctx"><i></i><b>Revenue</b><span>All facilities</span></div><div class="hdiv" style="top:170px"></div>` +
    `<div class="ubub">${PROMPTC}</div><div class="think"><i class="av2">${SPARK}</i><span>Calculating AR days by month…</span></div>` +
    `<div class="amsg"><i class="av2">${SPARK}</i><p>Average AR days fell from 52.4 to 40.2 over the last 12 months, and have been under the 45-day target since August.</p></div>` +
    `<div class="chart"><div class="ct">Average AR days by month</div><div class="cs">Dec-2025 to Nov-2026 · Sample data</div><div class="chv"><span class="hv">40.2</span><small>days</small></div><div class="dl">12.2 fewer than Dec-2025</div>` +
    `<svg class="plot" viewBox="0 0 906 322"><defs><linearGradient id="lgC" x1="0" x2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".55" stop-color="#8a7cf6"/><stop offset="1" stop-color="#C09EFE"/></linearGradient><linearGradient id="laC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C09EFE" stop-opacity=".22"/><stop offset="1" stop-color="#64D8EA" stop-opacity="0"/></linearGradient></defs>` +
    [40, 45, 50, 55].map(v => `<line class="gl" x1="${PL}" x2="${PL + PWc}" y1="${cyp(v)}" y2="${cyp(v)}"/><text x="${PL - 12}" y="${cyp(v) + 5}" text-anchor="end">${v}</text>`).join('') +
    `<line class="tg" x1="${PL}" x2="${PL + PWc}" y1="${cyp(TGT)}" y2="${cyp(TGT)}"/><text x="${PL + 8}" y="${cyp(TGT) - 10}">Target 45 days</text>` +
    MON.map((m, i) => `<text x="${cxp(i)}" y="${PT + PHc + 30}" text-anchor="middle">${m}</text>`).join('') +
    `<path class="area" d="${LINE}L${cxp(11)} ${PT + PHc}L${cxp(0)} ${PT + PHc}Z" fill="url(#laC)"/><line class="xh" x1="0" x2="0" y1="${PT}" y2="${PT + PHc}" opacity="0"/>` +
    `<path class="ln" d="${LINE}" stroke="url(#lgC)" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>` +
    ARD.map((v, i) => `<circle class="pt" cx="${cxp(i)}" cy="${cyp(v)}" r="5" stroke="${i < 6 ? '#7fb8f0' : '#9d8cf8'}" opacity="0"/>`).join('') +
    `<circle class="hp" r="8" fill="#8a7cf6" stroke="#fff" stroke-width="3" opacity="0"/></svg><div class="ctip"><b></b><span></span></div></div>` + INPUT,
  key: () => '',
  bind: () => { const q = s => ui.querySelector(s); return Object.assign(chatRefs(), { card: q('.chart'), ln: q('.ln'), area: q('.area'), pts: [...ui.querySelectorAll('.pt')], hv: q('.hv'), dl: q('.dl'), xh: q('.xh'), hp: q('.hp'), tip: q('.ctip'), tipB: q('.ctip b'), tipS: q('.ctip span') }); },
  render(o, t, clock) {
    chat(o, t, clock, PROMPTC, .8, 3.2, 3.5, 5.2);
    const card = eo(seg(t, 5.6, 6.4)), dr = ease(seg(t, 6.3, 8.0));
    const p = pathAt([[8.0, 1250, 1090], [8.9, CX0 + cxp(6), CY0 + cyp(ARD[6]) + 40], [10.8, CX0 + cxp(11), CY0 + cyp(ARD[11]) + 40], [12.2, CX0 + cxp(11) + 2, CY0 + cyp(ARD[11]) + 42]], t);
    const hov = win(t, 8.8, 12.9, .25), hi = clamp(Math.round((p[0] - CX0 - PL) / (PWc / 11)), 0, 11);
    W(o.card, 'opacity', f3(card)); W(o.card, 'transform', `translateY(${((1 - card) * 24).toFixed(1)}px)`);
    W(o.ln, 'strokeDashoffset', (100 - dr * 100).toFixed(2)); W(o.area, 'clipPath', `inset(0 ${((1 - dr) * 100).toFixed(1)}% 0 0)`);
    o.pts.forEach((c, i) => W(c, 'opacity', dr * 11 >= i - .01 ? '1' : '0'));
    W(o.hv, 'text', lerp(ARD[0], ARD[11], dr).toFixed(1)); W(o.dl, 'opacity', f3(seg(t, 7.6, 8.1)));
    W(o.xh, '@x1', cxp(hi)); W(o.xh, '@x2', cxp(hi)); W(o.xh, '@opacity', f3(hov));
    W(o.hp, '@cx', cxp(hi)); W(o.hp, '@cy', cyp(ARD[hi])); W(o.hp, '@opacity', f3(hov));
    W(o.tipB, 'text', ARD[hi].toFixed(1) + ' days'); W(o.tipS, 'text', `${MON[hi]}-${YR[hi]}`);
    W(o.tip, 'transform', hi >= 10 ? 'translate(calc(-100% + 28px),-100%)' : 'translate(-50%,-100%)'); W(o.tip, 'opacity', f3(hov)); W(o.tip, 'left', (30 + cxp(hi)) + 'px'); W(o.tip, 'top', (118 + cyp(ARD[hi]) - 18) + 'px');
    placeCursor(p, win(t, 8.0, 13.0, .4), 1);
  } };

/* ---------- scene 4: discharge med rec. The Assistant checks each medication, the user resolves the flagged one ---------- */
const MEDS = [['Lisinopril 10 mg', 'Once daily'], ['Metformin 500 mg', 'Twice daily'], ['Atorvastatin 40 mg', 'Nightly'], ['Aspirin 81 mg', 'Once daily'], ['Furosemide 20 mg', 'Once daily'], ['Pantoprazole 40 mg', 'Before breakfast']];
const MI = 2, MT = 256, MRH = 92, MX = [84, 430, 690, 974];
const OPT0 = ['Allopurinol 100 mg tablet', 'Amlodipine 5 mg tablet', 'Atenolol 25 mg tablet', 'Atorvastatin 40 mg tablet', 'Azithromycin 250 mg tablet'];
const OPT1 = ['Atorvastatin 10 mg tablet', 'Atorvastatin 20 mg tablet', 'Atorvastatin 40 mg tablet', 'Atorvastatin 80 mg tablet'], OPICK = 2, QUERY = 'ator';
const FY = MT + MI * MRH + 46, OY = MT + MI * MRH + 82, CLM = [7.35, 9.95, 11.95];
const MR = { name: 'mr', dur: 13.25, /* was 16: fades out the moment Done turns to Reconciled (click 11.95 + .6) */
  cam: { aim: [1290, 360], s: .9, ry: 0, rx: 46, rz: 21, px: 660, py: 500 },
  html: () => `<div class="mr-ico"><svg viewBox="0 0 24 24"><rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M12 7.3v9.4" transform="rotate(-35 12 12)"/></svg></div><div class="mr-title">Discharge med rec</div>` +
    `<div class="mr-stat"><i class="av3">${SPARK}</i><span class="s1">Assistant is checking each medication…</span><span class="s2">5 of 6 matched · 1 needs review</span><span class="s3">All 6 matched</span><span class="s4">Reconciled · ready for discharge</span></div>` +
    `<div class="pcap"><b>Daniel Okoro</b><span>Jul-02-1961</span><span>MRN 00519274</span><span class="age">65y M</span></div><div class="hdiv" style="top:186px"></div>` +
    `<div class="hd" style="top:214px;left:${MX[0]}px">Home medication</div><div class="hd" style="top:214px;left:${MX[1]}px">Dose and frequency</div><div class="hd" style="top:214px;left:${MX[2]}px">Discharge order</div><div class="hd" style="top:214px;left:${MX[3]}px">Status</div><div class="hdiv" style="top:250px"></div>` +
    MEDS.map(([m, f], i) => `<div class="row mrow" style="top:${MT + i * MRH}px;height:${MRH}px"><i class="glow"></i><i class="scan"></i><span class="c" style="left:${MX[0]}px;font-size:27px">${m}</span><span class="c" style="left:${MX[1]}px;font-size:24px;color:#5b6075">${f}</span>` +
      (i === MI ? `<span class="fld" style="left:${MX[2]}px"><span class="fph">Select medication</span><span class="ftx"></span><i class="caret"></i><i class="chev"><svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></i></span>` : `<span class="c" style="left:${MX[2]}px;font-size:24px">Continue</span>`) +
      `<i class="okc" style="left:${MX[3] + 6}px"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-8.8" pathLength="100"/></svg></i>${i === MI ? `<span class="warn" style="left:${MX[3]}px">Needs match</span>` : ''}${i < MEDS.length - 1 ? `<i class="div" style="top:${MRH}px"></i>` : ''}</div>`).join('') +
    `<div class="mr-sum">6 home medications</div><div class="conf mr-conf">Saved to the discharge medication list</div>`,
  key: () => `<div class="pop" id="pop"><i class="popsh"></i><div class="popb">${OPT0.map(o => `<div class="opt o0">${o}</div>`).join('')}${OPT1.map(o => `<div class="opt o1">${o.replace(/^Ator/, '<b>Ator</b>')}</div>`).join('')}</div></div>` +
    KEYBTN('dbw', 'left:936px;top:838px;width:180px', 'Done', 'Reconciled'),
  bind: () => { const rows = [...ui.querySelectorAll('.mrow')], q = s => ui.querySelector(s), pop = $('pop');
    return { rows, scans: rows.map(r => r.querySelector('.scan')), oks: rows.map(r => r.querySelector('.okc')), warn: q('.warn'), fld: q('.fld'), fph: q('.fph'), ftx: q('.ftx'), caret: q('.fld .caret'), glow: rows[MI].querySelector('.glow'),
      s: [q('.s1'), q('.s2'), q('.s3'), q('.s4')], conf: q('.mr-conf'), pop, popsh: pop.firstChild, popb: pop.querySelector('.popb'), o0: [...pop.querySelectorAll('.o0')], o1: [...pop.querySelectorAll('.o1')], btn: $('dbw') }; },
  render(o, t, clock) {
    const tc = i => 1.2 + i * .65, open = eo(seg(t, CLM[0] + .08, CLM[0] + .4)) * (1 - eo(seg(t, CLM[1] + .1, CLM[1] + .4)));
    const typed = Math.round(QUERY.length * clamp((t - 7.9) / .9)), filt = eo(seg(t, 8.1, 8.6)), picked = t > CLM[1] + .1;
    const focus = win(t, CLM[0], CLM[1] + .25, .15), hovO = win(t, 9.5, CLM[1] + .1, .15), ok2 = eo(seg(t, CLM[1] + .3, CLM[1] + .7));
    const prD = pulse(t, CLM[2]), prAny = Math.max(pulse(t, CLM[0]), pulse(t, CLM[1]), prD), SW = [[.8, 4.8], [4.8, 10.4], [10.4, 12.2], [12.25, 99]];
    o.rows.forEach((r, i) => { const k = seg(t, tc(i) - .55, tc(i) + .05), so = win(t, tc(i) - .55, tc(i) + .15, .15);
      W(o.scans[i], 'opacity', f3(so)); if (so > 0) W(o.scans[i], 'backgroundPosition', `${(100 - k * 100).toFixed(1)}% 0`);
      const kc = i === MI ? ok2 : eo(seg(t, tc(i), tc(i) + .35)); W(o.oks[i], 'opacity', f3(kc)); W(o.oks[i], '--k', f3(kc)); W(o.oks[i], 'transform', `scale(${(.7 + .3 * kc).toFixed(3)})`); });
    const w = eo(seg(t, tc(MI), tc(MI) + .35)) * (1 - ok2); W(o.warn, 'opacity', f3(w)); W(o.warn, 'transform', `scale(${(.85 + .15 * Math.min(1, w * 1.5)).toFixed(3)})`);
    W(o.glow, 'background', 'linear-gradient(90deg,color-mix(in srgb,var(--a-peach) 28%,transparent),color-mix(in srgb,var(--a-pink) 10%,transparent) 60%,transparent)'); W(o.glow, 'opacity', f3(w * .9));
    W(o.fld, '--f', f3(focus)); W(o.fld, '--w', f3(w * (1 - focus)));
    const txt = picked ? OPT1[OPICK].replace(' tablet', '') : t > 7.9 ? QUERY.slice(0, typed) : ''; W(o.ftx, 'text', txt);
    W(o.fph, 'opacity', txt ? '0' : '1'); W(o.fph, 'text', focus > .5 && !picked ? 'Search medications' : 'Select medication');
    W(o.caret, 'display', focus > .5 && !picked ? '' : 'none'); W(o.caret, 'opacity', (clock * 1.6 % 1) < .55 || (t > 7.9 && t < 8.9) ? '1' : '0');
    o.s.forEach((el, i) => { const k = win(t, SW[i][0], SW[i][1], .25); W(el, 'opacity', f3(k)); W(el, 'transform', `translateY(${((1 - Math.min(1, k * 2)) * 8).toFixed(1)}px)`); });
    if (o.s[0].__w.opacity !== '0.000') W(o.s[0], 'backgroundPosition', `${(100 - (clock * 60 % 200)).toFixed(1)}% 0`);
    W(o.conf, 'opacity', f3(eo(seg(t, CLM[2] + .6, CLM[2] + 1.2))));
    keyZ();
    const pz = 18 * open; W(o.pop, 'opacity', f3(open)); W(o.pop, 'transform', `translateZ(${pz.toFixed(2)}px) translateY(${((1 - open) * -10).toFixed(1)}px)`);
    W(o.popsh, 'transform', `translateZ(${(-pz).toFixed(2)}px) translate(${(pz * .4).toFixed(1)}px,${(pz * 1.1).toFixed(1)}px)`); W(o.popsh, 'filter', `blur(${(6 + pz * .8).toFixed(1)}px)`);
    o.o0.forEach(e => { W(e, 'opacity', f3(1 - filt)); W(e, 'display', filt > .98 ? 'none' : ''); });
    o.o1.forEach((e, i) => { W(e, 'opacity', f3(filt)); W(e, 'display', filt < .02 ? 'none' : ''); e.classList.toggle('hl', i === OPICK && hovO > .5); });
    W(o.popb, 'height', (8 + 54 * (filt > .5 ? OPT1.length : OPT0.length) + 8) + 'px');
    const btn = eo(seg(t, 5.0, 5.6)), hovD = win(t, 11.4, 12.6, .3), done = eo(seg(t, CLM[2] + .2, CLM[2] + .6));
    raise(o.btn, btn, hovD, prD, done, .35, false);
    placeCursor(pathAt([[6.2, 1250, 1090], [7.1, 760, FY + 6], [9.0, 762, FY + 8], [9.7, 800, OY + 8 + OPICK * 54 + 30], [10.2, 802, OY + 8 + OPICK * 54 + 32], [11.5, 1010, 878], [12.3, 1012, 876], [13.6, 1250, 1100]], t), win(t, 6.2, 13.6, .4), 1 - prAny * .12);
  } };

/* look: unchanged from the glass page */
const SLAB_R = 42, MID_R = 14, PW = 1200, PH = 1050, CXP = 600, CYP = 525, LK = 1.4, FOV = 27;
function applyLook() {
  const c = S.colours;
  gx.style.setProperty('--ground', S.bg === '#fafafa' ? 'color-mix(in srgb,#fafafa,#faf9f6 calc(var(--warm,0) * 100%))' : S.bg); gx.style.setProperty('--rim', S.tileRim); gx.style.setProperty('--printSh', S.printSh);
  $('bgGrain').style.opacity = S.bgNoise * .6; $('noiseL').style.opacity = S.gNoise * .5;
  $('bgGrain').style.display = S.bgNoise ? '' : 'none'; $('noiseL').style.display = S.gNoise ? '' : 'none'; $('gbg').style.display = 'none';
  const hz = S.haze;
  $('tintL').style.background = `linear-gradient(180deg,rgba(255,255,255,${.16 * S.light * hz}),rgba(255,255,255,0) 18%,rgba(255,255,255,0) 86%,rgba(255,255,255,${.08 * S.light * hz})),${rgba(S.tint, S.tintAmt * .16 * hz)}`;
  panel.querySelector('.back').style.background = `linear-gradient(160deg,rgba(255,255,255,${(.10 * hz).toFixed(3)}),rgba(220,228,242,${(.06 * hz).toFixed(3)}))`;
  const fb = S.tileFrost; $('frostL').style.backdropFilter = $('frostL').style.webkitBackdropFilter = fb > 0 ? `blur(${fb}px)` : 'none';
  $('frostL').style.background = fb > 0 ? `rgba(255,255,255,${Math.min(.3, fb * .012)})` : 'none';
  const w = S.pv ? S.pvW * 4 : 0, pv = $('pvL');
  pv.style.display = S.pv ? '' : 'none'; pv.style.padding = w + 'px'; pv.style.opacity = Math.min(1, S.pvB / 5) * (.45 + S.pvB * .04) * Math.min(1, hz);
  pv.style.backdropFilter = pv.style.webkitBackdropFilter = 'none'; /* site: no backdrop blur. Behind the slab is plain ground, so it looked the same but re-blurred every frame as the camera moved */
  const bi = S.pv ? w : 14, br = Math.min(MID_R, SLAB_R - bi);
  Object.assign($('bevel').style, { inset: bi + 'px', borderRadius: br + 'px' });
  if (S.pv) { const iw = PW - 2 * w, ih = PH - 2 * w, rr = (x, y, W, H, r) => `M${x + r} ${y}h${W - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${H - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(W - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(H - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
    const m = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${PW}' height='${PH}'><path fill-rule='evenodd' d='${rr(0, 0, PW, PH, SLAB_R)}${rr(w, w, iw, ih, br)}'/></svg>`)}")`;
    Object.assign(pv.style, { padding: 0, webkitMask: `${m} 0 0/100% 100% no-repeat`, mask: `${m} 0 0/100% 100% no-repeat` }); }
  $('under').style.display = S.under ? '' : 'none'; $('spill').style.display = S.spill ? '' : 'none'; $('frostL').style.display = S.tileFrost ? '' : 'none';
  $('under').style.opacity = S.under * 1.1; $('under').style.background = `linear-gradient(120deg,${c[0]},${c[1]} 38%,${c[2]} 70%,${c[3]})`;
  $('spill').style.opacity = S.spill; $('spill').style.background = `conic-gradient(from 200deg,${c[0]},${c[1]},${c[2]},${c[3]},${c[0]})`;
  const on = S.lights.on, gl = [], gg = [], rf = [], fl = [], box = [1730, 1470, 3170, 2760]; /* floor coords; starts as the shadow's box */
  S.lights.L.forEach((o, i) => { const col = c[i], a = o.az * RAD, e = o.el * RAD, lit = on && o.on;
    const dx = Math.sin(a), dy = Math.cos(a), d = 420 * Math.cos(e);
    const px = CXP + (o.tx - dx * d) * LK, py = CYP + (o.tz - dy * d) * LK, rr = o.glowR * 2 * LK;
    if (lit && o.floor > 0) { const fo = clamp(o.floor * 1.1), r0 = rr / 2, fx = px + 1800, fy = py + 1500;
      fl.push([fx, fy, r0, `${rgba(col, .9 * fo)} 0px,${rgba(col, .35 * fo)} ${(.35 * r0).toFixed(0)}px,${rgba(col, 0)} ${(.7 * r0).toFixed(0)}px`]);
      box[0] = Math.min(box[0], fx - .7 * r0); box[1] = Math.min(box[1], fy - .7 * r0); box[2] = Math.max(box[2], fx + .7 * r0); box[3] = Math.max(box[3], fy + .7 * r0); }
    if (!lit) return;
    const th = Math.atan2(dx, -dy) / RAD, bw = o.beam * 1.4;
    /* the pink light (3rd) catches the rim as the Lunar spectrum (peach, pink, lavender, cyan) at half strength, not a solid pink */
    const cone = (w, a) => i === 2
      ? `conic-gradient(from ${th - w}deg at 50% 50%,${rgba('#FFDCB1', 0)} 0deg,${rgba('#FFDCB1', a * .5)} ${w * .45}deg,${rgba('#FB94C7', a * .45)} ${w * .85}deg,${rgba('#C09EFE', a * .45)} ${w * 1.25}deg,${rgba('#64D8EA', a * .4)} ${w * 1.6}deg,${rgba('#64D8EA', 0)} ${2 * w}deg,transparent ${2 * w}deg)`
      : `conic-gradient(from ${th - w}deg at 50% 50%,${rgba(col, 0)} 0deg,${rgba(col, a)} ${w}deg,${rgba(col, 0)} ${2 * w}deg,transparent ${2 * w}deg)`;
    gl.push(cone(bw, o.glint / 4)); gg.push(cone(bw * 3, o.gglow * .55));
    const fx = 50 + dx * 46, fy = 50 + dy * 46;
    rf.push(`radial-gradient(${34 * o.size}% ${28 * o.size}% at ${fx}% ${fy}%,${rgba(col, o.refl * .07 * (.4 + Math.sin(e) * .6))},transparent 70%)`); });
  { const [x0, y0, x1, y1] = box.map(Math.round), lift = S.tileLift, fp = $('floorP');
    const shadow = `radial-gradient(720px 645px at ${2450 - x0}px ${2115 - y0}px,rgba(28,36,54,${(.13 * lift).toFixed(3)}) 62%,rgba(28,36,54,${(.05 * lift).toFixed(3)}) 82%,rgba(28,36,54,0) 100%)`;
    Object.assign(fp.style, { left: x0 + 'px', top: y0 + 'px', width: (x1 - x0) + 'px', height: (y1 - y0) + 'px',
      background: [shadow].concat(fl.map(([fx, fy, r0, st]) => `radial-gradient(circle ${(.7 * r0).toFixed(0)}px at ${(fx - x0).toFixed(0)}px ${(fy - y0).toFixed(0)}px,${st})`)).join(',') }); }
  $('glintL').style.background = gl.join(',') || 'none'; $('ggL').style.background = gg.join(',') || 'none'; $('reflL').style.background = rf.join(',') || 'none';
  $('world').style.perspective = (540 / Math.tan(FOV / 2 * RAD)) + 'px';
  const th = S.thick, T = (NE + 1) * th, round = S.edge === 'round', Rr = round ? S.round * T * .75 : 0;
  panel.querySelectorAll('.edge').forEach(e => { const i = +e.dataset.e, h = i / (NR + 1), z = h * T, u = 2 * h - 1;
    const k = Math.sqrt(Math.max(0, 1 - u * u)), ext = Rr * k; let col;
    if (!round) col = i < 7 ? 'rgba(120,132,156,.38)' : 'rgba(196,206,224,.55)';
    else { const lit = clamp(.5 + .5 * u), spec = Math.exp(-Math.pow((u - .62) / .16, 2));
      const r = Math.round(lerp(128, 236, lit) + spec * 19), g = Math.round(lerp(140, 241, lit) + spec * 14), b = Math.round(lerp(164, 250, lit) + spec * 5);
      col = `rgba(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)},${(lerp(.34, .62, lit) + spec * .3).toFixed(3)})`; }
    Object.assign(e.style, { transform: `translateZ(${z}px)`, inset: (-ext) + 'px', borderRadius: (SLAB_R + ext) + 'px', borderColor: `color-mix(in srgb,${col},rgba(178,198,196,.3) calc(var(--blue,0) * 75%))` /* on scroll the stacked rings fade toward a faint natural glass colour so the side reads as one thickness, not drawn lines */, borderWidth: round ? '2px' : '1.5px' }); });
  panel.querySelectorAll('.gedge').forEach(e => { const i = +e.dataset.g, h = .5, z = h * T, u = 2 * h - 1, ext = Rr * Math.sqrt(Math.max(0, 1 - u * u)), lit = clamp(.5 + .5 * u), sp2 = Math.exp(-Math.pow((u - .62) / .16, 2));
    Object.assign(e.style, { transform: `translateZ(${z}px)`, inset: (-ext) + 'px', borderRadius: (SLAB_R + ext) + 'px', borderWidth: '2px',
      borderColor: `rgba(${Math.min(255, Math.round(lerp(128, 236, lit) + sp2 * 19))},${Math.min(255, Math.round(lerp(140, 241, lit) + sp2 * 14))},${Math.min(255, Math.round(lerp(164, 250, lit) + sp2 * 5))},${(lerp(.34, .62, lit) + sp2 * .3).toFixed(3)})` }); });
  panel.querySelectorAll('.ghost .gface').forEach(f => f.style.transform = `translateZ(${T}px)`); if ($('hplan')) $('hplan').style.transform = `translateZ(${T + 1}px)`;
  $('face').style.transform = `translateZ(${T}px)`;
  gx.style.setProperty('--rimHard', round ? 1 - S.round * .55 : 1);
}

/* ---------- rotation: each scene plays, fades to the ground, and the next one is built in its place at a new crop and angle ----------
   Only one scene exists at a time (the last one's DOM is removed), so memory stays at one scene's worth.
   The 3D camera only changes while the hero is fully faded, so its one-off re-render is never seen.
   The slow drift is a 2D pan and turn of the finished picture, which the GPU moves without redrawing. */
const ORDER = [MR, CHART, ASST, CLAIMS]; /* Med rec opens: a full table from the first frame */
let si = 0, sc = ASST, refs = null, camSet = '';
const camT = c => `translate3d(${c.aim[0]}px,${c.aim[1]}px,0) scale(${c.s}) rotateY(${c.ry}deg) rotateX(${c.rx}deg) rotateZ(${c.rz}deg) translate3d(${-c.px}px,${-c.py}px,0)`;
const phoneCam = c => ({ aim: [960, 400], s: .62, ry: 0, rx: 28, rz: -6, px: c.px, py: c.py });   /* phones: top of the hero, above the text */
function show(i) { si = (i + ORDER.length) % ORDER.length; sc = ORDER[si]; ui.innerHTML = sc.html(); key.innerHTML = sc.key(); refs = sc.bind(); camSet = ''; }
const drift = c => { const u = c * 2 * Math.PI / 48; return { x: 56 * Math.sin(u * .6), y: 24 * Math.sin(u * .9 + .5), r: 1.8 * Math.sin(u * .7 + 1), z: 1.02 + .02 * Math.sin(u * .5 + 2) }; }; /* wider left/right pan (was 34, before that 26), turn 1.8, rise 24, plus a slow 0 to 4% zoom breathing in and out */
/* ---------- scroll: the sheet turns into stacked glass layers beside the thesis ----------
   sp runs 0 (top of page) to 1 (thesis centred in the viewport). The UI fades out over the first third, the camera blends to an
   isometric view of the stack and the two layers beneath separate out. After that the glass scrolls away with the thesis and switches off. */
/* hospital floor plan for the second layer: departments from the Glass Layers (Hospital) page, drawn as thin grey lines (panel coords 1200 x 1050) */
const HPLAN = (() => { /* hospital floor plan, ported from Glass Layers (Hospital): same zones and drawing, emitted once as one SVG */
  const B = 840, M = 40, CELL = 230, COR = 35, cx = i => M + i * (CELL + COR), K = 1.9, o = [];
  let lw = 1, dash = '', tf = '';
  const n = v => Math.round(v * 10) / 10, st = () => ` stroke-width="${n(lw * K)}"${dash ? ` stroke-dasharray="${dash}"` : ''}`;
  const rr = (x, y, w, h, r) => o.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(Math.min(r, w / 2, h / 2))}"${st()}/>`);
  const line = p => o.push(`<path d="M${p.map(q => n(q[0]) + ' ' + n(q[1])).join('L')}"${st()}/>`);
  const circ = (x, y, r) => o.push(`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}"${st()}/>`);
  const D = d => { dash = d ? d.join(' ') : '' };
  const GL = { care: 'M10.5 10.4H.4V14.3H6.8C11 14.3 14.4 10.9 14.4 6.7V0H10.5ZM14.4 14.3H24.8V10.4H18.1C13.9 10.4 10.5 13.8 10.5 18V24.7H14.4Z',
    console: 'M.4.4H24.4V8.1C24.4 9.3 23.4 10.2 22.3 10.2H20.4V4.6H.4ZM.4 10.2H20.4V18C20.4 19.1 19.4 20.1 18.3 20.1H16.3V14.5H.4ZM.4 20.1H16.3V24.3H.4Z',
    agent: 'M4.4 2.5L6.6.3L12.3 5.7L17.8.3L20.2 2.6L16.4 6.4A5.8 5.8 0 0 1 8.3 6.6ZM2.5 4.4L.3 6.6L5.7 12.3L.3 17.8L2.6 20.2L6.4 16.4A5.8 5.8 0 0 0 6.6 8.3ZM22.3 4.4L24.4 6.6L18.9 12.3L24.4 17.8L22.1 20.2L18.3 16.4A5.8 5.8 0 0 1 18.1 8.3ZM4.4 22.1L6.6 24.3L12.3 18.9L17.8 24.3L20.2 22L16.4 18.3A5.8 5.8 0 0 0 8.3 18.1Z',
    revenue: 'M1.8 13.5C9.7 13.5 16.4 7.6 16.4.2H22.9V24.5H19.2V5.7C17.4 12.3 10.4 17.3 1.8 17.3ZM10.5 16.9L14.2 14.9V24.5H10.5ZM1.8 18.8C3.1 18.8 4.3 18.7 5.5 18.5V24.5H1.8Z' };
  const glyph = (k, x, y, s, w) => { const c = s / 24.7; o.push(`<path d="${GL[k]}" transform="translate(${n(x - s / 2)} ${n(y - s / 2)}) scale(${n(c * 100) / 100})" stroke-width="${n(w * K / c)}" stroke-linejoin="round"/>`) };
  const bed = (x, y, v) => { const w = v ? 20 : 42, h = v ? 42 : 20; lw = .642; rr(x, y, w, h, 4); lw = .498;
    if (v) { rr(x + 4, y + 3, 12, 6, 2.5); rr(x + 5, y + 12, 10, 24, 4) } else { rr(x + 3, y + 4, 6, 12, 2.5); rr(x + 12, y + 5, 24, 10, 4) }
    const mx = v ? x + w + 4 : x - 2, my = v ? y + 2 : y - 14; rr(mx, my, v ? 16 : 22, v ? 11 : 10, 2) };
  const DRAW = {
    ed(x, y) { for (let i = 0; i < 4; i++) { const bx = x + 18 + i * 52; lw = .444; D([3, 3]); line([[bx - 6, y + 46], [bx - 6, y + 126], [bx + 38, y + 126]]); D(); bed(bx + 4, y + 60, 1) }
      lw = .642; rr(x + 18, y + 150, 194, 58, 8); lw = .498; for (let i = 0; i < 3; i++) line([[x + 40 + i * 50, y + 170], [x + 60 + i * 50, y + 179], [x + 40 + i * 50, y + 188]]) },
    ct(x, y) { const a = x + 115, b = y + 120; lw = .99; circ(a, b, 46); lw = .594; circ(a, b, 30); lw = .642; rr(a - 90, b - 9, 180, 18, 6); lw = .498; rr(a - 70, b - 5, 40, 10, 4); circ(a - 76, b, 5);
      rr(x + 18, y + 190, 90, 24, 5); for (let i = 0; i < 3; i++) rr(x + 24 + i * 28, y + 194, 22, 12, 2) },
    or(x, y) { for (let i = 0; i < 2; i++) { const ox = x + 14 + i * 106, oy = y + 44; lw = .642; rr(ox, oy, 96, 170, 10); lw = .696; rr(ox + 38, oy + 50, 20, 70, 6); lw = .498; circ(ox + 48, oy + 62, 5);
      D([2, 3]); circ(ox + 48, oy + 80, 30); D(); [[0, -30], [26, 15], [-26, 15]].forEach(([dx, dy]) => circ(ox + 48 + dx, oy + 80 + dy, 7)); rr(ox + 10, oy + 136, 26, 20, 3) } },
    ward(x, y) { glyph('care', x + CELL - 34, y + 32, 32, .6); for (let i = 0; i < 4; i++) { bed(x + 16 + i * 54, y + 50, 1); bed(x + 16 + i * 54, y + 140, 1) } lw = .444; D([3, 3]); line([[x + 12, y + 122], [x + 218, y + 122]]); D() },
    hub(x, y) { const a = x + 115, b = y + 120; lw = 1.488; circ(a, b, 58);
      for (let i = 0; i < 6; i++) { const t = i / 6 * Math.PI * 2 + .3; lw = .498; o.push(`<g transform="translate(${n(a + Math.cos(t) * 49)} ${n(b + Math.sin(t) * 49)}) rotate(${n((t + Math.PI / 2) * 180 / Math.PI)})">`); rr(-8, -4, 16, 8, 2); o.push('</g>') }
      glyph('agent', a, b, 58, .7) },
    icu(x, y) { for (let i = 0; i < 3; i++) { const bx = x + 16 + i * 72; lw = .594; rr(bx - 6, y + 44, 64, 96, 8); bed(bx + 16, y + 70, 1); lw = .498; rr(bx + 42, y + 100, 12, 22, 3) }
      lw = .642; rr(x + 16, y + 162, 198, 46, 8); for (let i = 0; i < 5; i++) rr(x + 28 + i * 36, y + 172, 26, 14, 3) },
    /* bottom row redrawn to read as hospital at a glance: MRI suite, two patient rooms, admissions and waiting */
    mri(x, y) { glyph('console', x + 30, y + 30, 26, .6); const a = x + 105, b = y + 98;
      lw = .444; D([3, 4]); rr(a - 66, b - 64, 132, 150, 44); D(); /* field line around the magnet */
      lw = 1.2; rr(a - 46, b - 46, 92, 92, 20); lw = .8; circ(a, b, 30); lw = .498; D([2, 3]); circ(a, b, 21); D(); /* gantry and bore */
      lw = .696; rr(a - 13, b - 12, 26, 112, 6); lw = .498; rr(a - 8, b + 78, 16, 12, 4); line([[a - 13, b + 56], [a + 13, b + 56]]); /* table sliding into the bore, pillow, blanket */
      lw = .594; D([4, 3]); line([[x + 176, y + 16], [x + 176, y + 214]]); D(); /* control room window */
      lw = .642; rr(x + 186, y + 60, 30, 110, 6); lw = .498; for (let i = 0; i < 3; i++) rr(x + 192, y + 70 + i * 32, 18, 22, 3) },
    rooms(x, y) { for (let i = 0; i < 2; i++) { const ox = x + 8 + i * 109; lw = .642; rr(ox, y + 12, 105, 206, 8);
      lw = .8; rr(ox + 30, y + 34, 52, 104, 9); lw = 1; line([[ox + 32, y + 42], [ox + 80, y + 42]]); /* bed and headboard */
      lw = .594; rr(ox + 38, y + 50, 36, 18, 7); rr(ox + 34, y + 82, 44, 52, 6); lw = .444; line([[ox + 34, y + 92], [ox + 78, y + 92]]); /* pillow, blanket and fold */
      lw = .498; rr(ox + 86, y + 36, 14, 16, 3); circ(ox + 18, y + 44, 5); line([[ox + 10, y + 44], [ox + 26, y + 44]]); line([[ox + 18, y + 36], [ox + 18, y + 52]]); /* bedside table, IV pole */
      lw = .444; D([3, 3]); line([[ox + 10, y + 26], [ox + 10, y + 150], [ox + 96, y + 150]]); D(); /* curtain track */
      lw = .594; rr(ox + 62, y + 164, 26, 26, 7); lw = .498; rr(ox + 62, y + 164, 26, 8, 3); /* visitor chair */
      lw = .594; rr(ox + 8, y + 172, 40, 38, 5); lw = .498; rr(ox + 16, y + 182, 14, 18, 6); circ(ox + 39, y + 191, 5) } }, /* en-suite */
    adm(x, y) { glyph('revenue', x + CELL - 32, y + 30, 28, .6);
      lw = .9; o.push(`<path d="M${n(x + 34)} ${n(y + 52)}Q${n(x + 115)} ${n(y + 136)} ${n(x + 196)} ${n(y + 52)}"${st()}/>`); o.push(`<path d="M${n(x + 50)} ${n(y + 50)}Q${n(x + 115)} ${n(y + 114)} ${n(x + 180)} ${n(y + 50)}"${st()}/>`); /* curved front desk */
      lw = .498; [[80, 62], [115, 74], [150, 62]].forEach(([dx, dy]) => circ(x + dx, y + dy, 6)); /* staff seats */
      for (let r = 0; r < 3; r++) for (let j = 0; j < 6; j++) { const cxx = x + 30 + j * 28, cy = y + 128 + r * 28; lw = .498; rr(cxx, cy, 18, 16, 4); lw = .642; line([[cxx + 1, cy + 16], [cxx + 17, cy + 16]]) } /* waiting chairs */
      lw = .594; rr(x + 196, y + 132, 20, 64, 5); lw = .444; line([[x + 196, y + 148], [x + 216, y + 148]]); /* trolley */
      lw = .594; line([[x + 90, y + 228], [x + 90, y + 214], [x + 140, y + 214], [x + 140, y + 228]]) } };
  lw = .444; D([2, 6]); [0, 1].forEach(i => { const c = cx(i) + CELL + COR / 2; line([[c, M - 6], [c, B - M + 6]]); line([[M - 6, c], [B - M + 6, c]]) }); D();
  ['ed', 'ct', 'or', 'ward', 'hub', 'icu', 'mri', 'rooms', 'adm'].forEach((k, i) => { const x = cx(i % 3), y = cx(i / 3 | 0); lw = .894; rr(x, y, CELL, CELL, 14); DRAW[k](x, y) });
  lw = 1.086; rr(22, 22, B - 44, B - 44, 54); const e = cx(1) + CELL + COR / 2; lw = .696; line([[e - 22, B - 24], [e - 22, B - 6]]); line([[e + 22, B - 24], [e + 22, B - 6]]);
  const s = 1.2; return `<svg viewBox="0 0 1200 1050" aria-hidden="true"><g transform="translate(${(1200 - B * s) / 2} ${(1050 - B * s) / 2}) scale(${s})">${o.join('')}</g></svg>`; })();
window.__HPLAN = HPLAN; /* also drawn onto the liquid glass bottom sheet (js/stack3d.js) */
const LAYCAM = { aim: [1400, 360], s: .62, /* was .6: about 25px larger on a laptop screen */ ry: 0, rx: 58, rz: 45, px: 600, py: 525 }, GAP = 200;
let sp = 0, spT = 0, easing = false, spOff = 0, scrollT = 0, ghostsMade = false, s1Abs = 0, mediaAbs = 1e9;
const thesis = document.querySelector(opts.handover || '#about'), heroFade = host.querySelector('.hero-fade'); /* the section the glass stack settles beside (v4: the thesis); without it the stack settles after one screen of scroll */
const mixCam = (a, b, k) => ({ aim: [lerp(a.aim[0], b.aim[0], k), lerp(a.aim[1], b.aim[1], k)], s: lerp(a.s, b.s, k), ry: lerp(a.ry, b.ry, k), rx: lerp(a.rx, b.rx, k), rz: lerp(a.rz, b.rz, k), px: lerp(a.px, b.px, k), py: lerp(a.py, b.py, k) });
const camT2 = c => `translate3d(${c.aim[0].toFixed(1)}px,${c.aim[1].toFixed(1)}px,0) scale(${c.s.toFixed(4)}) rotateY(${c.ry.toFixed(2)}deg) rotateX(${c.rx.toFixed(2)}deg) rotateZ(${c.rz.toFixed(2)}deg) translate3d(${(-c.px).toFixed(1)}px,${(-c.py).toFixed(1)}px,0)`;
/* v0.2: the settle point and the media panel's position are measured on load, resize, font load and layout changes,
   not on every scroll event, so a font swap or a late image mid-scroll can't make the stack jump */
function measure(why) {
  const r = thesis ? thesis.getBoundingClientRect() : null;
  const s = r ? Math.max(1, scrollY + r.top + r.height / 2 - innerHeight / 2) : Math.max(1, innerHeight * .9);
  const m = mediaEl ? mediaEl.getBoundingClientRect().top + scrollY : 1e9;
  if (s1Abs && Math.abs(s - s1Abs) > 2 && booted) easing = true;
  if (s1Abs && Math.abs(s - s1Abs) > 2) dbg('settle-moved', { why, from: Math.round(s1Abs), to: Math.round(s), scrollY: Math.round(scrollY), sp: +sp.toFixed(3) });
  s1Abs = s; mediaAbs = m;
}
function scrollState() {
  if (!wide || reduce || !booted) { sp = spT = 0; spOff = 0; return; }
  if (!s1Abs) measure('first');
  spT = clamp(scrollY / s1Abs); spOff = Math.max(0, scrollY - s1Abs);
  const off = spOff > innerHeight * 1.05; if (off !== !vis) { vis = !off; gx.style.visibility = off ? 'hidden' : ''; start(); }
  W(gx, 'transform', `translate3d(0,${(-spOff).toFixed(1)}px,0)`);
  /* feather: the glass fades out over the 220px above the media panel instead of running into it */
  const my = Math.round(mediaAbs - scrollY + spOff);
  const fm = my < innerHeight * 2.2 ? `linear-gradient(180deg,#000 0,#000 ${my - 260}px,transparent ${my - 40}px)` : 'none';
  W(gx, 'webkitMaskImage', fm); W(gx, 'maskImage', fm);
}
/* v0.2: the shown progress follows the scroll exactly. When the settle point itself moves under the visitor
   (a font swap, a late image, a resize), the progress would jump, so it eases to the new value over a few frames */
function followScroll() {
  const d = spT - sp; if (!d) { easing = false; return; }
  if (easing && Math.abs(d) > .01 && !reduce) { if (Math.abs(d) > .05) dbg('sp-jump', { from: +sp.toFixed(3), to: +spT.toFixed(3) }); sp += d * .3; } else { sp = spT; easing = false; }
}
const mediaEl = document.querySelector(opts.feather || '.media'); /* the glass feathers out above this element */
function render(t, clock) {
  if (sp > 0) { const ar = gx.clientWidth / gx.clientHeight; LAYCAM.aim[0] = 1400 + clamp((1.62 - ar) * 360, 0, 140); } /* narrower screens: push the stack right so it clears the thesis text */
  const base = wide ? sc.cam : phoneCam(sc.cam), k = 1 - Math.pow(1 - sp, 2.2), /* ease-out: the sheet starts moving with the first scroll, in step with the UI fading */ c = sp > 0 ? mixCam(base, LAYCAM, k) : base, ct = sp > 0 ? camT2(c) : camT(c);
  if (ct !== camSet) { camSet = ct; cam.style.transform = ct; }
  const uo = 1 - seg(sp, 0, .35); W(ui, 'opacity', f3(uo)); W(key, 'opacity', f3(uo)); W(ui, 'visibility', uo > 0 ? '' : 'hidden'); W(key, 'visibility', uo > 0 ? '' : 'hidden'); W(cursor, 'visibility', uo > 0 ? '' : 'hidden');
  const off = spOff / innerHeight, gp = 22 + 190 * k + 300 * Math.min(off, 1.1); /* close together at first, spreading with the scroll, still spreading as it scrolls away */
  W(stage, 'opacity', f3(1 - seg(off, .1, .85))); W($('hplan'), 'opacity', f3(seg(sp, .35, .9)));
  const gOn = sp > 0; if (gOn) ghostsMade = true; [1, 2].forEach(n => { const g = $('gh' + n); W(g, 'display', ghostsMade ? 'block' : 'none'); W(g, 'visibility', gOn ? '' : 'hidden'); if (gOn) { W(g, 'transform', `translateZ(${(-gp * n).toFixed(1)}px)`); W(g, 'opacity', f3(Math.min(1, k * 1.6) * 1)); } });
  W($('shade'), 'opacity', f3(.22 * (1 - k))); W(heroFade, 'opacity', f3(1 - seg(sp, 0, .12)));
  const ug = $('uglow'); W(ug, 'display', 'block'); W(ug, 'visibility', gOn ? '' : 'hidden'); if (gOn) W(ug, 'opacity', f3(k * .55)); /* v0.2: always laid out, so the first scroll doesn't lay it out */
  { const ao = seg(sp, .3, .7); W($('apps'), 'opacity', f3(ao)); W($('apps'), 'visibility', ao > 0 ? 'visible' : 'hidden'); } /* the app icons fade in as the UI fades out */
  W($('blueL'), 'opacity', f3(k)); W($('glossL'), 'opacity', f3(k)); W(document.documentElement, '--warm', k.toFixed(2)); W($('face'), '--rim', f3(S.tileRim * (1 - .6 * k))); /* thinner, softer white rim on the top sheet as it becomes real glass */ /* page and glass ground warm together */
  { const lp = 95 - 75 * seg(sp, .2, 1) - 45 * Math.min(off, 1); W($('glossL'), 'backgroundPosition', `${lp.toFixed(1)}% ${lp.toFixed(1)}%,0 0,0 0,0 0`); } /* the reflected light sweeps across the top sheet as you scroll, and keeps going as it scrolls away */ W($('slab'), '--blue', f3(k)); /* the top sheet's edges pick up the blue too */ W($('floorP'), 'opacity', f3(1 - k)); /* fade out the grey floor shadow as the stack forms */
  const d = reduce ? { x: 0, y: 0, r: 0 } : drift(clock); stageRot = d.r; dX = d.x; dY = d.y; zS = Math.max(d.z || 1, cover(d.x, d.y, d.r) / fitS);
  stage.style.transform = `translate(${d.x.toFixed(1)}px,${d.y.toFixed(1)}px) rotate(${d.r.toFixed(3)}deg) scale(${(fitS * zS).toFixed(4)})`;
  W($('fade'), 'opacity', f3(reduce || sp > .02 ? 0 : Math.max(firstLoop ? 0 : 1 - seg(t, 0, .7), seg(t, sc.dur - .7, sc.dur))));
  const spc = $('spec'); W(spc.parentNode, 'opacity', String(S.light));
  W(spc, 'transform', `translateX(${((((specPh + S.lightTilt * 12) % 2200) + 2200) % 2200 - 400).toFixed(0)}px) rotate(${18 + S.lightAz * .5}deg)`);
  if (sp < .36) sc.render(refs, t, clock);
}

/* cover-fit the 1920x1080 stage into the hero (4% overscan so the turn never shows an edge) */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let held = false, firstLoop = true, booted = false, t = 0, clock = 0, last = 0, lastR = 0, vis = true, raf = 0;
const fit = () => { const b = gx.getBoundingClientRect(); gW = b.width; gH = b.height; fitS = +(Math.max(b.width / 1920, b.height / 1080) * 1.04).toFixed(4); wide = b.width / b.height >= 1.1; gx.classList.toggle('run', wide && !reduce); if (booted) measure('resize'); dbg('resize', { w: Math.round(b.width), h: Math.round(b.height), wide }); scrollState(); if (booted && reduce) render(sc.still, 6); };
/* 30 frames a second is plenty for UI this calm, and halves the work. Paused off screen and in background tabs */
const loop = now => { raf = vis && !document.hidden ? requestAnimationFrame(loop) : 0; if (now - lastR < 31 && now - scrollT > 250 && sp === spT) return;
  const dt = Math.min(.1, (now - last) / 1000); last = lastR = now; clock = (clock + dt) % 4800; specPh = (specPh + dt * 95) % 2200; if (sp < .36 && !held) t += dt;
  if (t >= sc.dur) { t = 0; firstLoop = false; show(si + 1); } followScroll(); render(t, clock); };
const start = () => { if (!raf && vis && !document.hidden && !reduce) { last = lastR = performance.now(); raf = requestAnimationFrame(loop); } };
ASST.still = 11.5; CLAIMS.still = 14.5; CHART.still = 12; MR.still = 13;
window.__heroGlass = { get sp() { return sp; }, get spTarget() { return spT; }, get booted() { return booted; }, seek: x => { t = x; }, go: n => { show(ORDER.findIndex(s => s.name === n)); t = 0; }, get t() { return t; }, get scene() { return sc.name; } };
/* boot after first paint, when the browser is idle: the headline and page show first, the glass fades in after */
function boot(trigger) {
  if (booted) return; booted = true;
  const b0 = performance.now();
  buildSlab(); applyLook(); show(0);
  ghostsMade = true; /* v0.2: lay out the two back sheets now (hidden), not on the first scroll */
  new ResizeObserver(fit).observe(gx); fit();
  if (reduce) { curOn = false; render(sc.still, 6); gx.classList.add('in'); return; }
  /* draw the first frame while hidden, wait for Inter (the product UI face, max 1.5s), then fade in and start the timeline */
  measure('boot'); scrollState(); sp = spT; /* already scrolled when it starts: begin at the scroll position, no catch-up */
  t = 0; render(0, 0); held = true;
  const early = scrollY > 0; /* the visitor is already scrolling: don't hold the fade-in for the font */
  const fontOk = early || !document.fonts ? Promise.resolve() : Promise.race([document.fonts.load('500 24px Inter'), new Promise(r => setTimeout(r, 1500))]);
  dbg('boot', { trigger: trigger || 'idle', scrollY: Math.round(scrollY), sp: +sp.toFixed(3), wide, buildMs: Math.round(performance.now() - b0) });
  fontOk.then(() => requestAnimationFrame(() => requestAnimationFrame(() => { gx.classList.add('in'); dbg('glass-in', { scrollY: Math.round(scrollY), sp: +sp.toFixed(3) }); setTimeout(() => { held = false; t = 0; }, 500); })));
  /* re-measure the settle point when the page's layout changes (fonts, late images, Webflow interactions) */
  addEventListener('load', () => measure('load')); if (document.fonts) document.fonts.ready.then(() => measure('fonts'));
  { let q = 0; new ResizeObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; measure('layout'); scrollState(); }); }).observe(document.body); }
  addEventListener('scroll', () => { scrollT = performance.now(); scrollState(); }, { passive: true }); scrollState();
  new IntersectionObserver(es => { if (!gx.classList.contains('run')) { vis = es[0].isIntersecting; start(); } }).observe(gx);
  document.addEventListener('visibilitychange', start); start();
}
const idle = window.requestIdleCallback || (f => setTimeout(f, 200));
if (document.readyState === 'complete') idle(() => boot('idle'), { timeout: 1200 }); else addEventListener('load', () => idle(() => boot('idle'), { timeout: 1200 }));
/* v0.2: if the visitor scrolls before the glass has started, start it straight away rather than after the page goes idle */
addEventListener('scroll', function first() { removeEventListener('scroll', first); dbg('first-scroll', { beforeBoot: !booted, scrollY: Math.round(scrollY) }); if (!booted) boot('scroll'); }, { passive: true });
}
