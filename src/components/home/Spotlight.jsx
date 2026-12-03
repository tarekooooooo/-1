import { useState } from 'react';
import { useApp } from '../../lib/store';
import { format } from '../../lib/currency';
import Icon from '../ui/Icon';

export default function Spotlight({ product }) {
  const { add, currency } = useApp();
  const preferred = product.packages.filter((p) => ['uc-300', 'uc-600', 'uc-1500', 'uc-3000'].includes(p.id));
  const options = preferred.length ? preferred : product.packages.slice(0, 4);
  const [pkgId, setPkgId] = useState((options.find((p) => p.popular) || options[1] || options[0]).id);
  const pkg = options.find((p) => p.id === pkgId) || options[0];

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
    <div className="card relative flex h-full flex-col overflow-hidden">
      <div className="relative h-40 shrink-0">
        <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
        <span className="badge absolute end-3 top-3 bg-brand-red/90 text-white">{product.badge}</span>
        <div className="absolute inset-x-4 bottom-3">
          <h3 className="text-lg font-extrabold">{product.titleEn}</h3>
          <p className="flex items-center gap-1 text-[0.65rem] text-brand-gold">
            <Icon name="star" size={12} filled /> {product.rating}
            <span className="text-muted">({product.sales})</span>
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="grid grid-cols-2 gap-2">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setPkgId(option.id)}
              className={`rounded-lg border px-2 py-2 text-[0.68rem] font-bold transition ${
                pkgId === option.id
                  ? 'border-brand bg-brand/15 text-ink'
                  : 'border-line/80 bg-panel2/50 text-muted hover:text-ink'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="leading-tight">
            <p className="text-[0.58rem] text-muted">السعر</p>
            <p className="text-sm font-extrabold text-brand-cyan">{format(pkg.price, currency)}</p>
          </div>
          <button type="button" onClick={buy} className="btn-primary px-3 py-2 text-xs">
            شراء الآن <Icon name="cart" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
