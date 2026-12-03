import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { games, getGame } from '../lib/catalog';
import { useCart } from '../lib/cart';
import { format } from '../lib/currency';
import GameCard from '../components/GameCard';
import Reveal from '../components/Reveal';

const regions = ['الشرق الأوسط', 'آسيا', 'أوروبا', 'أمريكا الشمالية', 'عالمي'];

export default function ProductDetail() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const game = getGame(slug);
  const { add, currency } = useCart();

  const requested = params.get('pkg');
  const initialId =
    requested && game?.packages.some((item) => item.id === requested)
      ? requested
      : game?.packages[0]?.id;

  const [selectedId, setSelectedId] = useState(initialId);
  const [account, setAccount] = useState('');
  const [region, setRegion] = useState(regions[0]);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  if (!game) {
    return (
      <div className="container-x pt-[140px] pb-24 text-center">
        <p className="eyebrow">غير موجود</p>
        <h1 className="mt-3 font-display text-3xl">هذا المنتج غير متوفر</h1>
        <Link to="/store" className="btn-gold mt-8">
          العودة إلى المتجر
        </Link>
      </div>
    );
  }

  const selected = game.packages.find((item) => item.id === selectedId) || game.packages[0];
  const isGame = game.category === 'games';
  const related = games.filter((item) => item.slug !== game.slug).slice(0, 3);

  const submit = (event) => {
    event.preventDefault();
    const value = account.trim();
    if (!value) {
      setError(isGame ? 'أدخل آي دي اللاعب للمتابعة.' : 'أدخل بريدك الإلكتروني للاستلام.');
      return;
    }
    if (!isGame && !value.includes('@')) {
      setError('أدخل بريداً إلكترونياً صالحاً.');
      return;
    }
    setError('');
    add({
      gameSlug: game.slug,
      gameTitle: game.title,
      packageId: selected.id,
      packageLabel: selected.label,
      price: selected.price,
      qty,
      account: value,
      region: isGame ? region : '',
      image: game.image,
    });
  };

  return (
    <div className="pt-[76px]">
      <div className="container-x pt-8 text-xs text-basalt/45">
        <Link to="/" className="hover:text-basalt">الرئيسية</Link>
        <span className="mx-2">/</span>
        <Link to="/store" className="hover:text-basalt">المتجر</Link>
        <span className="mx-2">/</span>
        <span className="text-basalt/70">{game.title}</span>
      </div>

      <div className="container-x grid gap-12 py-10 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div className="order-1 lg:sticky lg:top-[100px] lg:self-start">
          <div className="relative overflow-hidden bg-sand shadow-plinth">
            <img src={game.image} alt={game.title} className="aspect-[4/5] w-full object-cover" />
            <span className="absolute right-4 top-4 bg-alabaster/90 px-3 py-1 text-[0.6rem] font-bold tracking-widest text-basalt">
              {game.titleEn}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              ['تسليم فوري', 'خلال دقيقة'],
              ['دفع آمن', 'مشفّر'],
              ['دعم 24/7', 'بالعربية'],
            ].map(([title, sub]) => (
              <div key={title} className="border border-basalt/10 p-3 text-center">
                <p className="text-xs font-semibold">{title}</p>
                <p className="mt-1 text-[0.65rem] text-basalt/45">{sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">{game.tag}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold md:text-5xl">{game.title}</h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-basalt/60">{game.tagline}</p>

          <form onSubmit={submit} className="mt-8">
            <p className="text-xs font-bold tracking-widest text-basalt/50">اختر الباقة</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {game.packages.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedId(pkg.id)}
                  className={`relative border p-4 text-right transition-all duration-300 ${
                    selected.id === pkg.id
                      ? 'border-basalt bg-basalt text-alabaster'
                      : 'border-basalt/15 hover:border-basalt/45'
                  }`}
                >
                  <span className="block font-display text-sm font-semibold">{pkg.label}</span>
                  <span
                    className={`mt-1 block text-xs ${
                      selected.id === pkg.id ? 'text-gold' : 'text-basalt/55'
                    }`}
                  >
                    {format(pkg.price, currency)}
                  </span>
                  {pkg.popular && (
                    <span className="absolute left-2 top-2 text-[0.55rem] font-bold tracking-wider text-gold">
                      شائع
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-bold tracking-widest text-basalt/50">
                  {isGame ? 'آي دي اللاعب' : 'بريد الاستلام'}
                </span>
                <input
                  value={account}
                  onChange={(event) => setAccount(event.target.value)}
                  placeholder={isGame ? 'مثال: 5123456789' : 'name@email.com'}
                  className="field mt-2"
                  inputMode={isGame ? 'numeric' : 'email'}
                />
              </label>

              {isGame ? (
                <label className="block">
                  <span className="text-xs font-bold tracking-widest text-basalt/50">المنطقة / السيرفر</span>
                  <select
                    value={region}
                    onChange={(event) => setRegion(event.target.value)}
                    className="field mt-2"
                  >
                    {regions.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
              ) : (
                <div className="block">
                  <span className="text-xs font-bold tracking-widest text-basalt/50">الكمية</span>
                  <div className="mt-2 flex items-center border border-basalt/15">
                    <button
                      type="button"
                      onClick={() => setQty((value) => Math.max(1, value - 1))}
                      className="h-12 w-12 text-basalt/60 hover:text-gold"
                      aria-label="تقليل"
                    >
                      −
                    </button>
                    <span key={qty} className="animate-digit flex-1 text-center text-sm">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((value) => Math.min(value + 1, 10))}
                      className="h-8 w-8 text-basalt/70"
                      aria-label="زيادة"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

            {error && <p className="mt-3 text-xs font-semibold text-red-700">{error}</p>}

            <div className="mt-7 flex items-end justify-between border-t border-basalt/10 pt-5">
              <div>
                <p className="text-[0.7rem] tracking-wider text-basalt/45">الإجمالي</p>
                <p className="font-display text-2xl font-semibold">
                  {format(selected.price * qty, currency)}
                </p>
              </div>
              <button type="submit" className="btn-gold">
                أضف إلى السلة
              </button>
            </div>
          </form>

          <div className="mt-8 space-y-3 border-t border-basalt/10 pt-6 text-xs text-basalt/50">
            <p>• الشحن يتم على الحساب الذي تدخله أعلاه — لا حاجة لكلمة المرور.</p>
            <p>• البطاقات الرقمية تُرسل إلى بريدك مباشرة بعد الدفع.</p>
            <p>• إن تأخر طلبك أكثر من 10 دقائق، تواصل مع الدعم وسنعالجه فوراً.</p>
          </div>
        </div>
      </div>

      <section className="container-x py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">قد يعجبك أيضاً</h2>
          <Link to="/store" className="link-underline text-sm font-semibold text-basalt/70">
            كل المنتجات ←
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item, index) => (
            <Reveal key={item.slug} delay={index * 60}>
              <GameCard game={item} aspect="aspect-[16/11]" />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
