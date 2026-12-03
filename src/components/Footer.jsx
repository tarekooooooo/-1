import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const columns = [
  {
    title: 'المتجر',
    links: [
      { to: '/store', label: 'كل المنتجات' },
      { to: '/store?category=games', label: 'شحن الألعاب' },
      { to: '/store?category=giftcards', label: 'البطاقات الرقمية' },
      { to: '/store?category=subscriptions', label: 'الاشتراكات' },
    ],
  },
  {
    title: 'الحساب',
    links: [
      { to: '/orders', label: 'طلباتي' },
      { to: '/checkout', label: 'إتمام الشراء' },
      { to: '/support', label: 'الأسئلة الشائعة' },
      { to: '/support', label: 'تواصل معنا' },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const subscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-basalt text-alabaster">
      <div className="pointer-events-none absolute -top-10 inset-x-0 select-none text-center font-display text-[26vw] font-bold leading-none text-alabaster/[0.04]">
        SOLO
      </div>

      <div className="container-x relative py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-alabaster/60">
              متجر رقمي واحد لكل ما تحتاجه: شحن ألعاب، بطاقات، واشتراكات — بأسعار عادلة وتسليم فوري.
            </p>
            <div className="mt-6 flex gap-3 text-xs tracking-widest text-alabaster/50">
              <span className="border border-alabaster/20 px-3 py-1.5">VISA</span>
              <span className="border border-alabaster/20 px-3 py-1.5">MASTERCARD</span>
              <span className="border border-alabaster/20 px-3 py-1.5">CRYPTO</span>
            </div>
          </div>

          <div className="mt-14 grid gap-10 border-t border-alabaster/10 pt-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr]">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-[0.65rem] font-semibold uppercase tracking-widest2 text-gold">
                  {column.title}
                </p>
                <ul className="mt-5 space-y-3 text-sm text-alabaster/70">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="link-underline transition-colors hover:text-alabaster">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-widest2 text-gold">
                النشرة البريدية
              </p>
              <p className="mt-5 text-sm text-alabaster/60">
                عروض حصرية وإصدارات جديدة — مرة واحدة في الشهر، بلا إزعاج.
              </p>
              <form onSubmit={subscribe} className="mt-5">
                <label htmlFor="newsletter" className="sr-only">
                  البريد الإلكتروني
                </label>
                <div className="flex items-center gap-3 border-b border-alabaster/25 pb-2 focus-within:border-gold">
                  <input
                    id="newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="بريدك الإلكتروني"
                    className="w-full bg-transparent py-2 text-sm text-alabaster outline-none placeholder:text-alabaster/35"
                  />
                  <button
                    type="submit"
                    className="shrink-0 text-xs font-bold tracking-widest text-gold transition-colors hover:text-alabaster"
                  >
                    اشترك
                  </button>
                </div>
                {sent && <p className="mt-2 text-xs text-gold">شكراً — ستصلك أخبارنا قريباً.</p>}
              </form>
            </div>
          </div>
        </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-alabaster/10 pt-6 text-xs text-alabaster/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 SOLO Store. جميع الحقوق محفوظة.</p>
            <p>صنع بعناية · دعم 24/7 · تسليم فوري</p>
          </div>
        </div>
    </footer>
  );
}
