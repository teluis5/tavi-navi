# 新潟県観光協会写真｜WEB掲載後報告の照合・送信前下書き

調査・本番確認：2026年12月14日（日本時間）。**未送信。** 外部連絡は実施していない。写真IDは各記事の個別 `.source.json` により照合し、全9点の `rights.postPublicationReporting` に「WEB掲載時は掲載日・URLを協会へ連絡」と記録されている。[新潟県観光協会の利用規約](https://niigata-kankou.or.jp/photo/guide.html)もWEB掲出日・URL等の連絡を規定する。利用目的・許諾と掲載報告は別の事項。ユーザーは既存アセットの利用承認取得済みと確認しているが、**この一覧は掲載後の報告を既に送った証拠ではない**。

## 本番照合結果

以下は `https://tavi-navi.net/niigata/<slug>/` に2026/12/14にHTTP GETし、HTTP 200 と HTML内に対応画像IDが存在することを確認した。**画像の表示成功、初回反映時刻、実際に相手へ報告済みかまでは確認していない。** 各日付は記事ソースのfrontmatter値であり、写真追加が同日に実際に本番反映されたという証拠ではない。閲覧日のみで初回掲載日と断定しない。

| 掲載先（記事URL） | 協会の写真ID・被写体 | ソース上の公開日・改稿日 | 写真の掲載日・未確認点 |
|---|---|---|---|
| [燕三条・加茂・弥彦](https://tavi-navi.net/niigata/dokokani-tsubamesanjo-kamo-sake-food-2nights/) | [3580](https://niigata-kankou.or.jp/photo/detail_3580.html)、[3582](https://niigata-kankou.or.jp/photo/detail_3582.html)、[3596](https://niigata-kankou.or.jp/photo/detail_3596.html)：燕市産業史料館／[4032](https://niigata-kankou.or.jp/photo/detail_4032.html)：弥彦神社 | `pubDate` 2026/12/13、`updatedDate` 未記載 | 写真追加の本番掲載日は未確定。2026/12/14時点のHTMLで4 IDを確認。 |
| [長岡・摂田屋](https://tavi-navi.net/niigata/dokokani-nagaoka-settaya-sake-food-2nights/) | [2241](https://niigata-kankou.or.jp/photo/detail_2241.html)：摂田屋／[3006](https://niigata-kankou.or.jp/photo/detail_3006.html)、[3012](https://niigata-kankou.or.jp/photo/detail_3012.html)：長岡 ぽんしゅ館 | `pubDate` 2026/12/12、`updatedDate` 2026/12/13 | 2026/12/14に3 IDを本番HTMLで確認。写真の追加・本番反映日は未確定。画像2241のローカルGitには12/14 00:36 JSTのコミットがあるがデプロイ時刻の証明にはならない。 |
| [新潟駅・今代司](https://tavi-navi.net/niigata/dokokani-niigata-city-imayotsukasa-sake-food-2nights/) | [3688](https://niigata-kankou.or.jp/photo/detail_3688.html)：今代司 | `pubDate` 2026/12/12、`updatedDate` 2026/12/14 | 2026/12/14にIDを本番HTMLで確認。frontmatterの改稿日は掲載日そのものを証明しない。 |
| [浦佐・魚沼の里](https://tavi-navi.net/niigata/dokokani-urasa-uonuma-sake-2nights-3days/) | [2267](https://niigata-kankou.or.jp/photo/detail_2267.html)：八海山雪室 | `pubDate` 2026/12/12、`updatedDate` 2026/12/13 | 2026/12/14にIDを本番HTMLで確認。写真追加の本番掲載日は未確定。 |

本番ページのURLは `src/pages/[pref]/[slug].astro` と `src/utils/slug.ts` の都道府県接頭辞除去に基づいて導出し、それぞれHTTP 200を確認。上表の画像は本文MDXのimport及び同ページHTMLの画像IDを照合した。対象は本worktreeの `src/content/blog/**/niigata_*.source.json` で協会を記載する9点。別経路の静的ページ・素材、他worktreeの未統合変更は今回の網羅対象外。

## 送信前に確定すること

1. デプロイ履歴・公開実績ログから各画像の本番初回掲載日を特定する。記事の `pubDate` と実際の画像追加日を混同しない。特定できなければ報告に「2026/12/14掲載を確認、初回掲載日調査中」と事実どおり記載し、協会にその扱いを確認する。
2. 各ページの実画像が読み込まれることをブラウザで確認。HTML内のIDだけでは実表示の証明にならない。
3. すでに同協会へ当該記事・画像の掲載報告が済んでいるか、許可済みの連絡記録・担当者に確認する。今回こちらからメールやフォーム送信はしていない。
4. 報告先のメールアドレスは規約ページ本文の抽出では確認できなかった。実際の公式画面・申請控えから確認し、推測しない。申請名義・申請目的と利用素材の対応も確認する。
5. ライブラリーの「新潟美食旅（ガストロノミー）」分類の写真は規約上、使用期限が2027/12/31。各写真の分類を別途確認し、該当すれば期限を管理する。各個別メタは原本から長辺1600px以下に縮小・WebP変換と記録しているが、原本の印象を変える加工は禁止されるため使用画像を確認する。

## 送信文案（要確認・未送信）

件名：観光写真のWEB掲載について（タビナビ）

公益社団法人 新潟県観光協会 ご担当者様

観光情報サイト「タビナビ」にて、貴協会の写真ライブラリーの写真を新潟県の観光情報記事に使用しております。下記のページと写真IDについて、2026年12月14日時点で掲載を確認しました。各写真の初回掲載日は現在確認中です。

- 燕三条・加茂・弥彦：ID 3580、3582、3596、4032
  https://tavi-navi.net/niigata/dokokani-tsubamesanjo-kamo-sake-food-2nights/
- 長岡・摂田屋：ID 2241、3006、3012
  https://tavi-navi.net/niigata/dokokani-nagaoka-settaya-sake-food-2nights/
- 新潟駅・今代司：ID 3688
  https://tavi-navi.net/niigata/dokokani-niigata-city-imayotsukasa-sake-food-2nights/
- 浦佐・魚沼の里：ID 2267
  https://tavi-navi.net/niigata/dokokani-urasa-uonuma-sake-2nights-3days/

初回掲載日について、判明後に改めてご連絡いたします。どうぞよろしくお願いいたします。

［申請者名・連絡先は送信前に確認して記入］
