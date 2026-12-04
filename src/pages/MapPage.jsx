import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameContext } from '../contexts/GameContext';
import { worlds } from '../data/gameData';
import { Star, CheckCircle, Lock, MapPin, ChevronRight, LayoutGrid, Map as MapIcon, Sparkles } from 'lucide-react';
import { GameButton, StarDisplay, ProgressBar } from '../components/ui/GameUI';
import { playClickSound, playFanfareSound } from '../utils/soundEffects';

export default function MapPage() {
  const navigate = useNavigate();
  const { getWorldProgress, getCompletedCount, progress } = useGameContext();
  const [selectedWorld, setSelectedWorld] = useState(null);
  const [showFinalDoor, setShowFinalDoor] = useState(false);
  const [mobileView, setMobileView] = useState('map'); // 'map' or 'list'
  const completedCount = getCompletedCount();

  const mapPositions = [
    { top: '14%', left: '6%' },
    { top: '34%', left: '24%' },
    { top: '62%', left: '14%' },
    { top: '58%', left: '42%' },
    { top: '18%', left: '54%' },
    { top: '58%', left: '70%' },
    { top: '16%', left: '84%' },
  ];

  const stars = useMemo(() =>
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2.5 + 1,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 2,
    })), []
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1628] via-[#173D72] to-[#0f2850] pt-16 sm:pt-20 relative overflow-x-hidden">
      {/* Background stars */}
      {stars.map(s => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
          animate={{ opacity: [0.15, 0.9, 0.15] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity }}
        />
      ))}

      {/* Floating clouds */}
      {[1, 2].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/5 pointer-events-none"
          style={{ width: `${120 + i * 80}px`, height: `${45 + i * 20}px`, top: `${15 + i * 25}%` }}
          animate={{ x: [-120, 1400] }}
          transition={{ duration: 35 + i * 15, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 pb-20">
        {/* Title & Progress Bar */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center pt-4 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 bg-white/10 rounded-full px-3.5 py-1 text-xs text-[#F5C94A] font-medium mb-2 border border-white/10">
            <Sparkles size={13} /> Seven Quests • Seven Crystals • The Final Door
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">
            🗺️ Sophia’s Quest Map
          </h1>
          <p className="text-white/70 text-xs sm:text-base max-w-md mx-auto">
            Choose a level, meet the teacher, and earn all 7 crystals to unlock the Final Door!
          </p>

          <div className="mt-4 max-w-xs sm:max-w-sm mx-auto bg-white/5 p-3 rounded-2xl border border-white/10">
            <ProgressBar value={completedCount} max={7} color="#F5C94A" label={`${completedCount} of 7 Crystals Collected`} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5 justify-center">
            <button
              onClick={() => { playClickSound(); navigate('/wrapup'); }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#F5C94A] text-xs sm:text-sm font-bold border border-[#F5C94A]/30 transition-all cursor-pointer"
            >
              📖 Book Summary & Wrap-Up
            </button>
            <button
              onClick={() => {
                if (completedCount >= 7) playFanfareSound();
                else playClickSound();
                setShowFinalDoor(true);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                completedCount >= 7
                  ? 'bg-gradient-to-r from-[#F5C94A] to-[#54C6A3] text-[#050811] shadow-lg shadow-[#F5C94A]/30 animate-pulse'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              🚪 The Final Door ({completedCount}/7)
            </button>
          </div>

          {/* Mobile View Toggle */}
          <div className="flex md:hidden justify-center mt-4">
            <div className="inline-flex bg-white/10 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => { playClickSound(); setMobileView('map'); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mobileView === 'map' ? 'bg-[#F5C94A] text-[#173D72] shadow-sm' : 'text-white/70 hover:text-white'
                }`}
              >
                <MapIcon size={14} /> Map Trail
              </button>
              <button
                onClick={() => { playClickSound(); setMobileView('list'); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mobileView === 'list' ? 'bg-[#F5C94A] text-[#173D72] shadow-sm' : 'text-white/70 hover:text-white'
                }`}
              >
                <LayoutGrid size={14} /> Mission Cards
              </button>
            </div>
          </div>
        </motion.div>

        {/* ══════════════ DESKTOP INTERACTIVE MAP (md and up) ══════════════ */}
        <div className="hidden md:block relative w-full rounded-3xl bg-white/[0.03] border border-white/10 p-4" style={{ height: '540px' }}>
          <svg viewBox="0 0 1000 540" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <path
              d="M 105 120 Q 195 170 285 230 Q 230 320 185 380 Q 320 400 465 360 Q 530 240 585 145 Q 670 260 745 360 Q 820 250 885 135"
              stroke="rgba(245,201,74,0.4)"
              strokeWidth="4"
              strokeDasharray="12 10"
              fill="none"
            />
          </svg>

          {worlds.map((world, idx) => {
            const wp = getWorldProgress(world.id);
            const pos = mapPositions[idx];
            const isComingSoon = false;
            return (
              <motion.div
                key={world.id}
                className="absolute cursor-pointer group"
                style={{ top: pos.top, left: pos.left }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.12, type: 'spring' }}
                onClick={() => { playClickSound(); setSelectedWorld(world); }}
              >
                {!wp.completed && !isComingSoon && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2"
                    style={{ borderColor: world.color, margin: '-8px' }}
                    animate={{ scale: [1, 1.35, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-24 h-24 rounded-full flex items-center justify-center text-4xl shadow-2xl border-4 transition-all"
                  style={{
                    backgroundColor: isComingSoon ? '#374151' : world.color + '25',
                    borderColor: isComingSoon ? '#6b7280' : world.color,
                    boxShadow: `0 0 25px ${isComingSoon ? 'transparent' : world.color}55`,
                  }}
                >
                  <span className={isComingSoon ? 'grayscale opacity-60' : ''}>{world.icon}</span>
                  {wp.completed && (
                    <div className="absolute -top-1 -right-1 w-8 h-8 bg-[#54C6A3] rounded-full flex items-center justify-center border-2 border-[#0a1628] shadow-md">
                      <CheckCircle size={18} className="text-white" />
                    </div>
                  )}
                  {isComingSoon && (
                    <div className="absolute -top-1 -right-1 w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center border-2 border-[#0a1628]">
                      <Lock size={14} className="text-white" />
                    </div>
                  )}
                </motion.div>
                <div className="text-center mt-2 w-32 -ml-4">
                  <p className="text-white text-sm font-bold leading-tight group-hover:text-[#F5C94A] transition-colors">{world.name}</p>
                  <p className="text-white/60 text-xs mt-0.5">{world.subject}</p>
                  {wp.completed && (
                    <div className="flex justify-center mt-1">
                      <StarDisplay count={wp.stars} size="sm" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ══════════════ MOBILE INTERACTIVE MAP TRAIL (view === 'map') ══════════════ */}
        {mobileView === 'map' && (
          <div className="md:hidden relative my-4 px-2">
            {/* Winding trail line */}
            <div className="absolute left-[36px] top-6 bottom-6 w-1 bg-gradient-to-b from-[#FF9478] via-[#54C6A3] to-[#F5C94A] opacity-40 rounded-full" />

            <div className="space-y-6 relative z-10">
              {worlds.map((world, idx) => {
                const wp = getWorldProgress(world.id);
                const isComingSoon = false;
                return (
                  <motion.div
                    key={world.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    onClick={() => { playClickSound(); setSelectedWorld(world); }}
                    className="flex items-center gap-4 cursor-pointer active:scale-[0.98] transition-transform"
                  >
                    {/* Circle Node */}
                    <div className="relative flex-shrink-0">
                      {!wp.completed && !isComingSoon && (
                        <motion.div
                          className="absolute inset-0 rounded-full border-2"
                          style={{ borderColor: world.color, margin: '-5px' }}
                          animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                      <div
                        className="w-[68px] h-[68px] rounded-full flex items-center justify-center text-3xl shadow-xl border-3 transition-all"
                        style={{
                          backgroundColor: isComingSoon ? '#262d3d' : world.color + '30',
                          borderColor: isComingSoon ? '#6b7280' : world.color,
                        }}
                      >
                        <span className={isComingSoon ? 'grayscale opacity-50' : ''}>{world.icon}</span>
                        {wp.completed && (
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#54C6A3] rounded-full flex items-center justify-center border-2 border-[#0a1628]">
                            <CheckCircle size={14} className="text-white" />
                          </div>
                        )}
                        {isComingSoon && (
                          <div className="absolute -top-1 -right-1 w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center border-2 border-[#0a1628]">
                            <Lock size={12} className="text-white" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Info */}
                    <div className="flex-1 min-w-0 bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 shadow-md">
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <p className="text-white font-bold text-sm leading-tight">{world.name}</p>
                          <p className="text-[#F5C94A] text-xs font-medium mt-0.5">{world.subject}</p>
                        </div>
                        <ChevronRight size={18} className="text-white/40 flex-shrink-0 mt-0.5" />
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                        {wp.completed ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[#54C6A3] text-xs font-semibold">Done</span>
                            <StarDisplay count={wp.stars} size="sm" />
                          </div>
                        ) : isComingSoon ? (
                          <span className="text-[11px] bg-gray-600/60 text-gray-300 px-2 py-0.5 rounded-full font-medium">Coming Soon</span>
                        ) : (
                          <span className="text-[11px] text-[#54C6A3] font-semibold flex items-center gap-1">🚀 Ready to play</span>
                        )}
                        <span className="text-[11px] text-white/50">Tap to view</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══════════════ MOBILE CARDS LIST VIEW (view === 'list') ══════════════ */}
        {mobileView === 'list' && (
          <div className="md:hidden space-y-3.5 mt-4">
            {worlds.map((world, idx) => {
              const wp = getWorldProgress(world.id);
              const isComingSoon = false;
              return (
                <motion.div
                  key={world.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  onClick={() => { playClickSound(); setSelectedWorld(world); }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 flex items-center gap-3.5 cursor-pointer active:scale-[0.98] transition-transform shadow-lg"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md"
                    style={{
                      backgroundColor: isComingSoon ? '#374151' : world.color + '33',
                      border: `2px solid ${isComingSoon ? '#6b7280' : world.color}`,
                    }}
                  >
                    {world.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-sm leading-tight">{world.name}</p>
                    <p className="text-white/60 text-xs mt-0.5">{world.subject} — {world.topic}</p>
                    {wp.completed && (
                      <div className="mt-1 flex items-center gap-2">
                        <StarDisplay count={wp.stars} size="sm" />
                      </div>
                    )}
                    {isComingSoon && <span className="inline-block text-[10px] bg-gray-600 text-white/80 px-2 py-0.5 rounded-full mt-1">Coming Soon</span>}
                  </div>
                  <ChevronRight size={18} className="text-white/40 flex-shrink-0" />
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ══════════════ WORLD DETAIL MODAL (Fully Mobile-Friendly) ══════════════ */}
        <AnimatePresence>
          {selectedWorld && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
              onClick={() => setSelectedWorld(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 25 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 25 }}
                onClick={e => e.stopPropagation()}
                className="bg-gradient-to-br from-[#173D72] to-[#0a1c36] rounded-3xl p-5 sm:p-7 max-w-sm sm:max-w-md w-full border border-white/20 shadow-2xl max-h-[88vh] overflow-y-auto"
              >
                <div className="text-center">
                  <motion.div
                    className="text-5xl sm:text-6xl mb-3"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {selectedWorld.icon}
                  </motion.div>
                  <h2 className="text-xl sm:text-2xl font-black text-white mb-1">{selectedWorld.name}</h2>
                  <p className="text-[#F5C94A] text-xs sm:text-sm font-semibold">{selectedWorld.subject} — {selectedWorld.topic}</p>
                  <p className="text-white/70 text-xs sm:text-sm mt-3 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/10">
                    {selectedWorld.description}
                  </p>

                  {(() => {
                    const wp = getWorldProgress(selectedWorld.id);
                    const isComingSoon = false;
                    return (
                      <div className="mt-5 space-y-3">
                        {wp.completed && (
                          <div className="flex flex-col items-center gap-1.5 bg-[#54C6A3]/15 p-2.5 rounded-xl border border-[#54C6A3]/30">
                            <span className="text-[#54C6A3] font-bold text-xs sm:text-sm flex items-center gap-1">
                              <CheckCircle size={15} /> Mission Completed!
                            </span>
                            <StarDisplay count={wp.stars} size="md" />
                          </div>
                        )}
                        {isComingSoon ? (
                          <div className="bg-gray-800/60 rounded-xl p-3.5 border border-gray-700">
                            <Lock size={20} className="text-gray-400 mx-auto mb-1.5" />
                            <p className="text-gray-300 text-xs sm:text-sm font-medium">This world is being prepared for your next adventure.</p>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-2">
                            <GameButton
                              variant="primary"
                              size="lg"
                              className="w-full text-sm sm:text-base"
                              onClick={() => { setSelectedWorld(null); navigate(`/world/${selectedWorld.id}`); }}
                            >
                              {wp.completed ? '🔄 Replay Mission' : '🚀 Enter World'}
                            </GameButton>
                            <motion.button
                              className="w-full py-3 rounded-xl font-black text-white text-sm"
                              style={{
                                background: `linear-gradient(135deg, ${selectedWorld.color || '#9B59B6'}, ${selectedWorld.color || '#6C3483'}99)`,
                                border: `1px solid ${selectedWorld.color || '#9B59B6'}66`,
                                boxShadow: `0 0 15px ${selectedWorld.color || '#9B59B6'}44`,
                              }}
                              whileHover={{ scale: 1.02, boxShadow: `0 0 25px ${selectedWorld.color || '#9B59B6'}88` }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => { setSelectedWorld(null); navigate(`/battle/${selectedWorld.id}`); }}
                            >
                              ⚔️ Boss Battle!
                            </motion.button>
                            {/* 3D Quest button — only World 1 available now */}
                            <motion.button
                              className="w-full py-3 rounded-xl font-black text-black text-sm"
                              style={{
                                background: 'linear-gradient(135deg, #F5C94A, #e5a800)',
                                boxShadow: '0 0 20px #F5C94A66',
                              }}
                              whileHover={{ scale: 1.02, boxShadow: '0 0 30px #F5C94A99' }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => { setSelectedWorld(null); navigate(`/game/${selectedWorld.id}`); }}
                              animate={{ boxShadow: ['0 0 10px #F5C94A33', '0 0 25px #F5C94A88', '0 0 10px #F5C94A33'] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              🎮 3D Quest!
                            </motion.button>
                          </div>
                        )}
                        <button
                          onClick={() => setSelectedWorld(null)}
                          className="w-full py-2 text-white/60 hover:text-white text-xs sm:text-sm transition-colors cursor-pointer"
                        >
                          Close Window
                        </button>
                      </div>
                    );
                  })()}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ══════════════ BOTTOM STATS BAR (Responsive Grid) ══════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 sm:mt-8 bg-white/5 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 text-center shadow-lg"
        >
          <div className="p-2 rounded-xl bg-white/5">
            <div className="text-2xl sm:text-3xl font-black text-[#F5C94A]">{completedCount}/7</div>
            <div className="text-white/60 text-xs mt-0.5">Crystals Earned</div>
          </div>
          <div className="p-2 rounded-xl bg-white/5">
            <div className="text-2xl sm:text-3xl font-black text-[#FF9478]">⭐ {progress.totalStars}</div>
            <div className="text-white/60 text-xs mt-0.5">Stars Earned</div>
          </div>
          <div className="p-2 rounded-xl bg-white/5">
            <div className="text-2xl sm:text-3xl font-black text-[#54C6A3]">{progress.badges.length}</div>
            <div className="text-white/60 text-xs mt-0.5">Badges</div>
          </div>
          <div className="p-2 rounded-xl bg-white/5">
            <div className="text-2xl sm:text-3xl font-black text-white">{progress.discoveries.length}</div>
            <div className="text-white/60 text-xs mt-0.5">Discoveries</div>
          </div>
        </motion.div>

        {/* ══════════════ THE FINAL DOOR MODAL ══════════════ */}
        <AnimatePresence>
          {showFinalDoor && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setShowFinalDoor(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-gradient-to-b from-[#0f172a] to-[#050811] border-2 border-[#F5C94A] rounded-3xl p-6 max-w-md w-full text-center shadow-2xl"
              >
                <div className="text-6xl mb-3">{completedCount >= 7 ? '🚪✨' : '🚪🔒'}</div>
                <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
                  {completedCount >= 7 ? 'EXIT — The Final Door Opens!' : 'The Final Door'}
                </h2>
                <p className="text-white/75 text-xs sm:text-sm leading-relaxed mb-5">
                  {completedCount >= 7
                    ? 'Sophia placed all 7 crystals into the slots with the glowing Épée de la Prononciation! The archway flashes brilliant white — EXIT! She returns to her bedroom, puts down her VR headset, and excitedly opens her books to study.'
                    : `Collect all 7 crystals from Physics, Chemistry, Calculus, Economics, ICT, Mechanics, and French to unlock The Final Door and send Sophia home! (${completedCount}/7 earned)`}
                </p>

                {/* 7 Crystal Slots */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 mb-6">
                  {worlds.map((w) => {
                    const done = getWorldProgress(w.id).completed;
                    return (
                      <div
                        key={w.id}
                        onClick={() => {
                          setShowFinalDoor(false);
                          navigate(`/game/${w.id}`);
                        }}
                        className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                          done
                            ? 'bg-emerald-950/60 border-emerald-400 text-white'
                            : 'bg-white/5 border-white/15 text-white/50 hover:border-[#F5C94A]/50'
                        }`}
                      >
                        <div className="text-2xl mb-0.5">{done ? w.icon : '💎'}</div>
                        <div className="text-[11px] font-bold truncate">{w.subject}</div>
                        <div className="text-[10px]" style={{ color: done ? '#34d399' : '#94a3b8' }}>
                          {done ? '✓ Placed' : 'Tap to Play'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  {completedCount >= 7 && (
                    <button
                      onClick={() => {
                        setShowFinalDoor(false);
                        navigate('/rewards');
                      }}
                      className="flex-1 py-3 rounded-xl font-black text-black bg-[#F5C94A] cursor-pointer"
                    >
                      🏆 Get Certificate
                    </button>
                  )}
                  <button
                    onClick={() => setShowFinalDoor(false)}
                    className="flex-1 py-3 rounded-xl font-bold text-white bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
