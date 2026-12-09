import timetable from '../data/shinkansen-timetables.json';

type Stop = { station: string; type: string; time: string; platform?: string };
type Train = { train_no?: string; train_name: string; run_day?: string; stops: Stop[]; time_changed_stops?: Stop[] };
type Version = { target_date: string; day_type: string; direction: string; trains: Train[] };

/** The caller explicitly selects the day type and direction; no travel-date validity is inferred. */
export function findShinkansenJourneys(dayType: '平日' | '土休日', direction: '上り' | '下り', origin: string, destination: string) {
  const version = (timetable.versions as Version[]).find((v) => v.day_type === dayType && v.direction === direction);
  if (!version) return [];
  return version.trains.flatMap((train) => {
    const fromIndex = train.stops.findIndex((stop) => stop.station === origin && stop.type === '発');
    const toIndex = train.stops.findIndex((stop, index) => index > fromIndex && stop.station === destination);
    if (fromIndex < 0 || toIndex < 0) return [];
    const arrival = train.stops.slice(toIndex).find((stop) => stop.station === destination && stop.type === '着');
    const destinationStop = train.stops[toIndex];
    return [{
      trainName: train.train_name,
      trainNumber: train.train_no ?? null,
      departure: train.stops[fromIndex].time,
      arrival: arrival?.time ?? null,
      destinationDeparture: destinationStop.type === '発' ? destinationStop.time : null,
      runDay: train.run_day ?? null,
      changedStops: train.time_changed_stops ?? [],
      referenceDate: version.target_date,
      requiresDateVerification: true,
    }];
  });
}
