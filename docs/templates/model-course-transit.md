# モデルコース：移動と接続表の実装メモ

`model-course-template.mdx` は出発から帰路までの選択式の例。対象地域の読者の目的に合わせて項目を増減する。サイトの `src/content.config.ts` と各コンポーネントが入力仕様の正本。コピー先の `src/content/articles/` からの相対 import を確認し、仮文字・未確認の時刻・施設・画像を残したまま公開しない。

## 旅程・候補・前後の移動

- `TravelTimeline` は `days`、各日の `dayNumber`・`title`・`steps` を受け取る。各 `step` に `title` を設定し、見出し・写真などを必要に応じて追加。`transitDetail` はその場所から次の場所への移動。
- `alternatives` に候補ごとの `title`・`alternativeLabel` を設定。候補への共通移動は直前の step、候補からの共通移動は alternatives の親 step の `transitDetail` に置く。
- 候補によって前の移動が違うときは各候補の `incomingTransitDetail`、後の移動が違うときは各候補の `transitDetail` に `method`・`route`・必要な `specs` / `links` を設定する。片側だけでも両側でも指定できる。未指定の候補は共通情報にフォールバックするため、意図した経路になるか確認する。
- 同一内容の移動は固定表示、異なる移動は選択中の場所に連動する。場所・前の移動・後の移動はそれぞれ候補間の高さを揃え、インジケーターは場所の直後。連続する複数カルーセルは各候補を切り替え、経路が成立するか確認する。
- 写真の権利とクレジットを確認し、`image` / `images` と `imageCredit` 等を実際の `SpotUnit` と記事で確認する。訪問していない場所を実体験のように書かない。

## 田沢湖・新玉川温泉の往復接続表

これは **田沢湖駅と新玉川温泉・玉川温泉の専用例**。別の駅・路線に同じ指定を流用しない。バスはGTFS、列車は手動作成した `src/data/shinkansen-timetables.json` の参考値。基準日と適用期間は別であり、実際の運行日・変更・遅延は公式情報で確認する。

```js
// 行き：東京 → 田沢湖 → 新玉川温泉（玉川温泉）
connectionGuide: 'tokyo-tazawako',
timetable: { destination: '新玉川温泉', finalStop: '玉川温泉', direction: 'outbound' },

// 帰り：玉川温泉・新玉川温泉 → 田沢湖 → 東京
connectionGuide: 'tazawako-tokyo',
timetable: { destination: '新玉川温泉', finalStop: '玉川温泉', direction: 'return' },
```

行き・帰りとも列車を時刻順に表示し、対応するバスを `TransitTimetable` 内に示す。帰りはバス到着から10分以上後を接続の目安とし、同一バスは繰り返さず、朝の接続できない列車と後続の列車も載せる。臨時列車はその旨と運転日確認の必要性を示す。行きの田沢湖発も到着ではないため、実際の到着と乗換余裕を確認する。表に載らない便を「存在しない」と断定しない。旅行日・曜日・季節・運行例外・公式運行情報へのリンクを維持する。

別路線に展開する場合は既存実装の分岐、GTFS対象停留所・方向・期間・例外・取得失敗／48時間超過時の挙動、列車データの出典と利用条件・基準日を先に検証し、必要な対応を実装する。未対応の路線は公式時刻表への案内を使う。手動列車データが自動更新されるとは扱わない。

## 検証

- 往復をそれぞれ表示し、季節・曜日、候補切替、重複、列車時刻変更、接続なし、欠落・古いデータ、公式リンクを確認する。
- スマホとデスクトップで横スクロール・表の見出し・カルーセル・カードと移動の高さ・インジケーターを確認する。キーボード操作や非表示候補のフォーカスも点検する。
- 接続表は旅程中の該当する移動箇所に置き、重複した見出しや長い注意書きを避ける。誤解を避ける条件と運行情報へのリンクは残す。


## 公開前の自動表示チェック

`tavi-navi` のデプロイでは、Astroビルド後・Pages配信前に、変更された公開中の `TravelTimeline` 型モデルコースをHTMLから確認する。本文の写真がゼロ、写真の提供元が空欄、写真の代替テキストや画像URLが空、宿カードの予約リンクが空、通常の連続地点間の移動表示がない場合は配信を停止する。変更した写真やメタデータを参照する記事も対象。ビルド成果物に対象ページがない場合も停止する。

候補カルーセルを含む区間は誤判定を避けるため警告とし、各候補を切り替えて人が確認する。画像の被写体や利用権、実際の列車接続・営業時間・料金、宿泊や食事の成立、予約先、スマホ画面は自動判定できず、従来のレビュー基準を使って確認結果と出典を残す。未変更の既存記事は検査しない。

正当な事情で例外にする場合は記事内に理由付きのMDXコメントを残す。日・地点は表示順の１始まりで、日を分けて書いた複数の `TravelTimeline` も上から通しで数える。例外はActionsに警告として記録される。例：

```mdx
{/* tavi-audit: no-photo reason="写真の使用許諾を得られない体験" */}
{/* tavi-audit: no-transit day=1 step=2 reason="同じ施設内の連続した体験" */}
{/* tavi-audit: no-credit day=1 step=3 reason="自社制作の図版で提供元表記は不要" */}
```

push・手動実行とも、直近で配信に成功したコミットと今回の差分を自動検査する。前回の配信が失敗した記事変更も、次回の配信で再検査される。成功済みの配信履歴を取得できない場合は、安全のため配信を停止する。手動実行の `audit_article` に `src/content/articles/<記事>.mdx` を指定すると、差分に加えてその記事も検査する。未変更の既存記事が全件検査されるわけではない。異なるブランチや権利なしの画像を確認済みとして扱わない。

自動チェックの正本はワークスペースの `5_script/tavi_course_render_audit.py`。変更後は `python 5_script/tavi_course_render_audit.py --embed` で `6_shared_ui/workflows/tavi-navi-deploy.yml` 内の実行コードを更新し、`python 5_script/test_tavi_course_render_audit.py` と `python 5_script/tavi_course_render_audit.py --verify-embedded` を実行してから、`node 5_script/sync_ui.mjs --project=tavi-navi --workflow=tavi-navi-deploy.yml` で同期する。GitHub Actionsでは生成されたワークフロー内のコードを実行する。
