/* Light / dark theme for the Webflow build.
   The glass reads <html data-theme="dark">; the Webflow tokens switch through the "theme-dark" class
   (it carries the Dark mode of the "Lunar color" variable collection). This keeps both in step.
   Any element with data-lunar-theme="light" | "dark" | "toggle" becomes a theme button. */
const KEY = 'lunarTheme';
export function setTheme(t) {
  const dark = t === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const page = document.getElementById('lunar-page') || document.body;
  page.classList.toggle('theme-dark', dark);
  document.querySelectorAll('[data-lunar-theme]').forEach(b => { const v = b.getAttribute('data-lunar-theme'); if (v !== 'toggle') b.setAttribute('aria-pressed', String(v === (dark ? 'dark' : 'light'))); });
  try { localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch (e) {}
}
export function wireThemeButtons() {
  let saved = 'light'; try { saved = localStorage.getItem(KEY) || 'light'; } catch (e) {} /* default light, as in the prototypes */
  setTheme(saved);
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-lunar-theme]'); if (!b) return;
    e.preventDefault(); const v = b.getAttribute('data-lunar-theme');
    setTheme(v === 'toggle' ? (document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark') : v);
  });
}
