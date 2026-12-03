import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../lib/store';
import { format } from '../lib/currency';
import Icon from '../components/ui/Icon';

export default function Checkout() {
  const { items, subtotal, currency, wallet, placeOrder } = useApp();
  const [placed, setPlaced] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', method: 'card', notes: '' });

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const methods = [
    { id: 'card', title: 'بطاقة بنكية', note: 'Visa / Mastercard', icon: 'credit-card' },
    { id: 'wallet', title: 'محفظة SOLO', note: format(wallet, currency), icon: 'wallet' },
    { id: 'google-play', title: 'Google Play', note: 'بطاقة رقمية', icon: 'cards' },
  ];

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return setError('أدخل اسمك الكامل للمتابعة.');
    if (!form.email.includes('@')) return setError('أدخل بريداً إلكترونياً صالحاً.');
    setError('');
    const result = placeOrder({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      method: methods.find((m) => m.id === form.method)?.title,
      notes: form.notes.trim(),
      payWithWallet: form.method === 'wallet',
    });
    if (!result.ok) return setError(result.error);
    setPlaced(result.order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (placed) {
    return (
      <div className="container-x flex min-h-[70vh] flex-col items-center justify-center py-12 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-green/15 text-brand-green ring-1 ring-brand-green/40">
          <Icon name="check" size={30} />
        </span>
        <p className="eyebrow mt-5">تم استلام طلبك</p>
        <h1 className="mt-2 text-3xl font-extrabold">شكراً لك!</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          رقم طلبك <span className="font-bold text-ink">{placed.number}</span> — أرسلنا التفاصيل إلى{' '}
          <span className="font-bold text-ink">{placed.email}</span>. سيصل طلبك خلال دقائق.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/orders" className="btn-primary">متابعة الطلب</Link>
          <Link to="/store" className="btn-ghost">مواصلة التسوق</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center gap-4 py-12 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-panel2 text-muted">
          <Icon name="cart" size={28} />
        </span>
        <h1 className="text-2xl font-extrabold">سلتك فارغة</h1>
        <p className="text-sm text-muted">تصفح الألعاب والبطاقات واختر الباقة التي تناسبك.</p>
        <Link to="/store" className="btn-primary mt-2">تصفح المتجر</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-6">
      <p className="eyebrow">الخطوة الأخيرة</p>
      <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">إتمام الشراء</h1>

      <form onSubmit={submit} className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="space-y-5">
          <section className="card p-4 sm:p-5">
            <h2 className="text-sm font-extrabold">بيانات التواصل</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="label">الاسم الكامل</span>
                <input value={form.name} onChange={update('name')} className="input" placeholder="اسمك" />
              </label>
              <label className="block">
                <span className="label">البريد الإلكتروني</span>
                <input type="email" value={form.email} onChange={update('email')} className="input" placeholder="name@email.com" />
              </label>
              <label className="block sm:col-span-2">
                <span className="label">رقم الهاتف (اختياري)</span>
                <input value={form.phone} onChange={update('phone')} className="input" placeholder="+218 …" />
              </label>
            </div>
          </section>

          <section className="card p-4 sm:p-5">
            <h2 className="text-sm font-extrabold">طريقة الدفع</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {methods.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-3 transition ${
                    form.method === method.id ? 'border-brand bg-brand/10' : 'border-line/80 bg-panel2/40'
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
                  <span className="flex items-center gap-2 text-xs font-bold">
                    <Icon name={method.icon} size={16} className="text-brand-cyan" /> {method.title}
                  </span>
                  <span className="text-[0.62rem] text-muted">{method.note}</span>
                </label>
              ))}
            </div>
          </section>

          <label className="block">
            <span className="label">ملاحظات (اختياري)</span>
            <textarea value={form.notes} onChange={update('notes')} rows={3} className="input resize-none" placeholder="أي تفاصيل إضافية عن طلبك…" />
          </label>
        </div>

        <aside className="card h-fit p-4 sm:p-5 lg:sticky lg:top-24">
          <h2 className="text-sm font-extrabold">ملخص الطلب</h2>
          <ul className="mt-3 divide-y divide-line/70">
            {items.map((item) => (
              <li key={item.id} className="flex gap-3 py-3">
                <img src={item.image} alt="" className="h-14 w-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-xs font-bold">{item.gameTitle}</p>
                  <p className="text-[0.65rem] text-muted">{item.packageLabel} · ×{item.qty}</p>
                </div>
                <span className="text-xs font-bold">{format(item.price * item.qty, currency)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3 space-y-2 border-t border-line/70 pt-3 text-xs">
            <div className="flex items-center justify-between text-muted">
              <span>المجموع الفرعي</span>
              <span>{format(subtotal, currency)}</span>
            </div>
            <div className="flex items-center justify-between text-muted">
              <span>رسوم الخدمة</span>
              <span className="text-brand-green">مجاناً</span>
            </div>
            <div className="flex items-center justify-between border-t border-line/70 pt-2 text-sm font-extrabold">
              <span>الإجمالي</span>
              <span className="text-brand-cyan">{format(subtotal, currency)}</span>
            </div>
          </div>

          {error && <p className="mt-3 text-xs font-semibold text-brand-red">{error}</p>}

          <button type="submit" className="btn-primary mt-4 w-full">تأكيد الطلب</button>
          <p className="mt-3 text-center text-[0.62rem] leading-relaxed text-muted">
            بالمتابعة أنت توافق على شروط الخدمة وسياسة الاسترجاع.
          </p>
        </aside>
      </form>
    </div>
  );
}
