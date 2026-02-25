// IMPORTANT: This file now contains translation keys instead of display text.
// The actual text is managed in src/i18n/locales/*.json
// Use the `useTranslatedProducts` hook to get display-ready product data.

export interface ProductSize {
  label: string; // Keep label as is, it's not language-dependent in this structure
  price: number;
  pricePerLiter: number;
}

export interface FlavorProfile {
  intensity: number;
  fruitiness: number;
  spiciness: number;
  bitterness: number;
  notes: string; // This will be a translation key, e.g., 'products.aura.flavorNotes'
}

export interface Product {
  id: string;
  name: string; // Translation key
  subtitle?: string; // Translation key
  category: 'olive-oil' | 'vinegar' | 'wine' | 'spirit';
  image?: string;
  sizes?: ProductSize[];
  price?: number;
  volume?: string;
  pricePerLiter?: number;
  description: string; // Translation key
  shortDescription: string; // Translation key
  origin: string; // Translation key
  alcohol?: string;
  pairings?: string; // Translation key
  servingTip?: string; // Translation key
  flavor?: FlavorProfile;
  badges?: string[]; // These can be translation keys
  isBestseller?: boolean;
  grape?: string; // Translation key
  year?: string;
  wineType?: string; // Translation key
  ingredients?: string; // Translation key
  discountPrice?: number;
  discountNote?: string; // Translation key
}

export const oliveOils: Product[] = [
  {
    id: 'aura',
    name: 'products.aura.name',
    subtitle: 'products.aura.subtitle',
    category: 'olive-oil',
    image: '/images/products/aura.jpg',
    sizes: [
      { label: '500 ml', price: 12, pricePerLiter: 24 },
      { label: '750 ml', price: 17, pricePerLiter: 22.67 },
      { label: '5 L Kanister', price: 85, pricePerLiter: 17 },
    ],
    description: 'products.aura.description',
    shortDescription: 'products.aura.shortDescription',
    origin: 'products.aura.origin',
    pairings: 'products.aura.pairings',
    flavor: { intensity: 4, fruitiness: 4, spiciness: 3, bitterness: 2, notes: 'products.aura.flavorNotes' },
    badges: ['products.aura.badges.0', 'products.aura.badges.1', 'products.aura.badges.2'],
    isBestseller: true,
  },
  {
    id: 'vela',
    name: 'products.vela.name',
    subtitle: 'products.vela.subtitle',
    category: 'olive-oil',
    image: '/images/products/aura.jpg',
    sizes: [
        { label: '500 ml', price: 12, pricePerLiter: 24 },
        { label: '750 ml', price: 17, pricePerLiter: 22.67 },
        { label: '5 L Kanister', price: 85, pricePerLiter: 17 },
    ],
    description: 'products.vela.description',
    shortDescription: 'products.vela.shortDescription',
    origin: 'products.vela.origin',
    pairings: 'products.vela.pairings',
    flavor: { intensity: 2, fruitiness: 3, spiciness: 1, bitterness: 1, notes: 'products.vela.flavorNotes' },
    badges: ['products.vela.badges.0', 'products.vela.badges.1', 'products.vela.badges.2'],
    isBestseller: true,
  },
  {
    id: 'olio-limone',
    name: 'products.olio-limone.name',
    subtitle: 'products.olio-limone.subtitle',
    category: 'olive-oil',
    image: '/images/products/olio-limone.jpg',
    price: 10,
    volume: '250 ml',
    pricePerLiter: 40,
    description: 'products.olio-limone.description',
    shortDescription: 'products.olio-limone.shortDescription',
    origin: 'products.olio-limone.origin',
    ingredients: 'products.olio-limone.ingredients',
    pairings: 'products.olio-limone.pairings',
    badges: ['products.olio-limone.badges.0'],
  },
];

