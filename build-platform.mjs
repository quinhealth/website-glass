/* Builds dist/lunar-platform.js for the Webflow Platform page: the prebuilt three.js bundle (vendor/three-lunar-r187.js,
   with the RoundedBoxGeometry and RoomEnvironment add-ons), the glass stack (src/platform/arch-glass.js) and the scroll
   sequence (src/platform/arch.js), minified into one file. */
import { transform } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const three = readFileSync('vendor/three-lunar-r187.js', 'utf8');
const own = readFileSync('src/platform/arch-glass.js', 'utf8') + ';\n' + readFileSync('src/platform/arch.js', 'utf8');
const { code } = await transform(own, { minify: true, target: 'es2020', legalComments: 'none' });
const out = `/*! Lunar website platform v${version} | three.js (MIT, Three.js Authors) */\n` + three + ';\n' + code;
writeFileSync('dist/lunar-platform.js', out);
console.log(`dist/lunar-platform.js v${version}: ${(out.length / 1024).toFixed(0)} KB, ${(gzipSync(out).length / 1024).toFixed(0)} KB gzipped`);
