import fs from 'node:fs';
import path from 'node:path';

const IMAGE_HOST = /https?:\/\/(?:img\.travel\.rakuten\.co\.jp|trvimg\.r10s\.jp)\/[^\s"'<>\x60]+/g;
const extensions = new Set(['.mdx', '.astro', '.ts', '.json']);

export function validateRakutenPhotoPolicy(root = process.cwd()) {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/data/rakuten-photo-api.json'), 'utf8'));
  const hotels = manifest.hotels;
  const allowed = new Set(Object.values(hotels).flatMap(h => [h.hotelImageUrl, h.roomImageUrl]).filter(Boolean));
  const errors = [];
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/data/rakuten-hotels.json'), 'utf8'));
  for (const hotel of catalog) {
    if (!hotel.imageUrl) continue;
    if (hotels[String(hotel.hotelNo)]?.hotelImageUrl !== hotel.imageUrl) {
      errors.push('Catalog image is not the API response for hotel ' + hotel.hotelNo);
    }
  }
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { visit(file); continue; }
      if (!extensions.has(path.extname(file))) continue;
      const text = fs.readFileSync(file, 'utf8');
      const relative = path.relative(root, file);
      for (const match of text.matchAll(IMAGE_HOST)) {
        const url = match[0].replace(/[),;\]}]+$/, '');
        if (!allowed.has(url)) errors.push(relative + ': unverified Rakuten image ' + url);
      }
      if (!file.endsWith('.source.json')) continue;
      const meta = JSON.parse(text);
      if (meta.creator !== '楽天トラベル' && meta.provider?.nameJa !== '楽天トラベル') continue;
      const record = hotels[String(meta.hotelNo)];
      if (meta.sourceMethod !== 'Rakuten Travel API' ||
          !['hotelImageUrl', 'roomImageUrl'].includes(meta.apiField) ||
          !record?.[meta.apiField] || record[meta.apiField] !== meta.imageSourceUrl) {
        errors.push(relative + ': Rakuten image lacks matching API provenance');
      }
    }
  }
  visit(path.join(root, 'src'));
  if (errors.length) throw new Error('Rakuten photo policy:\n' + errors.slice(0, 30).join('\n'));
}
