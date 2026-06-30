import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaCalendarAlt, FaMedal, FaQrcode, FaTable, FaUsers } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import MatchCard from '../components/MatchCard';
import { listCollection } from '../services/firestoreService';
import { createQrCodeDataUrl } from '../utils/playerIdentity';

export default function PublicTournamentPage() {
  const { slug } = useParams();
  const [data, setData] = useState({ tournaments: [], matches: [], standings: [], players: [], gallery: [] });

  useEffect(() => {
    Promise.all([listCollection('tournaments'), listCollection('matches'), listCollection('standings'), listCollection('players'), listCollection('gallery')]).then(([tournaments, matches, standings, players, gallery]) => {
      setData({ tournaments, matches, standings, players, gallery });
    });
  }, []);

  const tournament = useMemo(() => data.tournaments.find((item) => item.publicSlug === slug || item.id === slug) || {}, [data.tournaments, slug]);
  const matches = data.matches.filter((item) => item.tournamentId === tournament.id || item.tournament === tournament.name);
  const table = data.standings.filter((item) => item.tournamentId === tournament.id);
  const scorers = [...data.players].sort((a, b) => Number(b.goals || 0) - Number(a.goals || 0)).slice(0, 5);

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Public Tournament Page" title={tournament.name || 'Tournament'} description={`${tournament.sport || 'Sport'} tournament with fixtures, standings, top scorers, gallery, registration QR, and live match access.`} actions={<Link className="btn-primary" to="/player-register">Register Now</Link>} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard icon={FaCalendarAlt} label="Start" value={tournament.startDate || 'Soon'} />
        <StatCard icon={FaUsers} label="Teams" value={tournament.maxTeams || tournament.teams || 0} />
        <StatCard icon={FaMedal} label="Prize" value={tournament.prize || 'TBA'} />
        <StatCard icon={FaTable} label="Format" value={tournament.format || 'Knockout'} />
        <StatCard icon={FaQrcode} label="Mode" value={tournament.registrationMode || 'Both'} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        <section className="glass rounded-lg p-5 text-center">
          <img src={createQrCodeDataUrl(tournament.registrationQr || tournament.id || 'REG')} alt="Registration QR" className="mx-auto h-56 w-56 rounded-lg bg-white p-2" />
          <p className="mt-3 font-black text-cyan-200">Scan to register</p>
        </section>
        <section className="grid gap-4">
          {matches.slice(0, 3).map((match) => <MatchCard key={match.id} match={match} />)}
        </section>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 text-2xl font-black text-white">Standings</h2>
          <div className="grid gap-3">
            {table.map((row, index) => <p key={row.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">#{index + 1} {row.team} | {row.points} pts | GD {row.goalDifference ?? row.netRunRate}</p>)}
          </div>
        </section>
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 text-2xl font-black text-white">Top Scorers</h2>
          <div className="grid gap-3">
            {scorers.map((player, index) => <p key={player.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">#{index + 1} {player.name} | {player.goals || 0} goals | {player.team}</p>)}
          </div>
        </section>
      </div>
    </div>
  );
}
