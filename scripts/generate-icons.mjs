// Generate PWA PNG icons from icon.svg (run in CI before build)
import sharp from 'sharp';

const jobs = [
  ['icon.svg', 192, 'public/icon-192.png'],
  ['icon.svg', 512, 'public/icon-512.png'],
  ['icon.svg', 512, 'public/icon-maskable-512.png'],
  ['icon.svg', 180, 'public/apple-touch-icon.png'],
];
for (const [src, size, out] of jobs) {
  await sharp(src, { density: 300 }).resize(size, size).png().toFile(out);
  console.log('generated', out);
}
