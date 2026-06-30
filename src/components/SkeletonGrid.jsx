import { motion } from 'framer-motion';

export default function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <motion.div
          key={index}
          className="h-40 rounded-lg border border-slate-800 bg-slate-900/70"
          animate={{ opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: index * 0.08 }}
        />
      ))}
    </div>
  );
}
