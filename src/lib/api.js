// Data layer. It mirrors the shape the original app uses — named
// entities (Product, Category, Currency, StoreSetting, Tournament,
// User) reached through list/get — but it is a fresh implementation.
// When VITE_API_URL is set, entities are fetched from that backend;
// otherwise the local seed data in seed.js is used.
import { PRODUCTS, CATEGORIES, CURRENCIES, TOURNAMENTS } from './seed.js';

const API_URL = import.meta.env.VITE_API_URL || '';

const SEED = {
  Product: PRODUCTS,
  Category: CATEGORIES,
  Currency: CURRENCIES,
  Tournament: TOURNAMENTS,
  StoreSetting: [{ id: 'main', name: 'SOLO', supportWhatsApp: '' }],
  User: [],
};

async function fetchEntity(name, params = {}) {
  if (!API_URL) return null;
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}/entities/${name}${query ? `?${query}` : ''}`, {
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to fetch ${name}: ${res.status}`);
  return res.json();
}

function sortItems(items, sort) {
  if (!sort) return items;
  const desc = sort.startsWith('-');
  const key = desc ? sort.slice(1) : sort;
  return [...items].sort((a, b) => {
    if (a[key] < b[key]) return desc ? 1 : -1;
    if (a[key] > b[key]) return desc ? -1 : 1;
    return 0;
  });
}

function makeEntity(name) {
  return {
    async list(params = {}) {
      const remote = await fetchEntity(name, params).catch(() => null);
      let items = remote ?? SEED[name] ?? [];
      if (params.sort) items = sortItems(items, params.sort);
      if (params.limit) items = items.slice(0, params.limit);
      return items;
    },
    async get(id) {
      const remote = await fetchEntity(name, { id }).catch(() => null);
      if (remote) return remote;
      return (SEED[name] ?? []).find((x) => x.id === id || x.slug === id) || null;
    },
  };
}

export const api = {
  entities: {
    Product: makeEntity('Product'),
    Category: makeEntity('Category'),
    Currency: makeEntity('Currency'),
    StoreSetting: makeEntity('StoreSetting'),
    Tournament: makeEntity('Tournament'),
    User: makeEntity('User'),
  },
};

export function authHeaders() {
  const token = localStorage.getItem('solo_access_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Local auth stub. The original app authenticates through Base44 with a
// popup and stores its token in localStorage; this stub keeps the same
// storage key shape so the rest of the app does not care where the token
// came from.
export function getToken() {
  return localStorage.getItem('solo_access_token');
}

export function getCurrentUser() {
  const raw = localStorage.getItem('solo_user');
  return raw ? JSON.parse(raw) : null;
}

export function loginLocal(name) {
  const user = { id: 'u-local', name, role: 'user', walletBalance: 0 };
  localStorage.setItem('solo_access_token', `local-${Date.now()}`);
  localStorage.setItem('solo_user', JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem('solo_access_token');
  localStorage.removeItem('solo_user');
}

// --- Cart (localStorage) ---
export function getCart() {
  try {
    return JSON.parse(localStorage.getItem('solo_cart') || '[]');
  } catch {
    return [];
  }
}

export function addToCart(product, qty = 1) {
  const cart = getCart();
  const found = cart.find((i) => i.id === product.id);
  if (found) found.qty += qty;
  else cart.push({ id: product.id, slug: product.slug, title: product.title, variant: product.variant, price: product.price, qty });
  localStorage.setItem('solo_cart', JSON.stringify(cart));
  return cart;
}

export function clearCart() {
  localStorage.setItem('solo_cart', JSON.stringify([]));
}

// --- Orders (local only; the original creates them server-side) ---
export function getOrders() {
  try {
    return JSON.parse(localStorage.getItem('solo_orders') || '[]');
  } catch {
    return [];
  }
}

export function createOrder(items) {
  const orders = getOrders();
  const order = {
    id: `ORD-${Date.now().toString(36).toUpperCase()}`,
    items,
    total: items.reduce((s, i) => s + i.price * i.qty, 0),
    status: 'processing',
    tracking: 'processing',
    createdAt: new Date().toISOString(),
  };
  orders.unshift(order);
  localStorage.setItem('solo_orders', JSON.stringify(orders));
  clearCart();
  return order;
}
