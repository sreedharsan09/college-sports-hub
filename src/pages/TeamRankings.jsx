import { useEffect, useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import ChartPanel from '../components/ChartPanel';
import { listCollection } from '../services/firestoreService';

export default function TeamRankings() {
  const [teams, setTeams] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    listCollection('teams').then(setTeams);
  }, []);

  const sports = ['All', ...new Set(teams.map((team) => team.sport))];
  const visible = useMemo(() => teams
    .filter((team) => `${team.name} ${team.coach}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All' || team.sport === filter))
    .sort((a, b) => Number(b.points) - Number(a.points)), [teams, search, filter]);

  const chartData = {
    labels: visible.slice(0, 6).map((team) => team.name),
    datasets: [{ label: 'Points', data: visible.slice(0, 6).map((team) => team.points), backgroundColor: '#22d3ee' }],
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Power Table" title="Team Rankings" description="Live ranking table with sport filters, points, form indicators, and team ratings." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={sports} />
      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <section className="glass overflow-hidden rounded-lg">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-950/70 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                {['Rank', 'Team', 'Sport', 'Coach', 'W', 'L', 'Pts', 'Rating'].map((head) => <th key={head} className="px-4 py-3">{head}</th>)}
              </tr>
            </thead>
            <tbody>
              {visible.map((team, index) => (
                <tr key={team.id} className="border-t border-slate-800">
                  <td className="px-4 py-3 text-cyan-200">#{index + 1}</td>
                  <td className="px-4 py-3 font-black text-white">{team.name}</td>
                  <td className="px-4 py-3">{team.sport}</td>
                  <td className="px-4 py-3">{team.coach}</td>
                  <td className="px-4 py-3">{team.wins}</td>
                  <td className="px-4 py-3">{team.losses}</td>
                  <td className="px-4 py-3 font-black text-white">{team.points}</td>
                  <td className="px-4 py-3 text-limeSignal">{team.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <ChartPanel title="Top Team Points" data={chartData} />
      </div>
    </div>
  );
}
