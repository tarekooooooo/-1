import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginLocal } from '../lib/api.js';

export default function Login() {
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const login = () => {
    if (!name.trim()) return;
    loginLocal(name.trim());
    navigate('/profile');
  };
  return (
    <div className="mx-auto max-w-md space-y-4 rounded-3xl border border-slate-800 bg-slate-900 p-6">
      <h1 className="text-2xl font-black">تسجيل الدخول</h1>
      <p className="text-sm text-slate-400">
        في التطبيق الأصلي يتم تسجيل الدخول عبر Base44 بنافذة منبثقة. هذه
        النسخة تستخدم دخولاً محلياً لأغراض التجربة فقط.
      </p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="اسمك"
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2"
      />
      <button onClick={login} className="w-full rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950">
        دخول
      </button>
    </div>
  );
}
