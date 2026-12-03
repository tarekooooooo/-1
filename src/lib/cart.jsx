import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => read('solo_cart', []));
  const [currency, setCurrency] = useState(() => read('solo_currency', 'LYD'));
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('solo_cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('solo_currency', JSON.stringify(currency));
  }, [currency]);

  const add = (entry) => {
    const id = `${entry.gameSlug}|${entry.packageId}|${entry.account}|${entry.region || ''}`;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: Math.min(item.qty + entry.qty, 10) } : item,
        );
      }
      return [...prev, { ...entry, id }];
    });
    setIsOpen(true);
  };

  const setQty = (id, qty) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, Math.min(qty, 10)) } : item,
      ),
    );
  };

  const remove = (id) => setItems((prev) => prev.filter((item) => item.id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const value = useMemo(
    () => ({
      items,
      add,
      setQty,
      remove,
      clear,
      count,
      subtotal,
      total: subtotal,
      currency,
      setCurrency,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    }),
    [items, currency, isOpen, count],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
