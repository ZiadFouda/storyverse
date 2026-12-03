import { useParams, useNavigate } from 'react-router-dom';
import SubjectQuest3D from './game/SubjectQuest3D';
import { QUEST_CONFIGS } from './game/questData';

export default function GamePage() {
  const { worldId } = useParams();
  const navigate = useNavigate();
  const id = Number(worldId);

  if (!QUEST_CONFIGS[id]) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <div className="text-6xl mb-4">❓</div>
          <h2 className="text-2xl font-bold mb-4">Quest not found!</h2>
          <button onClick={() => navigate('/map')} className="px-6 py-3 bg-blue-600 rounded-xl font-bold cursor-pointer">
            🗺️ Back to Map
          </button>
        </div>
      </div>
    );
  }

  return <SubjectQuest3D key={id} worldId={id} />;
}
