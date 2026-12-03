import Icon from '../ui/Icon';

const features = [
  { label: 'دعم فني 24/7', icon: 'headset', color: '#2f7bff' },
  { label: 'أمان وموثوقية 100%', icon: 'shield', color: '#10b981' },
  { label: 'تسليم فوري بعد الدفع', icon: 'zap', color: '#f5c451' },
  { label: 'طرق دفع متعددة', icon: 'credit-card', color: '#8b5cf6' },
];

export default function FeatureStrip() {
  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {features.map((feature) => (
        <div
          key={feature.label}
          className="flex items-center gap-3 rounded-2xl border border-line/70 bg-panel/70 px-3 py-3.5 transition hover:border-brand/40"
        >
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
            style={{ backgroundColor: `${feature.color}1f`, color: feature.color }}
          >
            <Icon name={feature.icon} size={19} />
          </span>
          <span className="text-[0.7rem] font-bold leading-snug text-muted">{feature.label}</span>
        </div>
      ))}
    </section>
  );
}
