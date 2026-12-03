import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { useCart } from '../lib/cart';
import { currencies, getCurrency } from '../lib/currency';

const links = [
  { to: '/store', label: 'المتجر' },
  { to: '/store?category=games', label: 'شحن الألعاب' },
  { to: '/store?category=giftcards', label: 'البطاقات الرقمية' },
  { to: '/orders', label: 'طلباتي' },
  { to: '/support', label: 'الدعم' },
];

export default function Header({ onMenu }) {
  const { count, openCart, currency, setCurrency } = useCart();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const overlay = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-silk ${
        overlay ? 'bg-transparent' : 'glass border-b border-basalt/10'
      }`}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <Logo light={overlay} />

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`link-underline text-sm font-medium ${
                overlay ? 'text-alabaster/90 hover:text-alabaster' : 'text-basalt/80 hover:text-basalt'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <label className="sr-only" htmlFor="currency">
            العملة
          </label>
          <select
            id="currency"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            className={`hidden cursor-pointer border-0 bg-transparent py-2 text-xs font-semibold tracking-wider outline-none sm:block ${
              overlay ? 'text-alabaster' : 'text-basalt'
            }`}
          >
            {currencies.map((item) => (
              <option key={item.code} value={item.code} className="text-basalt">
                {item.code} · {getCurrency(item.code).symbol}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={openCart}
            className={`relative flex h-10 items-center gap-2 border px-4 text-xs font-bold tracking-wider transition-colors duration-300 ${
              overlay
                ? 'border-alabaster/30 text-alabaster hover:border-alabaster'
                : 'border-basalt/20 text-basalt hover:border-gold'
            }`}
          >
            السلة
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[0.65rem] text-basalt">
              {count}
            </span>
          </button>

          <button
            type="button"
            onClick={onMenu}
            aria-label="القائمة"
            className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] border transition-colors duration-300 ${
              overlay
                ? 'border-alabaster/30 text-alabaster hover:border-alabaster'
                : 'border-basalt/20 text-basalt hover:border-gold'
            }`}
          >
            <span className="h-px w-4 bg-current" />
            <span className="h-px w-4 bg-current" />
          </button>
        </div>
      </div>
    </header>
  );
}
