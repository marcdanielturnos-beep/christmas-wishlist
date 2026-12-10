export type AvailabilityStatus =
  | 'available-online'
  | 'specific-store'
  | 'in-store-only';

export type WishlistCategory =
  | 'Everything on My Wishlist'
  | 'Fashion & Accessories'
  | 'Beauty & Self-Care'
  | 'Tech & Gadgets'
  | 'Home & Lifestyle'
  | 'Books & Stationery'
  | 'Other Little Things';

export interface WishlistItem {
  id: number;
  name: string;
  description: string;
  category: Exclude<WishlistCategory, 'Everything on My Wishlist'>;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  customArt?: 'gta-vi' | 'nespresso-caramel';
  largeImage?: boolean;
  availabilityStatus: AvailabilityStatus;
  productUrl: string;
  additionalNotes: string;
  suggestedPhotoName?: string;
}

export interface KrisKringlePreference {
  label: string;
  value: string;
}

export const WISHLIST_CATEGORIES: WishlistCategory[] = [
  'Everything on My Wishlist',
  'Fashion & Accessories',
  'Beauty & Self-Care',
  'Tech & Gadgets',
  'Home & Lifestyle',
  'Books & Stationery',
  'Other Little Things',
];

export const AVAILABILITY_CONFIG: Record<
  AvailabilityStatus,
  {
    label: string;
    description: string;
    actionLabel: string;
  }
> = {
  'available-online': {
    label: 'AVAILABLE ONLINE',
    description: 'You can find this item online!',
    actionLabel: 'Visit link',
  },
  'specific-store': {
    label: 'SHOP HERE',
    description: 'Direct link to the store page.',
    actionLabel: 'Shop now',
  },
  'in-store-only': {
    label: 'IN-STORE FIND',
    description: 'This item may be found in physical stores.',
    actionLabel: 'Store notes',
  },
};

