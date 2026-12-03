const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories = [
  { id: 'all', label: 'الكل', icon: 'grid' },
  { id: 'games', label: 'شحن الألعاب', icon: 'gamepad' },
  { id: 'giftcards', label: 'البطاقات الرقمية', icon: 'cards' },
  { id: 'subscriptions', label: 'الاشتراكات', icon: 'spark' },
];

export const homeCategories = [
  { id: 'games', label: 'الألعاب', icon: 'gamepad', color: '#8b5cf6', to: '/store?cat=games' },
  { id: 'cards', label: 'البطاقات', icon: 'cards', color: '#2f7bff', to: '/store?cat=giftcards' },
  { id: 'steam', label: 'ستيم', icon: 'steam', color: '#0ea5e9', to: '/store?platform=steam' },
  { id: 'playstation', label: 'بلايستيشن', icon: 'playstation', color: '#2563eb', to: '/store?platform=playstation' },
  { id: 'xbox', label: 'إكس بوكس', icon: 'xbox', color: '#22c55e', to: '/store?platform=xbox' },
];

export const products = [
  {
    slug: 'pubg-mobile',
    title: 'ببجي موبايل',
    titleEn: 'PUBG Mobile',
    category: 'games',
    platform: 'pubg',
    image: img('photo-1542751110-97427bbecf20'),
    accent: '#f5c451',
    rating: 4.8,
    sales: '12.5K',
    badge: 'الأكثر مبيعاً',
    tagline: 'شحن شدات ببجي موبايل فوري برقم الحساب أو الآي دي.',
    unit: 'UC',
    packages: [
      { id: 'uc-60', label: '60 UC', amount: 60, price: 0.99 },
      { id: 'uc-300', label: '300 UC', amount: 300, price: 4.99 },
      { id: 'uc-600', label: '600 UC', amount: 600, price: 8.99, popular: true },
      { id: 'uc-1500', label: '1500 UC', amount: 1500, price: 21.99 },
      { id: 'uc-3000', label: '3000 UC', amount: 3000, price: 42.99 },
      { id: 'uc-6000', label: '6000 UC', amount: 6000, price: 84.99 },
    ],
  },
  {
    slug: 'free-fire',
    title: 'فري فاير',
    titleEn: 'Free Fire',
    category: 'games',
    platform: 'free-fire',
    image: img('photo-1552820728-8b83bb6b773f'),
    accent: '#f97316',
    rating: 4.7,
    sales: '8.2K',
    badge: 'توصيل فوري',
    tagline: 'جواهر فري فاير تُشحن مباشرة إلى آي دي اللاعب.',
    unit: 'جوهرة',
    packages: [
      { id: 'ff-100', label: '100 جوهرة', amount: 100, price: 0.99 },
      { id: 'ff-310', label: '310 جوهرة', amount: 310, price: 3.99, popular: true },
      { id: 'ff-520', label: '520 جوهرة', amount: 520, price: 6.99 },
      { id: 'ff-1060', label: '1060 جوهرة', amount: 1060, price: 13.99 },
      { id: 'ff-2180', label: '2180 جوهرة', amount: 2180, price: 27.99 },
    ],
  },
  {
    slug: 'valorant',
    title: 'فالورانت',
    titleEn: 'Valorant',
    category: 'games',
    platform: 'valorant',
    image: img('photo-1542751371-adc38448a05e'),
    accent: '#ef4444',
    rating: 4.8,
    sales: '6.4K',
    badge: 'لاعبون محترفون',
    tagline: 'شحن نقاط فالورانت VP لحسابك في المنطقة المحددة.',
    unit: 'VP',
    packages: [
      { id: 'vp-125', label: '125 VP', amount: 125, price: 1.49 },
      { id: 'vp-420', label: '420 VP', amount: 420, price: 4.99 },
      { id: 'vp-700', label: '700 VP', amount: 700, price: 7.99, popular: true },
      { id: 'vp-1375', label: '1375 VP', amount: 1375, price: 14.99 },
      { id: 'vp-2400', label: '2400 VP', amount: 2400, price: 24.99 },
    ],
  },
  {
    slug: 'roblox',
    title: 'روبلوكس',
    titleEn: 'Roblox',
    category: 'giftcards',
    platform: 'roblox',
    image: img('photo-1550745165-9bc0b252726f'),
    accent: '#ef4444',
    rating: 4.6,
    sales: '9.1K',
    badge: 'بطاقة رقمية',
    tagline: 'بطاقات Robux رقمية تُسلَّم إلى بريدك مباشرة.',
    unit: 'Robux',
    packages: [
      { id: 'rb-400', label: '400 Robux', amount: 400, price: 4.99 },
      { id: 'rb-800', label: '800 Robux', amount: 800, price: 9.99, popular: true },
      { id: 'rb-1700', label: '1700 Robux', amount: 1700, price: 19.99 },
      { id: 'rb-4500', label: '4500 Robux', amount: 4500, price: 49.99 },
    ],
  },
  {
    slug: 'playstation',
    title: 'بلايستيشن',
    titleEn: 'PlayStation',
    category: 'giftcards',
    platform: 'playstation',
    image: img('photo-1493711662062-fa541adb3fc8'),
    accent: '#2563eb',
    rating: 4.9,
    sales: '15.3K',
    badge: 'متجر رسمي',
    tagline: 'بطاقات PlayStation Store لمناطق US وUK وEU.',
    unit: 'بطاقة',
    packages: [
      { id: 'ps-10', label: 'بطاقة 10$', amount: 10, price: 10.49 },
      { id: 'ps-25', label: 'بطاقة 25$', amount: 25, price: 25.99, popular: true },
      { id: 'ps-50', label: 'بطاقة 50$', amount: 50, price: 50.99 },
      { id: 'ps-100', label: 'بطاقة 100$', amount: 100, price: 100.99 },
    ],
  },
  {
    slug: 'steam',
    title: 'ستيم',
    titleEn: 'Steam',
    category: 'giftcards',
    platform: 'steam',
    image: img('photo-1593305841991-05c297ba4575'),
    accent: '#0ea5e9',
    rating: 4.9,
    sales: '21.7K',
    badge: 'بطاقة رقمية',
    tagline: 'محفظة Steam لشراء الألعاب والإضافات بلا حدود.',
    unit: 'بطاقة',
    packages: [
      { id: 'st-5', label: 'محفظة 5$', amount: 5, price: 5.49 },
      { id: 'st-10', label: 'محفظة 10$', amount: 10, price: 10.49, popular: true },
      { id: 'st-20', label: 'محفظة 20$', amount: 20, price: 20.49 },
      { id: 'st-50', label: 'محفظة 50$', amount: 50, price: 50.49 },
    ],
  },
  {
    slug: 'google-play',
    title: 'جوجل بلاي',
    titleEn: 'Google Play',
    category: 'giftcards',
    platform: 'google-play',
    image: img('photo-1606144042614-b2417e99c4e3'),
    accent: '#f59e0b',
    rating: 4.8,
    sales: '11.9K',
    badge: 'بطاقة رقمية',
    tagline: 'بطاقات Google Play للتطبيقات والألعاب والاشتراكات.',
    unit: 'بطاقة',
    packages: [
      { id: 'gp-10', label: 'بطاقة 10$', amount: 10, price: 10.49 },
      { id: 'gp-25', label: 'بطاقة 25$', amount: 25, price: 25.99, popular: true },
      { id: 'gp-50', label: 'بطاقة 50$', amount: 50, price: 50.99 },
    ],
  },
  {
    slug: 'itunes',
    title: 'آيتونز',
    titleEn: 'iTunes',
    category: 'giftcards',
    platform: 'apple',
    image: img('photo-1580327344181-c1163234e5a0'),
    accent: '#8b5cf6',
    rating: 4.7,
    sales: '5.6K',
    badge: 'بطاقة رقمية',
    tagline: 'بطاقات App Store & iTunes لأي محتوى رقمي.',
    unit: 'بطاقة',
    packages: [
      { id: 'it-10', label: 'بطاقة 10$', amount: 10, price: 10.49 },
      { id: 'it-25', label: 'بطاقة 25$', amount: 25, price: 25.99, popular: true },
      { id: 'it-50', label: 'بطاقة 50$', amount: 50, price: 50.99 },
    ],
  },
  {
    slug: 'fortnite',
    title: 'فورتنايت',
    titleEn: 'Fortnite',
    category: 'games',
    platform: 'fortnite',
    image: img('photo-1560253023-3ec5d502959f'),
    accent: '#8b5cf6',
    rating: 4.7,
    sales: '7.8K',
    badge: 'شائع',
    tagline: 'شحن V-Bucks لحساب Epic Games الخاص بك.',
    unit: 'V-Bucks',
    packages: [
      { id: 'fn-1000', label: '1000 V-Bucks', amount: 1000, price: 7.99 },
      { id: 'fn-2800', label: '2800 V-Bucks', amount: 2800, price: 19.99, popular: true },
      { id: 'fn-5000', label: '5000 V-Bucks', amount: 5000, price: 31.99 },
    ],
  },
  {
    slug: 'xbox',
    title: 'إكس بوكس',
    titleEn: 'Xbox',
    category: 'subscriptions',
    platform: 'xbox',
    image: img('photo-1603481546238-487240415921'),
    accent: '#22c55e',
    rating: 4.8,
    sales: '4.2K',
    badge: 'اشتراك',
    tagline: 'اشتراكات Game Pass وبطاقات Xbox Live.',
    unit: 'اشتراك',
    packages: [
      { id: 'xb-1', label: 'Game Pass — شهر', amount: 1, price: 11.99 },
      { id: 'xb-3', label: 'Game Pass — 3 أشهر', amount: 3, price: 32.99, popular: true },
      { id: 'xb-12', label: 'Game Pass — سنة', amount: 12, price: 119.99 },
    ],
  },
  {
    slug: 'mobile-legends',
    title: 'موبايل ليجندز',
    titleEn: 'Mobile Legends',
    category: 'games',
    platform: 'mobile-legends',
    image: img('photo-1611996575749-79a3a250f948'),
    accent: '#3b82f6',
    rating: 4.6,
    sales: '3.9K',
    badge: 'شحن فوري',
    tagline: 'شحن الماسات (Diamonds) برقم الحساب والمنطقة.',
    unit: 'ماسة',
    packages: [
      { id: 'ml-86', label: '86 ماسة', amount: 86, price: 1.49 },
      { id: 'ml-172', label: '172 ماسة', amount: 172, price: 2.99 },
      { id: 'ml-429', label: '429 ماسة', amount: 429, price: 6.99, popular: true },
      { id: 'ml-878', label: '878 ماسة', amount: 878, price: 13.99 },
    ],
  },
  {
    slug: 'genshin-impact',
    title: 'جينشين إمباكت',
    titleEn: 'Genshin Impact',
    category: 'games',
    platform: 'genshin',
    image: img('photo-1616588589676-62b3bd4ff6d2'),
    accent: '#22d3ee',
    rating: 4.8,
    sales: '6.1K',
    badge: 'شحن فوري',
    tagline: 'شحن Genesis Crystals لحسابك في السيرفر الخاص بك.',
    unit: 'كريستال',
    packages: [
      { id: 'gi-60', label: '60 كريستال', amount: 60, price: 0.99 },
      { id: 'gi-330', label: '330 كريستال', amount: 330, price: 4.99 },
      { id: 'gi-1090', label: '1090 كريستال', amount: 1090, price: 14.99, popular: true },
      { id: 'gi-2240', label: '2240 كريستال', amount: 2240, price: 29.99 },
    ],
  },
];

