import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Users, BookOpen, BookMarked, Trophy, Info, Home, Menu, X, RotateCcw, Volume2, VolumeX, Smartphone, Sparkles } from 'lucide-react';
import { useGameContext } from '../contexts/GameContext';
import { isSoundEnabled, setSoundEnabled, playClickSound } from '../utils/soundEffects';
import NetworkShareModal from './NetworkShareModal';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/book', label: 'Book', icon: BookMarked },
  { path: '/characters', label: 'Characters', icon: Users },
  { path: '/map', label: 'Map', icon: Map },
  { path: '/wrapup', label: 'Wrap-Up', icon: Sparkles },
  { path: '/journal', label: 'Journal', icon: BookOpen },
  { path: '/rewards', label: 'Rewards', icon: Trophy },
  { path: '/about', label: 'About', icon: Info },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const location = useLocation();
  const { progress, resetProgress } = useGameContext();

  const handleReset = () => {
    playClickSound();
    resetProgress();
    setShowReset(false);
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playClickSound();
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#173D72]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" onClick={playClickSound} className="flex items-center gap-1.5 sm:gap-2 group">
              <motion.span 
                className="text-xl sm:text-2xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                🌟
              </motion.span>
              <span className="font-bold text-lg sm:text-xl text-white tracking-wide group-hover:text-[#F5C94A] transition-colors">
                STORY<span className="text-[#F5C94A]">VERSE</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={playClickSound}
                    className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-[#F5C94A] text-[#173D72] shadow-sm font-bold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon size={15} />
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Right Side: Stars, Sound, Wi-Fi Share & Reset */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Phone / fouda 5G share modal trigger */}
              <button
                onClick={() => { playClickSound(); setShowShareModal(true); }}
                className="flex items-center gap-1 bg-[#54C6A3]/20 hover:bg-[#54C6A3]/30 text-[#54C6A3] border border-[#54C6A3]/40 rounded-full px-2.5 sm:px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer"
                title="Open on phone or tablet"
              >
                <Smartphone size={14} />
                <span className="hidden sm:inline">Phone</span>
              </button>

              {/* Sound effects toggle */}
              <button
                onClick={toggleSound}
                className="text-white/70 hover:text-white p-1.5 sm:p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                title={soundOn ? 'Sound FX On (click to mute)' : 'Sound FX Muted (click to enable)'}
                aria-label="Toggle Sound Effects"
              >
                {soundOn ? <Volume2 size={18} className="text-[#F5C94A]" /> : <VolumeX size={18} className="text-white/40" />}
              </button>

              {/* Star Badge visible on both Mobile and Desktop */}
              <Link 
                to="/rewards"
                onClick={playClickSound}
                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 rounded-full px-2.5 sm:px-3.5 py-1 border border-white/10 transition-colors"
                title="View your stars"
              >
                <span className="text-sm sm:text-base">⭐</span>
                <span className="text-white font-bold text-xs sm:text-sm">{progress.totalStars}</span>
              </Link>

              {/* Reset button desktop */}
              <button
                onClick={() => { playClickSound(); setShowReset(true); }}
                className="hidden lg:flex text-white/60 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10 cursor-pointer"
                title="Reset Progress"
                aria-label="Reset Progress"
              >
                <RotateCcw size={16} />
              </button>

              {/* Mobile / Tablet menu hamburger button */}
              <button
                onClick={() => { playClickSound(); setMobileOpen(!mobileOpen); }}
                className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 active:bg-white/20 transition-colors focus:outline-none cursor-pointer"
                aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden bg-[#173D72]/98 border-t border-white/10 backdrop-blur-lg"
            >
              <div className="px-4 py-3 space-y-1.5">
                {navItems.map(item => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => { playClickSound(); setMobileOpen(false); }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-[#F5C94A] text-[#173D72] shadow-md shadow-[#F5C94A]/20'
                          : 'text-white/80 hover:text-white hover:bg-white/10 active:bg-white/15'
                      }`}
                    >
                      <Icon size={18} />
                      {item.label}
                    </Link>
                  );
                })}

                <div className="flex items-center justify-between px-4 py-3 border-t border-white/10 mt-3 pt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base">⭐</span>
                    <span className="text-white font-bold text-sm">{progress.totalStars}</span>
                    <span className="text-white/50 text-xs">stars collected</span>
                  </div>
                  <button
                    onClick={() => { playClickSound(); setShowReset(true); setMobileOpen(false); }}
                    className="flex items-center gap-1.5 text-red-400 text-xs hover:text-red-300 font-medium px-2.5 py-1.5 rounded-lg bg-red-500/10 active:bg-red-500/20 cursor-pointer"
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Network Share Modal (fouda 5G) */}
      <NetworkShareModal isOpen={showShareModal} onClose={() => setShowShareModal(false)} />

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showReset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowReset(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-[#173D72] rounded-3xl p-6 max-w-sm w-full border border-white/20 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <span>⚠️</span> Reset Progress?
              </h3>
              <p className="text-white/70 text-sm mb-6 leading-relaxed">
                This will reset your collected stars, badges, discoveries, and mission progress back to the beginning.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowReset(false)}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 active:scale-95 transition-all text-sm cursor-pointer"
                >
                  Keep Playing
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 px-4 py-3 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 active:scale-95 transition-all text-sm shadow-lg shadow-red-500/30 cursor-pointer"
                >
                  Reset All
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
