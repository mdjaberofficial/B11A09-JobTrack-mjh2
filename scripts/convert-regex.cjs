const fs = require('fs');
const path = require('path');

function log(...args) { console.log('[convert-regex]', ...args); }

function removeBracedBlock(str, startIdx) {
  let i = startIdx;
  if (str[i] !== '{') return -1;
  let depth = 0;
  for (; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) return i + 1;
    }
  }
  return -1;
}

function removeInterfaceAndTypes(source) {
  let s = source;
  const interfaceRegex = /(export\s+)?interface\s+[A-Za-z0-9_$]+\s*\{/g;
  let m;
  while ((m = interfaceRegex.exec(s))) {
    const start = m.index;
    const bracePos = s.indexOf('{', start);
    const endPos = removeBracedBlock(s, bracePos);
    if (endPos > bracePos) {
      s = s.slice(0, start) + s.slice(endPos);
      interfaceRegex.lastIndex = start;
    } else break;
  }

  const typeAliasRegex = /(export\s+)?type\s+[A-Za-z0-9_$]+\s*=\s*/g;
  while ((m = typeAliasRegex.exec(s))) {
    const start = m.index;
    // remove until next semicolon
    const semi = s.indexOf(';', start);
    if (semi > start) {
      s = s.slice(0, start) + s.slice(semi + 1);
      typeAliasRegex.lastIndex = start;
    } else break;
  }

  return s;
}

function stripTypes(content) {
  let s = content;
  // remove import type lines
  s = s.replace(/^import\s+type[\s\S]*?;\s*$/gm, '');
  // remove export type/interface blocks
  s = removeInterfaceAndTypes(s);
  // remove generic params like Foo<Bar> after identifier
  s = s.replace(/([A-Za-z0-9_\)\]\>])<[^>]+>/g, '$1');
  // remove 'as Type' assertions
  s = s.replace(/\s+as\s+[^\s;,\)\]]+/g, '');
  // remove inline type annotations in params and vars: ': Type' before = , ) , ; or ,
  s = s.replace(/:\s*([A-Za-z0-9_\.{\}\[\]\<\>\|\s,'"&?]+)/g, '');
  // remove return type on functions: ') : Type' -> ')'
  s = s.replace(/\)\s*:\s*[^\s\{\=>]+/g, ')');
  // remove React.FC and similar annotations
  s = s.replace(/:\s*React\.FC(?:<[^>]+>)?/g, '');
  s = s.replace(/:\s*FC(?:<[^>]+>)?/g, '');
  // remove remaining type-only imports like 'import { X } from "x";' where X is only used as type - hard to detect; skip
  return s;
}

function walkSync(dir, filelist = []) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (f === 'node_modules') continue;
      walkSync(full, filelist);
    } else {
      if (/\.d\.ts$/.test(full)) continue;
      if (/\.(ts|tsx)$/.test(full) && !/node_modules/.test(full)) filelist.push(full.replace(/\\/g, '/'));
    }
  }
  return filelist;
}

const files = walkSync(path.join(process.cwd(), 'src'));

if (!files.length) {
  log('No files to convert.');
  process.exit(0);
}

for (const file of files) {
  try {
    const ext = path.extname(file);
    const src = fs.readFileSync(file, 'utf8');
    const out = stripTypes(src);
    const outExt = ext === '.tsx' ? '.jsx' : '.js';
    const outPath = file.slice(0, -ext.length) + outExt;
    fs.writeFileSync(outPath, out, 'utf8');
    fs.unlinkSync(file);
    log('Converted', file, '→', outPath);
  } catch (err) {
    console.error('Error processing', file, err);
  }
}

log('Done. Please run the app and check for remaining type usages.');