export const games = products;

export const featuredSlugs = ['pubg-mobile', 'free-fire', 'valorant', 'roblox'];

export const getProduct = (slug) => products.find((p) => p.slug === slug);

export const getPackage = (gameSlug, packageId) => {
  const game = getProduct(gameSlug);
  if (!game) return null;
  const pkg = game.packages.find((p) => p.id === packageId);
  return pkg ? { game, pkg } : null;
};

export const priceFrom = (game) => Math.min(...game.packages.map((p) => p.price));

export const platforms = [
  { id: 'steam', label: 'Steam', short: 'S', color: '#0ea5e9' },
  { id: 'playstation', label: 'PlayStation', short: 'PS', color: '#2563eb' },
  { id: 'xbox', label: 'Xbox', short: 'X', color: '#22c55e' },
  { id: 'google-play', label: 'Google Play', short: '▶', color: '#f59e0b' },
  { id: 'apple', label: 'Apple', short: '', color: '#e2e8f0' },
  { id: 'roblox', label: 'Roblox', short: 'R', color: '#ef4444' },
  { id: 'pubg', label: 'PUBG', short: 'P', color: '#f5c451' },
];

export const heroImage = img('photo-1542751110-97427bbecf20', 1800);
export const giftImage = img('photo-1606144042614-b2417e99c4e3', 1400);