export const WISHLIST_ITEMS: WishlistItem[] = [
  {
    id: 1,
    name: 'Sancoba 0.02% Ophthalmic Eye Drops (5 ml)',
    description:
      'Japanese Vitamin B12 eye drops to soothe tired eyes and relieve everyday screen-time eye strain.',
    category: 'Beauty & Self-Care',
   image: `${import.meta.env.BASE_URL}assets/aistudio/sancoba_c278d55b.JPG`,,
    imageFit: 'contain',
    suggestedPhotoName: 'sancoba.JPG',
    availabilityStatus: 'available-online',
    productUrl:
      'https://shopee.ph/Sancoba-0.02-Ophthalmic-Solution-5ml-%E2%80%93-Eye-Drops-for-Tired-Eyes-Relief-Eye-Strain-Support-i.87974310.6105609212?extraParams=%7B%22display_model_id%22%3A72042406757%2C%22model_selection_logic%22%3A3%7D&image_ids=b141b711c3583d21db84a702bcc23e10',
    additionalNotes: 'Direct Shopee PH product listing linked.',
  },
  {
    id: 2,
    name: 'New Era Rib Crew Socks',
    description:
      'Classic white ribbed crew socks finished with the signature embroidered New Era flag — Size 24–26 cm.',
    category: 'Fashion & Accessories',
   image: `${import.meta.env.BASE_URL}assets/aistudio/new_era_socks_87233721.JPG`,,
    imageFit: 'contain',
    suggestedPhotoName: 'new era socks.JPG',
    availabilityStatus: 'in-store-only',
    productUrl: '',
    additionalNotes:
      'May be available in all New Era stores. Please check for Size 24–26 cm in White.',
  },
  {
    id: 3,
    name: 'ZARA - Comfort Technical Trousers\nColor: Dark Khaki\nSize: Medium',
    description:
      'Tailored stretch technical trousers in Dark Khaki for clean, comfortable everyday wear — Size Medium.',
    category: 'Fashion & Accessories',
   image: `${import.meta.env.BASE_URL}assets/aistudio/zara_f50dced3.jpg`,,
    availabilityStatus: 'specific-store',
    productUrl:
      'https://www.zara.com/ph/en/comfort-technical-trousers-p04391440.html?v1=605254379',
    additionalNotes:
      'Color: Dark Khaki · Size: Medium. Available on Zara PH online and in-store.',
  },
  {
    id: 4,
    name: 'Alo Performance District Trucker Hat — Black',
    description:
      'Lightweight, breathable black performance trucker cap with a structured crown and tonal front emblem.',
    category: 'Fashion & Accessories',
   image: `${import.meta.env.BASE_URL}assets/aistudio/alo_5f1d8909.jpg`,,
    imageFit: 'contain',
    imageBg: '#E6E6E6',
    availabilityStatus: 'specific-store',
    productUrl:
      'https://www.aloyoga.com/en-ph/products/a0545u-performance-district-trucker-hat-black?srsltid=AY6E9637uZGQvwiIbNr9ZWIG4IheL9MUlTh02rrn0wGhMH2bJZSVj9Oj',
    additionalNotes: 'Color: Black · One Size (adjustable snapback closure).',
  },
  {
    id: 5,
    name: 'Lacoste UV Protect Lightweight Sport T-Shirt\nColor: Black\nSize: 5',
    description:
      'Ultra Dry moisture-wicking stretch jersey tee with built-in UV protection — Size 5.',
    category: 'Fashion & Accessories',
   image: `${import.meta.env.BASE_URL}assets/aistudio/Capture_c9dc4c24.JPG`,,
    imageFit: 'contain',
    suggestedPhotoName: 'Capture.JPG',
    availabilityStatus: 'available-online',
    productUrl:
      "https://shopee.ph/Lacoste-Men's-UV-Protect-Lightweight-Stretch-Sport-T-Shirt-i.1506130858.27037490162?extraParams=%7B%22display_model_id%22%3A265351972200%2C%22model_selection_logic%22%3A3%7D&image_ids=ph-11134207-820lh-ms9kro9xbls4a9",
    additionalNotes: 'Please select Size 5.',
  },
  {
    id: 6,
    name: 'PlayStation 5: Grand Theft Auto VI (Asian)',
    description:
      'Physical PlayStation 5 edition of Grand Theft Auto VI (Asian / R3) — the ultimate holiday gaming pick.',
    category: 'Tech & Gadgets',
   image: `${import.meta.env.BASE_URL}assets/aistudio/gta_vi_ps5.jpg`,,
    imageFit: 'contain',
    customArt: 'gta-vi',
    suggestedPhotoName: 'gta.JPG',
    availabilityStatus: 'available-online',
    productUrl:
      'https://shopee.ph/Playstation-5-GTA-VI-(Asian)-i.167356732.46363340551?extraParams=%7B%22display_model_id%22%3A336152041333%2C%22model_selection_logic%22%3A3%7D&image_ids=ph-11134207-820la-mvfghtdxtamf17',
    additionalNotes: 'PlayStation 5 Asian / R3 physical disc edition.',
  },
  {
    id: 7,
    name: 'Yves Saint Laurent Y Eau de Parfum',
    description:
      'Crisp, modern woody-aromatic signature scent featuring fresh apple, sage, and warm tonka bean notes.',
    category: 'Beauty & Self-Care',
   image: `${import.meta.env.BASE_URL}assets/aistudio/ysl_89379df0.JPG`,,
    imageFit: 'contain',
    suggestedPhotoName: 'ysl.JPG',
    availabilityStatus: 'in-store-only',
    productUrl: '',
    additionalNotes:
      'Available at the YSL shop, Rustan’s, LOOK At Me, SM Beauty, or anywhere you can find it cheapest. Specifically the Eau de Parfum (EDP) version.',
  },
  {
    id: 8,
    name: 'Nespresso Vertuo — Golden Caramel Pods',
    description:
      'Smooth, biscuity caramel-flavored Nespresso Vertuo capsules (230 ml Mug size) for cozy holiday mornings.',
    category: 'Home & Lifestyle',
    image: `${import.meta.env.BASE_URL}assets/aistudio/nespresso_golden_caramel.png`,
    imageFit: 'contain',
    largeImage: true,
    customArt: 'nespresso-caramel',
    availabilityStatus: 'specific-store',
    productUrl: 'https://www.nespresso.ph/melozio-decaffienato',
    additionalNotes:
      'For the Nespresso Vertuo machine — Golden Caramel flavor (sleeves of 10 pods).',
  },
];

export const KRIS_KRINGLE_NOTES = {
  intro:
    'If you picked my name for this year’s party, thank you so much! Here is a quick reference for sizes, colors, and store notes to make gift hunting effortless.',
  preferences: [
    {
      label: 'New Era Socks',
      value:
        'A single pair or a 3-pack, totally up to you — as long as it’s white (size 24–26 cm), my feet will be very happy.',
    },
    {
      label: 'Lacoste Shirt',
      value:
        'Black in Size 5, please — you’ve never seen me in a yellow shirt, and Christmas isn’t the day to start.',
    },
    {
      label: 'Zara Trousers',
      value: 'Dark Khaki, Size Medium. Simple, clean, and that’s pretty much it.',
    },
    {
      label: 'Alo Cap',
      value: 'The easiest pick on the list — Black, one size fits all.',
    },
    {
      label: 'PS5 Game',
      value:
        'Jumping on the hype train this year — just GTA VI (PS5, Asian / R3) and my holidays are booked.',
    },
    {
      label: 'YSL Perfume',
      value:
        'Please make sure it’s the Eau de Parfum (EDP) variant — YSL shop, Rustan’s, LOOK, or wherever you find the best deal.',
    },
    {
      label: 'Nespresso Pods',
      value:
        'Any flavor is welcome — even the most budget-friendly sleeve — just make sure they’re Vertuo pods.',
    },
    {
      label: 'Sancoba Eye Drops',
      value:
        'A tiny everyday lifesaver for tired screen eyes — straight from the Shopee link above.',
    },
  ] as KrisKringlePreference[],
  signoff: 'With holiday gratitude — Daniel',
};
