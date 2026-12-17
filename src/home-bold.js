/* Lunar bold homepage (Webflow page /home-bold): the "new foundation" drawings and beliefs, the white statement panel with the glass
   blueprint seen through it, and the blueprint-to-glass handover into the feature panel. Needs LunarGlass with the __fgx hooks for the
   blueprint; everything else works on its own. */
(function () {
  if (window.__lunarHomeBold) return; window.__lunarHomeBold = 1;
  var st = document.createElement('style'); st.textContent = "\n#lunar-page{--ink:var(--_lunar-color---ink,#21242d);--muted:var(--_lunar-color---muted,#7a7e8a);--surface:var(--_lunar-color---surface,#f4f3f2);--panel:var(--_lunar-color---panel,#fff);--line:var(--_lunar-color---line,#e6e6e8);\n --r:var(--_lunar-type-and-space---radius,4px);--t-label:var(--_lunar-type-and-space---text-label,11px);--t-sm:var(--_lunar-type-and-space---text-sm,13px);--f:var(--_lunar-type-and-space---font-brand,\"Messina Sans\",system-ui,sans-serif);--mono:var(--_lunar-type-and-space---font-mono,ui-monospace,monospace)}\n/* NEW FOUNDATION panel */\n.lhb-found{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(32px,5vw,80px);align-items:center;margin-top:clamp(20px,2vw,28px);border-radius:var(--r);\n padding:clamp(36px,6vw,96px) clamp(24px,5vw,80px);background:radial-gradient(55% 70% at 88% 24%,#f2e3d6 0%,transparent 72%),var(--surface)}\n.lhb-found-txt>.label{margin-bottom:clamp(24px,3vw,40px)}\n.lhb-found-txt .section-title{max-width:18ch;margin-bottom:22px;text-wrap:balance}\n.lhb-found .lede{max-width:46ch}\n.fd-cmp{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,5vw,80px);align-items:end;grid-template-rows:auto auto auto;row-gap:14px}\n.fd-fig{display:grid;grid-row:span 3;grid-template-rows:subgrid;margin:0;min-width:0;position:relative}\n.fd-fig>.fd-label{grid-row:1;margin:0}.fd-fig>.fd-ill{grid-row:2;align-self:end}.fd-fig>.fd-cap{grid-row:3}\n#fdNew{translate:8px 0}\n.fd-fig::before{content:'';position:absolute;grid-row:1/3;grid-column:1;left:-16px;width:8px;box-sizing:border-box;top:calc(var(--t-label) / 2);bottom:calc(-14px - 10.5px);border:1px solid var(--ink);border-right:0;border-radius:8px 0 0 8px}\n.fd-cap{display:block;font-size:var(--t-sm);line-height:1.4;color:var(--muted);max-width:26ch;min-height:2.8em}\n.fd-cap-t{display:block;font-weight:500;color:var(--ink);font-size:15px;margin-bottom:2px}.fd-cap-s{display:block}\n.fd-ill{display:block;width:100%;color:var(--ink)}.fd-ill svg{display:block;width:100%;height:auto;overflow:visible}\n.fd-ill .s{fill:var(--surface);stroke:currentColor;stroke-width:1;stroke-linejoin:round;vector-effect:non-scaling-stroke}\n.fd-ill .t{fill:#e6e4e0;stroke:currentColor;stroke-width:1;stroke-linejoin:round;vector-effect:non-scaling-stroke}\n.fd-ill .v{fill:none;stroke:currentColor;stroke-width:1;vector-effect:non-scaling-stroke}\n.fd-ill .wb{fill:none;stroke:currentColor;stroke-width:1;opacity:.35;vector-effect:non-scaling-stroke}\n.fd-ill .wf2{fill:none;stroke:currentColor;stroke-width:1;opacity:.75;vector-effect:non-scaling-stroke}\n.fd-ill .wt{fill:rgba(255,255,255,.4);stroke:currentColor;stroke-width:1;opacity:.85;stroke-linejoin:round;vector-effect:non-scaling-stroke}\n.fd-ill .lb{font:500 36px/1 var(--f);fill:currentColor;opacity:.85}\n.fd-ill .g{fill:rgba(255,255,255,.18);stroke:currentColor;stroke-width:1;stroke-dasharray:4 4;stroke-linejoin:round;vector-effect:non-scaling-stroke}\n.fd-ill .fp{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:3 5;opacity:.55;vector-effect:non-scaling-stroke}\n/* the beliefs */\n.beliefs{padding-top:clamp(72px,9vw,140px)}\n.beliefs>.label{margin-bottom:clamp(28px,3.4vw,48px)}\n.bl{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}\n.bl li{display:grid;grid-template-columns:clamp(48px,6.5vw,84px) minmax(0,1fr) minmax(0,1fr);gap:0 clamp(20px,4vw,64px);align-items:baseline;padding:clamp(22px,2.6vw,34px) 0;border-bottom:1px solid var(--line);margin:0}\n.bl-n{font:400 12px/1 var(--mono);letter-spacing:.1em;color:var(--muted)}\n.bl-title{font-size:clamp(22px,2vw,27px);line-height:1.2;letter-spacing:-.01em;font-weight:400;margin:0}\n.bl-text{font-size:15px;color:var(--muted);max-width:52ch;margin:0}\n@media (min-width:981px){.bl.lined li{grid-template-columns:clamp(48px,6.5vw,84px) minmax(0,1fr) calc(100% - var(--blx))}}\n@media (max-width:980px){.lhb-found{grid-template-columns:1fr}.fd-cmp{grid-template-columns:repeat(2,minmax(0,320px));justify-content:space-between;padding-left:16px}}\n@media (max-width:640px){\n .fd-cmp{display:flex;gap:36px;overflow-x:auto;overflow-y:hidden;touch-action:pan-x pan-y;scroll-snap-type:x mandatory;margin-inline:-24px;padding-inline:40px 24px;scroll-padding-inline:40px 24px;scrollbar-width:none;overscroll-behavior-x:contain}\n .fd-cmp::-webkit-scrollbar{display:none}\n .fd-fig{flex:0 0 78%;scroll-snap-align:start;grid-template-rows:auto auto auto}.fd-cap{min-height:0}\n .bl li{grid-template-columns:40px minmax(0,1fr);row-gap:10px}.bl-text{grid-column:2}.fd-cap-t{font-size:14px}\n}\n/* the statement as a white panel: text and buttons on the left, the glass blueprint seen through it (canvas from the script), touching the dark panel below */\n#lunar-page .statement{position:relative;display:flex;align-items:center;min-height:clamp(380px,38vw,540px);padding:clamp(36px,5.5vw,88px);background:var(--panel);border-radius:var(--r) var(--r) 0 0;overflow:hidden;margin:0}\n#lunar-page .statement>div:not(.w-embed){position:relative;z-index:1;max-width:min(46%,620px)}\n.st-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:clamp(20px,2.4vw,32px)}.st-cta .btn-ghost{background:var(--panel);border:1px solid var(--line)}\n#lunar-page .feature{border-top-left-radius:0;border-top-right-radius:0;margin-top:0}\n.lhb-joined-top{padding-top:0!important;margin-top:0!important}.lhb-joined-bottom{padding-bottom:0!important;margin-bottom:0!important}\n@media (max-width:760px){#lunar-page .statement{flex-direction:column;align-items:flex-start;justify-content:center;min-height:0;padding:44px 24px}#lunar-page .statement>div:not(.w-embed){max-width:none}}\n"; document.head.appendChild(st);
  var svgIn = function (id) { var d = document.getElementById(id); if (!d) return null; if (d.tagName.toLowerCase() === 'svg') return d;
    var s = d.querySelector('svg'); if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('aria-hidden', 'true'); d.appendChild(s); } return s; };
  var mkCanvas = function () { var win = document.querySelector('.statement'); if (!win) return null; var c = document.createElement('canvas'); c.id = 'fgBlue'; c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:0;opacity:0'; win.insertBefore(c, win.firstChild); return c; };
  /* the statement and feature panels meet edge to edge: drop the spacing between their sections */
  var stS = document.querySelector('.statement'), feS = document.querySelector('.feature');
  if (stS && stS.parentElement) stS.parentElement.classList.add('lhb-joined-bottom'); if (feS && feS.parentElement) feS.parentElement.classList.add('lhb-joined-top');

/* the two isometric drawings (plan coords in px, z up; projection (x, y, z) to (.866(x - y), .5(x + y) - z), as the other drawings) */
{
const f = n => n.toFixed(1), ISO = 'matrix(.866 .5 -.866 .5 0 0)', P = (x, y, z) => [.866 * (x - y), .5 * (x + y) - z], k = Math.SQRT1_2;
/* a plate: top face at height z, optional thickness band below it, optional turn (degrees) about its own centre on the plan */
const plate = ({ x, y, w, d, r = 30, z, th = 0, top = 's', side = 't', edge = 'v', rot = 0 }) => {
  const tr = rot ? ` transform="rotate(${rot} ${x + w / 2} ${y + d / 2})"` : '', rect = c => `<g transform="${ISO}"><rect class="${c}" x="${x}" y="${y}" width="${w}" height="${d}" rx="${r}"${tr}/></g>`;
  let band = '';
  if (th) { const L = P(x + r - r * k, y + d - r + r * k, 0), R = P(x + w - r + r * k, y + r - r * k, 0);
    band = `<g transform="translate(0 ${th})">${rect(side)}</g>` + (rot ? '' : `<path class="${edge}" d="M${f(L[0])} ${f(L[1])}v${th}M${f(R[0])} ${f(R[1])}v${th}"/>`); }
  return `<g transform="translate(0 ${-z})">${band}${rect(top)}</g>`; };
/* a label lying on a plate's top face, along its front-left edge (the strip that stays in view) */
const lab = (x, y, d, z, t, i = 30) => t ? `<g transform="translate(0 ${-z})"><g transform="${ISO}"><text class="lb" x="${x + 34}" y="${y + d - i}">${t}</text></g></g>` : '';
const S = 600, VB = '-600 -730 1200 1440'; /* one frame for both, so the two drawings share a scale and a baseline */
/* Today: the same solid plates as Lunar, but pieced together: a thick legacy core, then levels of different sizes and uneven heights,
   two of them split into separate plates, and a couple of them dashed and see-through */
const old = svgIn('fdOld');
if (old) { const T = 16, LV = [
   { z: 96, th: 96, ps: [[0, 0, S, S, 0, 'Legacy EHR']] },                                    /* the legacy core */
   { z: 236, ps: [[-21, 291, 135, 320, 1], [170, 0, 300, 520, 0, 'Analytics'], [505, 40, 95, 300, 1]] },
   { z: 376, ps: [[50, 0, 490, 440, 0, 'Integration Engine']] },
   { z: 526, ps: [[-62, 62, 440, 360, 0, 'Workflow Automation'], [480, 0, 120, 240, 1]] },     /* bolt-ons beside the solid layers: dashed, see-through, unlabelled */
   { z: 666, ps: [[230, 0, 340, 280, 0, 'Documentation']] } ];
  let o = '';
  LV.forEach((lv, i) => {
   lv.ps.slice().sort((a, b) => (a[0] + a[1]) - (b[0] + b[1])).forEach(([x, y, w, d, g, t]) => o += plate({ x, y, w, d, r: 28, z: lv.z, th: g ? 0 : lv.th || T, top: g ? 'g' : 's' }) + lab(x, y, d, lv.z, t));
  });
  old.setAttribute('viewBox', VB); old.innerHTML = o; }
/* Lunar: five equal plates, aligned and evenly spaced, solid, with corner lines running up through the whole stack behind them */
const nw = svgIn('fdNew');
if (nw) { const N = 5, GAP = 148, TH = 16, R = 36, zs = [...Array(N)].map((_, i) => i * GAP + TH), top = zs[N - 1];
  const L = P(R - R * k, S - R + R * k, 0), Rt = P(S - R + R * k, R - R * k, 0), F = P(S - R + R * k, S - R + R * k, 0);
  let o = [L, Rt, F].map(c => `<path class="fp" d="M${f(c[0])} ${f(c[1])}v${-top}"/>`).join('');
  /* the outer wrapper: a clear box around the whole stack (the Platform page's outer shell). Its far edges are drawn first, behind the plates;
     its near edges and top after them, with only a faint sheen on the top face, so the stack stays visible through it */
  const m = 34, z0 = -26, z1 = top + 64, A = [-m, -m], B = [S + m, -m], C = [S + m, S + m], D = [-m, S + m], p = (c, z) => P(c[0], c[1], z), ln = (a, b) => `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;
  const back = `<path class="wb" d="${ln(p(A, z0), p(A, z1)) + ln(p(A, z0), p(B, z0)) + ln(p(A, z0), p(D, z0))}"/>`;
  const front = `<path class="wf2" d="${ln(p(B, z0), p(B, z1)) + ln(p(C, z0), p(C, z1)) + ln(p(D, z0), p(D, z1)) + ln(p(B, z0), p(C, z0)) + ln(p(C, z0), p(D, z0))}"/>` +
   `<path class="wt" d="M${[A, B, C, D].map(c => p(c, z1)).map(q => f(q[0]) + ' ' + f(q[1])).join('L')}Z"/>`;
  o = back + o; zs.forEach(z => o += plate({ x: 0, y: 0, w: S, d: S, r: R, z, th: TH })); o += front;
  nw.setAttribute('viewBox', '-631 -730 1200 1440'); /* shifted 31 units so its left edge sits as far from the bracket as Today's does */ nw.innerHTML = o; }
/* line the beliefs list's description column up with the Today bracket (the drawing's left edge less 16px) */
{ const bl = document.querySelector('.bl'), fig = document.querySelector('.fd-fig');
  if (bl && fig) { const set = () => { const li = bl.querySelector('li'); if (!li) return;
      const x = fig.getBoundingClientRect().left - 16 - li.getBoundingClientRect().left;
      bl.style.setProperty('--blx', x.toFixed(1) + 'px'); bl.classList.add('lined');
      const bp = null;
      if (bp) { bp.style.setProperty('--bpx', (fig.getBoundingClientRect().left - 16 - bp.parentElement.getBoundingClientRect().left).toFixed(1) + 'px'); bp.classList.add('lined'); } };
    set(); addEventListener('resize', set); document.fonts && document.fonts.ready.then(set); } }
/* phones: the Today/Lunar row starts on Lunar and, as the page scrolls down, slides back to Today. The movement shows there's more to swipe.
   It stops following the scroll as soon as the visitor touches the row */
{ const row = document.querySelector('.fd-cmp'), mq = matchMedia('(max-width:640px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
  if (row) { let mine = false, raf = 0;
    const own = () => { mine = true; row.style.scrollSnapType = ''; };
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(e => row.addEventListener(e, own, { passive: true }));
    const tick = () => { raf = 0; if (mine || !mq.matches || still.matches) { row.style.scrollSnapType = ''; return; }
      const max = row.scrollWidth - row.clientWidth, vh = innerHeight, top = row.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * .6)));        /* 0 as the row enters at the bottom, 1 once it's 40% up the screen */
      const e = p * p * (3 - 2 * p);
      row.style.scrollSnapType = p > 0 && p < 1 ? 'none' : '';           /* no snapping mid-slide; both ends are snap points */
      row.scrollLeft = Math.round(max * (1 - e)); };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); mq.addEventListener('change', go); go(); } }
}

/* v0.4.4: homepage v5 additions. Each part only runs if its element is on the page.
   1 the "How it works" step drawings; 2 the Connect button that slides into the nav once the hero's has scrolled away;
   3 the closing section (#endrev): the feature panel's glass traced as a turning line blueprint behind the closing headline;
   4 the Lunar glow rising from the bottom of the screen toward the end of the page */
var lhbCss = document.createElement('style'); lhbCss.textContent = [
  /* 1 */ '.process .fd-ill{aspect-ratio:4/3;background:var(--surface);border-radius:var(--r);overflow:hidden}.process .fd-ill svg{height:100%}.fd-ill .tf{fill:#e6e4e0;stroke:none}',
  'html[data-theme=dark] .fd-ill .tf{fill:#2a2c33}',
  /* 2 */ '.lhb-navcta{display:flex;max-width:0;margin-left:0;overflow:hidden;transition:max-width .7s cubic-bezier(.2,.8,.2,1),margin-left .7s cubic-bezier(.2,.8,.2,1)}',
  '.lhb-navcta>a{white-space:nowrap;flex:none;transform:translateX(calc(100% + 60px));transition:transform .7s cubic-bezier(.2,.8,.2,1)}',
  '.nav.lhb-cta-in .lhb-navcta{max-width:240px;margin-left:clamp(18px,2.4vw,36px)}.nav.lhb-cta-in .lhb-navcta>a{transform:none}',
  '.nav.lhb-has-cta .nav-links{margin-left:auto}@media (max-width:767px){.lhb-navcta{display:none}}',
  /* 3 */ '.endrev{position:relative;height:80vh;height:80svh}.endrev-stage{position:relative;height:100%;display:grid;place-items:center;text-align:center}',
  '.endblue{position:absolute;left:0;right:0;top:-15vh;width:100%;height:calc(100% + 50vh);pointer-events:none}',
  '.endrev-txt{position:relative;z-index:1;padding:0 20px}.endrev-txt h2{font-size:clamp(34px,4.4vw,64px);line-height:1.08;letter-spacing:-.02em;font-weight:400;max-width:17ch;margin:0 auto 34px;text-wrap:balance}',
  '.endrev-txt::before{content:"";position:absolute;inset:-18% -10%;z-index:-1;background:radial-gradient(closest-side,var(--lhb-paper,#fafafa) 55%,transparent)}',
  '.endrev-txt a{height:48px;padding:0 22px;font-size:15px;display:inline-flex;align-items:center}.lhb-feat-sec{position:relative;z-index:2}',
  /* 4 */ '.lhb-glow{position:fixed;left:0;right:0;bottom:0;height:80vh;z-index:5;pointer-events:none;opacity:var(--lhb-g,0);mix-blend-mode:multiply;background:' +
    'radial-gradient(42% 70% at 0% 100%,#d9cbff 0%,color-mix(in srgb,#d9cbff 50%,transparent) 40%,transparent 75%),radial-gradient(48% 78% at 100% 100%,#b4eef5 0%,color-mix(in srgb,#b4eef5 55%,transparent) 42%,transparent 78%),' +
    'radial-gradient(38% 60% at 58% 100%,#ffe2c6 0%,color-mix(in srgb,#ffe2c6 50%,transparent) 45%,transparent 80%),radial-gradient(30% 45% at 28% 100%,color-mix(in srgb,#fcd3e6 80%,transparent) 0%,transparent 75%),' +
    'linear-gradient(0deg,color-mix(in srgb,#d4efec 70%,transparent) 0%,transparent 62%)}',
  'html[data-theme=dark] .lhb-glow{mix-blend-mode:screen;background:radial-gradient(42% 70% at 0% 100%,#3a3160 0%,color-mix(in srgb,#3a3160 50%,transparent) 40%,transparent 75%),' +
    'radial-gradient(48% 78% at 100% 100%,#1d4a54 0%,color-mix(in srgb,#1d4a54 55%,transparent) 42%,transparent 78%),radial-gradient(38% 60% at 58% 100%,#4a3626 0%,color-mix(in srgb,#4a3626 50%,transparent) 45%,transparent 80%),' +
    'radial-gradient(30% 45% at 28% 100%,color-mix(in srgb,#4a2a3d 80%,transparent) 0%,transparent 75%),linear-gradient(0deg,color-mix(in srgb,#1e3a3a 70%,transparent) 0%,transparent 62%)}',
  '@media (prefers-reduced-motion:reduce){.lhb-navcta,.lhb-navcta>a{transition:none}}'].join('\n');
document.head.appendChild(lhbCss);
var lhbStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the page colour, resolved (the tokens can be light-dark() values) */
var lhbPaper = function () { var n = document.getElementById('lunar-page') || document.body;
  for (; n; n = n.parentElement) { var c = getComputedStyle(n).backgroundColor; if (c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c)) return c; } return '#fafafa'; };

/* 1 "How it works" step drawings, in the foundation drawings' line language. 01 Understand: a lens over the hospital plate, one area picked
   out. 02 Define success: three outcomes rising as blocks, the tallest through a dashed target level. 03 Build and validate: a built layer on
   the base, the next lowering into place in dashes. 04 Deploy and scale: the finished stack repeated, the next copy still dashed */
{
const f = n => n.toFixed(1), ISO = 'matrix(.866 .5 -.866 .5 0 0)', P = (x, y, z) => [.866 * (x - y), .5 * (x + y) - z], k = Math.SQRT1_2;
const plate = ({ x = 0, y = 0, w, d, r = 26, z, th = 0, top = 's', side = 't', edge = 'v' }) => {
  const rect = c => `<g transform="${ISO}"><rect class="${c}" x="${x}" y="${y}" width="${w}" height="${d}" rx="${r}"/></g>`; let band = '';
  if (th) { const L = P(x + r - r * k, y + d - r + r * k, 0), R = P(x + w - r + r * k, y + r - r * k, 0);
    let fill = ''; if (th > 24) for (let t = th - 4; t > 0; t -= 4) fill += `<g transform="translate(0 ${t})">${rect('tf')}</g>`;
    band = `<g transform="translate(0 ${th})">${rect(side)}</g>${fill}<path class="${edge}" d="M${f(L[0])} ${f(L[1])}v${th}M${f(R[0])} ${f(R[1])}v${th}"/>`; }
  return `<g transform="translate(0 ${-z})">${band}${rect(top)}</g>`; };
const ring = (cx, cy, r, z, c = 'wt') => `<g transform="translate(0 ${-z})"><g transform="${ISO}"><circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/></g></g>`;
const drop = (x, y, z0, z1) => { const a = P(x, y, z0), b = P(x, y, z1); return `<path class="fp" d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}"/>`; };
const S = 600, T = 16, base = () => plate({ w: S, d: S, r: 30, z: T, th: T });
const art = [
  () => { let o = base(); const c = 160, g = 35, x0 = 35;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (!(i === 2 && j === 1)) o += plate({ x: x0 + i * (c + g), y: x0 + j * (c + g), w: c, d: c, r: 18, z: T, top: 'g' });
    const tx = x0 + 2 * (c + g), ty = x0 + (c + g);
    o += plate({ x: tx, y: ty, w: c, d: c, r: 18, z: T + 28, th: 28 });
    o += drop(tx + c / 2, ty + c / 2, T + 28, 300) + ring(tx + c / 2, ty + c / 2, 150, 300) + ring(tx + c / 2, ty + c / 2, 122, 300, 'wb');
    return o; },
  () => { let o = base(); const b = 150, hs = [90, 170, 280], pos = [[40, 410], [225, 225], [410, 40]];
    o += plate({ x: 20, y: 20, w: 560, d: 560, r: 30, z: 220, top: 'fp' });
    pos.map((p, i) => [p, i]).sort((a, c) => (a[0][0] + a[0][1]) - (c[0][0] + c[0][1])).forEach(([[x, y], i]) => o += plate({ x, y, w: b, d: b, r: 16, z: T + hs[i], th: hs[i] }));
    return o; },
  () => { let o = base(); o += plate({ x: 40, y: 40, w: 520, d: 520, r: 28, z: 170, th: T });
    const g = { x: 80, y: 80, w: 440, d: 440 }, R = 26;
    [[g.x + R - R * k, g.y + g.d - R + R * k], [g.x + g.w - R + R * k, g.y + R - R * k], [g.x + g.w - R + R * k, g.y + g.d - R + R * k]].forEach(([x, y]) => o += drop(x, y, 170, 340));
    o += plate({ ...g, r: R, z: 340, top: 'g' }); return o; },
  () => { const w = 230, gap = 150, stack = (x, y, dashed) => [0, 1, 2].map(i => plate({ x, y, w, d: w, r: 22, z: T + i * 70, th: dashed ? 0 : 12, top: dashed ? 'g' : 's' })).join('');
    let o = plate({ x: -30, y: -30, w: 3 * w + 2 * gap + 60, d: w + 60, r: 34, z: 0, top: 'fp' });
    [0, 1, 2].forEach(i => o += stack(i * (w + gap), 0, i === 2)); return o; } ];
const fit = svg => { let b; try { b = svg.getBBox(); } catch (e) { return; } if (!b.width) return; const pad = .1, W = b.width * (1 + 2 * pad), H = b.height * (1 + 2 * pad), A = 4 / 3;
  const vw = Math.max(W, H * A), vh = vw / A, cx = b.x + b.width / 2, cy = b.y + b.height / 2; svg.setAttribute('viewBox', `${f(cx - vw / 2)} ${f(cy - vh / 2)} ${f(vw)} ${f(vh)}`); };
document.querySelectorAll('.process .fd-ill').forEach((ph, i) => { if (!art[i]) return; ph.removeAttribute('id'); /* Webflow copied the foundation drawings' ids onto these */
  ph.innerHTML = `<svg viewBox="-640 -480 1280 960" aria-hidden="true">${art[i]()}</svg>`; const svg = ph.firstChild;
  fit(svg); addEventListener('load', () => fit(svg)); });
}

/* 2 once the hero's "Connect with us" scrolls under the nav, the same button slides in at the nav's right edge (desktop only) */
{ const nav = document.querySelector('.nav'), src = document.querySelector('.hero .btn-solid');
  if (nav && src && !nav.querySelector('.lhb-navcta') ) {
    const box = document.createElement('span'); box.className = 'lhb-navcta'; box.setAttribute('aria-hidden', 'true');
    const a = src.cloneNode(true); a.removeAttribute('id'); a.removeAttribute('style'); a.removeAttribute('data-w-id'); /* Webflow's entrance interaction can leave the hero button's hidden state inline */ a.classList.remove('hero-cta'); a.tabIndex = -1;
    if (!src.getAttribute('href') || src.getAttribute('href') === '#') a.addEventListener('click', e => { e.preventDefault(); src.click(); }); /* same action as the hero's button */
    box.appendChild(a); nav.appendChild(box); nav.classList.add('lhb-has-cta');
    /* v0.4.5: on once the hero's button has gone up behind the nav bar, checked on scroll (the 0.4.4 observer only fired on a fast scroll) */
    let raf = 0; const tick = () => { raf = 0; const on = src.getBoundingClientRect().bottom < nav.getBoundingClientRect().bottom;
      nav.classList.toggle('lhb-cta-in', on); box.setAttribute('aria-hidden', String(!on)); a.tabIndex = on ? 0 : -1; };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); tick(); } }

/* 4 the Lunar glow: 0 until the feature panel reaches the bottom of the screen, easing up to full at the very bottom of the page */
{ const feat = document.querySelector('.feature');
  if (feat) { const gl = document.createElement('div'); gl.className = 'lhb-glow'; gl.setAttribute('aria-hidden', 'true'); document.body.appendChild(gl);
    let raf = 0; const tick = () => { raf = 0; const vh = innerHeight, max = document.documentElement.scrollHeight - vh,
      y0 = Math.max(0, feat.getBoundingClientRect().top + scrollY - vh), p = Math.min(1, Math.max(0, (scrollY - y0) / Math.max(1, max - y0)));
      gl.style.setProperty('--lhb-g', (p * p * (3 - 2 * p)).toFixed(3)); };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); go(); } }

