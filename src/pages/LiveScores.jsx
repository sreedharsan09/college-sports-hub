import { useEffect, useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import MatchCard from '../components/MatchCard';
import { listCollection } from '../services/firestoreService';

export default function LiveScores() {
  const [matches, setMatches] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    listCollection('matches').then(setMatches);
  }, []);

  const sports = ['All', ...new Set(matches.map((match) => match.sport))];
  const visible = useMemo(() => matches.filter((match) => {
    const text = `${match.homeTeam} ${match.awayTeam} ${match.venue}`.toLowerCase();
    return match.status === 'Live' && text.includes(search.toLowerCase()) && (filter === 'All' || match.sport === filter);
  }), [matches, search, filter]);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Live Center" title="Live Scores" description="Follow every active campus fixture with scorelines, venue details, match clock, and sport filters." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={sports} />
      <div className="grid gap-4 lg:grid-cols-2">
        {visible.map((match) => <MatchCard key={match.id} match={match} />)}
      </div>
    </div>
  );
}
