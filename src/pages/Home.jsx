import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Map, Trophy, Star, Sparkles, ChevronRight, Zap, Atom, Mountain, Store, Wrench, Globe } from 'lucide-react';
import { useGameContext } from '../contexts/GameContext';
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

/* ──────────────── Characters data ──────────────── */
const characters = [
  {
    name: 'Sophia',
    emoji: '👧',
    initial: 'S',
    role: 'The Birthday Explorer',
    color: '#FF9478',
    description: 'Trapped inside her brand-new VR headset, Sophia must solve 6 quests to collect 6 crystals and get home!',
  },
  {
    name: 'Milo',
    emoji: '🐱',
    initial: 'M',
    role: 'Flying Cat Guide',
    color: '#54C6A3',
    description: 'A fluffy grey flying cat who guides Sophia and calls her teachers on his glowing phone!',
  },
  {
    name: 'Andreia & Teachers',
    emoji: '👩‍🏫',
    initial: '6',
    role: 'Mom & 6 Subject Teachers',
    color: '#F5C94A',
    description: 'Andreia, Miss Sheeren, Mr. Mahmoud, Mr. El Helw, Ms. Mariam, Mr. Sobhy, and Mr. Ramy!',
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
];

/* ──────────────── Steps data ──────────────── */
const steps = [
  {
    step: 1,
    title: 'Explore the Map',
    description: 'Navigate through six incredible worlds on your interactive adventure map.',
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
          Sophia’s Virtual Quest: Six Worlds of Discovery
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
          from <span className="text-[#F5C94A] font-semibold">six amazing teachers</span> across
          Physics, Chemistry, Calculus, Economics, ICT, and Mechanics to collect all 6 crystals!
        </motion.p>

        {/* CTA */}
        <motion.button
          onClick={() => { playClickSound(); navigate('/map'); }}
          className="relative z-10 group px-10 py-4 rounded-full bg-gradient-to-r from-[#FF9478] via-[#F5C94A] to-[#54C6A3] text-[#0a1628] font-bold text-lg sm:text-xl shadow-lg shadow-[#F5C94A]/25 cursor-pointer"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6, duration: 0.5, type: 'spring' }}
          whileHover={{ scale: 1.08, boxShadow: '0 0 40px rgba(245,201,74,0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="flex items-center gap-2">
            <Rocket className="w-6 h-6 group-hover:animate-bounce" />
            Start Adventure
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </span>
        </motion.button>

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

      {/* ═══════════ CHARACTERS ═══════════ */}
      <Section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Meet Your <span className="text-[#F5C94A]">Team</span>
          </motion.h2>
          <p className="text-blue-200/60 text-center mb-12 max-w-lg mx-auto">
            Three amazing companions will guide you through every world.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {characters.map((c, i) => (
              <motion.div
                key={c.name}
                onClick={() => { playClickSound(); navigate('/characters'); }}
                className="group relative cursor-pointer rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 text-center hover:bg-white/10 transition-colors"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                {/* glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 30px ${c.color}22, 0 0 30px ${c.color}15`,
                  }}
                />

                {/* avatar circle */}
                <motion.div
                  className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl font-extrabold shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${c.color}33, ${c.color}11)`,
                    border: `3px solid ${c.color}`,
                    color: c.color,
                  }}
                  whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
                >
                  {c.initial}
                </motion.div>

                <span className="text-2xl mb-1 block">{c.emoji}</span>
                <h3 className="text-xl font-bold" style={{ color: c.color }}>
                  {c.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                  {c.role}
                </p>
                <p className="text-sm text-blue-100/70 leading-relaxed">{c.description}</p>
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
            Six <span className="text-[#54C6A3]">Worlds</span> Await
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
            Six worlds and six crystals are waiting for you. Help Sophia unlock the Final Door and
            return home!
          </p>
          <motion.button
            onClick={() => { playClickSound(); navigate('/map'); }}
            className="px-10 py-4 rounded-full bg-gradient-to-r from-[#54C6A3] to-[#F5C94A] text-[#0a1628] font-bold text-lg shadow-lg shadow-[#54C6A3]/25 cursor-pointer"
            whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(84,198,163,0.45)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              <Map className="w-5 h-5" />
              Open World Map
              <ChevronRight className="w-5 h-5" />
            </span>
          </motion.button>
        </motion.div>
      </Section>

      {/* footer spacer */}
      <div className="h-12" />
    </div>
  );
}
