import { Link } from 'react-router-dom';
import { featured, getGame, getPackage } from '../../lib/catalog';
import PackageCard from '../PackageCard';
import Reveal from '../Reveal';

export default function Featured() {
  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">مختارات المحرر</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">
              الباقات الأكثر طلباً
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-basalt/55">
            ست باقات مختارة بعناية من أكثر الألعاب طلباً — جاهزة للشحن الآن.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((entry, index) => {
            const data = getPackage(entry.gameSlug, entry.packageId);
            if (!data) return null;
            return (
              <Reveal key={`${entry.gameSlug}-${entry.packageId}`} delay={index * 60}>
                <PackageCard
                  game={getGame(entry.gameSlug)}
                  pkg={data.pkg}
                  index={index}
                  tall={index % 3 === 1}
                />
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Link to="/store" className="btn-ghost">
            تصفح كل الباقات
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
