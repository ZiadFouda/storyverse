import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PhysicsGame from './game/PhysicsGame';

// Game world router
const GAMES = {
  '1': PhysicsGame,
};

const WORLD_INFO = {
  '1': { name: 'Physics Quest', subtitle: "Sophia's VR Adventure", color: '#54C6A3', emoji: '⚡', status: 'available' },
  '2': { name: 'Chemistry Quest', subtitle: 'Baron Void\'s Lab', color: '#9B59B6', emoji: '⚗️', status: 'coming' },
  '3': { name: 'Calculus Quest', subtitle: 'Slope Specter\'s Heights', color: '#1ABC9C', emoji: '📐', status: 'coming' },
  '4': { name: 'Economics Quest', subtitle: 'Inflation Ivan\'s Market', color: '#F39C12', emoji: '💰', status: 'coming' },
  '5': { name: 'Mechanics Quest', subtitle: 'The Gear Golem\'s Workshop', color: '#54C6A3', emoji: '⚙️', status: 'coming' },
};

export default function GamePage() {
  const { worldId } = useParams();
  const navigate = useNavigate();
  const GameComponent = GAMES[worldId];
  const info = WORLD_INFO[worldId];

  // Coming soon worlds
  if (info && info.status === 'coming') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4"
        style={{ background: 'radial-gradient(ellipse at center, #0a1628 0%, #000 100%)' }}>
        <motion.div className="text-center max-w-md"
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="text-7xl mb-4">{info.emoji}</div>
          <div className="inline-block px-3 py-1 rounded-full text-xs font-black mb-4 animate-pulse"
            style={{ background: `${info.color}33`, border: `2px solid ${info.color}`, color: info.color }}>
            🔮 COMING SOON
          </div>
          <h1 className="text-4xl font-black text-white mb-2">{info.name}</h1>
          <p className="text-white/60 mb-6">{info.subtitle} — 3D quest is in development!</p>
          <motion.button onClick={() => navigate('/map')}
            className="px-6 py-3 rounded-xl font-bold text-white"
            style={{ background: info.color, color: '#000' }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            🗺️ Back to Map
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (!GameComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <div className="text-6xl mb-4">❓</div>
          <h2 className="text-2xl font-bold mb-4">Quest not found!</h2>
          <button onClick={() => navigate('/map')} className="px-6 py-3 bg-blue-600 rounded-xl font-bold">
            🗺️ Back to Map
          </button>
        </div>
      </div>
    );
  }

  return <GameComponent />;
}
