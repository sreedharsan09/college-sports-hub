import { motion } from 'framer-motion';

export default function StatCard({ icon: Icon, label, value, trend }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="glass rounded-lg p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-black text-white">{value}</p>
        </div>
        {Icon && (
          <span className="grid h-12 w-12 place-items-center rounded-lg bg-cyan-400/12 text-xl text-cyan-200">
            <Icon />
          </span>
        )}
      </div>
      {trend && <p className="mt-3 text-sm font-semibold text-limeSignal">{trend}</p>}
    </motion.div>
  );
}
