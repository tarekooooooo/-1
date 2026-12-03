import { editorialImage } from '../../lib/catalog';
import Reveal from '../Reveal';

const features = [
  {
    title: 'تسليم فوري',
    text: 'معظم الطلبات تُنفَّذ خلال 60 ثانية. البطاقات تصل إلى بريدك مباشرة.',
  },
  {
    title: 'دفع محلي وآمن',
    text: 'ادفع بالدينار الليبي أو البطاقة أو العملات الرقمية — دون كشف بياناتك.',
  },
  {
    title: 'أسعار بلا مفاجآت',
    text: 'السعر الذي تراه هو السعر النهائي، مع رسوم واضحة ومكتوبة قبل الدفع.',
  },
  {
    title: 'دعم عربي حقيقي',
    text: 'فريق يجيبك بالعربية على مدار الساعة، قبل الشراء وبعده.',
  },
];

export default function Editorial() {
  return (
    <section className="bg-basalt py-20 text-alabaster md:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <img
              src={editorialImage}
              alt="تجربة SOLO الرقمية"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover shadow-plinth"
            />
            <div className="absolute -bottom-6 -left-6 hidden bg-gold px-6 py-5 text-basalt sm:block">
              <p className="font-display text-3xl font-bold leading-none">4.9</p>
              <p className="mt-1 text-[0.65rem] tracking-widest">تقييم 12,400 عميل</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow">لماذا SOLO</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">
            متجر واحد،
            <br />
            معايير لا تُساوم.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-alabaster/60">
            بدأنا SOLO لأن الشحن الرقمي يستحق تجربة أنظف: أسعار مفهومة، تسليم فوري، ودعم
            يرد عليك فعلاً.
          </p>

          <div className="mt-10 grid gap-7 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div key={feature.title} className="border-t border-alabaster/15 pt-4">
                <p className="text-[0.65rem] tracking-widest text-gold">0{index + 1}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-alabaster/55">{feature.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
