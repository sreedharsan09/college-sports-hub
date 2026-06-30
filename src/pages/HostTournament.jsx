import { useState } from 'react';
import { toast } from 'react-toastify';
import { FaCheckCircle, FaClipboardList, FaPaperPlane, FaShieldAlt, FaUsers } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import { createDocument } from '../services/firestoreService';

const initialForm = {
  name: '',
  sport: 'Football',
  hostName: '',
  hostEmail: '',
  hostPhone: '',
  organization: '',
  venue: '',
  city: '',
  startDate: '',
  endDate: '',
  teams: '',
  maxPlayers: '',
  registrationMode: 'Both',
  registrationDeadline: '',
  entryFee: '',
  prize: '',
  description: '',
};

export default function HostTournament() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await createDocument('tournaments', {
        ...form,
        teams: Number(form.teams),
        maxTeams: Number(form.teams),
        maxPlayers: form.maxPlayers ? Number(form.maxPlayers) : 0,
        entryFee: form.entryFee ? Number(form.entryFee) : 0,
        status: 'Pending Review',
        source: 'Local Host Submission',
        submittedAt: new Date().toISOString().slice(0, 10),
        bracket: [],
      });
      toast.success('Tournament submitted for admin review');
      setForm(initialForm);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        eyebrow="Local Tournament Hosting"
        title="Host A Tournament"
        description="Local organizers can submit tournaments for review. Approved events can be published into the college sports calendar, fixtures, brackets, and registration flow."
      />

      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="grid gap-4">
          {[
            [FaClipboardList, 'Submit Details', 'Share sport, venue, dates, team capacity, prize, and organizer contact information.'],
            [FaShieldAlt, 'Admin Review', 'The sports office checks safety, venue fit, and scheduling before publishing.'],
            [FaUsers, 'Go Live', 'Approved tournaments can be opened for teams and students to join from the website.'],
          ].map(([Icon, title, body]) => (
            <article key={title} className="glass rounded-lg p-5">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-cyan-400/12 text-cyan-200">
                <Icon />
              </span>
              <h2 className="mt-4 text-xl font-black text-white">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">{body}</p>
            </article>
          ))}
        </aside>

        <form onSubmit={submit} className="glass rounded-lg p-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-cyan-400/12 text-cyan-200">
              <FaCheckCircle />
            </span>
            <div>
              <h2 className="text-2xl font-black text-white">Tournament Request</h2>
              <p className="text-sm text-slate-400">All fields marked by the form are required for review.</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <input className="field md:col-span-2" placeholder="Tournament name" value={form.name} onChange={(event) => update('name', event.target.value)} required />
            <select className="field" value={form.sport} onChange={(event) => update('sport', event.target.value)} required>
              {['Football', 'Basketball', 'Cricket', 'Athletics', 'Volleyball', 'Badminton', 'Tennis', 'Kabaddi'].map((sport) => (
                <option key={sport}>{sport}</option>
              ))}
            </select>
            <input className="field" placeholder="Organizer or host name" value={form.hostName} onChange={(event) => update('hostName', event.target.value)} required />
            <input className="field" type="email" placeholder="Host email" value={form.hostEmail} onChange={(event) => update('hostEmail', event.target.value)} required />
            <input className="field" placeholder="Host phone" value={form.hostPhone} onChange={(event) => update('hostPhone', event.target.value)} required />
            <input className="field" placeholder="Organization or club" value={form.organization} onChange={(event) => update('organization', event.target.value)} required />
            <input className="field" placeholder="Venue" value={form.venue} onChange={(event) => update('venue', event.target.value)} required />
            <input className="field" placeholder="City / locality" value={form.city} onChange={(event) => update('city', event.target.value)} required />
            <input className="field" type="date" value={form.startDate} onChange={(event) => update('startDate', event.target.value)} required />
            <input className="field" type="date" value={form.endDate} onChange={(event) => update('endDate', event.target.value)} required />
            <input className="field" type="number" min="2" placeholder="Maximum teams" value={form.teams} onChange={(event) => update('teams', event.target.value)} required />
            <input className="field" type="number" min="0" placeholder="Maximum players" value={form.maxPlayers} onChange={(event) => update('maxPlayers', event.target.value)} />
            <select className="field" value={form.registrationMode} onChange={(event) => update('registrationMode', event.target.value)}>
              {['Individual', 'Team', 'Both'].map((mode) => (
                <option key={mode}>{mode}</option>
              ))}
            </select>
            <input className="field" type="date" value={form.registrationDeadline} onChange={(event) => update('registrationDeadline', event.target.value)} required />
            <input className="field" type="number" min="0" placeholder="Entry fee" value={form.entryFee} onChange={(event) => update('entryFee', event.target.value)} />
            <input className="field md:col-span-2" placeholder="Prize / award" value={form.prize} onChange={(event) => update('prize', event.target.value)} required />
            <textarea className="field min-h-36 md:col-span-2" placeholder="Tournament format, eligibility, rules, and notes" value={form.description} onChange={(event) => update('description', event.target.value)} required />
          </div>

          <button className="btn-primary mt-5 w-full md:w-auto" disabled={loading}>
            <FaPaperPlane /> {loading ? 'Submitting' : 'Submit For Review'}
          </button>
        </form>
      </div>
    </div>
  );
}
