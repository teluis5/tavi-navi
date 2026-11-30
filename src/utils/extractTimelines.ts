import fs from 'node:fs';
import path from 'node:path';

export interface QuickStep {
  time?: string;
  title: string;
  leadHeading?: string;
  categoryLabel?: string;
  areaLabel?: string;
  image?: string;
  imageCredit?: string;
  extraImages?: string[];
  alternativesCount?: number;
  alternativeLabels?: string[];
  alternativeThumbs?: { label: string; image: string; credit?: string }[];
  transitMethod?: string;
  isHotel?: boolean;
}

export interface QuickDay {
  dayNumber: number;
  title: string;
  steps: QuickStep[];
}

export interface QuickBudget {
  shinkansen?: string;
  hotel?: string;
  localTransit?: string;
  meals?: string;
}

export interface QuickCourseSummary {
  id: string;
  slug: string;
  url: string;
  title: string;
  description: string;
  pref: string;
  duration: string;
  season?: string;
  departure?: string;
  heroImage?: string;
  galleryImages: string[];
  credits: string[];
  hasSampleImage: boolean;
  tags: string[];
  isDokokani: boolean;
  isOnsen: boolean;
  isNoCar: boolean;
  days: QuickDay[];
  budget?: QuickBudget;
}

function extractBalanced(src: string, openIdx: number, openChar: string, closeChar: string): string | null {
  if (src[openIdx] !== openChar) return null;
  let depth = 0;
  let inStr: string | null = null;
  let escaped = false;

  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === inStr) {
        inStr = null;
      }
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      inStr = ch;
      continue;
    }

    if (ch === '/' && src[i + 1] === '/') {
      const nl = src.indexOf('\n', i);
      if (nl === -1) break;
      i = nl;
      continue;
    }

    if (ch === openChar) {
      depth++;
    } else if (ch === closeChar) {
      depth--;
      if (depth === 0) {
        return src.slice(openIdx, i + 1);
      }
    }
  }
  return null;
}

/**
 * Parse MDX image imports into a map of variableName -> '/src/...' posix path.
 */
function parseImageImports(mdx: string, filePath: string): Record<string, string> {
  const map: Record<string, string> = {};
  const projectRoot = process.cwd();
  const dir = path.dirname(filePath);
  const re = /^import\s+(\w+)\s+from\s+['"]([^'"]+\.(?:jpg|jpeg|png|webp|avif))['"]\s*;?/gim;
  let m: RegExpExecArray | null;
  while ((m = re.exec(mdx)) !== null) {
    const varName = m[1];
    const relPath = m[2];
    const abs = path.resolve(dir, relPath);
    const relFromRoot = path.relative(projectRoot, abs).replace(/\\/g, '/');
    if (relFromRoot.startsWith('src/')) {
      map[varName] = `/${relFromRoot}`;
    }
  }
  return map;
}

function evalJsLiteral(literal: string, importMap: Record<string, string>): any {
  try {
    const proxyScope = new Proxy(
      {},
      {
        has: () => true,
        get: (_target, prop) => {
          if (typeof prop === 'string' && prop in importMap) return importMap[prop];
          if (prop === 'undefined') return undefined;
          if (prop === 'true') return true;
          if (prop === 'false') return false;
          if (prop === 'null') return null;
          return null;
        },
      }
    );
    const fn = new Function('scope', `with (scope) { return (${literal}); }`);
    return fn(proxyScope);
  } catch {
    return null;
  }
}

function pickImageStrings(raw: any): string[] {
  const out: string[] = [];
  const pushIfValid = (val: any) => {
    if (typeof val === 'string' && val.trim()) {
      const s = val.trim();
      if (!out.includes(s)) out.push(s);
    }
  };
  if (raw?.image) pushIfValid(raw.image);
  if (Array.isArray(raw?.images)) {
    for (const item of raw.images) {
      if (typeof item === 'string') pushIfValid(item);
      else if (item && typeof item === 'object') {
        pushIfValid(item.image || item.src);
      }
    }
  }
  return out;
}

