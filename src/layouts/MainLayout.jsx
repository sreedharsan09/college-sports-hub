import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaBolt, FaMoon, FaSignOutAlt, FaTimes, FaUserShield } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const navItems = [
  ['Spectator', '/spectator-hub'],
  ['Live Scores', '/live-scores'],
  ['Matches', '/upcoming-matches'],
  ['Brackets', '/tournament-brackets'],
  ['Host', '/host-tournament'],
  ['Teams', '/team-registration'],
  ['Rankings', '/team-rankings'],
  ['Players', '/player-profiles'],
  ['Gallery', '/gallery'],
  ['Events', '/events'],
  ['Announcements', '/announcements'],
];

export default function MainLayout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-cyan-400 text-slate-950 shadow-neon' : 'text-slate-300 hover:bg-slate-800 hover:text-cyan-200'
    }`;

  return (
    <div className="min-h-screen bg-stadium">
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(rgba(34,211,238,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.04)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/78 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-300/50 bg-cyan-400/12 text-cyan-200 shadow-neon">
              <FaBolt />
            </span>
            <span>
              <span className="block text-sm font-black uppercase tracking-wide text-white">College Sports</span>
              <span className="block text-xs font-semibold text-cyan-200">Hub Command Center</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {navItems.map(([label, path]) => (
              <NavLink key={path} to={path} className={navClass}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                <NavLink to={user.role === 'admin' ? '/admin-dashboard' : user.role === 'player' ? '/player-dashboard' : '/student-dashboard'} className={navClass}>
                  {user.role === 'admin' ? <FaUserShield /> : <FaMoon />} Dashboard
                </NavLink>
                {user.role === 'admin' && (
                  <>
                    <NavLink to="/organizer-dashboard" className={navClass}>Organizer</NavLink>
                    <NavLink to="/live-match-center" className={navClass}>Scoring</NavLink>
                  </>
                )}
                <button onClick={handleLogout} className="btn-ghost">
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/student-login" className="btn-ghost">Student</Link>
                <Link to="/player-register" className="btn-ghost">Player</Link>
                <Link to="/admin-login" className="btn-primary">Admin</Link>
              </>
            )}
          </div>

          <button className="btn-ghost px-3 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-800 bg-slate-950/95 xl:hidden"
            >
              <div className="grid gap-2 px-4 py-4 sm:grid-cols-2">
                {navItems.map(([label, path]) => (
                  <NavLink key={path} to={path} onClick={() => setOpen(false)} className={navClass}>
                    {label}
                  </NavLink>
                ))}
                <Link to="/player-register" onClick={() => setOpen(false)} className="btn-ghost">Player Register</Link>
                <Link to="/organizer-dashboard" onClick={() => setOpen(false)} className="btn-ghost">Organizer Dashboard</Link>
                <Link to="/live-match-center" onClick={() => setOpen(false)} className="btn-ghost">Live Match Center</Link>
                <Link to="/student-login" onClick={() => setOpen(false)} className="btn-ghost">Student Login</Link>
                <Link to="/admin-login" onClick={() => setOpen(false)} className="btn-primary">Admin Login</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-slate-800/80 bg-slate-950/70">
        <div className="page-shell flex flex-col justify-between gap-4 py-6 text-sm text-slate-400 md:flex-row">
          <span>College Sports Hub Management System</span>
          <span>Built for tournaments, rankings, fixtures, media, and campus sports operations.</span>
        </div>
      </footer>
    </div>
  );
}
