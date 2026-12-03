const words = ['تسليم فوري', 'شحن آمن', 'أسعار عادلة', 'دعم 24/7', 'بطاقات رسمية', 'دفع محلي'];

export default function Marquee() {
  return (
    <div className="border-y border-basalt/10 bg-sand py-4">
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 items-center gap-10 whitespace-nowrap pl-10">
          {[...words, ...words, ...words, ...words].map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="flex items-center gap-10 text-[0.7rem] font-semibold tracking-widest2 text-basalt/55"
            >
              {word}
              <span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
