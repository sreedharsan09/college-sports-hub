export const sports = [
  { id: 'football', name: 'Football', icon: 'FaFutbol', activeTeams: 12, season: 'Inter-College League' },
  { id: 'basketball', name: 'Basketball', icon: 'FaBasketballBall', activeTeams: 10, season: 'Hoop Summit' },
  { id: 'cricket', name: 'Cricket', icon: 'FaBaseballBall', activeTeams: 8, season: 'Premier Cup' },
  { id: 'athletics', name: 'Athletics', icon: 'FaRunning', activeTeams: 14, season: 'Track Series' },
];

export const teams = [
  { id: 'falcons', name: 'Falcon FC', sport: 'Football', coach: 'Maya Rao', wins: 11, losses: 2, points: 36, rating: 94, founded: 2016 },
  { id: 'titans', name: 'Titan United', sport: 'Football', coach: 'Arjun Menon', wins: 9, losses: 3, points: 31, rating: 89, founded: 2014 },
  { id: 'comets', name: 'Comet Hoopers', sport: 'Basketball', coach: 'Rhea Thomas', wins: 10, losses: 1, points: 30, rating: 92, founded: 2018 },
  { id: 'raptors', name: 'Raptor XI', sport: 'Cricket', coach: 'Kabir Shah', wins: 7, losses: 4, points: 24, rating: 84, founded: 2012 },
  { id: 'velocity', name: 'Velocity Track', sport: 'Athletics', coach: 'Nina George', wins: 13, losses: 1, points: 41, rating: 96, founded: 2019 },
  { id: 'mariners', name: 'Mariner Strikers', sport: 'Football', coach: 'Joel Dsouza', wins: 6, losses: 5, points: 21, rating: 78, founded: 2015 },
];