/* 3 the closing section. The feature panel's glass (src/fglass.js) reports each layer's outline (__fgx.loops) and, after every render, its
   camera and layer matrices (__fgx.frame). Each layer is drawn as a plate with depth: the glass's outer edge (contour pushed out by the
   11-unit bevel) at the top and bottom of the slab, the two silhouette edges between, faces filled with the page colour; the bottom layer
   flat and dashed. It sits settled at 75% of the screen and keeps morphing with the glass while turning slowly about its upright axis.
   Desktop only, like the statement blueprint (v0.4.3): phones get the headline and button on the glow */
{ const sec = document.getElementById('endrev'), stage = sec && sec.querySelector('.endrev-stage'), feat = document.querySelector('.feature');
  if (sec) { const src = document.querySelector('.hero .btn-solid'), a = sec.querySelector('.endrev-txt a');
    if (a && src && (!a.getAttribute('href') || a.getAttribute('href') === '#')) a.addEventListener('click', e => { e.preventDefault(); src.click(); });
    if (feat && feat.parentElement) feat.parentElement.classList.add('lhb-feat-sec');
    sec.style.setProperty('--lhb-paper', lhbPaper()); }
  if (sec && stage && matchMedia('(min-width:761px)').matches && !matchMedia('(pointer: coarse) and (max-width:1024px)').matches) {
 const cv = document.createElement('canvas'); cv.className = 'endblue'; cv.setAttribute('aria-hidden', 'true'); stage.insertBefore(cv, stage.firstChild);
 const cx = cv.getContext('2d'), BEV = 11, TOPY = -2, BOTY = -14, still = lhbStill;
 let outer = [], mats = null, host = null, raf = 0, paper = lhbPaper();
 new MutationObserver(() => { paper = lhbPaper(); sec.style.setProperty('--lhb-paper', paper); go(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
 const sm = x => x * x * (3 - 2 * x), cl = x => Math.min(1, Math.max(0, x));
 const grow = (lp, d) => { let A = 0; lp.forEach((p, i) => { const q = lp[(i + 1) % lp.length]; A += p[0] * q[1] - q[0] * p[1]; }); const sg = A > 0 ? 1 : -1;
   return lp.map((p, i) => { const a = lp[(i - 1 + lp.length) % lp.length], b = lp[(i + 1) % lp.length]; const nx = b[1] - a[1], nz = -(b[0] - a[0]), L = Math.hypot(nx, nz) || 1;
     return [p[0] + sg * d * nx / L, p[1] + sg * d * nz / L]; }); };
 const mul = (m, x, y, z, w) => [m[0]*x + m[4]*y + m[8]*z + m[12]*w, m[1]*x + m[5]*y + m[9]*z + m[13]*w, m[2]*x + m[6]*y + m[10]*z + m[14]*w, m[3]*x + m[7]*y + m[11]*z + m[15]*w];
 const TURN = 2 * Math.PI / 150; /* once round every 150s of glass time */
 const draw = () => { raf = 0; const r0 = stage.getBoundingClientRect(), W = r0.width, H = r0.height, dpr = Math.min(2, devicePixelRatio || 1);
   const cr = cv.getBoundingClientRect(), oy = r0.top - cr.top, ox = r0.left - cr.left, vh = innerHeight;
   if (cr.bottom < 0 || cr.top > vh) return;
   if (cv.width !== Math.round(cr.width * dpr) || cv.height !== Math.round(cr.height * dpr)) { cv.width = Math.round(cr.width * dpr); cv.height = Math.round(cr.height * dpr); }
   cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
   if (!outer.length || !mats || !host) return;
   const { P, V, M, w, h } = mats;
   const th = still ? 0 : (window.__fg ? window.__fg.t : 0) * TURN, ct = Math.cos(th), st = Math.sin(th);
   const ax = M.reduce((s, m) => s + m[12], 0) / M.length, az = M.reduce((s, m) => s + m[14], 0) / M.length;
   const toPx = c => [((c[0] / c[3]) + 1) / 2 * w, (1 - (c[1] / c[3])) / 2 * h];
   const proj = (Mi, x, y, z, turn) => { const a = mul(Mi, x, y, z, 1);
     if (turn) { const dx = a[0] - ax, dz = a[2] - az; a[0] = ax + dx * ct - dz * st; a[2] = az + dx * st + dz * ct; }
     const b = mul(V, a[0], a[1], a[2], a[3]); return toPx(mul(P, b[0], b[1], b[2], b[3])); };
   let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
   M.forEach(Mi => outer.forEach(lp => lp.forEach(([gx, gz]) => [TOPY, BOTY].forEach(gy => { const [x, y] = proj(Mi, gx, gy, gz, false);
     x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }))));
   const shapes = M.map(Mi => outer.map(lp => ({ top: lp.map(([gx, gz]) => proj(Mi, gx, TOPY, gz, true)), bot: lp.map(([gx, gz]) => proj(Mi, gx, BOTY, gz, true)) })));
   const s = .75 * Math.min(innerWidth / Math.max(1, x1 - x0), vh / Math.max(1, y1 - y0)), cxp = W / 2, cyp = H / 2 + H * .09;
   const ay = M.reduce((q, m) => q + m[13], 0) / M.length + (TOPY + BOTY) / 2, vb = mul(V, ax, ay, az, 1), axX = toPx(mul(P, vb[0], vb[1], vb[2], vb[3]))[0];
   cx.setTransform(dpr * s, 0, 0, dpr * s, dpr * (ox + cxp - s * axX), dpr * (oy + cyp - s * (y0 + y1) / 2));
   const ink = getComputedStyle(sec).color;
   cx.lineJoin = 'round'; cx.lineWidth = 1 / s;
   const poly = pts => { cx.beginPath(); pts.forEach((q, k) => k ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath(); };
   shapes.map((ls, i) => [ls, i]).reverse().forEach(([ls, i]) => { const solid = i < 2; cx.strokeStyle = ink;
     ls.forEach(({ top, bot }) => {
       if (!solid) { cx.globalAlpha = .75; cx.setLineDash([4 / s, 5 / s]); poly(top); cx.stroke(); cx.setLineDash([]); return; }
       let lo = 0, hi = 0; top.forEach((q, k) => { if (q[0] < top[lo][0]) lo = k; if (q[0] > top[hi][0]) hi = k; });
       cx.globalAlpha = 1; cx.fillStyle = paper; poly(bot); cx.fill(); cx.globalAlpha = .9; poly(bot); cx.stroke();
       [lo, hi].forEach(k => { cx.beginPath(); cx.moveTo(top[k][0], top[k][1]); cx.lineTo(bot[k][0], bot[k][1]); cx.stroke(); });
       cx.globalAlpha = 1; cx.fillStyle = paper; poly(top); cx.fill(); cx.globalAlpha = .9; poly(top); cx.stroke(); }); });
   cx.globalAlpha = 1; cx.setTransform(1, 0, 0, 1, 0, 0); };
 const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
 /* the morph once the panel has gone: the sheet stays whole and every 9s gives a short liquid wobble toward the split and back; while the
    panel is on screen its glass splits and merges as before; the switch eases over 1.6s */
 const wob = t => { const u = cl((t % 9) / 3.5), b = Math.sin(Math.PI * u); return 1 - .3 * b * b; };
 let mOn = null, mFrom = 1, mAt = 0, mLast = 1;
 const morph = (t, def) => { const r = stage.getBoundingClientRect(), on = !(r.top < innerHeight && r.bottom > 0); if (on !== mOn) { mOn = on; mFrom = mLast; mAt = t; }
   const k = sm(cl((t - mAt) / 1.6)), to = on ? def : wob(t); return (mLast = mFrom + (to - mFrom) * k); };
 const prev = window.__fgx || {};
 window.__fgx = Object.assign({}, prev, { morph,
   loops: l => { if (prev.loops) prev.loops(l); outer = l.map(lp => grow(lp, BEV)); go(); },
   frame: (cam, grp, meshes, el) => { if (prev.frame) prev.frame(cam, grp, meshes, el); host = el;
     mats = { P: cam.projectionMatrix.elements.slice(), V: cam.matrixWorldInverse.elements.slice(), M: meshes.map(m => m.matrixWorld.elements.slice()), w: el.clientWidth, h: el.clientHeight }; go(); } });
 if (window.__fgxState && window.__fgxState.loops) { outer = window.__fgxState.loops.map(lp => grow(lp, BEV)); } /* the glass may have reported before this ran */
 /* the glass's own loop only runs while its panel is on screen; once it has gone, keep its clock going here (about 30fps) while this section shows */
 let last = 0, run = 0;
 const tickGlass = now => { run = 0; const g = window.__fg, r = stage.getBoundingClientRect();
   if (still || !g || g.on || document.hidden || r.bottom < 0 || r.top > innerHeight) { last = 0; return; }
   const dt = last ? Math.min(.1, (now - last) / 1000) : 0;
   if (!last || dt >= 1 / 30) { last = now; if (dt) g.seek(g.t + dt); }
   run = requestAnimationFrame(tickGlass); };
 const wake = () => { if (!run) run = requestAnimationFrame(tickGlass); };
 addEventListener('scroll', wake, { passive: true }); document.addEventListener('visibilitychange', wake); wake();
 addEventListener('scroll', go, { passive: true }); addEventListener('resize', go);
 if (window.__fg) window.__fg.seek(window.__fg.t); /* one render now, so the hooks fire */
} }


/* v0.4.3: phones never show the blueprint (it is only drawn at 761px and up), so they get no canvas and no per-frame hooks into the glass:
   with the WebGL feature glass running, a full-screen canvas redrawn every frame was enough to make iOS Safari kill the tab */
if (matchMedia('(min-width:761px)').matches && !matchMedia('(pointer: coarse) and (max-width:1024px)').matches)
{ const cv = mkCanvas(); if (!cv) return; const cx = cv.getContext('2d'), mq = matchMedia('(min-width:761px)');
  let loops = null, mats = null, host = null, raf = 0, baseP = null; cx.save();
  const TOP = 0, MID = -8, BEV = 11; let outer = [];
  /* push a closed contour outward by d (the extrusion's bevel), along each vertex's averaged normal */
  const grow = (lp, d) => { let A = 0; lp.forEach((p, i) => { const q = lp[(i + 1) % lp.length]; A += p[0] * q[1] - q[0] * p[1]; }); const sg = A > 0 ? 1 : -1;
    return lp.map((p, i) => { const a = lp[(i - 1 + lp.length) % lp.length], b = lp[(i + 1) % lp.length]; let nx = b[1] - a[1], nz = -(b[0] - a[0]); const L = Math.hypot(nx, nz) || 1;
      return [p[0] + sg * d * nx / L, p[1] + sg * d * nz / L]; }); };
  const mul = (m, x, y, z, w) => [m[0]*x + m[4]*y + m[8]*z + m[12]*w, m[1]*x + m[5]*y + m[9]*z + m[13]*w, m[2]*x + m[6]*y + m[10]*z + m[14]*w, m[3]*x + m[7]*y + m[11]*z + m[15]*w];
  const draw = () => { raf = 0; const dpr = Math.min(2, devicePixelRatio || 1), vw = innerWidth, vh = innerHeight;
    if (cv.width !== Math.round(vw * dpr) || cv.height !== Math.round(vh * dpr)) { cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); }
    cx.restore(); cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
    if (!loops || !mats || !host || !mq.matches) { cv.style.opacity = 0; return; }
    const r = host.getBoundingClientRect(), lockTop = (vh - r.height) / 2, dy = r.top - lockTop;
    /* fully drawn while the panel is between about a screen and a third of its height below the lock; fades out as it arrives */
    /* only seen through the white "Engineered from the ground up" panel: the drawing stays fixed, the panel slides over it like a window */
    const win = document.querySelector('.statement'), wr = win && win.getBoundingClientRect();
    if (!wr || wr.bottom <= 0 || wr.top >= vh) { cv.style.opacity = 0; return; }
    cv.style.opacity = 1;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); if (!window.__fgxAll) { cx.beginPath(); cx.roundRect(wr.left, wr.top, wr.width, wr.height, 4); cx.clip(); }
    cx.setTransform(dpr, 0, 0, dpr, r.left * dpr, lockTop * dpr);
    const { P, V, M, w, h } = mats, sx = r.width / w, sy = r.height / h;
    const proj = (Mi, x, y, z) => { const a = mul(Mi, x, y, z, 1), b = mul(V, a[0], a[1], a[2], a[3]), c = mul(P, b[0], b[1], b[2], b[3]);
      return [((c[0] / c[3]) + 1) / 2 * w * sx, (1 - (c[1] / c[3])) / 2 * h * sy]; };
    cx.lineJoin = 'round';
    /* per layer: the glass's outer edge (the contour pushed out by the 11-unit bevel, at mid-thickness), and a fainter line where the bevel meets the flat top, as the glass's own highlight does */
    /* bottom layer first, see-through; the top two are filled with the panel colour so they hide what's beneath them */
    const ws = getComputedStyle(win), ink = ws.color, paper = ws.backgroundColor;
    const path = (Mi, lp, y) => { cx.beginPath(); lp.forEach(([gx, gz], k) => { const q = proj(Mi, gx, y, gz); k ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); }); cx.closePath(); };
    /* each layer as a plate with depth, like the "new foundation" drawings: the glass's own outer edge at its top and bottom, a shaded band
       between them with the two silhouette edges, and a solid face on top. The bottom layer stays see-through: outlines only */
    const TOPY = -2, BOTY = -14;
    M.map((Mi, i) => [Mi, i]).reverse().forEach(([Mi, i]) => {
      const solid = i < 2; cx.setLineDash([]); cx.lineWidth = 1; cx.strokeStyle = ink;
      outer.forEach(lp => {
        const top = lp.map(([gx, gz]) => proj(Mi, gx, TOPY, gz)), bot = lp.map(([gx, gz]) => proj(Mi, gx, BOTY, gz));
        const poly = pts => { cx.beginPath(); pts.forEach((q, k) => k ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath(); };
        if (!solid) { cx.globalAlpha = .75; cx.setLineDash([4, 5]); poly(top); cx.stroke(); cx.setLineDash([]); return; } /* bottom layer: flat and dashed, a footprint */
        let lo = 0, hi = 0; top.forEach((q, k) => { if (q[0] < top[lo][0]) lo = k; if (q[0] > top[hi][0]) hi = k; });
        if (solid) { cx.globalAlpha = 1; cx.fillStyle = paper; poly(bot); cx.fill(); } /* the band: panel colour, no shading */
        cx.globalAlpha = .9; poly(bot); cx.stroke();
        [lo, hi].forEach(k => { cx.beginPath(); cx.moveTo(top[k][0], top[k][1]); cx.lineTo(bot[k][0], bot[k][1]); cx.stroke(); });
        if (solid) { cx.globalAlpha = 1; cx.fillStyle = paper; poly(top); cx.fill(); }
        cx.globalAlpha = .9; poly(top); cx.stroke();
      });
    });
    cx.setLineDash([]); cx.globalAlpha = 1; cx.setTransform(1, 0, 0, 1, 0, 0); };
  const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
  /* v0.4.4: add to the hooks rather than replace them, so the closing section's (set above) keep running */
  const prevS = window.__fgx || {};
  window.__fgx = Object.assign({}, prevS, {
    loops: l => { if (prevS.loops) prevS.loops(l); loops = l; outer = l.map(lp => grow(lp, BEV)); go(); },
    /* before each glass render: while the panel is still below its centred spot, shift the camera's view so the glass stays fixed on screen
       at that spot (the panel is a window onto it), and move the camera's backdrop the other way so the panel's gradient stays put.
       Once the panel reaches the spot, the offset is cleared and the glass travels with the panel as normal */
    pre: (cam, el) => { if (prevS.pre) prevS.pre(cam, el); const w = el.clientWidth, h = el.clientHeight, r = el.getBoundingClientRect(), dy = r.top - (innerHeight - r.height) / 2;
      const bg = cam.children.find(c => c.isMesh);
      cam.clearViewOffset(); baseP = cam.projectionMatrix.elements.slice();
      if (mq.matches && dy > 0 && w && h) { const e = cam.projectionMatrix.elements; e[9] -= 2 * dy / h; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); if (bg) bg.position.y = -(dy / h) * bg.scale.y; } /* same shift as setViewOffset, done on the matrix directly: setViewOffset misaligns the glass's transmission (refraction) buffer, which showed as a dark square */
      else if (bg) bg.position.y = 0; },
    frame: (cam, grp, meshes, el) => { if (prevS.frame) prevS.frame(cam, grp, meshes, el); host = el; if (!loops && window.__fgxState && window.__fgxState.loops) { loops = window.__fgxState.loops; outer = loops.map(lp => grow(lp, BEV)); } const w = el.clientWidth, h = el.clientHeight;
      mats = { P: baseP || cam.projectionMatrix.elements.slice(), V: cam.matrixWorldInverse.elements.slice(), M: meshes.map(m => m.matrixWorld.elements.slice()), w, h }; go(); } });
  /* on scroll, re-render the glass straight away (not at its next 30fps tick) so the glass and the drawing move as one across the seam */
  let sraf = 0; const sync = () => { sraf = 0; const fg = window.__fg; if (fg && host) { const r = host.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) fg.seek(fg.t); } go(); };
  addEventListener('scroll', () => { if (!sraf) sraf = requestAnimationFrame(sync); }, { passive: true }); addEventListener('resize', go); }

})();
