import kakunodateSummer from '../assets/photos/akita_compressed/03角館の武家屋敷通り.webp';
import kakunodateSummer2 from '../assets/photos/akita_compressed/08角館の武家屋敷通り.webp';
import kakunodateAutumn from '../assets/photos/akita_compressed/10角館の武家屋敷通り.webp';
import akitaArt from '../assets/photos/akita_compressed/01秋田県立美術館.webp';
import akitaFestival from '../assets/photos/akita_compressed/01秋田市民俗芸能伝承館 ねぶり流し館.webp';
import akitaCastle from '../assets/photos/akita_compressed/16千秋公園・久保田城.webp';
import omagariFireworks from '../assets/photos/akita_compressed/03全国花火競技大会「大曲の花火」.webp';
import hachinoheCoast from '../assets/photos/station-heroes/find47_laFhy.jpg';
import shichinoheShrine from '../assets/photos/station-heroes/aomori_4001.jpg';
import ninoheTemple from '../assets/photos/station-heroes/iwate_00000055-1.jpg';
import mizusawaCherry from '../assets/photos/station-heroes/iwate_00001940-6.jpg';
import sakudairaPagoda from '../assets/photos/station-heroes/find47_YmGB0.jpg';
import karuizawaWaterfall from '../assets/photos/station-heroes/find47_IsMnD.jpg';
import niigataCoast from '../assets/photos/station-heroes/find47_OdJ0I.jpg';
import shirakawaCastle from '../content/blog/fukushima-dokokani-shinshirakawa-chikoma-sake-2nights-3days/hero.jpg';
import narukoGorge from '../content/blog/miyagi-dokokani-furukawa-ichinokura-sake-2nights-3days/hero.webp';
import izunuma from '../content/blog/miyagi-dokokani-kurikomakogen-izunuma-1night-2days/izunuma-aerial.jpg';
import aomoriBay from '../content/blog/aomori-dokokani-shinaomori-sake-asamushi-2nights-3days/hero.webp';
import tanigawadake from '../content/blog/gunma-dokokani-kamimokogen-minakami-sake-food-2nights/tanigawadake-winter.jpg';
import tsubameStation from '../content/blog/niigata-dokokani-tsubamesanjo-kamo-sake-food-2nights/hero-open.webp';
import uedaCastle from '../content/blog/nagano-dokokani-ueda-okazaki-bessho-sake-food-2nights/hero-open.webp';
import galaYuzawa from '../content/blog/niigata-dokokani-echigoyuzawa-gala-sake-food-2nights/gala-yuzawa.webp';
import zenkoji from '../content/blog/nagano-dokokani-nagano-zenkoji-nishinomon-sake-food-2nights/zenkoji-temple.webp';
import iiyamaTemple from '../content/blog/nagano-dokokani-iiyama-mizuo-sasazushi-nozawa-onsen-2nights/iiyama-temple.webp';
import takadaGangi from '../content/blog/niigata-dokokani-joetsumyoko-takada-musashino-sake-food-2nights/takada-gangi.webp';

const credit = '写真提供：一般社団法人 秋田県観光連盟「あきたファン」';
const sourceUrl = 'https://akita-fun.jp/photo_gallery';

