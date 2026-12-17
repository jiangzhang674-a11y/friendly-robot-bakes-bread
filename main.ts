import fs from 'node:fs';
import path from 'node:path';
const source = path.join(process.cwd(), 'friendly-robot-bakes-bread.png');
const out = '/output/entry.png';
fs.mkdirSync('/output', { recursive: true });
fs.copyFileSync(source, out);
