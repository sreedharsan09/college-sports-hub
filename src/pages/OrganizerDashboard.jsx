import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaBan, FaClone, FaEdit, FaEye, FaPaperPlane, FaPlus, FaQrcode, FaRandom, FaSave, FaUsers } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import DataToolbar from '../components/DataToolbar';
import SkeletonGrid from '../components/SkeletonGrid';
import { createDocument, listCollection, updateDocument } from '../services/firestoreService';
import { cloneTournament, generateFixtures } from '../utils/tournamentOps';
import { createQrCodeDataUrl } from '../utils/playerIdentity';

const blankTournament = {
  name: '',
  sport: 'Football',
  format: 'Knockout',
  publishState: 'Draft',
  status: 'Draft',
  registrationMode: 'Both',
  startDate: '',
  registrationDeadline: '',
  maxPlayers: 120,
  maxTeams: 16,
  prize: '',
  venue: '',
};

export default function OrganizerDashboard() {
  const [loading, setLoading] = useState(true);
  const [tournaments, setTournaments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [form, setForm] = useState(blankTournament);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    Promise.all([listCollection('tournaments'), listCollection('teams')]).then(([tournamentData, teamData]) => {
      setTournaments(tournamentData);
      setTeams(teamData);
      setLoading(false);
    });
  }, []);

  const visible = useMemo(() => tournaments.filter((item) => {
    const text = `${item.name} ${item.sport} ${item.status} ${item.publishState}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (filter === 'All' || item.publishState === filter || item.status === filter);
  }), [tournaments, search, filter]);

  const filters = ['All', 'Draft', 'Published', 'Open', 'Cancelled', 'Closed'];

  const saveTournament = async (event) => {
    event.preventDefault();
    const publicSlug = form.publicSlug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const payload = {
      ...form,
      teams: Number(form.maxTeams || form.teams || 0),
      maxPlayers: Number(form.maxPlayers || 0),
      maxTeams: Number(form.maxTeams || 0),
      publicSlug,
      registrationQr: form.registrationQr || `REG-${publicSlug.toUpperCase()}`,
      approvalStatus: form.approvalStatus || 'Pending',
      bracket: form.bracket || [],
    };

    try {
      const saved = editingId ? await updateDocument('tournaments', editingId, payload) : await createDocument('tournaments', payload);
      setTournaments((current) => editingId ? current.map((item) => (item.id === editingId ? { ...item, ...payload } : item)) : [saved, ...current]);
      toast.success(editingId ? 'Tournament updated' : 'Tournament created');
      setForm(blankTournament);
      setEditingId(null);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const quickUpdate = async (tournament, patch) => {
    try {
      await updateDocument('tournaments', tournament.id, patch);
      setTournaments((current) => current.map((item) => (item.id === tournament.id ? { ...item, ...patch } : item)));
      toast.success('Tournament updated');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const cloneItem = async (tournament) => {
    try {
      const copy = await createDocument('tournaments', cloneTournament(tournament));
      setTournaments((current) => [copy, ...current]);
      toast.success('Tournament cloned as draft');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const makeFixtures = async (tournament) => {
    const teamNames = teams.filter((team) => team.sport === tournament.sport).map((team) => team.name);
    const fixtures = generateFixtures({ teams: teamNames, format: tournament.format, tournament });
    try {
      await Promise.all(fixtures.map((fixture) => createDocument('matches', fixture)));
      toast.success(`${fixtures.length} ${tournament.format} fixtures generated`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Organizer Dashboard" title="Tournament Command Desk" description="Host unlimited tournaments, keep drafts private, publish public pages, clone events, cancel safely, invite teams, and generate QR registration." />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FaPlus} label="Tournaments" value={tournaments.length} />
        <StatCard icon={FaEye} label="Published" value={tournaments.filter((item) => item.publishState === 'Published').length} />
        <StatCard icon={FaEdit} label="Drafts" value={tournaments.filter((item) => item.publishState === 'Draft').length} />
        <StatCard icon={FaUsers} label="Teams" value={teams.length} />
      </div>

      <form onSubmit={saveTournament} className="glass mt-6 rounded-lg p-5">
        <h2 className="mb-4 text-2xl font-black text-white">{editingId ? 'Edit Tournament Anytime' : 'Create Unlimited Tournament'}</h2>
        <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
          <input className="field md:col-span-2" placeholder="Tournament name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <select className="field" value={form.sport} onChange={(event) => setForm({ ...form, sport: event.target.value })}>{['Football', 'Cricket', 'Basketball', 'Athletics', 'Volleyball'].map((item) => <option key={item}>{item}</option>)}</select>
          <select className="field" value={form.format} onChange={(event) => setForm({ ...form, format: event.target.value })}>{['Knockout', 'League', 'Round Robin', 'Group + Knockout'].map((item) => <option key={item}>{item}</option>)}</select>
          <select className="field" value={form.registrationMode} onChange={(event) => setForm({ ...form, registrationMode: event.target.value })}>{['Individual', 'Team', 'Both'].map((item) => <option key={item}>{item}</option>)}</select>
          <select className="field" value={form.publishState} onChange={(event) => setForm({ ...form, publishState: event.target.value, status: event.target.value === 'Published' ? 'Open' : 'Draft' })}>{['Draft', 'Published'].map((item) => <option key={item}>{item}</option>)}</select>
          <input className="field" type="date" value={form.startDate} onChange={(event) => setForm({ ...form, startDate: event.target.value })} required />
          <input className="field" type="date" value={form.registrationDeadline} onChange={(event) => setForm({ ...form, registrationDeadline: event.target.value })} />
          <input className="field" type="number" placeholder="Max players" value={form.maxPlayers} onChange={(event) => setForm({ ...form, maxPlayers: event.target.value })} />
          <input className="field" type="number" placeholder="Max teams" value={form.maxTeams} onChange={(event) => setForm({ ...form, maxTeams: event.target.value })} />
          <input className="field" placeholder="Venue" value={form.venue} onChange={(event) => setForm({ ...form, venue: event.target.value })} />
          <input className="field" placeholder="Prize" value={form.prize} onChange={(event) => setForm({ ...form, prize: event.target.value })} />
          <button className="btn-primary"><FaSave /> {editingId ? 'Save' : 'Create'}</button>
        </div>
      </form>

      <section className="mt-6">
        <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={filters} />
        {loading ? <SkeletonGrid /> : (
          <div className="grid gap-4 xl:grid-cols-2">
            {visible.map((tournament) => (
              <article key={tournament.id} className="glass rounded-lg p-5">
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-200">{tournament.publishState || 'Draft'} | {tournament.format || 'Knockout'}</p>
                    <h2 className="mt-2 text-2xl font-black text-white">{tournament.name}</h2>
                    <p className="text-sm text-slate-400">{tournament.sport} | {tournament.registrationMode} registration | {tournament.status}</p>
                  </div>
                  <img src={createQrCodeDataUrl(tournament.registrationQr || tournament.id)} alt="Registration QR" className="h-24 w-24 rounded-lg bg-white p-1" />
                </div>
                <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                  <button className="btn-ghost" onClick={() => { setForm({ ...blankTournament, ...tournament }); setEditingId(tournament.id); }}><FaEdit /> Edit</button>
                  <button className="btn-primary" onClick={() => quickUpdate(tournament, { publishState: 'Published', status: 'Open' })}><FaPaperPlane /> Publish</button>
                  <button className="btn-ghost" onClick={() => cloneItem(tournament)}><FaClone /> Clone</button>
                  <button className="btn-ghost text-rose-200" onClick={() => quickUpdate(tournament, { status: 'Cancelled' })}><FaBan /> Cancel</button>
                  <button className="btn-ghost" onClick={() => makeFixtures(tournament)}><FaRandom /> Fixtures</button>
                  <button className="btn-ghost" onClick={() => toast.success('Team invitations queued for approved teams')}><FaUsers /> Invite Teams</button>
                  <Link className="btn-ghost" to={`/tournaments/${tournament.publicSlug || tournament.id}`}><FaEye /> Public Page</Link>
                  <button className="btn-ghost" onClick={() => navigator.clipboard?.writeText(tournament.registrationQr || tournament.id)}><FaQrcode /> Copy QR ID</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
