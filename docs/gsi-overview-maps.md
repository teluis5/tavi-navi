# 国土地理院の広域地図

`src/lib/gsi-overview.ts` は、広域時の道路・鉄道と駅記号を、駅や観光地を限定せずに再利用するための地図用モジュールです。田沢湖の施設一覧やピンは `TazawakoLocalMap.astro` 側で管理します。

地図の style に国土地理院の最適化ベクトルタイルを `gsi` という名前で登録し、広域用のソースと道路・鉄道のレイヤーを追加します。ライブラリの読み込み後、地図に更新処理を接続します。

```ts
import { attachGsiOverview, attachGsiStationInfo, gsiArchiveUrl, gsiOverviewSources, gsiTransportLayers, registerGsiProtocol } from '../lib/gsi-overview';

registerGsiProtocol(maplibregl);
const map = new maplibregl.Map({
  container,
  center: [longitude, latitude],
  zoom: 10,
  maxBounds: [[west, south], [east, north]],
  style: {
    version: 8,
    glyphs: 'https://gsi-cyberjapan.github.io/optimal_bvmap/glyphs/{fontstack}/{range}.pbf',
    sources: {
      gsi: {
        type: 'vector',
        url: `pmtiles://${gsiArchiveUrl}`,
        attribution: '<a href="https://maps.gsi.go.jp/development/vt_expt.html">地理院地図Vector（加工）</a>',
      },
      ...gsiOverviewSources(),
    },
    layers: [
      { id: 'background', type: 'background', paint: { 'background-color': '#f5f5f3' } },
      ...gsiTransportLayers(true),
    ],
  },
});
attachGsiOverview(map, (failed) => { /* 読み込み失敗を表示する */ });
attachGsiStationInfo(map, maplibregl, true);
```

`gsiOverviewSources(道路GeoJSONのURL, 鉄道GeoJSONのURL)` にフォールバックを指定できます。田沢湖の保存済みデータは田沢湖周辺のみを対象とするため、他地域へ流用しません。

地理院のPMTiles版から必要なデータだけをHTTP範囲リクエストで取得します。地図がズーム12未満のとき、表示範囲と `maxBounds` の交差範囲に含まれるズーム11のタイルを、同時最大4件・最大40件取得します。移動後は前の取得を中止し、必要範囲を再取得します。成功したタイルはページ内で最大80件キャッシュし、新しいページ表示時には提供元から再取得します。上限超過や取得失敗時は成功データを上書きせず、呼び出し側に失敗を通知します。範囲が広すぎる地図では `maxBounds` を見直してください。

駅記号は駅名の注記と、近くにある「駅部分」の線を照合して位置を求め、重複をまとめます。線の向きから記号の角度も決めます。注記と駅部分のどちらかが欠ける駅や、駅が密集した場所は表示を確認してください。縮尺によりタイルの内容が変わるため、全駅の表示を保証するものではありません。

`attachGsiStationInfo` は駅記号にポインターを重ねたとき、またはタップしたときに駅名を表示します。第3引数は広域用レイヤーを含む場合に `true`、駅周辺のみの場合に `false` を指定します。駅名データがない場合は名前を推測せず、ポップアップを表示しません。

ベースデータは国土地理院の提供内容・更新時点に依存し、取得のたびに最新の現地状況を保証するものではありません。地理院地図Vectorは提供実験のため仕様変更に備え、出典・加工表示と失敗時の案内を維持します。
