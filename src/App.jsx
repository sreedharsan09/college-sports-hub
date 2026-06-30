import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PlayerRegistration from './pages/PlayerRegistration';
import PlayerDashboard from './pages/PlayerDashboard';
import TeamRegistration from './pages/TeamRegistration';
import OrganizerPanel from './pages/OrganizerPanel';
import OrganizerDashboard from './pages/OrganizerDashboard';
import PublicTournamentPage from './pages/PublicTournamentPage';
import LiveMatchCenter from './pages/LiveMatchCenter';
import TeamDashboard from './pages/TeamDashboard';
import SpectatorHub from './pages/SpectatorHub';
import AdminReports from './pages/AdminReports';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import LiveScores from './pages/LiveScores';
import UpcomingMatches from './pages/UpcomingMatches';
import TournamentBrackets from './pages/TournamentBrackets';
import HostTournament from './pages/HostTournament';
import TeamRankings from './pages/TeamRankings';
import PlayerProfiles from './pages/PlayerProfiles';
import Gallery from './pages/Gallery';
import Events from './pages/Events';
import Announcements from './pages/Announcements';
import Contact from './pages/Contact';
import About from './pages/About';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="student-login" element={<Login role="student" />} />
        <Route path="player-login" element={<Login role="player" />} />
        <Route path="student-register" element={<Register />} />
        <Route path="player-register" element={<PlayerRegistration />} />
        <Route path="admin-login" element={<Login role="admin" />} />
        <Route
          path="student-dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="player-dashboard"
          element={
            <ProtectedRoute role="player">
              <PlayerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin-dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="organizer-panel"
          element={
            <ProtectedRoute role="admin">
              <OrganizerPanel />
            </ProtectedRoute>
          }
        />
        <Route
          path="organizer-dashboard"
          element={
            <ProtectedRoute role="admin">
              <OrganizerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="live-match-center"
          element={
            <ProtectedRoute role="admin">
              <LiveMatchCenter />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin-reports"
          element={
            <ProtectedRoute role="admin">
              <AdminReports />
            </ProtectedRoute>
          }
        />
        <Route path="live-scores" element={<LiveScores />} />
        <Route path="spectator-hub" element={<SpectatorHub />} />
        <Route path="upcoming-matches" element={<UpcomingMatches />} />
        <Route path="tournament-brackets" element={<TournamentBrackets />} />
        <Route path="host-tournament" element={<HostTournament />} />
        <Route path="team-registration" element={<TeamRegistration />} />
        <Route path="team-dashboard" element={<TeamDashboard />} />
        <Route path="tournaments/:slug" element={<PublicTournamentPage />} />
        <Route path="team-rankings" element={<TeamRankings />} />
        <Route path="player-profiles" element={<PlayerProfiles />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="events" element={<Events />} />
        <Route path="announcements" element={<Announcements />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route path="dashboard" element={<Navigate to="/student-dashboard" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
