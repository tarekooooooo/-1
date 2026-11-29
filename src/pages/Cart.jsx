import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCart, createOrder } from '../lib/api.js';
import { formatPrice, getCurrentCurrency } from '../lib/currency.js';

export default function Cart() {
  const [items, setItems] = useState(getCart());
  const [playerId, setPlayerId] = useState('');
  const [done, setDone] = useState(null);
  const navigate = useNavigate();
  const currency = getCurrentCurrency().code;
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const checkout = () => {
    if (items.length === 0) return;
    const order = createOrder(items);
    setDone(order);
    setItems([]);
    setTimeout(() => navigate('/orders'), 1500);
  };
  if (done) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center">
        <h1 className="text-2xl font-black text-emerald-400">تم إنشاء طلبك ✓</h1>
        <p className="mt-2">رقم الطلب: {done.id}</p>
        <p className="text-slate-400">جاري تحويلك إلى طلباتي...</p>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">سلة المشتريات</h1>
      {items.length === 0 ? (
        <p className="text-slate-400">
          السلة فارغة. <Link to="/store" className="text-amber-400">تصفح المتجر</Link>
        </p>
      ) : (
        <>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
                <div>
                  <p className="font-bold">{item.title}</p>
                  <p className="text-sm text-slate-400">{item.variant} × {item.qty}</p>
                </div>
                <span className="font-bold text-emerald-400">
                  {formatPrice(item.price * item.qty, currency)}
                </span>
              </div>
            ))}
          </div>
          <input
            value={playerId}
            onChange={(e) => setPlayerId(e.target.value)}
            placeholder="معرّف اللاعب (ID) — للتسليم داخل اللعبة"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2"
          />
          <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
            <span className="font-bold">المجموع</span>
            <span className="text-xl font-black text-emerald-400">
              {formatPrice(total, currency)}
            </span>
          </div>
          <button
            onClick={checkout}
            className="w-full rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950"
          >
            إتمام الشراء
          </button>
          <p className="text-center text-xs text-slate-500">
            الدفع يتم عبر إعدادات الدفع في الخادم (PayPal / Stripe / عملات رقمية).
          </p>
        </>
      )}
    </div>
  );
}
