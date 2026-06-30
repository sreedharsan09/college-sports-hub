import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { listCollection } from '../services/firestoreService';

export default function TournamentBrackets() {
  const [tournaments, setTournaments] = useState([]);

  useEffect(() => {
    listCollection('tournaments').then(setTournaments);
  }, []);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Knockout View" title="Tournament Brackets" description="Visual bracket boards for inter-college competitions and seeded tournament rounds." />
      <div className="grid gap-5">
        {tournaments.map((tournament) => (
          <section key={tournament.id} className="glass rounded-lg p-5">
            <div className="mb-5 flex flex-col justify-between gap-2 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-black text-white">{tournament.name}</h2>
                <p className="text-sm text-slate-400">{tournament.sport} · {tournament.teams} teams · Starts {tournament.startDate}</p>
              </div>
              <span className="rounded-full bg-cyan-400/12 px-3 py-1 text-sm font-bold text-cyan-200">{tournament.status}</span>
            </div>
            <div className="grid gap-4 overflow-x-auto md:grid-cols-4">
              {['Quarter Finals', 'Semi Finals', 'Final', 'Champion'].map((round, roundIndex) => (
                <div key={round} className="min-w-52">
                  <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-slate-400">{round}</p>
                  <div className="grid gap-3">
                    {(tournament.bracket || []).slice(0, Math.max(1, 8 / 2 ** roundIndex)).map((team, index) => (
                      <div key={`${team}-${round}`} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                        <p className="font-bold text-white">{roundIndex === 3 ? tournament.bracket[0] : team}</p>
                        <p className="text-xs text-slate-500">Seed {index + 1}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
