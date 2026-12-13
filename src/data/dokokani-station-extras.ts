// 既存の各コースと、権利情報を保存した写真から整理。
import type { ImageMetadata } from 'astro';
import stationPhoto0 from "../content/blog/yamagata-dokokani-shinjo-matsuri-1night-2days/yamagata_28.jpg";
import stationPhoto1 from "../content/blog/yamagata-dokokani-shinjo-snow-1night-2days/yamagata_6.jpg";
import stationPhoto2 from "../content/blog/yamagata-dokokani-shinjo-hijiori-1night-2days/yamagata_1525.jpg";
import stationPhoto3 from "../content/blog/yamagata-dokokani-oishida-history-1night-2days/yamagata_87.jpg";
import stationPhoto4 from "../content/blog/yamagata-dokokani-oishida-soba-1night-2days/yamagata_86.jpg";
import stationPhoto5 from "../content/blog/yamagata-dokokani-murayama-rose-1night-2days/yamagata_1601.jpg";
import stationPhoto6 from "../content/blog/yamagata-dokokani-murayama-art-1night-2days/yamagata_1602.jpg";
import stationPhoto7 from "../content/blog/yamagata-dokokani-murayama-boat-1night-2days/yamagata_1602.jpg";
import stationPhoto8 from "../content/blog/yamagata-dokokani-higashine-fruit-1night-2days/yamagata_1733.jpg";
import stationPhoto9 from "../content/blog/yamagata-dokokani-higashine-history-1night-2days/yamagata_1516.jpg";
import stationPhoto10 from "../content/blog/yamagata-dokokani-higashine-family-1night-2days/yamagata_1515.jpg";
import stationPhoto11 from "../content/blog/iwate-dokokani-shizukuishi-koiwai-1night-2days/find47_mMKai.jpg";
import stationPhoto12 from "../content/blog/iwate-dokokani-shizukuishi-oshuku-1night-2days/find47_mMKai.jpg";
import stationPhoto13 from "../content/blog/iwate-dokokani-shizukuishi-amihari-1night-2days/find47_mMKai.jpg";
import stationPhoto14 from "../content/blog/iwate-dokokani-iwatenumakunai-art-1night-2days/michinoeki-ishigami-no-oka.jpg";
import stationPhoto15 from "../content/blog/iwate-dokokani-iwatenumakunai-art-1night-2days/michinoeki-ishigami-no-oka.jpg";
import stationPhoto16 from "../content/blog/iwate-dokokani-iwatenumakunai-okunakayama-1night-2days/find47_mMKai.jpg";
import stationPhoto17 from "../content/blog/iwate-dokokani-kitakami-tenshochi-1night-2days/find47_Xvpfi.jpg";
import stationPhoto18 from "../content/blog/iwate-dokokani-kitakami-oni-1night-2days/oninoyakata-exhibit-5-20230325.jpg";
import stationPhoto19 from "../content/blog/iwate-dokokani-kitakami-geto-1night-2days/geto-oyu-kotengu.jpg";
import stationPhoto20 from "../content/blog/miyagi-dokokani-shiroishizao-castle-1night-2days/find47_RsA7j.jpg";
import stationPhoto21 from "../content/blog/miyagi-dokokani-shiroishizao-kokeshi-1night-2days/find47_06GqI.jpg";
import stationPhoto22 from "../content/blog/miyagi-dokokani-shiroishizao-fox-1night-2days/find47_XXMcc.jpg";
import stationPhoto23 from "../content/blog/tochigi-dokokani-nasushiobara-kuroiso-1night-2days/find47_jUW0J.jpg";
import stationPhoto24 from "../content/blog/tochigi-dokokani-nasushiobara-shiobara-1night-2days/find47_G9zmJ.jpg";
import stationPhoto25 from "../content/blog/tochigi-dokokani-nasushiobara-animal-1night-2days/find47_G9zmJ.jpg";
import stationPhoto26 from "../content/blog/yamagata-dokokani-tendo-shogi-1night-2days/yamagata_1512.jpg";
import stationPhoto27 from "../content/blog/yamagata-dokokani-tendo-art-1night-2days/yamagata_1513.jpg";
import stationPhoto28 from "../content/blog/yamagata-dokokani-tendo-yamadera-1night-2days/yamagata_1772.jpg";
import stationPhoto29 from "../content/blog/yamagata-dokokani-kaminoyama-castle-1night-2days/yamagata_1559.jpg";
import stationPhoto30 from "../content/blog/yamagata-dokokani-kaminoyama-mokichi-1night-2days/yamagata_1511.jpg";
import stationPhoto31 from "../content/blog/yamagata-dokokani-kaminoyama-narage-1night-2days/yamagata_1890.jpg";
import stationPhoto32 from "../content/blog/yamagata-dokokani-akayu-onsen-1night-2days/yamagata_1534.jpg";
import stationPhoto33 from "../content/blog/yamagata-dokokani-akayu-kumano-1night-2days/yamagata_177.jpg";
import stationPhoto34 from "../content/blog/yamagata-dokokani-akayu-wine-1night-2days/yamagata_1534.jpg";
import stationPhoto35 from "../content/blog/yamagata-dokokani-takahata-winery-1night-2days/yamagata_1751.jpg";
import stationPhoto36 from "../content/blog/yamagata-dokokani-takahata-hirosuke-1night-2days/yamagata_1802.jpg";
import stationPhoto37 from "../content/blog/yamagata-dokokani-takahata-greenway-1night-2days/yamagata_1803.jpg";
import stationPhoto38 from "../content/blog/iwate-dokokani-shinhanamaki-kenji-1night-2days/find47_0Rz6d.jpg";
import stationPhoto39 from "../content/blog/iwate-dokokani-shinhanamaki-dowamura-1night-2days/find47_2HOIJ.jpg";
import stationPhoto40 from "../content/blog/yamagata-dokokani-yonezawa-uesugi-1night-2days/yamagata_1795.jpg";
import stationPhoto41 from "../content/blog/yamagata-dokokani-yonezawa-sake-1night-2days/yamagata_1793.jpg";
import stationPhoto42 from "../content/blog/yamagata-dokokani-yonezawa-onogawa-1night-2days/onogawa-street.jpg";
import stationPhoto43 from "../content/blog/fukushima-dokokani-koriyama-bandaiatami-1night-2days/find47_oPFGC.jpg";
import stationPhoto44 from "../content/blog/fukushima-dokokani-koriyama-inawashiro-1night-2days/find47_UbH5J.jpg";
import stationPhoto45 from "../content/blog/iwate-dokokani-ichinoseki-hiraizumi-1night-2days/find47_j0xeh.jpg";
import stationPhoto46 from "../content/blog/iwate-dokokani-ichinoseki-genbikei-1night-2days/find47_j0xeh.jpg";
import stationPhoto47 from "../content/blog/iwate-dokokani-ichinoseki-geibikei-1night-2days/find47_chVOG.jpg";
import stationPhoto48 from "../content/blog/iwate-dokokani-morioka-castle-1night-2days/find47_Cvlhe.jpg";
import stationPhoto49 from "../content/blog/iwate-dokokani-morioka-art-1night-2days/find47_p57dB.jpg";
import stationPhoto50 from "../content/blog/iwate-dokokani-morioka-tsunagi-onsen-1night-2days/find47_p57dB.jpg";
import stationPhoto51 from "../content/blog/yamagata-dokokani-yamadera-1night-2days/yamagata_1772.jpg";
import stationPhoto52 from "../content/blog/yamagata-dokokani-castle-city-1night-2days/yamagata_1778.jpg";
import stationPhoto53 from "../content/blog/yamagata-dokokani-zao-onsen-1night-2days/yamagata_37.jpg";
import stationPhoto54 from "../content/blog/miyagi-dokokani-sendai-date-history-1night-2days/sendai-castle-view.jpg";
import stationPhoto55 from "../content/blog/miyagi-dokokani-sendai-matsushima-1night-2days/find47_mqOA0.jpg";
import stationPhoto56 from "../content/blog/miyagi-dokokani-sendai-akiu-onsen-1night-2days/sendai-city-view.jpg";
import stationPhoto57 from "../content/blog/fukushima-dokokani-koseki-music-1night-2days/find47_jUeIg.jpg";
import stationPhoto58 from "../content/blog/fukushima-dokokani-art-photo-1night-2days/find47_GQ7X0.jpg";
import stationPhoto59 from "../content/blog/fukushima-dokokani-iizaka-onsen-1night-2days/find47_FobKQ.jpg";

