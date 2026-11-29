import { useState } from 'react';
import { getCurrentUser } from '../lib/api.js';
import { formatPrice, getCurrentCurrency } from '../lib/currency.js';

export default function Wallet() {
  const user = getCurrentUser();
  const [balance, setBalance] = useState(user?.walletBalance ?? 0);
  const [amount, setAmount] = useState('');
  const [transactions, setTransactions] = useState([
    { id: 'tx1', label: 'شحن رصيد', value: 20, date: '2026-11-20' },
    { id: 'tx2', label: 'شراء شدات ببجي', value: -4.99, date: '2026-11-22' },
  ]);
  const currency = getCurrentCurrency().code;
  const topUp = () => {
    const value = parseFloat(amount);
    if (!value || value <= 0) return;
    setBalance((b) => b + value);
    setTransactions((t) => [
      { id: `tx-${Date.now()}`, label: 'شحن رصيد', value, date: new Date().toISOString().slice(0, 10) },
      ...t,
    ]);
    setAmount('');
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">المحفظة</h1>
      <div className="rounded-3xl bg-gradient-to-l from-violet-700 to-amber-500 p-6">
        <p className="text-sm text-slate-200">رصيدك الحالي</p>
        <p className="text-4xl font-black">{formatPrice(balance, currency)}</p>
        {user && <p className="mt-1 text-sm">مرحباً، {user.name}</p>}
      </div>
      <div className="flex gap-2">
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          min="1"
          placeholder="المبلغ بالدولار"
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2"
        />
        <button onClick={topUp} className="rounded-xl bg-amber-400 px-6 py-2 font-bold text-slate-950">
          شحن الرصيد
        </button>
      </div>
      <h2 className="text-lg font-bold">المعاملات</h2>
      <div className="space-y-2">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
            <div>
              <p className="font-bold">{tx.label}</p>
              <p className="text-xs text-slate-400">{tx.date}</p>
            </div>
            <span className={`font-bold ${tx.value >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {tx.value >= 0 ? '+' : ''}{formatPrice(tx.value, currency)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
