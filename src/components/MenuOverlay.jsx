import { useState } from 'react';
import { Link } from 'react-router-dom';
import { games } from '../lib/catalog';

const items = [
  { to: '/', label: 'الرئيسية', preview: games[0].image },
  { to: '/store', label: 'المتجر', preview: games[2].image },
  { to: '/store?category=games', label: 'شحن الألعاب', preview: games[4].image },
  { to: '/store?category=giftcards', label: 'البطاقات الرقمية', preview: games[5].image },
  { to: '/orders', label: 'طلباتي', preview: games[8].image },
  { to: '/support', label: 'الدعم', preview: games[6].image },
];

export default function MenuOverlay({ open, onClose }) {
  const [active, setActive] = useState(null);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-500 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="absolute inset-0 bg-basalt" />

      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 transition-all duration-700 ease-silk"
        style={{
          backgroundImage: active ? `url(${active})` : 'none',
          filter: 'saturate(0.4)',
        }}
      />

      <div className="relative flex h-full flex-col">
        <div className="container-x flex h-[76px] items-center justify-between">
          <span className="font-display text-2xl font-bold tracking-[0.28em] text-alabaster">SOLO</span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center border border-alabaster/30 text-alabaster transition-colors hover:border-gold hover:text-gold"
            aria-label="إغلاق القائمة"
          >
            <span className="text-lg leading-none">×</span>
          </button>
        </div>

        <nav className="container-x flex flex-1 flex-col justify-center gap-1 py-8">
          {items.map((item, index) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={onClose}
              onMouseEnter={() => setActive(item.preview)}
              onMouseLeave={() => setActive(null)}
              className="group flex items-baseline gap-5 border-b border-alabaster/10 py-3 text-alabaster transition-colors duration-300 hover:text-gold"
            >
              <span className="w-8 text-[0.65rem] tracking-[0.3em] text-alabaster/40">
                0{index + 1}
              </span>
              <span className="font-display text-[clamp(1.8rem,5vw,3.4rem)] font-light leading-tight">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-alabaster/10 py-6 text-xs tracking-wider text-alabaster/50">
          <span>luca@solo.store</span>
          <span>توصيل فوري · دعم 24/7</span>
          <span>© 2026 SOLO</span>
        </div>
      </div>
    </div>
  );
}
