import { useEffect, useState } from 'react';
import { api, getCurrentUser } from '../lib/api.js';

const SECTIONS = [
  { id: 'users', label: 'المستخدمون' },
  { id: 'products', label: 'المنتجات' },
  { id: 'orders', label: 'الطلبات' },
  { id: 'currencies', label: 'العملات' },
  { id: 'tournaments', label: 'البطولات' },
  { id: 'support', label: 'الدعم' },
  { id: 'settings', label: 'الإعدادات' },
];

export default function Admin() {
  const user = getCurrentUser();
  const [section, setSection] = useState('products');
  const [products, setProducts] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [currencies, setCurrencies] = useState([]);
  useEffect(() => {
    api.entities.Product.list().then(setProducts);
    api.entities.Tournament.list().then(setTournaments);
    api.entities.Currency.list().then(setCurrencies);
  }, []);

  // Access control is enforced by the server in the original app
  // ("Access not granted"); here it is a local role check with the
  // same message.
  if (!user || user.role !== 'admin') {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center">
        <h1 className="text-2xl font-black">لوحة SOLO</h1>
        <p className="mt-2 text-red-400">Access not granted</p>
        <p className="mt-1 text-sm text-slate-400">
          هذه الصفحة للمسؤولين فقط. سجّل دخولك بحساب مسؤول للمتابعة.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">لوحة SOLO</h1>
      <div className="flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSection(s.id)}
            className={`rounded-full px-3 py-1 text-sm ${section === s.id ? 'bg-amber-400 font-bold text-slate-950' : 'bg-slate-800'}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {section === 'products' && (
        <div className="space-y-2">
          {products.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
              <span>{p.title} — {p.variant}</span>
              <span className="font-bold text-emerald-400">${p.price}</span>
            </div>
          ))}
        </div>
      )}
      {section === 'tournaments' && (
        <div className="space-y-2">
          {tournaments.map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
              <span>{t.title}</span>
              <span>جائزة ${t.prize}</span>
            </div>
          ))}
        </div>
      )}
      {section === 'currencies' && (
        <div className="space-y-2">
          <p className="font-bold">أسعار الصرف — لوحة SOLO</p>
          {currencies.map((c) => (
            <div key={c.code} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
              <span>{c.name} ({c.code})</span>
              <span>1$ = {c.rate} {c.code}</span>
            </div>
          ))}
        </div>
      )}
      {section === 'users' && <p className="text-slate-400">قائمة المستخدمين تُجلب من الخادم في التطبيق الأصلي.</p>}
      {section === 'orders' && <p className="text-slate-400">قائمة الطلبات تُجلب من الخادم في التطبيق الأصلي.</p>}
      {section === 'support' && <p className="text-slate-400">تذاكر الدعم الفني تظهر هنا.</p>}
      {section === 'settings' && <p className="text-slate-400">إعدادات المتجر: الاسم، العملات المفعّلة، طرق الدفع.</p>}
    </div>
  );
}