export const coursePhotos: Record<string, { image: ImageMetadata; title: string; credit: string; sourceUrl: string; licenseUrl: string }> = {
  "/yamagata/dokokani-shinjo-matsuri-1night-2days/": { image: stationPhoto0, title: "夏の新庄まつり開催時の風景。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_28.html", licenseUrl: "" },
  "/yamagata/dokokani-shinjo-snow-1night-2days/": { image: stationPhoto1, title: "雪の里情報館の近くにある最上公園。写真は春の様子です。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_6.html", licenseUrl: "" },
  "/yamagata/dokokani-shinjo-hijiori-1night-2days/": { image: stationPhoto2, title: "夏の肘折温泉", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1525.html", licenseUrl: "" },
  "/yamagata/dokokani-oishida-history-1night-2days/": { image: stationPhoto3, title: "虹ヶ丘公園から見た大石田町の風景。写真の公園はこの行程には含まれません。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_87.html", licenseUrl: "" },
  "/yamagata/dokokani-oishida-soba-1night-2days/": { image: stationPhoto4, title: "小坂から見た大石田町の風景。写真は周辺のイメージです。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_86.html", licenseUrl: "" },
  "/yamagata/dokokani-murayama-rose-1night-2days/": { image: stationPhoto5, title: "夏の東沢バラ公園", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1601.html", licenseUrl: "" },
  "/yamagata/dokokani-murayama-art-1night-2days/": { image: stationPhoto6, title: "夏の村山市・東沢バラ公園。写真の場所はこの行程に含まれません。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1602.html", licenseUrl: "" },
  "/yamagata/dokokani-murayama-boat-1night-2days/": { image: stationPhoto7, title: "夏の村山市・東沢バラ公園。写真の場所は舟下りの行程に含まれません。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1602.html", licenseUrl: "" },
  "/yamagata/dokokani-higashine-fruit-1night-2days/": { image: stationPhoto8, title: "山形のさくらんぼ（イメージ）。写真は特定の施設での撮影を示すものではありません。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1733.html", licenseUrl: "" },
  "/yamagata/dokokani-higashine-history-1night-2days/": { image: stationPhoto9, title: "宿泊候補の一つがある東根温泉の足湯（夏）。足湯は行程には含まれません。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1516.html", licenseUrl: "" },
  "/yamagata/dokokani-higashine-family-1night-2days/": { image: stationPhoto10, title: "宿泊候補の一つがある東根温泉の風景（夏）。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1515.html", licenseUrl: "" },
  "/iwate/dokokani-shizukuishi-koiwai-1night-2days/": { image: stationPhoto11, title: "盛岡市玉山から9月に撮影した岩手山。撮影場所はこの行程に含まれません。", credit: "岩手山、©intiraymi7、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/mMKai.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-shizukuishi-oshuku-1night-2days/": { image: stationPhoto12, title: "盛岡市玉山から9月に撮影した岩手山。撮影場所はこの行程に含まれません。", credit: "岩手山、©intiraymi7、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/mMKai.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-shizukuishi-amihari-1night-2days/": { image: stationPhoto13, title: "盛岡市玉山から9月に撮影した岩手山。撮影場所はこの行程に含まれません。", credit: "岩手山、©intiraymi7、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/mMKai.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-iwatenumakunai-art-1night-2days/": { image: stationPhoto14, title: "道の駅石神の丘（2014年10月撮影）", credit: "写真：アラツク（Wikimedia Commons、CC BY-SA 4.0）", sourceUrl: "https://commons.wikimedia.org/wiki/File:Michinoeki_Ishigami_no_Oka.JPG", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  "/iwate/dokokani-iwatenumakunai-yuhazu-1night-2days/": { image: stationPhoto15, title: "道の駅石神の丘（2014年10月撮影）", credit: "写真：アラツク（Wikimedia Commons、CC BY-SA 4.0）", sourceUrl: "https://commons.wikimedia.org/wiki/File:Michinoeki_Ishigami_no_Oka.JPG", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  "/iwate/dokokani-iwatenumakunai-okunakayama-1night-2days/": { image: stationPhoto16, title: "盛岡市玉山から9月に撮影した岩手山。撮影地は奥中山の行程に含まれません。", credit: "岩手山、©intiraymi7、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/mMKai.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-kitakami-tenshochi-1night-2days/": { image: stationPhoto17, title: "北上・みちのく芸能まつりの写真。まつりはこの行程に含まれません。", credit: "北上・みちのく芸能まつり、©北上市、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/Xvpfi.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-kitakami-oni-1night-2days/": { image: stationPhoto18, title: "北上市立鬼の館に展示されている鬼面。2023年3月撮影。", credit: "鬼の館の展示、Kyotohippie / Wikimedia Commons、CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%9C%D1%83%D0%B7%D0%B5%D0%B9_%D1%87%D0%B5%D1%80%D1%82%D0%B5%D0%B9_5.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  "/iwate/dokokani-kitakami-geto-1night-2days/": { image: stationPhoto19, title: "夏油温泉の大湯と対岸の小天狗の湯（2022年9月撮影）。", credit: "夏油温泉の大湯、さかおり / Wikimedia Commons、CC BY-SA 4.0（サイズ調整）", sourceUrl: "https://commons.wikimedia.org/wiki/File:Oyu_open-air_bath_and_Kotengu_Calcareous_Sinter_at_Geto_Hot_Springs.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  "/miyagi/dokokani-shiroishizao-castle-1night-2days/": { image: stationPhoto20, title: "白石川堤一目千本桜の春。写真の場所は白石城ではなく、この行程に含まれません。", credit: "宮城 白石川堤一目千本桜、©Syuta、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/RsA7j.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/miyagi/dokokani-shiroishizao-kokeshi-1night-2days/": { image: stationPhoto21, title: "宮城県柴田町の船岡城址公園の夜桜。この行程には含まれません。", credit: "夜桜も名所、©furuken3、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/06GqI.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/miyagi/dokokani-shiroishizao-fox-1night-2days/": { image: stationPhoto22, title: "秋の蔵王の御釜。写真は蔵王キツネ村ではなく、この行程には含まれません。", credit: "蔵王の御釡、©K_W_、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/XXMcc.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/tochigi/dokokani-nasushiobara-kuroiso-1night-2days/": { image: stationPhoto23, title: "秋の那須連山・朝日岳。写真の場所はこの行程に含まれません。", credit: "朝日岳、©Akiko_Toshinai、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/jUW0J.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/tochigi/dokokani-nasushiobara-shiobara-1night-2days/": { image: stationPhoto24, title: "秋の那須岳。写真は塩原温泉街ではなく、この行程には含まれません。", credit: "秋燃ゆる那須岳、©9689tatsuya、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/G9zmJ.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/tochigi/dokokani-nasushiobara-animal-1night-2days/": { image: stationPhoto25, title: "秋の那須岳。この山の写真は那須どうぶつ王国内で撮影されたものではありません。", credit: "秋燃ゆる那須岳、©9689tatsuya、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/G9zmJ.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/yamagata/dokokani-tendo-shogi-1night-2days/": { image: stationPhoto26, title: "夏の天童温泉。季節によって景色は異なります。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1512.html", licenseUrl: "" },
  "/yamagata/dokokani-tendo-art-1night-2days/": { image: stationPhoto27, title: "夏の天童温泉。季節によって景色は異なります。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1513.html", licenseUrl: "" },
  "/yamagata/dokokani-tendo-yamadera-1night-2days/": { image: stationPhoto28, title: "山寺　開山堂", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1772.html", licenseUrl: "" },
  "/yamagata/dokokani-kaminoyama-castle-1night-2days/": { image: stationPhoto29, title: "上山城", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1559.html", licenseUrl: "" },
  "/yamagata/dokokani-kaminoyama-mokichi-1night-2days/": { image: stationPhoto30, title: "夏のかみのやま温泉の足湯。写真の場所はこの行程に含まれません。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1511.html", licenseUrl: "" },
  "/yamagata/dokokani-kaminoyama-narage-1night-2days/": { image: stationPhoto31, title: "楢下宿「丹野こんにゃく」こんにゃく番所", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1890.html", licenseUrl: "" },
  "/yamagata/dokokani-akayu-onsen-1night-2days/": { image: stationPhoto32, title: "夏の赤湯温泉", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1534.html", licenseUrl: "" },
  "/yamagata/dokokani-akayu-kumano-1night-2days/": { image: stationPhoto33, title: "熊野大社", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_177.html", licenseUrl: "" },
  "/yamagata/dokokani-akayu-wine-1night-2days/": { image: stationPhoto34, title: "夏の赤湯温泉", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1534.html", licenseUrl: "" },
  "/yamagata/dokokani-takahata-winery-1night-2days/": { image: stationPhoto35, title: "山形のぶどう（イメージ）。写真は特定の施設での撮影を示すものではありません。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1751.html", licenseUrl: "" },
  "/yamagata/dokokani-takahata-hirosuke-1night-2days/": { image: stationPhoto36, title: "高畠町の安久津八幡神社。写真の場所はこの行程に含まれません。", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1802.html", licenseUrl: "" },
  "/yamagata/dokokani-takahata-greenway-1night-2days/": { image: stationPhoto37, title: "安久津八幡神社", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1803.html", licenseUrl: "" },
  "/iwate/dokokani-shinhanamaki-kenji-1night-2days/": { image: stationPhoto38, title: "遠野市の宮守川橋梁を走るSL銀河（2014年撮影）。この場所は行程外で、列車は2023年に運行を終了しました。", credit: "めがね橋を走るSL銀河、©SQUAREZERO、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/0Rz6d.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-shinhanamaki-dowamura-1night-2days/": { image: stationPhoto39, title: "遠野市の宮守川橋梁を走るSL銀河の特別運行（2014年撮影）。この場所は行程外で、列車は2023年に運行を終了しました。", credit: "めがね橋を走るSL銀河ナイトクルーズ、©SQUAREZERO、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/2HOIJ.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/yamagata/dokokani-yonezawa-uesugi-1night-2days/": { image: stationPhoto40, title: "上杉神社", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1795.html", licenseUrl: "" },
  "/yamagata/dokokani-yonezawa-sake-1night-2days/": { image: stationPhoto41, title: "上杉家御廟所", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1793.html", licenseUrl: "" },
  "/yamagata/dokokani-yonezawa-onogawa-1night-2days/": { image: stationPhoto42, title: "小野川温泉の中心街", credit: "妖精書士 / Wikimedia Commons（CC0 1.0）", sourceUrl: "https://commons.wikimedia.org/wiki/File:Onogawa_onsen_street.jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  "/fukushima/dokokani-koriyama-bandaiatami-1night-2days/": { image: stationPhoto43, title: "猪苗代町の達沢不動滝（6月撮影）。写真の場所は磐梯熱海のこの行程に含まれません。", credit: "猪苗代町 達沢不動滝、©SQUAREZERO、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/oPFGC.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/fukushima/dokokani-koriyama-inawashiro-1night-2days/": { image: stationPhoto44, title: "猪苗代町の観音寺川の春。写真の場所はこの行程に含まれません。", credit: "猪苗代町 観音寺川の桜、©SQUAREZERO、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/UbH5J.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-ichinoseki-hiraizumi-1night-2days/": { image: stationPhoto45, title: "一関市にある厳美渓の夏。写真の場所はこの平泉の行程には含まれません。", credit: "岩手県一関市 厳美渓、©T-KIMURA、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/j0xeh.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-ichinoseki-genbikei-1night-2days/": { image: stationPhoto46, title: "厳美渓", credit: "岩手県一関市 厳美渓、©T-KIMURA、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/j0xeh.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-ichinoseki-geibikei-1night-2days/": { image: stationPhoto47, title: "秋の猊鼻渓", credit: "岩手 一関市の猊鼻渓、©T-KIMURA、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/chVOG.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-morioka-castle-1night-2days/": { image: stationPhoto48, title: "春の盛岡城跡公園", credit: "盛岡城跡公園、©Cygnus_morioka、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/Cvlhe.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-morioka-art-1night-2days/": { image: stationPhoto49, title: "盛岡市の岩手銀行赤レンガ館（12月撮影）。写真の場所はこの行程に含まれません。", credit: "岩手銀行 赤レンガ館、©Cygnus_morioka、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/p57dB.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/iwate/dokokani-morioka-tsunagi-onsen-1night-2days/": { image: stationPhoto50, title: "盛岡市の岩手銀行赤レンガ館（12月撮影）。写真の場所はこの行程に含まれません。", credit: "岩手銀行 赤レンガ館、©Cygnus_morioka、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/p57dB.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/yamagata/dokokani-yamadera-1night-2days/": { image: stationPhoto51, title: "山寺　開山堂", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1772.html", licenseUrl: "" },
  "/yamagata/dokokani-castle-city-1night-2days/": { image: stationPhoto52, title: "文翔館", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_1778.html", licenseUrl: "" },
  "/yamagata/dokokani-zao-onsen-1night-2days/": { image: stationPhoto53, title: "蔵王3（蔵王温泉・上湯共同浴場）", credit: "写真提供：山形県", sourceUrl: "https://yamagatakanko.com/photos/detail_37.html", licenseUrl: "" },
  "/miyagi/dokokani-sendai-date-history-1night-2days/": { image: stationPhoto54, title: "仙台城跡からの眺め（2012年11月撮影）。現在の街並みとは異なる場合があります。", credit: "写真：Photock", sourceUrl: "https://photock.jp/photo/view-of-sendai-city-from-the-ruins-of-sendai-castle", licenseUrl: "" },
  "/miyagi/dokokani-sendai-matsushima-1night-2days/": { image: stationPhoto55, title: "春の松島湾", credit: "桜と松島湾、©Makoto_Lab、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/mqOA0.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/miyagi/dokokani-sendai-akiu-onsen-1night-2days/": { image: stationPhoto56, title: "仙台城跡から見た市街地（2012年11月撮影）。城跡はこの秋保温泉の行程には含まれません。", credit: "写真：Photock", sourceUrl: "https://photock.jp/photo/view-of-sendai-city-from-the-ruins-of-sendai-castle-2", licenseUrl: "" },
  "/fukushima/dokokani-koseki-music-1night-2days/": { image: stationPhoto57, title: "福島市の花見山公園の春。写真の場所はこの行程に含まれません。", credit: "福島 福島市渡利 花見山公園の桜と吾妻連峰、©T-KIMURA、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/jUeIg.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/fukushima/dokokani-art-photo-1night-2days/": { image: stationPhoto58, title: "福島市の花見山公園の春。写真の場所はこの行程に含まれません。", credit: "福島 福島市渡利 花見山公園の春色に染まる桃源郷、©T-KIMURA、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/GQ7X0.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
  "/fukushima/dokokani-iizaka-onsen-1night-2days/": { image: stationPhoto59, title: "福島市の花見山公園の春。写真の場所はこの行程に含まれません。", credit: "福島県 福島市渡利 花見山公園の桜、©T-KIMURA、クリエイティブ・コモンズ・ライセンス【表示4.0 国際】（サイズ調整）", sourceUrl: "https://find47.jp/ja/i/FobKQ.html", licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja" },
};

export const stationHotelKeys: Record<string, string[]> = {
  "shinjo": [
    "hotel44176",
    "hotel17757"
  ],
  "oishida": [
    "hotel19279"
  ],
  "murayama": [
    "hotel38446",
    "hotel165978"
  ],
  "sakuranbo-higashine": [
    "hotel11339",
    "hotel53094",
    "hotel167461"
  ],
  "shizukuishi": [
    "hotel30801",
    "hotel67443",
    "hotel70310"
  ],
  "iwatenumakunai": [
    "hotel164673"
  ],
  "ninohe": [
    "ninohePark",
    "hotel8656"
  ],
  "kitakami": [
    "hotel1668",
    "hotel76399"
  ],
  "mizusawaesashi": [
    "routeInnOshu",
    "hotel5574",
    "hotel5363"
  ],
  "kurikomakogen": [
    "hotelEpoca",
    "hotel11371",
    "hotel15409"
  ],
  "furukawa": [
    "hotel7163",
    "hotel67980",
    "hotel9300"
  ],
  "shiroishizao": [
    "hotel20502",
    "hotel27978"
  ],
  "nasushiobara": [
    "hotel198329",
    "hotel78180",
    "hotel182177"
  ],
  "tendo": [
    "tendoHotel",
    "hotel53746",
    "hotel75264"
  ],
  "kaminoyama-onsen": [
    "hayamakan",
    "hotel27923",
    "hotel5323"
  ],
  "akayu": [
    "hotel18448",
    "hotel13459"
  ],
  "takahata": [
    "folkloroTakahata"
  ],
  "shinshirakawa": [
    "casaShinshirakawa",
    "hotel78228",
    "hotel70337"
  ],
  "shinhanamaki": [
    "hotel8533",
    "hotel167781",
    "hotel13485"
  ],
  "yonezawa": [
    "hotel31472",
    "hotel84591",
    "hotel29675",
    "hotel109154"
  ],
  "koriyama": [
    "hotel53174",
    "hotel158751",
    "hotel51245"
  ],
  "ichinoseki": [
    "matsunokaIchinoseki",
    "hotel70882",
    "hotel54959"
  ],
  "morioka": [
    "hotel395",
    "hotel396",
    "hotel183248"
  ],
  "yamagata": [
    "hotel1701",
    "hotel12655",
    "hotel182853"
  ],
  "sendai": [
    "metropolitanSendai",
    "hotel160731",
    "hotel19512"
  ],
  "fukushima": [
    "hotel42001",
    "hotel67908",
    "hotel5431"
  ],
  "kakunodate": [
    "hotel1720"
  ],
  "omagari": [
    "hotel8538",
    "hotel55778"
  ],
  "hachinohe": [
    "hotel16115",
    "hotel78159",
    "hotel142671"
  ],
  "shichinohe-towada": [
    "hotel196217"
  ],
  "shinaomori": [
    "hotel192183",
    "hotel1482",
    "hotel167605"
  ]
};

export const stationAccess: Record<string, { href: string; route: string; method: string }[]> = {
  "shinjo": [],
  "oishida": [],
  "murayama": [],
  "sakuranbo-higashine": [],
  "shizukuishi": [],
  "iwatenumakunai": [
    {
      "href": "/iwate/dokokani-iwatenumakunai-art-1night-2days/",
      "route": "いわて沼宮内駅 → 石神の丘美術館・道の駅",
      "method": "徒歩"
    },
    {
      "href": "/iwate/dokokani-iwatenumakunai-yuhazu-1night-2days/",
      "route": "いわて沼宮内駅 → 御堂駅 → 弓弭の泉",
      "method": "IGRいわて銀河鉄道・徒歩（5〜10月）"
    },
    {
      "href": "/iwate/dokokani-iwatenumakunai-okunakayama-1night-2days/",
      "route": "いわて沼宮内駅 → 奥中山高原駅 → ホテル奥中山高原",
      "method": "IGRいわて銀河鉄道・送迎またはバス"
    }
  ],
  "ninohe": [
    {
      "href": "/iwate/dokokani-ninohe-kunohe-1night-2days/",
      "route": "二戸駅 → 二戸パークホテル",
      "method": "徒歩またはタクシー"
    },
    {
      "href": "/iwate/dokokani-ninohe-tendaiji-1night-2days/",
      "route": "二戸駅 → 二戸パークホテル",
      "method": "徒歩またはタクシー"
    },
    {
      "href": "/iwate/dokokani-ninohe-design-science-1night-2days/",
      "route": "二戸駅 → 二戸パークホテル",
      "method": "徒歩またはタクシー"
    }
  ],
  "kitakami": [
    {
      "href": "/iwate/dokokani-kitakami-tenshochi-1night-2days/",
      "route": "北上駅西口 → 南部ホテル",
      "method": "徒歩"
    },
    {
      "href": "/iwate/dokokani-kitakami-oni-1night-2days/",
      "route": "北上駅西口 ⇄ 鬼の館",
      "method": "事前予約タクシー（おに丸号は曜日・接続条件を確認）"
    },
    {
      "href": "/iwate/dokokani-kitakami-geto-1night-2days/",
      "route": "北上駅東口 → 元湯夏油",
      "method": "宿泊者送迎（3日前までに予約・送迎付きプラン）"
    }
  ],
  "mizusawaesashi": [
    {
      "href": "/iwate/dokokani-mizusawaesashi-fujiwara-1night-2days/",
      "route": "水沢江刺駅 → 水沢駅周辺",
      "method": "路線バスまたはタクシー"
    },
    {
      "href": "/iwate/dokokani-mizusawaesashi-choei-1night-2days/",
      "route": "水沢江刺駅 → 水沢駅周辺",
      "method": "路線バスまたはタクシー"
    },
    {
      "href": "/iwate/dokokani-mizusawaesashi-space-1night-2days/",
      "route": "水沢江刺駅 → 水沢駅周辺",
      "method": "路線バスまたはタクシー"
    }
  ],
  "kurikomakogen": [
    {
      "href": "/miyagi/dokokani-kurikomakogen-izunuma-1night-2days/",
      "route": "くりこま高原駅 → ホテルエポカ",
      "method": "徒歩"
    },
    {
      "href": "/miyagi/dokokani-kurikomakogen-kuriden-1night-2days/",
      "route": "くりこま高原駅 → ホテルエポカ",
      "method": "徒歩"
    },
    {
      "href": "/miyagi/dokokani-kurikomakogen-geopark-1night-2days/",
      "route": "くりこま高原駅 → ジオパーク → くりでん・細倉",
      "method": "駅前レンタカー"
    }
  ],
  "furukawa": [
    {
      "href": "/miyagi/dokokani-furukawa-yoshino-1night-2days/",
      "route": "古川駅 → スマイルホテル古川",
      "method": "徒歩"
    },
    {
      "href": "/miyagi/dokokani-furukawa-yubikan-naruko-2nights-3days/",
      "route": "古川駅 → 醸室 → 有備館 → 鳴子温泉",
      "method": "徒歩・JR陸羽東線"
    },
    {
      "href": "/miyagi/dokokani-furukawa-naruko-1night-2days/",
      "route": "古川駅 → 鳴子温泉駅",
      "method": "JR陸羽東線"
    }
  ],
  "shiroishizao": [
    {
      "href": "/miyagi/dokokani-shiroishizao-castle-1night-2days/",
      "route": "白石蔵王駅 → ベネシアンホテル白石蔵王",
      "method": "徒歩"
    },
    {
      "href": "/miyagi/dokokani-shiroishizao-kokeshi-1night-2days/",
      "route": "白石蔵王駅 → 湯主一條",
      "method": "要予約の送迎またはタクシー"
    },
    {
      "href": "/miyagi/dokokani-shiroishizao-fox-1night-2days/",
      "route": "白石蔵王駅 ⇄ 宮城蔵王キツネ村",
      "method": "事前予約タクシー（要予約）"
    }
  ],
  "nasushiobara": [
    {
      "href": "/tochigi/dokokani-nasushiobara-kuroiso-1night-2days/",
      "route": "那須塩原駅西口 → 東横INN那須塩原駅西口",
      "method": "徒歩"
    },
    {
      "href": "/tochigi/dokokani-nasushiobara-shiobara-1night-2days/",
      "route": "那須塩原駅 → 那須塩原温泉 タキガワテラス",
      "method": "要予約の送迎または路線バス・タクシー"
    },
    {
      "href": "/tochigi/dokokani-nasushiobara-animal-1night-2days/",
      "route": "那須塩原駅西口 → 東横INN那須塩原駅西口",
      "method": "徒歩"
    }
  ],
  "tendo": [
    {
      "href": "/yamagata/dokokani-tendo-shogi-1night-2days/",
      "route": "天童駅 → 天童ホテル",
      "method": "要予約の送迎またはタクシー"
    },
    {
      "href": "/yamagata/dokokani-tendo-art-1night-2days/",
      "route": "天童駅 → 天童ホテル",
      "method": "要予約の送迎またはタクシー"
    },
    {
      "href": "/yamagata/dokokani-tendo-yamadera-1night-2days/",
      "route": "天童駅 → 天童ホテル",
      "method": "要予約の送迎またはタクシー"
    }
  ],
  "kaminoyama-onsen": [
    {
      "href": "/yamagata/dokokani-kaminoyama-castle-1night-2days/",
      "route": "かみのやま温泉駅 → 葉山舘",
      "method": "要予約の送迎またはタクシー"
    },
    {
      "href": "/yamagata/dokokani-kaminoyama-mokichi-1night-2days/",
      "route": "かみのやま温泉駅 → 葉山舘",
      "method": "要予約の送迎またはタクシー"
    },
    {
      "href": "/yamagata/dokokani-kaminoyama-narage-1night-2days/",
      "route": "かみのやま温泉駅 → 葉山舘",
      "method": "要予約の送迎またはタクシー"
    }
  ],
  "akayu": [
    {
      "href": "/yamagata/dokokani-akayu-onsen-1night-2days/",
      "route": "赤湯駅 → 櫻湯 山茱萸",
      "method": "要予約の送迎またはタクシー"
    },
    {
      "href": "/yamagata/dokokani-akayu-kumano-1night-2days/",
      "route": "赤湯駅 → 櫻湯 山茱萸",
      "method": "要予約の送迎またはタクシー"
    },
    {
      "href": "/yamagata/dokokani-akayu-wine-1night-2days/",
      "route": "赤湯駅 → 櫻湯 山茱萸",
      "method": "要予約の送迎またはタクシー"
    }
  ],
  "takahata": [
    {
      "href": "/yamagata/dokokani-takahata-winery-1night-2days/",
      "route": "高畠駅 → ホテルフォルクローロ高畠",
      "method": "徒歩"
    },
    {
      "href": "/yamagata/dokokani-takahata-hirosuke-1night-2days/",
      "route": "高畠駅 → ホテルフォルクローロ高畠",
      "method": "徒歩"
    },
    {
      "href": "/yamagata/dokokani-takahata-greenway-1night-2days/",
      "route": "高畠駅 → ホテルフォルクローロ高畠",
      "method": "徒歩"
    }
  ],
  "shinshirakawa": [
    {
      "href": "/fukushima/dokokani-shinshirakawa-komine-1night-2days/",
      "route": "新白河駅東口 → カーサホテル新白河",
      "method": "徒歩"
    },
    {
      "href": "/fukushima/dokokani-shinshirakawa-nanko-1night-2days/",
      "route": "新白河駅東口 → カーサホテル新白河",
      "method": "徒歩"
    },
    {
      "href": "/fukushima/dokokani-shinshirakawa-seki-1night-2days/",
      "route": "新白河駅東口 → カーサホテル新白河",
      "method": "徒歩"
    }
  ],
  "shinhanamaki": [
    {
      "href": "/iwate/dokokani-shinhanamaki-kenji-1night-2days/",
      "route": "新花巻駅 → 花巻駅",
      "method": "JR釜石線"
    },
    {
      "href": "/iwate/dokokani-shinhanamaki-dowamura-1night-2days/",
      "route": "新花巻駅 → 花巻駅",
      "method": "JR釜石線"
    },
    {
      "href": "/iwate/dokokani-shinhanamaki-hanamakionsen-2nights-3days/",
      "route": "新花巻駅 → 花巻温泉",
      "method": "定額タクシー／予約制送迎バス"
    }
  ],
  "yonezawa": [
    {
      "href": "/yamagata/dokokani-yonezawa-uesugi-1night-2days/",
      "route": "米沢駅西口 → 東横INN米沢駅前",
      "method": "徒歩約3分"
    },
    {
      "href": "/yamagata/dokokani-yonezawa-sake-1night-2days/",
      "route": "米沢駅西口 → 東横INN米沢駅前",
      "method": "徒歩約3分"
    },
    {
      "href": "/yamagata/dokokani-yonezawa-onogawa-1night-2days/",
      "route": "米沢駅前 → 小野川温泉",
      "method": "山交バス"
    }
  ],
  "koriyama": [
    {
      "href": "/fukushima/dokokani-koriyama-space-1night-2days/",
      "route": "郡山駅 → ホテルグローバルビュー郡山",
      "method": "徒歩約4分"
    },
    {
      "href": "/fukushima/dokokani-koriyama-bandaiatami-1night-2days/",
      "route": "郡山駅 → 磐梯熱海駅",
      "method": "JR磐越西線"
    },
    {
      "href": "/fukushima/dokokani-koriyama-inawashiro-1night-2days/",
      "route": "郡山駅 → ホテルグローバルビュー郡山",
      "method": "徒歩約4分"
    }
  ],
  "ichinoseki": [
    {
      "href": "/iwate/dokokani-ichinoseki-hiraizumi-1night-2days/",
      "route": "一ノ関駅 → ホテル松の薫一関",
      "method": "徒歩約1分"
    },
    {
      "href": "/iwate/dokokani-ichinoseki-genbikei-1night-2days/",
      "route": "一ノ関駅 → ホテル松の薫一関",
      "method": "徒歩約1分"
    },
    {
      "href": "/iwate/dokokani-ichinoseki-geibikei-1night-2days/",
      "route": "一ノ関駅 → ホテル松の薫一関",
      "method": "徒歩約1分"
    }
  ],
  "morioka": [
    {
      "href": "/iwate/dokokani-morioka-castle-1night-2days/",
      "route": "盛岡駅 → ホテルメトロポリタン盛岡 本館",
      "method": "徒歩約1分"
    },
    {
      "href": "/iwate/dokokani-morioka-art-1night-2days/",
      "route": "盛岡駅 → ホテルメトロポリタン盛岡 本館",
      "method": "徒歩約1分"
    },
    {
      "href": "/iwate/dokokani-morioka-tsunagi-onsen-1night-2days/",
      "route": "盛岡駅 → 盛岡手づくり村前",
      "method": "岩手県交通バス"
    }
  ],
  "yamagata": [
    {
      "href": "/yamagata/dokokani-yamadera-1night-2days/",
      "route": "山形駅 → ホテルメトロポリタン山形",
      "method": "駅直結"
    },
    {
      "href": "/yamagata/dokokani-castle-city-1night-2days/",
      "route": "山形駅 → ホテルメトロポリタン山形",
      "method": "駅直結"
    },
    {
      "href": "/yamagata/dokokani-zao-onsen-1night-2days/",
      "route": "山形駅前 → 蔵王温泉バスターミナル",
      "method": "山交バス"
    }
  ],
  "sendai": [
    {
      "href": "/miyagi/dokokani-sendai-date-history-1night-2days/",
      "route": "仙台駅西口 → ホテルメトロポリタン仙台",
      "method": "徒歩約1分"
    },
    {
      "href": "/miyagi/dokokani-sendai-matsushima-1night-2days/",
      "route": "仙台駅西口 → ホテルメトロポリタン仙台",
      "method": "徒歩約1分"
    },
    {
      "href": "/miyagi/dokokani-sendai-akiu-onsen-1night-2days/",
      "route": "仙台駅前 → 秋保温泉湯元",
      "method": "宮城交通バス"
    }
  ],
  "fukushima": [
    {
      "href": "/fukushima/dokokani-koseki-music-1night-2days/",
      "route": "福島駅東口 → 福島市街なか交流館",
      "method": "徒歩約1分"
    },
    {
      "href": "/fukushima/dokokani-art-photo-1night-2days/",
      "route": "福島駅東口 → 福島市写真美術館",
      "method": "徒歩約15分"
    },
    {
      "href": "/fukushima/dokokani-iizaka-onsen-1night-2days/",
      "route": "福島駅 → 飯坂温泉駅",
      "method": "福島交通飯坂線"
    }
  ],
  "kakunodate": [
    {
      "href": "/akita/dokokani-kakunodate-bukeyashiki-daytrip/",
      "route": "角館駅 → 青柳家",
      "method": "徒歩の目安 25〜30分"
    },
    {
      "href": "/akita/dokokani-kakunodate-art-literature-1night-2days/",
      "route": "角館駅 → 新潮社記念文学館",
      "method": "徒歩約10分"
    },
    {
      "href": "/akita/dokokani-kakunodate-kabazaiku-1night-2days/",
      "route": "角館駅 → 角館樺細工伝承館",
      "method": "徒歩約15分"
    }
  ],
  "omagari": [
    {
      "href": "/akita/dokokani-omagari-hanabi-1night-2days/",
      "route": "大曲駅（西口） → はなび・アム",
      "method": "徒歩の目安 10〜15分"
    },
    {
      "href": "/akita/dokokani-omagari-yokote-1night-2days/",
      "route": "大曲駅 → 横手駅",
      "method": "JR奥羽本線"
    },
    {
      "href": "/akita/dokokani-omagari-masuda-manga-1night-2days/",
      "route": "大曲駅 → 横手駅",
      "method": "JR奥羽本線"
    }
  ],
  "hachinohe": [
    {
      "href": "/aomori/dokokani-hachinohe-hasshoku-daytrip/",
      "route": "八戸駅東口4番のりば → 八食センター厨スタジアム東口",
      "method": "八食150円バス"
    },
    {
      "href": "/aomori/dokokani-hachinohe-tanesashi-1night-2days/",
      "route": "八戸駅東口 → JR東日本ホテルメッツ 八戸",
      "method": "徒歩約1分"
    },
    {
      "href": "/aomori/dokokani-hachinohe-art-city-1night-2days/",
      "route": "八戸駅東口 → JR東日本ホテルメッツ 八戸",
      "method": "徒歩約1分"
    }
  ],
  "shichinohe-towada": [
    {
      "href": "/aomori/dokokani-shichinohe-towada-art-daytrip/",
      "route": "七戸十和田駅 → 十和田市現代美術館前",
      "method": "十和田観光電鉄バス（平日）"
    },
    {
      "href": "/aomori/dokokani-shichinohe-towada-takayamamuseum-1night-2days/",
      "route": "七戸十和田駅 → ピースワン七戸十和田",
      "method": "徒歩"
    },
    {
      "href": "/aomori/dokokani-shichinohe-towada-futatsumori-1night-2days/",
      "route": "七戸十和田駅 → ピースワン七戸十和田",
      "method": "徒歩"
    }
  ],
  "shinaomori": [
    {
      "href": "/aomori/dokokani-shinaomori-warasse-daytrip/",
      "route": "新青森駅 → 青森駅",
      "method": "JR奥羽本線"
    },
    {
      "href": "/aomori/dokokani-shinaomori-jomon-art-1night-2days/",
      "route": "新青森駅 → 青森駅",
      "method": "JR奥羽本線"
    },
    {
      "href": "/aomori/dokokani-shinaomori-hakkodamaru-1night-2days/",
      "route": "新青森駅 → 青森駅",
      "method": "JR奥羽本線"
    }
  ]
};
