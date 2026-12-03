import { Link } from 'react-router-dom';
import { heroImage, platforms } from '../../lib/catalog';
import Icon from '../ui/Icon';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-line/70 bg-panel">
      <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-l from-base via-base/80 to-base/20" />
      <div className="absolute -end-10 -top-10 h-48 w-48 rounded-full bg-brand/30 blur-3xl" />
      <div className="absolute -bottom-16 start-10 h-48 w-48 rounded-full bg-brand-violet/25 blur-3xl" />

      <div className="relative flex min-h-[260px] flex-col justify-center gap-4 p-5 sm:min-h-[320px] sm:p-8">
        <span className="badge w-fit border border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-glow" /> شحن فوري 24/7
        </span>

        <div>
          <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl">
            مرحباً بك في <span className="text-gradient">SOLO</span>
          </h1>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-muted sm:text-sm">
            متجرك الأول لمنتجات الألعاب الرقمية — شحن فوري، أسعار مميزة، وأمان عالي لكل عملية.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[0.7rem] font-semibold text-muted">
          <span className="flex items-center gap-1.5"><Icon name="zap" size={14} className="text-brand-cyan" /> تسليم فوري</span>
          <span className="flex items-center gap-1.5"><Icon name="tag" size={14} className="text-brand-cyan" /> أسعار مميزة</span>
          <span className="flex items-center gap-1.5"><Icon name="shield" size={14} className="text-brand-cyan" /> أمان عالي</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to="/store" className="btn-primary">
            <Icon name="cart" size={17} /> تسوق الآن
          </Link>
          <Link to="/gift-cards" className="btn-ghost">
            <Icon name="gift" size={17} /> بطاقات الهدايا
          </Link>
        </div>

        <div className="mt-1 hidden items-center gap-2 sm:flex">
          {platforms.slice(0, 5).map((platform) => (
            <span
              key={platform.id}
              className="grid h-8 w-8 place-items-center rounded-lg border border-line/70 bg-black/40 text-[0.6rem] font-extrabold backdrop-blur"
              style={{ color: platform.color }}
              title={platform.label}
            >
              {platform.short}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
