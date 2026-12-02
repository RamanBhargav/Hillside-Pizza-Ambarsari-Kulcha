import menuData from '../data/menu.json';
import { MenuCategory } from '../types/menu';

export const DEFAULT_SITE_URL = 'https://example.com';

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: string;
  jsonLd?: object[];
}

export function getRestaurantJsonLd(siteUrl: string = DEFAULT_SITE_URL) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'LocalBusiness'],
    '@id': `${siteUrl}/#restaurant`,
    name: 'Hillside Pizza & Ambarsari Kulcha',
    url: `${siteUrl}/`,
    telephone: '+1-902-444-8224',
    email: 'Ambarsarirestaurantdartmouth@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '575 Main Street, Unit 4',
      addressLocality: 'Dartmouth',
      addressRegion: 'NS',
      postalCode: 'B2W 6A4',
      addressCountry: 'CA',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '22:00',
      },
    ],
    servesCuisine: ['Indian', 'Punjabi', 'Pizza'],
    hasMenu: `${siteUrl}/menu`,
    image: `${siteUrl}/brand/og-image.png`,
    logo: `${siteUrl}/brand/logo-full-horizontal.svg`,
  };
}

export function getMenuJsonLd(siteUrl: string = DEFAULT_SITE_URL) {
  const categories = menuData as MenuCategory[];

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${siteUrl}/menu#menu`,
    name: 'Hillside Pizza & Ambarsari Kulcha Complete Menu',
    url: `${siteUrl}/menu`,
    inLanguage: 'en-CA',
    hasMenuSection: categories.map((cat) => ({
      '@type': 'MenuSection',
      name: cat.name,
      description: cat.intro,
      hasMenuItem: cat.subsections.flatMap((s) => s.items).map((item) => ({
        '@type': 'MenuItem',
        name: item.name,
        description: item.description,
        suitableForDiet: item.diet === 'veg' ? 'https://schema.org/VegetarianDiet' : undefined,
        offers: {
          '@type': 'Offer',
          price: item.price !== undefined ? item.price : item.variants?.[0]?.price || 0,
          priceCurrency: 'CAD',
        },
      })),
    })),
  };
}

export const SEO_PAGES: Record<string, (siteUrl?: string) => PageSeoConfig> = {
  '/': (siteUrl = DEFAULT_SITE_URL) => ({
    title: 'Hillside Pizza & Ambarsari Kulcha | Pizza, Kulcha & Indian Food in Dartmouth, NS',
    description: 'Authentic clay-oven Amritsari stuffed kulchas and stone-baked gourmet pizzas in Dartmouth, Nova Scotia. 100% fresh daily preparation.',
    canonicalPath: '/',
    jsonLd: [getRestaurantJsonLd(siteUrl)],
  }),
  '/about': (siteUrl = DEFAULT_SITE_URL) => ({
    title: 'About Us | Hillside Pizza & Ambarsari Kulcha, Dartmouth NS',
    description: 'Discover our story in Dartmouth, NS. Founded by Lovepreet Singh, combining authentic clay-oven tandoor Amritsari kulchas and stone-baked artisan pizzas.',
    canonicalPath: '/about',
    jsonLd: [getRestaurantJsonLd(siteUrl)],
  }),
  '/menu': (siteUrl = DEFAULT_SITE_URL) => ({
    title: 'Menu | Kulcha, Pizza, Tandoor, Biryani, Momos & More | Hillside Dartmouth',
    description: 'Explore our full menu of 120 dishes across 12 categories: tandoori stuffed kulchas, stone-baked pizzas, sizzled momos, biryani, and Punjabi dhaba curries.',
    canonicalPath: '/menu',
    jsonLd: [getRestaurantJsonLd(siteUrl), getMenuJsonLd(siteUrl)],
  }),
  '/contact': (siteUrl = DEFAULT_SITE_URL) => ({
    title: 'Contact & WhatsApp Enquiry | Hillside Pizza & Ambarsari Kulcha',
    description: 'Get in touch with Hillside Pizza & Ambarsari Kulcha in Dartmouth, NS. Send a direct WhatsApp enquiry, find our kitchen hours, location, and phone number.',
    canonicalPath: '/contact',
    jsonLd: [getRestaurantJsonLd(siteUrl)],
  }),
  '/privacy-policy': (siteUrl = DEFAULT_SITE_URL) => ({
    title: 'Privacy Policy | Hillside Pizza & Ambarsari Kulcha',
    description: 'Read the Privacy Policy for Hillside Pizza & Ambarsari Kulcha in Dartmouth, NS. Learn how we handle contact enquiries, WhatsApp messages, and website privacy.',
    canonicalPath: '/privacy-policy',
    jsonLd: [getRestaurantJsonLd(siteUrl)],
  }),
  '/404': () => ({
    title: 'Page Not Found | Hillside Pizza & Ambarsari Kulcha',
    description: 'The requested page could not be found on Hillside Pizza & Ambarsari Kulcha.',
    canonicalPath: '/404',
  }),
};
