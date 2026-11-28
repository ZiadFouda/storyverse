import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// ═══════════════════════════════════════════════════════════════════════════
// BATTLE 5 — MECHANICS: The Gear Golem (COMING SOON)
// ═══════════════════════════════════════════════════════════════════════════

export default function Battle5() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at top, #0a1a0a 0%, #050d05 50%, #000 100%)' }}>
      {/* Animated gears */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div key={i} className="absolute text-6xl opacity-10 select-none"
            style={{ left: `${10 + i * 12}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ rotate: i % 2 === 0 ? [0, 360] : [0, -360] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'linear' }}>
            ⚙️
          </motion.div>
        ))}
      </div>

      <motion.div className="text-center px-6 max-w-lg relative z-10"
        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        {/* Boss preview */}
        <motion.div className="text-9xl mb-6"
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}>
          🤖
        </motion.div>
        <div className="inline-block px-4 py-1 rounded-full text-sm font-black mb-4 animate-pulse"
          style={{ background: '#54C6A333', border: '2px solid #54C6A3', color: '#54C6A3' }}>
          ⚙️ COMING SOON
        </div>
        <h1 className="text-3xl sm:text-5xl font-black mb-2" style={{ color: '#54C6A3', textShadow: '0 0 30px #54C6A388' }}>
          The Gear Golem
        </h1>
        <p className="text-green-300 text-lg mb-4 italic font-bold">The Broken Machine</p>
        <div className="p-5 rounded-2xl mb-6 text-left"
          style={{ background: 'rgba(84,198,163,0.1)', border: '2px solid rgba(84,198,163,0.3)' }}>
          <p className="text-white mb-3 font-semibold">🔮 Coming in the next update:</p>
          <ul className="text-green-200 space-y-2 text-sm">
            <li>⚙️ Fight the Gear Golem using Mechanics formulas</li>
            <li>🔧 Gear ratio puzzles to damage his armor</li>
            <li>🏭 Workshop battlefield with moving machines</li>
            <li>🏆 Earn the "Master Mechanic" badge</li>
          </ul>
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          <motion.button onClick={() => navigate('/world/5')}
            className="px-6 py-3 rounded-xl font-bold text-white"
            style={{ background: '#54C6A3', color: '#000' }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            🏭 Visit Workshop
          </motion.button>
          <motion.button onClick={() => navigate('/map')}
            className="px-6 py-3 rounded-xl font-bold text-white"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)' }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            🗺️ Back to Map
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
