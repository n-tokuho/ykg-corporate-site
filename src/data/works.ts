import type { ImageMetadata } from 'astro';
import buildingImage from '../assets/images/work-building.jpg';
import nightImage from '../assets/images/work-night.jpg';
import windowImage from '../assets/images/work-window.jpg';
import type { WorkCategory } from '../lib/works';

export type WorkCategoryId = 'mansion' | 'office' | 'mirror';

export type Work = {
  category: WorkCategoryId;
  /** Short English tag shown above the title. */
  tag: string;
  title: string;
  image: ImageMetadata;
  /** Featured works are shown in the large row at the top of the category. */
  featured?: boolean;
};

export const workCategories: readonly WorkCategory<WorkCategoryId>[] = [
  { id: 'mansion', label: 'マンション', labelEn: 'MANSION' },
  { id: 'office', label: 'オフィス・パーテーション', labelEn: 'OFFICE / PARTITION' },
  { id: 'mirror', label: '鏡', labelEn: 'MIRROR' },
];

// 施工実績を増やすときはこの配列に1件追加する。画像は`src/assets/images`に置いてimportする
export const works: readonly Work[] = [
  {
    category: 'mansion',
    tag: 'MANSION',
    title: '〇〇マンション 外壁ガラス改修',
    image: buildingImage,
    featured: true,
  },
  {
    category: 'mansion',
    tag: 'MANSION',
    title: '〇〇マンション エントランス施工',
    image: nightImage,
    featured: true,
  },
  { category: 'mansion', tag: 'MANSION', title: 'バルコニー窓ガラス交換', image: buildingImage },
  { category: 'mansion', tag: 'MANSION', title: '共用部 ガラス扉施工', image: nightImage },
  { category: 'mansion', tag: 'MANSION', title: '断熱ペアガラス交換', image: windowImage },
  {
    category: 'office',
    tag: 'OFFICE',
    title: '〇〇オフィス ガラスパーテーション施工',
    image: buildingImage,
  },
  { category: 'office', tag: 'PARTITION', title: '会議室 パーテーション設置', image: nightImage },
  {
    category: 'office',
    tag: 'OFFICE',
    title: 'エントランス ガラスウォール施工',
    image: windowImage,
  },
  { category: 'mirror', tag: 'MIRROR', title: 'スタジオ 大型ミラー設置', image: buildingImage },
  { category: 'mirror', tag: 'MIRROR', title: '店舗 壁面ミラー施工', image: nightImage },
  { category: 'mirror', tag: 'MIRROR', title: '住宅 洗面所ミラー交換', image: windowImage },
];