function normalizeCreditName(raw?: string, imgUrl?: string): string | undefined {
  if (imgUrl && imgUrl.includes('rakuten.co.jp')) {
    return '楽天トラベル';
  }
  if (!raw) return undefined;
  const cleaned = raw.replace(/^写真提供[：:]\s*/u, '').trim();
  if (!cleaned) return undefined;
  if (cleaned === 'Akita Prefecture' || cleaned.includes('秋田県観光連盟')) {
    return '一般社団法人 秋田県観光連盟';
  }
  if (cleaned.includes('JR東日本') && cleaned.includes('イメージ')) {
    return '一般社団法人 秋田県観光連盟';
  }
  return cleaned;
}

function normalizeStep(raw: any): { step: QuickStep; credits: string[]; hasSample: boolean } {
  const alts: any[] = Array.isArray(raw?.alternatives) ? raw.alternatives : [];
  const altLabels = alts
    .map((a) => String(a?.alternativeLabel || a?.title || '').trim())
    .filter(Boolean);

  const collectedCredits: string[] = [];
  const addCredit = (c?: string) => {
    if (c && !collectedCredits.includes(c)) collectedCredits.push(c);
  };
  let hasSample = Boolean(raw?.isImageSample);

  const ownImgs = pickImageStrings(raw);
  const stepCredit = normalizeCreditName(raw?.imageCredit, ownImgs[0]);
  if (ownImgs.length > 0) addCredit(stepCredit);

  const altThumbs: { label: string; image: string; credit?: string }[] = [];
  for (const a of alts) {
    if (a?.isImageSample) hasSample = true;
    const imgs = pickImageStrings(a);
    if (imgs.length > 0) {
      const c = normalizeCreditName(a?.imageCredit || raw?.imageCredit, imgs[0]);
      addCredit(c);
      altThumbs.push({
        label: String(a?.alternativeLabel || a?.title || '').trim(),
        image: imgs[0],
        credit: c,
      });
    }
  }

  let transitMethod = '';
  if (raw?.transitDetail?.method) {
    transitMethod = String(raw.transitDetail.method).trim();
  } else if (raw?.transit) {
    transitMethod = String(raw.transit).trim();
  } else if (raw?.transitBadge) {
    transitMethod = String(raw.transitBadge).trim();
  }

  const cleanTransit = transitMethod.replace(/^【|】$/g, '').trim();
  const isHotel = Boolean(
    raw?.isHotel ||
      raw?.hotelData ||
      alts.some((a) => a?.isHotel || a?.hotelData) ||
      String(raw?.categoryLabel || '').includes('温泉旅館') ||
      String(raw?.categoryLabel || '').includes('ホテル')
  );

  return {
    step: {
      time: raw?.time ? String(raw.time).trim() : raw?.duration ? String(raw.duration).trim() : undefined,
      title: String(raw?.title || raw?.leadHeading || '').trim(),
      leadHeading: raw?.leadHeading ? String(raw.leadHeading).trim() : undefined,
      categoryLabel: raw?.categoryLabel ? String(raw.categoryLabel).trim() : undefined,
      areaLabel: raw?.areaLabel ? String(raw.areaLabel).trim() : undefined,
      image: ownImgs[0] || undefined,
      imageCredit: stepCredit,
      extraImages: ownImgs.length > 1 ? ownImgs.slice(1, 3) : undefined,
      alternativesCount: alts.length > 0 ? alts.length : undefined,
      alternativeLabels: altLabels.length > 0 ? altLabels.slice(0, 4) : undefined,
      alternativeThumbs: altThumbs.length > 0 ? altThumbs.slice(0, 4) : undefined,
      transitMethod: cleanTransit || undefined,
      isHotel,
    },
    credits: collectedCredits,
    hasSample,
  };
}

function extractBudgetFromMdx(mdx: string): QuickBudget | undefined {
  const m = mdx.match(/<CourseBudget([\s\S]*?)\/>/);
  if (!m) return undefined;
  const attrs = m[1];
  const getVal = (name: string): string | undefined => {
    const strM = attrs.match(new RegExp(`${name}\\s*=\\s*"([^"]+)"`));
    if (strM) return strM[1];
    const numM = attrs.match(new RegExp(`${name}\\s*=\\s*\\{\\s*([0-9]+)\\s*\\}`));
    if (numM) return `${Number(numM[1]).toLocaleString('ja-JP')}円`;
    return undefined;
  };
  const budget: QuickBudget = {
    shinkansen: getVal('shinkansen'),
    hotel: getVal('hotel'),
    localTransit: getVal('localTransit'),
    meals: getVal('meals'),
  };
  if (!budget.shinkansen && !budget.hotel && !budget.localTransit && !budget.meals) {
    return undefined;
  }
  return budget;
}

