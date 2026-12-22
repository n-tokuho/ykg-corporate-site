import type { ImageMetadata } from 'astro';
import skylightImage from '../assets/images/img_work_261222_1.jpg';
import washroomImage from '../assets/images/img_work_261222_2.jpg';
import balconySideImage from '../assets/images/img_work_261222_3.jpg';
import balconyFrontImage from '../assets/images/img_work_261222_4.jpg';
import partitionImage from '../assets/images/img_work_261222_5.jpg';
import windowInstallImage from '../assets/images/img_work_261222_6.jpg';
import sealingImage from '../assets/images/img_work_261222_7.jpg';
import liftingImage from '../assets/images/img_work_261222_8.jpg';
import wiredGlassImage from '../assets/images/img_work_261222_9.jpg';

export type Work = {
  /** Short English tag shown above the title. */
  tag: string;
  title: string;
  image: ImageMetadata;
  /** CSS `object-position` used when the default center crop hides the subject. */
  imagePosition?: string;
};

// 件数が少ないうちはカテゴリ見出しで区切ると各カテゴリが1〜2件になり寂しく見えるため、
// 1つのギャラリーにまとめ、種別はカード上の小さなタグだけで示す。
// 施工実績を増やすときはこの配列に1件追加する。画像は`src/assets/images`に置いてimportする
export const works: readonly Work[] = [
  { tag: 'MANSION', title: 'マンション バルコニー手すりガラス施工', image: balconySideImage },
  { tag: 'PARTITION', title: 'オフィス ガラスパーテーション施工', image: partitionImage },
  {
    tag: 'MIRROR',
    title: '洗面スペース ミラー・装飾ガラス施工',
    image: washroomImage,
    // 横位置の写真なので、主役の丸鏡が切れないよう右寄りでトリミングする
    imagePosition: '78% 50%',
  },
  { tag: 'SKYLIGHT', title: '屋上トップライト ガラス施工', image: skylightImage },
  { tag: 'ON SITE', title: '大板ガラス 吊り込み作業', image: liftingImage },
  { tag: 'MANSION', title: 'マンション バルコニーガラス施工', image: balconyFrontImage },
  { tag: 'ON SITE', title: '窓ガラス 取り付け作業', image: windowInstallImage },
  { tag: 'ON SITE', title: '網入りガラス 取り付け作業', image: wiredGlassImage },
  { tag: 'ON SITE', title: 'サッシまわり シーリング作業', image: sealingImage },
];
