import fs from 'node:fs';
import path from 'node:path';

const entryImage = new URL('./friendly-robot-bakes-bread.png', import.meta.url);
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputImage = path.join(outputDirectory, 'entry.png');
const pngHeader = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function readArtwork(filePath: URL): Buffer {
  const bytes = fs.readFileSync(filePath);
  if (!bytes.subarray(0, pngHeader.length).equals(pngHeader)) {
    throw new Error('The artwork must be a PNG file');
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== 1024 || height !== 1024) {
    throw new Error('The artwork must be 1024x1024, received ' + width + 'x' + height);
  }
  if (bytes.byteLength > 1_048_576) {
    throw new Error('The artwork must be at most 1 MiB');
  }
  return bytes;
}

function render(): void {
  const artwork = readArtwork(entryImage);
  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.writeFileSync(outputImage, artwork);
}

render();
