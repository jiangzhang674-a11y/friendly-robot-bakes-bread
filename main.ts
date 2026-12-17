import fs from 'node:fs';
import path from 'node:path';

const source = path.join(process.cwd(), 'friendly-robot-bakes-bread.png');
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const destination = path.join(output, 'entry.png');
const image = fs.readFileSync(source);
const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
if (!image.subarray(0, 8).equals(signature)) throw new Error('Entry must be a PNG image');
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== 1024 || height !== 1024) throw new Error('Expected 1024x1024 PNG, got ' + width + 'x' + height);
if (image.length > 1048576) throw new Error('PNG must be at most 1 MiB');
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(destination, image);
console.log('Wrote ' + destination + ' (' + width + 'x' + height + ', ' + image.length + ' bytes)');
