import { describe, it, expect } from 'vitest';
import { matchesQuery, normalizeString } from '../../src/lib/search';

describe('Search and Normalization Utilities', () => {
  it('normalizes diacritics and converts to lower case', () => {
    expect(normalizeString('Café')).toBe('cafe');
    expect(normalizeString('Naan & Kulchá')).toBe('naan & kulcha');
  });

  it('matches regardless of case and diacritics', () => {
    expect(matchesQuery('paneer', 'Paneer Tikka Pizza')).toBe(true);
    expect(matchesQuery('PANEER', 'paneer kulcha')).toBe(true);
    expect(matchesQuery('chilli', 'Honey Chili Potatoes')).toBe(false); // exact token or substring
    expect(matchesQuery('chili', 'Honey Chilli Potatoes')).toBe(false);
    expect(matchesQuery('chilli', 'Honey Chilli Potatoes')).toBe(true);
  });

  it('handles multi-word search queries across multiple targets (name + description)', () => {
    const name = 'Aloo Kulcha';
    const desc = 'Crisp, flaky tandoor-baked Amritsari flatbread stuffed with spiced mashed potatoes, onions, and fresh cilantro';

    expect(matchesQuery('tandoor potato', name, desc)).toBe(true);
    expect(matchesQuery('aloo cilantro', name, desc)).toBe(true);
    expect(matchesQuery('pizza potato', name, desc)).toBe(false);
  });

  it('empty or whitespace query matches all items', () => {
    expect(matchesQuery('', 'Any Name', 'Any Desc')).toBe(true);
    expect(matchesQuery('   ', 'Any Name', 'Any Desc')).toBe(true);
  });
});
