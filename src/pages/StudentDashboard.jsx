import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { FaCalendarCheck, FaMedal, FaUsers, FaUserTie } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import MatchCard from '../components/MatchCard';
import ChartPanel from '../components/ChartPanel';
import { useAuth } from '../context/AuthContext';
import { createDocument, listCollection } from '../services/firestoreService';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState({ matches: [], tournaments: [], registrations: [] });

  useEffect(() => {
    Promise.all([listCollection('matches'), listCollection('tournaments'), listCollection('registrations')]).then(([matchesData, tournamentsData, registrationsData]) => {
      setData({ matches: matchesData, tournaments: tournamentsData, registrations: registrationsData });
    });
  }, []);

  const joinTournament = async (tournament) => {
    try {
      const registration = await createDocument('registrations', {
        userId: user.id,
        studentName: user.name,
        tournament: tournament.name,
        team: user.team,
        status: 'Pending',
        registeredAt: new Date().toISOString().slice(0, 10),
      });
      setData((current) => ({ ...current, registrations: [registration, ...current.registrations] }));
      toast.success(`Registration submitted for ${tournament.name}`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const chartData = {
    labels: ['Wins', 'Draws', 'Losses', 'Registered'],
    datasets: [{ label: user.team, data: [8, 2, 1, data.registrations.length], backgroundColor: ['#22d3ee', '#a3e635', '#fb7185', '#38bdf8'] }],
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Student Dashboard" title={`Welcome, ${user.name}`} description="Track live fixtures, register for open tournaments, monitor standings, and keep your sports profile match-ready." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FaUserTie} label="Profile" value={user.sport} trend={user.team} />
        <StatCard icon={FaCalendarCheck} label="Open Events" value={data.tournaments.filter((item) => item.status === 'Open').length} trend="Registration available" />
        <StatCard icon={FaMedal} label="Team Rank" value="#3" trend="+2 this month" />
        <StatCard icon={FaUsers} label="My Entries" value={data.registrations.filter((item) => item.userId === user.id).length} trend="Tournament registrations" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <section className="grid gap-4">
          {data.matches.slice(0, 3).map((match) => <MatchCard key={match.id} match={match} />)}
        </section>
        <ChartPanel title="My Season Snapshot" type="doughnut" data={chartData} />
      </div>

      <section className="mt-6 glass rounded-lg p-4">
        <h2 className="mb-4 text-xl font-black text-white">Join Tournaments</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {data.tournaments.map((tournament) => (
            <article key={tournament.id} className="rounded-lg border border-slate-800 bg-slate-950/55 p-4">
              <p className="text-lg font-black text-white">{tournament.name}</p>
              <p className="mt-1 text-sm text-slate-400">{tournament.sport} · Starts {tournament.startDate}</p>
              <button className="btn-primary mt-4 w-full" disabled={tournament.status !== 'Open'} onClick={() => joinTournament(tournament)}>
                {tournament.status === 'Open' ? 'Join Tournament' : 'Closed'}
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
