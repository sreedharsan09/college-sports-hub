export function generateFixtures({ teams = [], format = 'Knockout', tournament = {}, startDate = '' }) {
  const roster = teams.length ? teams : ['Team A', 'Team B', 'Team C', 'Team D'];
  const base = {
    sport: tournament.sport || 'Football',
    tournamentId: tournament.id || '',
    tournament: tournament.name || 'Tournament',
    venue: tournament.venue || 'Main Stadium',
    status: 'Draft',
    homeScore: 0,
    awayScore: 0,
    minute: 0,
    date: startDate || tournament.startDate || new Date().toISOString().slice(0, 10),
  };

  if (format === 'League' || format === 'Round Robin') {
    return roster.flatMap((home, homeIndex) =>
      roster
        .slice(homeIndex + 1)
        .map((away, awayIndex) => ({ ...base, homeTeam: home, awayTeam: away, round: `Round ${homeIndex + awayIndex + 1}` })),
    );
  }

  if (format === 'Group + Knockout') {
    const midpoint = Math.ceil(roster.length / 2);
    const groupA = roster.slice(0, midpoint);
    const groupB = roster.slice(midpoint);
    return [
      ...generateFixtures({ teams: groupA, format: 'Round Robin', tournament, startDate }).map((item) => ({ ...item, group: 'Group A' })),
      ...generateFixtures({ teams: groupB, format: 'Round Robin', tournament, startDate }).map((item) => ({ ...item, group: 'Group B' })),
      { ...base, homeTeam: 'Group A Winner', awayTeam: 'Group B Runner-up', round: 'Semi Final' },
      { ...base, homeTeam: 'Group B Winner', awayTeam: 'Group A Runner-up', round: 'Semi Final' },
      { ...base, homeTeam: 'Semi Final Winner 1', awayTeam: 'Semi Final Winner 2', round: 'Final' },
    ];
  }

  return roster.reduce((fixtures, team, index) => {
    if (index % 2 === 0 && roster[index + 1]) {
      fixtures.push({ ...base, homeTeam: team, awayTeam: roster[index + 1], round: roster.length <= 4 ? 'Semi Final' : 'Knockout' });
    }
    return fixtures;
  }, []);
}

export function cloneTournament(tournament) {
  const { id: _id, ...copy } = tournament;
  return {
    ...copy,
    name: `${tournament.name} Copy`,
    status: 'Draft',
    publicSlug: `${(tournament.name || 'tournament').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-copy`,
    clonedFrom: tournament.id,
  };
}

export function createCsvDownload(filename, rows) {
  const csv = rows
    .map((row) =>
      Object.values(row)
        .map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`)
        .join(','),
    )
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function printReport(title, sections) {
  const popup = window.open('', '_blank', 'width=920,height=720');
  if (!popup) return;
  popup.document.write(`
    <html>
      <head>
        <title>${title}</title>
        <style>
          body{font-family:Inter,Arial,sans-serif;padding:32px;color:#0f172a}
          h1{font-size:28px;margin:0 0 18px}
          section{border:1px solid #cbd5e1;border-radius:12px;padding:16px;margin:14px 0}
          h2{font-size:18px;margin:0 0 10px}
          table{border-collapse:collapse;width:100%}
          td,th{border-bottom:1px solid #e2e8f0;padding:8px;text-align:left}
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        ${sections}
        <script>window.print()</script>
      </body>
    </html>
  `);
  popup.document.close();
}
