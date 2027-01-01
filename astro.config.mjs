import rakutenAffiliateIds from './src/data/rakuten-affiliate-build.mjs';
// @ts-check

import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { defineConfig, fontProviders } from 'astro/config';
import { validateRakutenPhotoPolicy } from './src/utils/rakuten-photo-policy.mjs';

validateRakutenPhotoPolicy();

// Generate display derivatives only in the build output; original URLs remain valid.
function optimizePublishedImages() {
	return {
		name: 'optimize-published-images',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const sharp = (await import('sharp')).default;
				const root = path.resolve(fileURLToPath(dir));
				const generated = new Map();
				let count = 0;
				async function optimize(src) {
					if (!src.startsWith('/') || src.startsWith('//') || !/\.(?:jpe?g|png)$/i.test(src)) return null;
					let decoded;
					try { decoded = decodeURIComponent(src); } catch { return null; }
					const input = path.resolve(root, '.' + decoded);
					if (!input.startsWith(root + path.sep)) return null;
					if (generated.has(input)) return generated.get(input);
					try {
						const original = await fs.promises.readFile(input);
						if (original.length < 200_000) { generated.set(input, null); return null; }
						const meta = await sharp(original, { animated: true }).metadata();
						if ((meta.pages || 1) > 1) { generated.set(input, null); return null; }
						const result = await sharp(original).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
						if (result.length >= original.length) { generated.set(input, null); return null; }
						const hash = createHash('sha256').update(original).update('1600-webp-q82-v1').digest('hex').slice(0, 24);
						const output = path.join(root, '_optimized', `${hash}.webp`);
						await fs.promises.mkdir(path.dirname(output), { recursive: true });
						await fs.promises.writeFile(output, result);
						const url = `/_optimized/${hash}.webp`;
						generated.set(input, url);
						count++;
						return url;
					} catch (error) {
						logger.warn(`Image optimization skipped for ${src}: ${error.message}`);
						generated.set(input, null);
						return null;
					}
				}
				// Astro may discard the original when the same import also uses an image transform.
				// Resolve only an exact name + source hash, including URLs in the comparison gallery.
				const assetDir = path.join(root, '_astro');
				const assets = new Set(await fs.promises.readdir(assetDir));
				const replacements = new Map();
				async function resolveGalleryImages(html) {
					const urls = new Set(html.match(/\/_astro\/[^/"'<>?\s]+?\.(?:webp|png|jpe?g)(?=["'<\s?&\\])/gi));
					for (const url of urls) {
						let name;
						try { name = decodeURIComponent(url.slice(8)); } catch { continue; }
						if (assets.has(name) || !/\.[\w-]{8}\.\w+$/.test(name)) continue;
						if (!replacements.has(name)) {
							const prefix = path.parse(name).name + '_';
							let best = '', width = 0;
							for (const file of assets) {
								if (!file.startsWith(prefix) || !/^[\w-]+\.webp$/.test(file.slice(prefix.length))) continue;
								const meta = await sharp(path.join(assetDir, file)).metadata();
								if (meta.width && meta.width > width) { best = file; width = meta.width; }
							}
							replacements.set(name, best);
						}
						const found = replacements.get(name);
						if (found) html = html.replaceAll(url, '/_astro/' + encodeURIComponent(found));
					}
					return html;
				}
				async function visit(folder) {
					for (const entry of await fs.promises.readdir(folder, { withFileTypes: true })) {
						const file = path.join(folder, entry.name);
						if (entry.isDirectory()) { if (entry.name !== '_optimized') await visit(file); continue; }
						if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
						const raw = await fs.promises.readFile(file, 'utf8');
						const html = await resolveGalleryImages(raw);
						let next = '', last = 0;
						for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
							const tag = match[0];
							if (/\s(?:srcset|usemap)\s*=/i.test(tag)) continue;
							const src = tag.match(/\ssrc=(['"])([^'"]+)\1/i);
							if (!src) continue;
							const optimized = await optimize(src[2]);
							if (!optimized) continue;
							next += html.slice(last, match.index) + tag.replace(src[0], ` src=${src[1]}${optimized}${src[1]}`);
							last = match.index + tag.length;
						}
						if (last || html !== raw) await fs.promises.writeFile(file, next + html.slice(last));
					}
				}
				await visit(root);
				logger.info(`Generated ${count} WebP display images.`);
			},
		},
	};
}

// 公開済み日本語記事が存在する都道府県・月・市町村パスを自動集計（サイトマップの薄いページ除外用）
const activePrefs = new Set();
const activeMonths = new Set();
const allPrefIds = new Set();
const allCityPaths = new Set();

try {
	const prefFile = fs.readFileSync(path.resolve('./src/data/prefectures.ts'), 'utf8');
	for (const m of prefFile.matchAll(/id:\s*['"]([a-z-]+)['"]/g)) {
		allPrefIds.add(m[1]);
	}

	const citiesFile = fs.readFileSync(path.resolve('./src/data/cities.ts'), 'utf8');
	for (const block of citiesFile.split(/\{/).slice(1)) {
		const idM = block.match(/id:\s*['"]([a-z0-9-]+)['"]/);
		const prefM = block.match(/prefId:\s*['"]([a-z-]+)['"]/);
		if (idM && prefM) {
			allCityPaths.add(`/${prefM[1]}/${idM[1]}/`);
		}
	}

	const articlesDir = path.resolve('./src/content/articles');
	for (const file of fs.readdirSync(articlesDir)) {
		if (!file.endsWith('.mdx')) continue;
		const content = fs.readFileSync(path.join(articlesDir, file), 'utf8');
		const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
		if (!fmMatch) continue;
		const fm = fmMatch[1];
		if (/^draft:\s*true\b/m.test(fm)) continue;
		if (/^lang:\s*['"]?en['"]?/m.test(fm)) continue;

		const prefMatch = fm.match(/^pref:\s*['"]?([a-z-]+)['"]?/m);
		if (prefMatch) activePrefs.add(prefMatch[1]);

		const seasonMatch = fm.match(/^season:\s*['"]?([^\r\n'"]+)['"]?/m);
		if (seasonMatch) {
			for (const mm of seasonMatch[1].matchAll(/(\d{1,2})月/g)) {
				activeMonths.add(mm[1]);
			}
		}
	}
} catch (err) {
	console.warn('[sitemap-filter] Failed to scan articles:', err);
}

const EXCLUDED_EXACT_PATHS = new Set([
	'/404/',
	'/preview-timeline/',
	'/preview-timeline-wide/',
	'/preview-headings/',
	'/tokyo/dokokani-nannichimae/',
	'/miyagi/dokokani-furukawa-yubikan-1night-2days/',
	'/special/spot-editorial-sample/',
]);

// https://astro.build/config
export default defineConfig({
	site: 'https://tavi-navi.net',
	trailingSlash: 'always',
	i18n: {
		defaultLocale: 'ja',
		locales: ['ja', 'en'],
		routing: {
			prefixDefault: false,
		},
	},
	build: {
		inlineStylesheets: 'auto',
	},
	integrations: [rakutenAffiliateIds(), 
		mdx(),
		optimizePublishedImages(),
		sitemap({
			filter: (page) => {
				const pathname = new URL(page).pathname;
				if (/^\/en(?:\/|$)/.test(pathname) || EXCLUDED_EXACT_PATHS.has(pathname)) {
					return false;
				}
				if (/^\/[^/]+\/[^/]+\/\d+\/$/.test(pathname)) {
					return false;
				}
				if (/^\/(?!season\/)[^/]+\/\d{1,2}\/$/.test(pathname)) {
					return false;
				}
				if (allCityPaths.has(pathname)) {
					return false;
				}
				const prefMatch = pathname.match(/^\/([a-z-]+)\/$/);
				if (prefMatch && allPrefIds.has(prefMatch[1]) && !activePrefs.has(prefMatch[1])) {
					return false;
				}
				const seasonMatch = pathname.match(/^\/season\/(\d{1,2})\/$/);
				if (seasonMatch && !activeMonths.has(seasonMatch[1])) {
					return false;
				}
				const stationMatch = pathname.match(/^\/special\/dokokanibyun\/station\/([^/]+)\/$/);
				if (stationMatch && stationMatch[1] !== 'akita' && stationMatch[1] !== 'tazawako') {
					return false;
				}
				return true;
			},
		}),
		icon(),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
