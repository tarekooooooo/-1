import { Link } from 'react-router-dom';

export default function TournamentCard({ tournament }) {
  const date = new Date(tournament.startsAt).toLocaleDateString('ar', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const full = tournament.joined >= tournament.players;
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
      <p className="text-xs text-slate-400">{tournament.game}</p>
      <h3 className="mt-1 text-lg font-bold">{tournament.title}</h3>
      <p className="mt-2 text-sm text-slate-300">الجائزة: ${tournament.prize}</p>
      <p className="text-sm text-slate-300">يبدأ: {date}</p>
      <p className="text-sm text-slate-300">
        اللاعبون: {tournament.joined}/{tournament.players}
      </p>
      <Link
        to="/tournaments"
        className={`mt-3 block rounded-lg px-3 py-2 text-center text-sm font-bold ${
          full ? 'bg-slate-700 text-slate-300' : 'bg-amber-400 text-slate-950'
        }`}
      >
        {full ? 'مكتملة' : 'سجّل الآن'}
      </Link>
    </div>
  );
}
