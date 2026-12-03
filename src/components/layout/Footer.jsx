import { Link } from 'react-router-dom';
import { serviceFeatures } from '../../lib/catalog';
import Logo from '../Logo';
import Icon from '../ui/Icon';

export default function Footer() {
  return (
    <footer className="mt-14 border-t border-line/60 bg-panel/50">
      <div className="container-x py-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {serviceFeatures.map((feature) => (
            <div key={feature.label} className="flex items-center gap-2.5 rounded-xl border border-line/60 bg-panel2/40 px-3 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand/10 text-brand-cyan">
                <Icon name={feature.icon} size={18} />
              </span>
              <span className="text-xs font-bold text-muted">{feature.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-8 border-t border-line/60 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size={40} tagline />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted">
              SOLO متجرك الأول للمنتجات والخدمات الرقمية. شحن فوري، أسعار مميزة، ودعم على مدار الساعة.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-ink">المتجر</h3>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              <li><Link to="/store" className="hover:text-ink">كل المنتجات</Link></li>
              <li><Link to="/gift-cards" className="hover:text-ink">بطاقات الهدايا</Link></li>
              <li><Link to="/tournaments" className="hover:text-ink">البطولات</Link></li>
              <li><Link to="/community" className="hover:text-ink">المجتمع</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-ink">حسابي</h3>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              <li><Link to="/wallet" className="hover:text-ink">المحفظة</Link></li>
              <li><Link to="/orders" className="hover:text-ink">سجل الطلبات</Link></li>
              <li><Link to="/account" className="hover:text-ink">الملف الشخصي</Link></li>
              <li><Link to="/settings" className="hover:text-ink">الإعدادات</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-ink">الدعم</h3>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              <li><Link to="/support" className="hover:text-ink">المساعدة والأسئلة</Link></li>
              <li><Link to="/support" className="hover:text-ink">تواصل معنا</Link></li>
              <li><Link to="/merchant" className="hover:text-ink">لوحة التاجر</Link></li>
              <li><Link to="/admin" className="hover:text-ink">لوحة الإدارة</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line/60 pt-5 text-[0.68rem] text-muted sm:flex-row">
          <span>© 2026 SOLO — جميع الحقوق محفوظة.</span>
          <span className="flex items-center gap-1">
            صنع بحب <Icon name="heart" size={13} className="text-brand-red" /> لعشاق الألعاب
          </span>
        </div>
      </div>
    </footer>
  );
}
