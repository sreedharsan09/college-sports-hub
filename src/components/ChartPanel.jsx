import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, PointElement, Tooltip, Legend);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { color: '#cbd5e1', boxWidth: 10 } },
  },
  scales: {
    x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.08)' } },
    y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.08)' } },
  },
};

export default function ChartPanel({ title, type = 'bar', data }) {
  const Chart = type === 'doughnut' ? Doughnut : type === 'line' ? Line : Bar;
  return (
    <section className="glass rounded-lg p-4">
      <h2 className="mb-4 text-lg font-black text-white">{title}</h2>
      <div className="h-72">
        <Chart data={data} options={type === 'doughnut' ? { ...options, scales: undefined } : options} />
      </div>
    </section>
  );
}
