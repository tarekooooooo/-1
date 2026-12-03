import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { format } from '../lib/currency';
import { orderNumber, saveOrder } from '../lib/orders';

const methods = [
  { id: 'card', title: 'بطاقة مصرفية', note: 'Visa · Mastercard' },
  { id: 'local', title: 'دفع محلي', note: 'تحويل بنكي داخل ليبيا' },
  { id: 'crypto', title: 'عملات رقمية', note: 'USDT · BTC' },
];

export default function Checkout() {
  const { items, total, currency, clear } = useCart();
  const [placed, setPlaced] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', method: 'card', notes: '' });

  const update = (key) => (event) =>
    setForm((previous) => ({ ...previous, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setError('أدخل اسمك الكامل للمتابعة.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('أدخل بريداً إلكترونياً صالحاً.');
      return;
    }
    const order = {
      number: orderNumber(),
      date: new Date().toISOString(),
      items,
      total,
      currency,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      method: methods.find((item) => item.id === form.method)?.title,
      notes: form.notes.trim(),
      status: 'قيد التنفيذ',
    };
    saveOrder(order);
    clear();
    setPlaced(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (placed) {
    return (
      <div className="container-x flex min-h-[80vh] flex-col items-center justify-center pb-20 pt-[120px] text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold font-display text-2xl text-basalt">
          ✓
        </span>
        <p className="eyebrow mt-6">تم استلام طلبك</p>
        <h1 className="mt-3 font-display text-3xl font-semibold md:text-4xl">شكراً لك!</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-basalt/60">
          رقم طلبك <span className="font-bold text-basalt">{placed.number}</span> — أرسلنا التفاصيل إلى{' '}
          <span className="font-bold text-basalt">{placed.email}</span>. سيصل طلبك خلال دقائق.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/orders" className="btn-dark">
            متابعة الطلب
          </Link>
          <Link to="/store" className="btn-ghost">
            مواصلة التسوق
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-[120px] text-center">
        <p className="eyebrow">السلة فارغة</p>
        <h1 className="mt-3 font-display text-3xl font-semibold">لم تختر شيئاً بعد</h1>
        <p className="mt-3 max-w-sm text-sm text-basalt/55">
          تصفح الألعاب والبطاقات واختر الباقة التي تناسبك.
        </p>
        <Link to="/store" className="btn-gold mt-8">
          تصفح المتجر
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-[76px]">
      <div className="container-x py-12 md:py-16">
        <p className="eyebrow">الخطوة الأخيرة</p>
        <h1 className="mt-2 font-display text-3xl font-semibold md:text-5xl">إتمام الشراء</h1>

        <form onSubmit={submit} className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div className="space-y-8">
            <section>
              <h2 className="text-xs font-bold tracking-widest text-basalt/50">بيانات التواصل</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs text-basalt/55">الاسم الكامل</span>
                  <input value={form.name} onChange={update('name')} className="field mt-2" placeholder="اسمك" />
                </label>
                <label className="block">
                  <span className="text-xs text-basalt/55">البريد الإلكتروني</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    className="field mt-2"
                    placeholder="name@email.com"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs text-basalt/55">رقم الهاتف (اختياري)</span>
                  <input
                    value={form.phone}
                    onChange={update('phone')}
                    className="field mt-2"
                    placeholder="+218 …"
                  />
                </label>
              </div>
            </section>

            <section>
              <h2 className="text-xs font-bold tracking-widest text-basalt/50">طريقة الدفع</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {methods.map((method) => (
                  <label
                    key={method.id}
                    className={`cursor-pointer border p-4 transition-colors ${
                      form.method === method.id ? 'border-gold bg-sand' : 'border-basalt/15'
                    }`}
                  >
                    <input
                      type="radio"
                      name="method"
                      value={method.id}
                      checked={form.method === method.id}
                      onChange={update('method')}
                      className="sr-only"
                    />
                    <span className="block text-sm font-semibold">{method.title}</span>
                    <span className="mt-1 block text-[0.7rem] text-basalt/50">{method.note}</span>
                  </label>
                ))}
              </div>
            </section>

            <label className="block">
              <span className="text-xs font-bold tracking-widest text-basalt/50">ملاحظات (اختياري)</span>
              <textarea
                value={form.notes}
                onChange={update('notes')}
                rows={3}
                className="field mt-2 resize-none"
                placeholder="أي تفاصيل إضافية عن طلبك…"
              />
            </label>
          </div>

          <aside className="h-fit border border-basalt/10 bg-sand p-6 lg:sticky lg:top-[100px]">
            <h2 className="text-xs font-bold tracking-widest text-basalt/50">ملخص الطلب</h2>
            <ul className="mt-4 divide-y divide-basalt/10">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 py-3">
                  <img src={item.image} alt="" className="h-14 w-12 object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{item.gameTitle}</p>
                    <p className="text-xs text-basalt/50">
                      {item.packageLabel} · ×{item.qty}
                    </p>
                  </div>
                  <span className="text-xs font-semibold">{format(item.price * item.qty, currency)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-basalt/10 pt-4">
              <span className="text-sm text-basalt/60">الإجمالي</span>
              <span className="font-display text-xl font-semibold">{format(total, currency)}</span>
            </div>

            {error && <p className="mt-3 text-xs font-semibold text-red-700">{error}</p>}

            <button type="submit" className="btn-gold mt-5 w-full">
              تأكيد الطلب
            </button>
            <p className="mt-3 text-center text-[0.65rem] leading-relaxed text-basalt/45">
              بالمتابعة أنت توافق على شروط الخدمة وسياسة الاسترجاع.
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
