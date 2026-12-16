// Renders tools/app-icon.svg into the home-screen icons in public/.
// Run from the project root: node tools/make-icons.mjs
import sharp from 'sharp';
const sizes = { 'apple-touch-icon.png': 180, 'icon-192.png': 192, 'icon-512.png': 512 };
for (const [name, size] of Object.entries(sizes)) {
  await sharp('tools/app-icon.svg', { density: 600 }).resize(size, size).png().toFile(`public/${name}`);
  console.log(`public/${name} ${size}x${size}`);
}
