import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaIdCard, FaQrcode, FaUserPlus } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import { createDocument } from '../services/firestoreService';
import { createPlayerId, createQrCodeDataUrl, fileToDataUrl } from '../utils/playerIdentity';

const initialForm = {
  fullName: '',
  age: '',
  gender: 'Male',
  sport: 'Football',
  position: '',
  jersey: '',
  mobile: '',
  email: '',
  password: '',
  city: '',
  state: '',
  experience: 'Beginner',
  governmentId: '',
  medicalInfo: '',
  emergencyContact: '',
  photo: '',
};

export default function PlayerRegistration() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [playerId, setPlayerId] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const uploadPhoto = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    update('photo', await fileToDataUrl(file));
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const nextPlayerId = createPlayerId(form.fullName);
      const nextQrCode = createQrCodeDataUrl(nextPlayerId);
      const user = await register({
        name: form.fullName,
        email: form.email,
        password: form.password,
        sport: form.sport,
        team: 'Free Agent',
        role: 'player',
        playerId: nextPlayerId,
      });

      await createDocument('players', {
        userId: user.id,
        playerId: nextPlayerId,
        qrCode: nextQrCode,
        name: form.fullName,
        age: Number(form.age),
        gender: form.gender,
        sport: form.sport,
        position: form.position,
        jersey: Number(form.jersey),
        mobile: form.mobile,
        email: form.email,
        city: form.city,
        state: form.state,
        experience: form.experience,
        governmentId: form.governmentId,
        medicalInfo: form.medicalInfo,
        emergencyContact: form.emergencyContact,
        image: form.photo || 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
        team: 'Free Agent',
        status: 'Pending Review',
        goals: 0,
        assists: 0,
        awards: 0,
        createdAtText: new Date().toISOString().slice(0, 10),
      });

      await createDocument('notifications', {
        userId: user.id,
        title: 'Player profile created',
        message: `Your Player ID is ${nextPlayerId}. Your profile is waiting for organizer approval.`,
        status: 'Unread',
        createdAtText: new Date().toISOString().slice(0, 10),
      });

      setPlayerId(nextPlayerId);
      setQrCode(nextQrCode);
      toast.success('Player profile created');
      setTimeout(() => navigate('/player-dashboard'), 900);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        eyebrow="Individual Player Registration"
        title="Create Player Profile"
        description="Register as an individual athlete, receive a unique Player ID and QR Code, then join teams or tournaments."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.7fr]">
        <form onSubmit={submit} className="glass rounded-lg p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="field" placeholder="Full name" value={form.fullName} onChange={(event) => update('fullName', event.target.value)} required />
            <input className="field" type="number" min="8" placeholder="Age" value={form.age} onChange={(event) => update('age', event.target.value)} required />
            <select className="field" value={form.gender} onChange={(event) => update('gender', event.target.value)}>
              {['Male', 'Female', 'Other'].map((item) => <option key={item}>{item}</option>)}
            </select>
            <select className="field" value={form.sport} onChange={(event) => update('sport', event.target.value)}>
              {['Football', 'Basketball', 'Cricket', 'Athletics', 'Volleyball', 'Badminton', 'Tennis', 'Kabaddi'].map((item) => <option key={item}>{item}</option>)}
            </select>
            <input className="field" placeholder="Playing position" value={form.position} onChange={(event) => update('position', event.target.value)} required />
            <input className="field" type="number" min="0" placeholder="Jersey number" value={form.jersey} onChange={(event) => update('jersey', event.target.value)} required />
            <input className="field" placeholder="Mobile number" value={form.mobile} onChange={(event) => update('mobile', event.target.value)} required />
            <input className="field" type="email" placeholder="Email" value={form.email} onChange={(event) => update('email', event.target.value)} required />
            <input className="field" type="password" minLength={6} placeholder="Password" value={form.password} onChange={(event) => update('password', event.target.value)} required />
            <select className="field" value={form.experience} onChange={(event) => update('experience', event.target.value)}>
              {['Beginner', 'Intermediate', 'Advanced', 'Elite'].map((item) => <option key={item}>{item}</option>)}
            </select>
            <input className="field" placeholder="City" value={form.city} onChange={(event) => update('city', event.target.value)} required />
            <input className="field" placeholder="State" value={form.state} onChange={(event) => update('state', event.target.value)} required />
            <input className="field md:col-span-2" type="file" accept="image/*" onChange={uploadPhoto} />
            <input className="field md:col-span-2" placeholder="Government ID verification number (optional)" value={form.governmentId} onChange={(event) => update('governmentId', event.target.value)} />
            <textarea className="field min-h-28" placeholder="Medical information (optional)" value={form.medicalInfo} onChange={(event) => update('medicalInfo', event.target.value)} />
            <textarea className="field min-h-28" placeholder="Emergency contact" value={form.emergencyContact} onChange={(event) => update('emergencyContact', event.target.value)} required />
          </div>
          <button className="btn-primary mt-5" disabled={loading}>
            <FaUserPlus /> {loading ? 'Creating Profile' : 'Create Player Profile'}
          </button>
        </form>

        <aside className="glass rounded-lg p-5">
          <div className="grid place-items-center rounded-lg border border-cyan-400/20 bg-slate-950/60 p-5 text-center">
            {form.photo ? (
              <img src={form.photo} alt="Profile preview" className="h-36 w-36 rounded-full object-cover" />
            ) : (
              <span className="grid h-36 w-36 place-items-center rounded-full bg-cyan-400/12 text-5xl text-cyan-200"><FaIdCard /></span>
            )}
            <h2 className="mt-4 text-2xl font-black text-white">{form.fullName || 'Player Preview'}</h2>
            <p className="text-sm text-slate-400">{form.sport} · {form.position || 'Position'}</p>
          </div>
          <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-center">
            {qrCode ? <img src={qrCode} alt="Player QR Code" className="mx-auto h-48 w-48" /> : <FaQrcode className="mx-auto text-7xl text-cyan-200" />}
            <p className="mt-3 font-black text-cyan-200">{playerId || 'Player ID appears after registration'}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
