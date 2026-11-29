/**
 * Curated High-Resolution Food Photography Dataset for Hillside Pizza & Ambarsari Kulcha
 * Imported directly from the official restaurant website (https://hillsidepizzaxambarsarikulcha.odoo.com/)
 * Every dish is paired with its exact authentic photo.
 */

export interface DishImageData {
  url: string;
  alt: string;
}

export const CATEGORY_HERO_IMAGES: Record<string, DishImageData> = {
  'street-bites-appetizers': {
    url: '/images/categories/street-bites-appetizers.jpeg',
    alt: 'Street Bites Appetizers category specialties',
  },
  'momo-bar': {
    url: '/images/categories/momo-bar.jpeg',
    alt: 'Momo Bar category specialties',
  },
  'straight-outta-tandoor': {
    url: '/images/categories/straight-outta-tandoor.jpeg',
    alt: 'Straight Outta Tandoor category specialties',
  },
  'south-indian-tiffin': {
    url: '/images/categories/south-indian-tiffin.jpeg',
    alt: 'South Indian Tiffin category specialties',
  },
  'street-burgers-rumali-rolls': {
    url: '/images/categories/street-burgers-rumali-rolls.jpeg',
    alt: 'Street Burgers Rumali Rolls category specialties',
  },
  'desi-wok-hakka': {
    url: '/images/categories/desi-wok-hakka.jpeg',
    alt: 'Desi Wok Hakka category specialties',
  },
  'punjabi-dhaba-curries-breads': {
    url: '/images/categories/punjabi-dhaba-curries-breads.jpeg',
    alt: 'Punjabi Dhaba Curries Breads category specialties',
  },
  'ambarsari-biryani': {
    url: '/images/categories/ambarsari-biryani.jpeg',
    alt: 'Ambarsari Biryani category specialties',
  },
  'ambarsari-kulcha-house': {
    url: '/images/categories/ambarsari-kulcha-house.jpeg',
    alt: 'Ambarsari Kulcha House category specialties',
  },
  'sides-add-ons': {
    url: '/images/categories/sides-add-ons.jpeg',
    alt: 'Sides Add Ons category specialties',
  },
  'mithai-sweet-treats': {
    url: '/images/categories/mithai-sweet-treats.jpeg',
    alt: 'Mithai Sweet Treats category specialties',
  },
  'pizza-joint-wings-pasta-fish': {
    url: '/images/categories/pizza-joint-wings-pasta-fish.jpeg',
    alt: 'Pizza Joint Wings Pasta Fish category specialties',
  },
};

