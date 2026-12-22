import { describe, expect, it } from 'vitest';
import { isIndexingAllowed } from './seo';

describe('isIndexingAllowed', () => {
  it('allows indexing only when the flag is exactly "true"', () => {
    expect(isIndexingAllowed('true')).toBe(true);
  });

  it('blocks indexing when the flag is not set', () => {
    expect(isIndexingAllowed(undefined)).toBe(false);
  });

  it('blocks indexing when the flag is empty', () => {
    expect(isIndexingAllowed('')).toBe(false);
  });

  it('blocks indexing for any other value', () => {
    expect(isIndexingAllowed('false')).toBe(false);
    expect(isIndexingAllowed('1')).toBe(false);
    expect(isIndexingAllowed('TRUE')).toBe(false);
  });
});
