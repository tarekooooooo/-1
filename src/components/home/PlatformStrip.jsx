import { platforms } from '../../lib/catalog';

export default function PlatformStrip() {
  return (
    <section className="rounded-2xl border border-line/60 bg-panel/50 px-4 py-4">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p className="text-[0.68rem] font-bold text-muted">ندعم جميع المتاجر والمنصات الرقمية</p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {platforms.map((platform) => (
            <span
              key={platform.id}
              className="grid h-8 min-w-8 place-items-center rounded-lg border border-line/70 bg-panel2/60 px-1.5 text-[0.6rem] font-extrabold"
              style={{ color: platform.color }}
              title={platform.label}
            >
              {platform.short || platform.label.slice(0, 1)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
