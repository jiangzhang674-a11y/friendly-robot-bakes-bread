import fs from 'node:fs';
import path from 'node:path';

const artworkPath = path.resolve('friendly-robot-bakes-bread.png');
const renderFolder = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const finalFrame = path.join(renderFolder, 'entry.png');
const artworkBytes = fs.readFileSync(artworkPath);
const pngMagic = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
if (!artworkBytes.subarray(0, 8).equals(pngMagic)) throw new Error('The artwork is not PNG');
const pixelWidth = artworkBytes.readUInt32BE(16);
const pixelHeight = artworkBytes.readUInt32BE(20);
if (pixelWidth !== 1024 || pixelHeight !== 1024) throw new Error('Artwork must be square 1024 pixels');
if (artworkBytes.byteLength > 1048576) throw new Error('Artwork exceeds the one MiB limit');
fs.mkdirSync(renderFolder, { recursive: true });
fs.writeFileSync(finalFrame, artworkBytes);
process.stdout.write('Prepared valid robot-bread artwork at ' + finalFrame + '
');
