import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameContext } from '../contexts/GameContext';
import { worlds } from '../data/gameData';
import { StarDisplay, ProgressBar } from '../components/ui/GameUI';
import { Printer } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

function CertificatePreview({ totalStars, completedCount, badges }) {
  const [studentName, setStudentName] = useState('Sophia’s Companion');

  const safeName = (studentName || 'Young Explorer').replace(/[<>&"']/g, '');

  const handlePrint = () => {
    playClickSound();
    const starStr = '<span>⭐</span><span>' + totalStars + '</span>';
    const badgeStr = badges.map(b => '<span style="font-size:26px;margin:0 6px;">' + (b.icon || b.emoji || '💎') + '</span>').join('');
    const html = '<!DOCTYPE html><html><head><title>STORYVERSE Explorer Certificate</title>' +
      '<style>' +
      'body{font-family:Georgia,serif;margin:0;padding:20px;display:flex;justify-content:center;background:#f5f5f0}' +
      '.cert{border:8px double #F5C94A;padding:40px 30px;max-width:680px;width:100%;text-align:center;background:linear-gradient(135deg,#fefdf5 0%,#fff8e7 100%)}' +
      '.cert h1{color:#173D72;font-size:32px;margin:0 0 4px}' +
      '.cert h2{color:#F5C94A;font-size:20px;margin:0 0 24px}' +
      '.cert .name{font-size:24px;color:#173D72;border-bottom:2px solid #173D72;display:inline-block;padding:4px 30px;margin:15px 0}' +
      '.cert p{color:#444;font-size:13px;line-height:1.7;margin:8px 0}' +
      '.cert .stars{display:inline-flex;align-items:center;gap:8px;padding:8px 22px;border-radius:999px;background:rgba(245,201,74,0.2);border:2px solid #F5C94A;font-size:24px;font-weight:bold;color:#173D72;margin:14px 0}' +
      '.cert .footer{margin-top:24px;color:#777;font-size:11px}' +
      '.cert .badge-row{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin:12px 0}' +
      '</style></head><body>' +
      '<div class="cert">' +
      '<h1>🌟 STORYVERSE 🌟</h1>' +
      '<h2>Sophia’s Virtual Quest Certificate</h2>' +
      '<p>This certifies that</p>' +
      '<div class="name">' + safeName + '</div>' +
      '<p>has successfully completed <strong>' + completedCount + ' out of 7</strong> quests<br>' +
      'in Sophia’s Virtual Quest: Seven Worlds of Discovery</p>' +
      '<div class="stars">' + starStr + '</div>' +
      '<p><strong>' + totalStars + ' / 21 Stars</strong> collected &bull; <strong>' + badges.length + ' / 7 Crystals</strong> earned</p>' +
      '<div class="badge-row">' + badgeStr + '</div>' +
      '<div class="footer">' +
      '<p>Missing Pieces &bull; Sophia’s Virtual Quest &bull; STORYVERSE</p>' +
      '<p>Physics • Chemistry • Calculus • Economics • ICT • Mechanics • French</p>' +
      '</div></div></body></html>';

    const win = window.open('', '_blank');
    if (win) {
      win.document.write(html);
      win.document.close();
      setTimeout(() => win.print(), 500);
    }
  };

  return (
    <div className="w-full">
      <div className="max-w-md mx-auto mb-4">
        <label className="block text-xs text-white/70 font-bold mb-1.5">Enter Your Name on Certificate:</label>
        <input
          type="text"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          maxLength={40}
          placeholder="Your Name"
          className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/25 text-white text-sm font-semibold focus:outline-none focus:border-[#F5C94A]"
        />
      </div>

      {/* Visual preview */}
      <div className="bg-gradient-to-br from-[#fefdf5] to-[#fff8e7] rounded-3xl p-4 sm:p-8 border-3 sm:border-4 border-double border-[#F5C94A] text-center max-w-lg mx-auto shadow-xl overflow-hidden">
        <h2 className="text-2xl sm:text-3xl font-black text-[#173D72] mb-0.5">🌟 STORYVERSE 🌟</h2>
        <h3 className="text-base sm:text-lg text-[#F5C94A] font-bold mb-3">Sophia’s Virtual Quest Certificate</h3>
        <p className="text-gray-500 text-xs sm:text-sm">This certifies that</p>
        <p className="text-lg sm:text-2xl font-black text-[#173D72] border-b-2 border-[#173D72] inline-block px-4 sm:px-8 py-0.5 my-2">
          {studentName || 'Young Explorer'}
        </p>
        <p className="text-gray-700 text-xs sm:text-sm mt-2 leading-relaxed">
          has completed <strong>{completedCount} out of 7</strong> quests<br />
          in Sophia’s Virtual Quest
        </p>
        <div className="my-3 flex justify-center">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#F5C94A]/20 border-2 border-[#F5C94A] text-[#173D72] font-black text-xl sm:text-2xl shadow-sm">
            <span>⭐</span>
            <span>{totalStars}</span>
          </span>
        </div>
        <p className="text-gray-600 text-xs sm:text-sm font-semibold">
          <strong>{totalStars}/21 Stars</strong> · <strong>{badges.length}/7 Crystals</strong>
        </p>
        {badges.length > 0 && (
          <div className="flex justify-center flex-wrap gap-2 my-2.5">
            {badges.map((b, i) => <span key={i} className="text-2xl sm:text-3xl">{b.icon || b.emoji || '💎'}</span>)}
          </div>
        )}
        <p className="text-gray-400 text-[10px] sm:text-xs mt-3 pt-2 border-t border-gray-200">
          Missing Pieces · STORYVERSE<br />Physics • Chemistry • Calculus • Economics • ICT • Mechanics • French
        </p>
      </div>

      <div className="text-center mt-4">
        <button
          onClick={handlePrint}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F5C94A] hover:bg-[#e5b93a] active:scale-95 text-[#173D72] font-black rounded-xl text-sm transition-all shadow-lg shadow-[#F5C94A]/25 cursor-pointer"
        >
          <Printer size={18} /> Print or Save as PDF
        </button>
      </div>
    </div>
  );
}

export default function RewardsPage() {
  const { progress, getWorldProgress, getCompletedCount } = useGameContext();
  const completedCount = getCompletedCount();
  const [showCert, setShowCert] = useState(false);

  const allBadges = [
    { id: 'physics_crystal', name: 'Physics Crystal', icon: '⚡', world: 'Level 1: Physics (Miss Sheeren)' },
    { id: 'chemistry_crystal', name: 'Atomic Crystal', icon: '⚛️', world: 'Level 2: Chemistry (Mr. Mahmoud)' },
    { id: 'calculus_crystal', name: 'Calculus Crystal', icon: '📐', world: 'Level 3: Calculus (Mr. Mohamed El Helw)' },
    { id: 'economics_crystal', name: 'Market Crystal', icon: '🍓', world: 'Level 4: Economics (Ms. Mariam)' },
    { id: 'ict_crystal', name: 'Network Crystal', icon: '🌐', world: 'Level 5: ICT (Mr. Mohamed Sobhy)' },
    { id: 'mechanics_crystal', name: 'Mechanics Crystal', icon: '🧱', world: 'Level 6: Mechanics (Mr. Ramy)' },
    { id: 'french_crystal', name: 'French Crystal & Sword', icon: '🏨', world: 'Level 7: French (Madame Rasha)' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050811] via-[#0c1a36] to-[#122d5c] pt-16 sm:pt-20 relative px-3 sm:px-6">
      <div className="max-w-4xl mx-auto pb-20">
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} className="text-center py-6 sm:py-8">
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-2">
            🏆 Rewards & Crystals
          </h1>
          <p className="text-white/75 text-xs sm:text-base max-w-md mx-auto">
            Review your collected stars, unlocked crystal badges, and printable explorer certificate!
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 mb-6 sm:mb-8">
          {[
            { value: `${completedCount}/7`, label: 'Crystals', color: '#F5C94A' },
            { value: `⭐ ${progress.totalStars}`, label: 'Stars', color: '#FF9478' },
            { value: `${progress.badges.length}/7`, label: 'Badges', color: '#54C6A3' },
            { value: progress.discoveries.length, label: 'Discoveries', color: 'white' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white/10 rounded-2xl p-3.5 sm:p-5 text-center border border-white/15 shadow-md"
            >
              <p className="text-2xl sm:text-4xl font-black" style={{ color: stat.color }}>{stat.value}</p>
              <p className="text-white/65 text-[11px] sm:text-sm mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Stars per World */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-4 sm:p-6 border border-white/10 mb-6 shadow-lg"
        >
          <h2 className="text-base sm:text-xl font-black text-white mb-3 sm:mb-4 flex items-center gap-2">
            <span>⭐</span> Star Collection
          </h2>
          <div className="space-y-3">
            {worlds.map(world => {
              const wp = getWorldProgress(world.id);
              return (
                <div key={world.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5">
                  <span className="text-2xl flex-shrink-0">{world.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs sm:text-sm font-bold truncate">{world.name}</p>
                    <p className="text-white/50 text-[10px] sm:text-xs">{world.subject} • {world.teacher}</p>
                  </div>
                  <StarDisplay count={wp.stars} max={3} size="sm" />
                </div>
              );
            })}
            <div className="border-t border-white/10 pt-3 mt-2 flex items-center justify-between">
              <p className="text-white font-bold text-xs sm:text-sm">Total Stars</p>
              <p className="text-[#F5C94A] font-black text-base sm:text-xl">⭐ {progress.totalStars} / 21</p>
            </div>
          </div>
        </motion.div>

        {/* Badges Grid */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-4 sm:p-6 border border-white/10 mb-6 shadow-lg"
        >
          <h2 className="text-base sm:text-xl font-black text-white mb-3 sm:mb-4 flex items-center gap-2">
            <span>🏅</span> Achievement Badges
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {allBadges.map(badge => {
              const earned = progress.badges.find(b => b.id === badge.id);
              return (
                <motion.div
                  key={badge.id}
                  whileHover={{ scale: 1.03 }}
                  className={`rounded-2xl p-3 sm:p-4 text-center border transition-all ${
                    earned ? 'bg-white/15 border-[#F5C94A]/40 shadow-md' : 'bg-white/5 border-white/5 opacity-40'
                  }`}
                >
                  <div className="text-3xl sm:text-4xl mb-1.5">{earned ? badge.icon : '🔒'}</div>
                  <p className={`text-xs sm:text-sm font-bold leading-tight ${earned ? 'text-white' : 'text-white/50'}`}>
                    {badge.name}
                  </p>
                  <p className="text-white/50 text-[10px] sm:text-xs mt-0.5">{badge.world}</p>
                  {earned && <p className="text-[#54C6A3] text-[10px] sm:text-xs mt-1 font-bold">✅ Unlocked</p>}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Explorer Certificate Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-4 sm:p-6 border border-white/10 shadow-lg"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base sm:text-xl font-black text-white flex items-center gap-2">
                <span>📜</span> Explorer Certificate
              </h2>
              <p className="text-white/60 text-xs sm:text-sm mt-0.5">
                Official diploma recognizing your science expedition achievements.
              </p>
            </div>
            <button
              onClick={() => { playClickSound(); setShowCert(!showCert); }}
              className="w-full sm:w-auto px-4 py-2 bg-[#F5C94A] hover:bg-[#e5b93a] active:scale-95 text-[#173D72] font-black rounded-xl text-xs sm:text-sm transition-all cursor-pointer flex-shrink-0"
            >
              {showCert ? 'Hide Certificate' : '📜 View Certificate'}
            </button>
          </div>

          {showCert ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 pt-4 border-t border-white/10">
              <CertificatePreview totalStars={progress.totalStars} completedCount={completedCount} badges={progress.badges} />
            </motion.div>
          ) : (
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-white/70">
                ⭐ {progress.totalStars} stars collected · {progress.badges.length} badges ready to be stamped
              </span>
              <span className="text-xs text-[#F5C94A] font-semibold">Click above to preview & print</span>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
