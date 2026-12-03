const KEY = 'solo_orders';

export const getOrders = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
};

export const saveOrder = (order) => {
  const orders = [order, ...getOrders()];
  localStorage.setItem(KEY, JSON.stringify(orders));
  return order;
};

export const orderNumber = () =>
  `SOLO-${Math.floor(100000 + Math.random() * 899999)}`;