export const vinegars: Product[] = [
  {
    id: 'balsamico-premium',
    name: 'products.balsamico-premium.name',
    subtitle: 'products.balsamico-premium.subtitle',
    category: 'vinegar',
    image: '/images/products/balsamico-premium.jpg',
    price: 10,
    volume: '250 ml',
    pricePerLiter: 40,
    description: 'products.balsamico-premium.description',
    shortDescription: 'products.balsamico-premium.shortDescription',
    origin: 'products.balsamico-premium.origin',
    ingredients: 'products.balsamico-premium.ingredients',
    pairings: 'products.balsamico-premium.pairings',
    badges: ['products.balsamico-premium.badges.0', 'products.balsamico-premium.badges.1'],
    isBestseller: true,
  },
  {
    id: 'balsamico-baladoro',
    name: 'products.balsamico-baladoro.name',
    subtitle: 'products.balsamico-baladoro.subtitle',
    category: 'vinegar',
    image: '/images/products/balsamico-premium.jpg',
    price: 8,
    volume: '250 ml',
    pricePerLiter: 32,
    description: 'products.balsamico-baladoro.description',
    shortDescription: 'products.balsamico-baladoro.shortDescription',
    origin: 'products.balsamico-baladoro.origin',
    pairings: 'products.balsamico-baladoro.pairings',
    badges: ['products.balsamico-baladoro.badges.0'],
  },
  {
    id: 'zitrusessig',
    name: 'products.zitrusessig.name',
    subtitle: 'products.zitrusessig.subtitle',
    category: 'vinegar',
    image: '/images/products/zitrusessig.jpg',
    sizes: [
      { label: '200 ml', price: 8.50, pricePerLiter: 42.50 },
      { label: '500 ml', price: 12.50, pricePerLiter: 25 },
    ],
    description: 'products.zitrusessig.description',
    shortDescription: 'products.zitrusessig.shortDescription',
    origin: 'products.zitrusessig.origin',
    pairings: 'products.zitrusessig.pairings',
    badges: ['products.zitrusessig.badges.0'],
  },
];

export const wines: Product[] = [
  {
    id: 'amarone',
    name: 'products.amarone.name',
    category: 'wine',
    price: 33,
    volume: '0,75 l',
    description: 'products.amarone.description',
    shortDescription: 'products.amarone.shortDescription',
    origin: 'products.amarone.origin',
    grape: 'products.amarone.grape',
    year: '2021',
    wineType: 'products.amarone.wineType',
    alcohol: '15% vol.',
    pairings: 'products.amarone.pairings',
    servingTip: 'products.amarone.servingTip',
    isBestseller: true,
  },
  {
    id: 'lugana',
    name: 'products.lugana.name',
    category: 'wine',
    price: 12,
    volume: '0,75 l',
    description: 'products.lugana.description',
    shortDescription: 'products.lugana.shortDescription',
    origin: 'products.lugana.origin',
    grape: 'products.lugana.grape',
    year: '2024',
    wineType: 'products.lugana.wineType',
    alcohol: '12,5% vol.',
    pairings: 'products.lugana.pairings',
    servingTip: 'products.lugana.servingTip',
  },
  {
    id: 'pinot-grigio',
    name: 'products.pinot-grigio.name',
    category: 'wine',
    price: 9,
    volume: '0,75 l',
    description: 'products.pinot-grigio.description',
    shortDescription: 'products.pinot-grigio.shortDescription',
    origin: 'products.pinot-grigio.origin',
    grape: 'products.pinot-grigio.grape',
    year: '2025',
    wineType: 'products.pinot-grigio.wineType',
    alcohol: '12,5% vol.',
    pairings: 'products.pinot-grigio.pairings',
    servingTip: 'products.pinot-grigio.servingTip',
  },
  {
    id: 'rosso-superiore',
    name: 'products.rosso-superiore.name',
    category: 'wine',
    price: 15,
    volume: '0,75 l',
    description: 'products.rosso-superiore.description',
    shortDescription: 'products.rosso-superiore.shortDescription',
    origin: 'products.rosso-superiore.origin',
    year: '2023',
    wineType: 'products.rosso-superiore.wineType',
    alcohol: '13,5% vol.',
    pairings: 'products.rosso-superiore.pairings',
    servingTip: 'products.rosso-superiore.servingTip',
  },
  {
    id: 'chiaretto',
    name: 'products.chiaretto.name',
    subtitle: 'products.chiaretto.subtitle',
    category: 'wine',
    price: 15,
    volume: '0,75 l',
    discountPrice: 13.50,
    discountNote: 'products.chiaretto.discountNote',
    description: 'products.chiaretto.description',
    shortDescription: 'products.chiaretto.shortDescription',
    origin: 'products.chiaretto.origin',
    grape: 'products.chiaretto.grape',
    year: '2025',
    wineType: 'products.chiaretto.wineType',
    alcohol: '13% vol.',
    pairings: 'products.chiaretto.pairings',
    servingTip: 'products.chiaretto.servingTip',
  },
];

