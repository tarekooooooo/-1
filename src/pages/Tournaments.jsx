import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import TournamentCard from '../components/TournamentCard.jsx';

export default function Tournaments() {
  const [tournaments, setTournaments] = useState([]);
  useEffect(() => {
    api.entities.Tournament.list({ sort: 'starts_at', limit: 20 }).then(setTournaments);
  }, []);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">البطولات</h1>
      <p className="text-slate-400">سجّل في البطولات القادمة ونافس على الجوائز.</p>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {tournaments.map((t) => (
          <TournamentCard key={t.id} tournament={t} />
        ))}
      </div>
    </div>
  );
}
