import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameContext } from '../contexts/GameContext';
import { worlds } from '../data/gameData';
import { ProgressBar, StarDisplay } from '../components/ui/GameUI';
import { playClickSound } from '../utils/soundEffects';

const TABS = [
  { id: 'discoveries', label: '🔬 Discoveries', countKey: 'discoveries' },
  { id: 'vocabulary', label: '📖 Vocabulary', countKey: 'vocabulary' },
  { id: 'missions', label: '🗺️ Missions', countKey: null },
  { id: 'overview', label: '📊 Progress', countKey: null },
];

export default function JournalPage() {
  const { progress, getWorldProgress, getCompletedCount } = useGameContext();
  const [activeTab, setActiveTab] = useState('discoveries');
  const completedCount = getCompletedCount();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1628] via-[#173D72] to-[#0f2850] pt-16 sm:pt-20 relative px-3 sm:px-6">
      <div className="max-w-4xl mx-auto pb-20">
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} className="text-center py-6 sm:py-8">
          <h1 className="text-3xl sm:text-4xl md:text-3xl sm:text-5xl font-black text-white mb-2">
            📓 Explorer's Journal
          </h1>
          <p className="text-white/70 text-xs sm:text-base max-w-md mx-auto">
            Your personal science notebook — discoveries, vocabulary, and mission milestones!
          </p>
        </motion.div>

        {/* Responsive Horizontal Tabs */}
        <div className="flex gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 scrollbar-none -mx-2 px-2">
          {TABS.map(tab => {
            const count = tab.countKey ? progress[tab.countKey]?.length : null;
            return (
              <button
                key={tab.id}
                onClick={() => { playClickSound(); setActiveTab(tab.id); }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#F5C94A] text-[#173D72] shadow-md shadow-[#F5C94A]/25'
                    : 'bg-white/10 text-white/70 hover:bg-white/15 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                {count !== null && count > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                    activeTab === tab.id ? 'bg-[#173D72] text-[#F5C94A]' : 'bg-white/20 text-white'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* ══════ DISCOVERIES TAB ══════ */}
          {activeTab === 'discoveries' && (
            <motion.div key="disc" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {progress.discoveries.length === 0 ? (
                <div className="text-center py-14 px-4 bg-white/5 rounded-3xl border border-white/10">
                  <p className="text-5xl sm:text-6xl mb-3">🔬</p>
                  <p className="text-white text-base sm:text-lg font-bold">No discoveries yet!</p>
                  <p className="text-white/60 text-xs sm:text-sm mt-1 max-w-xs mx-auto">
                    Complete missions in the Atomic Energy Kingdom, Force Islands, or Geometry Heights to unlock facts!
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 sm:space-y-3">
                  {progress.discoveries.map((fact, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/10 flex items-start gap-3 shadow-md"
                    >
                      <span className="text-[#F5C94A] text-lg sm:text-xl flex-shrink-0 mt-0.5">💡</span>
                      <p className="text-white/90 text-xs sm:text-sm leading-relaxed">{fact}</p>
                    </motion.div>
                  ))}
                  <p className="text-white/50 text-xs text-center mt-4">
                    ✨ {progress.discoveries.length} discovery fact{progress.discoveries.length !== 1 && 's'} collected
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {/* ══════ VOCABULARY TAB ══════ */}
          {activeTab === 'vocabulary' && (
            <motion.div key="vocab" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {progress.vocabulary.length === 0 ? (
                <div className="text-center py-14 px-4 bg-white/5 rounded-3xl border border-white/10">
                  <p className="text-5xl sm:text-6xl mb-3">📖</p>
                  <p className="text-white text-base sm:text-lg font-bold">No vocabulary collected yet!</p>
                  <p className="text-white/60 text-xs sm:text-sm mt-1 max-w-xs mx-auto">
                    Play through worlds to build your Grade 6 science & math glossary.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {progress.vocabulary.map((v, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-md"
                    >
                      <h3 className="text-[#F5C94A] font-bold text-sm sm:text-base mb-1">{v.term}</h3>
                      <p className="text-white/80 text-xs sm:text-sm leading-relaxed">{v.definition}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ══════ MISSIONS TAB ══════ */}
          {activeTab === 'missions' && (
            <motion.div key="missions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="space-y-3">
                {worlds.map((world, i) => {
                  const wp = getWorldProgress(world.id);
                  return (
                    <motion.div
                      key={world.id}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/10 flex items-center gap-3 sm:gap-4 shadow-md"
                    >
                      <div
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0"
                        style={{ backgroundColor: world.color + '25', border: `2px solid ${world.color}` }}
                      >
                        {world.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-bold text-xs sm:text-base leading-tight truncate">{world.name}</p>
                        <p className="text-white/60 text-[11px] sm:text-xs">{world.subject}</p>
                        {wp.completed && (
                          <div className="mt-1 flex items-center gap-1.5">
                            <StarDisplay count={wp.stars} size="sm" />
                          </div>
                        )}
                      </div>
                      <div className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold flex-shrink-0 ${
                        wp.completed
                          ? 'bg-[#54C6A3]/25 text-[#54C6A3] border border-[#54C6A3]/30'
                          : world.id === 5
                          ? 'bg-gray-700/60 text-gray-300'
                          : 'bg-white/10 text-white/50'
                      }`}>
                        {wp.completed ? '✅ Done' : world.id === 5 ? '🔒 Coming Soon' : '⏳ Ready'}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ══════ OVERVIEW TAB ══════ */}
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/10 shadow-lg">
                <h3 className="text-base sm:text-lg font-black text-white mb-4">Adventure Progress</h3>
                <ProgressBar value={completedCount} max={4} color="#F5C94A" label="Worlds Completed (of 4 playable)" />
                <div className="mt-4">
                  <ProgressBar value={progress.totalStars} max={12} color="#54C6A3" label="Stars Collected (out of 12)" />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white/10 rounded-2xl p-3.5 sm:p-4 text-center border border-white/10 shadow-md">
                  <p className="text-2xl sm:text-3xl font-black text-[#F5C94A]">{completedCount}/4</p>
                  <p className="text-white/60 text-[11px] sm:text-xs mt-0.5">Worlds Explored</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3.5 sm:p-4 text-center border border-white/10 shadow-md">
                  <p className="text-2xl sm:text-3xl font-black text-[#FF9478]">⭐ {progress.totalStars}</p>
                  <p className="text-white/60 text-[11px] sm:text-xs mt-0.5">Total Stars</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3.5 sm:p-4 text-center border border-white/10 shadow-md">
                  <p className="text-2xl sm:text-3xl font-black text-[#54C6A3]">{progress.badges.length}</p>
                  <p className="text-white/60 text-[11px] sm:text-xs mt-0.5">Badges Earned</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3.5 sm:p-4 text-center border border-white/10 shadow-md">
                  <p className="text-2xl sm:text-3xl font-black text-white">{progress.discoveries.length}</p>
                  <p className="text-white/60 text-[11px] sm:text-xs mt-0.5">Discoveries</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
