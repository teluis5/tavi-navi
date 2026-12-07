export const defaultStationSections = ['arrival', 'local-map', 'sightseeing-map', 'hotels', 'highlights', 'access', 'tips', 'trivia', 'related'] as const;
export type StationSection = typeof defaultStationSections[number];

// 駅IDごとに、先に表示したい項目だけ指定できる。未指定の項目は基本順で後に続く。
// 例: tazawako: ['arrival', 'trivia', 'local-map', 'sightseeing-map']
export const stationSectionOverrides: Record<string, StationSection[]> = {};

export function getStationSections(stationId: string): StationSection[] {
  return [...new Set([...(stationSectionOverrides[stationId] ?? []), ...defaultStationSections])];
}
