import { describe, expect, it } from 'vitest';
import { formatWorkNumber, numberWorks } from './works';

describe('formatWorkNumber', () => {
  it('pads a single digit with a leading zero', () => {
    expect(formatWorkNumber(1)).toBe('01');
  });

  it('keeps two digit numbers as they are', () => {
    expect(formatWorkNumber(12)).toBe('12');
  });
});

describe('numberWorks', () => {
  const works = [{ title: 'a' }, { title: 'b' }, { title: 'c' }] as const;

  it('keeps the source order', () => {
    expect(numberWorks(works).map((item) => item.work.title)).toEqual(['a', 'b', 'c']);
  });

  it('numbers all works sequentially from 01 regardless of their kind', () => {
    expect(numberWorks(works).map((item) => item.number)).toEqual(['01', '02', '03']);
  });

  it('returns an empty list when there are no works', () => {
    expect(numberWorks([])).toEqual([]);
  });
});
