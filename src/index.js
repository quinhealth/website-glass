/* Lunar website glass — one script for the Webflow site.
   Mounts the hero glass into the element marked data-lunar-glass="hero" (the empty #glass-stage box in Webflow),
   then starts the 3D liquid glass: the hero scroll handover (stack3d) and, if the page has a #fglass3d element,
   the feature panel glass (fglass). Styles are injected by this script, so Webflow needs only the one <script> tag.

   Optional attributes on the host element:
     data-handover=".thesis"   the section the glass stack settles beside as you scroll (default "#about")
     data-feather=".media"     the element the glass fades out above (default ".media")
*/
import css from './hero/hero.css';
import markup from './hero/markup.js';
import { runHero } from './hero/engine.js';
import { defineApps } from './hero/apps.js';
import { setTheme, wireThemeButtons } from './theme.js';
import { startDebug } from './debug.js';

const VERSION = __VERSION__;
startDebug(VERSION); /* only with ?glassdebug in the URL; see src/debug.js */

function addOnce(id, make) { if (!document.getElementById(id)) document.head.appendChild(Object.assign(make(), { id })); }

function mount() {
  /* Inter is the product UI face printed on the glass (the page itself uses Messina Sans from Webflow) */
  addOnce('lunar-glass-inter', () => Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap' }));
  addOnce('lunar-glass-css', () => Object.assign(document.createElement('style'), { textContent: css }));
  wireThemeButtons();
  const host = document.querySelector('[data-lunar-glass="hero"]') || document.getElementById('glass-stage');
  if (!host || host.querySelector('#gx')) return;
  host.setAttribute('data-lunar-glass', 'hero');
  host.insertAdjacentHTML('afterbegin', markup);
  defineApps();
  runHero(host, { handover: host.dataset.handover, feather: host.dataset.feather });
}

window.LunarGlass = { version: VERSION, setTheme, mount };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

/* the 3D glass modules start themselves: stack3d waits for the hero stage, fglass looks for #fglass3d */
import './stack3d.js';
import './fglass.js';
