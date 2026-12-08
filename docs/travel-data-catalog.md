# 旅行情報データの管理

- `src/data/facilities.json`: 観光施設・体験施設の基本情報。既存の `spots.ts` はスポット紹介ページの編集データとして維持する。IDは安定した英数字とし、施設の事実を管理する。
- `src/data/transit-routes.json`: 路線と運行条件。時刻は既存のGTFSデータ、運賃は `transport-fares.json` を正本とし、路線台帳へ複製しない。`feedId` は `transit-feeds.json` を参照する。
- `src/data/travel-notices.json`: 休館・運休など期間限定の注意。`subjects` は `hotel:<楽天施設番号>`、`route:<路線ID>`、`facility:<施設ID>` を使い、記事で関係する対象を `TravelNotices` に渡す。既存の `TemporaryNotice` が日本時間の開始・終了日に従って表示する。対象が複数でも1件の通知は1回だけ表示される。
- 店舗は `stores.json`、宿は `rakuten-hotels.json`、駅は `dokokanibyun.ts`、予算は `course-budget-estimates.json` の既存台帳を利用する。

更新時は公式情報と対象期間・曜日を確認し、URLと確認日を記録する。`checkedAt: null` は確認日不明であり、掲載内容が最新であることを示さない。今回の初期データは既存記事からの移行で、新たな裏取りや自動更新を意味しない。本文に記載する際は、休業・営業時間・料金を各出典で再確認する。未確認の詳細は推測しない。

現在、施設・路線条件・お知らせ台帳は手動更新。NewDaysの営業時間およびGTFSなど別の仕組みで更新するデータは各正本を維持する。イベントと写真の新たな台帳は未実装。施設・路線条件の確認期限による非表示や管理者通知も未実装。
