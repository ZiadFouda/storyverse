import { Link, useLocation } from 'react-router-dom';
import { Code2, ExternalLink, BookOpen, Users } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/gameData';
import { playClickSound } from '../utils/soundEffects';

export default function Footer() {
  const { pathname } = useLocation();

  // Keep fullscreen 3D quest unobstructed
  if (pathname.startsWith('/game/')) return null;

  return (
    <footer className="border-t border-white/10 bg-[#060c1b]/95 backdrop-blur-md text-white/75">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand & Quick Links */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm">
          <span className="font-bold text-white tracking-wide">
            🌟 STORY<span className="text-[#F5C94A]">VERSE</span>
          </span>
          <span className="hidden sm:inline text-white/25">|</span>
          <Link
            to="/book"
            onClick={playClickSound}
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-[#54C6A3] transition-colors font-medium"
          >
            <BookOpen size={14} />
            Read the Book
          </Link>
          <Link
            to="/about"
            onClick={playClickSound}
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-[#F5C94A] transition-colors font-medium"
          >
            <Users size={14} />
            Meet the Team
          </Link>
        </div>

        {/* Developer Credit + Portfolio CTA */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 text-white/70">
            <Code2 size={15} className="text-[#38BDF8]" />
            Made by <span className="font-bold text-white">{DEVELOPER_INFO.name}</span>
          </span>
          <a
            href={DEVELOPER_INFO.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClickSound}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#38BDF8]/15 hover:bg-[#38BDF8]/25 text-[#7dd3fc] hover:text-white border border-[#38BDF8]/40 font-bold text-xs transition-all"
          >
            Portfolio
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
