import { Link } from 'react-router-dom';
import { heroImage } from '../../lib/catalog';

export default function Hero() {
  const onMove = (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * -18;
    const y = (event.clientY / window.innerHeight - 0.5) * -14;
    const layer = event.currentTarget.querySelector('[data-parallax]');
    if (layer) layer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.12)`;
  };

  const onLeave = (event) => {
    const layer = event.currentTarget.querySelector('[data-parallax]');
    if (layer) layer.style.transform = 'translate3d(0,0,0) scale(1.08)';
  };

  return (
    <section onMouseMove={onMove} onMouseLeave={onLeave} className="relative overflow-hidden bg-basalt text-alabaster">
      <div className="absolute inset-0">
        <div data-parallax className="absolute inset-0 scale-[1.08] transition-transform duration-700 ease-silk">
          <img src={heroImage} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-l from-basalt/95 via-basalt/55 to-basalt/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-basalt via-basalt/10 to-basalt/45" />
      </div>

      <div className="container-x relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:justify-center md:pb-24">
        <div className="max-w-4xl">
          <p className="eyebrow animate-fade-up">متجر الشحن الرقمي · SOLO</p>

          <h1 className="mt-5 font-display text-[clamp(3rem,10vw,8.5rem)] font-semibold leading-[0.95]">
            <span className="block animate-fade-up" style={{ animationDelay: '80ms' }}>
              اشحن
            </span>
            <span
              className="block animate-fade-up text-gold"
              style={{ animationDelay: '180ms' }}
            >
              عالمك الرقمي.
            </span>
          </h1>

          <p
            className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-alabaster/75 md:text-lg"
            style={{ animationDelay: '280ms' }}
          >
            شدات ببجي، جواهر فري فاير، بطاقات بلايستيشن وستيم — باقة واحدة، خطوة واحدة،
            وتسليم خلال دقائق. بلا حسابات وسيطة وبلا انتظار.
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-wrap items-center gap-4"
            style={{ animationDelay: '380ms' }}
          >
            <Link to="/store" className="btn-gold">
              ابدأ الشراء
            </Link>
            <Link
              to="/store?category=games"
              className="btn border-alabaster/30 text-alabaster hover:border-alabaster hover:bg-alabaster hover:text-basalt"
            >
              شحن الألعاب
            </Link>
          </div>
        </div>

        <div className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-alabaster/15 pt-7">
          {[
            ['+120 ألف', 'طلب مكتمل'],
            ['60 ثانية', 'متوسط التسليم'],
            ['4.9 / 5', 'تقييم العملاء'],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="font-display text-2xl font-semibold text-alabaster md:text-3xl">{value}</p>
              <p className="mt-1 text-[0.7rem] tracking-wider text-alabaster/55">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-alabaster/50 md:flex">
        <span className="text-[0.6rem] tracking-widest2">SCROLL</span>
        <span className="scroll-hint block h-10 w-px bg-alabaster/40" />
      </div>
    </section>
  );
}
