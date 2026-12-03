import { Link } from 'react-router-dom';
import { communityStats, topPlayers, tournaments, getProduct } from '../../lib/catalog';
import { useApp } from '../../lib/store';
import Icon from '../ui/Icon';

export default function DashboardPanels() {
  const { user } = useApp();
  const pubg = getProduct('pubg-mobile');

  return (
    <section className="hidden gap-4 lg:grid lg:grid-cols-2 xl:grid-cols-4">
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="users" size={17} className="text-brand-cyan" /> المجتمع
          </h3>
          <Link to="/community" className="text-[0.65rem] font-bold text-brand-cyan hover:text-ink">الكل</Link>
        </div>
        <p className="mt-1 text-[0.65rem] text-muted">أفضل اللاعبين هذا الأسبوع</p>
        <ul className="mt-3 space-y-2">
          {topPlayers.map((player) => (
            <li key={player.rank} className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-panel2 text-[0.65rem] font-extrabold" style={{ color: player.color }}>
                {player.rank}
              </span>
              <span className="flex-1 truncate text-xs font-semibold">{player.name}</span>
              <span className="text-[0.65rem] font-bold text-muted">{player.score}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-extrabold">
            <Icon name="trophy" size={17} className="text-brand-gold" /> البطولات
          </h3>
          <Link to="/tournaments" className="text-[0.65rem] font-bold text-brand-cyan hover:text-ink">الكل</Link>
        </div>
        <div className="mt-3 space-y-2.5">
          {tournaments.slice(0, 2).map((tournament) => (
            <div key={tournament.id} className="flex items-center gap-2.5 rounded-xl border border-line/70 bg-panel2/40 p-2">
              <img src={tournament.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold">{tournament.title}</p>
                <p className="text-[0.62rem] text-muted">{tournament.date} · الجائزة {tournament.prize}</p>
              </div>
              <Link to="/tournaments" className="rounded-lg bg-brand/15 px-2 py-1 text-[0.6rem] font-bold text-brand-cyan">انضم</Link>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-4">
        <h3 className="flex items-center gap-2 text-sm font-extrabold">
          <Icon name="user" size={17} className="text-brand-violet" /> الملف الشخصي
        </h3>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-violet text-sm font-extrabold text-white">
            {user.name.slice(0, 1)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{user.name}</p>
            <p className="text-[0.62rem] text-muted">عضوية {user.tier} · مستوى {user.level}</p>
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between text-[0.6rem] text-muted">
            <span>التقدم للمستوى التالي</span>
            <span>72%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-panel2">
            <div className="h-full w-[72%] rounded-full bg-gradient-to-l from-brand-cyan to-brand-violet" />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            { label: 'بطولات', value: '3' },
            { label: 'إنجازات', value: '12' },
            { label: 'طلبات', value: '24' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg bg-panel2/60 py-1.5">
              <p className="text-xs font-extrabold">{stat.value}</p>
              <p className="text-[0.55rem] text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-4">
        <h3 className="flex items-center gap-2 text-sm font-extrabold">
          <Icon name="chart" size={17} className="text-brand-green" /> إحصائيات عامة
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {communityStats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-line/60 bg-panel2/40 p-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ backgroundColor: `${stat.color}22`, color: stat.color }}>
                <Icon name={stat.icon} size={14} filled={stat.icon === 'star'} />
              </span>
              <p className="mt-1.5 text-sm font-extrabold">{stat.value}</p>
              <p className="text-[0.55rem] text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        {pubg && (
          <Link to={`/product/${pubg.slug}`} className="mt-3 flex items-center justify-between rounded-xl border border-line/60 bg-panel2/40 px-2.5 py-2">
            <span className="text-[0.65rem] font-bold">PUBG Mobile UC</span>
            <Icon name="chevron-left" size={14} className="text-muted" />
          </Link>
        )}
      </div>
    </section>
  );
}
