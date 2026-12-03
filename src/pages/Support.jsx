import { useState } from 'react';
import { faqs } from '../lib/catalog';
import { useApp } from '../lib/store';
import Icon from '../components/ui/Icon';

const channels = [
  { title: 'الدردشة المباشرة', sub: 'متاحة 24/7', icon: 'headset', color: '#2f7bff' },
  { title: 'البريد الإلكتروني', sub: 'support@solo.store', icon: 'mail', color: '#8b5cf6' },
  { title: 'واتساب', sub: '+218 91 000 0000', icon: 'phone', color: '#10b981' },
];

export default function Support() {
  const { toast } = useApp();
  const [open, setOpen] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (event) => {
    event.preventDefault();
    toast('تم إرسال رسالتك، سنعود إليك خلال 24 ساعة', 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="container-x space-y-6 py-6">
      <header>
        <p className="eyebrow">Support</p>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">المساعدة والدعم</h1>
        <p className="mt-1 text-xs text-muted">نحن هنا لمساعدتك في أي وقت — اختر القناة الأنسب لك.</p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {channels.map((channel) => (
          <div key={channel.title} className="card flex items-center gap-3 p-4">
            <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ backgroundColor: `${channel.color}22`, color: channel.color }}>
              <Icon name={channel.icon} size={20} />
            </span>
            <div>
              <p className="text-sm font-bold">{channel.title}</p>
              <p className="text-[0.65rem] text-muted">{channel.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="info" size={17} className="text-brand-cyan" /> الأسئلة الشائعة
          </h2>
          <div className="mt-3 divide-y divide-line/60">
            {faqs.map((faq, index) => (
              <div key={faq.q} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpen(open === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-3 py-1 text-start"
                >
                  <span className="text-xs font-bold">{faq.q}</span>
                  <Icon name="chevron-down" size={16} className={`shrink-0 text-muted transition ${open === index ? 'rotate-180' : ''}`} />
                </button>
                {open === index && <p className="mt-1 text-[0.68rem] leading-relaxed text-muted">{faq.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="mail" size={17} className="text-brand-violet" /> أرسل رسالة
          </h2>
          <form onSubmit={submit} className="mt-3 space-y-3">
            <label className="block">
              <span className="label">الاسم</span>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="input" placeholder="اسمك" />
            </label>
            <label className="block">
              <span className="label">البريد الإلكتروني</span>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="input" placeholder="name@email.com" />
            </label>
            <label className="block">
              <span className="label">رسالتك</span>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                rows={4}
                className="input resize-none"
                placeholder="كيف يمكننا مساعدتك؟"
              />
            </label>
            <button type="submit" className="btn-primary w-full">إرسال</button>
          </form>
        </section>
      </div>
    </div>
  );
}
