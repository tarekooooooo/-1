import Reveal from '../Reveal';

const quotes = [
  {
    name: 'يوسف . ط',
    city: 'طرابلس',
    text: 'شحنت 1800 شدة لببجي ووصلت خلال أقل من دقيقة. أول مرة أشتري بلا قلق.',
  },
  {
    name: 'سارة . م',
    city: 'بنغازي',
    text: 'بطاقة بلايستيشن وصلت على الإيميل فوراً، والسعر بالدينار أوضح من أي مكان.',
  },
  {
    name: 'أحمد . ب',
    city: 'مصراتة',
    text: 'تعاملت معهم ثلاث مرات، كل مرة نفس الجودة ونفس السرعة. خدمة العملاء ممتازة.',
  },
];

export default function Testimonials() {
  return (
    <section className="container-x py-20 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">آراء العملاء</p>
        <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">
          ثقة تُشترى مرة، وتُستحق كل مرة.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {quotes.map((quote, index) => (
          <Reveal key={quote.name} delay={index * 80}>
            <figure className="flex h-full flex-col border border-basalt/10 bg-sand p-7">
              <span className="font-display text-4xl leading-none text-gold">”</span>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-basalt/75">
                {quote.text}
              </blockquote>
              <figcaption className="mt-6 border-t border-basalt/10 pt-4">
                <p className="text-sm font-semibold">{quote.name}</p>
                <p className="text-xs text-basalt/45">{quote.city}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
