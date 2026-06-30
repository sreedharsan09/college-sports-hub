import { useEffect, useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import { listCollection } from '../services/firestoreService';

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    listCollection('gallery').then(setItems);
  }, []);

  const sports = ['All', ...new Set(items.map((item) => item.sport))];
  const visible = useMemo(() => items.filter((item) => `${item.title} ${item.sport}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All' || item.sport === filter)), [items, search, filter]);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Media Wall" title="Gallery" description="Curated images from match days, tournament nights, training sessions, finals, and campus sports events." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={sports} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {visible.map((item) => (
          <article key={item.id} className="glass overflow-hidden rounded-lg">
            <img src={item.imageUrl} alt={item.title} className="h-56 w-full object-cover transition duration-500 hover:scale-105" />
            <div className="p-4">
              <h2 className="font-black text-white">{item.title}</h2>
              <p className="text-sm text-slate-400">{item.sport} · {item.uploadedAt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
