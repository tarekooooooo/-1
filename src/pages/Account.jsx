import { Link } from 'react-router-dom';
import { devices } from '../lib/catalog';
import { useApp } from '../lib/store';
import Icon from '../components/ui/Icon';

const sideLinks = [
  { label: 'الأجهزة الموثوقة', icon: 'shield', active: true },
  { label: 'المحفظة', icon: 'wallet', to: '/wallet' },
  { label: 'بطاقات الهدايا', icon: 'gift', to: '/gift-cards' },
  { label: 'مستوى العضوية', icon: 'crown' },
  { label: 'سجل الطلبات', icon: 'box', to: '/orders' },
  { label: 'برنامج الإحالة', icon: 'users' },
  { label: 'الدعم والمساعدة', icon: 'headset', to: '/support' },
];

export default function Account() {
  const { user, toast } = useApp();

  return (
    <div className="container-x py-6">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">My Account</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">حسابي</h1>
        </div>
        <Link to="/" className="btn-ghost">
          <Icon name="home" size={16} /> الرئيسية
        </Link>
      </header>

      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <aside className="card h-fit p-2.5">
          <ul className="space-y-1">
            {sideLinks.map((link) => {
              const content = (
                <>
                  <Icon name={link.icon} size={17} />
                  <span className="flex-1">{link.label}</span>
                  {link.active && <Icon name="chevron-left" size={14} />}
                </>
              );
              const className = `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                link.active ? 'bg-brand text-white shadow-glow' : 'text-muted hover:bg-panel2/70 hover:text-ink'
              }`;
              return (
                <li key={link.label}>
                  {link.to ? (
                    <Link to={link.to} className={className}>{content}</Link>
                  ) : (
                    <button type="button" onClick={() => toast('هذا القسم قيد التجهيز')} className={`${className} w-full text-start`}>
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="space-y-5">
          <section className="relative overflow-hidden rounded-3xl border border-brand-violet/40 bg-gradient-to-l from-[#2a1a63] via-[#1a1145] to-[#0b1030] p-5">
            <div className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full bg-brand-violet/40 blur-3xl" />
            <div className="relative flex flex-wrap items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-violet text-2xl font-extrabold text-white ring-4 ring-white/10">
                {user.name.slice(0, 1)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-extrabold text-white">{user.fullName}</h2>
                  <span className="badge border border-brand-gold/40 bg-brand-gold/15 text-brand-gold">
                    <Icon name="crown" size={11} filled /> {user.tier}
                  </span>
                  {user.verified && (
                    <span className="badge border border-brand-green/40 bg-brand-green/15 text-brand-green">
                      <Icon name="check" size={11} /> متحقق
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-white/65">{user.email}</p>
                <p className="mt-0.5 text-[0.65rem] text-white/50">عضو منذ {user.memberSince} · مستوى {user.level}</p>
              </div>
              <button
                type="button"
                onClick={() => toast('سيتم فتح نموذج تعديل الحساب قريباً')}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20"
              >
                تعديل الحساب
              </button>
            </div>
            <p className="relative mt-4 font-display text-[0.7rem] font-bold uppercase tracking-[0.35em] text-white/25">
              Play More Win More
            </p>
          </section>

          <section className="card p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-extrabold">
                <Icon name="shield" size={17} className="text-brand-cyan" /> الأجهزة الموثوقة
              </h2>
              <span className="text-[0.62rem] text-muted">{devices.length} أجهزة مرتبطة بحسابك</span>
            </div>

            <div className="mt-4 space-y-3">
              {devices.map((device) => (
                <article
                  key={device.id}
                  className={`rounded-2xl border p-4 ${
                    device.current ? 'border-brand/40 bg-brand/5' : 'border-line/70 bg-panel2/40'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className={`grid h-11 w-11 place-items-center rounded-xl ${device.current ? 'bg-brand/20 text-brand-cyan' : 'bg-panel2 text-muted'}`}>
                        <Icon name={device.type === 'phone' ? 'phone' : 'monitor'} size={20} />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-extrabold">{device.name}</p>
                          {device.current && (
                            <span className="flex items-center gap-1 rounded-full border border-brand-green/40 bg-brand-green/10 px-2 py-0.5 text-[0.55rem] font-bold text-brand-green">
                              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> الجهاز الحالي
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[0.62rem] text-muted">{device.os}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[0.6rem] text-muted">
                          <span className="flex items-center gap-1"><Icon name="globe" size={11} /> {device.ip}</span>
                          <span>·</span>
                          <span>{device.location}</span>
                          <span>·</span>
                          <span>{device.isp}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-[0.58rem] text-muted sm:text-[0.62rem]">
                      <div>
                        <p className="text-muted/70">أول دخول</p>
                        <p className="mt-0.5 font-semibold text-ink">{device.firstLogin}</p>
                      </div>
                      <div>
                        <p className="text-muted/70">آخر استخدام</p>
                        <p className="mt-0.5 font-semibold text-ink">{device.lastUse}</p>
                      </div>
                      <div>
                        <p className="text-muted/70">انتهاء الثقة</p>
                        <p className="mt-0.5 font-semibold text-ink">{device.expires}</p>
                      </div>
                    </div>
                  </div>

                  {device.current ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" onClick={() => toast('تم تسجيل الخروج من الجهاز')} className="btn-violet px-3 py-1.5 text-[0.65rem]">
                        تسجيل الخروج من هذا الجهاز
                      </button>
                      <button type="button" onClick={() => toast('تمت إزالة الثقة عن الجهاز')} className="btn-danger px-3 py-1.5 text-[0.65rem]">
                        إزالة الثقة
                      </button>
                      <button type="button" onClick={() => toast('سيتم فتح نافذة إعادة التسمية')} className="btn-primary px-3 py-1.5 text-[0.65rem]">
                        إعادة تسمية الجهاز
                      </button>
                    </div>
                  ) : (
                    <div className="mt-3 flex justify-end">
                      <button type="button" onClick={() => toast('خيارات الجهاز')} className="text-muted hover:text-ink">
                        <Icon name="chevron-left" size={16} />
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
