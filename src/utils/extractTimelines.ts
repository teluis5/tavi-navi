import fs from 'node:fs';
import path from 'node:path';

export interface QuickStep {
  time?: string;
  title: string;
  leadHeading?: string;
  categoryLabel?: string;
  areaLabel?: string;
  alternativesCount?: number;
  alternativeLabels?: string[];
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
  tags: string[];
  isDokokani: boolean;
  isOnsen: boolean;
  isNoCar: boolean;
  days: QuickDay[];
  budget?: QuickBudget;
}

/**
 * Extract balanced bracket block `[...]` or `{...}` starting at openIdx,
 * respecting strings (single, double, template) and escapes.
 */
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

    // Skip single-line comments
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
 * Safely evaluate a JS array/object literal extracted from MDX props.
 * Replaces bare imported photo identifiers (e.g., `photoKomachi`) with `null`.
 */
function evalJsLiteral(literal: string): any {
  // Replace bare identifier values after `image:` or inside `images: [...]` or `src:`
  // Collect all imported variable names or replace unknown identifiers via a Proxy scope
  try {
    const proxyScope = new Proxy(
      {},
      {
        has: () => true,
        get: (_target, prop) => {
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

function normalizeStep(raw: any): QuickStep {
  const alts: any[] = Array.isArray(raw?.alternatives) ? raw.alternatives : [];
  const altLabels = alts
    .map((a) => String(a?.alternativeLabel || a?.title || '').trim())
    .filter(Boolean);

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
    time: raw?.time ? String(raw.time).trim() : raw?.duration ? String(raw.duration).trim() : undefined,
    title: String(raw?.title || raw?.leadHeading || '').trim(),
    leadHeading: raw?.leadHeading ? String(raw.leadHeading).trim() : undefined,
    categoryLabel: raw?.categoryLabel ? String(raw.categoryLabel).trim() : undefined,
    areaLabel: raw?.areaLabel ? String(raw.areaLabel).trim() : undefined,
    alternativesCount: alts.length > 0 ? alts.length : undefined,
    alternativeLabels: altLabels.length > 0 ? altLabels.slice(0, 4) : undefined,
    transitMethod: cleanTransit || undefined,
    isHotel,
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

export function extractDaysFromMdx(mdx: string): QuickDay[] {
  const days: QuickDay[] = [];

  // Pattern 1: <TravelTimeline days={[ ... ]} />
  const daysRegex = /<TravelTimeline\b[^>]*?\bdays\s*=\s*\{/g;
  let match: RegExpExecArray | null;
  while ((match = daysRegex.exec(mdx)) !== null) {
    const arrStart = mdx.indexOf('[', match.index + match[0].length - 1);
    if (arrStart === -1) continue;
    const arrStr = extractBalanced(mdx, arrStart, '[', ']');
    if (!arrStr) continue;
    const parsed = evalJsLiteral(arrStr);
    if (Array.isArray(parsed)) {
      for (let i = 0; i < parsed.length; i++) {
        const d = parsed[i];
        const rawSteps = Array.isArray(d?.steps) ? d.steps : [];
        days.push({
          dayNumber: Number(d?.dayNumber || days.length + 1),
          title: String(d?.title || `DAY ${days.length + 1}`).trim(),
          steps: rawSteps.map(normalizeStep).filter((s: QuickStep) => s.title),
        });
      }
    }
  }

  if (days.length > 0) return days;

  // Pattern 2: <TravelTimeline dayTitle="..." steps={[ ... ]} />
  const stepsRegex = /<TravelTimeline\b([\s\S]*?)\bsteps\s*=\s*\{/g;
  while ((match = stepsRegex.exec(mdx)) !== null) {
    const beforeSteps = match[1];
    const titleMatch = beforeSteps.match(/dayTitle\s*=\s*"([^"]+)"/);
    const dayTitle = titleMatch ? titleMatch[1] : `DAY ${days.length + 1}`;
    const arrStart = mdx.indexOf('[', match.index + match[0].length - 1);
    if (arrStart === -1) continue;
    const arrStr = extractBalanced(mdx, arrStart, '[', ']');
    if (!arrStr) continue;
    const parsed = evalJsLiteral(arrStr);
    if (Array.isArray(parsed)) {
      days.push({
        dayNumber: days.length + 1,
        title: dayTitle.replace(/^DAY\s*\d+\s*[:：｜|]?\s*/i, '').trim() || dayTitle,
        steps: parsed.map(normalizeStep).filter((s: QuickStep) => s.title),
      });
    }
  }

  return days;
}

export function loadCourseTimelineFromFile(articleId: string): { days: QuickDay[]; budget?: QuickBudget } {
  const articlesDir = path.resolve(process.cwd(), 'src/content/articles');
  const candidates = [
    path.join(articlesDir, articleId),
    path.join(articlesDir, `${articleId}.mdx`),
    path.join(articlesDir, `${articleId}.md`),
  ];

  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) return { days: [] };

  const mdx = fs.readFileSync(filePath, 'utf-8');
  if (!mdx.includes('TravelTimeline')) return { days: [] };

  return {
    days: extractDaysFromMdx(mdx),
    budget: extractBudgetFromMdx(mdx),
  };
}
