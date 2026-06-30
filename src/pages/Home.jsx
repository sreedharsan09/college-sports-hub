import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCalendarAlt, FaChartLine, FaTrophy, FaUsers } from 'react-icons/fa';
import StatCard from '../components/StatCard';
import MatchCard from '../components/MatchCard';
import ChartPanel from '../components/ChartPanel';
import { matches, teams } from '../data/seedData';

export default function Home() {
  const chartData = {
    labels: teams.slice(0, 5).map((team) => team.name),
    datasets: [{ label: 'Team Rating', data: teams.slice(0, 5).map((team) => team.rating), backgroundColor: '#22d3ee' }],
  };

  return (
    <div className="page-shell">
      <section className="grid min-h-[calc(100vh-9rem)] items-center gap-8 py-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.32em] text-cyan-200">College Sports Command Center</p>
          <h1 className="max-w-5xl text-4xl font-black leading-tight text-white neon-text md:text-7xl">
            Every fixture, ranking, athlete, and tournament in one live arena.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
            A professional sports management hub for students, coaches, and admins with real-time scores, registrations,
            media, announcements, and tournament operations.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/student-register" className="btn-primary">
              Join Tournament <FaArrowRight />
            </Link>
            <Link to="/host-tournament" className="btn-ghost">
              Host Tournament
            </Link>
            <Link to="/live-scores" className="btn-ghost">
              Watch Live Scores
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
          {matches.slice(0, 2).map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </motion.div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FaTrophy} label="Tournaments" value="12" trend="+4 open registrations" />
        <StatCard icon={FaUsers} label="Athletes" value="640" trend="92 active squads" />
        <StatCard icon={FaCalendarAlt} label="Fixtures" value="86" trend="14 this week" />
        <StatCard icon={FaChartLine} label="Engagement" value="98%" trend="Live score coverage" />
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="glass rounded-lg p-5">
          <h2 className="text-xl font-black text-white">Featured Teams</h2>
          <div className="mt-4 grid gap-3">
            {teams.slice(0, 5).map((team, index) => (
              <div key={team.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/55 p-3">
                <div>
                  <p className="font-black text-white">{index + 1}. {team.name}</p>
                  <p className="text-sm text-slate-400">{team.sport} · Coach {team.coach}</p>
                </div>
                <span className="text-xl font-black text-cyan-200">{team.rating}</span>
              </div>
            ))}
          </div>
        </section>
        <ChartPanel title="Power Ratings" data={chartData} />
      </div>
    </div>
  );
}