export const spirits: Product[] = [
  {
    id: 'grappa',
    name: 'products.grappa.name',
    category: 'spirit',
    price: 20,
    volume: '500 ml',
    pricePerLiter: 40,
    description: 'products.grappa.description',
    shortDescription: 'products.grappa.shortDescription',
    origin: 'products.grappa.origin',
    alcohol: '42% vol.',
    servingTip: 'products.grappa.servingTip',
  },
  {
    id: 'gin-bluedream',
    name: 'products.gin-bluedream.name',
    subtitle: 'products.gin-bluedream.subtitle',
    category: 'spirit',
    price: 30,
    volume: '500 ml',
    pricePerLiter: 60,
    description: 'products.gin-bluedream.description',
    shortDescription: 'products.gin-bluedream.shortDescription',
    origin: 'products.gin-bluedream.origin',
    alcohol: '40% vol.',
    servingTip: 'products.gin-bluedream.servingTip',
    isBestseller: true,
  },
  {
    id: 'limoncello',
    name: 'products.limoncello.name',
    category: 'spirit',
    price: 15,
    volume: '700 ml',
    pricePerLiter: 21.49,
    description: 'products.limoncello.description',
    shortDescription: 'products.limoncello.shortDescription',
    origin: 'products.limoncello.origin',
    alcohol: '33% vol.',
    servingTip: 'products.limoncello.servingTip',
    isBestseller: true,
  },
  {
    id: 'creme-caffe',
    name: 'products.creme-caffe.name',
    subtitle: 'products.creme-caffe.subtitle',
    category: 'spirit',
    price: 12.50,
    volume: '500 ml',
    pricePerLiter: 25,
    description: 'products.creme-caffe.description',
    shortDescription: 'products.creme-caffe.shortDescription',
    origin: 'products.creme-caffe.origin',
    alcohol: '17% vol.',
    servingTip: 'products.creme-caffe.servingTip',
  },
  {
    id: 'arancia-cannella',
    name: 'products.arancia-cannella.name',
    subtitle: 'products.arancia-cannella.subtitle',
    category: 'spirit',
    price: 8.50,
    volume: '200 ml',
    pricePerLiter: 42.50,
    description: 'products.arancia-cannella.description',
    shortDescription: 'products.arancia-cannella.shortDescription',
    origin: 'products.arancia-cannella.origin',
    alcohol: '25% vol.',
  },
  {
    id: 'amaro',
    name: 'products.amaro.name',
    subtitle: 'products.amaro.subtitle',
    category: 'spirit',
    price: 19,
    volume: '700 ml',
    pricePerLiter: 27.14,
    description: 'products.amaro.description',
    shortDescription: 'products.amaro.shortDescription',
    origin: 'products.amaro.origin',
    alcohol: '30% vol.',
  },
  {
    id: 'liquirizia',
    name: 'products.liquirizia.name',
    subtitle: 'products.liquirizia.subtitle',
    category: 'spirit',
    price: 13,
    volume: '500 ml',
    pricePerLiter: 26,
    description: 'products.liquirizia.description',
    shortDescription: 'products.liquirizia.shortDescription',
    origin: 'products.liquirizia.origin',
    alcohol: '25% vol.',
    servingTip: 'products.liquirizia.servingTip',
  },
  {
    id: 'rosenlikoer',
    name: 'products.rosenlikoer.name',
    subtitle: 'products.rosenlikoer.subtitle',
    category: 'spirit',
    price: 13,
    volume: '500 ml',
    pricePerLiter: 26,
    description: 'products.rosenlikoer.description',
    shortDescription: 'products.rosenlikoer.shortDescription',
    origin: 'products.rosenlikoer.origin',
    alcohol: '25% vol.',
  },
  {
    id: 'johannisbrot',
    name: 'products.johannisbrot.name',
    subtitle: 'products.johannisbrot.subtitle',
    category: 'spirit',
    price: 17,
    volume: '500 ml',
    pricePerLiter: 34,
    description: 'products.johannisbrot.description',
    shortDescription: 'products.johannisbrot.shortDescription',
    origin: 'products.johannisbrot.origin',
    alcohol: '25% vol.',
  },
];

