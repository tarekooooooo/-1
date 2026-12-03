import { Link } from 'react-router-dom';
import { games } from '../../lib/catalog';
import GameCard from '../GameCard';
import Reveal from '../Reveal';

export default function Categories() {
  const [first, second, ...rest] = games;

  return (
    <section className="container-x py-20 md:py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">الأقسام</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">اختر عالمك</h2>
        </div>
        <Link to="/store" className="link-underline text-sm font-semibold text-basalt/70">
          كل المنتجات ←
        </Link>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        <Reveal className="md:col-span-1 lg:col-span-2 lg:row-span-2">
          <GameCard game={first} aspect="aspect-[4/5] lg:aspect-[4/5.4]" />
        </Reveal>
        <Reveal delay={80}>
          <GameCard game={second} aspect="aspect-[4/5]" />
        </Reveal>
        {rest.slice(0, 2).map((game, index) => (
          <Reveal key={game.slug} delay={120 + index * 60}>
            <GameCard game={game} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
