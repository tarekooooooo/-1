import { useState } from 'react';
import { Link } from 'react-router-dom';
import { giftCardCode, giftCardTiers, giftImage, platforms, products } from '../lib/catalog';
import { useApp } from '../lib/store';
import { format } from '../lib/currency';
import ProductCard from '../components/home/ProductCard';
import Logo from '../components/Logo';
import Icon from '../components/ui/Icon';

function GiftBox() {
  return (
    <div className="relative mx-auto h-28 w-32 animate-float">
      <span className="absolute inset-x-0 top-0 flex justify-center text-brand-gold">
        <Icon name="crown" size={22} filled />
      </span>
      <div className="absolute bottom-0 left-1/2 h-20 w-24 -translate-x-1/2 rounded-xl border border-brand-violet/60 bg-gradient-to-br from-[#4c1d95] to-[#160b3d] shadow-glow-violet" />
      <div className="absolute bottom-[3.6rem] left-1/2 h-4 w-[6.5rem] -translate-x-1/2 rounded bg-gradient-to-r from-brand-cyan to-brand-violet" />
      <div className="absolute bottom-0 left-1/2 h-20 w-3 -translate-x-1/2 bg-gradient-to-b from-brand-cyan to-brand-violet" />
      <div className="absolute bottom-[4.1rem] left-1/2 h-6 w-6 -translate-x-[85%] rotate-[-30deg] rounded-md border border-brand-cyan/60 bg-brand-cyan/30" />
      <div className="absolute bottom-[4.1rem] left-1/2 h-6 w-6 -translate-x-[15%] rotate-[30deg] rounded-md border border-brand-violet/60 bg-brand-violet/30" />
    </div>
  );
}

function WalletArt() {
  return (
    <div className="relative mx-auto h-24 w-36">
      <span className="absolute end-2 top-0 text-brand-gold">
        <Icon name="crown" size={20} filled />
      </span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute top-2 grid h-7 w-7 place-items-center rounded-full border border-brand-gold/70 bg-gradient-to-br from-[#fde68a] to-[#b45309] text-[0.6rem] font-extrabold text-[#3b2100] shadow"
          style={{ left: `${18 + i * 26}px`, top: `${4 + i * 5}px` }}
        >
          $
        </span>
      ))}
      <div className="absolute bottom-0 left-1/2 h-16 w-28 -translate-x-1/2 rounded-xl border border-brand-violet/50 bg-gradient-to-br from-[#2a1a63] to-[#0b1030] shadow-glow-violet" />
      <div className="absolute bottom-0 left-1/2 h-7 w-28 -translate-x-1/2 rounded-b-xl border-x border-b border-brand-violet/50 bg-[#1a1145]" />
      <div className="absolute bottom-5 left-1/2 h-2 w-20 -translate-x-1/2 rounded-full bg-brand-cyan/30 blur-sm" />
    </div>
  );
}

