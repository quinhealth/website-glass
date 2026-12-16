/* Builds dist/lunar-home-bold.js for the Webflow bold homepage (/home-bold): src/home-bold.js as one minified IIFE.
   It draws the glass blueprint through the hooks in src/fglass.js (window.__fgx), so it is used with LunarGlass v0.4.0 or later. */
import { build } from 'esbuild';
import { readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
await build({
  entryPoints: ['src/home-bold.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'none',
  banner: { js: `/*! Lunar website bold homepage v${version} */` }, outfile: 'dist/lunar-home-bold.js', logLevel: 'info'
});
const out = readFileSync('dist/lunar-home-bold.js');
console.log(`dist/lunar-home-bold.js v${version}: ${(statSync('dist/lunar-home-bold.js').size / 1024).toFixed(0)} KB, ${(gzipSync(out).length / 1024).toFixed(0)} KB gzipped`);
