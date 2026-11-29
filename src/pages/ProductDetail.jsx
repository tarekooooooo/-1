import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, addToCart } from '../lib/api.js';
import { formatPrice, getCurrentCurrency } from '../lib/currency.js';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [currency, setCurrency] = useState(getCurrentCurrency().code);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    api.entities.Product.get(slug).then(setProduct);
    const update = () => setCurrency(getCurrentCurrency().code);
    window.addEventListener('solo-currency', update);
    return () => window.removeEventListener('solo-currency', update);
  }, [slug]);
  if (!product) return <p className="text-slate-400">جاري تحميل المنتج...</p>;
  return (
    <div className="space-y-4">
      <Link to="/store" className="text-sm text-amber-400">← العودة إلى المتجر</Link>
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <p className="text-sm text-slate-400">{product.game}</p>
        <h1 className="mt-1 text-3xl font-black">{product.title}</h1>
        <p className="mt-1 text-lg text-slate-300">{product.variant}</p>
        <p className="mt-2 text-amber-400">
          ★ {product.rating} ({product.reviews.toLocaleString('en-US')} تقييم)
        </p>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-3xl font-black text-emerald-400">
            {formatPrice(product.price, currency)}
          </span>
          {product.oldPrice && (
            <span className="text-slate-500 line-through">
              {formatPrice(product.oldPrice, currency)}
            </span>
          )}
        </div>
        <p className="mt-4 text-sm text-slate-300">
          تسليم فوري بعد تأكيد الدفع. أدخل معرّف اللاعب الخاص بك عند إتمام
          الطلب وستصلك الشحنة مباشرة داخل اللعبة.
        </p>
        <button
          onClick={() => { addToCart(product); setAdded(true); }}
          className="mt-6 rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950"
        >
          {added ? 'أُضيف إلى السلة ✓' : 'أضف إلى السلة'}
        </button>
        <Link to="/cart" className="mr-3 rounded-xl border border-slate-700 px-6 py-3">
          عرض السلة
        </Link>
      </div>
    </div>
  );
}