export default function GiftCards() {
  const { add, currency, redeem, toast } = useApp();
  const [amount, setAmount] = useState(25);
  const [recipient, setRecipient] = useState('');
  const [code, setCode] = useState('');
  const cards = products.filter((p) => p.category === 'giftcards');

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(giftCardCode);
      toast('تم نسخ الكود');
    } catch {
      toast('تعذر النسخ، انسخ الكود يدوياً', 'error');
    }
  };

  const buyGift = () => {
    add({
      gameSlug: 'solo-gift-card',
      gameTitle: 'بطاقة هدية SOLO',
      packageId: `gift-${amount}`,
      packageLabel: `بطاقة هدية ${amount}$`,
      price: amount,
      image: giftImage,
      account: recipient.trim(),
      qty: 1,
    });
  };

  const submitRedeem = (event) => {
    event.preventDefault();
    if (redeem(code)) setCode('');
  };

  return (
    <div className="container-x space-y-7 py-6">
      <header>
        <p className="eyebrow">Gift Cards</p>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">بطاقات الهدايا والمحفظة</h1>
        <p className="mt-1 text-xs text-muted">أهدِ رصيداً أو بطاقة شحن لأصدقائك — تصميم Ultra حصري من SOLO.</p>
      </header>

      <div className="grid gap-4 xl:grid-cols-2">
        {/* Gift card design */}
        <article className="relative overflow-hidden rounded-3xl border border-brand-violet/40 bg-gradient-to-br from-[#05051e] via-[#1b0b4d] to-[#2e1066] p-5 shadow-glow-violet">
          <span className="absolute inset-x-0 top-0 mx-auto h-4 w-16 rounded-b-full border-x border-b border-white/20 bg-base" />
          <div className="pointer-events-none absolute -end-10 top-10 h-40 w-40 rounded-full bg-brand-violet/40 blur-3xl" />
          <div className="pointer-events-none absolute -start-10 bottom-0 h-32 w-32 rounded-full bg-brand-cyan/25 blur-3xl" />

          <div className="relative flex items-start justify-between">
            <Logo size={38} withText={false} />
            <div className="text-start">
              <p className="font-display text-sm font-extrabold tracking-[0.2em] text-white">SOLO</p>
              <p className="text-[0.58rem] text-white/60">متجر الألعاب الرقمي</p>
            </div>
            <span className="flex items-center gap-1 rounded-full border border-brand-gold/40 bg-[#4c1d95]/80 px-2 py-1 text-[0.58rem] font-bold text-brand-gold">
              <Icon name="crown" size={11} filled /> Ultra
            </span>
          </div>

          <div className="relative mt-4 flex items-center justify-between gap-3">
            <div className="flex-1">
              <h2 className="font-display text-2xl font-extrabold tracking-[0.12em] text-white sm:text-3xl">GIFT CARD</h2>
              <p className="mt-1 text-base font-extrabold text-white">بطاقة هدية</p>
              <p className="mt-1 text-[0.65rem] text-white/65">هدية مثالية لعشاق الألعاب</p>
            </div>
            <GiftBox />
          </div>

          <div className="relative mt-3 flex items-center gap-1.5">
            {platforms.slice(0, 5).map((platform) => (
              <span
                key={platform.id}
                className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 bg-black/30 text-[0.55rem] font-extrabold"
                style={{ color: platform.color }}
                title={platform.label}
              >
                {platform.short || platform.label.slice(0, 1)}
              </span>
            ))}
            <span className="ms-auto text-[0.55rem] text-white/45">+ كل المنصات</span>
          </div>

          <div className="relative mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[0.6rem] text-white/70">
              <Icon name="clock" size={12} /> تاريخ الانتهاء 31-12-2026
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[0.6rem] text-white/70">
              <Icon name="gift" size={12} /> مع SOLO .. كل الألعاب بين يديك
            </span>
          </div>
        </article>

        {/* Wallet top-up card design */}
        <article className="relative overflow-hidden rounded-3xl border border-brand/40 bg-gradient-to-br from-[#02050e] via-[#0f172a] to-[#101a3a] p-5 shadow-glow">
          <span className="absolute inset-x-0 top-0 mx-auto h-4 w-16 rounded-b-full border-x border-b border-white/15 bg-base" />
          <div className="pointer-events-none absolute -end-8 -top-8 h-36 w-36 rounded-full bg-brand/30 blur-3xl" />

          <div className="relative flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Logo size={36} withText={false} />
              <div>
                <p className="font-display text-xs font-extrabold tracking-[0.2em] text-white">SOLO</p>
                <p className="text-[0.55rem] text-white/55">متجر الألعاب الرقمي</p>
              </div>
            </div>
            <div className="text-start">
              <p className="text-[0.65rem] font-bold text-white">بطاقة شحن المحفظة</p>
              <p className="text-[0.55rem] text-white/55">أضف رصيدك بسهولة وأمان</p>
            </div>
          </div>

          <div className="relative mt-3 flex items-center justify-between gap-2">
            <WalletArt />
            <div className="text-center">
              <span className="relative inline-flex items-center gap-1 rounded-xl border border-brand-violet/50 bg-[#2a1a63] px-4 py-2 font-display text-xl font-extrabold text-white shadow-glow-violet">
                <Icon name="crown" size={13} className="absolute -top-2 start-1/2 -translate-x-1/2 text-brand-gold" filled />
                $10
              </span>
              <p className="mt-1.5 rounded-full bg-[#1e1b4b] px-2 py-0.5 text-[0.55rem] text-white/70">قيمة البطاقة</p>
            </div>
          </div>

          <div className="relative mt-3">
            <p className="mb-1 flex items-center gap-1 text-[0.58rem] font-bold text-brand-gold">
              <Icon name="key" size={11} /> كود استيراد الرصيد
            </p>
            <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2">
              <span className="flex-1 font-display text-[0.68rem] font-extrabold tracking-wider text-[#0b1030]">
                {giftCardCode}
              </span>
              <button type="button" onClick={copyCode} className="text-[#475569] transition hover:text-[#0b1030]" aria-label="نسخ الكود">
                <Icon name="copy" size={15} />
              </button>
            </div>
          </div>

          <div className="relative mt-3 grid grid-cols-3 gap-1.5 text-center">
            {[
              { n: 1, t: 'سجّل الدخول إلى حسابك', icon: 'user' },
              { n: 2, t: 'انتقل إلى المحفظة', icon: 'wallet' },
              { n: 3, t: 'أدخل الكود واستمتع', icon: 'check' },
            ].map((step) => (
              <div key={step.n} className="rounded-lg border border-white/10 bg-black/25 px-1 py-1.5">
                <span className="mx-auto grid h-5 w-5 place-items-center rounded-full bg-brand/20 text-[0.55rem] font-bold text-brand-cyan">
                  {step.n}
                </span>
                <p className="mt-1 text-[0.5rem] leading-tight text-white/65">{step.t}</p>
              </div>
            ))}
          </div>

          <div className="relative mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[0.55rem] text-white/60">
            <span className="flex items-center gap-1"><Icon name="shield" size={11} className="text-brand-green" /> شحن آمن ومضمون · صالحة حتى 31-12-2027</span>
            <span className="flex items-center gap-1">شكراً لاختيارك SOLO <Icon name="heart" size={10} className="text-brand-red" filled /></span>
          </div>
        </article>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="gift" size={17} className="text-brand-violet" /> اشترِ بطاقة هدية
          </h2>
          <p className="mt-1 text-[0.65rem] text-muted">اختر القيمة وأرسل البطاقة إلى بريد المستلم.</p>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {giftCardTiers.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setAmount(tier)}
                className={`rounded-xl border py-3 text-sm font-extrabold transition ${
                  amount === tier ? 'border-brand bg-brand/15 text-brand-cyan' : 'border-line/80 bg-panel2/50 text-muted'
                }`}
              >
                {tier}$
              </button>
            ))}
          </div>

          <label className="mt-4 block">
            <span className="label">بريد المستلم (اختياري)</span>
            <input value={recipient} onChange={(e) => setRecipient(e.target.value)} className="input" placeholder="friend@email.com" />
          </label>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-line/70 bg-panel2/40 px-3 py-2.5">
            <span className="text-xs text-muted">قيمة البطاقة</span>
            <span className="text-sm font-extrabold text-brand-cyan">{format(amount, currency)}</span>
          </div>

          <button type="button" onClick={buyGift} className="btn-primary mt-3 w-full">
            <Icon name="cart" size={16} /> أضف البطاقة للسلة
          </button>
        </section>

        <section className="card p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="key" size={17} className="text-brand-gold" /> استيراد رصيد بكود
          </h2>
          <p className="mt-1 text-[0.65rem] text-muted">أدخل كود بطاقة المحفظة لإضافة الرصيد فوراً.</p>
          <form onSubmit={submitRedeem} className="mt-4 flex gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="input flex-1 font-display tracking-wider"
              placeholder="SOLO-XXXX-XXXX-XXXX"
            />
            <button type="submit" className="btn-primary shrink-0">استيراد</button>
          </form>
          <p className="mt-2 text-[0.6rem] text-muted">
            جرّب الكود التجريبي: <span className="font-display font-bold text-ink">{giftCardCode}</span>
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              { icon: 'shield', label: 'شحن آمن' },
              { icon: 'zap', label: 'تفعيل فوري' },
              { icon: 'clock', label: 'صلاحية سنة' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-line/60 bg-panel2/40 px-2 py-3">
                <Icon name={item.icon} size={18} className="mx-auto text-brand-cyan" />
                <p className="mt-1 text-[0.6rem] text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="section-title"><Icon name="cards" size={18} className="text-brand-cyan" /> بطاقات المتاجر الرقمية</h2>
          <Link to="/store?cat=giftcards" className="text-xs font-bold text-brand-cyan hover:text-ink">عرض الكل</Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {cards.slice(0, 4).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
