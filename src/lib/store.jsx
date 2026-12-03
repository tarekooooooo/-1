import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { seedTransactions } from './catalog';

const AppContext = createContext(null);

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota errors */
  }
};

const defaultUser = {
  name: 'TarekGamer',
  fullName: 'Tarek Al',
  email: 'tarek@solo.store',
  tier: 'Ultra',
  memberSince: '01 ديسمبر 2026',
  verified: true,
  level: 7,
};

const orderNumber = () => `SOLO-${Math.floor(100000 + Math.random() * 899999)}`;

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => read('solo_theme', 'dark'));
  const [currency, setCurrency] = useState(() => read('solo_currency', 'USD'));
  const [items, setItems] = useState(() => read('solo_cart', []));
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wallet, setWallet] = useState(() => read('solo_wallet', 38));
  const [transactions, setTransactions] = useState(() => read('solo_tx', seedTransactions));
  const [orders, setOrders] = useState(() => read('solo_orders', []));
  const [user, setUser] = useState(() => read('solo_user', defaultUser));
  const [toasts, setToasts] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    write('solo_theme', theme);
  }, [theme]);

  useEffect(() => write('solo_currency', currency), [currency]);
  useEffect(() => write('solo_cart', items), [items]);
  useEffect(() => write('solo_wallet', wallet), [wallet]);
  useEffect(() => write('solo_tx', transactions), [transactions]);
  useEffect(() => write('solo_orders', orders), [orders]);
  useEffect(() => write('solo_user', user), [user]);

  const toast = useCallback((message, tone = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200);
  }, []);

  const pushTransaction = useCallback((entry) => {
    setTransactions((prev) => [{ id: `tx-${Date.now()}`, date: new Date().toISOString(), status: 'مكتمل', ...entry }, ...prev]);
  }, []);

  const add = useCallback(
    (entry) => {
      const id = `${entry.gameSlug}|${entry.packageId}|${entry.account || ''}|${entry.region || ''}`;
      setItems((prev) => {
        const existing = prev.find((item) => item.id === id);
        if (existing) {
          return prev.map((item) =>
            item.id === id ? { ...item, qty: Math.min(item.qty + (entry.qty || 1), 10) } : item,
          );
        }
        return [...prev, { ...entry, qty: entry.qty || 1, id }];
      });
      setCartOpen(true);
    },
    [],
  );

  const setQty = useCallback((id, qty) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, Math.min(qty, 10)) } : item)),
    );
  }, []);

  const remove = useCallback((id) => setItems((prev) => prev.filter((item) => item.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const deposit = useCallback(
    (amount, method = 'بطاقة بنكية') => {
      const value = Number(amount);
      if (!value || value <= 0) {
        toast('أدخل مبلغاً صالحاً', 'error');
        return false;
      }
      setWallet((prev) => prev + value);
      pushTransaction({ type: 'deposit', title: 'شحن رصيد', sub: method, amount: value, method });
      toast(`تم شحن ${value}$ إلى محفظتك`, 'success');
      return true;
    },
    [pushTransaction, toast],
  );

  const withdraw = useCallback(
    (amount, method = 'نفس وسيلة الشحن') => {
      const value = Number(amount);
      if (!value || value <= 0) {
        toast('أدخل مبلغاً صالحاً', 'error');
        return false;
      }
      if (value > wallet) {
        toast('رصيد المحفظة غير كافٍ', 'error');
        return false;
      }
      setWallet((prev) => prev - value);
      pushTransaction({ type: 'withdraw', title: 'سحب رصيد', sub: method, amount: -value, method });
      toast(`تم سحب ${value}$ من محفظتك`, 'success');
      return true;
    },
    [pushTransaction, toast, wallet],
  );

  const redeem = useCallback(
    (code) => {
      if (String(code).trim().toUpperCase() !== 'SOLO-7F9K-2Q4M-8D6P') {
        toast('كود غير صالح أو منتهي', 'error');
        return false;
      }
      setWallet((prev) => prev + 10);
      pushTransaction({ type: 'deposit', title: 'كود استيراد الرصيد', sub: 'بطاقة محفظة SOLO', amount: 10, method: 'بطاقة هدية' });
      toast('تم استيراد 10$ إلى محفظتك', 'success');
      return true;
    },
    [pushTransaction, toast],
  );

  const placeOrder = useCallback(
    ({ name, email, phone, method, notes, payWithWallet }) => {
      if (payWithWallet && wallet < subtotal) {
        return { ok: false, error: 'رصيد المحفظة غير كافٍ لإتمام الطلب.' };
      }
      if (payWithWallet) {
        setWallet((prev) => prev - subtotal);
        pushTransaction({ type: 'purchase', title: 'شراء منتجات', sub: `${count} منتج`, amount: -subtotal, method: 'محفظة SOLO' });
      }
      const order = {
        id: `ord-${Date.now()}`,
        number: orderNumber(),
        date: new Date().toISOString(),
        items,
        total: subtotal,
        currency,
        name,
        email,
        phone,
        method,
        notes,
        status: 'قيد التنفيذ',
      };
      setOrders((prev) => [order, ...prev]);
      clear();
      toast('تم استلام طلبك بنجاح', 'success');
      return { ok: true, order };
    },
    [clear, count, currency, items, pushTransaction, subtotal, toast, wallet],
  );

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
      currency,
      setCurrency,
      items,
      add,
      setQty,
      remove,
      clear,
      count,
      subtotal,
      total: subtotal,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      menuOpen,
      openMenu: () => setMenuOpen(true),
      closeMenu: () => setMenuOpen(false),
      wallet,
      transactions,
      deposit,
      withdraw,
      redeem,
      orders,
      placeOrder,
      user,
      setUser,
      toasts,
      toast,
      query,
      setQuery,
    }),
    [
      theme,
      currency,
      items,
      add,
      setQty,
      remove,
      clear,
      count,
      subtotal,
      cartOpen,
      menuOpen,
      wallet,
      transactions,
      deposit,
      withdraw,
      redeem,
      orders,
      placeOrder,
      user,
      toasts,
      toast,
      query,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
export const useCart = useApp;
