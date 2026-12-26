export interface Product {
  slug: string;
  name: string;
  hindiName: string;
  category: 'Daily Staples' | 'Traditional & Rich';
  featured: boolean;
  shortDescription: string;
  fullDescription: string;
  priceLabel: string;
  image?: string;
  imageAlt: string;
  fallbackMotif: 'milk' | 'mava' | 'cream' | 'makkhan' | 'ghee' | 'dahi';
  highlights: string[];
  idealFor: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image?: string;
  imageAlt: string;
  fallbackMotif?: Product['fallbackMotif'];
  aspectClass: string;
}

export const BUSINESS = {
  name: 'Meera Baba Milk Factory',
  shortName: 'Meera Baba',
  tagline: 'Pure dairy products, crafted fresh for every occasion.',
  experienceYears: 'Nearly 32 Years',
  openingHours: 'Open 24 Hours',
  openingNote: 'Available round the clock, every day.',
  addressLine1: 'Bahri, Assandh (Karnal) - 132039',
  addressLine2: 'Near Reliance Tower, near Gangatheri Road',
  fullAddress: 'Bahri, Assandh (Karnal) - 132039, near Reliance Tower, near Gangatheri Road',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Bahri+Assandh+Karnal+132039+Gangatheri+Road+Haryana',
  phones: [
    { display: '9813716541', tel: 'tel:+919813716541', whatsapp: 'https://wa.me/919813716541' },
    { display: '9729178895', tel: 'tel:+919729178895', whatsapp: 'https://wa.me/919729178895' },
  ],
  email: 'jeevanattri82220@gmail.com',
  emailHref: 'mailto:jeevanattri82220@gmail.com',
  instagramUrl: '',
  ctaLabel: 'Enquire Now',
  productsPageTitle: 'Menu and Services',
  heroImage: '/src/assets/images/hero_dairy_pour_1798299324116.jpg',
  heroImageAlt: 'Pure fresh milk poured from a brushed steel pitcher into a crystal glass carafe against a dark midnight blue backdrop',
} as const;

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Freshly Prepared Every Order',
    description:
      'Every product leaves our dairy fresh — from daily milk to rich mava, cream, makkhan, desi ghee, and dahi.',
  },
  {
    number: '02',
    title: 'On-Time Availability, 24 Hours',
    description:
      'We keep stock ready when you need it and deliver on schedule, backed by round-the-clock availability.',
  },
  {
    number: '03',
    title: 'Weddings, Parties & Functions',
    description:
      'Whether it is a family celebration, wedding feast, or large gathering, we supply fresh dairy in the quantity your event calls for.',
  },
] as const;

