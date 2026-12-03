import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, games, priceFrom } from '../lib/catalog';
import GameCard from '../components/GameCard';
import Reveal from '../components/Reveal';

const sorts = [
  { id: 'featured', label: 'الأكثر رواجاً' },
  { id: 'price-asc', label: 'السعر: من الأقل' },
  { id: 'price-desc', label: 'السعر: من الأعلى' },
  { id: 'name', label: 'الاسم أبجدياً' },
];

export default function Store() {
  const [params, setParams] = useSearchParams();
  const active = params.get('category') || 'all';
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = games.filter((game) => {
      const matchesCategory = active === 'all' || game.category === active;
      const matchesQuery =
        !term ||
        game.title.toLowerCase().includes(term) ||
        game.titleEn.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });

    if (sort === 'price-asc') return [...list].sort((a, b) => priceFrom(a) - priceFrom(b));
    if (sort === 'price-desc') return [...list].sort((a, b) => priceFrom(b) - priceFrom(a));
    if (sort === 'name') return [...list].sort((a, b) => a.title.localeCompare(b.title, 'ar'));
    return list;
  }, [active, query, sort]);

  return (
    <div className="pt-[76px]">
      <section className="border-b border-basalt/10 bg-sand">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow">المتجر</p>
          <h1 className="mt-3 font-display text-4xl font-semibold md:text-6xl">كل ما تحتاجه</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-basalt/60">
            ألعاب، بطاقات رقمية واشتراكات — مختارة بعناية، بأسعار واضحة وتسليم فوري.
          </p>
        </div>
      </section>

      <div className="container-x py-10">
        <div className="flex flex-col gap-5 border-b border-basalt/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setParams(category.id === 'all' ? {} : { category: category.id })}
                className={`shrink-0 border px-5 py-2.5 text-xs font-bold tracking-wide transition-colors duration-300 ${
                  active === category.id
                    ? 'border-basalt bg-basalt text-alabaster'
                    : 'border-basalt/15 text-basalt/65 hover:border-basalt/40'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث عن لعبة أو بطاقة…"
              className="field sm:w-64"
              aria-label="بحث"
            />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="field sm:w-48"
              aria-label="ترتيب"
            >
              {sorts.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs text-basalt/45">
          <span>{filtered.length} منتج</span>
          <span>الأسعار تشمل كل الرسوم</span>
        </div>

        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-2xl">لا نتائج مطابقة</p>
            <p className="mt-2 text-sm text-basalt/55">جرّب كلمة أخرى أو اختر قسماً مختلفاً.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((game, index) => (
              <Reveal key={game.slug} delay={index * 40}>
                <GameCard game={game} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
