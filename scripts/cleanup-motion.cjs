const fs = require('fs');
const path = require('path');

function walk(dir, list = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (name === 'node_modules') continue;
      walk(full, list);
    } else if (/\.jsx$/.test(full)) list.push(full);
  }
  return list;
}

const files = walk(path.join(process.cwd(), 'src'));
for (const file of files) {
  let s = fs.readFileSync(file, 'utf8');
  const orig = s;
  // replace <motion.xxx with <div and closing tags
  s = s.replace(/<\/?motion\./g, (m) => m.startsWith('</') ? '</div' : '<div');
  // remove initial/animate/transition props (simple, non-nested)
  s = s.replace(/\s+(initial|animate|transition)={[^}]*}/g, '');
  // remove import of motion if present
  s = s.replace(/import\s+\{?\s*motion\s*\}?\s+from\s+['"][^'"]+['"];?\s*/g, '');
  if (s !== orig) {
    fs.writeFileSync(file, s, 'utf8');
    console.log('[cleanup-motion] fixed', file);
  }
}

console.log('cleanup complete');
