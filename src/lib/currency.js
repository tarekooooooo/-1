import { CURRENCIES } from './seed.js';

// Exchange rates come from the Currency entity on the server in the
// original app; here they are the seed rates from seed.js.
export function getCurrency(code) {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];
}

export function getCurrentCurrency() {
  if (typeof window === 'undefined') return CURRENCIES[0];
  return getCurrency(localStorage.getItem('solo_currency') || 'USD');
}

export function convert(amountUSD, code) {
  return amountUSD * getCurrency(code).rate;
}

export function formatPrice(amountUSD, code) {
  const currency = getCurrency(code || getCurrentCurrency().code);
  const value = convert(amountUSD, currency.code);
  return `${value.toFixed(2)} ${currency.symbol}`;
}
