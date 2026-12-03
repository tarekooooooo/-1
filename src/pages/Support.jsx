import { Link } from 'react-router-dom';

const faqs = [
  {
    q: 'كم يستغرق وصول الطلب؟',
    a: 'معظم الطلبات تُنفَّذ خلال 60 ثانية. في أوقات الذروة قد يستغرق الشحن حتى 10 دقائق، وستصلك رسالة عند اكتماله.',
  },
  {
    q: 'هل أحتاج إلى كلمة مرور حسابي؟',
    a: 'لا. لشحن الألعاب نحتاج فقط آي دي اللاعب والمنطقة. للبطاقات الرقمية نحتاج بريدك الإلكتروني لاستلام الكود.',
  },
  {
    q: 'ماذا لو أدخلت آي دي خاطئاً؟',
    a: 'تواصل معنا فوراً قبل تنفيذ الطلب. بعد الشحن لا يمكن التراجع، لذلك راجع الآي دي جيداً قبل الدفع.',
  },
  {
    q: 'ما طرق الدفع المتاحة؟',
    a: 'البطاقات المصرفية (Visa / Mastercard)، التحويل البنكي المحلي داخل ليبيا، والعملات الرقمية (USDT / BTC).',
  },
  {
    q: 'هل الأسعار تشمل الرسوم؟',
    a: 'نعم. السعر المعروض هو السعر النهائي بالعملة التي تختارها، بلا رسوم مخفية.',
  },
];

export default function Support() {
  return (
    <div className="pt-[76px]">
      <section className="border-b border-basalt/10 bg-sand">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow">الدعم</p>
          <h1 className="mt-3 font-display text-4xl font-semibold md:text-6xl">نحن هنا للمساعدة</h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-basalt/60">
            إجابات سريعة على أكثر الأسئلة شيوعاً، وقناة تواصل مباشرة مع الفريق.
          </p>
        </div>
      </section>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <h2 className="font-display text-2xl font-semibold">الأسئلة الشائعة</h2>
          <div className="mt-6 divide-y divide-basalt/10 border-y border-basalt/10">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-4">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold">
                  {faq.q}
                  <span className="text-gold transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-basalt/60">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <aside className="h-fit border border-basalt/10 bg-sand p-7">
          <p className="eyebrow">قنوات التواصل</p>
          <h2 className="mt-2 font-display text-xl font-semibold">تحدث مع فريقنا</h2>
          <div className="mt-5 space-y-3 text-sm">
            <a
              href="mailto:luca@solo.store"
              className="flex items-center justify-between border border-basalt/15 px-4 py-3 transition-colors hover:border-gold"
            >
              <span>البريد الإلكتروني</span>
              <span className="text-basalt/50">luca@solo.store</span>
            </a>
            <a
              href="https://wa.me/218910000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between border border-basalt/15 px-4 py-3 transition-colors hover:border-gold"
            >
              <span>واتساب</span>
              <span className="text-basalt/50">رد خلال دقائق</span>
            </a>
          </div>

          <div className="mt-6 bg-sand p-6">
            <p className="text-xs font-bold tracking-widest text-basalt/50">ساعات العمل</p>
            <p className="mt-2 text-sm text-basalt/70">كل يوم · 9:00 صباحاً — 2:00 بعد منتصف الليل</p>
            <p className="mt-4 text-xs leading-relaxed text-basalt/45">
              الطلبات تُنفَّذ آلياً على مدار الساعة، لكن الرد البشري متاح خلال ساعات العمل.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
