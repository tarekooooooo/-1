import { adminOrders } from '../lib/catalog';
import { useApp } from '../lib/store';
import { format } from '../lib/currency';
import Icon from '../components/ui/Icon';

const stats = [
  { label: 'المستخدمون', value: '128,420', icon: 'users', color: '#2f7bff' },
  { label: 'التجار', value: '1,280', icon: 'store', color: '#8b5cf6' },
  { label: 'إجمالي المبيعات', value: '$942K', icon: 'chart', color: '#10b981' },
  { label: 'طلبات معلقة', value: '18', icon: 'clock', color: '#f5c451' },
];

export default function Admin() {
  const { currency } = useApp();

  return (
    <div className="container-x space-y-5 py-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">لوحة الإدارة</h1>
          <p className="mt-1 text-xs text-muted">نظرة شاملة على المتجر والمستخدمين والطلبات.</p>
        </div>
        <span className="badge border border-brand-green/30 bg-brand-green/10 text-brand-green">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-glow" /> النظام يعمل
        </span>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-4">
            <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ backgroundColor: `${stat.color}22`, color: stat.color }}>
              <Icon name={stat.icon} size={18} />
            </span>
            <p className="mt-2 font-display text-lg font-extrabold">{stat.value}</p>
            <p className="text-[0.62rem] text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="text-sm font-extrabold">أحدث الطلبات</h2>
            <span className="text-[0.62rem] text-muted">تحديث مباشر</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-xs">
              <thead className="bg-panel2/50 text-[0.62rem] text-muted">
                <tr>
                  <th className="px-4 py-2.5 text-start font-semibold">الطلب</th>
                  <th className="px-4 py-2.5 text-start font-semibold">المستخدم</th>
                  <th className="px-4 py-2.5 text-start font-semibold">المبلغ</th>
                  <th className="px-4 py-2.5 text-start font-semibold">الحالة</th>
                  <th className="px-4 py-2.5 text-start font-semibold">التاريخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {adminOrders.map((order) => (
                  <tr key={order.id} className="transition hover:bg-panel2/30">
                    <td className="px-4 py-3 font-display font-bold">{order.id}</td>
                    <td className="px-4 py-3 text-muted">{order.user}</td>
                    <td className="px-4 py-3 font-bold text-brand-cyan">{format(order.amount, currency)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`badge border ${
                          order.status === 'مكتمل'
                            ? 'border-brand-green/30 bg-brand-green/10 text-brand-green'
                            : order.status === 'ملغي'
                              ? 'border-brand-red/30 bg-brand-red/10 text-brand-red'
                              : 'border-brand/30 bg-brand/10 text-brand-cyan'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[0.62rem] text-muted">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="shield" size={17} className="text-brand-green" /> حالة الخدمات
          </h2>
          <ul className="mt-3 space-y-2.5 text-[0.68rem]">
            {[
              { name: 'خدمة الشحن الفوري', status: 'تعمل', ok: true },
              { name: 'بوابة الدفع', status: 'تعمل', ok: true },
              { name: 'خدمة الإشعارات', status: 'تعمل', ok: true },
              { name: 'مزامنة المخزون', status: 'تحت الصيانة', ok: false },
            ].map((service) => (
              <li key={service.name} className="flex items-center justify-between rounded-lg bg-panel2/40 px-3 py-2">
                <span className="text-muted">{service.name}</span>
                <span className={`flex items-center gap-1 font-bold ${service.ok ? 'text-brand-green' : 'text-brand-gold'}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${service.ok ? 'bg-brand-green' : 'bg-brand-gold'}`} />
                  {service.status}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
