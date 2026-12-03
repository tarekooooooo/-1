import { useState } from 'react';
import { currencies } from '../lib/currency';
import { useApp } from '../lib/store';
import Icon from '../components/ui/Icon';

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-xl border border-line/70 bg-panel2/40 px-3 py-3"
      aria-pressed={checked}
      aria-label={label}
    >
      <span className="text-xs font-bold text-muted">{label}</span>
      <span className={`relative h-5 w-10 rounded-full transition ${checked ? 'bg-brand' : 'bg-line'}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${checked ? 'start-0.5' : 'start-[1.35rem]'}`} />
      </span>
    </button>
  );
}

export default function Settings() {
  const { theme, setTheme, currency, setCurrency, toast } = useApp();
  const [notifications, setNotifications] = useState(true);
  const [promos, setPromos] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [pin, setPin] = useState(false);

  return (
    <div className="container-x space-y-5 py-6">
      <header>
        <p className="eyebrow">Settings</p>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">الإعدادات</h1>
        <p className="mt-1 text-xs text-muted">خصّص تجربتك، عملتك، وأمان حسابك.</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="sun" size={17} className="text-brand-gold" /> المظهر
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[
              { id: 'dark', label: 'الوضع الداكن', icon: 'moon' },
              { id: 'light', label: 'الوضع الفاتح', icon: 'sun' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setTheme(mode.id)}
                className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition ${
                  theme === mode.id ? 'border-brand bg-brand/10' : 'border-line/80 bg-panel2/40'
                }`}
              >
                <span className={`grid h-10 w-10 place-items-center rounded-full ${theme === mode.id ? 'bg-brand text-white' : 'bg-panel2 text-muted'}`}>
                  <Icon name={mode.icon} size={19} />
                </span>
                <span className="text-xs font-bold">{mode.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="globe" size={17} className="text-brand-cyan" /> العملة واللغة
          </h2>
          <label className="mt-3 block">
            <span className="label">عملة العرض</span>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="input">
              {currencies.map((item) => (
                <option key={item.code} value={item.code} className="bg-panel">
                  {item.label} ({item.code})
                </option>
              ))}
            </select>
          </label>
          <label className="mt-3 block">
            <span className="label">اللغة</span>
            <select className="input" defaultValue="ar">
              <option value="ar" className="bg-panel">العربية</option>
              <option value="en" className="bg-panel">English</option>
            </select>
          </label>
        </section>

        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="bell" size={17} className="text-brand-violet" /> الإشعارات
          </h2>
          <div className="mt-3 space-y-2">
            <Switch checked={notifications} onChange={setNotifications} label="إشعارات الطلبات والتسليم" />
            <Switch checked={promos} onChange={setPromos} label="عروض وخصومات المتجر" />
          </div>
        </section>

        <section className="card p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="shield" size={17} className="text-brand-green" /> الأمان
          </h2>
          <div className="mt-3 space-y-2">
            <Switch checked={twoFactor} onChange={setTwoFactor} label="التحقق بخطوتين (2FA)" />
            <Switch checked={pin} onChange={setPin} label="رمز PIN للمحفظة" />
          </div>
          <button type="button" onClick={() => toast('تم حفظ الإعدادات')} className="btn-primary mt-4 w-full">
            حفظ التغييرات
          </button>
        </section>
      </div>
    </div>
  );
}
