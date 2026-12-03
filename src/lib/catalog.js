const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories = [
  { id: 'all', label: 'الكل' },
  { id: 'games', label: 'شحن الألعاب' },
  { id: 'giftcards', label: 'بطاقات رقمية' },
  { id: 'subscriptions', label: 'اشتراكات' },
];

export const games = [
  {
    slug: 'pubg-mobile',
    title: 'ببجي موبايل',
    titleEn: 'PUBG Mobile',
    category: 'games',
    image: img('photo-1511512578047-dfb367046420'),
    accent: '#B8894A',
    tagline: 'شحن شدات ببجي موبايل فوري برقم الحساب أو الآي دي.',
    tag: 'الأكثر مبيعاً',
    packages: [
      { id: 'uc-60', amount: '60', label: '60 شدة', price: 0.99 },
      { id: 'uc-325', amount: '325', label: '325 شدة', price: 4.99 },
      { id: 'uc-660', amount: '660', label: '660 شدة', price: 9.99, popular: true },
      { id: 'uc-1800', amount: '1,800', label: '1,800 شدة', price: 24.99, oldPrice: 27.99 },
      { id: 'uc-3850', amount: '3,850', label: '3,850 شدة', price: 49.99 },
      { id: 'uc-8100', amount: '8,100', label: '8,100 شدة', price: 99.99 },
    ],
  },
  {
    slug: 'free-fire',
    title: 'فري فاير',
    titleEn: 'Free Fire',
    category: 'games',
    image: img('photo-1552820728-8b83bb6b773f'),
    accent: '#C0573C',
    tagline: 'جواهر فري فاير تُشحن مباشرة إلى آي دي اللاعب.',
    tag: 'توصيل فوري',
    packages: [
      { id: 'ff-100', amount: '100', label: '100 جوهرة', price: 0.99 },
      { id: 'ff-310', amount: '310', label: '310 جوهرة', price: 3.99, popular: true },
      { id: 'ff-520', amount: '520', label: '520 جوهرة', price: 6.99 },
      { id: 'ff-1060', amount: '1060', label: '1060 جوهرة', price: 13.99 },
      { id: 'ff-2180', amount: '2180', label: '2180 جوهرة', price: 27.99 },
    ],
  },
  {
    slug: 'valorant',
    title: 'فالورانت',
    titleEn: 'Valorant',
    category: 'games',
    image: img('photo-1542751371-adc38448a05e'),
    accent: '#C8434E',
    tagline: 'شحن نقاط فالورانت VP لحسابك في المنطقة المحددة.',
    tag: 'لاعبون محترفون',
    packages: [
      { id: 'vp-125', amount: '125', label: '125 VP', price: 1.49 },
      { id: 'ff-420', amount: '420', label: '420 VP', price: 4.99 },
      { id: 'ff-700', amount: '700', label: '700 VP', price: 7.99, popular: true },
      { id: 'ff-1375', amount: '1375', label: '1375 VP', price: 14.99 },
      { id: 'ff-2400', amount: '2400', label: '2400 VP', price: 24.99 },
    ],
  },
  {
    slug: 'roblox',
    title: 'روبلوكس',
    titleEn: 'Roblox',
    category: 'giftcards',
    image: img('photo-1550745165-9bc0b252726f'),
    accent: '#A03A3A',
    tagline: 'بطاقات Robux رقمية تُسلَّم إلى بريدك مباشرة.',
    tag: 'بطاقة رقمية',
    packages: [
      { id: 'rb-400', amount: '400', label: '400 Robux', price: 4.99 },
      { id: 'rb-800', amount: '800', label: '800 Robux', price: 9.99, popular: true },
      { id: 'rb-1700', amount: '1700', label: '1700 Robux', price: 19.99 },
      { id: 'rb-4500', amount: '4500', label: '4500 Robux', price: 49.99 },
    ],
  },
  {
    slug: 'playstation',
    title: 'بلايستيشن',
    titleEn: 'PlayStation',
    category: 'giftcards',
    image: img('photo-1493711662062-fa541adb3fc8'),
    accent: '#3E5C8A',
    tagline: 'بطاقات PlayStation Store لمناطق US وUK وEU.',
    tag: 'متجر رسمي',
    packages: [
      { id: 'ps-10', amount: '10', label: 'بطاقة 10$', price: 10.49 },
      { id: 'ps-25', amount: '25', label: 'بطاقة 25$', price: 25.99, popular: true },
      { id: 'ps-50', amount: '50', label: 'بطاقة 50$', price: 50.99 },
      { id: 'ps-100', amount: '100', label: 'بطاقة 100$', price: 100.99 },
    ],
  },
  {
    slug: 'steam',
    title: 'ستيم',
    titleEn: 'Steam',
    category: 'giftcards',
    image: img('photo-1593305841991-05c297ba4575'),
    accent: '#2B4A6B',
    tagline: 'محفظة Steam لشراء الألعاب والإضافات بلا حدود.',
    tag: 'بطاقة رقمية',
    packages: [
      { id: 'st-5', amount: '5', label: 'محفظة 5$', price: 5.49 },
      { id: 'st-10', amount: '10', label: 'محفظة 10$', price: 10.49, popular: true },
      { id: 'st-20', amount: '20', label: 'محفظة 20$', price: 20.49 },
      { id: 'st-50', amount: '50', label: 'محفظة 50$', price: 50.49 },
    ],
  },
  {
    slug: 'google-play',
    title: 'جوجل بلاي',
    titleEn: 'Google Play',
    category: 'giftcards',
    image: img('photo-1606144042614-b2417e99c4e3'),
    accent: '#4C7A5C',
    tagline: 'بطاقات Google Play للتطبيقات والألعاب والاشتراكات.',
    tag: 'بطاقة رقمية',
    packages: [
      { id: 'gp-10', amount: '10', label: 'بطاقة 10$', price: 10.49 },
      { id: 'gp-25', amount: '25', label: 'بطاقة 25$', price: 25.99, popular: true },
      { id: 'gp-50', amount: '50', label: 'بطاقة 50$', price: 50.99 },
    ],
  },
  {
    slug: 'itunes',
    title: 'آيتونز',
    titleEn: 'iTunes',
    category: 'giftcards',
    image: img('photo-1580327344181-c1163234e5a0'),
    accent: '#7B5C8A',
    tagline: 'بطاقات App Store & iTunes لأي محتوى رقمي.',
    tag: 'بطاقة رقمية',
    packages: [
      { id: 'it-10', amount: '10', label: 'بطاقة 10$', price: 10.49 },
      { id: 'it-25', amount: '25', label: 'بطاقة 25$', price: 25.99, popular: true },
      { id: 'it-50', amount: '50', label: 'بطاقة 50$', price: 50.99 },
    ],
  },
  {
    slug: 'fortnite',
    title: 'فورتنايت',
    titleEn: 'Fortnite',
    category: 'games',
    image: img('photo-1560253023-3ec5d502959f'),
    accent: '#5A6FA8',
    tagline: 'شحن V-Bucks لحساب Epic Games الخاص بك.',
    tag: 'شائع',
    packages: [
      { id: 'fn-1000', amount: '1000', label: '1000 V-Bucks', price: 7.99 },
      { id: 'fn-2800', amount: '2800', label: '2800 V-Bucks', price: 19.99, popular: true },
      { id: 'fn-5000', amount: '5000', label: '5000 V-Bucks', price: 31.99 },
    ],
  },
  {
    slug: 'xbox',
    title: 'إكس بوكس',
    titleEn: 'Xbox',
    category: 'subscriptions',
    image: img('photo-1603481546238-487240415921'),
    accent: '#4C7A3E',
    tagline: 'اشتراكات Game Pass وبطاقات Xbox Live.',
    tag: 'اشتراك',
    packages: [
      { id: 'xb-1', amount: '1', label: 'Game Pass — شهر', price: 11.99 },
      { id: 'xb-3', amount: '3', label: 'Game Pass — 3 أشهر', price: 32.99, popular: true },
      { id: 'xb-12', amount: '12', label: 'Game Pass — سنة', price: 119.99 },
    ],
  },
  {
    slug: 'mobile-legends',
    title: 'موبايل ليجندز',
    titleEn: 'Mobile Legends',
    category: 'games',
    image: img('photo-1611996575749-79a3a250f948'),
    accent: '#3F6E8C',
    tagline: 'شحن الماسات (Diamonds) برقم الحساب والمنطقة.',
    tag: 'شحن فوري',
    packages: [
      { id: 'ml-86', amount: '86', label: '86 ماسة', price: 1.49 },
      { id: 'ml-172', amount: '172', label: '172 ماسة', price: 2.99 },
      { id: 'ml-429', amount: '429', label: '429 ماسة', price: 6.99, popular: true },
      { id: 'ml-878', amount: '878', label: '878 ماسة', price: 13.99 },
    ],
  },
  {
    slug: 'genshin-impact',
    title: 'جينشين إمباكت',
    titleEn: 'Genshin Impact',
    category: 'games',
    image: img('photo-1616588589676-62b3bd4ff6d2'),
    accent: '#6A7F8C',
    tagline: 'شحن Genesis Crystals لحسابك في السيرفر الخاص بك.',
    tag: 'شحن فوري',
    packages: [
      { id: 'gi-60', amount: '60', label: '60 كريستال', price: 0.99 },
      { id: 'gi-330', amount: '330', label: '330 كريستال', price: 4.99 },
      { id: 'gi-1090', amount: '1090', label: '1090 كريستال', price: 14.99, popular: true },
      { id: 'gi-2240', amount: '2240', label: '2240 كريستال', price: 29.99 },
    ],
  },
];

export const featured = [
  { gameSlug: 'pubg-mobile', packageId: 'uc-660' },
  { gameSlug: 'free-fire', packageId: 'ff-520' },
  { gameSlug: 'valorant', packageId: 'ff-700' },
  { gameSlug: 'roblox', packageId: 'rb-1700' },
  { gameSlug: 'playstation', packageId: 'ps-25' },
  { gameSlug: 'genshin-impact', packageId: 'gi-1090' },
];

export const getGame = (slug) => games.find((g) => g.slug === slug);

export const getPackage = (gameSlug, packageId) => {
  const game = getGame(gameSlug);
  if (!game) return null;
  const pkg = game.packages.find((p) => p.id === packageId);
  return pkg ? { game, pkg } : null;
};

export const priceFrom = (game) => Math.min(...game.packages.map((p) => p.price));

export const heroImage = img('photo-1542751110-97427bbecf20', 2000);

export const editorialImage = img('photo-1592155931584-901ac15763e3', 1400);

export const ctaImage = img('photo-1538481199705-c710c4e965fc', 1800);
