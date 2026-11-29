// Seed data observed on the original storefront (public catalogue).
// Prices are in USD; currency conversion lives in currency.js.
// This is sample content written from the analysis, not copied code.

export const CURRENCIES = [
  { code: 'USD', name: 'دولار أمريكي', symbol: '$', rate: 1 },
  { code: 'SAR', name: 'ريال سعودي', symbol: 'ر.س', rate: 3.75 },
  { code: 'AED', name: 'درهم إماراتي', symbol: 'د.إ', rate: 3.67 },
  { code: 'EGP', name: 'جنيه مصري', symbol: 'ج.م', rate: 48.5 },
  { code: 'LYD', name: 'دينار ليبي', symbol: 'د.ل', rate: 4.85 },
];

export const CATEGORIES = [
  { id: 'pubg', name: 'ببجي موبايل', game: 'PUBG Mobile' },
  { id: 'freefire', name: 'فري فاير', game: 'Free Fire' },
  { id: 'valorant', name: 'فالورانت', game: 'Valorant' },
  { id: 'roblox', name: 'روبلوكس', game: 'Roblox' },
  { id: 'playstation', name: 'بلايستيشن', game: 'PlayStation' },
  { id: 'steam', name: 'ستيم', game: 'Steam' },
];

export const PRODUCTS = [
  {
    id: 'pubg-300uc', slug: 'pubg-300uc', game: 'PUBG Mobile',
    title: 'شدات ببجي موبايل UC', variant: '300 UC',
    price: 4.99, oldPrice: 5.99, rating: 4.9, reviews: 12840,
    badge: 'الأكثر مبيعاً', discount: 17, image: null,
  },
  {
    id: 'pubg-600uc', slug: 'pubg-600uc', game: 'PUBG Mobile',
    title: 'شدات ببجي موبايل UC', variant: '600 UC',
    price: 9.49, oldPrice: 11.49, rating: 4.9, reviews: 8210,
    badge: null, discount: 17, image: null,
  },
  {
    id: 'pubg-1500uc', slug: 'pubg-1500uc', game: 'PUBG Mobile',
    title: 'شدات ببجي موبايل UC', variant: '1,500 UC',
    price: 23.99, oldPrice: 28.99, rating: 4.9, reviews: 5340,
    badge: null, discount: 17, image: null,
  },
  {
    id: 'freefire-100', slug: 'freefire-100', game: 'Free Fire',
    title: 'جواهر فري فاير', variant: '100 جوهرة',
    price: 1.99, oldPrice: 2.49, rating: 4.8, reviews: 6420,
    badge: null, discount: 20, image: null,
  },
  {
    id: 'freefire-500', slug: 'freefire-500', game: 'Free Fire',
    title: 'جواهر فري فاير', variant: '500 جوهرة',
    price: 8.99, oldPrice: 10.99, rating: 4.8, reviews: 3910,
    badge: null, discount: 18, image: null,
  },
  {
    id: 'valorant-1000', slug: 'valorant-1000', game: 'Valorant',
    title: 'نقاط فالورانت VP', variant: '1,000 VP',
    price: 9.99, oldPrice: 11.99, rating: 4.7, reviews: 2140,
    badge: null, discount: 17, image: null,
  },
  {
    id: 'roblox-400', slug: 'roblox-400', game: 'Roblox',
    title: 'روبلوكس Robux', variant: '400 Robux',
    price: 4.99, oldPrice: 5.99, rating: 4.8, reviews: 4760,
    badge: null, discount: 17, image: null,
  },
  {
    id: 'ps-10', slug: 'ps-10', game: 'PlayStation',
    title: 'بطاقة بلايستيشن ستور', variant: '$10',
    price: 10.0, oldPrice: 11.0, rating: 4.9, reviews: 3120,
    badge: null, discount: 9, image: null,
  },
  {
    id: 'steam-20', slug: 'steam-20', game: 'Steam',
    title: 'بطاقة ستيم', variant: '$20',
    price: 20.0, oldPrice: 22.0, rating: 4.9, reviews: 2890,
    badge: null, discount: 9, image: null,
  },
];

export const TOURNAMENTS = [
  {
    id: 't1', title: 'بطولة ببجي موبايل الأسبوعية',
    game: 'PUBG Mobile', prize: 500, startsAt: '2026-12-05T18:00:00Z',
    players: 64, joined: 41, status: 'open',
  },
  {
    id: 't2', title: 'بطولة فري فاير الكبرى',
    game: 'Free Fire', prize: 300, startsAt: '2026-12-07T20:00:00Z',
    players: 48, joined: 48, status: 'full',
  },
  {
    id: 't3', title: 'بطولة فالورانت للفرق',
    game: 'Valorant', prize: 1000, startsAt: '2026-12-12T17:00:00Z',
    players: 32, joined: 12, status: 'open',
  },
];

export const GIFT_CARDS = [
  { id: 'gc-ps-25', title: 'بطاقة هدايا بلايستيشن', value: 25, price: 25.0 },
  { id: 'gc-steam-50', title: 'بطاقة هدايا ستيم', value: 50, price: 50.0 },
  { id: 'gc-xbox-25', title: 'بطاقة هدايا إكس بوكس', value: 25, price: 25.0 },
];

export const POSTS = [
  {
    id: 'p1', author: 'أحمد', time: 'قبل ساعتين',
    text: 'من فاز في بطولة البارحة؟ كانت مباراة قوية جداً!',
    likes: 24, comments: 8,
  },
  {
    id: 'p2', author: 'سارة', time: 'قبل 5 ساعات',
    text: 'شحنت شدات ببجي ووصلت خلال دقائق، تجربة ممتازة.',
    likes: 41, comments: 12,
  },
];
