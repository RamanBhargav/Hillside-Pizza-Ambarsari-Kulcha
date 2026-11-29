import { describe, it, expect } from 'vitest';
import { formatPrice, toTitleCase } from '../../src/lib/format';

describe('Format Utilities', () => {
  it('formats numeric prices into two-decimal currency strings with dollar sign', () => {
    expect(formatPrice(14.99)).toBe('$14.99');
    expect(formatPrice(2)).toBe('$2.00');
    expect(formatPrice(17.9)).toBe('$17.90');
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('converts strings into title case properly', () => {
    expect(toTitleCase('ALOO KULCHA')).toBe('Aloo Kulcha');
    expect(toTitleCase('street bites & appetizers')).toBe('Street Bites & Appetizers');
    expect(toTitleCase('(basa)')).toBe('(Basa)');
  });
});
