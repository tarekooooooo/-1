import Reveal from '../Reveal';

const steps = [
  {
    title: 'اختر اللعبة',
    text: 'تصفح الألعاب والبطاقات واختر ما يناسبك — كل الباقات والأسعار واضحة أمامك.',
  },
  {
    title: 'أدخل بياناتك',
    text: 'اكتب آي دي اللاعب أو بريدك، وحدّد السيرفر أو المنطقة إن لزم. لا حاجة لكلمة مرور.',
  },
  {
    title: 'استلم فوراً',
    text: 'أكمل الدفع وستصل الشحنة أو البطاقة إلى حسابك خلال دقيقة — مع إشعار فوري.',
  },
];

export default function Steps() {
  return (
    <section id="steps" className="container-x py-20 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">كيف يعمل</p>
        <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">
          ثلاث خطوات. لا أكثر.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-basalt/60">
          صممنا كل خطوة لتكون واضحة تماماً. لا تسجيل معقّد، لا انتظار، ولا رسوم خفية.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-px overflow-hidden border border-basalt/10 bg-basalt/10 md:grid-cols-3">
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={index * 90} className="bg-alabaster">
            <div className="flex h-full flex-col p-8 md:p-10">
              <span className="font-display text-5xl font-light text-gold/70">0{index + 1}</span>
              <h3 className="mt-6 font-display text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-basalt/60">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
