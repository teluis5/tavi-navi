// 駅ごとの地図に掲載するスポットID。未登録の駅は駅位置のみ表示する。
import { tazawakoGuide } from './tazawako-guide';

type MapMode = 'local' | 'sightseeing';
const stationMapSpots: Record<string, Partial<Record<MapMode, readonly string[]>>> = {
  tazawako: { local: tazawakoGuide.localSpotIds, sightseeing: tazawakoGuide.sightseeingSpotIds },
};
export function getStationMapSpotIds(stationId: string, mode: MapMode): readonly string[] {
  return stationMapSpots[stationId]?.[mode] ?? [`station-origin-${stationId}`];
}
export function hasStationMapSpots(stationId: string, mode: MapMode): boolean {
  return Boolean(stationMapSpots[stationId]?.[mode]?.length);
}
