import { Link } from 'react-router-dom';
import { ctaImage } from '../../lib/catalog';
import Reveal from '../Reveal';

export default function Cta() {
  return (
    <section className="relative overflow-hidden">
      <img src={ctaImage} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-basalt/75" />

      <div className="container-x relative py-24 text-center text-alabaster md:py-32">
        <Reveal>
          <p className="eyebrow">جاهز؟</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.2rem,6vw,4.5rem)] font-semibold leading-tight">
            باقة واحدة تفصلك عن عالمك.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-alabaster/65 md:text-base">
            اختر لعبتك الآن، وأكمل الطلب في أقل من دقيقة. التسليم فوري والدعم معك خطوة بخطوة.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/store" className="btn-gold">
              تسوّق الآن
            </Link>
            <Link
              to="/support"
              className="btn border-alabaster/35 text-alabaster hover:border-alabaster hover:bg-alabaster hover:text-basalt"
            >
              تحتاج مساعدة؟
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