export const topPlayers = [
  { rank: 1, name: 'TarekGamer', score: '18,420', color: '#f5c451' },
  { rank: 2, name: 'ShadowX', score: '16,980', color: '#94a3b8' },
  { rank: 3, name: 'NovaKing', score: '15,210', color: '#d97706' },
  { rank: 4, name: 'LionHeart', score: '13,760', color: '#8b5cf6' },
];

export const tournaments = [
  {
    id: 't1',
    title: 'بطولة ببجي موبايل',
    game: 'PUBG Mobile',
    prize: '5,000 $',
    date: '12 ديسمبر',
    slots: '58/100',
    status: 'التسجيل مفتوح',
    image: img('photo-1542751110-97427bbecf20', 800),
  },
  {
    id: 't2',
    title: 'بطولة فري فاير',
    game: 'Free Fire',
    prize: '2,500 $',
    date: '18 ديسمبر',
    slots: '72/100',
    status: 'التسجيل مفتوح',
    image: img('photo-1552820728-8b83bb6b773f', 800),
  },
  {
    id: 't3',
    title: 'دوري فالورانت',
    game: 'Valorant',
    prize: '3,000 $',
    date: '25 ديسمبر',
    slots: '24/64',
    status: 'قريباً',
    image: img('photo-1542751371-adc38448a05e', 800),
  },
];

