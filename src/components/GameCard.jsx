import { Link } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { format } from '../lib/currency';
import { priceFrom } from '../lib/catalog';

export default function GameCard({ game, aspect = 'aspect-[4/5]', className = '' }) {
  const { currency } = useCart();

  return (
    <Link to={`/product/${game.slug}`} className={`group block ${className}`}>
      <div className={`relative overflow-hidden bg-sand shadow-plinth ${aspect}`}>
        <img
          src={game.image}
          alt={game.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-silk group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-basalt/85 via-basalt/10 to-transparent" />

        {game.tag && (
          <span className="absolute right-4 top-4 border border-white/30 bg-basalt/35 px-3 py-1 text-[0.6rem] tracking-widest text-alabaster backdrop-blur-sm">
            {game.tag}
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-alabaster">
          <div>
            <p className="text-[0.6rem] uppercase tracking-widest2 text-alabaster/60">
              {game.titleEn}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold">{game.title}</h3>
            <p className="mt-1 text-xs text-alabaster/60">
              من {format(priceFrom(game), currency)} · {game.packages.length} باقات
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-alabaster/30 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-basalt">
            ←
          </span>
        </div>
      </div>
    </Link>
  );
}
