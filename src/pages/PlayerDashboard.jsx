import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { FaAward, FaBell, FaCalendarAlt, FaCheck, FaMedal, FaQrcode, FaTimes, FaTrophy, FaUsers } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import MatchCard from '../components/MatchCard';
import ChartPanel from '../components/ChartPanel';
import { useAuth } from '../context/AuthContext';
import { createDocument, listCollection, updateDocument } from '../services/firestoreService';

export default function PlayerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState({
    players: [],
    teams: [],
    matches: [],
    registrations: [],
    tournaments: [],
    invitations: [],
    stats: [],
    awards: [],
    notifications: [],
  });

  useEffect(() => {
    Promise.all([
      listCollection('players'),
      listCollection('teams'),
      listCollection('matches'),
      listCollection('registrations'),
      listCollection('tournaments'),
      listCollection('teamInvitations'),
      listCollection('playerStats'),
      listCollection('awards'),
      listCollection('notifications'),
    ]).then(([players, teams, matches, registrations, tournaments, invitations, stats, awards, notifications]) => {
      setData({ players, teams, matches, registrations, tournaments, invitations, stats, awards, notifications });
    });
  }, []);

  const profile = useMemo(() => data.players.find((player) => player.userId === user.id || player.email === user.email) || {}, [data.players, user]);
  const team = useMemo(() => data.teams.find((item) => item.name === profile.team || item.roster?.includes(profile.name)), [data.teams, profile]);
  const myMatches = data.matches.filter((match) => match.homeTeam === team?.name || match.awayTeam === team?.name || match.sport === profile.sport).slice(0, 3);
  const myRegistrations = data.registrations.filter((item) => item.userId === user.id || item.playerId === profile.playerId || item.studentName === user.name);
  const myInvitations = data.invitations.filter((item) => item.playerUserId === user.id || item.playerId === profile.playerId || item.playerName === profile.name);
  const myAwards = data.awards.filter((item) => item.playerId === profile.playerId || item.userId === user.id);
  const myStats = data.stats.find((item) => item.playerId === profile.playerId) || { matches: 0, points: 0, assists: 0, cleanSheets: 0 };
  const myNotifications = data.notifications.filter((item) => item.userId === user.id || item.playerId === profile.playerId);
  const openTournaments = data.tournaments.filter((item) => item.status === 'Open' && ['Individual', 'Both'].includes(item.registrationMode || 'Both'));

  const respondInvitation = async (invite, status) => {
    try {
      await updateDocument('teamInvitations', invite.id, { status });
      setData((current) => ({
        ...current,
        invitations: current.invitations.map((item) => (item.id === invite.id ? { ...item, status } : item)),
      }));
      toast.success(`Invitation ${status.toLowerCase()}`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const registerTournament = async (tournament) => {
    try {
      const registration = await createDocument('registrations', {
        userId: user.id,
        playerId: profile.playerId,
        studentName: profile.name || user.name,
        tournament: tournament.name,
        team: profile.team || 'Free Agent',
        status: 'Pending',
        registrationType: 'Individual',
        registeredAt: new Date().toISOString().slice(0, 10),
      });
      setData((current) => ({ ...current, registrations: [registration, ...current.registrations] }));
      toast.success(`Registered for ${tournament.name}`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const requestJoinTeam = async (targetTeam) => {
    try {
      const request = await createDocument('teamInvitations', {
        teamId: targetTeam.id,
        teamName: targetTeam.name,
        playerId: profile.playerId,
        playerUserId: user.id,
        playerName: profile.name || user.name,
        type: 'Join Request',
        status: 'Pending',
        createdAtText: new Date().toISOString().slice(0, 10),
      });
      setData((current) => ({ ...current, invitations: [request, ...current.invitations] }));
      toast.success(`Request sent to ${targetTeam.name}`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const chartData = {
    labels: ['Matches', 'Points', 'Assists', 'Clean Sheets'],
    datasets: [{ label: 'Personal Stats', data: [myStats.matches, myStats.points, myStats.assists, myStats.cleanSheets], backgroundColor: '#22d3ee' }],
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Player Dashboard" title={`Player Center${profile.name ? `: ${profile.name}` : ''}`} description="Manage your profile, teams, registrations, match schedule, awards, certificates, live updates, and invitations." />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FaQrcode} label="Player ID" value={profile.playerId || user.playerId || 'Pending'} />
        <StatCard icon={FaUsers} label="Team" value={team?.name || profile.team || 'Free Agent'} />
        <StatCard icon={FaTrophy} label="Tournaments" value={myRegistrations.length} />
        <StatCard icon={FaMedal} label="Awards" value={myAwards.length} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="glass rounded-lg p-5">
          <div className="grid place-items-center text-center">
            <img src={profile.image || 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80'} alt={profile.name || user.name} className="h-36 w-36 rounded-full object-cover" />
            <h2 className="mt-4 text-2xl font-black text-white">{profile.name || user.name}</h2>
            <p className="text-sm text-slate-400">{profile.position || 'Player'} · {profile.sport || user.sport}</p>
            {profile.qrCode && <img src={profile.qrCode} alt="Player QR Code" className="mt-5 h-44 w-44 rounded-lg bg-white p-2" />}
          </div>
          <div className="mt-5 grid gap-2 text-sm text-slate-300">
            <span>Mobile: {profile.mobile || 'Not added'}</span>
            <span>Location: {[profile.city, profile.state].filter(Boolean).join(', ') || 'Not added'}</span>
            <span>Experience: {profile.experience || 'Not added'}</span>
            <span>Status: {profile.status || 'Active'}</span>
          </div>
        </section>

        <ChartPanel title="Personal Statistics" data={chartData} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 text-2xl font-black text-white">Join Individual Tournaments</h2>
          <div className="grid gap-3">
            {openTournaments.length ? openTournaments.map((tournament) => (
              <article key={tournament.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                  <div>
                    <p className="font-black text-white">{tournament.name}</p>
                    <p className="text-sm text-slate-400">{tournament.sport} | Deadline {tournament.registrationDeadline || 'Open'} | {tournament.registrationMode || 'Both'}</p>
                  </div>
                  <button className="btn-primary" onClick={() => registerTournament(tournament)}>Register</button>
                </div>
              </article>
            )) : <p className="text-sm text-slate-400">No open individual tournaments right now.</p>}
          </div>
        </section>

        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 text-2xl font-black text-white">Request To Join A Team</h2>
          <div className="grid gap-3">
            {data.teams.filter((item) => item.sport === profile.sport).slice(0, 5).map((item) => (
              <article key={item.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                  <div>
                    <p className="font-black text-white">{item.name}</p>
                    <p className="text-sm text-slate-400">{item.coach || item.captain || 'Team staff'} | {item.status || 'Active'}</p>
                  </div>
                  <button className="btn-ghost" onClick={() => requestJoinTeam(item)}>Request</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="grid gap-4">
          <h2 className="text-2xl font-black text-white">Upcoming Matches</h2>
          {myMatches.map((match) => <MatchCard key={match.id} match={match} />)}
        </section>

        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 text-2xl font-black text-white">Team Invitations</h2>
          <div className="grid gap-3">
            {myInvitations.length ? myInvitations.map((invite) => (
              <article key={invite.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                  <div>
                    <p className="font-black text-white">{invite.teamName}</p>
                    <p className="text-sm text-slate-400">{invite.type} · {invite.status}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-primary px-3" onClick={() => respondInvitation(invite, 'Accepted')}><FaCheck /></button>
                    <button className="btn-ghost px-3 text-rose-200" onClick={() => respondInvitation(invite, 'Rejected')}><FaTimes /></button>
                  </div>
                </div>
              </article>
            )) : <p className="text-sm text-slate-400">No invitations yet.</p>}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-white"><FaCalendarAlt className="text-cyan-200" /> Tournament History</h2>
          <div className="grid gap-3">
            {myRegistrations.map((item) => <p key={item.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">{item.tournament} · {item.status}</p>)}
          </div>
        </section>
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-white"><FaAward className="text-cyan-200" /> Awards & Certificates</h2>
          <div className="grid gap-3">
            {myAwards.map((item) => <p key={item.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">{item.title} · {item.type}</p>)}
          </div>
        </section>
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-white"><FaBell className="text-cyan-200" /> Notifications</h2>
          <div className="grid gap-3">
            {myNotifications.map((item) => <p key={item.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">{item.title}: {item.message}</p>)}
          </div>
        </section>
      </div>
    </div>
  );
}
