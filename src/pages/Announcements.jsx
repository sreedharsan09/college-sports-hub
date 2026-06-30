import { useEffect, useMemo, useState } from 'react';
import { FaBullhorn } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import { listCollection } from '../services/firestoreService';

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    listCollection('announcements').then(setAnnouncements);
  }, []);

  const priorities = ['All', ...new Set(announcements.map((item) => item.priority))];
  const visible = useMemo(() => announcements.filter((item) => `${item.title} ${item.body} ${item.category}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All' || item.priority === filter)), [announcements, search, filter]);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Official Updates" title="Announcements" description="Published notices for schedule changes, safety updates, media calls, and tournament administration." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={priorities} />
      <div className="grid gap-4">
        {visible.map((item) => (
          <article key={item.id} className="glass rounded-lg p-5">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-cyan-400/12 text-cyan-200"><FaBullhorn /></span>
                <div>
                  <h2 className="text-xl font-black text-white">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.body}</p>
                </div>
              </div>
              <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-bold text-cyan-200">{item.priority}</span>
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-slate-500">{item.category} · {item.publishedAt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
