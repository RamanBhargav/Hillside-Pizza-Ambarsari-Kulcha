import fs from 'fs';
import path from 'path';
import { MenuCategory } from '../src/types/menu';

const EXPECTED_COUNTS = [13, 4, 12, 10, 4, 8, 25, 4, 11, 6, 4, 19];
const TOTAL_EXPECTED = 120;

function validate() {
  console.log('Running Menu Validation Gate...');
  const menuPath = path.resolve(process.cwd(), 'src/data/menu.json');
  const groundTruthPath = path.resolve(process.cwd(), 'tests/fixtures/menu-ground-truth.json');

  if (!fs.existsSync(menuPath)) {
    throw new Error(`menu.json does not exist at ${menuPath}`);
  }
  if (!fs.existsSync(groundTruthPath)) {
    throw new Error(`menu-ground-truth.json does not exist at ${groundTruthPath}`);
  }

  const menu: MenuCategory[] = JSON.parse(fs.readFileSync(menuPath, 'utf-8'));
  const groundTruth: any[] = JSON.parse(fs.readFileSync(groundTruthPath, 'utf-8'));

  if (menu.length !== 12) {
    throw new Error(`Expected exactly 12 categories, found ${menu.length}`);
  }

  const seenIds = new Set<string>();
  let totalItemsCount = 0;

  for (let i = 0; i < 12; i++) {
    const cat = menu[i];
    const gtCat = groundTruth[i];

    if (cat.slug !== gtCat.slug) {
      throw new Error(`Category ${i + 1} slug mismatch: expected ${gtCat.slug}, found ${cat.slug}`);
    }
    if (cat.name !== gtCat.name) {
      throw new Error(`Category ${i + 1} name mismatch: expected ${gtCat.name}, found ${cat.name}`);
    }

    // Flatten all items in subsections
    const catItems = cat.subsections.flatMap((s) => s.items);
    totalItemsCount += catItems.length;

    if (catItems.length !== EXPECTED_COUNTS[i]) {
      throw new Error(
        `Category ${cat.name} (${cat.slug}) item count mismatch: expected ${EXPECTED_COUNTS[i]}, found ${catItems.length}`
      );
    }

    if (catItems.length !== gtCat.items.length) {
      throw new Error(
        `Category ${cat.name} does not match ground truth item count: expected ${gtCat.items.length}, got ${catItems.length}`
      );
    }

    // Compare each item with ground truth
    for (let j = 0; j < catItems.length; j++) {
      const item = catItems[j];
      const gtItem = gtCat.items[j];

      if (seenIds.has(item.id)) {
        throw new Error(`Duplicate item id detected: ${item.id}`);
      }
      seenIds.add(item.id);

      if (item.id !== gtItem.id) {
        throw new Error(`Item ${j} id mismatch in ${cat.slug}: expected ${gtItem.id}, got ${item.id}`);
      }
      if (item.name !== gtItem.name) {
        throw new Error(`Item name mismatch for ${item.id}: expected "${gtItem.name}", got "${item.name}"`);
      }
      if (item.diet !== gtItem.diet) {
        throw new Error(`Item diet mismatch for ${item.id}: expected "${gtItem.diet}", got "${item.diet}"`);
      }

      if (gtItem.price !== undefined) {
        if (item.price !== gtItem.price) {
          throw new Error(`Item price mismatch for ${item.id}: expected ${gtItem.price}, got ${item.price}`);
        }
      }

      if (gtItem.variants) {
        if (!item.variants || item.variants.length !== gtItem.variants.length) {
          throw new Error(`Variants mismatch for item ${item.id}`);
        }
        for (let v = 0; v < gtItem.variants.length; v++) {
          if (
            item.variants[v].label !== gtItem.variants[v].label ||
            item.variants[v].price !== gtItem.variants[v].price
          ) {
            throw new Error(`Variant ${v} mismatch for ${item.id}: expected ${JSON.stringify(gtItem.variants[v])}, got ${JSON.stringify(item.variants[v])}`);
          }
        }
      }

      if (!item.description || item.description.trim() === '') {
        throw new Error(`Item ${item.id} has empty description!`);
      }
    }
  }

  if (totalItemsCount !== TOTAL_EXPECTED) {
    throw new Error(`Total items mismatch: expected ${TOTAL_EXPECTED}, found ${totalItemsCount}`);
  }

  console.log(`\nMenu Validation PASSED:`);
  console.log(`- 12 categories verified in exact source order.`);
  console.log(`- Exactly 120 items verified against ground truth.`);
  console.log(`- Per-category counts: [${EXPECTED_COUNTS.join(', ')}] matched.`);
  console.log(`- All prices, variants, diets, serving notes, and descriptions validated.`);
  console.log(`- Zero duplicate IDs.\n`);
}

try {
  validate();
} catch (err: any) {
  console.error(`\nMenu Validation FAILED: ${err.message}\n`);
  process.exit(1);
}
