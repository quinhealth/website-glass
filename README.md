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
<script src="https://cdn.jsdelivr.net/gh/quinhealth/website-glass@v0.2.0/dist/lunar-glass.js" defer></script>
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

## Changes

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
dist/lunar-glass.js   the built file Webflow loads
demo/index.html       local test page
```

## Size

About 640 KB raw, 178 KB gzipped (three.js is most of that). The script loads with `defer` and the glass boots once the page is idle, so the headline and page show first.

## Not in this version yet

- The headline word-by-word draw-in, the hero rule fade on scroll, and the feature panel's own markup and styles. These are page polish and will move across next.
- Demo-only tools from the prototype (Grid, Intro, the Glass settings box) are left out on purpose.
