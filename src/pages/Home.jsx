import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import ProductCard from '../components/ProductCard.jsx';
import TournamentCard from '../components/TournamentCard.jsx';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  useEffect(() => {
    api.entities.Product.list({ sort: '-created_date' }).then(setProducts);
    api.entities.Tournament.list({ sort: 'starts_at', limit: 20 }).then(setTournaments);
  }, []);
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-l from-violet-700 via-slate-900 to-amber-500 p-6 md:p-10">
        <h1 className="text-3xl font-black md:text-5xl">مرحباً بك في SOLO</h1>
        <p className="mt-2 text-lg text-slate-200">
          متجرك الأول لمنتجات الألعاب الرقمية
        </p>
        <p className="mt-1 text-sm text-slate-300">
          شحن فوري - أسعار مميزة - أمان عالي
        </p>
        <Link
          to="/store"
          className="mt-4 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950"
        >
          تسوق الآن
        </Link>
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <span>دعم فني 24/7</span>
          <span>أمان وموثوقية 100%</span>
          <span>تسليم فوري بعد الدفع</span>
          <span>طرق دفع متعددة</span>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">العروض والتخفيضات</h2>
          <Link to="/store" className="text-sm text-amber-400">عرض الكل</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {products.filter((p) => p.discount).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">أشهر المنتجات</h2>
          <Link to="/store" className="text-sm text-amber-400">عرض الكل</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">البطولات القادمة</h2>
          <Link to="/tournaments" className="text-sm text-amber-400">عرض الكل</Link>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {tournaments.slice(0, 3).map((t) => (
            <TournamentCard key={t.id} tournament={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
