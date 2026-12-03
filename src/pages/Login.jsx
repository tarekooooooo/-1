import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../lib/store';
import Logo from '../components/Logo';
import Icon from '../components/ui/Icon';

export default function Login() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const submit = (event) => {
    event.preventDefault();
    toast('تم تسجيل الدخول بنجاح', 'success');
    navigate('/');
  };

  return (
    <div className="container-x grid min-h-[calc(100vh-5rem)] items-center gap-8 py-10 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden rounded-3xl border border-line/70 bg-gradient-to-br from-[#0b1430] via-[#0a0f22] to-[#1b1142] p-8 lg:block">
        <div className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-brand/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -start-10 h-56 w-56 rounded-full bg-brand-violet/25 blur-3xl" />
        <Logo size={56} tagline />
        <h1 className="mt-10 max-w-sm text-3xl font-extrabold leading-snug">
          مرحباً بعودتك إلى <span className="text-gradient">SOLO</span>
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          سجّل دخولك للوصول إلى محفظتك، طلباتك، وبطولاتك — كل شيء في مكان واحد.
        </p>
        <ul className="mt-8 space-y-3 text-xs text-muted">
          {['شحن فوري لكل الألعاب', 'محفظة رقمية آمنة', 'دعم على مدار الساعة'].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-green/15 text-brand-green">
                <Icon name="check" size={13} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto w-full max-w-md">
        <div className="card p-6">
          <div className="mb-6 flex flex-col items-center text-center lg:hidden">
            <Logo size={48} tagline />
          </div>
          <h2 className="text-xl font-extrabold">تسجيل الدخول</h2>
          <p className="mt-1 text-xs text-muted">أدخل بياناتك للمتابعة إلى المتجر.</p>

          <form onSubmit={submit} className="mt-5 space-y-3">
            <label className="block">
              <span className="label">البريد الإلكتروني أو الهاتف</span>
              <input
                type="text"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input"
                placeholder="name@email.com"
              />
            </label>
            <label className="block">
              <span className="label">كلمة المرور</span>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input"
                placeholder="••••••••"
              />
            </label>

            <div className="flex items-center justify-between text-[0.65rem]">
              <label className="flex items-center gap-1.5 text-muted">
                <input type="checkbox" className="accent-[#2f7bff]" defaultChecked /> تذكرني
              </label>
              <button type="button" onClick={() => toast('أدخل بريدك لإرسال رابط الاستعادة')} className="font-bold text-brand-cyan">
                نسيت كلمة المرور؟
              </button>
            </div>

            <button type="submit" className="btn-primary w-full">تسجيل الدخول</button>
          </form>

          <div className="my-5 flex items-center gap-3 text-[0.6rem] text-muted">
            <span className="h-px flex-1 bg-line" /> أو تابع باستخدام <span className="h-px flex-1 bg-line" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => toast('تسجيل الدخول عبر Google')} className="btn-ghost py-2.5 text-xs">
              <Icon name="globe" size={15} /> Google
            </button>
            <button type="button" onClick={() => toast('تسجيل الدخول عبر Apple')} className="btn-ghost py-2.5 text-xs">
              <Icon name="apple" size={15} /> Apple
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-muted">
            ليس لديك حساب؟{' '}
            <button type="button" onClick={() => toast('سيتم تفعيل إنشاء الحساب قريباً')} className="font-bold text-brand-cyan">
              أنشئ حساباً جديداً
            </button>
          </p>
        </div>

        <p className="mt-4 text-center text-[0.62rem] text-muted">
          <Link to="/" className="hover:text-ink">العودة إلى المتجر</Link>
        </p>
      </div>
    </div>
  );
}
