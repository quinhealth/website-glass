/* Builds dist/lunar-glass.js: one minified IIFE with three.js, the glass modules and the hero styles inlined. */
import { build } from 'esbuild';
import { readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
await build({
  entryPoints: ['src/index.js'], bundle: true, minify: true, format: 'iife', target: 'es2020',
  loader: { '.css': 'text' }, define: { __VERSION__: JSON.stringify(version) }, legalComments: 'eof',
  outfile: 'dist/lunar-glass.js', logLevel: 'info'
});
const out = readFileSync('dist/lunar-glass.js');
console.log(`dist/lunar-glass.js v${version}: ${(statSync('dist/lunar-glass.js').size / 1024).toFixed(0)} KB, ${(gzipSync(out).length / 1024).toFixed(0)} KB gzipped`);
