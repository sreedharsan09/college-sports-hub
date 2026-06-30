import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { FaClock, FaCommentDots, FaFutbol, FaPlus, FaSave, FaStopwatch, FaTshirt } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import StatCard from '../components/StatCard';
import { listCollection, updateDocument } from '../services/firestoreService';

export default function LiveMatchCenter() {
  const [matches, setMatches] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [comment, setComment] = useState('');

  useEffect(() => {
    listCollection('matches').then((items) => {
      setMatches(items);
      setSelectedId(items.find((item) => item.status === 'Live')?.id || items[0]?.id || '');
    });
  }, []);

  const visible = useMemo(() => matches.filter((match) => {
    const text = `${match.homeTeam} ${match.awayTeam} ${match.sport} ${match.status}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (filter === 'All' || match.sport === filter);
  }), [matches, search, filter]);
  const match = matches.find((item) => item.id === selectedId) || visible[0] || {};
  const sports = ['All', ...new Set(matches.map((item) => item.sport))];

  const patchMatch = async (patch) => {
    try {
      await updateDocument('matches', match.id, patch);
      setMatches((current) => current.map((item) => (item.id === match.id ? { ...item, ...patch } : item)));
    } catch (error) {
      toast.error(error.message);
    }
  };

  const addCommentary = async () => {
    if (!comment.trim()) return;
    const commentary = [`${match.minute || match.overs || 'Live'} ${comment}`, ...(match.commentary || [])];
    await patchMatch({ commentary });
    setComment('');
    toast.success('Commentary published');
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Live Match Center" title="Real-Time Scoring Studio" description="Manage football goals, cards, substitutions, match timer, cricket overs, wickets, commentary, and match statistics." />
      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={sports} />
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <section className="glass rounded-lg p-4">
          <h2 className="mb-4 text-xl font-black text-white">Matches</h2>
          <div className="grid gap-3">
            {visible.map((item) => (
              <button key={item.id} onClick={() => setSelectedId(item.id)} className={`rounded-lg border p-3 text-left ${item.id === match.id ? 'border-cyan-300 bg-cyan-400/12' : 'border-slate-800 bg-slate-950/60'}`}>
                <span className="block font-black text-white">{item.homeTeam} vs {item.awayTeam}</span>
                <span className="text-sm text-slate-400">{item.sport} | {item.status} | {item.date}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="glass rounded-lg p-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-200">{match.sport} | {match.status}</p>
              <h2 className="mt-2 text-3xl font-black text-white">{match.homeTeam} {match.homeScore} - {match.awayScore} {match.awayTeam}</h2>
              <p className="text-sm text-slate-400">{match.venue} | {match.round || 'Fixture'}</p>
            </div>
            <button className="btn-primary" onClick={() => patchMatch({ status: match.status === 'Live' ? 'Paused' : 'Live', timerStatus: match.status === 'Live' ? 'Paused' : 'Running' })}><FaStopwatch /> {match.status === 'Live' ? 'Pause' : 'Go Live'}</button>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-4">
            <StatCard icon={FaClock} label="Timer" value={match.sport === 'Cricket' ? match.overs || '0.0' : `${match.minute || 0}'`} />
            <StatCard icon={FaFutbol} label="Home" value={match.homeScore || 0} />
            <StatCard icon={FaTshirt} label="Away" value={match.awayScore || 0} />
            <StatCard icon={FaCommentDots} label="Events" value={(match.commentary || []).length} />
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-4">
            <input className="field" type="number" value={match.homeScore || 0} onChange={(event) => patchMatch({ homeScore: Number(event.target.value) })} />
            <input className="field" type="number" value={match.awayScore || 0} onChange={(event) => patchMatch({ awayScore: Number(event.target.value) })} />
            <input className="field" placeholder={match.sport === 'Cricket' ? 'Overs' : 'Minute'} value={match.sport === 'Cricket' ? match.overs || '' : match.minute || ''} onChange={(event) => patchMatch(match.sport === 'Cricket' ? { overs: event.target.value } : { minute: Number(event.target.value) })} />
            {match.sport === 'Cricket' ? <input className="field" type="number" placeholder="Wickets" value={match.wickets || 0} onChange={(event) => patchMatch({ wickets: Number(event.target.value) })} /> : <input className="field" placeholder="Scorer / card / sub" onBlur={(event) => event.target.value && patchMatch({ scorers: [event.target.value, ...(match.scorers || [])] })} />}
          </div>

          {match.sport === 'Cricket' && (
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <input className="field" placeholder="Striker" value={match.striker || ''} onChange={(event) => patchMatch({ striker: event.target.value })} />
              <input className="field" placeholder="Non-striker" value={match.nonStriker || ''} onChange={(event) => patchMatch({ nonStriker: event.target.value })} />
              <input className="field" placeholder="Bowler" value={match.bowler || ''} onChange={(event) => patchMatch({ bowler: event.target.value })} />
            </div>
          )}

          <div className="mt-5 flex gap-3">
            <input className="field" placeholder="Live commentary update" value={comment} onChange={(event) => setComment(event.target.value)} />
            <button className="btn-primary" onClick={addCommentary}><FaPlus /> Add</button>
          </div>
          <div className="mt-5 grid gap-3">
            {(match.commentary || []).map((item, index) => <p key={`${item}-${index}`} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">{item}</p>)}
          </div>
          <button className="btn-primary mt-5" onClick={() => toast.success('Match center saved')}><FaSave /> Save Match</button>
        </section>
      </div>
    </div>
  );
}
