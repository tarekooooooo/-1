import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../lib/store';
import { format } from '../lib/currency';
import Icon from '../components/ui/Icon';

const quickAmounts = [5, 10, 25, 50, 100];

function AmountModal({ mode, onClose }) {
  const { deposit, withdraw, currency, wallet, toast } = useApp();
  const [amount, setAmount] = useState(25);
  const [method, setMethod] = useState(mode === 'deposit' ? 'بطاقة بنكية' : 'نفس وسيلة الشحن');

  const submit = (event) => {
    event.preventDefault();
    const ok = mode === 'deposit' ? deposit(amount, method) : withdraw(amount, method);
    if (ok) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
      <button type="button" aria-label="إغلاق" onClick={onClose} className="absolute inset-0" />
      <form onSubmit={submit} className="card relative w-full max-w-md space-y-4 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold">
            {mode === 'deposit' ? 'شحن الرصيد' : 'سحب الرصيد'}
          </h2>
          <button type="button" onClick={onClose} className="icon-btn h-8 w-8" aria-label="إغلاق">
            <Icon name="close" size={16} />
          </button>
        </div>

        <p className="text-[0.68rem] text-muted">
          الرصيد الحالي: <span className="font-bold text-ink">{format(wallet, currency)}</span>
        </p>

        <label className="block">
          <span className="label">المبلغ (USD)</span>
          <input
            type="number"
            min="1"
            step="1"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="input text-lg font-bold"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          {quickAmounts.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setAmount(value)}
              className={`chip ${amount === value ? 'chip-active' : ''}`}
            >
              {value}$
            </button>
          ))}
        </div>

        <label className="block">
          <span className="label">الطريقة</span>
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="input">
            <option className="bg-panel">بطاقة بنكية</option>
            <option className="bg-panel">محفظة SOLO</option>
            <option className="bg-panel">Google Play</option>
            <option className="bg-panel">نفس وسيلة الشحن</option>
          </select>
        </label>

        <button type="submit" className={mode === 'deposit' ? 'btn-green w-full' : 'btn-violet w-full'}>
          <Icon name={mode === 'deposit' ? 'arrow-down' : 'arrow-up'} size={16} />
          {mode === 'deposit' ? 'تأكيد الشحن' : 'تأكيد السحب'}
        </button>
      </form>
    </div>
  );
}

const txIcon = {
  purchase: { icon: 'cart', color: '#2f7bff' },
  deposit: { icon: 'arrow-down', color: '#10b981' },
  withdraw: { icon: 'arrow-up', color: '#8b5cf6' },
};

