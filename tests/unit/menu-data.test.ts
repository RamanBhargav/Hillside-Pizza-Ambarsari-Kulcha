import { describe, it, expect } from 'vitest';
import menuData from '../../src/data/menu.json';
import groundTruth from '../fixtures/menu-ground-truth.json';
import { MenuCategory } from '../../src/types/menu';

describe('Menu Ground Truth & Frozen Dataset Integrity', () => {
  const categories = menuData as MenuCategory[];

  it('contains exactly 12 categories in verified order', () => {
    expect(categories).toHaveLength(12);
    const expectedSlugs = [
      'street-bites-appetizers',
      'momo-bar',
      'straight-outta-tandoor',
      'south-indian-tiffin',
      'street-burgers-rumali-rolls',
      'desi-wok-hakka',
      'punjabi-dhaba-curries-breads',
      'ambarsari-biryani',
      'ambarsari-kulcha-house',
      'sides-add-ons',
      'mithai-sweet-treats',
      'pizza-joint-wings-pasta-fish',
    ];

    expect(categories.map((c) => c.slug)).toEqual(expectedSlugs);
  });

  it('contains exactly 120 items across all categories', () => {
    const allItems = categories.flatMap((c) => c.subsections.flatMap((s) => s.items));
    expect(allItems).toHaveLength(120);
  });

  it('matches exact per-category item counts [13, 4, 12, 10, 4, 8, 25, 4, 11, 6, 4, 19]', () => {
    const expectedCounts = [13, 4, 12, 10, 4, 8, 25, 4, 11, 6, 4, 19];
    const actualCounts = categories.map((c) => c.subsections.flatMap((s) => s.items).length);
    expect(actualCounts).toEqual(expectedCounts);
  });

  it('ensures every item has a unique id and non-empty description', () => {
    const ids = new Set<string>();
    for (const cat of categories) {
      for (const sub of cat.subsections) {
        for (const item of sub.items) {
          expect(ids.has(item.id)).toBe(false);
          ids.add(item.id);
          expect(item.name.trim().length).toBeGreaterThan(0);
          expect(item.description.trim().length).toBeGreaterThan(5);
        }
      }
    }
    expect(ids.size).toBe(120);
  });

  it('verifies exact match with ground truth data fixtures', () => {
    for (let i = 0; i < 12; i++) {
      const cat = categories[i];
      const gtCat = groundTruth[i];
      const catItems = cat.subsections.flatMap((s) => s.items);

      expect(catItems.length).toBe(gtCat.items.length);

      for (let j = 0; j < catItems.length; j++) {
        const item = catItems[j];
        const gtItem = gtCat.items[j];

        expect(item.id).toBe(gtItem.id);
        expect(item.name).toBe(gtItem.name);
        expect(item.diet).toBe(gtItem.diet);

        if (gtItem.price !== undefined) {
          expect(item.price).toBe(gtItem.price);
        }
        if ('variants' in gtItem && gtItem.variants) {
          expect(item.variants).toEqual(gtItem.variants);
        }
      }
    }
  });
});
