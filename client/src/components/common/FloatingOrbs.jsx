import { motion } from 'framer-motion';

export default function FloatingOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div animate={{ x: [0, 100, 0], y: [0, -50, 0] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className="absolute -top-40 -left-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl" />
      <motion.div animate={{ x: [0, -70, 0], y: [0, 100, 0] }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }} className="absolute top-1/4 -right-20 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl" />
      <motion.div animate={{ x: [0, 50, 0], y: [0, -80, 0] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl" />
      <motion.div animate={{ x: [0, -30, 0], y: [0, 60, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} className="absolute top-1/2 left-10 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl" />
    </div>
  );
}
