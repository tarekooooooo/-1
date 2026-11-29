import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../lib/api.js';

export default function Profile() {
  const user = getCurrentUser();
  const navigate = useNavigate();
  if (!user) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-black">حسابي</h1>
        <p className="text-slate-400">لم تسجّل دخولك بعد.</p>
        <Link to="/login" className="inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-slate-950">
          تسجيل الدخول
        </Link>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">حسابي</h1>
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-lg font-bold">{user.name}</p>
        <p className="text-sm text-slate-400">الدور: {user.role === 'admin' ? 'مسؤول' : 'مستخدم'}</p>
        <p className="text-sm text-slate-400">الرصيد: ${user.walletBalance ?? 0}</p>
      </div>
      <div className="flex gap-2">
        <Link to="/orders" className="rounded-xl border border-slate-700 px-4 py-2">طلباتي</Link>
        <Link to="/wallet" className="rounded-xl border border-slate-700 px-4 py-2">محفظتي</Link>
        {user.role === 'admin' && (
          <Link to="/admin" className="rounded-xl border border-slate-700 px-4 py-2">لوحة التحكم</Link>
        )}
        <button
          onClick={() => { logout(); navigate('/'); }}
          className="rounded-xl bg-red-500/20 px-4 py-2 text-red-400"
        >
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
}
