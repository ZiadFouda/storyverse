import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Battle1 from './battles/Battle1';
import Battle2 from './battles/Battle2';
import Battle3 from './battles/Battle3';
import Battle4 from './battles/Battle4';
import Battle5 from './battles/Battle5';
import Battle6 from './battles/Battle6';
import Battle7 from './battles/Battle7';

const BATTLES = {
  '1': Battle1,
  '2': Battle2,
  '3': Battle3,
  '4': Battle4,
  '5': Battle5,
  '6': Battle6,
  '7': Battle7,
};

const WORLD_INFO = {
  '1': { name: 'Physics', subtitle: 'Miss Sheeren • Block Guardian', color: '#38BDF8', emoji: '⚡' },
  '2': { name: 'Chemistry', subtitle: 'Mr. Mahmoud • Reactor Glitch', color: '#A855F7', emoji: '⚛️' },
  '3': { name: 'Calculus', subtitle: 'Mr. Mohamed El Helw • Curve Guardian', color: '#10B981', emoji: '📐' },
  '4': { name: 'Economics', subtitle: 'Ms. Mariam • Market Rush', color: '#F59E0B', emoji: '🍓' },
  '5': { name: 'ICT', subtitle: 'Mr. Mohamed Sobhy • Signal Jam', color: '#06B6D4', emoji: '🌐' },
  '6': { name: 'Mechanics', subtitle: 'Mr. Ramy • Sliding Box Trial', color: '#EC4899', emoji: '🧱' },
  '7': { name: 'French', subtitle: 'Madame Rasha • Hotel Trial', color: '#6366F1', emoji: '🏨' },
};

export default function BattlePage() {
  const { worldId } = useParams();
  const navigate = useNavigate();
  const BattleComponent = BATTLES[worldId];
  const worldInfo = WORLD_INFO[worldId];

  if (!BattleComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <div className="text-6xl mb-4">❓</div>
          <h2 className="text-2xl font-bold mb-4">Challenge not found!</h2>
          <button onClick={() => navigate('/map')} className="px-6 py-3 bg-blue-600 rounded-xl font-bold cursor-pointer">
            🗺️ Back to Map
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <motion.button
        onClick={() => navigate(-1)}
        className="fixed top-20 left-4 z-50 px-3 py-2 rounded-xl text-white text-sm font-bold cursor-pointer"
        style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back
      </motion.button>

      {worldInfo && (
        <motion.div
          className="fixed top-20 right-4 z-50 px-3 py-2 rounded-xl text-white text-xs font-bold"
          style={{ background: `${worldInfo.color}33`, border: `1px solid ${worldInfo.color}66`, backdropFilter: 'blur(8px)' }}
        >
          {worldInfo.emoji} {worldInfo.name} Challenge
        </motion.div>
      )}

      <BattleComponent />
    </div>
  );
}
