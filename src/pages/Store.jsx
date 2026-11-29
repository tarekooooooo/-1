import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Store() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  useEffect(() => {
    api.entities.Product.list({ sort: '-created_date' }).then(setProducts);
    api.entities.Category.list().then(setCategories);
  }, []);
  const shown = products.filter((p) => {
    if (filter !== 'all' && p.game !== filter) return false;
    if (query && !`${p.title} ${p.game} ${p.variant}`.includes(query)) return false;
    return true;
  });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">المتجر</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحث عن منتج..."
        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2"
      />
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`rounded-full px-3 py-1 text-sm ${filter === 'all' ? 'bg-amber-400 font-bold text-slate-950' : 'bg-slate-800'}`}
        >
          الكل
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.game)}
            className={`rounded-full px-3 py-1 text-sm ${filter === c.game ? 'bg-amber-400 font-bold text-slate-950' : 'bg-slate-800'}`}
          >
            {c.name}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="text-slate-400">لا توجد منتجات مطابقة.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