// 写真に付属するメタデータの撮影地・季節と利用条件を保持する。
export const stationHighlights = {
  shinshirakawa: [{ image: shirakawaCastle, title: '白河小峰城', alt: '白河小峰城の石垣と庭園', caption: '白河小峰城', credit: '写真：TAKA@P.P.R.S / Wikimedia Commons、CC BY-SA 2.0（サイズ調整）', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Komine_Castle,_Shirakawa_City;_August_2010_(10).jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' }],
  furukawa: [{ image: narukoGorge, title: '鳴子峡', alt: '秋の鳴子峡と山々', caption: '鳴子峡の紅葉（秋）', credit: '宮城県 秋の鳴子峡、©T-KIMURA、CC BY 4.0（サイズ調整）', sourceUrl: 'https://find47.jp/ja/i/Il8az.html', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' }],
  kurikomakogen: [{ image: izunuma, title: '伊豆沼・内沼', alt: '上空から見た伊豆沼と内沼', caption: '伊豆沼・内沼の航空写真（2021年）', credit: '国土地理院・国土交通省（国土情報ウェブマッピングシステムを基に作成）', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lake_Izu_and_Lake_Uchi_Aerial_photograph.2021.jpg' }],
  shinaomori: [{ image: aomoriBay, title: '青森ベイエリア', alt: '夜の青森ベイブリッジとアスパム', caption: '青森ベイエリアの夜景', credit: '写真：Angaurits / Wikimedia Commons、CC BY-SA 3.0（サイズ調整）', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aomori_bay.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' }],
  jomorekogen: [{ image: tanigawadake, title: '谷川岳', alt: '冬の谷川岳の雪に覆われた山並み', caption: '谷川岳の冬景色', credit: '谷川岳、©iwashi、CC BY 4.0（サイズ調整）', sourceUrl: 'https://find47.jp/ja/i/u4MQg.html', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' }],
  tsubamesanjo: [{ image: tsubameStation, title: '燕三条駅', alt: '燕三条駅の燕口', caption: '燕三条駅の燕口', credit: '写真：Drph17 / Wikimedia Commons、CC BY 4.0（サイズ調整）', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tsubane-Sanjo_Station_Tsubame_Entrance_Mar2022.jpg', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' }],
  ueda: [{ image: uedaCastle, title: '上田城跡公園', alt: '桜に囲まれた上田城跡公園', caption: '上田城跡公園の桜（春）', credit: '写真：Tomorobi / Wikimedia Commons、CC BY-SA 4.0（サイズ調整）', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ueda_Castle.JPG', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }],
  echigoyuzawa: [{ image: galaYuzawa, title: 'ガーラ湯沢', alt: '冬のガーラ湯沢駅の建物', caption: 'ガーラ湯沢の冬', credit: '写真：Syced / Wikimedia Commons、CC0', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gala-Yuzawa.jpg', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' }],
  nagano: [{ image: zenkoji, title: '善光寺', alt: '善光寺に参拝する人々', caption: '善光寺の参道', credit: '写真：Motokoka / Wikimedia Commons、CC BY-SA 4.0（サイズ調整）', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zenkoji_temple_3.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }],
  iiyama: [{ image: iiyamaTemple, title: '光蓮寺', alt: '飯山市にある光蓮寺の建物と庭', caption: '飯山市の光蓮寺', credit: '写真：Miyuki Meinaka / Wikimedia Commons、CC BY-SA 4.0（サイズ調整）', sourceUrl: 'https://commons.wikimedia.org/wiki/File:K%C5%8Dren-ji_Temple_in_Iiyama.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }],
  joetsumyoko: [{ image: takadaGangi, title: '高田の雁木通り', alt: '上越市高田の雁木通り', caption: '高田の雁木通り', credit: '写真：Drph17 / Wikimedia Commons、CC BY 4.0（サイズ調整）', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Takada_Honcho_Gangi_Arcade_Street_001_August2020.jpg', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' }],
  hachinohe: [{ image: hachinoheCoast, title: '種差海岸', alt: '八戸市の種差海岸と天然芝生地', caption: '種差海岸（夏）', credit: '種差海岸、©SQUAREZERO、CC BY 4.0（サイズ調整）', sourceUrl: 'https://find47.jp/ja/i/laFhy.html', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.ja' }],
  'shichinohe-towada': [{ image: shichinoheShrine, title: '天王神社のつつじ', alt: '七戸町の天王神社を彩るつつじ', caption: '天王神社のつつじ（春）', credit: '写真提供：公益社団法人 青森県観光国際交流機構', sourceUrl: 'https://aomori-tourism.com/photos/detail_4001.html' }],
  ninohe: [{ image: ninoheTemple, title: '天台寺', alt: '雪に包まれた二戸市の天台寺', caption: '天台寺の冬景色', credit: '写真提供：公益財団法人 岩手県観光協会', sourceUrl: 'https://iwatetabi.jp/downloadimage/' }],
  mizusawaesashi: [{ image: mizusawaCherry, title: '水沢競馬場の桜並木', alt: '奥州市の水沢競馬場の桜並木', caption: '水沢競馬場の桜並木（春）', credit: '写真提供：公益財団法人 岩手県観光協会', sourceUrl: 'https://iwatetabi.jp/downloadimage/' }],
  sakudaira: [{ image: sakudairaPagoda, title: '新海三社神社の三重塔', alt: '佐久市の新海三社神社の三重塔', caption: '新海三社神社の三重塔', credit: '新海三社神社 三重塔、©佐久市観光協会、CC BY 4.0（サイズ調整）', sourceUrl: 'https://find47.jp/ja/i/YmGB0.html', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.ja' }],
  karuizawa: [{ image: karuizawaWaterfall, title: '白糸の滝の遊歩道', alt: '軽井沢の白糸の滝へ続く冬の遊歩道', caption: '白糸の滝の遊歩道（冬のライトアップ）', credit: '白糸の滝 遊歩道、©Yasuyuki_Kawano、CC BY 4.0（サイズ調整）', sourceUrl: 'https://find47.jp/ja/i/IsMnD.html', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.ja' }],
  niigata: [{ image: niigataCoast, title: '日和浜の夕景', alt: '新潟市の日和浜に沈む夕日', caption: '日和浜の夕景', credit: '日本海、©RUI、CC BY 4.0（サイズ調整）', sourceUrl: 'https://find47.jp/ja/i/OdJ0I.html', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.ja' }],
  kakunodate: [
    { image: kakunodateSummer, title: '角館の武家屋敷通り', alt: '夏の角館の武家屋敷通り', caption: '角館の武家屋敷通り（夏）', credit, sourceUrl },
    { image: kakunodateSummer2, title: '角館の武家屋敷通り', alt: '夏の角館の武家屋敷通りの風景', caption: '角館の武家屋敷通り（夏）', credit, sourceUrl },
    { image: kakunodateAutumn, title: '角館の武家屋敷通り', alt: '秋の角館の武家屋敷通り', caption: '角館の武家屋敷通り（秋）', credit, sourceUrl },
  ],
  akita: [
    { image: akitaArt, title: '秋田県立美術館', alt: '秋田県立美術館の螺旋階段と天窓', caption: '秋田県立美術館の螺旋階段と天窓', credit, sourceUrl },
    { image: akitaFestival, title: 'ねぶり流し館', alt: '秋田市民俗芸能伝承館の竿燈提灯展示', caption: '秋田市民俗芸能伝承館の竿燈提灯展示', credit, sourceUrl },
    { image: akitaCastle, title: '千秋公園・久保田城', alt: '冬の千秋公園・久保田城', caption: '千秋公園・久保田城（冬）', credit, sourceUrl },
  ],
  omagari: [
    { image: omagariFireworks, title: '大曲の花火', alt: '全国花火競技大会「大曲の花火」', caption: '全国花火競技大会「大曲の花火」（夏の開催時）', credit, sourceUrl },
  ],
};
