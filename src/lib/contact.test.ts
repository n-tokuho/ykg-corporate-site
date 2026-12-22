import { describe, expect, it } from 'vitest';
import { toMailHref, toTelHref } from './contact';

describe('toTelHref', () => {
  it('removes hyphens from a phone number', () => {
    expect(toTelHref('080-4936-0656')).toBe('tel:08049360656');
  });

  it('removes spaces and parentheses', () => {
    expect(toTelHref('03 (1234) 5678')).toBe('tel:0312345678');
  });

  it('keeps a leading plus sign for international numbers', () => {
    expect(toTelHref('+81 80-4936-0656')).toBe('tel:+818049360656');
  });
});

describe('toMailHref', () => {
  it('prefixes an address with the mailto scheme', () => {
    expect(toMailHref('info@example.com')).toBe('mailto:info@example.com');
  });
});
