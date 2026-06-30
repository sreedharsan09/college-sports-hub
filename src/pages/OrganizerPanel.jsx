import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { FaCalendarPlus, FaCheck, FaMoneyCheckAlt, FaRandom, FaTimes, FaUsersCog } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import DataToolbar from '../components/DataToolbar';
import { createDocument, listCollection, updateDocument } from '../services/firestoreService';

export default function OrganizerPanel() {
  const [data, setData] = useState({ players: [], teams: [], tournaments: [], payments: [], matches: [] });
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    Promise.all([
      listCollection('players'),
      listCollection('teams'),
      listCollection('tournaments'),
      listCollection('payments'),
      listCollection('matches'),
    ]).then(([players, teams, tournaments, payments, matches]) => {
      setData({ players, teams, tournaments, payments, matches });
    });
  }, []);

  const pendingPlayers = data.players.filter((player) => player.status === 'Pending Review');
  const pendingTeams = data.teams.filter((team) => team.status === 'Pending Review');
  const pendingPayments = data.payments.filter((payment) => payment.status !== 'Verified');

  const visibleTournaments = useMemo(() => data.tournaments.filter((item) => {
    const text = `${item.name} ${item.sport} ${item.status}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (filter === 'All' || item.status === filter);
  }), [data.tournaments, search, filter]);

  const updateStatus = async (collectionName, id, status) => {
    try {
      await updateDocument(collectionName, id, { status });
      setData((current) => ({
        ...current,
        [collectionName]: current[collectionName].map((item) => (item.id === id ? { ...item, status } : item)),
      }));
      toast.success(`${status} successfully`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const updateTournament = async (id, field, value) => {
    try {
      await updateDocument('tournaments', id, { [field]: value });
      setData((current) => ({
        ...current,
        tournaments: current.tournaments.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
      }));
    } catch (error) {
      toast.error(error.message);
    }
  };

  const generateFixtures = async (tournament) => {
    const sportTeams = data.teams.filter((team) => team.sport === tournament.sport && team.status === 'Approved');
    if (sportTeams.length < 2) {
      toast.error('Approve at least two teams before generating fixtures.');
      return;
    }

    try {
      const created = [];
      for (let index = 0; index < sportTeams.length - 1; index += 2) {
        const home = sportTeams[index];
        const away = sportTeams[index + 1];
        const match = await createDocument('matches', {
          sport: tournament.sport,
          homeTeam: home.name,
          awayTeam: away.name,
          homeScore: 0,
          awayScore: 0,
          status: 'Upcoming',
          minute: 0,
          date: tournament.startDate,
          venue: tournament.venue || 'Main Stadium',
          tournamentId: tournament.id,
          tournament: tournament.name,
        });
        created.push(match);
      }
      setData((current) => ({ ...current, matches: [...created, ...current.matches] }));
      toast.success(`${created.length} fixtures generated`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const statusFilters = ['All', ...new Set(data.tournaments.map((item) => item.status).filter(Boolean))];

  return (
    <div className="page-shell">
      <PageHeader
        eyebrow="Organizer Panel"
        title="Tournament Operations"
        description="Approve players and teams, configure registration limits, generate fixtures, publish schedules, manage scores, send updates, and verify payments."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard icon={FaUsersCog} label="Pending Players" value={pendingPlayers.length} />
        <StatCard icon={FaCheck} label="Pending Teams" value={pendingTeams.length} />
        <StatCard icon={FaCalendarPlus} label="Tournaments" value={data.tournaments.length} />
        <StatCard icon={FaRandom} label="Fixtures" value={data.matches.length} />
        <StatCard icon={FaMoneyCheckAlt} label="Payments" value={pendingPayments.length} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ApprovalBoard title="Player Registrations" items={pendingPlayers} fields={['name', 'sport', 'position', 'playerId']} onApprove={(id) => updateStatus('players', id, 'Approved')} onReject={(id) => updateStatus('players', id, 'Rejected')} />
        <ApprovalBoard title="Team Approvals" items={pendingTeams} fields={['name', 'sport', 'captain', 'manager']} onApprove={(id) => updateStatus('teams', id, 'Approved')} onReject={(id) => updateStatus('teams', id, 'Rejected')} />
      </div>

      <section className="mt-6 glass rounded-lg p-5">
        <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <h2 className="text-2xl font-black text-white">Tournament Registration Settings</h2>
          <span className="rounded-full bg-cyan-400/12 px-3 py-1 text-xs font-bold text-cyan-200">Individual · Team · Both</span>
        </div>
        <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={statusFilters} />
        <div className="grid gap-4">
          {visibleTournaments.map((tournament) => (
            <article key={tournament.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
              <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
                <div>
                  <h3 className="text-xl font-black text-white">{tournament.name}</h3>
                  <p className="text-sm text-slate-400">{tournament.sport} · {tournament.status}</p>
                </div>
                <button className="btn-primary" onClick={() => generateFixtures(tournament)}><FaRandom /> Generate Fixtures</button>
              </div>
              <div className="grid gap-3 md:grid-cols-5">
                <select className="field" value={tournament.registrationMode || 'Both'} onChange={(event) => updateTournament(tournament.id, 'registrationMode', event.target.value)}>
                  {['Individual', 'Team', 'Both'].map((mode) => <option key={mode}>{mode}</option>)}
                </select>
                <input className="field" type="date" value={tournament.registrationDeadline || ''} onChange={(event) => updateTournament(tournament.id, 'registrationDeadline', event.target.value)} />
                <input className="field" type="number" placeholder="Max players" value={tournament.maxPlayers || ''} onChange={(event) => updateTournament(tournament.id, 'maxPlayers', Number(event.target.value))} />
                <input className="field" type="number" placeholder="Max teams" value={tournament.maxTeams || tournament.teams || ''} onChange={(event) => updateTournament(tournament.id, 'maxTeams', Number(event.target.value))} />
                <select className="field" value={tournament.status} onChange={(event) => updateTournament(tournament.id, 'status', event.target.value)}>
                  {['Pending Review', 'Open', 'Closed', 'Published', 'Rejected'].map((status) => <option key={status}>{status}</option>)}
                </select>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 glass rounded-lg p-5">
        <h2 className="mb-4 text-2xl font-black text-white">Payment Verification</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {data.payments.map((payment) => (
            <article key={payment.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
              <p className="font-black text-white">{payment.payerName}</p>
              <p className="text-sm text-slate-400">{payment.tournament} · Rs. {payment.amount} · {payment.status}</p>
              <button className="btn-primary mt-4 w-full" onClick={() => updateStatus('payments', payment.id, 'Verified')}>
                <FaMoneyCheckAlt /> Verify Payment
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ApprovalBoard({ title, items, fields, onApprove, onReject }) {
  return (
    <section className="glass rounded-lg p-5">
      <h2 className="mb-4 text-2xl font-black text-white">{title}</h2>
      <div className="grid gap-3">
        {items.length ? items.map((item) => (
          <article key={item.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <p className="font-black text-white">{item.name}</p>
                <p className="text-sm text-slate-400">{fields.map((field) => item[field]).filter(Boolean).join(' · ')}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-primary px-3" onClick={() => onApprove(item.id)}><FaCheck /></button>
                <button className="btn-ghost px-3 text-rose-200" onClick={() => onReject(item.id)}><FaTimes /></button>
              </div>
            </div>
          </article>
        )) : <p className="text-sm text-slate-400">No pending items.</p>}
      </div>
    </section>
  );
}
