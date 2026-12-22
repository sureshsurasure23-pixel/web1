export const BUSINESS_INFO = {
  name: 'Bengaluru Local Bakery',
  category: 'Bakery and Cake Shop',
  googleRating: '4.5',
  totalReviews: 34,
  priceRange: '₹1–200 per person',
  address:
    '215/2, Ground Floor, Behind HP Petrol Bunk, Varthur Main Road, Hobli, Varthur, Gunjur Village, Bengaluru, Karnataka – 560087',
  addressShort: 'Varthur Main Road, Gunjur Village, Bengaluru – 560087',
  phoneDisplay: '098882 81681',
  phoneHref: 'tel:+919888281681',
  whatsappNumber: '919888281681',
  whatsappBaseUrl: 'https://wa.me/919888281681',
  whatsappDefaultMessage:
    'Hello Bengaluru Local Bakery! I would like to enquire about your bakery products. Please share your menu and prices.',
  openingStatusLabel: 'Open until 8:30 PM',
  openingStatusNote: 'As per supplied listing information',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Bengaluru+Local+Bakery+Varthur+Bengaluru',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Bengaluru+Local+Bakery,+Varthur+Main+Road,+Gunjur+Village,+Bengaluru,+Karnataka+560087&output=embed',
  heroImage: '/src/assets/images/hero_bakery_spread_1797926123876.jpg',
} as const;

export type MenuCategory =
  | 'All'
  | 'Breads'
  | 'Snacks'
  | 'Biscuits & Cookies'
  | 'Bakery Specials';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Breads',
  'Snacks',
  'Biscuits & Cookies',
  'Bakery Specials',
];

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  priceLabel: string;
  image?: string;
  artVariant?: 'aloo-bun' | 'garlic-bun' | 'dil-pasand' | 'cookies';
  alt: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'plain-bread',
    name: 'Plain Bread',
    category: 'Breads',
    description: 'Soft everyday sliced bakery bread with a gentle golden crust.',
    priceLabel: 'Contact us for price',
    image: '/src/assets/images/menu_plain_bread_1797926122822.jpg',
    alt: 'Freshly baked sliced plain bread loaf on a wooden cutting board',
  },
  {
    id: 'fresh-cream-buns',
    name: 'Fresh Cream Buns',
    category: 'Bakery Specials',
    description: 'Soft golden bakery buns generously filled with smooth sweet cream.',
    priceLabel: 'Contact us for price',
    image: '/src/assets/images/menu_cream_buns_1797926124158.jpg',
    alt: 'Soft golden fresh cream buns filled with white whipped cream',
  },
  {
    id: 'crispy-samosas',
    name: 'Crispy Samosas',
    category: 'Snacks',
    description: 'Flaky golden vegetarian triangle samosas with savoury spiced filling.',
    priceLabel: 'Contact us for price',
    image: '/src/assets/images/menu_crispy_samosas_1797926124020.jpg',
    alt: 'Crispy golden flaky vegetarian samosas on a ceramic plate',
  },
  {
    id: 'vegetable-puffs',
    name: 'Vegetable Puffs',
    category: 'Snacks',
    description: 'Crisp layered puff pastry squares baked around spiced vegetables.',
    priceLabel: 'Contact us for price',
    image: '/src/assets/images/menu_veg_puffs_1797926125769.jpg',
    alt: 'Golden flaky square vegetarian bakery puffs on parchment paper',
  },
  {
    id: 'assorted-biscuits',
    name: 'Assorted Biscuits',
    category: 'Biscuits & Cookies',
    description: 'Freshly baked selection of classic crisp tea-time bakery biscuits.',
    priceLabel: 'Contact us for price',
    image: '/src/assets/images/menu_biscuits_cookies_1797926127120.jpg',
    alt: 'Assorted crisp golden bakery biscuits arranged on parchment paper',
  },
  {
    id: 'aloo-bun',
    name: 'Aloo Bun',
    category: 'Breads',
    description: 'Soft savoury bakery bun stuffed with mildly spiced potato filling.',
    priceLabel: 'Contact us for price',
    artVariant: 'aloo-bun',
    alt: 'Illustrated warm golden aloo bun icon card',
  },
  {
    id: 'garlic-bun',
    name: 'Garlic Bun',
    category: 'Breads',
    description: 'Tender baked bun brushed with aromatic garlic and herbs.',
    priceLabel: 'Contact us for price',
    artVariant: 'garlic-bun',
    alt: 'Illustrated aromatic garlic bun icon card',
  },
  {
    id: 'dil-pasand',
    name: 'Dil Pasand',
    category: 'Bakery Specials',
    description: 'Classic Bengaluru-style flaky sweet pastry filled with coconut and tutti frutti.',
    priceLabel: 'Contact us for price',
    artVariant: 'dil-pasand',
    alt: 'Illustrated classic flaky dil pasand pastry card',
  },
  {
    id: 'cookies',
    name: 'Cookies',
    category: 'Biscuits & Cookies',
    description: 'Golden crisp baked cookies suited for evening tea or sharing.',
    priceLabel: 'Contact us for price',
    artVariant: 'cookies',
    alt: 'Illustrated golden baked cookies card',
  },
];

export interface ReviewHighlight {
  id: string;
  quote: string;
}

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    id: 'r1',
    quote: 'One of the best spots for soft, fresh cream buns and crispy samosas!',
  },
  {
    id: 'r2',
    quote: 'Well maintained and hygienic place.',
  },
  {
    id: 'r3',
    quote: 'Price wise slightly on the higher side.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Vegetarian bakery products',
  'Fresh bakery treats',
  'Affordable selections',
  'Takeaway available',
] as const;

export type BookingServiceId =
  | 'takeaway-pickup'
  | 'bulk-snacks'
  | 'party-cake-enquiry'
  | 'daily-bread-hold';

export interface BookingService {
  id: BookingServiceId;
  title: string;
  summary: string;
  durationLabel: string;
  availabilityNote: string;
}

export const BOOKING_SERVICES: BookingService[] = [
  {
    id: 'takeaway-pickup',
    title: 'Takeaway Pickup Slot',
    summary: 'Reserve a quick counter pickup window for cream buns, puffs, samosas, or bread.',
    durationLabel: '15 min window',
    availabilityNote: 'No online payment needed',
  },
  {
    id: 'daily-bread-hold',
    title: 'Daily Bread & Bun Hold',
    summary: 'Request fresh plain bread, aloo buns, or garlic buns to be set aside before evening.',
    durationLabel: '15 min window',
    availabilityNote: 'Subject to batch availability',
  },
  {
    id: 'bulk-snacks',
    title: 'Bulk Snack Enquiry',
    summary: 'Schedule a pickup slot or callback to arrange samosas, puffs, or biscuit boxes.',
    durationLabel: '20 min consultation',
    availabilityNote: 'Contact us for pricing',
  },
  {
    id: 'party-cake-enquiry',
    title: 'Cake & Sweet Order Enquiry',
    summary: 'Book a quick in-store or phone discussion for celebration cakes and dil pasand orders.',
    durationLabel: '20 min consultation',
    availabilityNote: 'Confirmed via phone or WhatsApp',
  },
];

export const PICKUP_TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '04:30 PM',
  '05:30 PM',
  '06:30 PM',
  '07:30 PM',
  '08:00 PM',
] as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || BUSINESS_INFO.whatsappDefaultMessage);
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${text}`;
}
