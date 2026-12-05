import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, ExternalLink, Code2 } from 'lucide-react';
import { STORYBOOK_URL, DEVELOPER_INFO } from '../data/gameData';
import { playClickSound } from '../utils/soundEffects';

export default function AboutPage() {
  const members = [
    { name: 'Omar Hatem', role: 'Group Leader', photo: 'team/omar-hatem.png', color: '#FACC15' },
    { name: 'Ziad Fouda', role: 'Web Development', photo: 'team/ziad-fouda.png', color: '#38BDF8', portfolioUrl: DEVELOPER_INFO.portfolioUrl },
    { name: 'Yassin Ahmed', role: 'Editor', photo: 'team/yassin-ahmed.png', color: '#54C6A3' },
    { name: 'Joudy', role: 'Book Writer', photo: 'team/joudy.png', color: '#FF9478' },
    { name: 'Jana', role: 'Book Designer', photo: 'team/jana.png', color: '#C084FC' },
    { name: 'Abdelrahman', role: 'Economics Master', photo: 'team/abdelrahman.png', color: '#F59E0B' },
    { name: 'Ahmed Amr', role: 'Accounting Master', photo: 'team/ahmed-amr.png', color: '#34D399' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1628] via-[#173D72] to-[#0f2850] pt-16 sm:pt-20 relative px-3 sm:px-6">
      <div className="max-w-4xl mx-auto pb-20">
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} className="text-center py-6 sm:py-8">
          <h1 className="text-3xl sm:text-4xl md:text-3xl sm:text-5xl font-black text-white mb-2">📚 About the Book</h1>
          <p className="text-white/70 text-xs sm:text-base max-w-md mx-auto">Project background, team members, and reference credits</p>
        </motion.div>

        {/* Project Info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6">
          <div className="text-center mb-6">
            <motion.div className="text-6xl mb-4" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}>🌟</motion.div>
            <h2 className="text-3xl font-bold text-white mb-1">STORYVERSE</h2>
            <p className="text-[#F5C94A] text-lg font-medium">Sophia’s Virtual Quest: Seven Worlds of Discovery</p>
          </div>
          <div className="bg-white/5 rounded-xl p-5 border border-white/10">
            <h3 className="text-lg font-bold text-[#F5C94A] mb-3">Project Description</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-3">
              STORYVERSE is an interactive Grade 6 educational adventure based on the storybook{' '}
              <em>Sophia’s Virtual Quest</em>. When Sophia puts on her birthday VR headset from her mom Andreia before studying,
              she gets trapped inside a virtual world and must earn seven crystals to unlock the Final Door.
            </p>
            <p className="text-white/70 text-sm leading-relaxed mb-3">
              With Milo the flying cat by her side, Sophia learns from seven teachers — Miss Sheeren (Physics),
              Mr. Mahmoud (Chemistry), Mr. Mohamed El Helw (Calculus), Ms. Mariam (Economics),
              Mr. Mohamed Sobhy (ICT), Mr. Ramy (Mechanics), and Madame Rasha (French).
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
              This website brings the storybook to life with interactive lessons, boss challenges, and a distinct 3D quest for every subject.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/book"
                onClick={playClickSound}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#54C6A3] to-[#F5C94A] text-[#0a1628] font-extrabold text-sm shadow-lg shadow-[#F5C94A]/20 hover:brightness-105 transition-all"
              >
                <BookOpen size={17} />
                Read the Storybook
              </Link>
              <a
                href={STORYBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all"
              >
                <ExternalLink size={16} className="text-[#F5C94A]" />
                Open on Book Creator
              </a>
            </div>
          </div>
        </motion.div>

        {/* Meet Our Team */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10 mb-6">
          <h2 className="text-2xl font-black text-white mb-5 text-center sm:text-left">👥 Meet Our Team</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {members.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="bg-white/[0.06] rounded-2xl p-3.5 border border-white/15 flex flex-col items-center text-center hover:bg-white/10 transition-all">
                <div
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden flex items-end justify-center mb-3"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${member.color}35 0%, rgba(15,23,42,0.55) 75%)`,
                    border: `2px solid ${member.color}66`,
                  }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${member.photo}`}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]"
                  />
                </div>
                <p className="text-white font-extrabold text-sm sm:text-base leading-tight">{member.name}</p>
                <p className="text-xs font-bold mt-1" style={{ color: member.color }}>{member.role}</p>
                {member.portfolioUrl && (
                  <a
                    href={member.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClickSound}
                    className="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#38BDF8]/15 hover:bg-[#38BDF8]/30 border border-[#38BDF8]/40 text-[#7dd3fc] hover:text-white text-[11px] font-bold transition-all"
                  >
                    Portfolio
                    <ExternalLink size={11} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Project Details */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10">
          <h2 className="text-xl font-bold text-white mb-4">📋 Project Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white/50 text-sm">Project Type</p>
              <p className="text-white font-medium">Grade 12 Integrated Semester 1</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white/50 text-sm">Target Audience</p>
              <p className="text-white font-medium">Grade 6 Students</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white/50 text-sm">Subjects Covered</p>
              <p className="text-white font-medium">Physics, Chemistry, Calculus, Economics, ICT, Mechanics, French</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white/50 text-sm">Storybook</p>
              <p className="text-white font-medium">Sophia’s Virtual Quest (7 Levels)</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-[#38BDF8]/10 rounded-xl p-4 border border-[#38BDF8]/25">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/20 border border-[#38BDF8]/40 flex items-center justify-center text-[#7dd3fc] shrink-0">
                <Code2 size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#7dd3fc]">Website & 3D Game Engineering</p>
                <p className="text-white font-bold text-sm sm:text-base">Made by {DEVELOPER_INFO.name}</p>
              </div>
            </div>
            <a
              href={DEVELOPER_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#38BDF8] hover:bg-[#7dd3fc] text-[#0a1628] font-extrabold text-xs sm:text-sm shadow-lg shadow-[#38BDF8]/20 transition-all shrink-0"
            >
              Visit Developer Portfolio
              <ExternalLink size={15} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
