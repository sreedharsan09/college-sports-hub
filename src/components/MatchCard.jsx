import { FaMapMarkerAlt, FaRegClock } from 'react-icons/fa';

export default function MatchCard({ match }) {
  const live = match.status === 'Live';
  return (
    <article className="glass rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold uppercase text-cyan-200">{match.sport}</span>
        <span className={`rounded-full px-3 py-1 text-xs font-black ${live ? 'bg-rose-500 text-white' : 'bg-cyan-400/15 text-cyan-200'}`}>
          {live ? `LIVE ${match.minute}'` : match.status}
        </span>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <h3 className="text-lg font-black text-white">{match.homeTeam}</h3>
        <div className="rounded-lg bg-slate-950 px-4 py-2 text-2xl font-black text-cyan-200">
          {match.homeScore} - {match.awayScore}
        </div>
        <h3 className="text-right text-lg font-black text-white">{match.awayTeam}</h3>
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-400">
        <span className="inline-flex items-center gap-2"><FaRegClock /> {match.date}</span>
        <span className="inline-flex items-center gap-2"><FaMapMarkerAlt /> {match.venue}</span>
      </div>
    </article>
  );
}
