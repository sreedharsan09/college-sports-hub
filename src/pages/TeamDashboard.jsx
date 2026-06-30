import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { FaCheck, FaImages, FaPaperPlane, FaTimes, FaUsers } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { createDocument, listCollection, updateDocument } from '../services/firestoreService';

export default function TeamDashboard() {
  const [data, setData] = useState({ teams: [], invitations: [], chats: [], gallery: [], players: [] });
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    Promise.all([listCollection('teams'), listCollection('teamInvitations'), listCollection('teamChats'), listCollection('gallery'), listCollection('players')]).then(([teams, invitations, chats, gallery, players]) => {
      setData({ teams, invitations, chats, gallery, players });
      setSelectedTeamId(teams[0]?.id || '');
    });
  }, []);

  const team = useMemo(() => data.teams.find((item) => item.id === selectedTeamId) || data.teams[0] || {}, [data.teams, selectedTeamId]);
  const requests = data.invitations.filter((item) => item.teamId === team.id && item.status === 'Pending');
  const chats = data.chats.filter((item) => item.teamId === team.id || item.teamName === team.name);

  const respond = async (request, status) => {
    await updateDocument('teamInvitations', request.id, { status });
    setData((current) => ({ ...current, invitations: current.invitations.map((item) => (item.id === request.id ? { ...item, status } : item)) }));
    toast.success(`Request ${status.toLowerCase()}`);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;
    const chat = await createDocument('teamChats', { teamId: team.id, teamName: team.name, sender: 'Captain', message, sentAt: new Date().toLocaleString() });
    setData((current) => ({ ...current, chats: [chat, ...current.chats] }));
    setMessage('');
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Team Dashboard" title={team.name || 'Team Operations'} description="Invite players, accept requests, manage team chat, track team statistics, and maintain a team gallery." />
      <select className="field mb-6 max-w-sm" value={team.id || ''} onChange={(event) => setSelectedTeamId(event.target.value)}>
        {data.teams.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FaUsers} label="Roster" value={team.roster?.length || data.players.filter((item) => item.team === team.name).length} />
        <StatCard icon={FaCheck} label="Wins" value={team.wins || 0} />
        <StatCard icon={FaTimes} label="Losses" value={team.losses || 0} />
        <StatCard icon={FaImages} label="Gallery" value={data.gallery.filter((item) => item.sport === team.sport).length} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 text-2xl font-black text-white">Requests & Invitations</h2>
          <div className="grid gap-3">
            {requests.map((request) => (
              <article key={request.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-black text-white">{request.playerName}</p>
                  <div className="flex gap-2">
                    <button className="btn-primary px-3" onClick={() => respond(request, 'Accepted')}><FaCheck /></button>
                    <button className="btn-ghost px-3 text-rose-200" onClick={() => respond(request, 'Rejected')}><FaTimes /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="glass rounded-lg p-5">
          <h2 className="mb-4 text-2xl font-black text-white">Team Chat</h2>
          <div className="flex gap-3">
            <input className="field" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Message the team" />
            <button className="btn-primary" onClick={sendMessage}><FaPaperPlane /></button>
          </div>
          <div className="mt-4 grid gap-3">
            {chats.map((chat) => <p key={chat.id} className="rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300"><b>{chat.sender}</b>: {chat.message}</p>)}
          </div>
        </section>
      </div>
    </div>
  );
}
