import { useEffect, useState } from 'react';
import { FaBullhorn, FaCalendarAlt, FaImages, FaSitemap, FaTrophy, FaUsers } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import CrudManager from '../components/CrudManager';
import ChartPanel from '../components/ChartPanel';
import { listCollection } from '../services/firestoreService';

const managers = [
  { collectionName: 'sports', title: 'Sports', badgeField: 'name', fields: [{ name: 'name', label: 'Name' }, { name: 'season', label: 'Season' }, { name: 'activeTeams', label: 'Teams', type: 'number' }] },
  { collectionName: 'teams', title: 'Teams', badgeField: 'sport', fields: [{ name: 'name', label: 'Name' }, { name: 'sport', label: 'Sport' }, { name: 'coach', label: 'Coach' }, { name: 'manager', label: 'Manager' }, { name: 'captain', label: 'Captain' }, { name: 'status', label: 'Status' }, { name: 'wins', label: 'Wins', type: 'number' }, { name: 'points', label: 'Points', type: 'number' }] },
  { collectionName: 'players', title: 'Players', badgeField: 'sport', fields: [{ name: 'name', label: 'Name' }, { name: 'playerId', label: 'Player ID' }, { name: 'team', label: 'Team' }, { name: 'sport', label: 'Sport' }, { name: 'position', label: 'Position' }, { name: 'jersey', label: 'Jersey', type: 'number' }, { name: 'mobile', label: 'Mobile' }, { name: 'status', label: 'Status' }] },
  { collectionName: 'matches', title: 'Matches', badgeField: 'status', fields: [{ name: 'sport', label: 'Sport' }, { name: 'homeTeam', label: 'Home Team' }, { name: 'awayTeam', label: 'Away Team' }, { name: 'status', label: 'Status' }, { name: 'date', label: 'Date', type: 'date' }, { name: 'venue', label: 'Venue' }] },
  { collectionName: 'events', title: 'Events', badgeField: 'status', fields: [{ name: 'title', label: 'Title' }, { name: 'sport', label: 'Sport' }, { name: 'date', label: 'Date', type: 'date' }, { name: 'venue', label: 'Venue' }, { name: 'status', label: 'Status' }] },
  { collectionName: 'tournaments', title: 'Tournaments', badgeField: 'status', fields: [{ name: 'name', label: 'Name' }, { name: 'sport', label: 'Sport' }, { name: 'status', label: 'Status' }, { name: 'startDate', label: 'Start Date', type: 'date' }, { name: 'teams', label: 'Teams', type: 'number' }, { name: 'hostName', label: 'Host' }, { name: 'hostPhone', label: 'Host Phone' }, { name: 'venue', label: 'Venue' }] },
  { collectionName: 'users', title: 'Users', badgeField: 'role', fields: [{ name: 'name', label: 'Name' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'role', label: 'Role' }, { name: 'team', label: 'Team' }, { name: 'status', label: 'Status' }] },
  { collectionName: 'registrations', title: 'Registrations', badgeField: 'status', fields: [{ name: 'studentName', label: 'Student' }, { name: 'tournament', label: 'Tournament' }, { name: 'team', label: 'Team' }, { name: 'status', label: 'Status' }, { name: 'registeredAt', label: 'Registered', type: 'date' }] },
  { collectionName: 'teamInvitations', title: 'Team Invitations', badgeField: 'status', fields: [{ name: 'teamName', label: 'Team' }, { name: 'playerName', label: 'Player' }, { name: 'playerId', label: 'Player ID' }, { name: 'type', label: 'Type' }, { name: 'status', label: 'Status' }] },
  { collectionName: 'payments', title: 'Payments', badgeField: 'status', fields: [{ name: 'payerName', label: 'Payer' }, { name: 'tournament', label: 'Tournament' }, { name: 'amount', label: 'Amount', type: 'number' }, { name: 'method', label: 'Method' }, { name: 'status', label: 'Status' }] },
  { collectionName: 'awards', title: 'Awards & Certificates', badgeField: 'type', fields: [{ name: 'title', label: 'Title' }, { name: 'playerId', label: 'Player ID' }, { name: 'type', label: 'Type' }, { name: 'tournament', label: 'Tournament' }, { name: 'issuedAt', label: 'Issued', type: 'date' }] },
  { collectionName: 'notifications', title: 'Notifications', badgeField: 'status', fields: [{ name: 'title', label: 'Title' }, { name: 'message', label: 'Message' }, { name: 'userId', label: 'User ID' }, { name: 'status', label: 'Status' }, { name: 'createdAtText', label: 'Created', type: 'date' }] },
  { collectionName: 'announcements', title: 'Announcements', badgeField: 'priority', fields: [{ name: 'title', label: 'Title' }, { name: 'category', label: 'Category' }, { name: 'priority', label: 'Priority' }, { name: 'publishedAt', label: 'Published', type: 'date' }, { name: 'body', label: 'Message' }] },
  { collectionName: 'gallery', title: 'Gallery Images', badgeField: 'sport', fields: [{ name: 'title', label: 'Title' }, { name: 'sport', label: 'Sport' }, { name: 'imageUrl', label: 'Image URL', type: 'url' }, { name: 'uploadedAt', label: 'Uploaded', type: 'date' }] },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, tournaments: 0, matches: 0, players: 0, teams: 0, payments: 0 });

  useEffect(() => {
    Promise.all(['users', 'tournaments', 'matches', 'players', 'teams', 'payments'].map((name) => listCollection(name))).then((lists) => {
      setStats({ users: lists[0].length, tournaments: lists[1].length, matches: lists[2].length, players: lists[3].length, teams: lists[4].length, payments: lists[5].length });
    });
  }, []);

  const chartData = {
    labels: ['Users', 'Tournaments', 'Matches', 'Players', 'Teams', 'Payments'],
    datasets: [{ label: 'Records', data: Object.values(stats), backgroundColor: '#22d3ee' }],
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Admin Dashboard" title="Sports Operations Control" description="Manage the complete college sports ecosystem, from teams and fixtures to player profiles, gallery media, registrations, and announcements." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        <StatCard icon={FaUsers} label="Users" value={stats.users} />
        <StatCard icon={FaTrophy} label="Tournaments" value={stats.tournaments} />
        <StatCard icon={FaSitemap} label="Matches" value={stats.matches} />
        <StatCard icon={FaBullhorn} label="Players" value={stats.players} />
        <StatCard icon={FaImages} label="Teams" value={stats.teams} />
        <StatCard icon={FaCalendarAlt} label="Payments" value={stats.payments} />
      </div>
      <div className="mt-6">
        <ChartPanel title="Database Overview" data={chartData} />
      </div>
      <div className="mt-6 grid gap-6">
        {managers.map((manager) => <CrudManager key={manager.collectionName} {...manager} />)}
      </div>
    </div>
  );
}
