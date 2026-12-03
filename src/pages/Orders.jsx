import { Link } from 'react-router-dom';
import { useApp } from '../lib/store';
import { format } from '../lib/currency';
import Icon from '../components/ui/Icon';

const statusTone = {
  'قيد التنفيذ': 'bg-brand/15 text-brand-cyan border-brand/30',
  مكتمل: 'bg-brand-green/15 text-brand-green border-brand-green/30',
  ملغي: 'bg-brand-red/15 text-brand-red border-brand-red/30',
};

export default function Orders() {
  const { orders, currency } = useApp();

  return (
    <div className="container-x space-y-5 py-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow">سجل الطلبات</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">طلباتي</h1>
          <p className="mt-1 text-xs text-muted">{orders.length} طلب في حسابك</p>
        </div>
        <Link to="/store" className="btn-ghost">طلب جديد</Link>
      </header>

      {orders.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-panel2 text-muted">
            <Icon name="box" size={26} />
          </span>
          <p className="text-sm font-bold">لا توجد طلبات بعد</p>
          <p className="text-xs text-muted">أول طلب لك سيظهر هنا مع حالته وتفاصيله.</p>
          <Link to="/store" className="btn-primary mt-2">تصفح المتجر</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <article key={order.id} className="card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-extrabold">{order.number}</p>
                  <p className="text-[0.65rem] text-muted">
                    <span dir="ltr">{new Date(order.date).toLocaleDateString('en-GB')}</span> · {order.method}
                  </p>
                </div>
                <span className={`badge border ${statusTone[order.status] || statusTone['قيد التنفيذ']}`}>
                  {order.status}
                </span>
              </div>

              <ul className="mt-3 divide-y divide-line/60">
                {order.items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 py-2">
                    <img src={item.image} alt="" className="h-10 w-9 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="text-xs font-bold">{item.gameTitle}</p>
                      <p className="text-[0.62rem] text-muted">{item.packageLabel} · ×{item.qty}</p>
                    </div>
                    <span className="text-xs font-bold">{format(item.price * item.qty, currency)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-2 flex items-center justify-between border-t border-line/60 pt-3 text-sm">
                <span className="text-xs text-muted">الإجمالي</span>
                <span className="font-extrabold text-brand-cyan">{format(order.total, currency)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
