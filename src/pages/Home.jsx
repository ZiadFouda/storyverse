import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Map, Trophy, Star, Sparkles, ChevronRight, Zap, Atom, Mountain, Store, Wrench, Globe, Building2, BookOpen, ExternalLink } from 'lucide-react';
import { useGameContext } from '../contexts/GameContext';
import { DEVELOPER_INFO } from '../data/gameData';
import { playClickSound } from '../utils/soundEffects';

/* ──────────────── floating particles ──────────────── */
function Particles({ count = 40 }) {
  const [particles] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.6 + 0.2,
      color: ['#F5C94A', '#54C6A3', '#FF9478', '#7dd3fc', '#c084fc'][Math.floor(Math.random() * 5)],
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, Math.sin(p.id) * 30, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* ──────────────── shooting stars ──────────────── */
function ShootingStars() {
  const [stars] = useState(() =>
    Array.from({ length: 4 }, (_, i) => ({
      id: i,
      top: Math.random() * 40 + '%',
      delay: i * 4 + Math.random() * 3,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute h-[2px] rounded-full"
          style={{
            top: s.top,
            background: 'linear-gradient(90deg, transparent, #F5C94A, transparent)',
            width: 80,
          }}
          initial={{ left: '-10%', opacity: 0 }}
          animate={{ left: '110%', opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: s.delay,
            repeatDelay: 8,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  );
}

/* ──────────────── section wrapper ──────────────── */
const Section = ({ children, className = '' }) => (
  <motion.section
    className={`relative w-full ${className}`}
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, ease: 'easeOut' }}
  >
    {children}
  </motion.section>
);

/* ──────────────── Team Members data ──────────────── */
const teamMembers = [
  {
    name: 'Omar Hatem',
    role: 'Group Leader',
    photo: 'team/omar-hatem.png',
    color: '#FACC15',
  },
  {
    name: 'Ziad Fouda',
    role: 'Web Development',
    photo: 'team/ziad-fouda.png',
    color: '#38BDF8',
    portfolioUrl: DEVELOPER_INFO.portfolioUrl,
  },
  {
    name: 'Yassin Ahmed',
    role: 'Editor',
    photo: 'team/yassin-ahmed.png',
    color: '#54C6A3',
  },
  {
    name: 'Joudy',
    role: 'Book Writer',
    photo: 'team/joudy.png',
    color: '#FF9478',
  },
  {
    name: 'Jana',
    role: 'Book Designer',
    photo: 'team/jana.png',
    color: '#C084FC',
  },
  {
    name: 'Abdelrahman',
    role: 'Economics Master',
    photo: 'team/abdelrahman.png',
    color: '#F59E0B',
  },
  {
    name: 'Ahmed Amr',
    role: 'Accounting Master',
    photo: 'team/ahmed-amr.png',
    color: '#34D399',
  },
];

/* ──────────────── Worlds data ──────────────── */
const worlds = [
  {
    id: 1,
    name: 'The Physics Quest',
    emoji: '⚡',
    subject: 'Physics • Miss Sheeren',
    teaser: "Use balanced & unbalanced forces and Newton's 3rd Law to build a glowing portal door!",
    gradient: 'from-sky-500 to-blue-600',
    icon: Zap,
  },
  {
    id: 2,
    name: 'The Chemistry Quest',
    emoji: '⚛️',
    subject: 'Chemistry • Mr. Mahmoud',
    teaser: 'Build an atom with protons, neutrons, and electrons to bring light back to the lab!',
    gradient: 'from-purple-600 to-indigo-600',
    icon: Atom,
  },
  {
    id: 3,
    name: 'The Calculus Quest',
    emoji: '📐',
    subject: 'Calculus • Mr. Mohamed El Helw',
    teaser: 'Find the derivative and tangent slope of y = x² so the cart reaches the glowing gate!',
    gradient: 'from-emerald-500 to-teal-500',
    icon: Mountain,
  },
  {
    id: 4,
    name: 'The Economics Quest',
    emoji: '🍓',
    subject: 'Economics • Ms. Mariam',
    teaser: 'Fix the Strawberry Smoothie stand by solving surplus, shortage, and equilibrium!',
    gradient: 'from-amber-500 to-orange-500',
    icon: Store,
  },
  {
    id: 5,
    name: 'The ICT Quest',
    emoji: '🌐',
    subject: 'ICT • Mr. Mohamed Sobhy',
    teaser: 'Compare wired Ethernet & Fiber Optic cables with wireless Wi-Fi & radio waves!',
    gradient: 'from-cyan-500 to-blue-500',
    icon: Globe,
  },
  {
    id: 6,
    name: 'The Mechanics Quest',
    emoji: '🧱',
    subject: 'Mechanics • Mr. Ramy',
    teaser: 'Use friction on a rough carpet path to stop the sliding wooden box before the gate!',
    gradient: 'from-rose-500 to-pink-500',
    icon: Wrench,
  },
  {
    id: 7,
    name: 'The French Quest',
    emoji: '🏨',
    subject: 'French • Madame Rasha',
    teaser: 'Book a hotel room in French to unlock the lounge and claim the Sword of Pronunciation!',
    gradient: 'from-indigo-500 to-violet-600',
    icon: Building2,
  },
];

/* ──────────────── Steps data ──────────────── */
const steps = [
  {
    step: 1,
    title: 'Explore the Map',
    description: 'Navigate through seven incredible worlds on your interactive adventure map.',
    icon: Map,
    color: '#54C6A3',
  },
  {
    step: 2,
    title: 'Complete Missions',
    description: 'Take on fun challenges, quizzes, and mini-games to learn new concepts.',
    icon: Rocket,
    color: '#FF9478',
  },
  {
    step: 3,
    title: 'Earn Rewards',
    description: 'Collect stars, badges, and discoveries as you master each world!',
    icon: Trophy,
    color: '#F5C94A',
  },
];

/* ══════════════════════════════════════════════
   HOME PAGE
   ══════════════════════════════════════════════ */
export default function Home() {
  const navigate = useNavigate();
  const { progress } = useGameContext();
  const [titleReady, setTitleReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTitleReady(true), 300);
    return () => clearTimeout(t);
  }, []);

  /* ---- title letter animation ---- */
  const titleText = 'STORYVERSE';
  const titleLetters = titleText.split('');
  const letterColors = [
    '#FF9478', '#F5C94A', '#54C6A3', '#7dd3fc',
    '#c084fc', '#FF9478', '#F5C94A', '#54C6A3',
    '#7dd3fc', '#c084fc',
  ];

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-b from-[#050811] via-[#0c1a36] to-[#122d5c] text-white overflow-hidden">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 text-center">
        <Particles count={28} />
        <ShootingStars />

        {/* glowing orb behind title */}
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(84,198,163,0.15) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Title */}
        <motion.div
          className="relative z-10 mb-4"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight select-none flex justify-center">
            {titleLetters.map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block"
                style={{
                  color: letterColors[i],
                  textShadow: `0 0 20px ${letterColors[i]}88, 0 0 60px ${letterColors[i]}44`,
                }}
                initial={{ y: 40, opacity: 0, rotateX: -90 }}
                animate={titleReady ? { y: 0, opacity: 1, rotateX: 0 } : {}}
                transition={{ delay: i * 0.07, duration: 0.5, type: 'spring', stiffness: 120 }}
                whileHover={{ scale: 1.2, y: -8, transition: { duration: 0.2 } }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        {/* subtitle */}
        <motion.p
          className="relative z-10 text-lg sm:text-xl md:text-2xl font-semibold text-[#F5C94A] mb-3 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <Sparkles className="inline w-5 h-5 mr-1 -mt-1" />
          Sophia’s Virtual Quest: Seven Worlds of Discovery
          <Sparkles className="inline w-5 h-5 ml-1 -mt-1" />
        </motion.p>

        {/* intro */}
        <motion.p
          className="relative z-10 text-sm sm:text-base md:text-lg text-blue-200/80 max-w-xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          Join <span className="text-[#FF9478] font-semibold">Sophia</span> and{' '}
          <span className="text-[#54C6A3] font-semibold">Milo</span> the flying cat as they learn
          from <span className="text-[#F5C94A] font-semibold">seven amazing teachers</span> across
          Physics, Chemistry, Calculus, Economics, ICT, Mechanics, and French to collect all 7 crystals!
        </motion.p>

        {/* CTA */}
        <motion.div
          className="relative z-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6, duration: 0.5, type: 'spring' }}
        >
          <motion.button
            onClick={() => { playClickSound(); navigate('/map'); }}
            className="group px-9 py-4 rounded-full bg-gradient-to-r from-[#FF9478] via-[#F5C94A] to-[#54C6A3] text-[#0a1628] font-bold text-lg sm:text-xl shadow-lg shadow-[#F5C94A]/25 cursor-pointer"
            whileHover={{ scale: 1.08, boxShadow: '0 0 40px rgba(245,201,74,0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              <Rocket className="w-6 h-6 group-hover:animate-bounce" />
              Start Adventure
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </motion.button>

          <motion.button
            onClick={() => { playClickSound(); navigate('/book'); }}
            className="group px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white border-2 border-[#F5C94A]/60 font-bold text-lg sm:text-xl backdrop-blur-md shadow-lg cursor-pointer transition-colors"
            whileHover={{ scale: 1.06, boxShadow: '0 0 30px rgba(245,201,74,0.28)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[#F5C94A]" />
              Read the Book
            </span>
          </motion.button>
        </motion.div>

        {/* progress nudge */}
        {progress.totalStars > 0 && (
          <motion.p
            className="relative z-10 mt-4 text-sm text-blue-300/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <Star className="inline w-4 h-4 text-[#F5C94A] mr-1 -mt-0.5" />
            You've earned {progress.totalStars} star{progress.totalStars !== 1 && 's'} so far — keep going!
          </motion.p>
        )}

        {/* scroll indicator */}
        <motion.div
          className="absolute bottom-8 z-10 flex flex-col items-center text-blue-300/50 text-xs"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span>Scroll to explore</span>
          <ChevronRight className="w-5 h-5 rotate-90 mt-1" />
        </motion.div>
      </section>

      {/* ═══════════ MEET OUR TEAM ═══════════ */}
      <Section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Meet Our <span className="text-[#F5C94A]">Team</span>
          </motion.h2>
          <p className="text-blue-200/70 text-center mb-12 max-w-lg mx-auto">
            The creators behind STORYVERSE and Sophia’s Virtual Quest.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {teamMembers.map((m, i) => (
              <motion.div
                key={m.name}
                onClick={() => { playClickSound(); navigate('/about'); }}
                className="group relative cursor-pointer rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-sm pt-5 px-4 pb-5 text-center hover:bg-white/10 transition-all overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                whileHover={{ y: -6, transition: { duration: 0.22 } }}
              >
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 32px ${m.color}28, 0 0 28px ${m.color}20`,
                  }}
                />

                {/* Transparent portrait frame */}
                <div
                  className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-3 rounded-2xl overflow-hidden flex items-end justify-center"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${m.color}35 0%, rgba(15,23,42,0.5) 75%)`,
                    border: `2px solid ${m.color}66`,
                  }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${m.photo}`}
                    alt={m.name}
                    loading="lazy"
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-white leading-tight">
                  {m.name}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider mt-1" style={{ color: m.color }}>
                  {m.role}
                </p>

                {m.portfolioUrl && (
                  <a
                    href={m.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      playClickSound();
                    }}
                    className="mt-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#38BDF8]/15 hover:bg-[#38BDF8]/30 border border-[#38BDF8]/40 text-[#7dd3fc] hover:text-white text-[11px] font-bold transition-all"
                  >
                    Portfolio
                    <ExternalLink size={11} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════ WORLDS PREVIEW ═══════════ */}
      <Section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Seven <span className="text-[#54C6A3]">Worlds</span> Await
          </motion.h2>
          <p className="text-blue-200/60 text-center mb-12 max-w-lg mx-auto">
            Each level has its own 3D quest, teacher, crystal, and boss challenge!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {worlds.map((w, i) => {
              const Icon = w.icon;
              const wp = progress.worlds?.[w.id];
              return (
                <motion.div
                  key={w.id}
                  onClick={() => { playClickSound(); navigate('/map'); }}
                  className={`relative group cursor-pointer rounded-2xl overflow-hidden bg-gradient-to-br ${w.gradient} p-[2px]`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                >
                  <div className="bg-[#0f2240]/90 backdrop-blur rounded-2xl p-6 h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${w.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg leading-tight">
                          {w.emoji} {w.name}
                        </h3>
                        <span className="text-xs text-white/50 font-medium">{w.subject}</span>
                      </div>
                    </div>
                    <p className="text-sm text-blue-100/70 leading-relaxed flex-1">{w.teaser}</p>

                    {wp?.completed && (
                      <div className="mt-3 flex items-center gap-1 text-[#F5C94A] text-xs font-semibold">
                        {Array.from({ length: wp.stars }).map((_, s) => (
                          <Star key={s} className="w-4 h-4 fill-[#F5C94A]" />
                        ))}
                        <span className="ml-1">Completed!</span>
                      </div>
                    )}

                    <div className="mt-3 flex items-center gap-1 text-white/40 text-xs font-medium group-hover:text-white/70 transition-colors">
                      Explore <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <Section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            How It <span className="text-[#FF9478]">Works</span>
          </motion.h2>
          <p className="text-blue-200/60 text-center mb-14 max-w-md mx-auto">
            Three simple steps to begin your learning adventure.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  className="relative text-center"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                >
                  {/* connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden sm:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-white/20 to-transparent" />
                  )}

                  {/* circle */}
                  <motion.div
                    className="w-20 h-20 mx-auto mb-5 rounded-full flex items-center justify-center shadow-xl"
                    style={{
                      background: `linear-gradient(135deg, ${s.color}, ${s.color}88)`,
                      boxShadow: `0 8px 32px ${s.color}44`,
                    }}
                    whileHover={{ scale: 1.12, rotate: 10 }}
                  >
                    <Icon className="w-9 h-9 text-white" />
                  </motion.div>

                  <span
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: s.color }}
                  >
                    Step {s.step}
                  </span>
                  <h3 className="text-xl font-bold mt-1 mb-2">{s.title}</h3>
                  <p className="text-sm text-blue-100/60 leading-relaxed">{s.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ═══════════ BOTTOM CTA ═══════════ */}
      <Section className="py-20 px-4 text-center">
        <motion.div
          className="max-w-2xl mx-auto p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          whileHover={{ borderColor: 'rgba(245,201,74,0.3)' }}
        >
          <Globe className="w-12 h-12 mx-auto mb-4 text-[#54C6A3]" />
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Ready to Explore?
          </h2>
          <p className="text-blue-200/60 mb-8 max-w-md mx-auto">
            Seven worlds and seven crystals are waiting for you. Help Sophia unlock the Final Door and
            return home!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              onClick={() => { playClickSound(); navigate('/map'); }}
              className="px-9 py-4 rounded-full bg-gradient-to-r from-[#54C6A3] to-[#F5C94A] text-[#0a1628] font-bold text-lg shadow-lg shadow-[#54C6A3]/25 cursor-pointer"
              whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(84,198,163,0.45)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                <Map className="w-5 h-5" />
                Open World Map
                <ChevronRight className="w-5 h-5" />
              </span>
            </motion.button>

            <motion.button
              onClick={() => { playClickSound(); navigate('/book'); }}
              className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold text-lg cursor-pointer transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#F5C94A]" />
                Read the Storybook
              </span>
            </motion.button>
          </div>
        </motion.div>
      </Section>

      {/* footer spacer */}
      <div className="h-12" />
    </div>
  );
}
