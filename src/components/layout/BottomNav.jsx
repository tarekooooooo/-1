import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../lib/store';
import Icon from '../ui/Icon';

export default function BottomNav() {
  const { count, openCart } = useApp();
  const { pathname } = useLocation();

  const item = (active) =>
    `flex flex-1 flex-col items-center gap-1 py-2 text-[0.62rem] font-bold transition ${
      active ? 'text-brand-cyan' : 'text-muted'
    }`;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line/70 glass safe-bottom md:hidden">
      <div className="flex items-end px-2">
        <Link to="/store?filter=offers" className={item(pathname === '/store')}>
          <Icon name="tag" size={20} />
          العروض
        </Link>
        <Link to="/store" className={item(pathname === '/store')}>
          <Icon name="grid" size={20} />
          الأقسام
        </Link>
        <Link to="/" className="flex flex-1 flex-col items-center">
          <span className="-mt-5 grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-glow ring-4 ring-base">
            <Icon name="home" size={22} />
          </span>
          <span className={`pb-2 pt-1 text-[0.62rem] font-bold ${pathname === '/' ? 'text-brand-cyan' : 'text-muted'}`}>
            الرئيسية
          </span>
        </Link>
        <button type="button" onClick={openCart} className={item(false)}>
          <span className="relative">
            <Icon name="cart" size={20} />
            {count > 0 && (
              <span className="absolute -top-2 -end-2 grid h-4 min-w-4 place-items-center rounded-full bg-brand-red px-1 text-[0.55rem] font-bold text-white">
                {count}
              </span>
            )}
          </span>
          سلة الشراء
        </button>
        <Link to="/account" className={item(pathname === '/account')}>
          <Icon name="user" size={20} />
          حسابي
        </Link>
      </div>
    </nav>
  );
}
