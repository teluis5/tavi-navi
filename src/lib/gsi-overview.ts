import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import { PMTiles, Protocol } from 'pmtiles';

// The GSI z11 transport detail is shared by all overview maps. Cache successful
// tiles for this page only, so a new visit picks up the provider's current data.
const tileCache = new Map<string, any>();
const detailZoom = 11;
const maxTiles = 40;
const empty = () => ({ type: 'FeatureCollection', features: [] as any[] });
export const gsiArchiveUrl = 'https://cyberjapandata.gsi.go.jp/xyz/optimal_bvmap-v1/optimal_bvmap-v1.pmtiles';
const archive = new PMTiles(gsiArchiveUrl);
let registered = false;

export function registerGsiProtocol(maplibre: any) {
  if (registered) return;
  const protocol = new Protocol();
  protocol.add(archive);
  maplibre.addProtocol('pmtiles', protocol.tile);
  registered = true;
}

export function gsiOverviewSources(roadFallback?: string, railFallback?: string) {
  return {
    overviewRoads: { type: 'geojson', data: roadFallback || empty() },
    overviewRail: { type: 'geojson', data: railFallback || empty() },
  };
}

export function gsiTransportLayers(overview: boolean): any[] {
  const streetWidth = ['match', ['get', 'vt_rnkwidth'], '19.5m以上', 7, '13m-19.5m未満', 6, '5.5m-13m未満', 5, '3m-5.5m未満', 3.5, 2.8];
  const roadWidth = ['interpolate', ['linear'], ['zoom'], 7, 0.7, 11, ['*', streetWidth, 0.35], 16, streetWidth];
  const fillWidth = ['interpolate', ['linear'], ['zoom'], 12, ['max', 0.4, ['*', streetWidth, 0.25]], 16, ['max', 1, ['-', streetWidth, 1.5]]];
  return [
    { id: 'roads-outline', type: 'line', source: 'gsi', 'source-layer': 'RdCL', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#a29788', 'line-width': roadWidth } },
    ...(overview ? [{ id: 'roads-overview-detail', type: 'line', source: 'overviewRoads', maxzoom: 11, layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#a29788', 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.55, 11, 1.1] } }] : []),
    { id: 'roads-fill', type: 'line', source: 'gsi', 'source-layer': 'RdCL', minzoom: 12, layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#fffdf8', 'line-width': fillWidth } },
    { id: 'rail-base', type: 'line', source: 'gsi', 'source-layer': 'RailCL', minzoom: overview ? 11 : 0, filter: ['!=', ['get', 'vt_rtcode'], '索道'], paint: { 'line-color': '#202b30', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 3.5, 11, 3.5, 16, 5] } },
    { id: 'rail-dash', type: 'line', source: 'gsi', 'source-layer': 'RailCL', minzoom: overview ? 11 : 0, filter: ['!=', ['get', 'vt_rtcode'], '索道'], paint: { 'line-color': '#fff', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 1.8, 11, 1.8, 16, 2.8], 'line-dasharray': [4.5, 4.5] } },
    ...(overview ? [
      { id: 'overview-rail-base', type: 'line', source: 'overviewRail', maxzoom: 11, filter: ['==', ['get', 'kind'], 'rail'], paint: { 'line-color': '#202b30', 'line-width': 3.5 } },
      { id: 'overview-rail-dash', type: 'line', source: 'overviewRail', maxzoom: 11, filter: ['==', ['get', 'kind'], 'rail'], paint: { 'line-color': '#fff', 'line-width': 1.8, 'line-dasharray': [4.5, 4.5] } },
      { id: 'overview-stations', type: 'symbol', source: 'overviewRail', maxzoom: 12, filter: ['==', ['get', 'kind'], 'station'], layout: { 'icon-image': 'overview-station-box', 'icon-rotation-alignment': 'map', 'icon-rotate': ['coalesce', ['get', 'angle'], 0], 'icon-allow-overlap': true, 'icon-ignore-placement': true } },
      { id: 'overview-station-hit', type: 'circle', source: 'overviewRail', maxzoom: 12, filter: ['==', ['get', 'kind'], 'station'], paint: { 'circle-radius': 12, 'circle-color': '#000', 'circle-opacity': 0.01 } },
    ] : []),
    { id: 'ropeway', type: 'line', source: 'gsi', 'source-layer': 'RailCL', filter: ['==', ['get', 'vt_rtcode'], '索道'], paint: { 'line-color': '#44515a', 'line-width': 1.2 } },
    { id: 'station-outline', type: 'line', source: 'gsi', 'source-layer': 'RailCL', minzoom: 12, filter: ['all', ['==', ['get', 'vt_sngldbl'], '駅部分'], ['!=', ['get', 'vt_rtcode'], '索道']], layout: { 'line-cap': 'square' }, paint: { 'line-color': '#202b30', 'line-width': ['interpolate', ['linear'], ['zoom'], 12, 4, 16, 10] } },
    { id: 'station-fill', type: 'line', source: 'gsi', 'source-layer': 'RailCL', minzoom: 12, filter: ['all', ['==', ['get', 'vt_sngldbl'], '駅部分'], ['!=', ['get', 'vt_rtcode'], '索道']], layout: { 'line-cap': 'butt' }, paint: { 'line-color': '#fff', 'line-width': ['interpolate', ['linear'], ['zoom'], 12, 2, 16, 7] } },
    { id: 'station-names', type: 'symbol', source: 'gsi', 'source-layer': 'Anno', minzoom: 12, filter: ['in', ['get', 'vt_code'], ['literal', [421, 422, 423]]], layout: { 'text-field': ['get', 'vt_text'], 'text-font': ['NotoSansJP-Regular'], 'text-size': 12, 'text-offset': [0, -1.2], 'text-anchor': 'bottom' }, paint: { 'text-color': '#202b30', 'text-halo-color': '#fff', 'text-halo-width': 1.5 } },
  ];
}

/** Station names are independent of the map's station or tourism content. */
export function attachGsiStationInfo(map: any, maplibre: any, overview: boolean) {
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  let hoverPopup: any; let selectedPopup: any; let selectedKey = '';
  const findStation = (event: any, layer: string) => {
    const feature = event.features?.[0];
    if (!feature) return null;
    if (layer === 'overview-station-hit') {
      const name = feature.properties?.name;
      return name && feature.geometry?.type === 'Point' ? { name, point: feature.geometry.coordinates } : null;
    }
    // At street zoom, the GSI station section is a line; match it to the
    // closest official station annotation rather than infer a name from tracks.
    const parts = feature.geometry?.type === 'LineString' ? [feature.geometry.coordinates] : feature.geometry?.type === 'MultiLineString' ? feature.geometry.coordinates : [];
    const locations = parts.map(stationMidpoint).filter(Boolean);
    if (!locations.length) return null;
    const labels = map.querySourceFeatures('gsi', { sourceLayer: 'Anno' });
    let best = 0.004; let result: any = null;
    for (const label of labels) {
      if (label.geometry?.type !== 'Point' || ![421, 422, 423].includes(label.properties?.vt_code) || !label.properties?.vt_text) continue;
      const [lon, lat] = label.geometry.coordinates;
      for (const station of locations) {
        const distance = Math.hypot((station.point[0] - lon) * Math.cos(lat * Math.PI / 180), station.point[1] - lat);
        if (distance < best) { best = distance; result = { name: label.properties.vt_text, point: station.point }; }
      }
    }
    return result;
  };
  const closeHover = () => { hoverPopup?.remove(); hoverPopup = undefined; map.getCanvas().style.cursor = ''; };
  const show = (station: any, pinned: boolean) => {
    if (!station) { if (!pinned) closeHover(); return; }
    const key = `${station.name}:${station.point.join(',')}`;
    if (pinned) {
      closeHover();
      if (selectedPopup && selectedKey === key) { selectedPopup.remove(); selectedPopup = undefined; selectedKey = ''; return; }
      selectedPopup?.remove(); selectedKey = key;
      selectedPopup = new maplibre.Popup({ closeButton: true, closeOnClick: false, offset: 12 }).setLngLat(station.point).setText(station.name).addTo(map);
      selectedPopup.on('close', () => { selectedPopup = undefined; selectedKey = ''; });
    } else {
      if (!supportsHover.matches || selectedPopup) return;
      map.getCanvas().style.cursor = 'pointer';
      if (!hoverPopup) hoverPopup = new maplibre.Popup({ closeButton: false, closeOnClick: false, offset: 12 });
      hoverPopup.setLngLat(station.point).setText(station.name).addTo(map);
    }
  };
  map.on('load', () => {
    const layers = overview ? ['overview-station-hit', 'station-outline'] : ['station-outline'];
    layers.forEach((layer) => {
      map.on('mousemove', layer, (event: any) => show(findStation(event, layer), false));
      map.on('mouseleave', layer, closeHover);
      map.on('click', layer, (event: any) => show(findStation(event, layer), true));
    });
    map.on('click', (event: any) => {
      if (!selectedPopup) return;
      if (!map.queryRenderedFeatures(event.point, { layers }).length) { selectedPopup.remove(); selectedPopup = undefined; selectedKey = ''; }
    });
  });
  map.on('remove', () => { hoverPopup?.remove(); selectedPopup?.remove(); });
}

function stationMidpoint(points: number[][]): { point: number[]; angle: number } | null {
  const lengths = points.slice(1).map((b, i) => Math.hypot((b[0] - points[i][0]) * Math.cos(points[i][1] * Math.PI / 180), b[1] - points[i][1]));
  const half = lengths.reduce((a, b) => a + b, 0) / 2;
  let traversed = 0;
  for (let i = 0; i < lengths.length; i++) {
    if (traversed + lengths[i] >= half && lengths[i] > 0) {
      const t = (half - traversed) / lengths[i];
      const dx = (points[i + 1][0] - points[i][0]) * Math.cos(points[i][1] * Math.PI / 180);
      const dy = points[i + 1][1] - points[i][1];
      return { point: [points[i][0] + (points[i + 1][0] - points[i][0]) * t, points[i][1] + dy * t], angle: -Math.atan2(dy, dx) * 180 / Math.PI };
    }
    traversed += lengths[i];
  }
  return null;
}

function tileAt(lon: number, lat: number): [number, number] {
  const n = 2 ** detailZoom;
  const x = Math.floor((lon + 180) / 360 * n);
  const y = Math.floor((1 - Math.asinh(Math.tan(Math.max(-85, Math.min(85, lat)) * Math.PI / 180)) / Math.PI) / 2 * n);
  return [Math.max(0, Math.min(n - 1, x)), Math.max(0, Math.min(n - 1, y))];
}

async function loadTile(x: number, y: number, signal: AbortSignal) {
  const key = `${x}/${y}`;
  if (tileCache.has(key)) return tileCache.get(key);
  const response = await archive.getZxy(detailZoom, x, y, signal);
  if (!response) return { roads: [], rails: [], names: [] };
  const tile = new VectorTile(new PbfReader(new Uint8Array(response.data)));
  const read = (name: string) => {
    const layer = tile.layers[name];
    return layer ? Array.from({ length: layer.length }, (_, i) => layer.feature(i).toGeoJSON(x, y, detailZoom)) : [];
  };
  const value = { roads: read('RdCL'), rails: read('RailCL'), names: read('Anno') };
  if (tileCache.size >= 80) tileCache.delete(tileCache.keys().next().value!);
  tileCache.set(key, value);
  return value;
}

export function attachGsiOverview(map: any, onStatus?: (failed: boolean) => void) {
  let sequence = 0;
  let controller: AbortController | undefined;
  let timer: ReturnType<typeof setTimeout>;
  map.on('styleimagemissing', (event: any) => {
    if (event.id !== 'overview-station-box' || map.hasImage(event.id)) return;
    const canvas = document.createElement('canvas'); canvas.width = 28; canvas.height = 16;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.fillStyle = '#fff'; context.strokeStyle = '#202b30'; context.lineWidth = 2;
    context.fillRect(1, 1, 26, 14); context.strokeRect(1, 1, 26, 14);
    map.addImage(event.id, context.getImageData(0, 0, 28, 16), { pixelRatio: 2 });
  });
  async function refresh() {
    if (map.getZoom() >= 12) { controller?.abort(); sequence++; return; }
    controller?.abort(); controller = new AbortController();
    const signal = controller.signal; const current = ++sequence;
    const view = map.getBounds(); const limit = map.getMaxBounds();
    const west = Math.max(view.getWest(), limit?.getWest() ?? -180);
    const east = Math.min(view.getEast(), limit?.getEast() ?? 180);
    const south = Math.max(view.getSouth(), limit?.getSouth() ?? -85);
    const north = Math.min(view.getNorth(), limit?.getNorth() ?? 85);
    if (west >= east || south >= north) return;
    const [x1, y1] = tileAt(west, north); const [x2, y2] = tileAt(east, south);
    const tiles: [number, number][] = [];
    for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) tiles.push([x, y]);
    if (tiles.length > maxTiles) { onStatus?.(true); return; }
    try {
      const results: any[] = new Array(tiles.length); let cursor = 0;
      await Promise.all(Array.from({ length: Math.min(4, tiles.length) }, async () => {
        while (cursor < tiles.length) { const i = cursor++; results[i] = await loadTile(tiles[i][0], tiles[i][1], signal); }
      }));
      if (signal.aborted || current !== sequence) return;
      const roads = empty(); const rail = empty(); const candidates: { point: number[]; angle: number }[] = []; const names: any[] = [];
      for (const tile of results) {
        roads.features.push(...tile.roads);
        names.push(...tile.names.filter((feature: any) => feature.geometry.type === 'Point' && [421, 422, 423].includes(feature.properties?.vt_code) && feature.properties?.vt_text));
        for (const feature of tile.rails) {
          const props = feature.properties || {};
          if (props.vt_rtcode === '索道' || props.vt_rtcode === '側線') continue;
          const parts = feature.geometry.type === 'LineString' ? [feature.geometry.coordinates] : feature.geometry.type === 'MultiLineString' ? feature.geometry.coordinates : [];
          for (const part of parts) {
            if (part.length < 2) continue;
            rail.features.push({ type: 'Feature', properties: { kind: 'rail' }, geometry: { type: 'LineString', coordinates: part } });
            if (props.vt_sngldbl !== '駅部分') continue;
            const candidate = stationMidpoint(part); if (!candidate) continue;
            candidates.push(candidate);
          }
        }
      }
      // Station track sections can be split into many pieces, especially in
      // large terminals. Pair the official station annotation with the nearest
      // station-section geometry, rather than treating every track as a station.
      const stations: { name: string; point: number[] }[] = [];
      for (const feature of names) {
        const name = feature.properties.vt_text; const label = feature.geometry.coordinates;
        const distance = (p: number[]) => Math.hypot((p[0] - label[0]) * Math.cos(label[1] * Math.PI / 180), p[1] - label[1]);
        if (stations.some((station) => station.name === name && distance(station.point) < 0.004)) continue;
        let nearest: { point: number[]; angle: number } | undefined; let best = 0.004;
        for (const candidate of candidates) { const d = distance(candidate.point); if (d < best) { best = d; nearest = candidate; } }
        if (!nearest) continue;
        stations.push({ name, point: nearest.point });
        rail.features.push({ type: 'Feature', properties: { kind: 'station', name, angle: nearest.angle }, geometry: { type: 'Point', coordinates: nearest.point } });
      }
      map.getSource('overviewRoads')?.setData(roads);
      map.getSource('overviewRail')?.setData(rail);
      onStatus?.(false);
    } catch (error: any) {
      if (error?.name !== 'AbortError') { console.warn('GSI overview update failed', error); onStatus?.(true); }
    }
  }
  const schedule = () => { clearTimeout(timer); timer = setTimeout(refresh, 300); };
  map.on('load', schedule); map.on('moveend', schedule);
  map.on('remove', () => { clearTimeout(timer); controller?.abort(); });
}
