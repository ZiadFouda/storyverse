import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GameButton, DialogBubble } from '../components/ui/GameUI';
import AudioPlayer from '../components/AudioPlayer';
import { characters } from '../data/gameData';
import { playClickSound } from '../utils/soundEffects';
import { Wrench, Cog, Sparkles, ArrowLeft } from 'lucide-react';

export default function World5() {
  const navigate = useNavigate();
  const [gearSpeed, setGearSpeed] = useState(6);
  const alex = characters[0];
  const pixel = characters[1];
  const nova = characters[2];

  const spinFaster = () => {
    playClickSound();
    setGearSpeed(s => Math.max(1, s - 1));
  };

  const resetGears = () => {
    playClickSound();
    setGearSpeed(6);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a2e] via-[#2d2d4a] to-[#173D72] pt-16 sm:pt-20 relative overflow-hidden px-3 sm:px-6">
      {/* Interactive floating gears */}
      {['⚙️', '🔩', '🔧', '🛠️', '⚙️'].map((gear, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl sm:text-5xl opacity-20 pointer-events-none select-none"
          style={{ left: `${15 + i * 18}%`, top: `${15 + (i % 3) * 25}%` }}
          animate={{ rotate: 360 }}
          transition={{ duration: gearSpeed + i * 1.5, repeat: Infinity, ease: 'linear' }}
        >
          {gear}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto pb-20">
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} className="text-center py-6 sm:py-12">
          {/* Main animated icon */}
          <motion.div
            className="text-6xl sm:text-8xl mb-4 sm:mb-6 inline-block cursor-pointer"
            animate={{ rotate: 360 }}
            transition={{ duration: gearSpeed, repeat: Infinity, ease: 'linear' }}
            onClick={spinFaster}
            title="Click to spin the gears faster!"
          >
            ⚙️
          </motion.div>

          <h1 className="text-3xl sm:text-4xl md:text-3xl sm:text-5xl font-black text-white mb-2 tracking-tight">
            Mechanics Workshop
          </h1>
          <p className="text-[#54C6A3] text-sm sm:text-base font-bold mb-5 sm:mb-6">
            Subject: Mechanics Elective
          </p>

          {/* Coming Soon Notice Card */}
          <div className="bg-[#F5C94A]/15 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-[#F5C94A]/30 max-w-md mx-auto mb-6 sm:mb-8 shadow-xl">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#F5C94A] font-bold bg-[#F5C94A]/20 px-3 py-1 rounded-full mb-2">
              <Sparkles size={14} /> Workshop Under Construction
            </div>
            <p className="text-xl sm:text-2xl font-black text-white mb-2">🚧 Coming Soon!</p>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
              This world is reserved for the Mechanics elective. The exact lesson topic (e.g. simple machines, levers, pulleys, or gears) is currently awaiting teacher confirmation.
            </p>
          </div>

          {/* Interactive Gear Tester */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 max-w-sm mx-auto mb-6 sm:mb-8 border border-white/15 shadow-lg">
            <p className="text-white text-xs sm:text-sm font-bold mb-2">🕹️ Interactive Gear Speed: {gearSpeed}s</p>
            <div className="flex gap-2 justify-center">
              <button
                onClick={spinFaster}
                className="px-4 py-2 bg-[#54C6A3] hover:bg-[#44b693] text-white text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer shadow-md"
              >
                ⚡ Spin Faster
              </button>
              <button
                onClick={resetGears}
                className="px-4 py-2 bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer"
              >
                Reset Speed
              </button>
            </div>
          </div>

          {/* Character Dialogues */}
          <div className="max-w-lg mx-auto space-y-3 sm:space-y-4 mb-6 sm:mb-8 text-left">
            <DialogBubble
              character={alex}
              text="This workshop looks amazing! I can see gears, levers, pulleys, and all sorts of machines. I can't wait to start building!"
            />
            <DialogBubble
              character={pixel}
              text="Beep boop! My sensors detect lots of mechanical devices here. Once our teacher confirms the lesson, I will calibrate our interactive tests!"
              position="right"
            />
          </div>

          {/* Audio Explanation */}
          <div className="max-w-md mx-auto mb-6 sm:mb-8">
            <AudioPlayer
              label="Workshop Preview"
              caption="Welcome to the Mechanics Workshop! We are preparing exciting simple machines and gear puzzles for our next expedition!"
              characterName="Pixel"
            />
          </div>

          {/* Editable Placeholder Note */}
          <div className="bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/10 max-w-md mx-auto mb-6 sm:mb-8 text-left">
            <p className="text-white/40 text-xs sm:text-sm leading-relaxed italic">
              <strong>[Editable Placeholder]</strong> The Mechanics elective lesson content will be added here once confirmed by our teacher. This section is structured to immediately receive educational concept cards, real-life examples, and a mini-game challenge.
            </p>
          </div>

          {/* Action Button */}
          <div className="flex justify-center">
            <GameButton variant="secondary" size="lg" onClick={() => navigate('/map')}>
              <ArrowLeft size={18} /> Return to Map
            </GameButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
