import { Link } from 'react-router-dom';
import { format } from '../lib/currency';
import { useCart } from '../lib/cart';

export default function PackageCard({ game, pkg, index = 0, tall = false }) {
  const { currency } = useCart();

  return (
    <Link
      to={`/product/${game.slug}?pkg=${pkg.id}`}
      className="group relative block overflow-hidden bg-sand"
    >
      <div className={`relative overflow-hidden ${tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
        <img
          src={game.image}
          alt={`${game.title} — ${pkg.label}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.3s] ease-silk group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-basalt/80 via-basalt/10 to-transparent" />

        <span className="absolute right-4 top-4 bg-alabaster/90 px-3 py-1 text-[0.6rem] font-bold tracking-widest text-basalt backdrop-blur">
          {game.titleEn}
        </span>

        {pkg.popular && (
          <span className="absolute left-4 top-4 bg-gold px-3 py-1 text-[0.6rem] font-bold tracking-widest text-basalt">
            الأكثر طلباً
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-5 text-alabaster">
          <p className="text-[0.65rem] tracking-widest text-alabaster/65">
            {String(index + 1).padStart(2, '0')} / {game.title}
          </p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <h3 className="font-display text-xl font-semibold">{pkg.label}</h3>
            <span className="font-display text-lg font-semibold text-gold">
              {format(pkg.price, currency)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
