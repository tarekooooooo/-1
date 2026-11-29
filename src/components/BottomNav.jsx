import { Link, useLocation } from 'react-router-dom';

const ITEMS = [
  { to: '/', label: 'الرئيسية' },
  { to: '/store', label: 'المتجر' },
  { to: '/tournaments', label: 'البطولات' },
  { to: '/wallet', label: 'المحفظة' },
  { to: '/profile', label: 'حسابي' },
];

export default function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800 bg-slate-950/95 backdrop-blur md:hidden">
      <div className="flex items-stretch justify-around">
        {ITEMS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`flex-1 py-3 text-center text-xs ${
              pathname === item.to ? 'font-bold text-amber-400' : 'text-slate-400'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
