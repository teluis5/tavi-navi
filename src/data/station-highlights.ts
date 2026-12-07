import kakunodateSummer from '../assets/photos/akita_compressed/03角館の武家屋敷通り.webp';
import kakunodateSummer2 from '../assets/photos/akita_compressed/08角館の武家屋敷通り.webp';
import kakunodateAutumn from '../assets/photos/akita_compressed/10角館の武家屋敷通り.webp';
import akitaArt from '../assets/photos/akita_compressed/01秋田県立美術館.webp';
import akitaFestival from '../assets/photos/akita_compressed/01秋田市民俗芸能伝承館 ねぶり流し館.webp';
import akitaCastle from '../assets/photos/akita_compressed/16千秋公園・久保田城.webp';
import omagariFireworks from '../assets/photos/akita_compressed/03全国花火競技大会「大曲の花火」.webp';

const credit = '写真提供：一般社団法人 秋田県観光連盟「あきたファン」';
const sourceUrl = 'https://akita-fun.jp/photo_gallery';

// 写真に付属するメタデータの撮影地・季節と利用条件を保持する。
export const stationHighlights = {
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
