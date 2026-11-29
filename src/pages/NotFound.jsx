import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-black">404</h1>
      <p className="mt-2 text-slate-400">الصفحة غير موجودة.</p>
      <Link to="/" className="mt-4 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950">
        العودة إلى الرئيسية
      </Link>
    </div>
  );
}
