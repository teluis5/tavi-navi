# 宿泊施設データ

`src/data/rakuten-hotels.json` は宿の共通台帳。従来どおり配列と `hotelNo`・`name` を維持し、楽天トラベルの月次料金更新にも使う。記事からは施設番号で該当レコードを検索して `hotelData` に渡せる。旧どこかにビューーン用データはこの台帳へ統合し、既存記事の参照キーは `src/data/hotel-catalog.ts` が同じ台帳から生成する。新規データは共通台帳に登録する。料金の月次取得は施設番号が登録されている全施設を対象とし、今後追加した施設も次回更新時に対象となる。予約ボタンのアフィリエイト変換は既存の `HotelPortalHub` が行う。

- `hotelNo`: 楽天トラベルの施設番号。文字列として保持する。
- `name`: 宿名の表示元。宿カードは施設番号で台帳を引き、記事側に別の名前があっても台帳名を優先する。
- `imageUrl`: 楽天トラベルAPI由来の施設写真。 `src/data/rakuten-photo-api.json` の施設番号別の `hotelImageUrl` と一致させる。API応答にない楽天画像や、施設ギャラリーから取得した画像は使用しない。記事側に `image` / `images` の指定がない場合に共通画像として使い、画像クレジット「楽天トラベル」を自動設定する。記事側にローカル画像のimportや画像一覧があれば、そちらと指定クレジット・メタデータを優先する。
- `localImagePaths`: `src/content/blog/<slug>/hotel-local-*` に保存した手元画像のパス配列。各画像に `.source.json` を添える。楽天画像は `sourceMethod: "Rakuten Travel API"`、`hotelNo`、`apiField`、`imageSourceUrl` を記録し、API応答と一致させる。商用利用・掲載用途・クレジットの確認を済ませる。
- `imageLayout`: 複数写真の表示方法。`carousel`、`grid-2`、`grid-3`、`pip` から選び、`SpotPhotoGallery` のレイアウトへ渡す。
- `categories`: 既存の記事で使われていたジャンル。複数ある場合は両方を保持し、表示する分類は記事の目的に合わせて選ぶ。
- `yahooUrl` / `jalanUrl` / `ikyuUrl`: 各サイトの施設詳細ページのURL。`null` は未確認を意味し、掲載なしとは限らない。一休は施設ページを確認したもののみ記録している。URLや施設番号を推測しない。
- `sourceArticles`: 分類とYahoo!・じゃらんのURLを採取した既存記事。元の記載箇所を追跡するためのもので、サイトのURLが現在も有効である保証ではない。
- `expediaUrl`、`expediaPropertyId`、`expediaCheckedAt` は、施設名と所在地を照合したExpedia施設ページ、その施設ID、確認日。施設ページのURLは調査用で、アフィリエイト計測リンクではない。計測リンクは記事で対象施設について発行されたURLを使用する。

ジャンルは既存の `TravelTimeline.astro` にある温泉旅館、天然温泉ホテル、大浴場付きホテル、ラグジュアリー、シティホテル、ビジネスホテル、リゾートホテル、ゲストハウスを基準とする。現状のデータには記事間で異なる分類が併存する施設があるため、機械的に１種類へ統一しない。

宿カード（`SpotUnit`）は `hotelNo` をキーにこの台帳を引き、宿名・画像・ジャンル・予約先を共通データから解決する。`imageUrl` と `localImagePaths` が両方あれば写真一覧にまとめ、`imageLayout` で表示する。記事に撮影・許諾済みのローカル画像を使う場合は従来どおりimportして `image` または `images` に渡せる。記事側のローカル画像とクレジット／メタデータも表示対象に含める。記事側にある移動、宿の特徴、公式サイトリンクなど旅程固有の説明はそのまま使う。

楽天トラベルの画像はユーザー方針によりすべて利用許諾済みとして扱い、個別の許諾確認なしで使用できる。画像URLと施設番号の一致を確認し、「楽天トラベル」のクレジットを表示する。既存レコードにローカル写真や `imageLayout` がなくても、記事で楽天画像を使うだけなら公開を止めず、レコード補完も求めない。

新規・更新する宿レコードは、楽天API画像、少なくとも1枚のローカル画像と確認済みメタデータ、対応する `imageLayout` を必須とする。GitHub Actionsは変更された宿レコードにこの条件を適用する。既存102件は旧形式のため段階移行し、触れたレコードから必須項目へ移す。全件移行までは未変更の旧レコードを公開前検査の対象外とする。

