import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import Logo from '../Logo';
import Icon from '../ui/Icon';

const links = [
  { to: '/', label: 'الرئيسية', icon: 'home' },
  { to: '/store', label: 'المتجر', icon: 'store' },
  { to: '/gift-cards', label: 'بطاقات المتاجر الرقمية', icon: 'cards' },
  { to: '/orders', label: 'الطلبات', icon: 'box' },
  { to: '/wallet', label: 'المحفظة', icon: 'wallet' },
  { to: '/community', label: 'المجتمع', icon: 'users' },
  { to: '/tournaments', label: 'البطولات', icon: 'trophy' },
  { to: '/account', label: 'حسابي', icon: 'user' },
  { to: '/settings', label: 'الإعدادات', icon: 'settings' },
  { to: '/support', label: 'المساعدة والدعم', icon: 'headset' },
];

export default function SideMenu() {
  const { menuOpen, closeMenu, user, theme, toggleTheme, toast } = useApp();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  if (!menuOpen) return null;

  const logout = () => {
    closeMenu();
    toast('تم تسجيل الخروج من الحساب');
    navigate('/login');
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <button
        type="button"
        aria-label="إغلاق القائمة"
        onClick={closeMenu}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <aside className="relative flex h-full w-full max-w-[430px] flex-col overflow-y-auto border-e border-line/70 bg-gradient-to-b from-[#070d1c] via-[#080f20] to-[#0b1428] animate-slide-in">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(300px_160px_at_50%_0%,rgba(47,123,255,0.35),transparent_70%)]" />

        <div className="relative flex items-start justify-between px-5 pt-5">
          <div className="flex flex-1 flex-col items-center">
            <Logo size={54} withText={false} />
            <span className="mt-2 font-display text-xl font-extrabold tracking-[0.3em] text-ink">SOLO</span>
            <span className="mt-1 text-[0.68rem] text-muted">متجرك الأول للمنتجات الرقمية</span>
          </div>
          <button type="button" onClick={closeMenu} className="icon-btn absolute end-4 top-5 h-9 w-9" aria-label="إغلاق">
            <Icon name="close" size={18} />
          </button>
        </div>

        <Link
          to="/account"
          onClick={closeMenu}
          className="relative mx-4 mt-6 flex items-center gap-3 rounded-2xl border border-line/70 bg-panel2/70 p-3 transition hover:border-brand/50"
        >
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-cyan to-brand text-base font-extrabold text-white">
            S
          </span>
          <span className="flex-1">
            <span className="block text-sm font-bold">{user.name}</span>
            <span className="block text-[0.68rem] text-muted">تسجيل دخولك في المتجر</span>
          </span>
          <Icon name="chevron-left" size={16} className="text-muted" />
        </Link>

        <nav className="relative mt-5 flex-1 px-3">
          <ul className="space-y-1">
            {links.map((link) => {
              const active = pathname === link.to;
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
                      active
                        ? 'bg-brand text-white shadow-glow'
                        : 'text-muted hover:bg-panel2/80 hover:text-ink'
                    }`}
                  >
                    <Icon name={link.icon} size={19} />
                    <span className="flex-1">{link.label}</span>
                    <Icon name="chevron-left" size={15} className={active ? 'text-white/80' : 'text-muted/60'} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative mt-4 space-y-3 px-4 pb-6">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-brand-red/90 to-[#4a0b12] px-4 py-3 text-sm font-bold text-white transition hover:brightness-110"
          >
            <Icon name="logout" size={18} />
            تسجيل الخروج
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center justify-between rounded-xl border border-line/70 bg-panel2/60 px-4 py-2.5"
          >
            <span className="flex items-center gap-2 text-xs font-bold text-muted">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
              {theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
            </span>
            <span
              className={`relative h-5 w-10 rounded-full transition ${
                theme === 'light' ? 'bg-brand' : 'bg-line'
              }`}
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                  theme === 'light' ? 'start-0.5' : 'start-[1.35rem]'
                }`}
              />
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
