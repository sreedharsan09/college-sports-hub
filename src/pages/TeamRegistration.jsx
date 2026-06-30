import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { FaCrown, FaPaperPlane, FaShieldAlt, FaUsers } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import DataToolbar from '../components/DataToolbar';
import { useAuth } from '../context/AuthContext';
import { createDocument, listCollection } from '../services/firestoreService';
import { fileToDataUrl } from '../utils/playerIdentity';

const initialForm = {
  name: '',
  sport: 'Football',
  coach: '',
  manager: '',
  captain: '',
  viceCaptain: '',
  logo: '',
  manualPlayers: '',
};

export default function TeamRegistration() {
  const { user } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    listCollection('players').then(setPlayers);
  }, []);

  const sports = ['All', ...new Set(players.map((player) => player.sport).filter(Boolean))];
  const visiblePlayers = useMemo(() => players.filter((player) => {
    const text = `${player.name} ${player.playerId} ${player.position} ${player.city}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (filter === 'All' || player.sport === filter);
  }), [players, search, filter]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const uploadLogo = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    update('logo', await fileToDataUrl(file));
  };

  const togglePlayer = (player) => {
    setSelectedPlayers((current) =>
      current.some((item) => item.id === player.id)
        ? current.filter((item) => item.id !== player.id)
        : [...current, player],
    );
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const manualPlayers = form.manualPlayers
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean);
      const team = await createDocument('teams', {
        name: form.name,
        sport: form.sport,
        coach: form.coach,
        manager: form.manager,
        captain: form.captain || user?.name || selectedPlayers[0]?.name || 'Captain',
        viceCaptain: form.viceCaptain,
        logo: form.logo,
        wins: 0,
        losses: 0,
        points: 0,
        rating: 70,
        status: 'Pending Review',
        ownerId: user?.id || 'local-captain',
        playerIds: selectedPlayers.map((player) => player.playerId || player.id),
        roster: [...selectedPlayers.map((player) => player.name), ...manualPlayers],
        createdAtText: new Date().toISOString().slice(0, 10),
      });

      await Promise.all(selectedPlayers.map((player) =>
        createDocument('teamInvitations', {
          teamId: team.id,
          teamName: team.name,
          playerId: player.playerId || player.id,
          playerUserId: player.userId || '',
          playerName: player.name,
          status: 'Pending',
          type: 'Invitation',
          createdAtText: new Date().toISOString().slice(0, 10),
        }),
      ));

      toast.success('Team submitted for approval and invitations created');
      setForm(initialForm);
      setSelectedPlayers([]);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        eyebrow="Team Registration"
        title="Create A Team"
        description="Captains can create teams, upload logos, invite registered players, add manual players, and nominate captains."
      />

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <form onSubmit={submit} className="glass rounded-lg p-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-cyan-400/12 text-cyan-200"><FaShieldAlt /></span>
            <div>
              <h2 className="text-2xl font-black text-white">Team Details</h2>
              <p className="text-sm text-slate-400">Submitted teams appear in the organizer approval panel.</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <input className="field md:col-span-2" placeholder="Team name" value={form.name} onChange={(event) => update('name', event.target.value)} required />
            <select className="field" value={form.sport} onChange={(event) => update('sport', event.target.value)}>
              {['Football', 'Basketball', 'Cricket', 'Athletics', 'Volleyball', 'Badminton', 'Tennis', 'Kabaddi'].map((sport) => <option key={sport}>{sport}</option>)}
            </select>
            <input className="field" placeholder="Coach name" value={form.coach} onChange={(event) => update('coach', event.target.value)} required />
            <input className="field" placeholder="Manager name" value={form.manager} onChange={(event) => update('manager', event.target.value)} required />
            <input className="field" placeholder="Captain" value={form.captain} onChange={(event) => update('captain', event.target.value)} />
            <input className="field" placeholder="Vice-captain" value={form.viceCaptain} onChange={(event) => update('viceCaptain', event.target.value)} />
            <input className="field md:col-span-2" type="file" accept="image/*" onChange={uploadLogo} />
            <textarea className="field min-h-32 md:col-span-2" placeholder="Add players manually, one per line" value={form.manualPlayers} onChange={(event) => update('manualPlayers', event.target.value)} />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-4">
            <div>
              <p className="font-black text-white">{selectedPlayers.length} registered players selected</p>
              <p className="text-sm text-slate-400">Invitations will be sent after submission.</p>
            </div>
            <button className="btn-primary" disabled={loading}>
              <FaPaperPlane /> {loading ? 'Submitting' : 'Submit Team'}
            </button>
          </div>
        </form>

        <section className="glass rounded-lg p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-2xl font-black text-white">Invite Registered Players</h2>
            <span className="rounded-full bg-cyan-400/12 px-3 py-1 text-xs font-bold text-cyan-200"><FaUsers className="inline" /> Roster</span>
          </div>
          <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={sports} />
          <div className="grid max-h-[620px] gap-3 overflow-y-auto pr-1 scrollbar-soft">
            {visiblePlayers.map((player) => {
              const selected = selectedPlayers.some((item) => item.id === player.id);
              return (
                <button
                  key={player.id}
                  type="button"
                  onClick={() => togglePlayer(player)}
                  className={`flex items-center justify-between rounded-lg border p-3 text-left transition ${selected ? 'border-cyan-300 bg-cyan-400/12' : 'border-slate-800 bg-slate-950/55 hover:border-cyan-400/50'}`}
                >
                  <span>
                    <span className="block font-black text-white">{player.name}</span>
                    <span className="block text-sm text-slate-400">{player.position} · {player.sport} · {player.playerId || player.id}</span>
                  </span>
                  {selected && <FaCrown className="text-cyan-200" />}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
