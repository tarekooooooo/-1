import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { formatPrice, getCurrentCurrency } from '../lib/currency.js';
import { addToCart } from '../lib/api.js';

export default function ProductCard({ product }) {
  const [currency, setCurrency] = useState(getCurrentCurrency().code);
  useEffect(() => {
    const update = () => setCurrency(getCurrentCurrency().code);
    window.addEventListener('solo-currency', update);
    return () => window.removeEventListener('solo-currency', update);
  }, []);
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
      <div className="flex h-28 items-center justify-center bg-gradient-to-br from-violet-600 to-amber-500 text-4xl font-black">
        {product.game.slice(0, 1)}
      </div>
      <div className="p-3">
        <p className="text-xs text-slate-400">{product.game}</p>
        <h3 className="mt-1 font-bold">{product.title}</h3>
        <p className="text-sm text-slate-300">{product.variant}</p>
        <p className="mt-1 text-sm text-amber-400">
          ★ {product.rating} ({product.reviews.toLocaleString('en-US')})
        </p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-black text-emerald-400">
            {formatPrice(product.price, currency)}
          </span>
          {product.oldPrice && (
            <span className="text-sm text-slate-500 line-through">
              {formatPrice(product.oldPrice, currency)}
            </span>
          )}
          {product.discount && (
            <span className="rounded bg-red-500/20 px-1 text-xs text-red-400">
              -{product.discount}%
            </span>
          )}
        </div>
        <div className="mt-3 flex gap-2">
          <Link
            to={`/products/${product.slug}`}
            className="flex-1 rounded-lg border border-slate-700 px-3 py-2 text-center text-sm"
          >
            التفاصيل
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="flex-1 rounded-lg bg-amber-400 px-3 py-2 text-sm font-bold text-slate-950"
          >
            شراء الآن
          </button>
        </div>
      </div>
    </div>
  );
}
