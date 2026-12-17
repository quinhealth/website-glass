# Lunar website glass

The glass for the Lunar website, as one script for the Webflow site:

- **Hero glass**: four Lunar UI scenes printed on clear glass (Med rec, Analytics, Assistant, Claims), with a slow drifting camera.
- **Scroll handover**: as you scroll, the glass becomes a stack of real 3D liquid glass layers (three.js) with the app icons and the hospital plan.
- **Feature panel glass**: the merging and splitting glass layers in the dark feature panel. It only starts if the page has a `#fglass3d` element.

All the code comes from the v4 prototype ("Lunar website, glass hero v4").

## Use it in Webflow

1. In the hero section, add an empty div with the id `glass-stage` (the Lunar 27 test site already has one). The script fills it.
2. Add this before `</body>` (Site settings → Custom code, or through the Webflow MCP as a hosted script):

```html
<script src="https://cdn.jsdelivr.net/gh/quinhealth/website-glass@v0.2.1/dist/lunar-glass.js" defer></script>
```

Optional settings on the `#glass-stage` div:

| Attribute | What it does | Default |
| --- | --- | --- |
| `data-handover` | The section the glass stack settles beside as you scroll | `#about` |
| `data-feather` | The element the glass fades out above | `.media` |

### Light and dark

The script keeps `<html data-theme>` (read by the glass) and the `theme-dark` class on `#lunar-page` (which switches the Webflow color variables to their Dark mode) in step. Any element with `data-lunar-theme="light"`, `"dark"` or `"toggle"` works as a theme button. In code: `LunarGlass.setTheme('dark')`. The default is light.

### Debug mode

Add `?glassdebug` to any page URL (or run `localStorage.glassdebug = '1'` in the console to keep it on). A small panel shows the scroll progress, frame rate and recent events, and **Copy report** puts the full log on the clipboard: device, GPU, whether the script and fonts came from cache, when the glass started relative to the first scroll, settle-point moves, progress jumps, slow frames, layout shifts and the WebGL warm-up and first-frame times. Paste the report into a ticket when the hero misbehaves. Without the flag nothing is recorded.

## Platform page (dist/lunar-platform.js)

The Platform page's architecture sequence: the platform as a stack of Lunar glass layers that comes apart and returns layer by layer, then is sealed in a security shell. One file with the prebuilt three.js bundle (`vendor/three-lunar-r187.js`), the glass stack (`src/platform/arch-glass.js`) and the scroll sequence (`src/platform/arch.js`). The section's markup and styles are a code embed on the Webflow Platform page; the section stays hidden until this script runs. Source of truth for the design: the "Lunar website, Platform page" artifact.

```html
<script src="https://cdn.jsdelivr.net/gh/quinhealth/website-glass@v0.3.9/dist/lunar-platform.js" defer></script>
```

## Bold homepage (dist/lunar-home-bold.js)

The bold homepage (Webflow page `/home-bold`): the "new foundation" drawings (Today and Lunar), the beliefs list lined up with them, the white statement panel with the glass blueprint seen through it, and the blueprint-to-glass handover into the feature panel. One small script (`src/home-bold.js`), with its styles inlined. The blueprint traces the feature panel glass through hooks in `src/fglass.js` (`window.__fgx`), so the page also needs LunarGlass v0.4.0 or later; everything else works on its own.

```html
<script src="https://cdn.jsdelivr.net/gh/quinhealth/website-glass@v0.4.3/dist/lunar-home-bold.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/quinhealth/website-glass@v0.4.0/dist/lunar-glass.js" defer></script>
```

## Changes

