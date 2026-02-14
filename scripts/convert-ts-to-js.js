const fs = require('fs');
const path = require('path');
const glob = require('glob');
const { transform } = require('@sucrase/core');

function log(...args) { console.log('[convert]', ...args); }

const patterns = ['src/**/*.ts', 'src/**/*.tsx'];
const files = patterns.flatMap(p => glob.sync(p, { nodir: true, ignore: ['**/node_modules/**', 'src/**/*.d.ts'] }));

if (!files.length) {
  log('No .ts/.tsx files found.');
  process.exit(0);
}

for (const file of files) {
  const ext = path.extname(file);
  if (ext === '.d.ts') continue;
  const src = fs.readFileSync(file, 'utf8');
  let transformed;
  try {
    transformed = transform(src, { transforms: ['typescript', 'jsx'], production: false }).code;
  } catch (err) {
    console.error('Failed to transform', file, err);
    process.exitCode = 1;
    continue;
  }

  const outExt = ext === '.tsx' ? '.jsx' : '.js';
  const outPath = file.slice(0, -ext.length) + outExt;

  fs.writeFileSync(outPath, transformed, 'utf8');
  fs.unlinkSync(file);
  log('Converted', file, '→', outPath);
}

log('Conversion complete.');
