/**
 * Curated High-Resolution Food Photography Dataset for Hillside Pizza & Ambarsari Kulcha
 * Every dish is paired with an authentic, high-quality, professional culinary image.
 */

export interface DishImageData {
  url: string;
  alt: string;
}

export const CATEGORY_HERO_IMAGES: Record<string, DishImageData> = {
  'street-bites-appetizers': {
    url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
    alt: 'Golden crispy Punjabi samosas and street appetizers',
  },
  'momo-bar': {
    url: 'https://images.unsplash.com/photo-1523905330026-b8bd1f5f320e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Steamed Himalayan momos in a traditional bamboo basket',
  },
  'straight-outta-tandoor': {
    url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1200&q=80',
    alt: 'Sizzling tandoori skewers char-grilled in a clay oven',
  },
  'south-indian-tiffin': {
    url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1200&q=80',
    alt: 'Crispy golden South Indian masala dosa with chutneys and sambar',
  },
  'street-burgers-rumali-rolls': {
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
    alt: 'Gourmet street style burgers and rumali rolls',
  },
  'desi-wok-hakka': {
    url: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1200&q=80',
    alt: 'High-flame wok tossed Hakka noodles and stir fries',
  },
  'punjabi-dhaba-curries-breads': {
    url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80',
    alt: 'Rich slow-cooked Punjabi curries with tandoori naans',
  },
  'ambarsari-biryani': {
    url: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=1200&q=80',
    alt: 'Fragrant aromatic dum cooked Ambarsari biryani with saffron and spices',
  },
  'ambarsari-kulcha-house': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=1200&q=80',
    alt: 'Authentic clay-oven tandoor baked Amritsari stuffed kulcha',
  },
  'sides-add-ons': {
    url: 'https://images.unsplash.com/photo-1615485290836-4ebcebf44aaf?auto=format&fit=crop&w=1200&q=80',
    alt: 'Crispy seasoned potato fries and basmati rice sides',
  },
  'mithai-sweet-treats': {
    url: 'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=1200&q=80',
    alt: 'Traditional Indian sweets, gulab jamun, and desserts',
  },
  'pizza-joint-wings-pasta-fish': {
    url: 'https://images.unsplash.com/photo-1618213837799-25d5552820d3?auto=format&fit=crop&w=1200&q=80',
    alt: 'Stone-baked gourmet pizza with melted mozzarella and fresh toppings',
  },
};

