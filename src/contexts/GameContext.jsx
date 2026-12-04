import { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext(null);

const DEFAULT_PROGRESS = {
  worlds: {
    1: { completed: false, stars: 0, score: 0, unlocked: true },
    2: { completed: false, stars: 0, score: 0, unlocked: true },
    3: { completed: false, stars: 0, score: 0, unlocked: true },
    4: { completed: false, stars: 0, score: 0, unlocked: true },
    5: { completed: false, stars: 0, score: 0, unlocked: true },
    6: { completed: false, stars: 0, score: 0, unlocked: true },
    7: { completed: false, stars: 0, score: 0, unlocked: true },
  },
  totalStars: 0,
  badges: [],
  discoveries: [],
  vocabulary: [],
  currentWorld: null,
  adventureStarted: false,
  battleWins: [],
};

const STORAGE_KEY = 'storyverse_progress';

export function GameProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          worlds: { ...DEFAULT_PROGRESS.worlds, ...(parsed.worlds || {}) },
        };
      }
    } catch (e) {
      console.warn('Failed to load progress:', e);
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to save progress:', e);
    }
  }, [progress]);

  const completeWorld = (worldId, stars, score) => {
    setProgress(prev => {
      const existingStars = prev.worlds[worldId]?.stars || 0;
      const newStars = Math.max(existingStars, stars);
      const starDiff = newStars - existingStars;
      return {
        ...prev,
        worlds: {
          ...prev.worlds,
          [worldId]: { completed: true, stars: newStars, score: Math.max(prev.worlds[worldId]?.score || 0, score), unlocked: true },
        },
        totalStars: prev.totalStars + starDiff,
      };
    });
  };

  const addBadge = (badge) => {
    setProgress(prev => {
      if (prev.badges.find(b => b.id === badge.id)) return prev;
      return { ...prev, badges: [...prev.badges, badge] };
    });
  };

  const addDiscovery = (fact) => {
    setProgress(prev => {
      if (prev.discoveries.includes(fact)) return prev;
      return { ...prev, discoveries: [...prev.discoveries, fact] };
    });
  };

  const addVocabulary = (term) => {
    setProgress(prev => {
      if (prev.vocabulary.find(v => v.term === term.term)) return prev;
      return { ...prev, vocabulary: [...prev.vocabulary, term] };
    });
  };

  const setCurrentWorld = (worldId) => {
    setProgress(prev => ({ ...prev, currentWorld: worldId }));
  };

  const startAdventure = () => {
    setProgress(prev => ({ ...prev, adventureStarted: true }));
  };

  const getWorldProgress = (worldId) => {
    return progress.worlds[worldId] || { completed: false, stars: 0, score: 0, unlocked: false };
  };

  const getCompletedCount = () => {
    return Object.values(progress.worlds).filter(w => w.completed).length;
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    localStorage.removeItem(STORAGE_KEY);
  };

  const addBattleWin = (worldId) => {
    setProgress(prev => {
      if (prev.battleWins && prev.battleWins.includes(worldId)) return prev;
      return { ...prev, battleWins: [...(prev.battleWins || []), worldId], totalStars: prev.totalStars + 2 };
    });
  };

  return (
    <GameContext.Provider value={{
      progress,
      completeWorld,
      addBadge,
      addDiscovery,
      addVocabulary,
      setCurrentWorld,
      startAdventure,
      getWorldProgress,
      getCompletedCount,
      resetProgress,
      addBattleWin,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
}

export default GameContext;