export function extractDaysFromMdx(
  mdx: string,
  importMap: Record<string, string> = {}
): { days: QuickDay[]; credits: string[]; hasSampleImage: boolean } {
  const days: QuickDay[] = [];
  const allCredits: string[] = [];
  let hasSampleImage = false;

  const pushCredits = (arr: string[]) => {
    for (const c of arr) {
      if (c && !allCredits.includes(c)) allCredits.push(c);
    }
  };

  const daysRegex = /<TravelTimeline\b[^>]*?\bdays\s*=\s*\{/g;
  let match: RegExpExecArray | null;
  while ((match = daysRegex.exec(mdx)) !== null) {
    const arrStart = mdx.indexOf('[', match.index + match[0].length - 1);
    if (arrStart === -1) continue;
    const arrStr = extractBalanced(mdx, arrStart, '[', ']');
    if (!arrStr) continue;
    const parsed = evalJsLiteral(arrStr, importMap);
    if (Array.isArray(parsed)) {
      for (let i = 0; i < parsed.length; i++) {
        const d = parsed[i];
        const rawSteps = Array.isArray(d?.steps) ? d.steps : [];
        const normalized = rawSteps.map(normalizeStep);
        normalized.forEach((n: { credits: string[]; hasSample: boolean }) => {
          pushCredits(n.credits);
          if (n.hasSample) hasSampleImage = true;
        });
        days.push({
          dayNumber: Number(d?.dayNumber || days.length + 1),
          title: String(d?.title || `DAY ${days.length + 1}`).trim(),
          steps: normalized.map((n: { step: QuickStep }) => n.step).filter((s: QuickStep) => s.title),
        });
      }
    }
  }

  if (days.length > 0) return { days, credits: allCredits, hasSampleImage };

  const stepsRegex = /<TravelTimeline\b([\s\S]*?)\bsteps\s*=\s*\{/g;
  while ((match = stepsRegex.exec(mdx)) !== null) {
    const beforeSteps = match[1];
    const titleMatch = beforeSteps.match(/dayTitle\s*=\s*"([^"]+)"/);
    const dayTitle = titleMatch ? titleMatch[1] : `DAY ${days.length + 1}`;
    const arrStart = mdx.indexOf('[', match.index + match[0].length - 1);
    if (arrStart === -1) continue;
    const arrStr = extractBalanced(mdx, arrStart, '[', ']');
    if (!arrStr) continue;
    const parsed = evalJsLiteral(arrStr, importMap);
    if (Array.isArray(parsed)) {
      const normalized = parsed.map(normalizeStep);
      normalized.forEach((n: { credits: string[]; hasSample: boolean }) => {
        pushCredits(n.credits);
        if (n.hasSample) hasSampleImage = true;
      });
      days.push({
        dayNumber: days.length + 1,
        title: dayTitle.replace(/^DAY\s*\d+\s*[:：｜|]?\s*/i, '').trim() || dayTitle,
        steps: normalized.map((n: { step: QuickStep }) => n.step).filter((s: QuickStep) => s.title),
      });
    }
  }

  return { days, credits: allCredits, hasSampleImage };
}

export function loadCourseTimelineFromFile(articleId: string): {
  days: QuickDay[];
  budget?: QuickBudget;
  importedPhotos: string[];
  credits: string[];
  hasSampleImage: boolean;
} {
  const articlesDir = path.resolve(process.cwd(), 'src/content/articles');
  const candidates = [
    path.join(articlesDir, articleId),
    path.join(articlesDir, `${articleId}.mdx`),
    path.join(articlesDir, `${articleId}.md`),
  ];

  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) return { days: [], importedPhotos: [], credits: [], hasSampleImage: false };

  const mdx = fs.readFileSync(filePath, 'utf-8');
  if (!mdx.includes('TravelTimeline')) return { days: [], importedPhotos: [], credits: [], hasSampleImage: false };

  const importMap = parseImageImports(mdx, filePath);
  const { days, credits, hasSampleImage } = extractDaysFromMdx(mdx, importMap);

  return {
    days,
    budget: extractBudgetFromMdx(mdx),
    importedPhotos: Object.values(importMap),
    credits,
    hasSampleImage,
  };
}