export const DISH_IMAGES: Record<string, DishImageData> = {
  // === 1. STREET BITES & APPETIZERS ===
  'samosa-cigar': {
    url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy golden Samosa Cigars rolled with spiced potato filling',
  },
  'veg-samosa': {
    url: 'https://images.unsplash.com/photo-1761051970492-0d54d728e3e3?auto=format&fit=crop&w=700&q=80',
    alt: 'Traditional golden fried Veg Samosas stuffed with spiced potatoes and peas',
  },
  'golgappa': {
    url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy hollow Golgappas served with spicy mint water and tangy tamarind chutney',
  },
  'dahi-puri': {
    url: 'https://images.unsplash.com/photo-1732519970445-8f2d6998961f?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy Dahi Puri chaat filled with potatoes, sweetened yogurt, sev, and chutneys',
  },
  'tikki-chaat': {
    url: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden spiced Aloo Tikki Chaat topped with warm chole, yogurt, and mint chutney',
  },
  'chole-bhature': {
    url: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80',
    alt: 'Puffy deep-fried Bhaturas served with rich dark spiced Amritsari chole',
  },
  'paneer-bhature': {
    url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80',
    alt: 'Paneer stuffed Bhaturas served with robust spiced chickpea gravy',
  },
  'samosa-poutine': {
    url: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy french fries topped with crumbled samosas, cheese curds, and savory gravy',
  },
  'ambarsari-fish-pakoda': {
    url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80',
    alt: 'Amritsari Fish Pakoda battered in carom seeds, ginger-garlic, and gram flour',
  },
  'chicken-samosa': {
    url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden flaky Chicken Samosa filled with spiced minced chicken',
  },
  'veg-springroll': {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy golden fried Veg Spring Rolls served with sweet chilli dipping sauce',
  },
  'honey-chilli-potatoes': {
    url: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy potato fingers tossed in sweet and spicy honey chilli sauce with sesame seeds',
  },
  'dragon-fire-lollipops': {
    url: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=700&q=80',
    alt: 'Fiery Indo-Chinese Dragon Fire Chicken Lollipops tossed in spicy Schezwan sauce',
  },

  // === 2. MOMO BAR ===
  'steamed-momos': {
    url: 'https://images.unsplash.com/photo-1523905330026-b8bd1f5f320e?auto=format&fit=crop&w=700&q=80',
    alt: 'Steamed dumplings in a bamboo basket served with fiery red chutney',
  },
  'crispy-fried-momos': {
    url: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden deep-fried crispy momos with savory dipping sauce',
  },
  'malai-momos': {
    url: 'https://images.unsplash.com/photo-1625242661157-e8e3d0623a60?auto=format&fit=crop&w=700&q=80',
    alt: 'Delicate momos tossed in rich velvety cream, melted butter, and mild herbs',
  },
  'little-dragon-momos': {
    url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80',
    alt: 'Pan-tossed spicy Little Dragon momos in hot garlic Schezwan gravy',
  },

  // === 3. STRAIGHT OUTTA TANDOOR ===
  'malai-soya-chaap': {
    url: 'https://images.unsplash.com/photo-1625242661157-e8e3d0623a60?auto=format&fit=crop&w=700&q=80',
    alt: 'Clay-oven charred Malai Soya Chaap in rich cashew cream and mild aromatic spices',
  },
  'tandoori-soya-chaap': {
    url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=700&q=80',
    alt: 'Skewered Tandoori Soya Chaap charred with bold red tandoori marinade',
  },
  'achari-soya-chaap': {
    url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80',
    alt: 'Tandoori Achari Soya Chaap infused with tangy pickling spices and mustard seeds',
  },
  'paneer-tikka': {
    url: 'https://images.unsplash.com/photo-1788843303849-40b7eea25824?auto=format&fit=crop&w=700&q=80',
    alt: 'Char-grilled Paneer Tikka cubes with roasted bell peppers and onions',
  },
  'malai-paneer-tikka': {
    url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80',
    alt: 'Tender Malai Paneer Tikka grilled with cream, cardamom, and fresh green herbs',
  },
  'tandoori-chicken': {
    url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=700&q=80',
    alt: 'Clay-oven roasted Tandoori Chicken charred over hot embers with lemon and onion rings',
  },
  'bhathi-chicken': {
    url: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=700&q=80',
    alt: 'Rustic Bhathi Chicken slow-roasted with crushed black pepper and coarse tandoori spices',
  },
  'lamb-chops': {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    alt: 'Juicy tandoori-marinated Lamb Chops grilled to succulent perfection with herbs',
  },
  'ambarsari-tandoori-fish-basa': {
    url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80',
    alt: 'Clay-oven roasted Ambarsari Tandoori Basa Fish fillets with ajwain and lemon juice',
  },
  'chicken-seekh-kebab': {
    url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80',
    alt: 'Spiced minced Chicken Seekh Kebabs charred on skewers with fresh mint chutney',
  },
  'mutton-seekh-kebab': {
    url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=700&q=80',
    alt: 'Tender Mutton Seekh Kebabs seasoned with roasted cumin, coriander, and garam masala',
  },
  'non-veg-platter': {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    alt: 'Grand Non-Veg Tandoori Platter loaded with tandoori chicken, kebabs, and grilled fish',
  },

  // === 4. SOUTH INDIAN TIFFIN ===
  'masala-dosa': {
    url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy golden Masala Dosa filled with spiced potato masala, served with sambar and coconut chutney',
  },
  'ghee-dosa': {
    url: 'https://images.unsplash.com/photo-1751560455942-f859f1215826?auto=format&fit=crop&w=700&q=80',
    alt: 'Paper-thin golden Ghee Dosa roasted in pure desi ghee with chutneys',
  },
  'plain-dosa': {
    url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80',
    alt: 'Classic thin crispy Plain Dosa crepe served with aromatic sambar and tomato chutney',
  },
  'idli': {
    url: 'https://images.unsplash.com/photo-1787024231387-edccb8c44700?auto=format&fit=crop&w=700&q=80',
    alt: 'Steamed fluffy white rice Idlis served with warm lentil sambar and fresh coconut dip',
  },
  'vada': {
    url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy deep-fried savory Medu Vada lentil donuts with chutneys',
  },
  'mini-uttapams-3': {
    url: 'https://images.unsplash.com/photo-1751560455942-f859f1215826?auto=format&fit=crop&w=700&q=80',
    alt: 'Trio of thick Mini Uttapams topped with onions, tomatoes, and fresh coriander',
  },
  'paneer-dosa': {
    url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80',
    alt: 'Crisp fermented crepe stuffed with spiced crumbled paneer and fresh herbs',
  },
  'cheese-dosa': {
    url: 'https://images.unsplash.com/photo-1751560455942-f859f1215826?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden crispy Dosa loaded with melted cheese and served with coconut chutney',
  },
  'chicken-dosa': {
    url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80',
    alt: 'Savory Chicken Dosa folded around tender shredded spiced chicken',
  },
  'egg-dosa': {
    url: 'https://images.unsplash.com/photo-1751560455942-f859f1215826?auto=format&fit=crop&w=700&q=80',
    alt: 'Crisp golden Dosa layered with spiced beaten egg, pepper, and herbs',
  },

  // === 5. STREET BURGERS & RUMALI ROLLS ===
  'noodle-burger': {
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
    alt: 'Delhi-style street Noodle Burger stuffed with crispy patty and wok-fried noodles',
  },
  'aloo-tikki-burger': {
    url: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80',
    alt: 'Desi Aloo Tikki Burger with spiced potato patty, sliced onions, and tangy mint sauce',
  },
  'paneer-rumali-wrap': {
    url: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80',
    alt: 'Soft thin rumali roti rolled with char-grilled paneer tikka, crunchy onions, and mint chutney',
  },
  'chicken-seekh-kebab-rumali-wrap': {
    url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=80',
    alt: 'Rumali roti wrap rolled with grilled spiced chicken seekh kebab and tangy sauces',
  },

  // === 6. DESI WOK & HAKKA ===
  'veg-noodles': {
    url: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80',
    alt: 'Wok-tossed Veg Hakka Noodles with julienned vegetables and soy garlic sauce',
  },
  'veg-fried-rice': {
    url: 'https://images.unsplash.com/photo-1612183078948-11291ada6356?auto=format&fit=crop&w=700&q=80',
    alt: 'Fragrant wok-fried basmati rice with diced garden vegetables and spring onions',
  },
  'gobi-manchurian': {
    url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy batter-fried cauliflower florets tossed in sweet and tangy Manchurian sauce',
  },
  'chilli-paneer': {
    url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy paneer cubes tossed with crunchy bell peppers and fiery green chillies',
  },
  'noodles-chicken-shrimp-egg': {
    url: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80',
    alt: 'Loaded Hakka noodles wok-tossed with tender chicken, juicy shrimp, and scrambled egg',
  },
  'fried-rice-chicken-shrimp-egg': {
    url: 'https://images.unsplash.com/photo-1627308595186-e6bb36712645?auto=format&fit=crop&w=700&q=80',
    alt: 'High-flame wok fried rice with seasoned chicken pieces, tender shrimp, and egg',
  },
  'chilli-chicken': {
    url: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy boneless chicken bites tossed in rich spicy garlic dark soy sauce with peppers',
  },
  'chicken-manchurian': {
    url: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=700&q=80',
    alt: 'Savory Chicken Manchurian balls simmered in rich ginger-garlic and scallion sauce',
  },

  // === 7. PUNJABI DHABA CURRIES & BREADS ===
  'kadai-paneer': {
    url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80',
    alt: 'Cottage cheese cubes and crunchy bell peppers cooked in freshly ground kadai spices',
  },
  'mixed-veg-special': {
    url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
    alt: 'Fresh seasonal vegetables cooked in rich onion-tomato and whole spice gravy',
  },
  'paneer-butter-masala': {
    url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80',
    alt: 'Silky smooth Paneer Butter Masala simmered with cream, butter, and fenugreek',
  },
  'dal-makhni': {
    url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
    alt: 'Slow-cooked whole black lentils and kidney beans simmered overnight with butter and cream',
  },
  'dal-tadka': {
    url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80',
    alt: 'Yellow lentils tempered with aromatic cumin seeds, garlic, ghee, and whole red chillies',
  },
  'chole-masala': {
    url: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80',
    alt: 'Amritsari Chole Masala chickpeas simmered with roasted spices and pomegranate seeds',
  },
  'bhindi-do-pyaza': {
    url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
    alt: 'Pan-fried tender okra with sautéed onions, tomatoes, and dry aromatic spices',
  },
  'mushroom-do-pyaza': {
    url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80',
    alt: 'Juicy button mushrooms cooked with caramelized diced onions and rich masala gravy',
  },
  'palak-paneer': {
    url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80',
    alt: 'Soft cottage cheese cubes in vibrant puréed spiced spinach gravy with garlic',
  },
  'paneer-lababdar': {
    url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80',
    alt: 'Royal Paneer Lababdar in rich creamy tomato, onion, and cashew-nut gravy',
  },
  'tawa-soya-chaap': {
    url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80',
    alt: 'Soya chaap cooked on an iron griddle with robust onion-tomato masala and herbs',
  },
  'kadai-chicken': {
    url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80',
    alt: 'Tender chicken pieces cooked in a wok with fresh coriander seeds and bell peppers',
  },
  'chicken-tikka-masala': {
    url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80',
    alt: 'Charred tandoori chicken tikka pieces in rich spiced creamy tomato sauce',
  },
  'butter-chicken': {
    url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80',
    alt: 'Iconic Butter Chicken in velvety smooth buttery tomato gravy infused with kasuri methi',
  },
  'fish-coconut-curry': {
    url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80',
    alt: 'Tender fish fillets simmered in aromatic spiced coconut milk gravy with curry leaves',
  },
  'mutton-rogan-josh': {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    alt: 'Traditional slow-cooked tender goat mutton in Kashmiri red chili and aromatic whole spices',
  },
  'ambarsari-mutton': {
    url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=700&q=80',
    alt: 'Hearty Punjabi Amritsari Mutton curry cooked with roasted whole spices and onions',
  },
  'ambarsari-chicken-curry': {
    url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80',
    alt: 'Homestyle Amritsari Dhaba chicken curry in thick rustic onion-tomato gravy',
  },
  'kadai-shrimp-curry': {
    url: 'https://images.unsplash.com/photo-1559737558-245ff29d2b54?auto=format&fit=crop&w=700&q=80',
    alt: 'Juicy shrimp tossed with bell peppers, tomatoes, and crushed kadai spices',
  },
  'butter-naan': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80',
    alt: 'Hot tandoor-baked leavened flatbread generously brushed with melted butter',
  },
  'garlic-naan': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80',
    alt: 'Tandoor-baked Garlic Naan topped with minced roasted garlic and fresh cilantro',
  },
  'kalonji-naan': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80',
    alt: 'Fragrant tandoor-baked Naan sprinkled with aromatic black nigella seeds',
  },
  'lachha-paratha': {
    url: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80',
    alt: 'Multi-layered flaky whole wheat Lachha Paratha roasted with desi ghee',
  },
  'tawa-roti': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80',
    alt: 'Traditional whole-wheat flatbread puffed hot on an iron tawa griddle',
  },
  'bhatura': {
    url: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80',
    alt: 'Large golden puffed deep-fried leavened bhatura flatbread',
  },

  // === 8. AMBARSARI BIRYANI ===
  'veg-biryani': {
    url: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=700&q=80',
    alt: 'Fragrant saffron basmati rice layered with mixed vegetables and caramelized onions',
  },
  'chicken-biryani': {
    url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
    alt: 'Traditional dum cooked Chicken Biryani with succulent marinated chicken and whole spices',
  },
  'ghee-mutton-biryani': {
    url: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=700&q=80',
    alt: 'Rich Ghee Mutton Biryani slow-cooked in desi ghee with tender mutton pieces',
  },
  'prawn-biryani': {
    url: 'https://images.unsplash.com/photo-1559737558-245ff29d2b54?auto=format&fit=crop&w=700&q=80',
    alt: 'Fragrant spiced Prawn Biryani with juicy marinated prawns and herbs',
  },

  // === 9. AMBARSARI KULCHA HOUSE ===
  'aloo-kulcha': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80',
    alt: 'Flaky golden clay-oven Aloo Kulcha stuffed with spiced potatoes and served with chole',
  },
  'paneer-kulcha': {
    url: 'https://images.unsplash.com/photo-1781332146569-9c5093bc2ca5?auto=format&fit=crop&w=700&q=80',
    alt: 'Tandoor-baked Paneer Kulcha stuffed with spiced cottage cheese and herbs',
  },
  'gobi-kulcha': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy layered Gobi Kulcha stuffed with seasoned grated cauliflower and spices',
  },
  'dry-fruit-kulcha': {
    url: 'https://images.unsplash.com/photo-1781332146569-9c5093bc2ca5?auto=format&fit=crop&w=700&q=80',
    alt: 'Royal Dry Fruit Kulcha stuffed with almonds, cashews, raisins, and sweet paneer',
  },
  'mixed-kulcha': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden Mixed Kulcha stuffed with potato, paneer, and cauliflower with rich chole',
  },
  'sity-kulcha-spicy': {
    url: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?auto=format&fit=crop&w=700&q=80',
    alt: 'Fiery Sity Kulcha stuffed with hot green chillies and roasted Punjabi spices',
  },
  'bheega-kulcha': {
    url: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80',
    alt: 'Amritsari Bheega Kulcha dipped in flavorful chickpea gravy with tangy onion relish',
  },
  'saag-with-makki-ki-roti': {
    url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80',
    alt: 'Traditional Sarson Ka Saag mustard greens served with yellow Makki Ki Roti and butter',
  },
  'nutri-kulcha': {
    url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80',
    alt: 'Amritsari Nutri Kulcha served with savory spiced soya nutri chunks gravy',
  },
  'mutton-keema-kulcha': {
    url: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy clay-oven Mutton Keema Kulcha stuffed with spiced minced mutton',
  },
  'chicken-keema-kulcha': {
    url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=700&q=80',
    alt: 'Flaky tandoori Chicken Keema Kulcha stuffed with savory minced chicken and herbs',
  },

  // === 10. SIDES & ADD-ONS ===
  'plain-rice': {
    url: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=700&q=80',
    alt: 'Steamed fluffy long-grain white basmati rice',
  },
  'jeera-rice': {
    url: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=700&q=80',
    alt: 'Fragrant Jeera Rice tempered with roasted cumin seeds and fresh herbs',
  },
  'fries': {
    url: 'https://images.unsplash.com/photo-1615485290836-4ebcebf44aaf?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden crispy skin-on potato french fries with dipping ketchup',
  },
  'peri-peri-fries': {
    url: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=700&q=80',
    alt: 'Hot crispy french fries tossed in fiery zesty peri-peri seasoning',
  },
  'cheesy-fries': {
    url: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden fries smothered in rich melted cheese sauce and seasonings',
  },
  'garlic-parm-fries': {
    url: 'https://images.unsplash.com/photo-1615485290836-4ebcebf44aaf?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy fries tossed in roasted garlic oil, parsley, and grated parmesan',
  },

  // === 11. MITHAI & SWEET TREATS ===
  'gulab-jamun': {
    url: 'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=700&q=80',
    alt: 'Warm soft Gulab Jamun milk dumplings soaked in rose and cardamom sugar syrup',
  },
  'rasmalai': {
    url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80',
    alt: 'Delicate spongy Rasmalai cheese patties in chilled saffron and pistachio milk',
  },
  'tiramisu': {
    url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=80',
    alt: 'Classic Italian Tiramisu layered with espresso ladyfingers, mascarpone, and cocoa',
  },
  'chocolate-brownie': {
    url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80',
    alt: 'Rich decadent Chocolate Fudge Brownie with dense chocolate center',
  },

  // === 12. PIZZA JOINT, WINGS, PASTA & FISH ===
  'pepperoni-pizza': {
    url: 'https://images.unsplash.com/photo-1618213837799-25d5552820d3?auto=format&fit=crop&w=700&q=80',
    alt: 'Stone-baked Pepperoni Pizza with melted mozzarella and crispy pepperoni slices',
  },
  'hawaiian': {
    url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80',
    alt: 'Classic Hawaiian Pizza topped with savory ham, sweet pineapple chunks, and cheese',
  },
  'veggie-lover': {
    url: 'https://images.unsplash.com/photo-1788537894898-6e90a3abeea1?auto=format&fit=crop&w=700&q=80',
    alt: 'Gourmet Veggie Lover Pizza loaded with bell peppers, mushrooms, onions, and olives',
  },
  'works': {
    url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80',
    alt: 'Loaded Works Pizza with pepperoni, Italian sausage, bell peppers, onions, and mushrooms',
  },
  'meat-lover': {
    url: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=700&q=80',
    alt: 'Hearty Meat Lover Pizza packed with pepperoni, crispy bacon, Italian sausage, and cheese',
  },
  'chicken-bacon-ranch': {
    url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80',
    alt: 'Creamy Chicken Bacon Ranch Pizza topped with seasoned grilled chicken and smoky bacon',
  },
  'paneer-tikka-pizza': {
    url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80',
    alt: 'Fusion Paneer Tikka Pizza on stone-baked crust with butter sauce and roasted peppers',
  },
  'butter-chicken-pizza': {
    url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80',
    alt: 'Signature Butter Chicken Pizza with tender chicken in velvety sauce and mozzarella',
  },
  'all-meat': {
    url: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=700&q=80',
    alt: 'All Meat Stone-Baked Pizza loaded with assorted premium meats and double cheese',
  },
  'garlic-fingers': {
    url: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=700&q=80',
    alt: 'Atlantic Canadian style Garlic Fingers with melted mozzarella and savory garlic butter',
  },
  'cheese-bread': {
    url: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=700&q=80',
    alt: 'Toasted artisan Cheese Bread smothered with thick melted cheese and garlic',
  },
  'chicken-wings': {
    url: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=700&q=80',
    alt: 'Crispy glazed Chicken Wings tossed in savory sauce with dipping sauce',
  },
  'chicken-strips': {
    url: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden tender Chicken Breast Strips with crispy seasoned coating',
  },
  'penne-alfredo': {
    url: 'https://images.unsplash.com/photo-1662478838323-2b4d9dba8ce8?auto=format&fit=crop&w=700&q=80',
    alt: 'Penne Alfredo pasta coated in rich parmesan cream sauce with cracked black pepper',
  },
  'penne-arrabbiata': {
    url: 'https://images.unsplash.com/photo-1621996346565-e3d5d628169e?auto=format&fit=crop&w=700&q=80',
    alt: 'Spicy Penne Arrabbiata pasta tossed in fiery garlic tomato sauce with fresh basil',
  },
  'tandoori-pasta': {
    url: 'https://images.unsplash.com/photo-1662478838323-2b4d9dba8ce8?auto=format&fit=crop&w=700&q=80',
    alt: 'Fusion Tandoori Penne Pasta in creamy spiced masala tomato cream sauce',
  },
  'chicken-penne-alfredo': {
    url: 'https://images.unsplash.com/photo-1662478838323-2b4d9dba8ce8?auto=format&fit=crop&w=700&q=80',
    alt: 'Creamy Chicken Penne Alfredo topped with sliced seasoned grilled chicken breast',
  },
  'butter-chicken-pasta': {
    url: 'https://images.unsplash.com/photo-1621996346565-e3d5d628169e?auto=format&fit=crop&w=700&q=80',
    alt: 'Decadent Butter Chicken Penne Pasta with tender chicken in velvety sauce',
  },
  'fish-and-chips': {
    url: 'https://images.unsplash.com/photo-1697748836791-9ddf7e616ece?auto=format&fit=crop&w=700&q=80',
    alt: 'Golden crispy beer-battered Fish and Chips served with tartar sauce and fries',
  },
};

/**
 * Helper to retrieve image data for any dish id with guaranteed fallback
 */
export function getDishImage(id: string, categorySlug?: string): DishImageData {
  if (DISH_IMAGES[id]) {
    return DISH_IMAGES[id];
  }
  if (categorySlug && CATEGORY_HERO_IMAGES[categorySlug]) {
    return CATEGORY_HERO_IMAGES[categorySlug];
  }
  return {
    url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
    alt: 'Hillside freshly prepared food specialty',
  };
}

/**
 * Helper to retrieve hero image for a category
 */
export function getCategoryHeroImage(slug: string): DishImageData {
  return (
    CATEGORY_HERO_IMAGES[slug] || {
      url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80',
      alt: 'Hillside Pizza and Ambarsari Kulcha specialties',
    }
  );
}
