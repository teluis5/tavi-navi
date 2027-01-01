import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      displayTitle: z.string().optional(), // 記事ページに表示する短い見出し
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      lang: z.enum(['ja', 'en']).default('ja'),
      pref: z.string(), // e.g. "tokyo", "kyoto"
      category: z.string().default('観光'),
      season: z.string().optional(), // e.g. "秋", "autumn", "通年", "11月中旬"
      departure: z.string().optional(), // e.g. "tokyo", "東京発"
      duration: z.string().optional(),  // e.g. "1泊2日", "日帰り"
      subtitle: z.string().optional(),  // e.g. 副題・キャッチコピー
      cities: z.array(z.string()).default([]), // e.g. ["furano", "biei"]
      heroImage: z.string().optional(),
      heroImageAsset: z.string().optional(),
      heroImageAlt: z.string().optional(),
      heroImageCaption: z.string().optional(),
      heroImageCredit: z.string().optional(),
      heroImageCreditUrl: z.string().url().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

const spots = defineCollection({
  loader: file('src/data/spots.json'),
  schema: z.object({
    label: z.string().min(1),
    type: z.string().min(1),
    category: z.enum(['food', 'shop', 'bus', 'info', 'train', 'sight', 'onsen']),
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
    description: z.string(),
    source: z.string().url(),
    mapQuery: z.string().min(1),
    area: z.string().min(1),
    coordinateNote: z.string(),
    locationSource: z.string().url().optional(),
    mapOffsetX: z.number().optional(),
  }),
});

const courses = defineCollection({
  loader: file('src/data/courses.json'),
  schema: z.object({
    stationId: z.string().min(1),
    nights: z.number().int().min(0),
    title: z.string().min(1),
    description: z.string(),
    url: z.string().startsWith('/'),
    image: z.string().optional(),
    order: z.number().int().default(0),
  }),
});

// 各記事のIDをキーに、検索・分類用の情報だけを保持する。
const modelCourses = defineCollection({
  loader: file('src/data/model-courses.json'),
  schema: z.object({
    stationId: z.string().min(1).optional(),
    nights: z.number().int().min(0),
    transportModes: z.array(z.enum(['shinkansen', 'train', 'bus', 'walk', 'car', 'taxi', 'bicycle', 'boat', 'airplane', 'other'])).min(1),
    themes: z.array(z.string().min(1)).min(1),
    facilityIds: z.array(z.string().min(1)).default([]),
    storeIds: z.array(z.string().min(1)).default([]),
    hotelIds: z.array(z.string().min(1)).default([]),
    routeIds: z.array(z.string().min(1)).default([]),
  }),
});

const stationTrivia = defineCollection({
  loader: file('src/data/station-trivia.json'),
  schema: z.object({
    stationId: z.string().min(1),
    title: z.string().min(1),
    description: z.string(),
    url: z.string().startsWith('/'),
    image: z.string().optional(),
    order: z.number().int().default(0),
  }),
});

export const collections = { articles, spots, courses, modelCourses, stationTrivia };
