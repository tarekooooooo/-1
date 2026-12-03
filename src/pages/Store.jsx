import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, products } from '../lib/catalog';
import ProductCard from '../components/home/ProductCard';
import Icon from '../components/ui/Icon';

export default function Store() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || 'all';
  const platform = params.get('platform') || '';
  const q = params.get('q') || '';
  const offers = params.get('filter') === 'offers';

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    if (key === 'cat') next.delete('platform');
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    let list = products;
    if (cat !== 'all') list = list.filter((p) => p.category === cat);
    if (platform) list = list.filter((p) => p.platform === platform);
    if (offers) list = list.filter((p) => p.badge === 'الأكثر مبيعاً' || p.packages.some((x) => x.popular));
    if (q.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter((p) => `${p.title} ${p.titleEn}`.toLowerCase().includes(needle));
    }
    return list;
  }, [cat, platform, q, offers]);

  const activePlatform = platform
    ? products.find((p) => p.platform === platform)?.title
    : '';

  return (
    <div className="container-x space-y-6 py-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">SOLO Store</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
            {offers ? 'العروض المميزة' : activePlatform ? `منتجات ${activePlatform}` : 'كل المنتجات'}
          </h1>
          <p className="mt-1 text-xs text-muted">{filtered.length} منتج متاح · تسليم فوري بعد الدفع</p>
        </div>
        {q && (
          <span className="chip chip-active">
            نتائج البحث: {q}
            <button type="button" onClick={() => setParam('q', '')} aria-label="مسح البحث">
              <Icon name="close" size={13} />
            </button>
          </span>
        )}
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setParam('cat', category.id)}
            className={`chip shrink-0 ${cat === category.id && !platform ? 'chip-active' : ''}`}
          >
            <Icon name={category.icon} size={14} />
            {category.label}
          </button>
        ))}
        <span className="mx-1 w-px shrink-0 bg-line/70" />
        {[
          { id: 'steam', label: 'ستيم' },
          { id: 'playstation', label: 'بلايستيشن' },
          { id: 'xbox', label: 'إكس بوكس' },
          { id: 'google-play', label: 'جوجل بلاي' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setParam('platform', platform === item.id ? '' : item.id)}
            className={`chip shrink-0 ${platform === item.id ? 'chip-active' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-panel2 text-muted">
            <Icon name="search" size={26} />
          </span>
          <p className="text-sm font-bold">لا توجد منتجات مطابقة</p>
          <p className="text-xs text-muted">جرّب فئة أخرى أو ابحث باسم اللعبة.</p>
          <button type="button" onClick={() => setParams({}, { replace: true })} className="btn-ghost mt-2">
            إعادة ضبط الفلاتر
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
