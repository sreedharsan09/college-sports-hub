import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaLock, FaSignInAlt } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';

export default function Login({ role }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: role === 'admin' ? 'admin@sports.edu' : role === 'player' ? 'player@sports.edu' : 'student@sports.edu',
    password: role === 'admin' ? 'admin123' : role === 'player' ? 'player123' : 'sports123',
  });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login({ ...form, role });
      toast.success(`${role === 'admin' ? 'Admin' : role === 'player' ? 'Player' : 'Student'} login successful`);
      navigate(role === 'admin' ? '/admin-dashboard' : role === 'player' ? '/player-dashboard' : '/student-dashboard');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell max-w-3xl">
      <PageHeader
        eyebrow={role === 'admin' ? 'Admin Access' : role === 'player' ? 'Player Access' : 'Student Access'}
        title={role === 'admin' ? 'Admin Login' : role === 'player' ? 'Player Login' : 'Student Login'}
        description="Secure access for sports operations, match schedules, tournament registrations, rankings, and profile management."
      />
      <form onSubmit={submit} className="glass rounded-lg p-5">
        <div className="mb-5 grid h-14 w-14 place-items-center rounded-lg bg-cyan-400/12 text-2xl text-cyan-200">
          <FaLock />
        </div>
        <div className="grid gap-4">
          <input className="field" type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          <input className="field" type="password" placeholder="Password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
          <button className="btn-primary" disabled={loading}>
            <FaSignInAlt /> {loading ? 'Signing in' : 'Sign in'}
          </button>
        </div>
        {role === 'student' && (
          <p className="mt-5 text-sm text-slate-400">
            New athlete? <Link className="font-bold text-cyan-200" to="/student-register">Create student account</Link>
          </p>
        )}
        {role === 'player' && (
          <p className="mt-5 text-sm text-slate-400">
            New player? <Link className="font-bold text-cyan-200" to="/player-register">Create player profile</Link>
          </p>
        )}
      </form>
    </div>
  );
}