export const seedTransactions = [
  {
    id: 'tx-1',
    type: 'purchase',
    title: 'شراء منتج',
    sub: 'PUBG Mobile UC',
    amount: -9.99,
    method: 'محفظة SOLO',
    date: '2026-11-28T18:20:00Z',
    status: 'مكتمل',
  },
  {
    id: 'tx-2',
    type: 'deposit',
    title: 'شحن رصيد',
    sub: 'بطاقة بنكية',
    amount: 25,
    method: 'Visa •• 4242',
    date: '2026-11-25T11:05:00Z',
    status: 'مكتمل',
  },
  {
    id: 'tx-3',
    type: 'withdraw',
    title: 'سحب رصيد',
    sub: 'نفس وسيلة الشحن',
    amount: -10,
    method: 'Visa •• 4242',
    date: '2026-11-20T09:40:00Z',
    status: 'مكتمل',
  },
];

export const notifications = [
  { id: 'n1', title: 'تم تسليم طلبك بنجاح', body: '600 UC — ببجي موبايل', time: 'قبل 5 دقائق', unread: true },
  { id: 'n2', title: 'عرض جديد بخصم 15%', body: 'على بطاقات ستيم حتى نهاية الأسبوع', time: 'قبل ساعة', unread: true },
  { id: 'n3', title: 'تم شحن محفظتك', body: 'أضيف 25$ إلى رصيدك', time: 'أمس', unread: false },
];

