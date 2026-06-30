import { useEffect, useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import Pagination from '../components/Pagination';
import { listCollection } from '../services/firestoreService';

const pageSize = 6;

export default function PlayerProfiles() {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    listCollection('players').then(setPlayers);
  }, []);

  const sports = ['All', ...new Set(players.map((player) => player.sport))];
  const filtered = useMemo(() => players.filter((player) => {
    const text = `${player.name} ${player.team} ${player.position}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (filter === 'All' || player.sport === filter);
  }), [players, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Athlete Index" title="Player Profiles" description="Search student athletes by name, team, sport, position, jersey number, and performance stats." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={sports} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((player) => (
          <article key={player.id} className="glass overflow-hidden rounded-lg">
            <img src={player.image} alt={player.name} className="h-56 w-full object-cover" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black text-white">{player.name}</h2>
                  <p className="text-sm text-slate-400">{player.position} · {player.team}</p>
                </div>
                <span className="rounded-lg bg-cyan-400 px-3 py-2 text-lg font-black text-slate-950">#{player.jersey}</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <span className="rounded-lg bg-slate-950/70 p-2"><b className="block text-white">{player.goals}</b><small className="text-slate-400">Scores</small></span>
                <span className="rounded-lg bg-slate-950/70 p-2"><b className="block text-white">{player.assists}</b><small className="text-slate-400">Assists</small></span>
                <span className="rounded-lg bg-slate-950/70 p-2"><b className="block text-white">{player.year}</b><small className="text-slate-400">Year</small></span>
              </div>
            </div>
          </article>
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}
