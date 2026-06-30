import { useEffect, useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import MatchCard from '../components/MatchCard';
import Pagination from '../components/Pagination';
import { listCollection } from '../services/firestoreService';

const pageSize = 4;

export default function UpcomingMatches() {
  const [matches, setMatches] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    listCollection('matches').then(setMatches);
  }, []);

  const sports = ['All', ...new Set(matches.map((match) => match.sport))];
  const filtered = useMemo(() => matches.filter((match) => {
    const text = `${match.homeTeam} ${match.awayTeam} ${match.venue}`.toLowerCase();
    return match.status === 'Upcoming' && text.includes(search.toLowerCase()) && (filter === 'All' || match.sport === filter);
  }), [matches, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Fixture Desk" title="Upcoming Matches" description="Browse confirmed fixtures by sport, venue, team, and date." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={sports} />
      <div className="grid gap-4 lg:grid-cols-2">
        {visible.map((match) => <MatchCard key={match.id} match={match} />)}
      </div>
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}
