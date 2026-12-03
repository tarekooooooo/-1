export const currencies = [
  { code: 'LYD', label: 'دينار ليبي', symbol: 'د.ل', rate: 4.85 },
  { code: 'USD', label: 'دولار أمريكي', symbol: '$', rate: 1 },
  { code: 'SAR', label: 'ريال سعودي', symbol: 'ر.س', rate: 3.75 },
  { code: 'AED', label: 'درهم إماراتي', symbol: 'د.إ', rate: 3.67 },
  { code: 'EGP', label: 'جنيه مصري', symbol: 'ج.م', rate: 48.5 },
];

export const getCurrency = (code) =>
  currencies.find((c) => c.code === code) || currencies[0];

const formatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const convert = (usd, code) => {
  const currency = getCurrency(code);
  return usd * currency.rate;
};

export const format = (usd, code) => {
  const currency = getCurrency(code);
  const value = formatter.format(convert(usd, code));
  return currency.code === 'USD' ? `$${value}` : `${value} ${currency.symbol}`;
};
