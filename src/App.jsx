import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import BottomNav from './components/BottomNav.jsx';
import Home from './pages/Home.jsx';
import Store from './pages/Store.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Orders from './pages/Orders.jsx';
import Wallet from './pages/Wallet.jsx';
import Community from './pages/Community.jsx';
import Tournaments from './pages/Tournaments.jsx';
import GiftCards from './pages/GiftCards.jsx';
import Profile from './pages/Profile.jsx';
import Login from './pages/Login.jsx';
import Admin from './pages/Admin.jsx';
import NotFound from './pages/NotFound.jsx';
import { CURRENCIES } from './lib/seed.js';

function Header() {
  const [currency, setCurrency] = useState(
    localStorage.getItem('solo_currency') || 'USD',
  );
  const changeCurrency = (code) => {
    setCurrency(code);
    localStorage.setItem('solo_currency', code);
    window.dispatchEvent(new Event('solo-currency'));
  };
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="text-2xl font-black tracking-wide">
          <span className="text-amber-400">S</span> SOLO
        </Link>
        <nav className="hidden items-center gap-4 text-sm text-slate-300 md:flex">
          <Link className="hover:text-white" to="/">الرئيسية</Link>
          <Link className="hover:text-white" to="/store">المتجر</Link>
          <Link className="hover:text-white" to="/community">المجتمع</Link>
          <Link className="hover:text-white" to="/tournaments">البطولات</Link>
          <Link className="hover:text-white" to="/gift-cards">بطاقات الهدايا</Link>
          <Link className="hover:text-white" to="/wallet">المحفظة</Link>
        </nav>
        <div className="flex items-center gap-2">
          <select
            value={currency}
            onChange={(e) => changeCurrency(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-sm"
            aria-label="العملة"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.code}</option>
            ))}
          </select>
          <Link to="/cart" className="rounded-lg bg-amber-400 px-3 py-1 text-sm font-bold text-slate-950">
            السلة
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  // On GitHub Pages the app is served under /-1/, so routes must be
  // resolved under that base. In local dev BASE_URL is "/" and the
  // basename falls back to "/".
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
  return (
    <BrowserRouter basename={basename}>
      <div dir="rtl" className="min-h-screen bg-slate-950 text-white">
        <Header />
        <main className="mx-auto max-w-6xl px-4 pb-24 pt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<Store />} />
            <Route path="/products" element={<Store />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/community" element={<Community />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/gift-cards" element={<GiftCards />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
