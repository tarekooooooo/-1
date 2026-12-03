import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center gap-4 py-12 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-panel2 text-brand-cyan">
        <Icon name="search" size={28} />
      </span>
      <p className="eyebrow">404</p>
      <h1 className="text-2xl font-extrabold">الصفحة غير موجودة</h1>
      <p className="max-w-sm text-xs text-muted">الرابط الذي تبحث عنه غير متاح. عد إلى المتجر وواصل التسوق.</p>
      <Link to="/" className="btn-primary mt-2">
        <Icon name="home" size={16} /> العودة للرئيسية
      </Link>
    </div>
  );
}
