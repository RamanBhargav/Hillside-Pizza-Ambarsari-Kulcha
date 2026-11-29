export type Diet = 'veg' | 'non-veg';

export interface PriceVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;                 // slug, unique
  name: string;
  description: string;        // verbatim from source; '' only if unretrievable (log to DATA_GAPS.md)
  diet: Diet;                 // for items with Veg/Non-Veg variants, diet='veg' | 'non-veg' is set per variant instead
  price?: number;             // single price
  variants?: PriceVariant[];  // momo veg/non-veg, half/whole, pizza sizes
  variantKind?: 'diet' | 'portion' | 'size';
  priceFrom?: boolean;
  servingNote?: string;       // e.g. '3 pcs', '9 puris', '8 pcs' as shown by the source
  image?: string;             // /images/menu/<slug>.webp (optional)
}

export interface MenuSubsection {
  id: string;
  title: string;
  intro?: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string;
  slug: string;
  number: number;
  name: string;               // name exactly as source, e.g. 'STREET BITES & APPETIZERS'
  intro: string;              // from source category hero
  notice?: string;            // e.g. Dhaba combo offer
  sizeNote?: string;          // pizza sizes
  subsections: MenuSubsection[];
  sourceUrl: string;
}
