import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { notifications, products } from '../../lib/catalog';
import { currencies } from '../../lib/currency';
import Logo from '../Logo';
import Icon from '../ui/Icon';

function NotificationPanel() {
  const unread = notifications.filter((n) => n.unread).length;
  return (
    <div className="absolute top-full z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-line bg-panel shadow-panel end-0">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="text-sm font-bold">الإشعارات</span>
        <span className="badge bg-brand/15 text-brand-cyan">{unread} جديدة</span>
      </div>
      <ul className="divide-y divide-line/70">
        {notifications.map((n) => (
          <li key={n.id} className="flex gap-3 px-4 py-3 transition hover:bg-panel2/60">
            <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${n.unread ? 'bg-brand' : 'bg-line'}`} />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold">{n.title}</p>
              <p className="truncate text-[0.7rem] text-muted">{n.body}</p>
              <p className="mt-0.5 text-[0.6rem] text-muted/70">{n.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProfilePanel({ onClose }) {
  const { user } = useApp();
  return (
    <div className="absolute top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-line bg-panel shadow-panel end-0">
      <div className="border-b border-line px-4 py-3">
        <p className="text-sm font-bold">{user.fullName}</p>
        <p className="text-[0.7rem] text-muted">{user.email}</p>
      </div>
      <div className="p-1.5 text-sm">
        <Link to="/account" onClick={onClose} className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted transition hover:bg-panel2 hover:text-ink">
          <Icon name="user" size={16} /> حسابي
        </Link>
        <Link to="/wallet" onClick={onClose} className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted transition hover:bg-panel2 hover:text-ink">
          <Icon name="wallet" size={16} /> المحفظة
        </Link>
        <Link to="/orders" onClick={onClose} className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted transition hover:bg-panel2 hover:text-ink">
          <Icon name="box" size={16} /> سجل الطلبات
        </Link>
        <Link to="/settings" onClick={onClose} className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted transition hover:bg-panel2 hover:text-ink">
          <Icon name="settings" size={16} /> الإعدادات
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const { openMenu, openCart, count, currency, setCurrency, query, setQuery, user } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);
  const wrapRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onDoc = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setNotifOpen(false);
        setProfileOpen(false);
        setSearchFocus(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const results = query.trim()
    ? products
        .filter((p) => `${p.title} ${p.titleEn}`.toLowerCase().includes(query.trim().toLowerCase()))
        .slice(0, 5)
    : [];

  const submitSearch = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    navigate(`/store?q=${encodeURIComponent(query.trim())}`);
    setSearchFocus(false);
  };

  const unread = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 glass">
      <div className="container-x">
        {/* Mobile */}
        <div className="flex h-16 items-center justify-between gap-2 md:hidden">
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setNotifOpen((v) => !v)} className="icon-btn h-9 w-9" aria-label="الإشعارات">
              <Icon name="bell" size={18} />
              {unread > 0 && (
                <span className="absolute -top-1 -end-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand-red px-1 text-[0.55rem] font-bold text-white">
                  {unread}
                </span>
              )}
            </button>
            <Link to="/account" className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-violet text-xs font-extrabold text-white ring-2 ring-brand/40">
              T
            </Link>
          </div>

          <Link to="/" className="flex flex-col items-center leading-none">
            <Logo size={34} withText={false} />
            <span className="mt-1 font-display text-[0.7rem] font-extrabold tracking-[0.3em] text-ink">SOLO</span>
          </Link>

          <button type="button" onClick={openMenu} className="icon-btn h-9 w-9" aria-label="القائمة">
            <Icon name="menu" size={18} />
          </button>
        </div>

        {/* Mobile search */}
        <form onSubmit={submitSearch} className="relative pb-3 md:hidden">
          <span className="pointer-events-none absolute start-3 top-[1.15rem] -translate-y-1/2 text-muted">
            <Icon name="search" size={17} />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن منتج أو لعبة..."
            className="input h-10 rounded-full ps-10 text-xs"
            aria-label="بحث"
          />
        </form>

        {/* Desktop */}
        <div className="hidden h-20 items-center gap-6 md:flex">
          <Link to="/" className="shrink-0">
            <Logo size={42} tagline />
          </Link>

          <form onSubmit={submitSearch} className="relative mx-auto w-full max-w-xl">
            <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted">
              <Icon name="search" size={18} />
            </span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocus(true)}
              placeholder="ابحث عن منتج أو لعبة..."
              className="input h-11 rounded-full ps-12 pe-4"
              aria-label="بحث"
            />
            {searchFocus && results.length > 0 && (
              <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-line bg-panel shadow-panel">
                {results.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/product/${product.slug}`}
                    onClick={() => setSearchFocus(false)}
                    className="flex items-center gap-3 px-3 py-2.5 transition hover:bg-panel2"
                  >
                    <img src={product.image} alt="" className="h-9 w-9 rounded-lg object-cover" />
                    <span className="flex-1 text-sm font-semibold">{product.title}</span>
                    <span className="text-[0.65rem] text-muted">{product.titleEn}</span>
                  </Link>
                ))}
              </div>
            )}
          </form>

          <div className="flex shrink-0 items-center gap-2" ref={wrapRef}>
            <button type="button" onClick={() => setNotifOpen((v) => !v)} className="icon-btn" aria-label="الإشعارات">
              <Icon name="bell" size={19} />
              {unread > 0 && (
                <span className="absolute -top-1 -end-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand-red px-1 text-[0.55rem] font-bold text-white">
                  {unread}
                </span>
              )}
              {notifOpen && <NotificationPanel />}
            </button>

            <button type="button" onClick={openCart} className="icon-btn" aria-label="سلة الشراء">
              <Icon name="cart" size={19} />
              {count > 0 && (
                <span className="absolute -top-1 -end-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[0.55rem] font-bold text-white">
                  {count}
                </span>
              )}
            </button>

            <label className="hidden items-center gap-1 rounded-xl border border-line/70 bg-panel2/60 px-2 lg:flex">
              <Icon name="globe" size={15} className="text-muted" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="h-10 bg-transparent text-xs font-bold text-ink outline-none"
                aria-label="العملة"
              >
                {currencies.map((c) => (
                  <option key={c.code} value={c.code} className="bg-panel text-ink">
                    {c.code}
                  </option>
                ))}
              </select>
            </label>

            <span className="hidden rounded-xl border border-line/70 bg-panel2/60 px-3 py-2.5 text-xs font-bold text-muted lg:inline">
              العربية
            </span>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2 rounded-xl border border-line/70 bg-panel2/60 py-1.5 pe-3 ps-1.5 transition hover:border-brand/50"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-violet text-xs font-extrabold text-white">
                  T
                </span>
                <span className="hidden text-start leading-tight xl:block">
                  <span className="block text-xs font-bold">{user.name}</span>
                  <span className="block text-[0.6rem] text-muted">عضوية {user.tier}</span>
                </span>
                <Icon name="chevron-down" size={14} className="text-muted" />
              </button>
              {profileOpen && <ProfilePanel onClose={() => setProfileOpen(false)} />}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
