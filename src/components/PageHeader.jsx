import { motion } from 'framer-motion';

export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end"
    >
      <div>
        {eyebrow && <p className="mb-2 text-xs font-black uppercase tracking-[0.28em] text-cyan-200">{eyebrow}</p>}
        <h1 className="text-3xl font-black text-white neon-text md:text-5xl">{title}</h1>
        {description && <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </motion.section>
  );
}
