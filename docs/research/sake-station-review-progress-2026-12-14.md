# 酒蔵・地酒モデルコースの改稿進捗

確認日：2026年12月14日。対象は [2026年12月13日の記事一覧](dokokani-sake-article-index-2026-12-13.md) に載る43記事。複数の当選駅を1記事で扱うため、43は記事数であり駅数ではない。特集ページは現行 [モデルコース台帳](../../src/data/model-courses.json) の2泊・酒関連の公開対象から動的生成される。

## 判定の見方

- **公開確認済み**：`origin/main` の記事タイトルと、本番URLのHTTP 200・HTMLタイトルが一致。本文全文、写真・予約リンクやすべての更新内容の一致までは確認していない。
- **今回全面改稿済み・配信未確認**：作業ツリーの全面改稿を確認したが、その版の公開は確認できていない。未コミットや未完了の公開条件を含む。
- **企画保留**：新企画書が記事化・公開を保留と明記。旧記事の公開状態とは別。
- **企画中**：新たな企画を進めており、全面改稿の完了扱いにしない。
- **未全面改稿／不明**：今回の全面改稿を裏付ける企画書・コミットを特定できない。改稿されていないことの証明ではない。

2026年12月14日の照合時点の `origin/main` は `8eb2974`。公開確認対象のうち27記事は各URLを取得しHTTP 200とタイトル一致を確認し、白石蔵王は統括担当が本番反映を確認した。統括担当からの本番反映確認も併せて参照。作業ツリーが未コミットでも、別ワークツリーから公開された版があるため、未コミットだけを未公開の根拠にしていない。取得時点の確認であり、HTMLタイトルの一致は本文・画像・リンクすべての版一致の証明ではない。駅別掲載台帳とこの一覧・モデルコース台帳は別。

## 記事一覧

