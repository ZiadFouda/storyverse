import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameContext } from '../contexts/GameContext';
import { worlds } from '../data/gameData';
import { playClickSound } from '../utils/soundEffects';
import { BookOpen, Sparkles, CheckCircle, Play, Map } from 'lucide-react';

const LEVEL_SUMMARIES = [
  {
    id: 1,
    portalColor: 'Sky Electric Blue',
    summary:
      'Surrounded by bright blue pixelated skies and 90-degree green blocks, Sophia meets Miss Sheeren on Milo’s glowing screen. She learns about forces (push or pull), system & agent, balanced vs. unbalanced forces, and Newton’s Third Law (every action has an equal and opposite reaction) to push the blocks into a portal door and earn Crystal #1.',
  },
  {
    id: 2,
    portalColor: 'Atomic Purple',
    summary:
      'In the dark Atomic Power Plant, Mr. Mahmoud teaches Sophia that everything is made of atoms with protons (+) and neutrons (0) in the nucleus, and electrons (-) in energy levels. By building an atom and energizing electrons so they drop back down and release light, she restores power to the lamp and earns Crystal #2.',
  },
  {
    id: 3,
    portalColor: 'Emerald Green',
    summary:
      'On rolling green hills with a curved y = x² road, Mr. Mohamed El Helw explains derivatives and tangent lines. Since y\' = 2x gives a slope of 2 at x = 1 (point (1, 1)), Sophia picks the slope-2 rail so the cart zooms through the gate, earning Crystal #3.',
  },
  {
    id: 4,
    portalColor: 'Golden Amber',
    summary:
      'On a bustling street at a Strawberry Smoothie stand, Ms. Mariam teaches demand, supply, surplus (20 smoothies vs. 5 buyers), shortage (15 buyers vs. 6 smoothies), and equilibrium. Lowering the price from 10 to 5 coins and blending more smoothies balances the market and earns Crystal #4.',
  },
  {
    id: 5,
    portalColor: 'Cyber Cyan',
    summary:
      'Facing two giant doors, Mr. Mohamed Sobhy teaches Sophia about computer networks: wired networks (Ethernet and Fiber Optic cables for a fast, stable connection) and wireless networks (Wi-Fi using invisible radio waves and a router for mobility, though walls and distance can weaken signals). Solving the terminal earns Crystal #5.',
  },
  {
    id: 6,
    portalColor: 'Mechanics Rose',
    summary:
      'On a path with tall trees and a sliding wooden box, Mr. Ramy teaches friction — the force between touching surfaces that acts against sliding. Sophia chooses the rough carpet over smooth tiles and grass to stop the box before the gate, learning how friction helps shoes and brakes, and earns Crystal #6.',
  },
  {
    id: 7,
    portalColor: 'Royal Indigo',
    summary:
      'Standing before a tall, elegant hotel with sparkling glass doors reading "BOOK A ROOM TO ENTER", Sophia speaks French with the receptionist to reserve a chambre supérieure with un grand lit for 3 people and 4 nights (1 200 €, breakfast not included). Inside the lounge, Madame Rasha awards the glowing blue Épée de la Prononciation (Sword of Pronunciation) and Crystal #7.',
  },
];

export default function WrapUpPage() {
  const navigate = useNavigate();
  const { getWorldProgress, getCompletedCount } = useGameContext();
  const completedCount = getCompletedCount();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1628] via-[#132f58] to-[#0f2850] pt-20 pb-20 px-3 sm:px-6 text-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-xs font-bold text-[#F5C94A] border border-white/15 mb-3">
            <BookOpen size={14} /> Book Summary & Wrap-Up
          </div>
          <h1 className="text-3xl sm:text-5xl font-black mb-3">
            📖 Sophia’s Virtual Quest <span className="text-[#F5C94A]">Wrap-Up</span>
          </h1>
          <p className="text-white/75 text-sm sm:text-base max-w-2xl mx-auto">
            Read the complete summary of the storybook from Sophia’s birthday surprise to unlocking The Final Door!
          </p>
        </motion.div>

        {/* Chapter 0: The Beginning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-7 border border-white/15 mb-8 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🎂</span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#F5C94A]">The Beginning: November 24, 2026</h2>
              <p className="text-white/60 text-xs sm:text-sm">Sophia, Andreia (Mom), and Milo the Flying Cat</p>
            </div>
          </div>
          <p className="text-white/85 text-sm sm:text-base leading-relaxed">
            On her birthday, Sophia receives a brand-new VR headset from her mom, <strong>Andreia</strong>. Even though
            Andreia reminds her to study first before playing, Sophia puts the headset on right away. After an hour of
            gaming, she feels a strange ripple — when she takes the headset off, she is still trapped inside the virtual
            world! There she meets <strong>Milo</strong>, an excited fluffy grey flying cat who explains that the only
            way home is to complete seven subject quests, collect all seven crystals, and unlock <strong>The Final Door</strong>.
          </p>
        </motion.div>

        {/* 7 Levels Summary */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-center mb-6">
            💎 The Seven Quests & <span className="text-[#54C6A3]">Seven Crystals</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {worlds.map((world, idx) => {
              const wp = getWorldProgress(world.id);
              const detail = LEVEL_SUMMARIES.find((s) => s.id === world.id);
              return (
                <motion.div
                  key={world.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                          style={{ background: `${world.color}33`, border: `2px solid ${world.color}` }}
                        >
                          {world.icon}
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: world.color }}>
                            Level {world.id} • {world.subject}
                          </div>
                          <h3 className="text-lg font-black text-white leading-tight">{world.name}</h3>
                          <p className="text-white/60 text-xs">Teacher: {world.teacher}</p>
                        </div>
                      </div>
                      {wp.completed && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#54C6A3]/20 text-[#54C6A3] px-2.5 py-1 rounded-full border border-[#54C6A3]/40 shrink-0">
                          <CheckCircle size={12} /> Earned
                        </span>
                      )}
                    </div>
                    <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-3">{detail?.summary}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-[11px] text-white/60">
                      Portal: <strong style={{ color: world.color }}>{detail?.portalColor}</strong>
                    </span>
                    <button
                      onClick={() => {
                        playClickSound();
                        navigate(`/game/${world.id}`);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-black cursor-pointer transition-transform active:scale-95"
                      style={{ background: '#F5C94A' }}
                    >
                      <Play size={12} /> Play 3D
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* The Final Door & Ending */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl p-6 sm:p-8 border-2 text-center shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(245,201,74,0.16), rgba(84,198,163,0.16))',
            borderColor: completedCount >= 7 ? '#F5C94A' : 'rgba(255,255,255,0.2)',
          }}
        >
          <div className="text-5xl sm:text-6xl mb-3">🚪✨</div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F5C94A] mb-3">
            <Sparkles size={13} /> {completedCount} / 7 Crystals Collected
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">The Final Door & Sophia’s Return</h2>
          <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-6">
            Standing before a massive glowing archway, Sophia places all seven crystals into the slots one by one.
            The door flashes brilliant white with the word <strong>EXIT</strong>. Saying goodbye to Milo, she steps
            through the light and wakes up back in her bedroom. She puts down her VR headset, walks to her desk, and
            opens her books — excited to study now that she knows how awesome Physics, Chemistry, Calculus, Economics,
            ICT, Mechanics, and French really are!
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => {
                playClickSound();
                navigate('/map');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-black text-black bg-[#F5C94A] hover:brightness-105 cursor-pointer"
            >
              <Map size={18} /> Open Quest Map
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
