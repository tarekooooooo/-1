import { useState } from 'react';
import { getOrders } from '../lib/api.js';
import { formatPrice, getCurrentCurrency } from '../lib/currency.js';

const STATUS_AR = {
  processing: 'قيد المعالجة',
  completed: 'مكتمل',
  delivered: 'تم التسليم',
  refunded: 'مسترد',
};

export default function Orders() {
  const [orders] = useState(getOrders());
  const currency = getCurrentCurrency().code;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">طلباتي</h1>
      {orders.length === 0 ? (
        <p className="text-slate-400">لا توجد طلبات بعد.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-center justify-between">
              <span className="font-bold">{order.id}</span>
              <span className="rounded-full bg-amber-400/20 px-2 py-1 text-xs text-amber-400">
                {STATUS_AR[order.status] || order.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              {new Date(order.createdAt).toLocaleString('ar')}
            </p>
            {order.items.map((item) => (
              <p key={item.id} className="text-sm">
                {item.title} — {item.variant} × {item.qty}
              </p>
            ))}
            <p className="mt-2 font-bold text-emerald-400">
              المجموع: {formatPrice(order.total, currency)}
            </p>
            <p className="text-sm text-slate-400">التتبع: {order.tracking}</p>
          </div>
        ))
      )}
    </div>
  );
}
