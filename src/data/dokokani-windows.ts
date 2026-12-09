import timetable from './shinkansen-timetables.json';
import joetsuHokuriku from './joetsu-hokuriku-timetables.json';

export const windows = [
  { label: '6:00〜9:59', start: '06:00', end: '10:00' },
  { label: '10:00〜12:59', start: '10:00', end: '13:00' },
  { label: '13:00〜16:59', start: '13:00', end: '17:00' },
  { label: '17:00〜19:59', start: '17:00', end: '20:00' },
  { label: '20:00〜23:59', start: '20:00', end: '24:00' },
];

export function getDokokaniWindows(stationName: string, lineId: string, direction: 'outbound' | 'return' = 'outbound') {
  const isReturn = direction === 'return';
const tables = (['平日', '土休日'] as const).map((day) => {
  const source = ['joetsu', 'hokuriku'].includes(lineId) ? joetsuHokuriku : timetable;
  const version = source.versions.find((v) => v.day_type === day && v.direction === (isReturn ? '上り' : '下り'));
  const journeys = (version?.trains ?? []).flatMap((train) => {
    if (!['全日', '全日(時変あり)', '臨時(特定日運転)'].includes(train.run_day ?? '')) return [];
    const variants = [train.stops];
    if (train.time_changed_stops?.length) {
      variants.push(train.stops.map((stop) => train.time_changed_stops?.find((changed) => changed.station === stop.station && changed.type === stop.type) ?? stop));
    }
    return variants.flatMap((stops) => {
    const from = stops.findIndex((s) => s.station === (isReturn ? stationName : '東京') && s.type === '発');
    const destination = stops.findIndex((s, i) => i > from && s.station === (isReturn ? '東京' : stationName) && (!isReturn || s.type === '着'));
    if (from < 0 || destination < 0) return [];
    const stop = stops[destination];
    const category = train.train_name.match(/^(はやぶさ|はやて|やまびこ|なすの|こまち|つばさ|とき|たにがわ|かがやき|はくたか|あさま)/)?.[0];
    if (!category) return [];
    if (category === 'こまち' && lineId !== 'akita') return [];
    if (category === 'つばさ' && lineId !== 'yamagata') return [];
    return [{ category, windowTime: isReturn ? stop.time : stops[from].time, time: isReturn ? stops[from].time : stop.time, isArrival: isReturn || stop.type === '着' }];
    });
  });
  return { day, rows: windows.flatMap((window) => {
    const inWindow = journeys.filter((j) => j.windowTime >= window.start && j.windowTime < window.end);
    const categories = [...new Set(inWindow.map((j) => j.category))];
    if (!categories.length) return [{ ...window, category: '', first: undefined, last: undefined, includesDeparture: false }];
    return categories.map((category) => {
      const matching = inWindow.filter((j) => j.category === category);
      const times = matching.map((j) => j.time).sort();
      return { ...window, category, first: times[0], last: times[times.length - 1], includesDeparture: matching.some((j) => !j.isArrival) };
    });
  }) };
});
const departureGroups = windows.map((window) => {
  const groups = tables.map((table) => ({
    day: table.day,
    rows: table.rows.filter((row) => row.start === window.start),
  }));
  const rowSignature = (rows: typeof groups[number]['rows']) => JSON.stringify(
    rows.map(({ category, first, last, includesDeparture }) => ({ category, first, last, includesDeparture })).sort((a, b) => a.category.localeCompare(b.category)),
  );
  return {
    ...window,
    groups: rowSignature(groups[0].rows) === rowSignature(groups[1].rows)
      ? [{ day: '平日・土休日', rows: groups[0].rows }]
      : groups,
  };
});
  return departureGroups;
}