- **0.4.5**: the WebGL glass asks for the default GPU rather than high-performance, since on dual-GPU Macs Chrome can drop a high-performance context while the page sits idle and rebuild it mid-scroll, which showed as flicker after the homepage had been left open a while. If the hero stack's context is lost anyway, it now stays on the CSS sheets for the rest of the visit instead of switching back to a restored canvas. The homepage's sliding nav Connect button now follows the scroll (0.4.4's trigger only fired on a fast scroll) and drops any hidden state Webflow left inline on the hero button it copies.
- **0.4.4**: homepage v5. The bold homepage script adds, where their elements exist: the "How it works" step drawings (into `.process .fd-ill`); the hero's Connect button sliding into the nav once it scrolls away; the closing section (`#endrev`), with the feature glass traced as a turning line blueprint behind the headline (desktop only); and the Lunar glow rising from the bottom of the screen toward the end of the page. The feature glass gets a `__fgx.morph` hook so the closing section can keep it whole once its panel has gone. The statement blueprint now adds its `window.__fgx` hooks to the closing section's instead of replacing them, so both blueprints draw when a page has both.
- **0.4.3**: phones (below 761px, and touch screens up to 1024px) skip the bold homepage's blueprint: no full-screen canvas and no per-frame hooks into the feature glass. The blueprint was never shown there, and with the WebGL glass running it pushed iOS Safari over its memory limit ("A problem repeatedly occurred"). The rest of the bold homepage is unchanged.

- **0.4.2**: the bold homepage's `pre` hook shifts the feature glass camera by adjusting the projection matrix directly (`elements[9]`) instead of calling `setViewOffset`, which misaligned the glass's transmission (refraction) buffer and showed as a dark square. `lunar-glass.js` is unchanged apart from its version string; 0.4.0 still works with it.

- **0.4.1**: the bold homepage blueprint draws each glass layer as a plate with depth (top and bottom edges, the two side edges, a solid face), with the bottom layer flat and dashed; its outline now sits outside the glass edge, not inside (a sign fix in `grow`). `lunar-glass.js` is unchanged apart from its version string; 0.4.0 still works with it.

- **0.4.0**: adds `dist/lunar-home-bold.js` for the bold homepage. The feature panel glass (`src/fglass.js`) gains three hooks for it: the glass outline is published as `window.__fgxState.loops` and passed to `window.__fgx.loops`, and `window.__fgx.pre` / `window.__fgx.frame` run before and after each render. Pages without `window.__fgx` behave exactly as before.

- **0.3.9**: on the warm mesh ground, the final "Applications" layer no longer washes out its app icons with an environment reflection: its top plate's reflection and clearcoat ease down as it comes into focus and as the shell seals, and from layer 8 on the scene's reflection dims a little. Earlier layers are unchanged.

- **0.3.8**: on phones the sealed stack and its final turn sit in the space between the panel top and the explainer sheet, rather than the centre of the whole panel, sized to fit there. The progress strip's "The full stack" and "Outer shell" states no longer clash.

- **0.3.7**: phones run the Platform panel edge to edge, with square corners, so it never fights the curve of the phone's screen. The WebGL ground reads its corner radius from `--pr` on the stage (default 16px); the Webflow page head sets `--pr:0` and zero margins below 768px.

- **0.3.6**: phones. The Platform panel's bottom edge follows the visible screen as Safari's bars show and hide (a cover in the page colour, `.vcov`, eases with `100dvh`, while the stage and glass canvas stay at `100lvh` so they never resize). A progress strip (`.prog`: "Layer 3 of 8" and nine marks) runs along the bottom of the panel and takes over from the scroll cue. The script adds both elements; their styles are in the Webflow page head.

- **0.3.5**: the Platform layer explainers slide in from the right with an eased fade, and drift slightly left as they leave; on wide screens the leader line follows the box. Reduced motion keeps the plain fade. As the sealed stack scrolls off, the panel takes a dusk shift: it darkens a little and its oranges hand over to the Assistant hues (`--dusk` on `.stage`, driving two layers the script adds, `.dusk` and `.dusk2`). The phone layout fix (stage at `100svh`, sheet inset inside the panel) is CSS in the Webflow embed.

- **0.3.3**: the stack's scroll-in turn runs the same way as the turn at the end, so the twist is one direction throughout; brighter, clearer glass on the warm mesh panel (from the Platform artifact).

- **0.3.2**: the Platform page warms its background as you scroll down to the stack, as the homepage does (`--warm` on `<html>`).

- **0.3.1**: the Platform layer copy is editable in Webflow. The sequence reads the "Architecture copy" block on the page (`.arch-copy`, one `[data-layer]` group per layer plus `shell`, with `.arch-layer-name`, `.arch-layer-label`, `.arch-layer-desc`, `.arch-layer-tags`); empty fields or a dash keep the built-in copy.

- **0.3.0**: adds `dist/lunar-platform.js` for the Platform page, including the fix for stale strips in the glass after a browser resize (the ground texture is reallocated when its size changes) and a body colour that three.js can read when it comes back as `color(srgb …)`.

- **0.2.0**: steadier scroll handover. The 3D glass compiles its shaders and draws one hidden frame while the page is idle, instead of on the first scroll into the stack (the likely cause of a one-off stutter on first visits). The settle point is measured on load, resize, font load and layout change rather than on every scroll, and eases if it moves mid-scroll. A scroll before the glass has started now starts it straight away. The back sheets and under-glow are laid out at start. Adds debug mode.
- **0.1.0**: first release.

## Develop

```sh
npm install
npm run build        # writes dist/lunar-glass.js
npm run demo         # then open http://localhost:5173/demo/
```

`demo/index.html` mirrors the Webflow build (same wrapper, classes and color variable names), so changes can be checked locally before release.

## Release

`dist/` is committed on purpose: jsDelivr serves the file straight from a tag.

1. Bump `version` in `package.json` and run `npm run build`.
2. Commit, then tag: `git tag v0.2.1 && git push --tags`.
3. In Webflow, point the script tag at the new tag.

To roll back, point Webflow at the previous tag. Never move a tag that's already in use: jsDelivr caches tagged files.

## Layout

```
src/index.js          entry: injects styles and markup into #glass-stage, starts everything
src/theme.js          light / dark switching
src/hero/engine.js    hero scenes and the scroll into the glass stack
src/hero/hero.css     scene styles (scoped to #gx)
src/hero/markup.js    the stage markup
src/hero/apps.js      app icon glyphs for the stack
src/stack3d.js        3D liquid glass stack (scroll handover)
src/debug.js          debug mode (?glassdebug)
src/fglass.js         feature panel glass
src/home-bold.js      bold homepage drawings and the glass blueprint
dist/lunar-glass.js   the built file Webflow loads
dist/lunar-home-bold.js  the bold homepage script
demo/index.html       local test page
```

## Size

About 640 KB raw, 178 KB gzipped (three.js is most of that). The script loads with `defer` and the glass boots once the page is idle, so the headline and page show first.

## Not in this version yet

- The headline word-by-word draw-in, the hero rule fade on scroll, and the feature panel's own markup and styles. These are page polish and will move across next.
- Demo-only tools from the prototype (Grid, Intro, the Glass settings box) are left out on purpose.
