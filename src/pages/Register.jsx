import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaUserPlus } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', sport: 'Football', team: 'Free Agent' });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Student account created');
      navigate('/student-dashboard');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell max-w-3xl">
      <PageHeader eyebrow="Student Registration" title="Create Athlete Profile" description="Register once, then join tournaments, follow fixtures, and track your team across campus competitions." />
      <form onSubmit={submit} className="glass grid gap-4 rounded-lg p-5">
        <input className="field" placeholder="Full name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
        <input className="field" type="email" placeholder="College email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        <input className="field" type="password" placeholder="Password" minLength={6} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
        <select className="field" value={form.sport} onChange={(event) => setForm({ ...form, sport: event.target.value })}>
          {['Football', 'Basketball', 'Cricket', 'Athletics'].map((sport) => <option key={sport}>{sport}</option>)}
        </select>
        <input className="field" placeholder="Team or Free Agent" value={form.team} onChange={(event) => setForm({ ...form, team: event.target.value })} />
        <button className="btn-primary" disabled={loading}>
          <FaUserPlus /> {loading ? 'Creating account' : 'Register'}
        </button>
      </form>
    </div>
  );
}
