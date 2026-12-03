import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { format } from '../../lib/currency';
import Icon from '../ui/Icon';

export default function ProductCard({ product }) {
  const { add, currency } = useApp();
  const [pkgId, setPkgId] = useState(
    (product.packages.find((p) => p.popular) || product.packages[0]).id,
  );
  const pkg = product.packages.find((p) => p.id === pkgId) || product.packages[0];

  const buy = () =>
    add({
      gameSlug: product.slug,
      gameTitle: product.title,
      packageId: pkg.id,
      packageLabel: pkg.label,
      price: pkg.price,
      image: product.image,
      qty: 1,
    });

  return (
    <article className="card group overflow-hidden transition hover:border-brand/50">
      <div className="relative h-36 overflow-hidden sm:h-40">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/25 to-transparent" />
        {product.badge && (
          <span className="badge absolute end-3 top-3 bg-brand-red/90 text-white shadow-lg">{product.badge}</span>
        )}
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold">{product.title}</h3>
            <p className="text-[0.62rem] text-muted">{product.titleEn}</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[0.62rem] font-bold text-brand-gold backdrop-blur">
            <Icon name="star" size={12} filled /> {product.rating}
          </span>
        </div>
      </div>

      <div className="p-3.5">
        <div className="flex items-center justify-between text-[0.65rem] text-muted">
          <span>{product.sales} عملية شراء</span>
          <span className="text-brand-cyan">تسليم فوري</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.packages.slice(0, 4).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setPkgId(option.id)}
              className={`rounded-lg border px-2 py-1 text-[0.65rem] font-bold transition ${
                pkgId === option.id
                  ? 'border-brand bg-brand/15 text-ink'
                  : 'border-line/80 bg-panel2/50 text-muted hover:text-ink'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="leading-tight">
            <p className="text-[0.6rem] text-muted">السعر</p>
            <p className="text-sm font-extrabold text-brand-cyan">{format(pkg.price, currency)}</p>
          </div>
          <button type="button" onClick={buy} className="btn-primary flex-1 py-2 text-xs">
            <Icon name="cart" size={15} /> شراء الآن
          </button>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-2 block text-center text-[0.65rem] font-semibold text-muted transition hover:text-ink"
        >
          عرض التفاصيل
        </Link>
      </div>
    </article>
  );
}
