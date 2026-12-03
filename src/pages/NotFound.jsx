import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[75vh] flex-col items-center justify-center pt-[76px] text-center">
      <p className="font-display text-[clamp(5rem,18vw,12rem)] font-semibold leading-none text-gold/30">
        404
      </p>
      <h1 className="mt-2 font-display text-2xl font-semibold md:text-3xl">الصفحة غير موجودة</h1>
      <p className="mt-3 max-w-sm text-sm text-basalt/55">
        ربما تغيّر الرابط أو أن المنتج لم يعد متاحاً. لنعد إلى المتجر.
      </p>
      <Link to="/store" className="btn-gold mt-8">
        العودة إلى المتجر
      </Link>
    </div>
  );
}