```json
{
  "imageUrl": "https://img.travel.rakuten.co.jp/share/HOTEL/12345/12345.jpg",
  "localImagePaths": ["src/content/blog/<slug>/hotel-local-12345.webp"],
  "imageLayout": "carousel"
}
```

料金は別の `public/data/hotel-prices/rakuten.json` で管理され、月次ワークフローで更新される。一休URLはデータとして登録するが、現行の `HotelPortalHub` に一休ボタンやアフィリエイト変換は実装していない。既存のYahoo!・じゃらんURLは記事からの移行であり、一件ずつの再確認は未実施。

## 管理用のおすすめ度

`src/data/hotel-recommendations.json` は施設番号で紐付く管理用データ。読者向けページ・構造化データ・APIに表示しない（公開GitHubリポジトリ内のファイルなので秘密情報は保存しない）。

`stars` は収集できた各サイトの5点満点の総合評価をサイト単位で均等に平均し、小数第一位を四捨五入した暫定の1〜5。`reviewAverage` は丸め前の平均、`sources` は元の評価・口コミ件数・URL、`checkedAt` は取得日を記録する。口コミ件数は記録するが加重には使わず、Yahoo!と一休の重複もあり得るため両者を独立したサイトとして二重計算しない。評価が取得できなかったサイトは推測で補完しない。

検索サービス経由の取得にはキャッシュが含まれることがあり、`checkedAt` はサイトの最終更新日ではない。定期自動更新は未実装。これは口コミからの機械的な暫定指標であり、運営者が宿泊した体験や総合的な品質評価ではない。利用・比較時は掲載時点の口コミ、件数、宿泊条件と施設情報を再確認する。

## 楽天写真の更新

共有の `5_script/update_tavi_rakuten_photo_catalog.py` で HotelDetailSearch の応答を取得する。 `RAKUTEN_APP_ID` と `RAKUTEN_ACCESS_KEY` を環境変数または共有の `.env` から読み、`--project-root` と `--cache` を指定する。再取得時は `--refresh` を付ける。認証情報は出力しない。取得した写真URLの変更時は台帳と記事の参照も照合する。ビルド時に `validateRakutenPhotoPolicy` が未確認URLと楽天写真の出典を検査する。

## 客室・浴場の設備情報

台帳の任意項目 `amenities` に客室、浴槽、施設の補足情報を分けて記録する。秋田県と他5県の調査で追加した。未調査の施設にはこの項目がない。

- `rooms` は客室タイプごとの定員、和洋の区分、トイレ、浴槽などを記録する。定員は一室の人数とし、一棟や連結室、相部屋のベッドは `unit` で区別する。定員と大人の販売上限が異なる場合は `maxGuests` と `maxAdults` を分ける。
- `tubs` は客室専用、共用、貸切を区別する。客室専用の浴槽は `roomId` で客室に結び付ける。浴槽の形状と水質はそれぞれ記録し、半露天や人工温泉、非温泉を区別する。大浴場の該当は `largeBath` に記録する。
- `details` は送迎、駐車場、営業期間などの補足を記録する。料金や予約条件は調査時点の情報として扱う。
- 各行の `sources` は同じ施設の `sources` にある根拠を参照する。公式案内を優先し、販売プラン等を使う場合は出典の種類、URL、確認日、確認箇所を残す。`issues` に不明点や注意事項を記録する。
- `coverage` の `all` は全タイプ・全浴槽を確認できた場合に限る。確認した範囲が一部なら `partial`、未確認なら `unknown`。記載がない設備は原則として未確認として扱う。

`src/data/hotel-amenities.ts` の `getHotelAmenitiesByNo` で施設番号から取得できる。`getHotelAmenityFeatures` は確認済みの有無を `true` / `false` / `null` で返す。全客室の定員を確認できない場合は最大同室人数を表示しない。客室露天温泉は同じ浴槽で条件を満たす場合に限る。`getHotelAmenityItems` は既存の `HotelAmenities` コンポーネント用の項目を生成する。記事への表示は個別に接続する。

変更時は次の検査を実行する。

```sh
node scripts/validate-hotel-amenities.mjs
node --test scripts/test-hotel-amenities.mjs
```

Node.js 24 を使用する。公開ワークフローでも設備情報を検査する。
