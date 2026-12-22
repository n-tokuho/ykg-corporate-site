import { describe, expect, it } from 'vitest';
import { formatWorkNumber, groupWorksByCategory } from './works';

const categories = [
  { id: 'mansion', label: 'マンション', labelEn: 'MANSION' },
  { id: 'office', label: 'オフィス・パーテーション', labelEn: 'OFFICE / PARTITION' },
  { id: 'mirror', label: '鏡', labelEn: 'MIRROR' },
] as const;

describe('formatWorkNumber', () => {
  it('pads a single digit with a leading zero', () => {
    expect(formatWorkNumber(1)).toBe('01');
  });

  it('keeps two digit numbers as they are', () => {
    expect(formatWorkNumber(12)).toBe('12');
  });
});

describe('groupWorksByCategory', () => {
  const works = [
    { category: 'mirror', title: 'mirror-a' },
    { category: 'mansion', title: 'mansion-a', featured: true },
    { category: 'mansion', title: 'mansion-b' },
    { category: 'mansion', title: 'mansion-c', featured: true },
    { category: 'mansion', title: 'mansion-d' },
  ] as const;

  it('returns groups in the order of the category list', () => {
    const groups = groupWorksByCategory(works, categories);
    expect(groups.map((group) => group.category.id)).toEqual(['mansion', 'mirror']);
  });

  it('omits categories that have no works', () => {
    const groups = groupWorksByCategory(works, categories);
    expect(groups.some((group) => group.category.id === 'office')).toBe(false);
  });

  it('splits featured works from regular works keeping the source order', () => {
    const [mansion] = groupWorksByCategory(works, categories);
    expect(mansion.featured.map((item) => item.work.title)).toEqual(['mansion-a', 'mansion-c']);
    expect(mansion.regular.map((item) => item.work.title)).toEqual(['mansion-b', 'mansion-d']);
  });

  it('numbers each row from 01 independently', () => {
    const [mansion] = groupWorksByCategory(works, categories);
    expect(mansion.featured.map((item) => item.number)).toEqual(['01', '02']);
    expect(mansion.regular.map((item) => item.number)).toEqual(['01', '02']);
  });

  it('returns an empty list when there are no works', () => {
    expect(groupWorksByCategory([], categories)).toEqual([]);
  });
});