export default function Wallet() {
  const { wallet, currency, transactions, toast } = useApp();
  const [params, setParams] = useSearchParams();
  const [modal, setModal] = useState(null);
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const action = params.get('action');
    if (action === 'deposit' || action === 'withdraw') setModal(action);
  }, [params]);

  const closeModal = () => {
    setModal(null);
    if (params.get('action')) {
      const next = new URLSearchParams(params);
      next.delete('action');
      setParams(next, { replace: true });
    }
  };

  const filtered = filter === 'all' ? transactions : transactions.filter((tx) => tx.type === filter);

  return (
    <div className="container-x space-y-5 py-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow">SOLO Wallet</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">المحفظة</h1>
        </div>
        <Link to="/gift-cards" className="btn-ghost">
          <Icon name="gift" size={16} /> بطاقة هدية
        </Link>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-[#12224a] via-[#0d1836] to-[#1b1142] p-5 sm:p-6">
          <div className="pointer-events-none absolute -end-10 -top-12 h-40 w-40 rounded-full bg-brand/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-14 -start-10 h-40 w-40 rounded-full bg-brand-violet/30 blur-3xl" />

          <div className="relative flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-extrabold">
              <Icon name="wallet" size={18} className="text-brand-cyan" /> الرصيد الحالي
            </span>
            <span className="badge border border-white/15 bg-white/5 text-[0.6rem] text-white/80">USD · SOLO</span>
          </div>

          <div className="relative mt-3 flex items-center gap-3">
            <span className="font-display text-3xl font-extrabold text-white">
              {visible ? format(wallet, currency) : '********'}
            </span>
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className="text-white/60 transition hover:text-white"
              aria-label={visible ? 'إخفاء الرصيد' : 'إظهار الرصيد'}
            >
              <Icon name={visible ? 'eye-off' : 'eye'} size={18} />
            </button>
          </div>
          <p className="relative mt-1 text-[0.65rem] text-white/55">آخر تحديث: الآن · محفظة آمنة ومشفّرة</p>

          <div className="relative mt-5 grid grid-cols-2 gap-2 sm:max-w-sm">
            <button type="button" onClick={() => setModal('deposit')} className="btn-green py-2.5 text-xs">
              <Icon name="plus" size={16} /> شحن
            </button>
            <button type="button" onClick={() => setModal('withdraw')} className="btn-violet py-2.5 text-xs">
              <Icon name="arrow-up" size={16} /> سحب
            </button>
          </div>

          <div className="relative mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
            {[
              { label: 'طرق الدفع', icon: 'credit-card' },
              { label: 'سجل العمليات', icon: 'history' },
              { label: 'الأمان', icon: 'shield' },
            ].map((action) => (
              <div key={action.label} className="flex flex-col items-center gap-1.5">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-brand-cyan">
                  <Icon name={action.icon} size={17} />
                </span>
                <span className="text-[0.62rem] font-semibold text-white/65">{action.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-extrabold">
                <Icon name="credit-card" size={17} className="text-brand-cyan" /> طرق الدفع
              </h2>
              <button type="button" onClick={() => toast('سيتم إضافة طريقة دفع جديدة قريباً')} className="text-[0.65rem] font-bold text-brand-cyan">
                إضافة
              </button>
            </div>
            <ul className="mt-3 space-y-2">
              {[
                { name: 'Visa •• 4242', sub: 'افتراضية', color: '#2f7bff' },
                { name: 'Mastercard •• 8821', sub: 'احتياطية', color: '#f59e0b' },
                { name: 'Google Play', sub: 'بطاقة رقمية', color: '#22c55e' },
              ].map((card) => (
                <li key={card.name} className="flex items-center gap-3 rounded-xl border border-line/70 bg-panel2/40 px-3 py-2.5">
                  <span className="grid h-8 w-11 place-items-center rounded-md" style={{ backgroundColor: `${card.color}22`, color: card.color }}>
                    <Icon name="credit-card" size={15} />
                  </span>
                  <span className="flex-1 text-xs font-bold">{card.name}</span>
                  <span className="text-[0.6rem] text-muted">{card.sub}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-4">
            <h2 className="flex items-center gap-2 text-sm font-extrabold">
              <Icon name="shield" size={17} className="text-brand-green" /> الأمان
            </h2>
            <p className="mt-1 text-[0.65rem] text-muted">حماية إضافية لرصيدك وعملياتك.</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[0.65rem]">
              <Link to="/settings" className="rounded-xl border border-line/70 bg-panel2/40 px-3 py-2 font-bold hover:border-brand/40">
                رمز PIN
              </Link>
              <Link to="/settings" className="rounded-xl border border-line/70 bg-panel2/40 px-3 py-2 font-bold hover:border-brand/40">
                التحقق بخطوتين
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="history" size={17} className="text-brand-violet" /> أحدث العمليات
          </h2>
          <div className="flex gap-1.5">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'deposit', label: 'شحن' },
              { id: 'withdraw', label: 'سحب' },
              { id: 'purchase', label: 'شراء' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-2.5 py-1 text-[0.65rem] font-bold transition ${
                  filter === tab.id ? 'bg-brand/15 text-brand-cyan' : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-8 text-center text-xs text-muted">لا توجد عمليات في هذا التصنيف.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line/60">
            {filtered.map((tx) => {
              const meta = txIcon[tx.type] || txIcon.purchase;
              return (
                <li key={tx.id} className="flex items-center gap-3 py-3">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl"
                    style={{ backgroundColor: `${meta.color}22`, color: meta.color }}
                  >
                    <Icon name={meta.icon} size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold">{tx.title}</p>
                    <p className="truncate text-[0.62rem] text-muted">
                      {tx.sub} · <span dir="ltr">{new Date(tx.date).toLocaleDateString('en-GB')}</span>
                    </p>
                  </div>
                  <div className="text-end">
                    <p dir="ltr" className={`text-xs font-extrabold ${tx.amount > 0 ? 'text-brand-green' : 'text-ink'}`}>
                      {tx.amount > 0 ? '+' : '-'}
                      {format(Math.abs(tx.amount), currency)}
                    </p>
                    <p className="text-[0.58rem] text-muted">{tx.status}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {modal && <AmountModal mode={modal} onClose={closeModal} />}
    </div>
  );
}
