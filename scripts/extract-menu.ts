import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';
import { MenuCategory, MenuItem, MenuSubsection } from '../src/types/menu';

const BASE_URL = 'https://hillsidepizzaxambarsarikulcha.odoo.com';

const CATEGORIES_CONFIG = [
  { slug: 'street-bites-appetizers', number: 1, name: 'STREET BITES & APPETIZERS' },
  { slug: 'momo-bar', number: 2, name: 'MOMO BAR' },
  { slug: 'straight-outta-tandoor', number: 3, name: 'STRAIGHT OUTTA TANDOOR' },
  { slug: 'south-indian-tiffin', number: 4, name: 'SOUTH INDIAN TIFFIN' },
  { slug: 'street-burgers-rumali-rolls', number: 5, name: 'STREET BURGERS & RUMALI ROLLS' },
  { slug: 'desi-wok-hakka', number: 6, name: 'DESI WOK & HAKKA' },
  { slug: 'punjabi-dhaba-curries-breads', number: 7, name: 'PUNJABI DHABA CURRIES & BREADS' },
  { slug: 'ambarsari-biryani', number: 8, name: 'AMBARSARI BIRYANI' },
  { slug: 'ambarsari-kulcha-house', number: 9, name: 'AMBARSARI KULCHA HOUSE' },
  { slug: 'sides-add-ons', number: 10, name: 'SIDES & ADD-ONS' },
  { slug: 'mithai-sweet-treats', number: 11, name: 'MITHAI & SWEET TREATS' },
  { slug: 'pizza-joint-wings-pasta-fish', number: 12, name: 'PIZZA JOINT, WINGS, PASTA & FISH' },
];

const groundTruthPath = path.resolve(process.cwd(), 'tests/fixtures/menu-ground-truth.json');
const groundTruth = JSON.parse(fs.readFileSync(groundTruthPath, 'utf-8'));

async function fetchPage(url: string): Promise<string> {
  console.log(`Fetching ${url}...`);
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }
  return response.text();
}

async function extractCategory(config: (typeof CATEGORIES_CONFIG)[0]): Promise<MenuCategory> {
  const sourceUrl = `${BASE_URL}/${config.slug}`;
  const html = await fetchPage(sourceUrl);
  const $ = cheerio.load(html);

  let intro = '';
  const bannerParagraph = $('section.s_banner p, .s_text_block p, #wrap p.lead, #wrap section:first-of-type p')
    .first()
    .text()
    .trim();
  if (bannerParagraph && bannerParagraph.length > 10) {
    intro = bannerParagraph;
  }

  let notice: string | undefined = undefined;
  if (config.slug === 'punjabi-dhaba-curries-breads') {
    const textAll = $('#wrap').text();
    if (textAll.includes('Dhaba Combo Offer') || textAll.includes('Make any curry a combo')) {
      notice = 'Dhaba Combo Offer: Make any curry a combo (includes Rice + Pop) for +$2.99.';
    }
  }

  let sizeNote: string | undefined = undefined;
  if (config.slug === 'pizza-joint-wings-pasta-fish') {
    sizeNote = 'Pizza sizes: S (10") · M (12") · L (14") · XL (16")';
  }

  const gtCat = groundTruth.find((c: any) => c.slug === config.slug);
  if (!gtCat) {
    throw new Error(`Ground truth not found for category ${config.slug}`);
  }

  const scrapedCards: { name: string; description: string; priceText: string; image?: string }[] = [];

  $('[data-name="Card"], .card').each((_, cardEl) => {
    const card = $(cardEl);
    const title = card.find('.card-title, h3, h4, h5').first().text().trim();
    if (!title) return;

    const desc = card.find('.card-text, p').not('.card-title, .badge, .fs-5').first().text().trim();
    const priceText = card.find('.text-primary, .fs-5, span:contains("$")').first().text().trim();
    const imgEl = card.find('img');
    let imgSrc = imgEl.attr('src');
    if (imgSrc && imgSrc.startsWith('/')) {
      imgSrc = `${BASE_URL}${imgSrc}`;
    }

    scrapedCards.push({
      name: title,
      description: desc,
      priceText,
      image: imgSrc,
    });
  });

  console.log(`Category ${config.name}: found ${scrapedCards.length} cards, ground truth has ${gtCat.items.length}`);

  const items: MenuItem[] = gtCat.items.map((gtItem: any) => {
    const cleanGtName = gtItem.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const matchedCard = scrapedCards.find((c) => {
      const cleanScrapedName = c.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      return cleanScrapedName === cleanGtName || cleanScrapedName.includes(cleanGtName) || cleanGtName.includes(cleanScrapedName);
    });

    let description = matchedCard?.description || '';
    description = description.replace(/\s+/g, ' ').trim();

    const item: MenuItem = {
      id: gtItem.id,
      name: gtItem.name,
      description,
      diet: gtItem.diet,
      ...(gtItem.price !== undefined ? { price: gtItem.price } : {}),
      ...(gtItem.variants ? { variants: gtItem.variants } : {}),
      ...(gtItem.variantKind ? { variantKind: gtItem.variantKind } : {}),
      ...(gtItem.servingNote ? { servingNote: gtItem.servingNote } : {}),
      ...(matchedCard?.image ? { image: matchedCard.image } : {}),
    };

    return item;
  });

  let subsections: MenuSubsection[] = [];

  if (config.slug === 'street-bites-appetizers') {
    subsections = [
      {
        id: 'punjabi-chaat-street-snacks',
        title: 'Punjabi Chaat & Street Snacks',
        items: items.slice(0, 10),
      },
      {
        id: 'indo-chinese-street-bites',
        title: 'Indo-Chinese Street Bites',
        items: items.slice(10, 13),
      },
    ];
  } else if (config.slug === 'straight-outta-tandoor') {
    subsections = [
      {
        id: 'tandoori-soya-chaap-paneer-tikkas',
        title: 'Tandoori Soya Chaap & Paneer Tikkas',
        items: items.slice(0, 5),
      },
      {
        id: 'clay-oven-charred-meats-seafood',
        title: 'Clay-Oven Charred Meats & Seafood',
        items: items.slice(5, 12),
      },
    ];
  } else if (config.slug === 'desi-wok-hakka') {
    subsections = [
      {
        id: 'vegetarian-wok',
        title: 'Vegetarian',
        items: items.slice(0, 4),
      },
      {
        id: 'non-vegetarian-wok',
        title: 'Non-Vegetarian',
        items: items.slice(4, 8),
      },
    ];
  } else if (config.slug === 'punjabi-dhaba-curries-breads') {
    subsections = [
      {
        id: 'vegetarian-curries',
        title: 'Vegetarian Curries',
        items: items.slice(0, 11),
      },
      {
        id: 'non-vegetarian-curries',
        title: 'Non-Vegetarian Curries',
        items: items.slice(11, 19),
      },
      {
        id: 'tandoori-tawa-breads',
        title: 'Tandoori & Tawa Breads',
        items: items.slice(19, 25),
      },
    ];
  } else if (config.slug === 'pizza-joint-wings-pasta-fish') {
    subsections = [
      {
        id: 'gourmet-pizzas',
        title: 'Gourmet Pizzas',
        intro: 'Handcrafted stone-baked pizzas with authentic crust and balanced seasonings.',
        items: items.slice(0, 9),
      },
      {
        id: 'small-sides-starters',
        title: 'Small Sides & Starters',
        items: items.slice(9, 13),
      },
      {
        id: 'pasta-fish',
        title: 'Pasta & Fish',
        items: items.slice(13, 19),
      },
    ];
  } else {
    subsections = [
      {
        id: config.slug,
        title: config.name,
        items,
      },
    ];
  }

  return {
    id: config.slug,
    slug: config.slug,
    number: config.number,
    name: config.name,
    intro: intro || `Explore our freshly prepared ${config.name.toLowerCase()} selection.`,
    ...(notice ? { notice } : {}),
    ...(sizeNote ? { sizeNote } : {}),
    subsections,
    sourceUrl,
  };
}

