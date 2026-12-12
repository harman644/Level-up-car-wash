export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  focusLabel: string;
  highlights: string[];
  brandedNote: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  emphasis: string;
}

export interface GalleryPhotoItem {
  id: string;
  kind: 'photo';
  category: 'suvs' | 'wash' | 'detailing';
  categoryLabel: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  spanClass: string;
  aspectClass: string;
  disclosure: string;
}

export interface GalleryShowcaseCard {
  id: string;
  kind: 'showcase';
  category: 'suvs' | 'wash' | 'detailing';
  kicker: string;
  title: string;
  description: string;
  items: string[];
  spanClass: string;
}

export type GalleryEntry = GalleryPhotoItem | GalleryShowcaseCard;

export const BRAND = {
  name: 'LEVELUP CAR WASH',
  tagline: 'CLEANER. SHINIER. NEXT LEVEL.',
  logoPath: '/assets/levelup-logo.png',
  instagramHandle: '@levelup__carwash',
  instagramUrl: 'https://www.instagram.com/levelup__carwash/',
  addressLines: [
    'LEVELUP CAR WASH',
    'Balbawa Road,',
    'Near Hebron World School,',
    'Fatehgarh Churian, Punjab, India.',
  ],
  fullAddressQuery:
    'Balbawa Road, Near Hebron World School, Fatehgarh Churian, Punjab, India',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'premium-car-wash',
    number: '01',
    title: 'PREMIUM CAR WASH',
    shortTitle: 'Premium Car Wash',
    description:
      'Give your vehicle a fresh, spotless and shining appearance with our premium car washing service.',
    image: '/src/assets/images/service_premium_wash_1797097655862.jpg',
    imageAlt: 'Luxury black sedan covered in rich snow foam inside a dark detailing bay',
    focusLabel: 'Exterior Foam · Safe Rinse · Gloss Finish',
    highlights: [
      'Thick pH-balanced snow foam pre-soak to lift road grime safely',
      'Gentle microfiber contact wash protecting clear-coat gloss',
      'Thorough wheel, arch, and exterior glass cleaning',
      'Spotless air-assisted drying with plush finishing towels',
    ],
    brandedNote: 'Prepared exclusively with genuine, branded automotive wash shampoos and conditioning rinses.',
  },
  {
    id: 'steam-wash',
    number: '02',
    title: 'STEAM WASH',
    shortTitle: 'Steam Wash',
    description:
      'Experience professional steam cleaning designed to give your vehicle a thorough and refreshed clean.',
    image: '/src/assets/images/service_steam_wash_1797097657606.jpg',
    imageAlt: 'Detailing specialist applying controlled dry steam vapor inside a luxury SUV cabin',
    focusLabel: 'Deep Sanitation · Cabin & Trim · Controlled Vapor',
    highlights: [
      'High-temperature vapor reaches tight vents, switches, and seams',
      'Refreshes upholstery, floor mats, door panels, and crevices',
      'Low-moisture process gentle on delicate interior trim',
      'Leaves the cabin feeling crisp, hygienic, and odor-free',
    ],
    brandedNote: 'Paired with branded interior-safe cleaners formulated for modern leather, fabric, and trim.',
  },
  {
    id: 'car-detailing',
    number: '03',
    title: 'CAR DETAILING',
    shortTitle: 'Car Detailing',
    description:
      'Professional attention to your vehicle’s appearance with detailed cleaning and premium branded products.',
    image: '/src/assets/images/service_car_detailing_1797097656057.jpg',
    imageAlt: 'Detailing technician machine-polishing a mirror-black hood under studio inspection lights',
    focusLabel: 'Deep Gloss · Surface Refinement · Branded Care',
    highlights: [
      'Meticulous exterior surface decontamination and gloss enhancement',
      'Precision attention to badges, grilles, trim, and door jambs',
      'Detailed cabin conditioning for plastics, vinyl, and leather',
      'Rich, wet-look reflective finish across paintwork and glass',
    ],
    brandedNote: 'Executed with trusted, branded polishes, dressings, and surface protection products.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Premium Quality Products',
    description:
      'Every wash, steam session, and detail relies strictly on genuine, branded automotive care products engineered to protect paint and interior materials.',
    emphasis: '100% Branded Formulas',
  },
  {
    number: '02',
    title: 'Professional Car Care',
    description:
      'Structured wash bay workflows, dedicated microfiber towels, and trained care for SUVs, sedans, and daily drivers alike.',
    emphasis: 'Disciplined Studio Method',
  },
  {
    number: '03',
    title: 'Attention to Every Detail',
    description:
      'From stubborn alloy dust and emblem edges to interior air vents and door shuts, nothing is rushed or overlooked.',
    emphasis: 'Precision Surface Care',
  },
  {
    number: '04',
    title: 'Cleaner and Shinier Results',
    description:
      'Designed to remove Punjab highway dust and grime cleanly while leaving deep reflective clarity that turns heads on the road.',
    emphasis: 'Next-Level Finish',
  },
];