export const devices = [
  {
    id: 'd1',
    current: true,
    name: 'POCO X7 Pro',
    type: 'phone',
    os: 'Android 16 · Chrome 141',
    ip: '38.252.38.249',
    location: 'طرابلس - ليبيا',
    isp: 'Libyana',
    firstLogin: '01 ديسمبر 2026',
    lastUse: 'الآن',
    expires: '01 مارس 2027',
  },
  {
    id: 'd2',
    current: false,
    name: 'Windows PC',
    type: 'desktop',
    os: 'Windows 11 · Chrome 141',
    ip: '41.71.112.88',
    location: 'القاهرة - مصر',
    isp: 'Vodafone',
    firstLogin: '12 نوفمبر 2026',
    lastUse: 'منذ 12 يوماً',
    expires: '12 فبراير 2027',
  },
];

export const communityStats = [
  { label: 'عدد المستخدمين', value: '128K', icon: 'users', color: '#2f7bff' },
  { label: 'عدد الطلبات', value: '42.6K', icon: 'box', color: '#8b5cf6' },
  { label: 'الألعاب المتاحة', value: '320+', icon: 'gamepad', color: '#22d3ee' },
  { label: 'تقييم المتجر', value: '4.9', icon: 'star', color: '#f5c451' },
];

export const merchantOrders = [
  { id: 'SOLO-884210', customer: 'TarekGamer', product: 'PUBG Mobile UC', amount: 42.99, status: 'مكتمل' },
  { id: 'SOLO-884198', customer: 'ShadowX', product: 'Steam Wallet 20$', amount: 20.49, status: 'قيد التنفيذ' },
  { id: 'SOLO-884173', customer: 'NovaKing', product: 'Free Fire 520', amount: 6.99, status: 'مكتمل' },
  { id: 'SOLO-884150', customer: 'LionHeart', product: 'PlayStation 25$', amount: 25.99, status: 'ملغي' },
];

export const adminOrders = [
  { id: 'SOLO-884210', user: 'TarekGamer', amount: 42.99, status: 'مكتمل', date: 'اليوم 14:22' },
  { id: 'SOLO-884198', user: 'ShadowX', amount: 20.49, status: 'قيد التنفيذ', date: 'اليوم 13:05' },
  { id: 'SOLO-884173', user: 'NovaKing', amount: 6.99, status: 'مكتمل', date: 'اليوم 11:40' },
  { id: 'SOLO-884150', user: 'LionHeart', amount: 25.99, status: 'ملغي', date: 'أمس 22:10' },
];

export const faqs = [
  {
    q: 'كم يستغرق تسليم الطلب؟',
    a: 'معظم الطلبات تُسلَّم خلال دقيقة إلى خمس دقائق بعد تأكيد الدفع. بعض بطاقات المتاجر قد تحتاج حتى 30 دقيقة.',
  },
  {
    q: 'هل أحتاج إلى كلمة مرور الحساب؟',
    a: 'لا. لشحن شدات ببجي أو جواهر فري فاير نحتاج فقط رقم الآي دي (ID) الخاص باللاعب.',
  },
  {
    q: 'ما طرق الدفع المتاحة؟',
    a: 'بطاقات Visa وMastercard، محفظة SOLO، بطاقات Google Play وSteam، والتحويل المحلي.',
  },
  {
    q: 'هل يمكنني استرجاع المبلغ؟',
    a: 'المنتجات الرقمية غير قابلة للاسترجاع بعد التسليم، لكننا نعالج أي مشكلة في الطلب خلال 24 ساعة.',
  },
];

export const giftCardCode = 'SOLO-7F9K-2Q4M-8D6P';

export const giftCardTiers = [10, 25, 50, 100];

export const serviceFeatures = [
  { label: 'دفع آمن', icon: 'shield' },
  { label: 'تسليم فوري', icon: 'zap' },
  { label: 'دعم متواصل', icon: 'headset' },
  { label: 'جميع الدول', icon: 'globe' },
  { label: 'أسعار مميزة', icon: 'tag' },
];
