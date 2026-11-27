import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Battle1 from './battles/Battle1';
import Battle2 from './battles/Battle2';
import Battle3 from './battles/Battle3';
import Battle4 from './battles/Battle4';
import Battle5 from './battles/Battle5';

const BATTLES = {
  '1': Battle1,
  '2': Battle2,
  '3': Battle3,
  '4': Battle4,
  '5': Battle5,
};

const WORLD_INFO = {
  '1': { name: 'Chemistry', subtitle: 'vs Baron Void', color: '#9B59B6', emoji: '⚗️' },
  '2': { name: 'Physics', subtitle: 'vs Lord Friction', color: '#E74C3C', emoji: '⚡' },
  '3': { name: 'Calculus', subtitle: 'vs Slope Specter', color: '#1ABC9C', emoji: '📐' },
  '4': { name: 'Economics', subtitle: 'vs Inflation Ivan', color: '#F39C12', emoji: '💰' },
  '5': { name: 'Mechanics', subtitle: 'The Gear Golem', color: '#54C6A3', emoji: '⚙️' },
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
          <h2 className="text-2xl font-bold mb-4">Battle not found!</h2>
          <button onClick={() => navigate('/map')} className="px-6 py-3 bg-blue-600 rounded-xl font-bold">
            🗺️ Back to Map
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Back button overlay */}
      <motion.button
        onClick={() => navigate(-1)}
        className="fixed top-4 left-4 z-50 px-3 py-2 rounded-xl text-white text-sm font-bold"
        style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        ← Back
      </motion.button>

      {/* World badge top right */}
      {worldInfo && (
        <motion.div
          className="fixed top-4 right-4 z-50 px-3 py-2 rounded-xl text-white text-xs font-bold"
          style={{ background: `${worldInfo.color}33`, border: `1px solid ${worldInfo.color}66`, backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {worldInfo.emoji} {worldInfo.name} Battle
        </motion.div>
      )}

      <BattleComponent />
    </div>
  );
}