export interface GiftSet {
  id: string;
  name: string; // Translation key
  subtitle: string; // Translation key
  products: string[];
  price: number;
  occasions: string[]; // These can be translation keys
}

export const giftSets: GiftSet[] = [
  {
    id: 'olivenoel-duo',
    name: 'giftsets.olivenoel-duo.name',
    subtitle: 'giftsets.olivenoel-duo.subtitle',
    products: ['aura', 'vela'],
    price: 22,
    occasions: ['giftsets.olivenoel-duo.occasions.0', 'giftsets.olivenoel-duo.occasions.1', 'giftsets.olivenoel-duo.occasions.2'],
  },
  {
    id: 'mediterrane-genussbox',
    name: 'giftsets.mediterrane-genussbox.name',
    subtitle: 'giftsets.mediterrane-genussbox.subtitle',
    products: ['aura', 'balsamico-premium', 'zitrusessig'],
    price: 29,
    occasions: ['giftsets.mediterrane-genussbox.occasions.0', 'giftsets.mediterrane-genussbox.occasions.1', 'giftsets.mediterrane-genussbox.occasions.2'],
  },
  {
    id: 'dolce-vita',
    name: 'giftsets.dolce-vita.name',
    subtitle: 'giftsets.dolce-vita.subtitle',
    products: ['limoncello', 'creme-caffe', 'arancia-cannella'],
    price: 34,
    occasions: ['giftsets.dolce-vita.occasions.0', 'giftsets.dolce-vita.occasions.1', 'giftsets.dolce-vita.occasions.2'],
  },
  {
    id: 'italienischer-abend',
    name: 'giftsets.italienischer-abend.name',
    subtitle: 'giftsets.italienischer-abend.subtitle',
    products: ['lugana', 'vela', 'balsamico-premium'],
    price: 32,
    occasions: ['giftsets.italienischer-abend.occasions.0', 'giftsets.italienischer-abend.occasions.1', 'giftsets.italienischer-abend.occasions.2'],
  },
  {
    id: 'grande-selezione',
    name: 'giftsets.grande-selezione.name',
    subtitle: 'giftsets.grande-selezione.subtitle',
    products: ['aura', 'vela', 'balsamico-premium', 'limoncello', 'amarone'],
    price: 85,
    occasions: ['giftsets.grande-selezione.occasions.0', 'giftsets.grande-selezione.occasions.1', 'giftsets.grande-selezione.occasions.2'],
  },
];

export const allProducts: Product[] = [...oliveOils, ...vinegars, ...wines, ...spirits];

export const bestsellers = allProducts.filter(p => p.isBestseller);

// These functions remain, but the calling components will need to handle translation
export const getProductPrice = (product: Product): string => {
  if (product.sizes && product.sizes.length > 0) {
    // The prefix "ab" should be translated in the component.
    return `ab ${product.sizes[0].price.toFixed(2).replace('.', ',')} €`;
  }
  return `${(product.price ?? 0).toFixed(2).replace('.', ',')} €`;
};

export const formatPrice = (price: number): string => {
  return price.toFixed(2).replace('.', ',') + ' €';
};