export const DISH_IMAGES: Record<string, DishImageData> = {

  // === STREET BITES & APPETIZERS ===
  'samosa-cigar': {
    url: '/images/dishes/samosa-cigar.jpeg',
    alt: 'Samosa Cigar',
  },
  'veg-samosa': {
    url: '/images/dishes/veg-samosa.jpeg',
    alt: 'Veg Samosa',
  },
  'golgappa': {
    url: '/images/dishes/golgappa.jpeg',
    alt: 'Golgappa',
  },
  'dahi-puri': {
    url: '/images/dishes/dahi-puri.jpeg',
    alt: 'Dahi Puri',
  },
  'tikki-chaat': {
    url: '/images/dishes/tikki-chaat.jpeg',
    alt: 'Tikki Chaat',
  },
  'chole-bhature': {
    url: '/images/dishes/chole-bhature.webp',
    alt: 'Chole Bhature',
  },
  'paneer-bhature': {
    url: '/images/dishes/paneer-bhature.jpeg',
    alt: 'Paneer Bhature',
  },
  'samosa-poutine': {
    url: '/images/dishes/samosa-poutine.jpeg',
    alt: 'Samosa Poutine',
  },
  'ambarsari-fish-pakoda': {
    url: '/images/dishes/ambarsari-fish-pakoda.jpeg',
    alt: 'Ambarsari Fish Pakoda',
  },
  'chicken-samosa': {
    url: '/images/dishes/chicken-samosa.jpeg',
    alt: 'Chicken Samosa',
  },
  'veg-springroll': {
    url: '/images/dishes/veg-springroll.jpeg',
    alt: 'Veg Springroll',
  },
  'honey-chilli-potatoes': {
    url: '/images/dishes/honey-chilli-potatoes.jpeg',
    alt: 'Honey Chilli Potatoes',
  },
  'dragon-fire-lollipops': {
    url: '/images/dishes/dragon-fire-lollipops.jpeg',
    alt: 'Dragon Fire Lollipops',
  },

  // === MOMO BAR ===
  'steamed-momos': {
    url: '/images/dishes/steamed-momos.jpeg',
    alt: 'Steamed Momos',
  },
  'crispy-fried-momos': {
    url: '/images/dishes/crispy-fried-momos.jpeg',
    alt: 'Crispy Fried Momos',
  },
  'malai-momos': {
    url: '/images/dishes/malai-momos.jpeg',
    alt: 'Malai Momos',
  },
  'little-dragon-momos': {
    url: '/images/dishes/little-dragon-momos.jpeg',
    alt: 'Little Dragon Momos',
  },

  // === STRAIGHT OUTTA TANDOOR ===
  'malai-soya-chaap': {
    url: '/images/dishes/malai-soya-chaap.jpeg',
    alt: 'Malai Soya Chaap',
  },
  'tandoori-soya-chaap': {
    url: '/images/dishes/tandoori-soya-chaap.jpeg',
    alt: 'Tandoori Soya Chaap',
  },
  'achari-soya-chaap': {
    url: '/images/dishes/achari-soya-chaap.jpeg',
    alt: 'Achari Soya Chaap',
  },
  'paneer-tikka': {
    url: '/images/dishes/paneer-tikka.jpeg',
    alt: 'Paneer Tikka',
  },
  'malai-paneer-tikka': {
    url: '/images/dishes/malai-paneer-tikka.jpeg',
    alt: 'Malai Paneer Tikka',
  },
  'tandoori-chicken': {
    url: '/images/dishes/tandoori-chicken.jpeg',
    alt: 'Tandoori Chicken',
  },
  'bhathi-chicken': {
    url: '/images/dishes/bhathi-chicken.jpeg',
    alt: 'Bhathi Chicken',
  },
  'lamb-chops': {
    url: '/images/dishes/lamb-chops.jpeg',
    alt: 'Lamb Chops',
  },
  'ambarsari-tandoori-fish-basa': {
    url: '/images/dishes/ambarsari-tandoori-fish-basa.jpeg',
    alt: 'Ambarsari Tandoori Fish (Basa)',
  },
  'chicken-seekh-kebab': {
    url: '/images/dishes/chicken-seekh-kebab.jpeg',
    alt: 'Chicken Seekh Kebab',
  },
  'mutton-seekh-kebab': {
    url: '/images/dishes/mutton-seekh-kebab.jpeg',
    alt: 'Mutton Seekh Kebab',
  },
  'non-veg-platter': {
    url: '/images/dishes/non-veg-platter.jpeg',
    alt: 'Non-Veg Platter',
  },

  // === SOUTH INDIAN TIFFIN ===
  'masala-dosa': {
    url: '/images/dishes/masala-dosa.jpeg',
    alt: 'Masala Dosa',
  },
  'ghee-dosa': {
    url: '/images/dishes/ghee-dosa.jpeg',
    alt: 'Ghee Dosa',
  },
  'plain-dosa': {
    url: '/images/dishes/plain-dosa.jpeg',
    alt: 'Plain Dosa',
  },
  'idli': {
    url: '/images/dishes/idli.jpeg',
    alt: 'Idli',
  },
  'vada': {
    url: '/images/dishes/vada.jpeg',
    alt: 'Vada',
  },
  'mini-uttapams-3': {
    url: '/images/dishes/mini-uttapams-3.jpeg',
    alt: 'Mini Uttapams (3)',
  },
  'paneer-dosa': {
    url: '/images/dishes/paneer-dosa.jpeg',
    alt: 'Paneer Dosa',
  },
  'cheese-dosa': {
    url: '/images/dishes/cheese-dosa.jpeg',
    alt: 'Cheese Dosa',
  },
  'chicken-dosa': {
    url: '/images/dishes/chicken-dosa.jpeg',
    alt: 'Chicken Dosa',
  },
  'egg-dosa': {
    url: '/images/dishes/egg-dosa.jpeg',
    alt: 'Egg Dosa',
  },

  // === STREET BURGERS & RUMALI ROLLS ===
  'noodle-burger': {
    url: '/images/dishes/noodle-burger.jpeg',
    alt: 'Noodle Burger',
  },
  'aloo-tikki-burger': {
    url: '/images/dishes/aloo-tikki-burger.jpeg',
    alt: 'Aloo Tikki Burger',
  },
  'paneer-rumali-wrap': {
    url: '/images/dishes/paneer-rumali-wrap.jpeg',
    alt: 'Paneer Rumali Wrap',
  },
  'chicken-seekh-kebab-rumali-wrap': {
    url: '/images/dishes/chicken-seekh-kebab-rumali-wrap.jpeg',
    alt: 'Chicken Seekh Kebab Rumali Wrap',
  },

  // === DESI WOK & HAKKA ===
  'veg-noodles': {
    url: '/images/dishes/veg-noodles.jpeg',
    alt: 'Veg Noodles',
  },
  'veg-fried-rice': {
    url: '/images/dishes/veg-fried-rice.jpeg',
    alt: 'Veg Fried Rice',
  },
  'gobi-manchurian': {
    url: '/images/dishes/gobi-manchurian.jpeg',
    alt: 'Gobi Manchurian',
  },
  'chilli-paneer': {
    url: '/images/dishes/chilli-paneer.jpeg',
    alt: 'Chilli Paneer',
  },
  'noodles-chicken-shrimp-egg': {
    url: '/images/dishes/noodles-chicken-shrimp-egg.jpeg',
    alt: 'Noodles (Chicken, Shrimp & Egg)',
  },
  'fried-rice-chicken-shrimp-egg': {
    url: '/images/dishes/fried-rice-chicken-shrimp-egg.jpeg',
    alt: 'Fried Rice (Chicken, Shrimp & Egg)',
  },
  'chilli-chicken': {
    url: '/images/dishes/chilli-chicken.jpeg',
    alt: 'Chilli Chicken',
  },
  'chicken-manchurian': {
    url: '/images/dishes/chicken-manchurian.jpeg',
    alt: 'Chicken Manchurian',
  },

  // === PUNJABI DHABA CURRIES & BREADS ===
  'kadai-paneer': {
    url: '/images/dishes/kadai-paneer.jpeg',
    alt: 'Kadai Paneer',
  },
  'mixed-veg-special': {
    url: '/images/dishes/mixed-veg-special.jpeg',
    alt: 'Mixed Veg Special',
  },
  'paneer-butter-masala': {
    url: '/images/dishes/paneer-butter-masala.jpeg',
    alt: 'Paneer Butter Masala',
  },
  'dal-makhni': {
    url: '/images/dishes/dal-makhni.jpeg',
    alt: 'Dal Makhni',
  },
  'dal-tadka': {
    url: '/images/dishes/dal-tadka.jpeg',
    alt: 'Dal Tadka',
  },
  'chole-masala': {
    url: '/images/dishes/chole-masala.jpeg',
    alt: 'Chole Masala',
  },
  'bhindi-do-pyaza': {
    url: '/images/dishes/bhindi-do-pyaza.jpeg',
    alt: 'Bhindi Do Pyaza',
  },
  'mushroom-do-pyaza': {
    url: '/images/dishes/mushroom-do-pyaza.jpeg',
    alt: 'Mushroom Do Pyaza',
  },
  'palak-paneer': {
    url: '/images/dishes/palak-paneer.jpeg',
    alt: 'Palak Paneer',
  },
  'paneer-lababdar': {
    url: '/images/dishes/paneer-lababdar.jpeg',
    alt: 'Paneer Lababdar',
  },
  'tawa-soya-chaap': {
    url: '/images/dishes/tawa-soya-chaap.jpeg',
    alt: 'Tawa Soya Chaap',
  },
  'kadai-chicken': {
    url: '/images/dishes/kadai-chicken.jpeg',
    alt: 'Kadai Chicken',
  },
  'chicken-tikka-masala': {
    url: '/images/dishes/chicken-tikka-masala.jpeg',
    alt: 'Chicken Tikka Masala',
  },
  'butter-chicken': {
    url: '/images/dishes/butter-chicken.jpeg',
    alt: 'Butter Chicken',
  },
  'fish-coconut-curry': {
    url: '/images/dishes/fish-coconut-curry.jpeg',
    alt: 'Fish Coconut Curry',
  },
  'mutton-rogan-josh': {
    url: '/images/dishes/mutton-rogan-josh.jpeg',
    alt: 'Mutton Rogan Josh',
  },
  'ambarsari-mutton': {
    url: '/images/dishes/ambarsari-mutton.jpeg',
    alt: 'Ambarsari Mutton',
  },
  'ambarsari-chicken-curry': {
    url: '/images/dishes/ambarsari-chicken-curry.jpeg',
    alt: 'Ambarsari Chicken Curry',
  },
  'kadai-shrimp-curry': {
    url: '/images/dishes/kadai-shrimp-curry.webp',
    alt: 'Kadai Shrimp Curry',
  },
  'butter-naan': {
    url: '/images/dishes/butter-naan.jpeg',
    alt: 'Butter Naan',
  },
  'garlic-naan': {
    url: '/images/dishes/garlic-naan.jpeg',
    alt: 'Garlic Naan',
  },
  'kalonji-naan': {
    url: '/images/dishes/kalonji-naan.jpeg',
    alt: 'Kalonji Naan',
  },
  'lachha-paratha': {
    url: '/images/dishes/lachha-paratha.jpeg',
    alt: 'Lachha Paratha',
  },
  'tawa-roti': {
    url: '/images/dishes/tawa-roti.jpeg',
    alt: 'Tawa Roti',
  },
  'bhatura': {
    url: '/images/dishes/bhatura.jpeg',
    alt: 'Bhatura',
  },

  // === AMBARSARI BIRYANI ===
  'veg-biryani': {
    url: '/images/dishes/veg-biryani.jpeg',
    alt: 'Veg Biryani',
  },
  'chicken-biryani': {
    url: '/images/dishes/chicken-biryani.jpeg',
    alt: 'Chicken Biryani',
  },
  'ghee-mutton-biryani': {
    url: '/images/dishes/ghee-mutton-biryani.jpeg',
    alt: 'Ghee Mutton Biryani',
  },
  'prawn-biryani': {
    url: '/images/dishes/prawn-biryani.jpeg',
    alt: 'Prawn Biryani',
  },

  // === AMBARSARI KULCHA HOUSE ===
  'aloo-kulcha': {
    url: '/images/dishes/aloo-kulcha.jpeg',
    alt: 'Aloo Kulcha',
  },
  'paneer-kulcha': {
    url: '/images/dishes/paneer-kulcha.jpeg',
    alt: 'Paneer Kulcha',
  },
  'gobi-kulcha': {
    url: '/images/dishes/gobi-kulcha.jpeg',
    alt: 'Gobi Kulcha',
  },
  'dry-fruit-kulcha': {
    url: '/images/dishes/dry-fruit-kulcha.jpeg',
    alt: 'Dry Fruit Kulcha',
  },
  'mixed-kulcha': {
    url: '/images/dishes/mixed-kulcha.jpeg',
    alt: 'Mixed Kulcha',
  },
  'sity-kulcha-spicy': {
    url: '/images/dishes/sity-kulcha-spicy.jpeg',
    alt: 'Sity Kulcha (Spicy)',
  },
  'bheega-kulcha': {
    url: '/images/dishes/bheega-kulcha.jpeg',
    alt: 'Bheega Kulcha',
  },
  'saag-with-makki-ki-roti': {
    url: '/images/dishes/saag-with-makki-ki-roti.jpeg',
    alt: 'Saag with Makki Ki Roti',
  },
  'nutri-kulcha': {
    url: '/images/dishes/nutri-kulcha.jpeg',
    alt: 'Nutri Kulcha',
  },
  'mutton-keema-kulcha': {
    url: '/images/dishes/mutton-keema-kulcha.jpeg',
    alt: 'Mutton Keema Kulcha',
  },
  'chicken-keema-kulcha': {
    url: '/images/dishes/chicken-keema-kulcha.jpeg',
    alt: 'Chicken Keema Kulcha',
  },

  // === SIDES & ADD-ONS ===
  'plain-rice': {
    url: '/images/dishes/plain-rice.jpeg',
    alt: 'Plain Rice',
  },
  'jeera-rice': {
    url: '/images/dishes/jeera-rice.jpeg',
    alt: 'Jeera Rice',
  },
  'fries': {
    url: '/images/dishes/fries.jpeg',
    alt: 'Fries',
  },
  'peri-peri-fries': {
    url: '/images/dishes/peri-peri-fries.jpeg',
    alt: 'Peri Peri Fries',
  },
  'cheesy-fries': {
    url: '/images/dishes/cheesy-fries.jpeg',
    alt: 'Cheesy Fries',
  },
  'garlic-parm-fries': {
    url: '/images/dishes/garlic-parm-fries.jpeg',
    alt: 'Garlic Parm Fries',
  },

  // === MITHAI & SWEET TREATS ===
  'gulab-jamun': {
    url: '/images/dishes/gulab-jamun.jpeg',
    alt: 'Gulab Jamun',
  },
  'rasmalai': {
    url: '/images/dishes/rasmalai.webp',
    alt: 'Rasmalai',
  },
  'tiramisu': {
    url: '/images/dishes/tiramisu.jpeg',
    alt: 'Tiramisu',
  },
  'chocolate-brownie': {
    url: '/images/dishes/chocolate-brownie.jpeg',
    alt: 'Chocolate Brownie',
  },

  // === PIZZA JOINT, WINGS, PASTA & FISH ===
  'pepperoni-pizza': {
    url: '/images/dishes/pepperoni-pizza.jpeg',
    alt: 'Pepperoni Pizza',
  },
  'hawaiian': {
    url: '/images/dishes/hawaiian.jpeg',
    alt: 'Hawaiian',
  },
  'veggie-lover': {
    url: '/images/dishes/veggie-lover.jpeg',
    alt: 'Veggie Lover',
  },
  'works': {
    url: '/images/dishes/works.jpeg',
    alt: 'Works',
  },
  'meat-lover': {
    url: '/images/dishes/meat-lover.jpeg',
    alt: 'Meat Lover',
  },
  'chicken-bacon-ranch': {
    url: '/images/dishes/chicken-bacon-ranch.jpeg',
    alt: 'Chicken Bacon Ranch',
  },
  'paneer-tikka-pizza': {
    url: '/images/dishes/paneer-tikka-pizza.jpeg',
    alt: 'Paneer Tikka Pizza',
  },
  'butter-chicken-pizza': {
    url: '/images/dishes/butter-chicken-pizza.jpeg',
    alt: 'Butter Chicken Pizza',
  },
  'all-meat': {
    url: '/images/dishes/all-meat.jpeg',
    alt: 'All Meat',
  },
  'garlic-fingers': {
    url: '/images/dishes/garlic-fingers.jpeg',
    alt: 'Garlic Fingers',
  },
  'cheese-bread': {
    url: '/images/dishes/cheese-bread.jpeg',
    alt: 'Cheese Bread',
  },
  'chicken-wings': {
    url: '/images/dishes/chicken-wings.jpeg',
    alt: 'Chicken Wings',
  },
  'chicken-strips': {
    url: '/images/dishes/chicken-strips.jpeg',
    alt: 'Chicken Strips',
  },
  'penne-alfredo': {
    url: '/images/dishes/penne-alfredo.jpeg',
    alt: 'Penne Alfredo',
  },
  'penne-arrabbiata': {
    url: '/images/dishes/penne-arrabbiata.jpeg',
    alt: 'Penne Arrabbiata',
  },
  'tandoori-pasta': {
    url: '/images/dishes/tandoori-pasta.jpeg',
    alt: 'Tandoori Pasta',
  },
  'chicken-penne-alfredo': {
    url: '/images/dishes/chicken-penne-alfredo.jpeg',
    alt: 'Chicken Penne Alfredo',
  },
  'butter-chicken-pasta': {
    url: '/images/dishes/butter-chicken-pasta.jpeg',
    alt: 'Butter Chicken Pasta',
  },
  'fish-and-chips': {
    url: '/images/dishes/fish-and-chips.jpeg',
    alt: 'Fish And Chips',
  },
};

/**
 * Helper to get an image for a specific dish
 */
export const getDishImage = (id: string, categorySlug?: string): DishImageData => {
  if (DISH_IMAGES[id] && DISH_IMAGES[id].url) {
    return DISH_IMAGES[id];
  }

  if (categorySlug && CATEGORY_HERO_IMAGES[categorySlug] && CATEGORY_HERO_IMAGES[categorySlug].url) {
    return CATEGORY_HERO_IMAGES[categorySlug];
  }

  return {
    url: '/images/categories/ambarsari-kulcha-house.jpeg',
    alt: 'Freshly prepared specialty at Hillside Pizza & Ambarsari Kulcha',
  };
};

/**
 * Helper to get hero banner image for a category
 */
export const getCategoryHeroImage = (slug: string): DishImageData => {
  return (
    CATEGORY_HERO_IMAGES[slug] || {
      url: '/images/categories/ambarsari-kulcha-house.jpeg',
      alt: 'Hillside Pizza & Ambarsari Kulcha culinary category specialties',
    }
  );
};
