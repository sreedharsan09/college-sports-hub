import { useEffect, useState } from 'react';
import { FaChartLine, FaDownload, FaFileCsv, FaFilePdf, FaMoneyBillWave, FaUserCheck } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ChartPanel from '../components/ChartPanel';
import { listCollection } from '../services/firestoreService';
import { createCsvDownload, printReport } from '../utils/tournamentOps';

export default function AdminReports() {
  const [data, setData] = useState({ users: [], tournaments: [], registrations: [], payments: [], reports: [] });

  useEffect(() => {
    Promise.all([listCollection('users'), listCollection('tournaments'), listCollection('registrations'), listCollection('payments'), listCollection('reports')]).then(([users, tournaments, registrations, payments, reports]) => {
      setData({ users, tournaments, registrations, payments, reports });
    });
  }, []);

  const revenue = data.payments.filter((item) => item.status === 'Verified').reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const pendingOrganizers = data.users.filter((item) => item.role === 'organizer' && item.status !== 'Verified').length;
  const pendingTournaments = data.tournaments.filter((item) => item.approvalStatus === 'Pending').length;

  const chartData = {
    labels: ['Users', 'Tournaments', 'Registrations', 'Payments'],
    datasets: [{ label: 'Platform Metrics', data: [data.users.length, data.tournaments.length, data.registrations.length, data.payments.length], backgroundColor: '#22d3ee' }],
  };

  const exportCsv = () => {
    createCsvDownload('sports-platform-report.csv', [
      { metric: 'Users', value: data.users.length },
      { metric: 'Tournaments', value: data.tournaments.length },
      { metric: 'Registrations', value: data.registrations.length },
      { metric: 'Revenue', value: revenue },
    ]);
  };

  const exportPdf = () => {
    printReport('Sports Platform Admin Report', `
      <section><h2>Analytics</h2><table><tr><th>Metric</th><th>Value</th></tr><tr><td>Users</td><td>${data.users.length}</td></tr><tr><td>Tournaments</td><td>${data.tournaments.length}</td></tr><tr><td>Registrations</td><td>${data.registrations.length}</td></tr><tr><td>Revenue</td><td>${revenue}</td></tr></table></section>
      <section><h2>Reports</h2>${data.reports.map((item) => `<p>${item.title}: ${item.value}</p>`).join('')}</section>
    `);
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Admin Reports" title="Analytics, Revenue & Exports" description="Manage user reports, organizer verification, tournament approval, revenue dashboards, and export PDF or CSV files." actions={<><button className="btn-ghost" onClick={exportCsv}><FaFileCsv /> CSV</button><button className="btn-primary" onClick={exportPdf}><FaFilePdf /> PDF</button></>} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FaUserCheck} label="Users" value={data.users.length} />
        <StatCard icon={FaChartLine} label="Pending Tournaments" value={pendingTournaments} />
        <StatCard icon={FaDownload} label="Organizer Checks" value={pendingOrganizers} />
        <StatCard icon={FaMoneyBillWave} label="Revenue" value={`Rs. ${revenue}`} />
      </div>
      <div className="mt-6">
        <ChartPanel title="Platform Analytics" data={chartData} />
      </div>
      <section className="mt-6 glass rounded-lg p-5">
        <h2 className="mb-4 text-2xl font-black text-white">Reports</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {data.reports.map((item) => <article key={item.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4"><p className="font-black text-white">{item.title}</p><p className="text-sm text-slate-400">{item.type} | {item.value} | {item.status}</p></article>)}
        </div>
      </section>
    </div>
  );
}
