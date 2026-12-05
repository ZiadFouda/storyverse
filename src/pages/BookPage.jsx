import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Map, Sparkles } from 'lucide-react';
import { STORYBOOK_URL } from '../data/gameData';
import { playClickSound } from '../utils/soundEffects';

export default function BookPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#070d1d] via-[#10274c] to-[#0a1628] pt-20 pb-14 px-3 sm:px-6 text-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5 bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5C94A] mb-1">
              <Sparkles size={14} /> Official Project Storybook
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
              <BookOpen className="text-[#54C6A3] shrink-0" size={28} />
              Sophia’s Virtual Quest
            </h1>
            <p className="text-white/70 text-xs sm:text-sm mt-1">
              Read the full digital storybook, then jump into the 3D worlds to test what you learned!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={STORYBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition-all"
            >
              <ExternalLink size={16} className="text-[#F5C94A]" />
              Open Fullscreen
            </a>

            <button
              onClick={() => { playClickSound(); navigate('/map'); }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#54C6A3] to-[#F5C94A] text-[#0a1628] font-extrabold text-xs sm:text-sm shadow-lg shadow-[#F5C94A]/20 hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            >
              <Map size={16} />
              Play 3D Worlds
            </button>
          </div>
        </motion.div>

        {/* Embedded Book Creator Reader */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl overflow-hidden border-2 border-[#F5C94A]/35 bg-[#050811] shadow-2xl shadow-black/50"
        >
          <iframe
            src={STORYBOOK_URL}
            title="Sophia's Virtual Quest — Book Creator"
            className="w-full h-[72vh] min-h-[480px] sm:min-h-[600px] border-0 bg-[#050811]"
            allowFullScreen
            loading="lazy"
          />
        </motion.div>

        {/* Helpful footer note */}
        <p className="text-center text-xs sm:text-sm text-white/60 mt-4">
          Reading on a small screen?{' '}
          <a
            href={STORYBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5C94A] underline hover:text-white font-semibold"
          >
            Open the book directly on Book Creator ↗
          </a>
        </p>
      </div>
    </div>
  );
}
