import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrders } from '../lib/orders';
import { format } from '../lib/currency';
import { useCart } from '../lib/cart';

const dateLabel = (value) => {
  try {
    return new Date(value).toLocaleDateString('ar-LY', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return value;
  }
};

export default function Orders() {
  const { currency } = useCart();
  const [orders] = useState(() => getOrders());

  return (
    <div className="pt-[76px]">
      <section className="border-b border-basalt/10 bg-sand">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow">حسابك</p>
          <h1 className="mt-3 font-display text-4xl font-semibold md:text-6xl">طلباتي</h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-basalt/60">
            كل طلباتك محفوظة على هذا الجهاز — يمكنك مراجعة التفاصيل في أي وقت.
          </p>
        </div>
      </section>

      <div className="container-x py-12">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sand text-2xl text-clay">
              ✦
            </span>
            <p className="mt-5 font-display text-xl">لا توجد طلبات بعد</p>
            <p className="mt-2 max-w-sm text-sm text-basalt/55">
              بعد إتمام أول عملية شراء ستجد تفاصيل الطلب هنا.
            </p>
            <Link to="/store" className="btn-gold mt-7">
              ابدأ التسوق
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <article key={order.number} className="border border-basalt/10">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-basalt/10 bg-sand px-5 py-4">
                  <div>
                    <p className="font-display text-sm font-semibold">{order.number}</p>
                    <p className="text-[0.7rem] text-basalt/50">{dateLabel(order.date)}</p>
                  </div>
                  <span className="border border-gold/60 bg-gold/10 px-3 py-1 text-[0.65rem] font-bold tracking-wider text-basalt">
                    {order.status}
                  </span>
                </div>

                <ul className="divide-y divide-basalt/10 px-5">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 py-4">
                      <img src={item.image} alt="" className="h-16 w-14 object-cover" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{item.gameTitle}</p>
                        <p className="text-xs text-basalt/50">
                          {item.packageLabel} · الكمية {item.qty}
                          {item.account ? ` · ${item.account}` : ''}
                        </p>
                      </div>
                      <span className="text-sm font-semibold">
                        {format(item.price * item.qty, currency)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between px-5 py-4 text-sm">
                  <span className="text-basalt/50">طريقة الدفع: {order.method}</span>
                  <span className="font-display font-semibold">{format(order.total, currency)}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