export const PRODUCTS: Product[] = [
  {
    slug: 'milk',
    name: 'Milk',
    hindiName: 'Fresh Whole Milk',
    category: 'Daily Staples',
    featured: true,
    shortDescription:
      'Pure, fresh dairy milk ready for everyday households, tea counters, and full-scale event catering.',
    fullDescription:
      'Clean, naturally rich milk prepared fresh at Meera Baba Milk Factory. Ideal for morning tea and coffee, cooking, desserts, and large-scale catering requirements for weddings, parties, and family functions.',
    priceLabel: 'Contact for price',
    image: '/src/assets/images/product_fresh_milk_1798299322013.jpg',
    imageAlt: 'Fresh whole milk in a tall glass bottle and tumbler on dark slate against a midnight blue background',
    fallbackMotif: 'milk',
    highlights: [
      'Freshly handled every day',
      'Suitable for boiling, tea, and sweet preparation',
      'Available in small and bulk event quantities',
    ],
    idealFor: ['Daily home use', 'Wedding tea & coffee stalls', 'Halwai & sweet preparation', 'Parties & gatherings'],
  },
  {
    slug: 'mava',
    name: 'Mava',
    hindiName: 'Fresh Khoya',
    category: 'Traditional & Rich',
    featured: true,
    shortDescription:
      'Dense, rich milk solids prepared fresh for mithai, barfi, gulab jamun, and celebratory sweets.',
    fullDescription:
      'Traditional mava (khoya) with an authentic grainy, creamy consistency suited for festive kitchens and professional caterers. Prepared fresh and supplied on time for weddings, family occasions, and sweet-making orders.',
    priceLabel: 'Contact for price',
    image: '/src/assets/images/product_pure_mava_1798299326232.jpg',
    imageAlt: 'Fresh grainy mava khoya inside a dark hammered metal bowl on black slate with a midnight blue backdrop',
    fallbackMotif: 'mava',
    highlights: [
      'Rich, traditional texture for Indian sweets',
      'Prepared fresh to order',
      'Timely supply for wedding sweet counters',
    ],
    idealFor: ['Barfi, peda & gulab jamun', 'Wedding mithai preparation', 'Festive cooking', 'Party dessert menus'],
  },
  {
    slug: 'desi-ghee',
    name: 'Desi Ghee',
    hindiName: 'Clarified Butter',
    category: 'Traditional & Rich',
    featured: true,
    shortDescription:
      'Aromatic, golden clarified butter that brings classic richness to everyday meals and festive feasts.',
    fullDescription:
      'Rich, golden desi ghee made with the experience of nearly 32 years in dairy work. Trusted by households and event hosts for traditional dishes, sweets, dal tadka, and wedding banquets across Bahri and Assandh.',
    priceLabel: 'Contact for price',
    image: '/src/assets/images/product_desi_ghee_1798299326115.jpg',
    imageAlt: 'Golden clarified desi ghee in a clear glass jar with a brass spoon on dark slate stone',
    fallbackMotif: 'ghee',
    highlights: [
      'Rich aroma and golden clarity',
      'Crafted using nearly 32 years of dairy experience',
      'Available for household and bulk function orders',
    ],
    idealFor: ['Traditional meals & rotis', 'Halwa & festive sweets', 'Wedding feast cooking', 'Family functions'],
  },
  {
    slug: 'cream',
    name: 'Cream',
    hindiName: 'Fresh Dairy Cream',
    category: 'Daily Staples',
    featured: false,
    shortDescription:
      'Smooth, velvety fresh cream suited for gravies, desserts, shakes, and party catering kitchens.',
    fullDescription:
      'Thick and glossy dairy cream prepared fresh for smooth texture and dependable kitchen performance. A favorite staple for caterers preparing rich curries, fruit creams, and cold desserts for weddings and celebrations.',
    priceLabel: 'Contact for price',
    image: '/src/assets/images/product_fresh_cream_1798299326490.jpg',
    imageAlt: 'Thick velvety fresh white dairy cream swirled in a matte charcoal ceramic bowl on black slate',
    fallbackMotif: 'cream',
    highlights: [
      'Smooth, thick consistency',
      'Freshly supplied for kitchens and caterers',
      'Ready for savory gravies and sweet bowls',
    ],
    idealFor: ['Rich North Indian gravies', 'Fruit cream & desserts', 'Shakes & beverages', 'Event catering'],
  },
  {
    slug: 'makkhan',
    name: 'Makkhan',
    hindiName: 'White Butter',
    category: 'Traditional & Rich',
    featured: false,
    shortDescription:
      'Soft, freshly churned white butter with a delicate creamy finish for parathas, saag, and spreads.',
    fullDescription:
      'Classic white makkhan churned fresh to preserve its light, cool creaminess. Loved on hot parathas, winter saag, dals, and festive dining tables — supplied fresh for both homes and gatherings.',
    priceLabel: 'Contact for price',
    image: '/src/assets/images/product_white_makkhan_1798299326752.jpg',
    imageAlt: 'Freshly churned white makkhan butter rounded in a dark stoneware bowl with cool droplets on slate',
    fallbackMotif: 'makkhan',
    highlights: [
      'Soft, freshly churned finish',
      'Classic dairy flavor with clean richness',
      'Supplied on time for morning and event menus',
    ],
    idealFor: ['Parathas & traditional breakfasts', 'Sarson ka saag & dal makhani', 'Family celebrations', 'Party dining'],
  },
  {
    slug: 'dahi',
    name: 'Dahi',
    hindiName: 'Fresh Curd',
    category: 'Daily Staples',
    featured: false,
    shortDescription:
      'Cool, thick fresh curd prepared for raita, lassi, kadhi, and complete wedding meal spreads.',
    fullDescription:
      'Smooth, freshly set dahi with balanced body and freshness. Essential for raita, sweet or salted lassi, dahi bhalla, and daily meals — available round the clock for home kitchens and function orders.',
    priceLabel: 'Contact for price',
    imageAlt: 'Freshly set dahi curd in a minimalist midnight-blue studio presentation',
    fallbackMotif: 'dahi',
    highlights: [
      'Freshly set for clean taste and texture',
      'Ideal for raita, lassi, and dahi bhalla',
      'Available in quantities suited to any function',
    ],
    idealFor: ['Raita & buffet accompaniments', 'Fresh lassi counters', 'Dahi bhalla stalls', 'Daily family meals'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'pour',
    title: 'Pure Milk Pour',
    caption: 'Fresh dairy prepared with care and attention to purity.',
    category: 'Studio Feature',
    image: BUSINESS.heroImage,
    imageAlt: BUSINESS.heroImageAlt,
    aspectClass: 'md:col-span-2 aspect-[16/9]',
  },
  {
    id: 'ghee',
    title: 'Golden Desi Ghee',
    caption: 'Rich clarified butter crafted from nearly 32 years of dairy knowledge.',
    category: 'Traditional & Rich',
    image: PRODUCTS[2].image,
    imageAlt: PRODUCTS[2].imageAlt,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'mava',
    title: 'Fresh Mava',
    caption: 'Authentic texture prepared for festive mithai and wedding sweets.',
    category: 'Traditional & Rich',
    image: PRODUCTS[1].image,
    imageAlt: PRODUCTS[1].imageAlt,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'milk',
    title: 'Whole Fresh Milk',
    caption: 'Available 24 hours for households and catering requirements.',
    category: 'Daily Staples',
    image: PRODUCTS[0].image,
    imageAlt: PRODUCTS[0].imageAlt,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'cream',
    title: 'Velvety Cream',
    caption: 'Thick fresh cream ready for curries, fruit cream, and party desserts.',
    category: 'Daily Staples',
    image: PRODUCTS[3].image,
    imageAlt: PRODUCTS[3].imageAlt,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'makkhan',
    title: 'White Makkhan',
    caption: 'Soft, freshly churned butter suited for classic Indian dining.',
    category: 'Traditional & Rich',
    image: PRODUCTS[4].image,
    imageAlt: PRODUCTS[4].imageAlt,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'dahi',
    title: 'Fresh Dahi',
    caption: 'Cool, thick curd set fresh for raita, lassi, and celebration spreads.',
    category: 'Daily Staples',
    imageAlt: PRODUCTS[5].imageAlt,
    fallbackMotif: 'dahi',
    aspectClass: 'md:col-span-2 aspect-[16/9] md:aspect-[21/9]',
  },
];

export function buildWhatsAppLink(phoneUrl: string, productName?: string): string {
  const message = productName
    ? `Hello Meera Baba Milk Factory, I would like to enquire about ${productName} (price and availability).`
    : 'Hello Meera Baba Milk Factory, I would like to enquire about your dairy products.';
  return `${phoneUrl}?text=${encodeURIComponent(message)}`;
}
