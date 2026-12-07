// Copies chosen photos from the HDS Portfolio folder into public/projects/<slug>/, resized for the web.
// The source folder is read only. sharp drops all metadata (EXIF, GPS) by default.
// Usage: node scripts/import-portfolio.mjs "J:/Shared drives/TMF-Developer/HDS/Portfolio HDS"
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const src = process.argv[2];
if (!src) throw new Error('Give the Portfolio HDS folder as the first argument');
const out = path.resolve('public/projects');

// Chosen by Dobby on 2026-12-07. Left out on purpose: drawing sheets with certifier stamps or addresses,
// the aerial photo (shows neighbours), real-estate agency photos (their copyright), and the site-visit photos.
const manifest = {
  'park-view-summer-duet': {
    dir: 'Park view Summer Duet - 26 Lavarack St, Ryde, NSW 2112',
    files: ['Frontage Dual 26 Lavarack St Ryde NSW 2112.png', '3.jpg', '2.jpg', '4.jpg', '10.jpg', '5.jpg', '7.jpg', '8.jpg', '9.jpg'],
  },
  'la-casa-rose-bay': {
    dir: 'La casa Rose Bay',
    files: [
      'La Casa Rose Bay corner view.jpg',
      'La Casa Rose Bay view.jpg',
      'La Casa Rose Bay pool.jpg',
      'La Casa Rose Bay living view Habour Bridge.jpg',
      'La Casa Rose Bay kitchen.jpg',
      'La Casa Rose Bay dining.jpg',
      'La Casa Rose Bay living.jpg',
      'La Casa Rose Bay Piano.jpg',
      'La Casa Rose Bay living view CBD from Balcony.jpg',
    ],
  },
  'east-hill-twins': {
    dir: 'East Hill Twins',
    files: ['image (5).jpg', '02.jpg', 'image (1).jpg', 'image (3).jpg', 'image.jpg', 'image (4).jpg', 'image (9).jpg', '03.jpg'],
  },
  'barley-twist-house': {
    dir: 'Barley Twist House',
    files: ['view 5 render 2.png', 'view 5 render.png', 'View 01-redner.png', 'View 02-redner.png', 'View 04-redner.png', 'view 02 render.png', 'Option 1.png'],
  },
};

const report = [];
let missing = 0;
for (const [slug, { dir, files }] of Object.entries(manifest)) {
  fs.mkdirSync(path.join(out, slug), { recursive: true });
  for (const [i, f] of files.entries()) {
    const from = path.join(src, dir, f);
    if (!fs.existsSync(from)) {
      console.warn(`WARNING: not found, skipped: ${from}`);
      missing++;
      continue;
    }
    const name = `${String(i + 1).padStart(2, '0')}.jpg`;
    // Some originals are letterboxed with dark grey bars: trim them when the corner pixel is dark.
    const { data: corner } = await sharp(from).extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
    const dark = (corner[0] + corner[1] + corner[2]) / 3 < 70;
    const input = dark ? await sharp(from).trim({ threshold: 25 }).toBuffer() : from;
    if (dark) console.log(`trimmed dark bars: ${dir}/${f}`);
    const info = await sharp(input)
      .rotate()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(out, slug, name));
    report.push({ slug, name, from: f, width: info.width, height: info.height, kb: Math.round(info.size / 1024) });
  }
}
console.table(report);
const wanted = Object.values(manifest).reduce((n, p) => n + p.files.length, 0);
console.log(`Wanted ${wanted}, written ${report.length}, missing ${missing}`);
// Sizes only, without the source file names (some contain street addresses). Read by lib/portfolio.ts.
const sizes = Object.fromEntries(report.map((r) => [`/projects/${r.slug}/${r.name}`, [r.width, r.height]]));
fs.writeFileSync(path.resolve('lib/portfolio-sizes.json'), JSON.stringify(sizes, null, 2) + '\n');