export const players = [
  { id: 'p1', userId: 'u4', playerId: 'PL-AS-DEMO01', name: 'Aarav Sharma', age: 21, gender: 'Male', mobile: '+91 98765 11111', email: 'player@sports.edu', city: 'Chennai', state: 'Tamil Nadu', experience: 'Advanced', emergencyContact: '+91 98765 22222', status: 'Approved', team: 'Falcon FC', sport: 'Football', position: 'Forward', jersey: 9, year: 'Final Year', goals: 18, assists: 7, image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=900&q=80' },
  { id: 'p2', name: 'Diya Nair', team: 'Velocity Track', sport: 'Athletics', position: 'Sprinter', jersey: 4, year: 'Second Year', goals: 12, assists: 3, image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80' },
  { id: 'p3', name: 'Ishan Verma', team: 'Comet Hoopers', sport: 'Basketball', position: 'Point Guard', jersey: 11, year: 'Third Year', goals: 22, assists: 14, image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80' },
  { id: 'p4', name: 'Meera Joseph', team: 'Raptor XI', sport: 'Cricket', position: 'All Rounder', jersey: 7, year: 'Final Year', goals: 16, assists: 6, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80' },
  { id: 'p5', name: 'Rohan Kapoor', team: 'Titan United', sport: 'Football', position: 'Midfielder', jersey: 8, year: 'First Year', goals: 9, assists: 13, image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80' },
  { id: 'p6', name: 'Sana Ali', team: 'Comet Hoopers', sport: 'Basketball', position: 'Center', jersey: 21, year: 'Second Year', goals: 19, assists: 5, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80' },
];

export const matches = [
  { id: 'm1', sport: 'Football', homeTeam: 'Falcon FC', awayTeam: 'Titan United', homeScore: 3, awayScore: 2, status: 'Live', minute: 72, date: '2026-06-27', venue: 'Main Stadium', tournamentId: 't1', round: 'Semi Final', timerStatus: 'Running', scorers: ['Aarav Sharma 12m', 'Rohan Kapoor 38m', 'Aarav Sharma 66m'], cards: ['Titan United - Yellow 41m'], substitutions: ['Falcon FC - Sana for Ishan 60m'], commentary: ['72m Falcon FC presses high.', '66m Goal by Aarav Sharma.', '41m Yellow card for Titan United.'], stats: { possessionHome: 58, possessionAway: 42, shotsHome: 12, shotsAway: 8, foulsHome: 7, foulsAway: 10 } },
  { id: 'm2', sport: 'Cricket', homeTeam: 'Raptor XI', awayTeam: 'Mariner Strikers', homeScore: 148, awayScore: 121, status: 'Live', minute: 34, date: '2026-06-27', venue: 'Oval Ground', tournamentId: 't3', overs: '17.4', wickets: 6, target: 149, striker: 'Meera Joseph', nonStriker: 'Kabir Shah', bowler: 'Joel Dsouza', commentary: ['17.4 FOUR through cover.', '17.2 Wicket caught at long-on.', '16.6 Single to retain strike.'], stats: { runRate: 8.37, requiredRate: 10.5, boundaries: 14, sixes: 3 } },
  { id: 'm3', sport: 'Cricket', homeTeam: 'Raptor XI', awayTeam: 'Mariner Strikers', homeScore: 0, awayScore: 0, status: 'Upcoming', minute: 0, date: '2026-07-02', venue: 'Oval Ground', tournamentId: 't3' },
  { id: 'm4', sport: 'Football', homeTeam: 'Falcon FC', awayTeam: 'Mariner Strikers', homeScore: 0, awayScore: 0, status: 'Upcoming', minute: 0, date: '2026-07-06', venue: 'Main Stadium' },
  { id: 'm5', sport: 'Athletics', homeTeam: 'Velocity Track', awayTeam: 'Metro Flyers', homeScore: 0, awayScore: 0, status: 'Upcoming', minute: 0, date: '2026-07-10', venue: 'Track Complex' },
  { id: 'm6', sport: 'Football', homeTeam: 'Titan United', awayTeam: 'Falcon FC', homeScore: 1, awayScore: 1, status: 'Finished', minute: 90, date: '2026-06-20', venue: 'North Field' },
];

export const tournaments = [
  { id: 't1', name: 'Champions College Cup', sport: 'Football', status: 'Open', publishState: 'Published', format: 'Group + Knockout', startDate: '2026-07-12', teams: 16, maxTeams: 16, maxPlayers: 240, registrationMode: 'Both', registrationDeadline: '2026-07-08', prize: 'Gold Trophy', publicSlug: 'champions-college-cup', organizerId: 'u2', approvalStatus: 'Approved', registrationQr: 'REG-T1-CHAMPIONS', bracket: ['Falcon FC', 'Titan United', 'Mariner Strikers', 'North Knights', 'Eastern Lions', 'Blue Spartans', 'River Wolves', 'Metro Flyers'] },
  { id: 't2', name: 'Hoop Summit 3x3', sport: 'Basketball', status: 'Open', publishState: 'Draft', format: 'League', startDate: '2026-07-18', teams: 12, maxTeams: 12, maxPlayers: 72, registrationMode: 'Team', registrationDeadline: '2026-07-14', prize: 'MVP Scholarship', publicSlug: 'hoop-summit-3x3', organizerId: 'u2', approvalStatus: 'Pending', registrationQr: 'REG-T2-HOOP', bracket: ['Comet Hoopers', 'Court Kings', 'Sky Dunkers', 'Block Party', 'Campus Aces', 'Red Hawks', 'Prime Five', 'Zone Breakers'] },
  { id: 't3', name: 'Premier Cricket Cup', sport: 'Cricket', status: 'Closed', publishState: 'Published', format: 'Round Robin', startDate: '2026-08-02', teams: 8, maxTeams: 8, maxPlayers: 128, registrationMode: 'Individual', registrationDeadline: '2026-07-25', prize: 'Campus Shield', publicSlug: 'premier-cricket-cup', organizerId: 'u2', approvalStatus: 'Approved', registrationQr: 'REG-T3-CRICKET', bracket: ['Raptor XI', 'Mariner Strikers', 'Spin Masters', 'Powerplay Club', 'Green Caps', 'Royal Bats', 'Yorker Squad', 'Boundary Crew'] },
  { id: 't4', name: 'Local Night Futsal Cup', sport: 'Football', status: 'Pending Review', startDate: '2026-08-12', endDate: '2026-08-13', teams: 10, maxTeams: 10, maxPlayers: 90, registrationMode: 'Both', registrationDeadline: '2026-08-05', prize: 'Community Trophy', hostName: 'Sanjay Kumar', hostEmail: 'sanjay.host@example.com', hostPhone: '+91 99887 76655', organization: 'City Youth Sports Club', venue: 'Eastside Turf Arena', city: 'Chennai', entryFee: 500, source: 'Local Host Submission', submittedAt: '2026-06-27', description: 'Two-day futsal tournament for local college and neighborhood teams.', bracket: [] },
];

export const announcements = [
  { id: 'a1', title: 'Football semifinals rescheduled', body: 'Semifinals move to the floodlit Main Stadium with kickoff at 7:30 PM.', category: 'Schedule', priority: 'High', publishedAt: '2026-06-27' },
  { id: 'a2', title: 'Medical desk added at every venue', body: 'Certified sports medicine support will be available for every tournament fixture.', category: 'Safety', priority: 'Medium', publishedAt: '2026-06-25' },
  { id: 'a3', title: 'Gallery submissions are open', body: 'Teams can submit match-day images for publication after moderation.', category: 'Media', priority: 'Low', publishedAt: '2026-06-22' },
];

export const events = [
  { id: 'e1', title: 'Opening Ceremony', sport: 'All Sports', date: '2026-07-12', venue: 'Main Stadium', capacity: 8500, status: 'Scheduled' },
  { id: 'e2', title: 'Women in Sports Panel', sport: 'Community', date: '2026-07-15', venue: 'Auditorium', capacity: 500, status: 'Scheduled' },
  { id: 'e3', title: 'Finals Night', sport: 'Football', date: '2026-08-20', venue: 'Main Stadium', capacity: 9000, status: 'Planning' },
];

export const gallery = [
  { id: 'g1', title: 'Floodlit Derby', sport: 'Football', imageUrl: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1200&q=80', uploadedAt: '2026-06-22' },
  { id: 'g2', title: 'Final Lap', sport: 'Athletics', imageUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80', uploadedAt: '2026-06-21' },
  { id: 'g3', title: 'Above the Rim', sport: 'Basketball', imageUrl: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80', uploadedAt: '2026-06-20' },
  { id: 'g4', title: 'Cup Practice', sport: 'Cricket', imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80', uploadedAt: '2026-06-18' },
];

export const users = [
  { id: 'u1', name: 'Student Demo', email: 'student@sports.edu', role: 'student', team: 'Falcon FC', sport: 'Football', status: 'Active' },
  { id: 'u2', name: 'Admin Demo', email: 'admin@sports.edu', role: 'admin', team: 'Operations', sport: 'All Sports', status: 'Active' },
  { id: 'u3', name: 'Diya Nair', email: 'diya@sports.edu', role: 'student', team: 'Velocity Track', sport: 'Athletics', status: 'Active' },
  { id: 'u4', name: 'Aarav Sharma', email: 'player@sports.edu', role: 'player', team: 'Falcon FC', sport: 'Football', playerId: 'PL-AS-DEMO01', status: 'Active' },
];

export const registrations = [
  { id: 'r1', userId: 'u1', studentName: 'Student Demo', tournament: 'Champions College Cup', team: 'Falcon FC', status: 'Approved', registeredAt: '2026-06-24' },
  { id: 'r2', userId: 'u3', studentName: 'Diya Nair', tournament: 'Track Series', team: 'Velocity Track', status: 'Pending', registeredAt: '2026-06-26' },
  { id: 'r3', userId: 'u4', playerId: 'PL-AS-DEMO01', studentName: 'Aarav Sharma', tournament: 'Champions College Cup', team: 'Falcon FC', status: 'Approved', registrationType: 'Individual', registeredAt: '2026-06-28' },
];

export const teamInvitations = [
  { id: 'ti1', teamId: 'titans', teamName: 'Titan United', playerId: 'PL-AS-DEMO01', playerUserId: 'u4', playerName: 'Aarav Sharma', type: 'Invitation', status: 'Pending', createdAtText: '2026-06-29' },
  { id: 'ti2', teamId: 'falcons', teamName: 'Falcon FC', playerId: 'PL-AS-DEMO01', playerUserId: 'u4', playerName: 'Aarav Sharma', type: 'Join Request', status: 'Accepted', createdAtText: '2026-06-20' },
];

export const playerStats = [
  { id: 'ps1', playerId: 'PL-AS-DEMO01', matches: 14, points: 18, assists: 7, cleanSheets: 0, tackles: 21, rating: 8.6 },
  { id: 'ps2', playerId: 'p2', matches: 9, points: 12, assists: 3, cleanSheets: 0, tackles: 8, rating: 8.9 },
];

export const awards = [
  { id: 'aw1', userId: 'u4', playerId: 'PL-AS-DEMO01', title: 'Player of the Match', type: 'Medal', tournament: 'Champions College Cup', issuedAt: '2026-06-21' },
  { id: 'aw2', userId: 'u4', playerId: 'PL-AS-DEMO01', title: 'Participation Certificate', type: 'Certificate', tournament: 'Inter-College League', issuedAt: '2026-06-24' },
];

export const payments = [
  { id: 'pay1', payerName: 'Aarav Sharma', playerId: 'PL-AS-DEMO01', tournament: 'Champions College Cup', amount: 500, status: 'Verified', method: 'UPI', paidAt: '2026-06-25' },
  { id: 'pay2', payerName: 'City Youth Sports Club', tournament: 'Local Night Futsal Cup', amount: 5000, status: 'Pending', method: 'Bank Transfer', paidAt: '2026-06-27' },
];

export const notifications = [
  { id: 'n1', userId: 'u4', playerId: 'PL-AS-DEMO01', title: 'Fixture published', message: 'Falcon FC plays Titan United at Main Stadium.', status: 'Unread', createdAtText: '2026-06-27' },
  { id: 'n2', userId: 'u4', playerId: 'PL-AS-DEMO01', title: 'Invitation received', message: 'Titan United invited you to join their roster.', status: 'Unread', createdAtText: '2026-06-29' },
];

export const standings = [
  { id: 'st1', tournamentId: 't1', team: 'Falcon FC', played: 6, wins: 5, draws: 1, losses: 0, points: 16, goalDifference: 12 },
  { id: 'st2', tournamentId: 't1', team: 'Titan United', played: 6, wins: 4, draws: 1, losses: 1, points: 13, goalDifference: 7 },
  { id: 'st3', tournamentId: 't1', team: 'Mariner Strikers', played: 6, wins: 3, draws: 0, losses: 3, points: 9, goalDifference: 2 },
  { id: 'st4', tournamentId: 't3', team: 'Raptor XI', played: 4, wins: 3, draws: 0, losses: 1, points: 6, netRunRate: 1.42 },
];

export const news = [
  { id: 'nw1', title: 'Champions Cup opens registration window', category: 'Tournament', body: 'Teams and individual players can register until the deadline.', publishedAt: '2026-06-30' },
  { id: 'nw2', title: 'Live match center adds cricket ball-by-ball updates', category: 'Product', body: 'Organizers can update overs, wickets, striker, bowler, and commentary.', publishedAt: '2026-06-29' },
];

export const teamChats = [
  { id: 'tc1', teamId: 'falcons', teamName: 'Falcon FC', sender: 'Maya Rao', message: 'Recovery session at 6 PM before the semi-final.', sentAt: '2026-06-30 09:10' },
  { id: 'tc2', teamId: 'falcons', teamName: 'Falcon FC', sender: 'Aarav Sharma', message: 'I will bring the match bibs and cones.', sentAt: '2026-06-30 09:18' },
];

export const reports = [
  { id: 'rp1', type: 'Revenue', title: 'June tournament revenue', value: 45500, status: 'Ready', createdAtText: '2026-06-30' },
  { id: 'rp2', type: 'Registration', title: 'Pending player approvals', value: 18, status: 'Needs Review', createdAtText: '2026-06-30' },
];

export const collectionSeeds = {
  sports,
  users,
  teams,
  players,
  matches,
  tournaments,
  registrations,
  teamInvitations,
  playerStats,
  awards,
  payments,
  notifications,
  standings,
  news,
  teamChats,
  reports,
  announcements,
  gallery,
  events,
};