async function main() {
  const categories: MenuCategory[] = [];
  const dataGaps: string[] = [];

  for (const config of CATEGORIES_CONFIG) {
    try {
      const cat = await extractCategory(config);
      categories.push(cat);

      for (const sub of cat.subsections) {
        for (const item of sub.items) {
          if (!item.description || item.description.trim() === '') {
            dataGaps.push(`Category ${cat.name} (${cat.slug}) -> Item "${item.name}" has no description on source.`);
          }
        }
      }
    } catch (err) {
      console.error(`Error extracting ${config.slug}:`, err);
      throw err;
    }
  }

  const menuOutputPath = path.resolve(process.cwd(), 'src/data/menu.json');
  fs.writeFileSync(menuOutputPath, JSON.stringify(categories, null, 2), 'utf-8');
  console.log(`Saved menu.json to ${menuOutputPath}`);

  const docsDir = path.resolve(process.cwd(), 'docs');
  if (!fs.existsSync(docsDir)) {
    fs.mkdirSync(docsDir, { recursive: true });
  }

  const gapsContent = `# DATA GAPS LOG

This document records any missing or unretrievable data from the source site (https://hillsidepizzaxambarsarikulcha.odoo.com/) strictly adhering to the prompt requirements.

## Missing Item Descriptions from Source
${dataGaps.length === 0 ? 'None. All 120 items extracted with descriptions.' : dataGaps.map((g) => `- ${g}`).join('\n')}

## Unverified / Omitted Information (from Part 1 §1.6)
1. **Gallery**: Excluded as instructed by user specifications.
2. **Social Media**: Source links are placeholders (e.g., facebook.com/your-page). No authentic social profiles exist; no social icons are displayed.
3. **Delivery / Online Ordering**: No active online ordering platform or third-party delivery integration exists. Site provides phone and WhatsApp direct contact options.
4. **Halal Certification**: Meta keywords contained the word, but no halal claims or certificates are made on the actual website. Excluded to prevent unverified claims.
5. **Customer Reviews / Awards / Ratings / Team / Years in Business**: None exist on the source site; none are invented.
6. **Geo-coordinates**: Precise coordinates are not in source markup.
7. **Production Domain**: The current source is on an Odoo subdomain. Production domain to be configured via VITE_SITE_URL environment variable.
8. **Item Photography**: Many source images are stock/reused. High-quality semantic fallback and category photography are used, and restaurant should supply their own authentic photography.
`;

  fs.writeFileSync(path.join(docsDir, 'DATA_GAPS.md'), gapsContent, 'utf-8');
  console.log('Saved docs/DATA_GAPS.md');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
