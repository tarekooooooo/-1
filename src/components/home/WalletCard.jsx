import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { format } from '../../lib/currency';
import Icon from '../ui/Icon';

export default function WalletCard() {
  const { wallet, currency, transactions } = useApp();
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-[#12224a] via-[#0d1836] to-[#1b1142] p-5">
      <div className="pointer-events-none absolute -end-8 -top-10 h-32 w-32 rounded-full bg-brand/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -start-8 h-32 w-32 rounded-full bg-brand-violet/30 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-extrabold">
          <Icon name="wallet" size={18} className="text-brand-cyan" /> المحفظة
        </span>
        <span className="badge border border-white/15 bg-white/5 text-[0.6rem] text-white/80">SOLO Wallet</span>
      </div>

      <div className="relative mt-4">
        <p className="text-[0.68rem] text-white/60">الرصيد الحالي</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-display text-2xl font-extrabold tracking-wide text-white">
            {visible ? format(wallet, currency) : '********'}
          </span>
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="text-white/60 transition hover:text-white"
            aria-label={visible ? 'إخفاء الرصيد' : 'إظهار الرصيد'}
          >
            <Icon name={visible ? 'eye-off' : 'eye'} size={17} />
          </button>
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-2">
        <Link to="/wallet?action=deposit" className="btn-green py-2 text-xs">
          <Icon name="plus" size={15} /> شحن
        </Link>
        <Link to="/wallet?action=withdraw" className="btn-violet py-2 text-xs">
          <Icon name="arrow-up" size={15} /> سحب
        </Link>
      </div>

      <div className="relative mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
        {[
          { label: 'طرق الدفع', icon: 'credit-card', to: '/wallet?tab=methods' },
          { label: 'سجل العمليات', icon: 'history', to: '/wallet' },
          { label: 'الأمان', icon: 'shield', to: '/settings' },
        ].map((action) => (
          <Link key={action.label} to={action.to} className="flex flex-col items-center gap-1.5 text-center">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-brand-cyan">
              <Icon name={action.icon} size={16} />
            </span>
            <span className="text-[0.6rem] font-semibold text-white/65">{action.label}</span>
          </Link>
        ))}
      </div>

      <div className="relative mt-4 border-t border-white/10 pt-3">
        <p className="mb-2 text-[0.62rem] font-bold text-white/50">أحدث العمليات</p>
        <ul className="space-y-2">
          {transactions.slice(0, 2).map((tx) => (
            <li key={tx.id} className="flex items-center justify-between text-[0.65rem]">
              <span className="truncate text-white/75">{tx.title} · {tx.sub}</span>
              <span dir="ltr" className={tx.amount > 0 ? 'font-bold text-brand-green' : 'font-bold text-white/80'}>
                {tx.amount > 0 ? '+' : '-'}
                {format(Math.abs(tx.amount), currency)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
