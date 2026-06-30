import { useEffect, useMemo, useState } from 'react';
import { FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import { listCollection } from '../services/firestoreService';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    listCollection('events').then(setEvents);
  }, []);

  const statuses = ['All', ...new Set(events.map((event) => event.status))];
  const visible = useMemo(() => events.filter((event) => `${event.title} ${event.venue} ${event.sport}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All' || event.status === filter)), [events, search, filter]);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Campus Calendar" title="Events" description="Manageable event listings for ceremonies, finals, panels, sports clinics, and official tournament days." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={statuses} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((event) => (
          <article key={event.id} className="glass rounded-lg p-5">
            <span className="rounded-full bg-cyan-400/12 px-3 py-1 text-xs font-bold text-cyan-200">{event.status}</span>
            <h2 className="mt-4 text-2xl font-black text-white">{event.title}</h2>
            <p className="mt-1 text-sm text-slate-400">{event.sport} · {event.date}</p>
            <div className="mt-5 grid gap-2 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2"><FaMapMarkerAlt className="text-cyan-200" /> {event.venue}</span>
              <span className="inline-flex items-center gap-2"><FaUsers className="text-cyan-200" /> {event.capacity} capacity</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
