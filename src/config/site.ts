import { toMailHref, toTelHref } from '../lib/contact';
import { isIndexingAllowed } from '../lib/seo';

/** A link shown in a navigation list. Items without `href` are rendered as plain text. */
export type NavItem = {
  label: string;
  href?: string;
};

/** Anchor ids of the sections on the top page. */
export const sectionIds = {
  about: 'about',
  works: 'works',
  message: 'message',
  recruit: 'recruit',
  contact: 'contact',
} as const;

const toAnchor = (id: string): string => `#${id}`;

export const site = {
  companyName: '株式会社YKG',
  brand: 'YKG',
  tagline: 'GLASS WORKS TOKYO',
  legalNameEn: 'YKG Inc.',
  title: '株式会社YKG｜東京のガラス工事 GLASS WORKS TOKYO',
  description:
    '株式会社YKGは東京のガラス工事会社です。マンション・オフィス・店舗のガラス施工、パーテーション、鏡の設置まで、確かな技術で対応します。施工スタッフも募集中。',
  lang: 'ja',
} as const;

// 公開準備が整うまで検索結果に出さないため、環境変数で明示的に許可したときだけインデックスさせる
export const seo = {
  allowIndexing: isIndexingAllowed(import.meta.env.PUBLIC_ALLOW_INDEXING),
} as const;

const tel = '080-4936-0656';
const email = 'keiglass.yamaguchi@gmail.com';

// Googleフォームが未作成の間はメール作成リンクにフォールバックし、押しても何も起きないボタンを作らない
const contactFormUrl = import.meta.env.PUBLIC_CONTACT_FORM_URL;

export const contact = {
  tel,
  telHref: toTelHref(tel),
  hours: '受付時間 9:00〜18:00（日曜・祝日を除く）',
  postalCode: '〒179-0075',
  address: '東京都練馬区高松2-24-11',
  email,
  emailHref: toMailHref(email),
  formHref: contactFormUrl || toMailHref(email),
  isExternalForm: Boolean(contactFormUrl),
} as const;

export const representative = {
  role: '代表取締役',
  name: '山口佳汰',
  nameEn: 'KEITA YAMAGUCHI',
  qualifications: '登録硝子工事基幹技能者／1級ガラス施工技能士',
} as const;

export const headerNav: readonly NavItem[] = [
  // TODO: 「事業内容」に対応するセクションがデザインに無いため、暫定でABOUTへリンクしている
  { label: '事業内容', href: toAnchor(sectionIds.about) },
  { label: '施工実績', href: toAnchor(sectionIds.works) },
  { label: '採用情報', href: toAnchor(sectionIds.recruit) },
];

export const headerCta: Required<NavItem> = {
  label: 'お問合せ',
  href: toAnchor(sectionIds.contact),
};

export const footerNav: readonly NavItem[] = [
  // TODO: リンク先ページが未作成のため、hrefを設定するまではテキストとして表示される
  { label: '会社概要' },
  { label: 'プライバシーポリシー' },
];
