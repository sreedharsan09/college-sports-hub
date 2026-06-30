import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBell, FaFire, FaNewspaper, FaSearch, FaTable } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import MatchCard from '../components/MatchCard';
import { listCollection } from '../services/firestoreService';

export default function SpectatorHub() {
  const [data, setData] = useState({ tournaments: [], matches: [], standings: [], players: [], gallery: [], news: [], notifications: [] });
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    Promise.all([
      listCollection('tournaments'),
      listCollection('matches'),
      listCollection('standings'),
      listCollection('players'),
      listCollection('gallery'),
      listCollection('news'),
      listCollection('notifications'),
    ]).then(([tournaments, matches, standings, players, gallery, news, notifications]) => {
      setData({ tournaments, matches, standings, players, gallery, news, notifications });
    });
  }, []);

  const sports = ['All', ...new Set(data.tournaments.map((item) => item.sport).filter(Boolean))];
  const tournaments = useMemo(() => data.tournaments.filter((item) => {
    const text = `${item.name} ${item.sport} ${item.status}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (filter === 'All' || item.sport === filter);
  }), [data.tournaments, search, filter]);
  const liveMatches = data.matches.filter((item) => item.status === 'Live');
  const topScorers = [...data.players].sort((a, b) => Number(b.goals || 0) - Number(a.goals || 0)).slice(0, 6);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Spectator Hub" title="Follow The Tournament Universe" description="Search tournaments, watch live matches, browse fixtures, standings, top scorers, gallery, news, and notifications." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={sports} />

      <section className="grid gap-4 lg:grid-cols-2">
        {liveMatches.map((match) => <MatchCard key={match.id} match={match} />)}
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="glass rounded-lg p-5 xl:col-span-2">
          <h2 className="mb-4 flex items-center gap-2 text-2xl font-black text-white"><FaSearch className="text-cyan-200" /> Tournaments</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {tournaments.map((item) => (
              <Link key={item.id} to={`/tournaments/${item.publicSlug || item.id}`} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 transition hover:border-cyan-300">
                <p className="font-black text-white">{item.name}</p>
                <p className="text-sm text-slate-400">{item.sport} | {item.format} | {item.status}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 flex items-center gap-2 text-2xl font-black text-white"><FaFire className="text-cyan-200" /> Top Scorers</h2>
          <div className="grid gap-3">
            {topScorers.map((player, index) => <p key={player.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">#{index + 1} {player.name} | {player.goals || 0}</p>)}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-white"><FaTable className="text-cyan-200" /> Standings</h2>
          {data.standings.slice(0, 5).map((item) => <p key={item.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">{item.team} | {item.points} pts</p>)}
        </section>
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-white"><FaNewspaper className="text-cyan-200" /> News</h2>
          {data.news.map((item) => <p key={item.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">{item.title}</p>)}
        </section>
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-white"><FaBell className="text-cyan-200" /> Notifications</h2>
          {data.notifications.slice(0, 4).map((item) => <p key={item.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">{item.title}</p>)}
        </section>
      </div>
    </div>
  );
}
