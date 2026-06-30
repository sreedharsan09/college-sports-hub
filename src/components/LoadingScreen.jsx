import { motion } from 'framer-motion';

export default function LoadingScreen({ label = 'Loading arena' }) {
  return (
    <div className="grid min-h-[60vh] place-items-center px-4">
      <div className="text-center">
        <motion.div
          className="mx-auto mb-5 h-16 w-16 rounded-full border-4 border-cyan-300 border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
        />
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">{label}</p>
      </div>
    </div>
  );
}
