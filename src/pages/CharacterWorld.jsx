import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Sparkles, Users, Star } from 'lucide-react';
import { characters } from '../data/gameData';
import AudioPlayer from '../components/AudioPlayer';
import { playClickSound } from '../utils/soundEffects';

const floatingAnimation = {
  y: [0, -8, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const dialogueVariants = {
  hidden: { opacity: 0, height: 0, marginTop: 0 },
  visible: {
    opacity: 1,
    height: 'auto',
    marginTop: 16,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    height: 0,
    marginTop: 0,
    transition: { duration: 0.3, ease: 'easeIn' },
  },
};

export default function CharacterWorld() {
  const [activeCharacter, setActiveCharacter] = useState(null);
  const bgStars = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      size: (i % 3) + 1,
      top: `${(i * 19 + 7) % 100}%`,
      left: `${(i * 31 + 13) % 100}%`,
      duration: 2.2 + (i % 4),
      delay: (i % 5) * 0.6,
    })), []
  );

  const toggleCharacter = (id) => {
    playClickSound();
    setActiveCharacter((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#070b14] to-[#0f2240] relative overflow-hidden">
      {/* Starry background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {bgStars.map((st, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: st.size,
              height: st.size,
              top: st.top,
              left: st.left,
            }}
            animate={{ opacity: [0.2, 0.85, 0.2] }}
            transition={{ duration: st.duration, repeat: Infinity, delay: st.delay }}
          />
        ))}
      </div>

      {/* Page Header */}
      <div className="pt-20 pb-8 px-4 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-5 border border-white/20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Users size={18} className="text-[#F5C94A]" />
            <span className="text-white/90 text-sm font-medium">Sophia’s Virtual Quest Cast</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Meet the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5C94A] via-[#FF9478] to-[#54C6A3]">
              Story Characters
            </span>
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Sophia, Milo, Andreia, and the seven subject teachers who help her escape the VR world!
          </p>
        </motion.div>
      </div>

      {/* Character Cards Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {characters.map((character, i) => {
            const isActive = activeCharacter === character.id;

            return (
              <motion.div
                key={character.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="relative"
              >
                <div
                  className={`
                    relative rounded-2xl overflow-hidden backdrop-blur-md transition-all duration-300
                    ${isActive
                      ? 'bg-white/15 border-2 shadow-lg'
                      : 'bg-white/10 border border-white/20 hover:bg-white/[0.13]'
                    }
                  `}
                  style={{
                    borderColor: isActive ? character.color : undefined,
                    boxShadow: isActive ? `0 0 30px ${character.color}30` : undefined,
                  }}
                >
                  {/* Card top glow */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                    style={{ background: character.color }}
                  />

                  <div className="p-6">
                    {/* Avatar */}
                    <div className="flex justify-center mb-5">
                      <motion.div
                        animate={floatingAnimation}
                        className="relative"
                      >
                        <div
                          className="w-[120px] h-[120px] rounded-full flex items-center justify-center text-5xl font-extrabold text-white shadow-xl relative"
                          style={{
                            background: `linear-gradient(135deg, ${character.color}, ${character.color}CC)`,
                            boxShadow: `0 8px 32px ${character.color}40`,
                          }}
                        >
                          {character.avatar}

                          {/* Orbiting sparkle */}
                          <motion.div
                            className="absolute"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                            style={{ width: 140, height: 140, top: -10, left: -10 }}
                          >
                            <Sparkles
                              size={16}
                              className="absolute top-0 left-1/2 -translate-x-1/2"
                              style={{ color: character.color }}
                            />
                          </motion.div>
                        </div>

                        {/* Emoji badge */}
                        <motion.div
                          className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-[#0a1628] border-2 flex items-center justify-center text-xl"
                          style={{ borderColor: character.color }}
                          animate={{ scale: [1, 1.15, 1] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          {character.emoji}
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Name and Role */}
                    <div className="text-center mb-4">
                      <h2 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                        {character.name}
                        <span className="text-xl">{character.emoji}</span>
                      </h2>
                      <p
                        className="text-sm font-semibold mt-1"
                        style={{ color: character.color }}
                      >
                        {character.role}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-white/70 text-sm text-center leading-relaxed mb-4">
                      {character.description}
                    </p>

                    {/* Trait Badges */}
                    <div className="flex flex-wrap justify-center gap-2 mb-5">
                      {character.traits.map((trait) => (
                        <span
                          key={trait}
                          className="px-3 py-1 rounded-full text-xs font-semibold border"
                          style={{
                            borderColor: `${character.color}60`,
                            color: character.color,
                            backgroundColor: `${character.color}15`,
                          }}
                        >
                          {trait}
                        </span>
                      ))}
                    </div>

                    {/* Talk Button */}
                    <motion.button
                      onClick={() => toggleCharacter(character.id)}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className={`
                        w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300
                        ${isActive ? 'text-white' : 'text-white'}
                      `}
                      style={{
                        background: isActive
                          ? `linear-gradient(135deg, ${character.color}CC, ${character.color})`
                          : `${character.color}30`,
                        border: `1px solid ${character.color}50`,
                      }}
                    >
                      {isActive ? (
                        <>
                          <X size={16} />
                          Close Chat
                        </>
                      ) : (
                        <>
                          <MessageCircle size={16} />
                          Talk to {character.name}
                        </>
                      )}
                    </motion.button>

                    {/* Dialogue Section */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          variants={dialogueVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className="overflow-hidden"
                        >
                          {/* Speech Bubble */}
                          <div
                            className="relative rounded-2xl p-4 border"
                            style={{
                              backgroundColor: `${character.color}15`,
                              borderColor: `${character.color}40`,
                            }}
                          >
                            {/* Speech bubble arrow */}
                            <div
                              className="absolute -top-2 left-8 w-4 h-4 rotate-45 border-l border-t"
                              style={{
                                backgroundColor: `${character.color}15`,
                                borderColor: `${character.color}40`,
                              }}
                            />

                            <div className="flex items-start gap-3">
                              <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 mt-0.5"
                                style={{ backgroundColor: character.color }}
                              >
                                {character.avatar}
                              </div>
                              <div>
                                <p className="text-sm font-semibold mb-1" style={{ color: character.color }}>
                                  {character.name} says:
                                </p>
                                <p className="text-white/80 text-sm italic leading-relaxed">
                                  &ldquo;{character.dialogue}&rdquo;
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Audio Player with Live Voice Acting */}
                          <div className="mt-3">
                            <AudioPlayer
                              label="Introduction"
                              caption={character.dialogue}
                              characterName={character.name}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Team Summary */}
      <motion.div
        className="relative z-10 pb-16 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-center gap-3 mb-4">
              {characters.map((c) => (
                <motion.div
                  key={c.id}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white shadow-lg"
                  style={{
                    background: c.color,
                    boxShadow: `0 4px 16px ${c.color}40`,
                  }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: characters.indexOf(c) * 0.3,
                  }}
                >
                  {c.emoji}
                </motion.div>
              ))}
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              Together, they help Sophia conquer{' '}
              <span className="text-[#F5C94A]">Seven Worlds</span> and unlock the Final Door!
            </h3>
            <p className="text-white/60 text-sm">
              Each teacher brings a new subject quest and crystal to help Sophia return home.
            </p>

            <div className="flex justify-center gap-1 mt-4">
              {[...Array(7)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                >
                  <Star size={20} className="text-[#F5C94A] fill-[#F5C94A]" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
