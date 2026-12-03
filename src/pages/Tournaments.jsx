import { tournaments } from '../lib/catalog';
import { useApp } from '../lib/store';
import Icon from '../components/ui/Icon';

export default function Tournaments() {
  const { toast } = useApp();

  return (
    <div className="container-x space-y-5 py-6">
      <header>
        <p className="eyebrow">Tournaments</p>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">البطولات</h1>
        <p className="mt-1 text-xs text-muted">انضم إلى بطولات SOLO ونافس على جوائز نقدية حقيقية.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tournaments.map((tournament) => (
          <article key={tournament.id} className="card overflow-hidden">
            <div className="relative h-40">
              <img src={tournament.image} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
              <span className="badge absolute end-3 top-3 border border-brand-green/40 bg-brand-green/15 text-brand-green">
                {tournament.status}
              </span>
              <div className="absolute inset-x-4 bottom-3">
                <p className="text-base font-extrabold">{tournament.title}</p>
                <p className="text-[0.65rem] text-muted">{tournament.game}</p>
              </div>
            </div>

            <div className="space-y-3 p-4">
              <div className="grid grid-cols-3 gap-2 text-center text-[0.6rem]">
                <div className="rounded-lg bg-panel2/60 py-2">
                  <p className="text-muted">الجائزة</p>
                  <p className="mt-0.5 font-extrabold text-brand-gold">{tournament.prize}</p>
                </div>
                <div className="rounded-lg bg-panel2/60 py-2">
                  <p className="text-muted">التاريخ</p>
                  <p className="mt-0.5 font-extrabold text-ink">{tournament.date}</p>
                </div>
                <div className="rounded-lg bg-panel2/60 py-2">
                  <p className="text-muted">المقاعد</p>
                  <p className="mt-0.5 font-extrabold text-ink">{tournament.slots}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toast(`تم إرسال طلب الانضمام إلى ${tournament.title}`)}
                className="btn-primary w-full py-2 text-xs"
              >
                <Icon name="trophy" size={15} /> انضم الآن
              </button>
            </div>
          </article>
        ))}
      </div>

      <section className="card p-5">
        <h2 className="flex items-center gap-2 text-sm font-extrabold">
          <Icon name="info" size={17} className="text-brand-cyan" /> كيف تشارك؟
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { n: 1, title: 'سجّل في البطولة', body: 'اختر البطولة واضغط انضم الآن.' },
            { n: 2, title: 'استعد للعب', body: 'ستصلك تفاصيل الغرفة والموعد قبل الانطلاق.' },
            { n: 3, title: 'العب واربح', body: 'اجمع النقاط واحصل على جائزتك في المحفظة.' },
          ].map((step) => (
            <div key={step.n} className="rounded-xl border border-line/70 bg-panel2/40 p-3">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand/15 text-xs font-extrabold text-brand-cyan">
                {step.n}
              </span>
              <p className="mt-2 text-xs font-bold">{step.title}</p>
              <p className="mt-1 text-[0.62rem] leading-relaxed text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
