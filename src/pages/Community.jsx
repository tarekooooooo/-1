import { useState } from 'react';
import { Link } from 'react-router-dom';
import { communityStats, topPlayers, tournaments } from '../lib/catalog';
import Icon from '../components/ui/Icon';

const extraPlayers = [
  { rank: 5, name: 'FalconEye', score: '12,340', color: '#22d3ee' },
  { rank: 6, name: 'GhostRider', score: '11,980', color: '#2f7bff' },
  { rank: 7, name: 'DesertFox', score: '11,220', color: '#10b981' },
  { rank: 8, name: 'IronWolf', score: '10,870', color: '#f97316' },
];

const groups = [
  { name: 'محترفو ببجي', members: '12.4K', icon: 'gamepad', color: '#8b5cf6' },
  { name: 'مجتمع فري فاير', members: '9.8K', icon: 'zap', color: '#f97316' },
  { name: 'لاعبو فالورانت', members: '6.1K', icon: 'trophy', color: '#ef4444' },
];

export default function Community() {
  const [tab, setTab] = useState('players');
  const players = [...topPlayers, ...extraPlayers];

  return (
    <div className="container-x space-y-5 py-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Community</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">المجتمع</h1>
          <p className="mt-1 text-xs text-muted">تنافس، تعلّم، وشارك أفضل لحظاتك مع لاعبي SOLO.</p>
        </div>
        <Link to="/tournaments" className="btn-ghost">
          <Icon name="trophy" size={16} /> البطولات
        </Link>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {communityStats.map((stat) => (
          <div key={stat.label} className="card flex items-center gap-3 p-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ backgroundColor: `${stat.color}22`, color: stat.color }}>
              <Icon name={stat.icon} size={19} filled={stat.icon === 'star'} />
            </span>
            <div>
              <p className="text-sm font-extrabold">{stat.value}</p>
              <p className="text-[0.6rem] text-muted">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {[
          { id: 'players', label: 'اللاعبون' },
          { id: 'tournaments', label: 'البطولات' },
          { id: 'groups', label: 'المجموعات' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`chip ${tab === item.id ? 'chip-active' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'players' && (
        <section className="card p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-extrabold">
              <Icon name="users" size={17} className="text-brand-cyan" /> أفضل اللاعبين
            </h2>
            <span className="text-[0.62rem] text-muted">هذا الأسبوع</span>
          </div>
          <ul className="mt-3 divide-y divide-line/60">
            {players.map((player) => (
              <li key={player.rank} className="flex items-center gap-3 py-2.5">
                <span className="w-5 text-center text-xs font-extrabold" style={{ color: player.color }}>
                  {player.rank}
                </span>
                <span
                  className="grid h-9 w-9 place-items-center rounded-full text-xs font-extrabold"
                  style={{ backgroundColor: `${player.color}22`, color: player.color }}
                >
                  {player.name.slice(0, 1)}
                </span>
                <span className="flex-1 truncate text-xs font-bold">{player.name}</span>
                <span className="font-display text-xs font-extrabold text-muted">{player.score}</span>
                {player.rank <= 3 && <Icon name="crown" size={15} className="text-brand-gold" filled />}
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === 'tournaments' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tournaments.map((tournament) => (
            <article key={tournament.id} className="card overflow-hidden">
              <div className="relative h-32">
                <img src={tournament.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
                <span className="badge absolute end-2 top-2 bg-brand-green/90 text-white">{tournament.status}</span>
                <div className="absolute inset-x-3 bottom-2">
                  <p className="text-sm font-extrabold">{tournament.title}</p>
                  <p className="text-[0.62rem] text-muted">{tournament.game}</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 text-[0.65rem]">
                <span className="text-brand-gold">الجائزة {tournament.prize}</span>
                <span className="text-muted">{tournament.slots} لاعب</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'groups' && (
        <div className="grid gap-3 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.name} className="card flex items-center gap-3 p-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ backgroundColor: `${group.color}22`, color: group.color }}>
                <Icon name={group.icon} size={20} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-bold">{group.name}</p>
                <p className="text-[0.62rem] text-muted">{group.members} عضو</p>
              </div>
              <button type="button" className="btn-ghost px-2.5 py-1.5 text-[0.62rem]">انضم</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
