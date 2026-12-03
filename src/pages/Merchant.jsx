import { merchantOrders } from '../lib/catalog';
import { useApp } from '../lib/store';
import { format } from '../lib/currency';
import Icon from '../components/ui/Icon';

const stats = [
  { label: 'الرصيد المتاح', value: '$2,480.50', icon: 'wallet', color: '#10b981' },
  { label: 'إجمالي الأرباح', value: '$18,920.00', icon: 'chart', color: '#2f7bff' },
  { label: 'طلبات اليوم', value: '34', icon: 'box', color: '#8b5cf6' },
  { label: 'زيارات المتجر', value: '12.8K', icon: 'users', color: '#f5c451' },
];

const bars = [42, 68, 51, 82, 60, 92, 74];

export default function Merchant() {
  const { toast, currency } = useApp();

  return (
    <div className="container-x space-y-5 py-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Merchant</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">لوحة التاجر</h1>
          <p className="mt-1 text-xs text-muted">تابع أرباحك، طلباتك، وأداء متجرك.</p>
        </div>
        <button type="button" onClick={() => toast('تم نسخ رابط المتجر')} className="btn-ghost">
          <Icon name="copy" size={16} /> رابط المتجر
        </button>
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

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="chart" size={17} className="text-brand-cyan" /> المبيعات هذا الأسبوع
          </h2>
          <div className="mt-5 flex h-40 items-end gap-2">
            {bars.map((height, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-brand/30 to-brand-cyan transition hover:from-brand/50"
                  style={{ height: `${height}%` }}
                />
                <span className="text-[0.55rem] text-muted">
                  {['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'][index]}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="zap" size={17} className="text-brand-gold" /> روابط سريعة
          </h2>
          <div className="mt-3 space-y-2">
            {[
              { label: 'إدارة المنتجات', icon: 'box', to: '/store' },
              { label: 'سجل الطلبات', icon: 'history', to: '/orders' },
              { label: 'التحويل إلى المحفظة', icon: 'wallet', to: '/wallet' },
              { label: 'إعدادات المتجر', icon: 'settings', to: '/settings' },
            ].map((link) => (
              <a key={link.label} href={link.to} className="flex items-center gap-2.5 rounded-xl border border-line/70 bg-panel2/40 px-3 py-2.5 text-xs font-bold text-muted transition hover:border-brand/40 hover:text-ink">
                <Icon name={link.icon} size={16} className="text-brand-cyan" /> {link.label}
                <Icon name="chevron-left" size={14} className="ms-auto" />
              </a>
            ))}
          </div>
        </section>
      </div>

      <section className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 className="text-sm font-extrabold">أحدث الطلبات</h2>
          <span className="text-[0.62rem] text-muted">آخر 24 ساعة</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-start text-xs">
            <thead className="bg-panel2/50 text-[0.62rem] text-muted">
              <tr>
                <th className="px-4 py-2.5 text-start font-semibold">الطلب</th>
                <th className="px-4 py-2.5 text-start font-semibold">العميل</th>
                <th className="px-4 py-2.5 text-start font-semibold">المنتج</th>
                <th className="px-4 py-2.5 text-start font-semibold">المبلغ</th>
                <th className="px-4 py-2.5 text-start font-semibold">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {merchantOrders.map((order) => (
                <tr key={order.id} className="transition hover:bg-panel2/30">
                  <td className="px-4 py-3 font-display font-bold">{order.id}</td>
                  <td className="px-4 py-3 text-muted">{order.customer}</td>
                  <td className="px-4 py-3">{order.product}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
