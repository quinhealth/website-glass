/* Glass debug mode (v0.2). Off unless the page is opened with ?glassdebug (or localStorage.glassdebug = '1').
   Records what the hero glass did around the scroll handover, so a stutter nobody can reproduce can still be read
   afterwards: when the glass started relative to the first scroll, layout changes that moved the settle point,
   jumps in scroll progress, long frames, layout shifts, resizes, WebGL warm-up and first-frame times, and the
   device / GPU / cache state. A small panel shows it live; "Copy report" puts the whole log on the clipboard. */

const on = (() => {
  try { return /[?&]glassdebug\b/.test(location.search) || localStorage.getItem('glassdebug') === '1'; } catch (e) { return false; }
})();

export function startDebug(version) {
  if (!on || window.__glassDebug) return;
  const T0 = performance.now(), ms = () => Math.round(performance.now());
  const events = [], counts = {}, MAX = 600;
  const sp = () => { const h = window.__heroGlass; return h ? +h.sp.toFixed(3) : null; };
  const log = (type, data = {}) => {
    counts[type] = (counts[type] || 0) + 1;
    if (events.length < MAX) events.push({ t: ms(), type, sp: sp(), scrollY: Math.round(scrollY), ...data });
    draw();
  };
  window.__glassDebug = { log, events, counts };

  /* environment */
  const env = () => {
    let gpu = 'unknown';
    try { const g = document.createElement('canvas').getContext('webgl'); const x = g && g.getExtension('WEBGL_debug_renderer_info');
      gpu = x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : (g ? g.getParameter(g.RENDERER) : 'no webgl'); } catch (e) { }
    const res = performance.getEntriesByType('resource');
    const cached = re => { const r = res.find(e => re.test(e.name)); return r ? (r.transferSize === 0 ? 'cache' : `network ${Math.round(r.duration)}ms`) : 'not seen'; };
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const c = navigator.connection || {};
    return {
      version, url: location.href.split('#')[0], ua: navigator.userAgent, gpu,
      dpr: devicePixelRatio, viewport: `${innerWidth}x${innerHeight}`, screen: `${screen.width}x${screen.height}`,
      cores: navigator.hardwareConcurrency, memoryGB: navigator.deviceMemory, net: c.effectiveType, saveData: c.saveData,
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches, theme: document.documentElement.dataset.theme || 'light',
      glassScript: cached(/lunar-glass/), interFont: cached(/fonts\.(googleapis|gstatic)/), navType: nav.type,
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd || 0), load: Math.round(nav.loadEventEnd || 0)
    };
  };

  /* browser-side observers */
  const observe = (type, fn, opts = {}) => { try { new PerformanceObserver(l => l.getEntries().forEach(fn)).observe({ type, buffered: true, ...opts }); } catch (e) { } };
  observe('longtask', e => log('long-task', { ms: Math.round(e.duration), at: Math.round(e.startTime) }));
  observe('long-animation-frame', e => { if (e.duration > 80) log('long-anim-frame', { ms: Math.round(e.duration), at: Math.round(e.startTime),
    scripts: (e.scripts || []).slice(0, 3).map(s => `${s.invoker || ''} ${Math.round(s.duration)}ms`.trim()) }); });
  observe('layout-shift', e => { if (e.value > .001) log('layout-shift', { value: +e.value.toFixed(4), input: e.hadRecentInput,
    nodes: (e.sources || []).slice(0, 3).map(s => s.node ? (s.node.id ? '#' + s.node.id : (s.node.className && typeof s.node.className === 'string' ? '.' + s.node.className.split(' ')[0] : s.node.nodeName)) : '?') }); });
  if (document.fonts) document.fonts.addEventListener('loadingdone', e => log('fonts-loaded', { faces: e.fontfaces.map(f => `${f.family} ${f.weight}`).slice(0, 6) }));
  addEventListener('load', () => log('page-load'));
  addEventListener('resize', () => log('window-resize', { w: innerWidth, h: innerHeight }));

  /* frame gaps: any frame over 50ms is logged with where the scroll was */
  let last = 0, frames = 0, fps = 0, fpsT = 0, lastScroll = 0, gaps = 0;
  addEventListener('scroll', () => { lastScroll = performance.now(); }, { passive: true });
  const tick = now => {
    if (last) { const d = now - last; if (d > 50 && !document.hidden) { gaps++; log('slow-frame', { ms: Math.round(d), scrolling: now - lastScroll < 300 }); } }
    last = now; frames++; if (now - fpsT > 500) { fps = Math.round(frames * 1000 / (now - fpsT)); frames = 0; fpsT = now; drawLive(); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  document.addEventListener('visibilitychange', () => { last = 0; log(document.hidden ? 'tab-hidden' : 'tab-shown'); });

  /* panel */
  const box = document.createElement('div');
  box.setAttribute('data-glass-debug', '');
  box.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483000;width:340px;max-height:46vh;overflow:auto;padding:10px 12px;border-radius:8px;background:rgba(18,20,26,.88);color:#e8eaf0;font:11px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;box-shadow:0 8px 30px rgba(0,0,0,.3);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)';
  box.innerHTML = '<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><b style="flex:1">Glass debug v' + version + '</b>'
    + '<button data-a="copy" style="font:inherit;padding:3px 8px;border:0;border-radius:4px;background:#fff;color:#111;cursor:pointer">Copy report</button>'
    + '<button data-a="hide" style="font:inherit;padding:3px 8px;border:0;border-radius:4px;background:#3a3f4b;color:#fff;cursor:pointer">Hide</button></div>'
    + '<div data-live></div><div data-log style="margin-top:6px;opacity:.85"></div>';
  const live = box.querySelector('[data-live]'), list = box.querySelector('[data-log]');
  let drawQ = 0;
  function drawLive() { const h = window.__heroGlass;
    live.textContent = `fps ${fps}  sp ${h ? h.sp.toFixed(3) : '-'}${h && h.spTarget !== h.sp ? ' → ' + h.spTarget.toFixed(3) : ''}  booted ${h ? h.booted : '-'}  slow frames ${gaps}`; }
  function draw() { if (drawQ || !box.isConnected) return; drawQ = requestAnimationFrame(() => { drawQ = 0;
    list.innerHTML = events.slice(-10).reverse().map(e => { const { t, type, sp, scrollY, ...rest } = e;
      const bad = /jump|slow|long|lost|moved|shift/.test(type);
      return `<div style="color:${bad ? '#ffb4a8' : '#cfd3dc'}">${(t / 1000).toFixed(2)}s ${type} ${Object.keys(rest).length ? JSON.stringify(rest).replace(/[<>&]/g, '') : ''}</div>`; }).join(''); }); }
  const report = () => {
    const e = env();
    const head = `Lunar glass debug report\n${new Date().toISOString()}\n` + Object.entries(e).map(([k, v]) => `${k}: ${v}`).join('\n')
      + `\ncounts: ${JSON.stringify(counts)}\n\nevents (t ms since navigation, sp = scroll progress 0-1):\n`;
    return head + events.map(x => JSON.stringify(x)).join('\n');
  };
  box.addEventListener('click', ev => { const a = ev.target.closest('button') && ev.target.closest('button').dataset.a; if (!a) return;
    if (a === 'hide') { box.remove(); return; }
    const txt = report(), btn = ev.target.closest('button');
    const done = ok => { btn.textContent = ok ? 'Copied' : 'Select + copy'; setTimeout(() => btn.textContent = 'Copy report', 1600); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(() => done(true), () => fallback(txt, done)); else fallback(txt, done);
  });
  function fallback(txt, done) { const ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;inset:10%;z-index:2147483001;font:11px monospace';
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { } if (ok) ta.remove(); else ta.addEventListener('blur', () => ta.remove()); done(ok); }
  const mount = () => { document.body.appendChild(box); drawLive(); draw(); };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  window.__glassDebug.report = report;
  log('debug-on', { since: Math.round(T0) });
}