| 地域 | 台帳上の駅ID | 現行記事 | 判定と根拠 |
|---|---|---|---|
| 青森 | `hachinohe` | [どこかにビューーン！八戸の朝市と酒蔵を巡る2泊3日｜街なかホテルと種差海岸の宿](../../src/content/articles/aomori-dokokani-hachinohe-sake-market-2nights.mdx) | 企画保留（[hachinohe-sake-course-2026-12-14.md](hachinohe-sake-course-2026-12-14.md)） |
| 青森 | `shichinohe-towada` | [七戸十和田から鳩正宗と十和田の食、駒泉を選ぶ車なし2泊3日](../../src/content/articles/aomori-dokokani-shichinohetowada-hatomasa-sake-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/aomori/dokokani-shichinohetowada-hatomasa-sake-2nights-3days/)） |
| 青森 | `shinaomori` | [新青森から花札で選ぶ地酒と陸奥湾のほたてを楽しむ2泊3日](../../src/content/articles/aomori-dokokani-shinaomori-sake-asamushi-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `2d4f465`、[本番](https://tavi-navi.net/aomori/dokokani-shinaomori-sake-asamushi-2nights-3days/)） |
| 岩手 | `ichinoseki` | [一ノ関から世嬉の一・平泉・厳美渓を巡る車なし2泊3日](../../src/content/articles/iwate-dokokani-ichinoseki-sekinoichi-sake-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `2d4f465`、[本番](https://tavi-navi.net/iwate/dokokani-ichinoseki-sekinoichi-sake-2nights-3days/)） |
| 岩手 | `kitakami` | [どこかにビューーン！北上から南部杜氏と地酒を楽しむ2泊3日](../../src/content/articles/iwate-dokokani-kitakami-sake-food-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4749707`、[本番](https://tavi-navi.net/iwate/dokokani-kitakami-sake-food-2nights-3days/)） |
| 岩手 | `mizusawaesashi` | [水沢江刺から岩手誉と前沢牛を味わう2泊3日](../../src/content/articles/iwate-dokokani-mizusawaesashi-iwatemeijo-sake-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `1e24020`、[本番](https://tavi-navi.net/iwate/dokokani-mizusawaesashi-iwatemeijo-sake-2nights-3days/)） |
| 岩手 | `morioka` | [盛岡・いわて沼宮内からあさ開と岩手の酒肴をたどる2泊3日](../../src/content/articles/iwate-dokokani-morioka-asabiraki-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/iwate/dokokani-morioka-asabiraki-2nights-3days/)） |
| 岩手 | `ninohe` | [どこかにビューーン！二戸で南部美人と金田一温泉を楽しむ2泊3日](../../src/content/articles/iwate-dokokani-ninohe-nanbubijin-1night-2days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `6e7cea9`、[本番](https://tavi-navi.net/iwate/dokokani-ninohe-nanbubijin-1night-2days/)） |
| 岩手 | `shinhanamaki` | [どこかにビューーン！新花巻から南部杜氏伝承館と温泉宿を比べる2泊3日](../../src/content/articles/iwate-dokokani-shinhanamaki-nanbu-toji-2nights-3days.mdx) | 企画保留（[shinhanamaki-sake-course-2026-12-14.md](shinhanamaki-sake-course-2026-12-14.md)） |
| 岩手 | `shizukuishi` | [どこかにビューーン！雫石の酒蔵ショップと盛岡泊・温泉リゾートを比べる2泊3日](../../src/content/articles/iwate-dokokani-shizukuishi-kikunotsukasa-sake-2nights-3days.mdx) | 企画保留（[shizukuishi-sake-course-2026-12-14.md](shizukuishi-sake-course-2026-12-14.md)） |
| 宮城 | `furukawa` | [どこかにビューーン！古川・一ノ蔵・鳴子温泉を巡る2泊3日](../../src/content/articles/miyagi-dokokani-furukawa-ichinokura-sake-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `6e7cea9`、[本番](https://tavi-navi.net/miyagi/dokokani-furukawa-ichinokura-sake-2nights-3days/)） |
| 宮城 | `kurikomakogen` | [どこかにビューーン！くりこま高原駅から若柳・一関・有壁の地酒と郷土料理を巡る2泊3日](../../src/content/articles/miyagi-dokokani-kurikomakogen-sake-festival-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `0d29069`、[本番](https://tavi-navi.net/miyagi/dokokani-kurikomakogen-sake-festival-2nights-3days/)） |
| 宮城 | `sendai` | [どこかにビューーン！仙台から浦霞のきき酒と宮城の食を楽しむ2泊3日](../../src/content/articles/miyagi-dokokani-sendai-sake-food-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `ea1c0b5`、[本番](https://tavi-navi.net/miyagi/dokokani-sendai-sake-food-2nights-3days/)） |
| 宮城 | `shiroishizao` | [どこかにビューーン！白石蔵王駅から蔵王酒造と白石温麺へ2泊3日](../../src/content/articles/miyagi-dokokani-shiroishizao-zaoshuzo-2nights-3days.mdx) | 公開確認済み（統括担当が本文・写真・楽天27978リンクを実ページで確認、main `8eb2974`、[本番](https://tavi-navi.net/miyagi/dokokani-shiroishizao-zaoshuzo-2nights-3days/)） |
| 秋田 | `akita` | [どこかにビューーン！秋田駅から地酒と郷土料理を味わう2泊3日](../../src/content/articles/akita-dokokani-gourmet-1night-2days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `6bcb295`、[本番](https://tavi-navi.net/akita/dokokani-gourmet-1night-2days/)） |
| 秋田 | `kakunodate` | [どこかにビューーン！角館・大曲から秀よしの酒蔵を訪ねる2泊3日](../../src/content/articles/akita-dokokani-kakunodate-omagari-hideyoshi-sake-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `325777f`、[本番](https://tavi-navi.net/akita/dokokani-kakunodate-omagari-hideyoshi-sake-2nights-3days/)） |
| 秋田 | `tazawako` | [どこかにビューーン！田沢湖と乳頭温泉で秋田の地酒食を楽しむ2泊3日](../../src/content/articles/akita-dokokani-tazawako-lake-nyuto-onsen-2nights-3days.mdx) | 企画保留（[tazawako-sake-course-2026-12-14.md](tazawako-sake-course-2026-12-14.md)） |
| 福島 | `fukushima` | [どこかにビューーン！福島駅から土湯温泉の酒BARと郷土食へ2泊3日](../../src/content/articles/fukushima-dokokani-fukushima-tsuchiyu-sake-2nights-3days.mdx) | 企画保留（[fukushima-station-sake-course-2026-12-14.md](fukushima-station-sake-course-2026-12-14.md)） |
| 福島 | `koriyama` | [どこかにビューーン！郡山から笹の川の直売と磐梯熱海を楽しむ2泊3日](../../src/content/articles/fukushima-dokokani-koriyama-sasanokawa-sake-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `14aa166`、[本番](https://tavi-navi.net/fukushima/dokokani-koriyama-sasanokawa-sake-2nights-3days/)） |
| 福島 | `shinshirakawa` | [どこかにビューーン！新白河駅から千駒酒造と白河・塩原温泉へ2泊3日](../../src/content/articles/fukushima-dokokani-shinshirakawa-chikoma-sake-2nights-3days.mdx) | 企画保留（[shinshirakawa-sake-course-2026-12-14.md](shinshirakawa-sake-course-2026-12-14.md)） |
| 栃木 | `nasushiobara` | [どこかにビューーン！那須塩原駅から黒磯の地酒食と塩原温泉へ2泊3日](../../src/content/articles/tochigi-dokokani-nasushiobara-sake-food-2nights-3days.mdx) | 企画保留（[nasushiobara-sake-course-2026-12-14.md](nasushiobara-sake-course-2026-12-14.md)） |
| 山形 | `akayu` | [赤湯の地酒と高畠ワインをめぐる車なしの2泊3日](../../src/content/articles/yamagata-dokokani-akayu-sake-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/yamagata/dokokani-akayu-sake-2nights/)） |
| 山形 | `yamagata` | [どこかにビューーン！山形駅から地酒と蔵王温泉を楽しむ2泊3日](../../src/content/articles/yamagata-dokokani-castle-city-1night-2days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `d4706ee`、[本番](https://tavi-navi.net/yamagata/dokokani-castle-city-1night-2days/)） |
| 山形 | `sakuranbo-higashine` | [冬の東根で六歌仙と温泉、麩料理を楽しむ車なし2泊3日](../../src/content/articles/yamagata-dokokani-higashine-sake-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/yamagata/dokokani-higashine-sake-2nights/)） |
| 山形 | `kaminoyama-onsen` | [かみのやま温泉で山形の地酒とそばを楽しむ車なし2泊3日](../../src/content/articles/yamagata-dokokani-kaminoyama-sake-food-2nights-3days.mdx) | 今回全面改稿済み・配信未確認（改稿候補 `b827d22` はプレビューCI成功、375px横はみ出しなし、宿A/B同期と3宿の楽天予約先への実遷移を確認済み。古窯の当日の地酒提供、昼食、宿の朝食・送迎は未回答で独立監査は公開・採点保留。改稿候補は本番未反映。旧記事の公開状態とは別） |
| 山形 | `murayama` | [冬の村山で六歌仙の直売所と板そばを訪ねる2泊3日](../../src/content/articles/yamagata-dokokani-murayama-sake-2nights-3days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `0d29069`、[本番](https://tavi-navi.net/yamagata/dokokani-murayama-sake-2nights-3days/)） |
| 山形 | `oishida` | [どこかにビューーン！大石田から銀山温泉へ｜そばと地酒の2泊3日](../../src/content/articles/yamagata-dokokani-oishida-ginzan-sake-food-2nights-3days.mdx) | 企画保留（[oishida-sake-course-2026-12-14.md](oishida-sake-course-2026-12-14.md)） |
| 山形 | `shinjo` | [どこかにビューーン！新庄から肘折温泉へ。小屋酒造の地酒を楽しむ2泊3日](../../src/content/articles/yamagata-dokokani-shinjo-hijiori-1night-2days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/yamagata/dokokani-shinjo-hijiori-1night-2days/)） |
| 山形 | `tendo` | [どこかにビューーン！天童で出羽桜酒造とそばを味わう2泊3日](../../src/content/articles/yamagata-dokokani-tendo-sake-2nights.mdx) | 企画保留（[tendo-sake-course-2026-12-14.md](tendo-sake-course-2026-12-14.md)） |
| 山形 | `yonezawa` | [米沢・高畠から東光の酒蔵と米沢牛を楽しむ車なし2泊3日](../../src/content/articles/yamagata-dokokani-yonezawa-sake-1night-2days.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/yamagata/dokokani-yonezawa-sake-1night-2days/)） |
| 新潟 | `echigoyuzawa` | [越後湯沢の地酒と雪国の食を楽しむ車なし2泊3日](../../src/content/articles/niigata-dokokani-echigoyuzawa-gala-sake-food-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/niigata/dokokani-echigoyuzawa-gala-sake-food-2nights/)） |
| 新潟 | `joetsumyoko` | [上越妙高から高田の地酒と直江津のサメ料理へ、車なし2泊3日](../../src/content/articles/niigata-dokokani-joetsumyoko-takada-musashino-sake-food-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `2d4f465`、[本番](https://tavi-navi.net/niigata/dokokani-joetsumyoko-takada-musashino-sake-food-2nights/)） |
| 新潟 | `nagaoka` | [どこかにビューーン！長岡・摂田屋で醸造文化と地酒｜車なし2泊3日](../../src/content/articles/niigata-dokokani-nagaoka-settaya-sake-food-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `0d29069`、[本番](https://tavi-navi.net/niigata/dokokani-nagaoka-settaya-sake-food-2nights/)） |
| 新潟 | `niigata` | [新潟駅から今代司と港町の酒食を楽しむ車なし2泊3日](../../src/content/articles/niigata-dokokani-niigata-city-imayotsukasa-sake-food-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/niigata/dokokani-niigata-city-imayotsukasa-sake-food-2nights/)） |
| 新潟 | `tsubamesanjo` | [どこかにビューーン！燕三条・加茂・弥彦｜酒器作りと日本酒を味わう2泊3日](../../src/content/articles/niigata-dokokani-tsubamesanjo-kamo-sake-food-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `6e7cea9`、[本番](https://tavi-navi.net/niigata/dokokani-tsubamesanjo-kamo-sake-food-2nights/)） |
| 新潟 | `urasa` | [どこかにビューーン！浦佐から魚沼の里へ｜八海山と魚沼の食を楽しむ2泊3日](../../src/content/articles/niigata-dokokani-urasa-uonuma-sake-2nights-3days.mdx) | 企画保留（[urasa-sake-course-2026-12-14.md](urasa-sake-course-2026-12-14.md)） |
| 群馬 | `annakaharuna` | [どこかにビューーン！安中榛名から磯部温泉へ、日本酒と食を楽しむ2泊3日](../../src/content/articles/gunma-dokokani-annakaharuna-isobe-sake-food-2nights-3days.mdx) | 企画保留（[annakaharuna-sake-course-2026-12-14.md](annakaharuna-sake-course-2026-12-14.md)） |
| 群馬 | `jomorekogen` | [どこかにビューーン！上毛高原から水上へ｜谷川岳の酒と温泉を味わう2泊3日](../../src/content/articles/gunma-dokokani-kamimokogen-minakami-sake-food-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `6e7cea9`、[本番](https://tavi-navi.net/gunma/dokokani-kamimokogen-minakami-sake-food-2nights/)） |
| 長野 | `iiyama` | [どこかにビューーン！飯山で水尾と笹ずし・富倉そば｜野沢温泉も選べる2泊3日](../../src/content/articles/nagano-dokokani-iiyama-mizuo-sasazushi-nozawa-onsen-2nights.mdx) | 企画保留（[iiyama-sake-course-2026-12-14.md](iiyama-sake-course-2026-12-14.md)） |
| 長野 | `karuizawa` | [どこかにビューーン！軽井沢で信州料理と日本酒を楽しむ2泊3日](../../src/content/articles/nagano-dokokani-karuizawa-hoshino-sake-2nights-3days.mdx) | 企画保留（[karuizawa-sake-course-2026-12-14.md](karuizawa-sake-course-2026-12-14.md)） |
| 長野 | `nagano` | [長野駅から西之門の酒蔵と善光寺、門前みそを味わう2泊3日](../../src/content/articles/nagano-dokokani-nagano-zenkoji-nishinomon-sake-food-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `4b05b45`、[本番](https://tavi-navi.net/nagano/dokokani-nagano-zenkoji-nishinomon-sake-food-2nights/)） |
| 長野 | `sakudaira` | [どこかにビューーン！佐久平2泊3日｜千曲錦と佐久の郷土食を味わう](../../src/content/articles/nagano-dokokani-sakudaira-chikumanishiki-sake-food-2nights.mdx) | 公開確認済み（本番HTTP 200・タイトル一致、main `6e7cea9`、[本番](https://tavi-navi.net/nagano/dokokani-sakudaira-chikumanishiki-sake-food-2nights/)） |
| 長野 | `ueda` | [どこかにビューーン！上田で岡崎酒造と城下町の食｜別所温泉も選べる2泊3日](../../src/content/articles/nagano-dokokani-ueda-okazaki-bessho-sake-food-2nights.mdx) | 企画保留（[ueda-sake-course-2026-12-14.md](ueda-sake-course-2026-12-14.md)） |

## 注意が必要な対応関係

- 盛岡の記事は盛岡・いわて沼宮内、米沢の記事は米沢・高畠、角館の記事は角館・大曲を扱う。越後湯沢の記事のGALA湯沢への適用は本文に記載された条件で別途判断する。駅IDは台帳の主駅であり、同記事の対象全駅を列挙したものではない。
- 白石蔵王は独立監査92点、プレビューCI・表示・写真・予約リンクを確認済みとの統括担当の報告あり。main `8eb2974` の本番デプロイ成功、および本文・写真・楽天27978リンクの実ページ反映を統括担当が確認済み。
- 水沢江刺は翠明荘14678の登録、画像と料金、2宿の予約先、宿と見学案の独立選択、スマホ表示、CIを統括担当が確認済み。main `1e24020` の本番デプロイ成功と、見学なし基準・はっと写真・宿14678の楽天リンクが実ページで確認済みとの統括担当の報告あり。本台帳でも本番HTTP 200・タイトル一致を確認。
- 角館・大曲は花葉館の台帳登録、写真・予約先・駅と宿の選択、およびCIを確認済みとの統括担当の報告あり。コミット `325777f` の本番ページはHTTP 200・タイトル一致を確認。
- 企画保留の記事には既存記事があり、既存記事が消えたことを意味しない。新企画の採用前に接続・営業・宿・価格等の未解決事項を確認する。

## 集計（記事単位）

- 公開確認済み：28記事
- 今回全面改稿済み・配信未確認：1記事
- 企画保留：14記事
- 企画中：0記事
- 未全面改稿／不明：0記事

根拠：2026年12月13日一覧、記事本文、`origin/main` と作業ツリーのGit履歴、各研究企画書、モデルコース台帳、2026年12月14日の各本番URLのHTTP・HTMLタイトル照合、および統括担当の本番反映報告。本文全文・各予約導線・画像の配信検証や記事の品質合格を意味しない。

## 次に全面改稿を検討する優先5記事

2026年12月14日の優先順位作成時点で、分類が「未全面改稿／判定不明」だった11記事について、`origin/main` の本文（照合時 `1e24020`）、各記事の画像指定、共通宿台帳と宿カードの実装を比較した編集上の優先順位。検索数・PV・順位による評価ではない。写真点数は宿カードとヒーローを除く本文の `image` 指定の概数で、点数だけを品質の判定基準にはしていない。各リンクは既存記事の作業ツリーを指すが、判断した本文は `origin/main` を確認した。予約先の実遷移・現在の価格・当日の営業は未検証。既存の施設写真・番号を使っていることと、日付指定の宿泊プラン・客室写真を検証済みであることは別に扱う。

| 優先 | 記事 | 現行本文の具体的な弱点 | 次の作業 |
|---|---|---|---|
| 1 | [新白河](../../src/content/articles/fukushima-dokokani-shinshirakawa-chikoma-sake-2nights-3days.mdx) | 1日目の白河ラーメンは店・時刻未指定。2日目の白河〜那須塩原〜塩原温泉、3日目の新白河への復路は列車・バスの便が未設定で、宿の食事と指定列車に接続するか判断できない。千駒は12月原則見学受付なしと書きつつ、代表日のない見学中心案。本文画像2点は小峰城とラーメンの参考写真で、蔵や指定した食事の写真ではない。宿78228・5884の台帳と予約URLはあるが、この行程向けの実売条件・実遷移は未確認。 | 見学が成立する代表日と、不可の場合の酒食を企画担当が調査。宿別に列車・バス、夕朝食と帰路、人数・日付別費用を設計し、被写体の合う画像と予約先を照合。 |
| 2 | [那須塩原](../../src/content/articles/tochigi-dokokani-nasushiobara-sake-food-2nights-3days.mdx) | 指定列車の条件や在来線・塩原線の具体的な発着時刻がなく、完全予約制の割烹石山の食事時間・費用も未設定。2泊目の温泉泊と駅前泊の前後移動・夕朝食の接続を旅行日に読者が確認する構造。本文画像は箒川1点で、料理・酒・施設の実物写真が少ない。宿198329・5884は台帳と予約URLがあるが、旅行日・食事条件を合わせた料金と実遷移は未確認。 | 代表日、割烹の営業と具体献立、2泊目の宿別移動・食事と帰路を公式情報で組み直す。宿の実売条件と写真を照合。 |
| 3 | [雫石](../../src/content/articles/iwate-dokokani-shizukuishi-kikunotsukasa-sake-2nights-3days.mdx) | 直営ショップへの路線交通は未確認で、往復タクシーの所要・料金・配車が未確定。盛岡駅17:45発の冬季送迎に至るJRと、雫石駅16:50着の復路から指定列車までの接続を具体的に示していない。本文画像はじゃじゃ麺のイメージ1点で、ショップの写真ではない。宿395・30801は台帳と予約URLがあるが、当該日の室料・食事・実遷移は未確認。 | 車を使わない主行程の成立可能性、タクシーが必要なら予約・費用、宿別送迎と帰路を企画段階で検証。ショップの営業・被写体に合う写真と宿条件を確認。 |
| 4 | [新花巻](../../src/content/articles/iwate-dokokani-shinhanamaki-nanbu-toji-2nights-3days.mdx) | 新花巻〜花巻〜石鳥谷の列車時刻と、伝承館から戻って花巻駅16:15発送迎に間に合う具体的な便が未設定。温泉宿から新花巻駅8:50着後、指定列車までの乗換余裕も読者判断。本文画像2点のうち、1点は食事のイメージで実店の料理ではなく、もう1点は南部杜氏会館の外観で伝承館内部ではない。宿8533・13483は台帳と予約URLがあるが、指定日・食事条件の料金と実遷移は未確認。 | 代表日と指定列車の許容範囲を決め、伝承館での滞在、JR・送迎、宿別の夕朝食・帰路を一続きで設計。施設と食事の被写体を確認して写真を補う。 |
| 5 | [白石蔵王](../../src/content/articles/miyagi-dokokani-shiroishizao-zaoshuzo-2nights-3days.mdx) | 蔵王酒造13:30開始と宿の14:15／14:30送迎が両立しないことは記事に明記されているが、2泊目温泉案は見学後のタクシー確保が条件で、便・金額・夕食と帰路の具体的な接続が未設定。本文には蔵の展示館と温麺の参考画像など4点があるが、写真と予約した食事・時期は照合が必要。宿カードのパシフィックホテル白石9301は本文に楽天画像と番号がある一方、共通宿台帳に同番号のレコードを確認できず、宿別価格の根拠も示されていない。予約ボタンが動かないと断定はできないため実遷移を要確認。 | 見学の受入日・終了時刻、宿送迎とタクシーを宿別に再企画。9301の施設・写真・価格・共通台帳と予約先を検証し、宿選択に夕食・帰路を連動させる。 |

上記5本はいずれも記事内に宿泊予約リンクを含む広告表記があり、宿番号または公式宿リンクも記載されている。「リンクがない」とは判定していない。次回の企画時に楽天施設番号と予約先、対象日・人数・部屋・食事、写真クレジット、アフィリエイト導線の実表示・実遷移を検証する。順位作成後、白石蔵王は全面改稿・本番反映確認済み、新白河・那須塩原・雫石・新花巻および浦佐は企画保留へ移行した。残る記事も未確認事項があり、優先5本に入らないことを品質合格とは扱わない。
