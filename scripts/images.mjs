// art/*.png -> public/img/<name>-<width>.webp, plus src/data/images.json with the real sizes.
// Run after adding or changing a picture: npm run images
import sharp from 'sharp';
import fs from 'node:fs';
const out = 'public/img'; fs.mkdirSync(out, { recursive: true });
const sizes = {};
for (const dir of ['art/3d', 'art/work', 'art/reel']) {
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.png'))) {
    const name = f.slice(0, -4);
    const { width, height } = await sharp(`${dir}/${f}`).metadata();
    const widths = (dir === 'art/reel' ? [Math.min(460, width)] : [...new Set([420, 560, 760, 1200].filter((w) => w < width).concat(Math.min(width, 1600)))]);
    for (const w of widths) await sharp(`${dir}/${f}`).resize(w).webp({ quality: dir === 'art/3d' ? 82 : w < 600 ? 58 : 78 }).toFile(`${out}/${name}-${w}.webp`);
    sizes[name] = { width, height, widths };
  }
}
fs.writeFileSync('src/data/images.json', JSON.stringify(sizes));
console.log(Object.keys(sizes).length, 'pictures');
