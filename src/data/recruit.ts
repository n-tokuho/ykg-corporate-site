export type RecruitPoint = {
  number: string;
  accent: 'pink' | 'red';
  /** Each entry is rendered on its own line. */
  lines: readonly string[];
};

export type RecruitRequirement = {
  term: string;
  description: string;
};

export const recruitLead: readonly string[] = [
  '生半可な仕事はするな。',
  'でも、最高に稼げるプロになれ。',
];

export const recruitPoints: readonly RecruitPoint[] = [
  { number: '01', accent: 'pink', lines: ['未経験からでも一目置かれる', '職人技が身につく'] },
  { number: '02', accent: 'red', lines: ['年齢・経歴関係なし、', '実力と成果を正当に評価'] },
  { number: '03', accent: 'pink', lines: ['黒とピンクが目印の、', '型にハマらない自由な社風'] },
];

export const recruitRequirements: readonly RecruitRequirement[] = [
  { term: '職種', description: 'ガラス施工スタッフ（未経験歓迎）' },
  { term: '給与', description: '月給250,000円〜（経験・能力を正当に評価）' },
  { term: '勤務地', description: '東京都内および近郊の各現場' },
];
