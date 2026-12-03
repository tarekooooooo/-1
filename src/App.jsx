import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './lib/store';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Store from './pages/Store';
import ProductDetail from './pages/ProductDetail';
import Wallet from './pages/Wallet';
import GiftCards from './pages/GiftCards';
import Orders from './pages/Orders';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import Community from './pages/Community';
import Tournaments from './pages/Tournaments';
import Merchant from './pages/Merchant';
import Admin from './pages/Admin';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Support from './pages/Support';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/gift-cards" element={<GiftCards />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<Account />} />
          <Route path="/community" element={<Community />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/merchant" element={<Merchant />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/login" element={<Login />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </AppProvider>
  );
}
