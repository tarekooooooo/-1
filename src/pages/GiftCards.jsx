import { GIFT_CARDS } from '../lib/seed.js';
import { formatPrice, getCurrentCurrency } from '../lib/currency.js';
import { addToCart } from '../lib/api.js';

export default function GiftCards() {
  const currency = getCurrentCurrency().code;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">بطاقات الهدايا</h1>
      <p className="text-slate-400">بطاقات هدايا رقمية تُسلَّم فوراً بعد الدفع.</p>
      <div className="grid gap-3 md:grid-cols-3">
        {GIFT_CARDS.map((card) => (
          <div key={card.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <h3 className="font-bold">{card.title}</h3>
            <p className="mt-1 text-slate-300">القيمة: ${card.value}</p>
            <p className="mt-1 text-lg font-black text-emerald-400">
              {formatPrice(card.price, currency)}
            </p>
            <button
              onClick={() => addToCart({ id: card.id, slug: card.id, title: card.title, variant: `$${card.value}`, price: card.price })}
              className="mt-3 w-full rounded-lg bg-amber-400 px-3 py-2 text-sm font-bold text-slate-950"
            >
              شراء الآن
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
