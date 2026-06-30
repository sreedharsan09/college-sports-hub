import { FaDatabase, FaShieldAlt, FaTrophy } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';

export default function About() {
  return (
    <div className="page-shell">
      <PageHeader eyebrow="About The Platform" title="Built For Campus Sports Operations" description="College Sports Hub centralizes the full lifecycle of inter-college sports management into one fast, responsive, Firebase-ready application." />
      <div className="grid gap-4 md:grid-cols-3">
        {[
          [FaTrophy, 'Competition Ready', 'Fixtures, brackets, rankings, player profiles, and live score boards for multi-sport tournaments.'],
          [FaShieldAlt, 'Role Based Access', 'Separate student and admin experiences with Firebase Authentication and protected dashboards.'],
          [FaDatabase, 'Firestore Model', 'Structured collections for users, teams, players, matches, tournaments, registrations, announcements, gallery, and events.'],
        ].map(([Icon, title, body]) => (
          <article key={title} className="glass rounded-lg p-5">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-cyan-400/12 text-cyan-200"><Icon /></span>
            <h2 className="mt-4 text-xl font-black text-white">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{body}</p>
          </article>
        ))}
      </div>
      <section className="mt-6 glass rounded-lg p-5">
        <h2 className="text-2xl font-black text-white">Production Features</h2>
        <div className="mt-4 grid gap-3 text-sm text-slate-300 md:grid-cols-2">
          {['React Router navigation', 'Firebase Authentication integration', 'Firestore CRUD services', 'Demo data fallback', 'Toast notifications', 'Search and filters', 'Pagination', 'Chart.js analytics', 'Framer Motion transitions', 'Mobile responsive dark theme'].map((item) => (
            <span key={item} className="rounded-lg border border-slate-800 bg-slate-950/55 p-3">{item}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