export const GALLERY_ENTRIES: GalleryEntry[] = [
  {
    id: 'gallery-luxury-suv',
    kind: 'photo',
    category: 'suvs',
    categoryLabel: 'Luxury SUVs',
    title: 'Mirror-Black SUV Studio Finish',
    subtitle: 'Beaded water clarity and deep obsidian gloss under overhead inspection lights',
    image: '/src/assets/images/hero_black_suv_wash_1797097655667.jpg',
    imageAlt: 'Freshly washed black luxury SUV with water droplets under gold studio lighting',
    spanClass: 'md:col-span-2 md:row-span-2',
    aspectClass: 'aspect-[16/10] md:h-full',
    disclosure: 'Studio showcase visual illustrating our finish standard',
  },
  {
    id: 'gallery-before-after',
    kind: 'photo',
    category: 'detailing',
    categoryLabel: 'Before & After Cleaning',
    title: 'Dust-Coated to Liquid Mirror',
    subtitle: 'Side-by-side hood transformation removing road film and water spots',
    image: '/src/assets/images/gallery_before_after_1797097659897.jpg',
    imageAlt: 'Before and after split view of a black SUV hood after detailing',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
    disclosure: 'Studio showcase visual demonstrating before-and-after surface clarity',
  },
  {
    id: 'gallery-foam-wash',
    kind: 'photo',
    category: 'wash',
    categoryLabel: 'Foam Washing',
    title: 'Dense Snow Foam Blanket',
    subtitle: 'Rich branded pre-wash foam loosening heavy grit before contact',
    image: '/src/assets/images/service_premium_wash_1797097655862.jpg',
    imageAlt: 'Luxury black sedan blanketed in thick white snow foam',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
    disclosure: 'Studio showcase visual of our foam wash stage',
  },
  {
    id: 'gallery-4x4-suv',
    kind: 'photo',
    category: 'suvs',
    categoryLabel: 'SUV & 4x4 Care',
    title: 'Full-Size 4x4 Gloss & Wheel Care',
    subtitle: 'Tailored bay care for rugged SUVs, Mahindra and Toyota utility icons',
    image: '/src/assets/images/about_studio_suv_1797097657259.jpg',
    imageAlt: 'Glossy black 4x4 SUV inside a gold-lit automotive detailing studio',
    spanClass: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:h-full',
    disclosure: 'Studio showcase visual for SUV and 4x4 body lines',
  },
  {
    id: 'gallery-steam-wash',
    kind: 'photo',
    category: 'wash',
    categoryLabel: 'Steam Washing',
    title: 'Precision Interior Steam Refresh',
    subtitle: 'Targeted vapor sanitation for leather, consoles, and cabin touchpoints',
    image: '/src/assets/images/service_steam_wash_1797097657606.jpg',
    imageAlt: 'Technician applying controlled steam cleaning to luxury vehicle interior',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
    disclosure: 'Studio showcase visual of our interior steam cleaning stage',
  },
  {
    id: 'gallery-detailing',
    kind: 'photo',
    category: 'detailing',
    categoryLabel: 'Professional Detailing',
    title: 'Inspection-Lit Paint Refinement',
    subtitle: 'Polishing and conditioning with genuine branded detailing products',
    image: '/src/assets/images/service_car_detailing_1797097656057.jpg',
    imageAlt: 'Detailing technician machine-polishing black automotive paintwork',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
    disclosure: 'Studio showcase visual of machine polishing and inspection',
  },
  {
    id: 'gallery-fleet-coverage',
    kind: 'showcase',
    category: 'suvs',
    kicker: 'Fatehgarh Churian Fleet Focus',
    title: 'Built for Punjab’s Favorite Rides',
    description:
      'From rugged daily highway SUVs to executive sedans, our studio bays handle every vehicle class with branded care.',
    items: [
      'Mahindra Scorpio-N, Thar & XUV700',
      'Toyota Fortuner, Innova Hycross & Crysta',
      'Luxury SUVs & Executive Sedans',
      'Follow real studio reels on @levelup__carwash',
    ],
    spanClass: 'md:col-span-1',
  },
  {
    id: 'gallery-branded-standard',
    kind: 'showcase',
    category: 'detailing',
    kicker: 'Studio Care Standard',
    title: '100% Branded Products Only',
    description:
      'No harsh local detergents or shortcuts. Every wash and detailing session uses authentic branded automotive chemistry.',
    items: [
      'Paint-safe pH-neutral snow foams',
      'High-temp dry steam cabin sanitization',
      'Branded gloss enhancers & trim dressings',
      'Dedicated plush microfiber drying towels',
    ],
    spanClass: 'md:col-span-1',
  },
];
