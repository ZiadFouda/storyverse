import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameContext } from '../contexts/GameContext';
import { GameButton, StarDisplay, DialogBubble } from '../components/ui/GameUI';
import AudioPlayer from '../components/AudioPlayer';
import Confetti from '../components/Confetti';
import { worldVocabulary, worldDiscoveries, characters } from '../data/gameData';
import { ArrowRight, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { playSuccessSound, playErrorSound, playFanfareSound, playClickSound } from '../utils/soundEffects';

const QUESTIONS = [
  { q: 'A boy kicks a soccer ball across the field. What type of force is the boy using?', options: ['Push', 'Pull', 'Gravity', 'Friction'], correct: 0, hint: 'When you kick something, your foot moves it away from you...', explanation: 'Kicking is a push! Your foot pushes the ball forward.' },
  { q: 'An apple falls from a tree to the ground. What force causes this?', options: ['Gravity', 'Push', 'Friction', 'Wind'], correct: 0, hint: 'What invisible force pulls everything toward the Earth?', explanation: 'Gravity is the force that pulls the apple (and everything else!) toward the ground.' },
  { q: 'A girl pulls a wagon with a rope. What type of force is she using?', options: ['Pull', 'Push', 'Gravity', 'Friction'], correct: 0, hint: 'She is using a rope to move the wagon toward her...', explanation: 'She is using a pulling force! The rope helps her pull the wagon.' },
  { q: 'Your shoes stop you from sliding on a wet floor. What force helps you?', options: ['Friction', 'Gravity', 'Push', 'Pull'], correct: 0, hint: 'This force happens when two surfaces rub together...', explanation: 'Friction between your shoe soles and the floor helps you grip and not slide!' },
  { q: 'You squeeze a soft clay ball and it changes shape. What did the force do?', options: ['Changed the shape of the object', 'Made it disappear', 'Made it heavier', 'Changed its color'], correct: 0, hint: 'Look at what happened to the clay — did it stay the same shape?', explanation: 'Forces can change the shape of objects! Squeezing is a push force that changed the clay\'s shape.' },
];

export default function World2() {
  const navigate = useNavigate();
  const { completeWorld, addBadge, addDiscovery, addVocabulary } = useGameContext();
  const [step, setStep] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [completed, setCompleted] = useState(false);

  const alex = characters[0];
  const pixel = characters[1];
  const nova = characters[2];

  const handleAnswer = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === QUESTIONS[quizIndex].correct) {
      setScore(s => s + 1);
      playSuccessSound();
    } else {
      playErrorSound();
    }
  };

  const nextQuestion = () => {
    playClickSound();
    if (quizIndex < QUESTIONS.length - 1) {
      setQuizIndex(q => q + 1);
      setSelected(null);
      setAnswered(false);
      setShowHint(false);
    } else {
      setStep(4);
    }
  };

  const calcStars = () => { if (score === 5) return 3; if (score >= 3) return 2; if (score >= 1) return 1; return 0; };

  const handleComplete = () => {
    if (completed) return;
    setCompleted(true);
    playFanfareSound();
    completeWorld(2, calcStars(), score);
    addBadge({ id: 'force-detective', name: 'Force Detective', icon: '🏝️' });
    worldDiscoveries[2].forEach(f => addDiscovery(f));
    worldVocabulary[2].forEach(v => addVocabulary(v));
  };

  const restart = () => {
    playClickSound();
    setStep(0);
    setQuizIndex(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setShowHint(false);
    setCompleted(false);
  };

  const factCards = [
    { icon: '👊', title: 'What is a Force?', text: 'A force is a push or a pull. When you kick a ball, you push it with your foot!' },
    { icon: '🏃', title: 'Forces Change Motion', text: 'Forces can make things speed up, slow down, change direction, or change shape.' },
    { icon: '🌍', title: 'Gravity', text: "Gravity is the force that pulls everything toward the Earth. That's why things fall down, not up!" },
    { icon: '🛑', title: 'Friction', text: 'Friction is a force that slows things down. It happens when two surfaces rub together, like your shoes on the floor.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a2820] via-[#1a6b50] to-[#54C6A3] pt-16 sm:pt-20 relative overflow-x-hidden">
      {step === 4 && <Confetti count={40} />}

      {/* Floating waves */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div key={i} className="absolute w-3 h-3 rounded-full bg-white/20 pointer-events-none"
          style={{ left: `${Math.random() * 100}%`, bottom: `${Math.random() * 30}%` }}
          animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
          transition={{ duration: 3 + Math.random() * 2, delay: Math.random() * 2, repeat: Infinity }}
        />
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-3 sm:px-6 pb-20">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center py-6 sm:py-12">
              <motion.div className="text-6xl sm:text-8xl mb-4 sm:mb-6" animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>🏝️</motion.div>
              <h1 className="text-2xl sm:text-4xl md:text-3xl sm:text-5xl font-black text-white mb-3 tracking-tight">Welcome to the<br /><span className="text-[#F5C94A]">Force Islands!</span></h1>
              <div className="max-w-lg mx-auto mb-5 sm:mb-6">
                <DialogBubble character={alex} text="Whoa! These islands are full of moving things — carts rolling, bridges swinging, balls bouncing. Something is making everything move!" />
              </div>
              <div className="max-w-md mx-auto mb-5 sm:mb-6">
                <AudioPlayer label="World Introduction" caption="Welcome to Force Islands! Discover pushes, pulls, gravity, and friction across these moving bridges!" characterName="Alex" />
              </div>
              <GameButton variant="secondary" size="lg" className="w-full sm:w-auto" onClick={() => setStep(1)}>Begin Mission 🏝️</GameButton>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="story" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="py-6 sm:py-10 space-y-4 sm:space-y-6 max-w-lg mx-auto">
              <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-6">📖 The Moving Islands</h2>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <DialogBubble character={alex} text="This bridge is so wobbly! Good thing my shoes have grip so I don't slip off. But what keeps me from sliding?" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}>
                <DialogBubble character={pixel} text="Beep boop! My sensors detect pushes and pulls all around! These are called forces. Friction between your shoes and the bridge keeps you safe!" position="right" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 }}>
                <DialogBubble character={nova} text="Exactly right! Forces are all around us. A force is simply a push or a pull. Let me teach you more about how forces work!" />
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="text-center pt-4">
                <GameButton variant="secondary" className="w-full sm:w-auto" onClick={() => setStep(2)}>Continue <ArrowRight size={18} className="inline ml-1" /></GameButton>
              </motion.div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="learn" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="py-6 sm:py-8">
              <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-1">💪 Discover: Forces</h2>
              <p className="text-white/60 text-xs sm:text-sm text-center mb-6">Professor Nova's Lesson</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {factCards.map((card, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/20 hover:bg-white/15 transition-colors">
                    <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{card.icon}</div>
                    <h3 className="text-base sm:text-lg font-bold text-[#F5C94A] mb-1.5">{card.title}</h3>
                    <p className="text-white/80 text-xs sm:text-sm leading-relaxed">{card.text}</p>
                  </motion.div>
                ))}
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                className="bg-[#54C6A3]/20 rounded-2xl p-4 sm:p-5 border border-[#54C6A3]/30 mb-6">
                <h3 className="text-sm sm:text-base font-bold text-[#54C6A3] mb-1">🌍 Real-Life Example</h3>
                <p className="text-white/90 text-xs sm:text-sm leading-relaxed">When you slide down a playground slide, gravity pulls you down while friction between you and the slide slows you down. Two forces working at the same time!</p>
              </motion.div>
              <div className="max-w-md mx-auto mb-6">
                <AudioPlayer label="Lesson Explanation" caption="A force is a push or a pull. Gravity pulls objects down, and friction slows them down!" characterName="Professor Nova" />
              </div>
              <div className="text-center mt-6">
                <GameButton variant="primary" size="lg" className="w-full sm:w-auto" onClick={() => setStep(3)}>🎮 Start the Challenge!</GameButton>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="quiz" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="py-4 sm:py-8">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-2xl font-black text-white">🔍 Force Detective</h2>
                <div className="bg-white/10 rounded-full px-3 py-1 text-white font-bold text-xs sm:text-sm">{quizIndex + 1} / {QUESTIONS.length}</div>
              </div>
              <div className="flex gap-1.5 sm:gap-2 mb-6 sm:mb-8">
                {QUESTIONS.map((_, i) => (
                  <div key={i} className={`h-2 flex-1 rounded-full transition-colors ${i < quizIndex ? 'bg-[#54C6A3]' : i === quizIndex ? 'bg-[#F5C94A]' : 'bg-white/20'}`} />
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={quizIndex} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                  <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-4 sm:p-6 border border-white/20 mb-4 sm:mb-6 shadow-xl">
                    <div className="bg-white/5 rounded-2xl p-3 sm:p-4 mb-4 border border-white/10">
                      <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-wider mb-1 font-bold">Scenario</p>
                      <p className="text-white font-medium text-xs sm:text-base leading-snug">{QUESTIONS[quizIndex].q}</p>
                    </div>
                    <div className="grid gap-2.5 sm:gap-3">
                      {QUESTIONS[quizIndex].options.map((opt, i) => {
                        let btnClass = 'bg-white/10 border-white/20 text-white hover:bg-white/20';
                        if (answered) {
                          if (i === QUESTIONS[quizIndex].correct) btnClass = 'bg-[#54C6A3]/30 border-[#54C6A3] text-white';
                          else if (i === selected && i !== QUESTIONS[quizIndex].correct) btnClass = 'bg-red-500/30 border-red-400 text-white';
                          else btnClass = 'bg-white/5 border-white/10 text-white/40';
                        }
                        return (
                          <motion.button key={i} whileHover={!answered ? { scale: 1.01 } : {}} whileTap={!answered ? { scale: 0.98 } : {}}
                            onClick={() => handleAnswer(i)}
                            className={`w-full text-left p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 font-medium transition-all flex items-center gap-3 text-xs sm:text-base cursor-pointer ${btnClass}`}>
                            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/15 flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0">{String.fromCharCode(65 + i)}</span>
                            <span className="flex-1 min-w-0 break-words">{opt}</span>
                            {answered && i === QUESTIONS[quizIndex].correct && <CheckCircle size={18} className="ml-auto text-[#54C6A3] flex-shrink-0" />}
                            {answered && i === selected && i !== QUESTIONS[quizIndex].correct && <XCircle size={18} className="ml-auto text-red-400 flex-shrink-0" />}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                  {!answered && (
                    <button onClick={() => { playClickSound(); setShowHint(!showHint); }} className="flex items-center gap-2 text-[#F5C94A] hover:text-[#e5b93a] text-xs sm:text-sm font-bold mb-4 cursor-pointer">
                      <HelpCircle size={16} /> {showHint ? 'Hide Hint' : 'Need a Hint?'}
                    </button>
                  )}
                  <AnimatePresence>
                    {showHint && !answered && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        className="bg-[#F5C94A]/20 rounded-2xl p-3.5 sm:p-4 border border-[#F5C94A]/30 mb-4 overflow-hidden">
                        <p className="text-white text-xs sm:text-sm">🤖 <strong>Pixel says:</strong> {QUESTIONS[quizIndex].hint}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {answered && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className={`rounded-2xl p-3.5 sm:p-4 border mb-4 ${selected === QUESTIONS[quizIndex].correct ? 'bg-[#54C6A3]/20 border-[#54C6A3]/30' : 'bg-red-500/20 border-red-400/30'}`}>
                      <p className="text-white text-xs sm:text-sm font-bold mb-1">{selected === QUESTIONS[quizIndex].correct ? '✅ Correct! Great job!' : '❌ Not quite right!'}</p>
                      <p className="text-white/80 text-xs sm:text-sm leading-relaxed">{QUESTIONS[quizIndex].explanation}</p>
                    </motion.div>
                  )}
                  {answered && (
                    <div className="text-center mt-3">
                      <GameButton variant="primary" className="w-full sm:w-auto" onClick={nextQuestion}>
                        {quizIndex < QUESTIONS.length - 1 ? 'Next Question →' : '🏆 See Results'}
                      </GameButton>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="complete" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 sm:py-12 text-center" onAnimationComplete={handleComplete}>
              <motion.div className="text-6xl sm:text-7xl mb-3 sm:mb-4" animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }} transition={{ duration: 1 }}>🏆</motion.div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-1">Mission Complete!</h2>
              <p className="text-[#54C6A3] text-lg sm:text-xl font-bold mb-5 sm:mb-6">Force Islands</p>
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/20 max-w-sm mx-auto mb-5 sm:mb-6 shadow-xl">
                <p className="text-white/60 text-xs sm:text-sm mb-1.5">Your Score</p>
                <p className="text-4xl sm:text-3xl sm:text-5xl font-black text-white mb-2">{score}/{QUESTIONS.length}</p>
                <StarDisplay count={calcStars()} size="lg" />
              </div>
              <div className="bg-[#54C6A3]/20 rounded-2xl p-3.5 sm:p-4 border border-[#54C6A3]/30 max-w-sm mx-auto mb-6 sm:mb-8">
                <p className="text-white font-bold text-xs sm:text-sm mb-1">🏅 Badge Earned!</p>
                <p className="text-2xl sm:text-3xl">🏝️</p>
                <p className="text-[#54C6A3] font-bold text-sm sm:text-base">Force Detective</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center max-w-xs sm:max-w-md mx-auto flex-wrap">
                <motion.button
                  onClick={() => navigate('/battle/2')}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl font-black text-white text-base"
                  style={{ background: 'linear-gradient(135deg, #E74C3C, #922B21)', boxShadow: '0 0 20px #E74C3C66' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ boxShadow: ['0 0 15px #E74C3C44', '0 0 35px #E74C3C99', '0 0 15px #E74C3C44'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⚔️ Fight Lord Friction!
                </motion.button>
                <GameButton variant="secondary" className="w-full sm:w-auto" onClick={() => navigate('/map')}>🗺️ Return to Map</GameButton>
                <GameButton variant="ghost" className="w-full sm:w-auto" onClick={restart}>🔄 Play Again</GameButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
