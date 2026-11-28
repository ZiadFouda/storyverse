import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameContext } from '../contexts/GameContext';
import { GameButton, StarDisplay, DialogBubble } from '../components/ui/GameUI';
import AudioPlayer from '../components/AudioPlayer';
import Confetti from '../components/Confetti';
import { worldVocabulary, worldDiscoveries, characters } from '../data/gameData';
import { ArrowRight, CheckCircle, XCircle, HelpCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { playSuccessSound, playErrorSound, playFanfareSound, playClickSound } from '../utils/soundEffects';

const QUESTIONS = [
  { q: 'There are only 5 baskets of apples at the market, but 20 customers want to buy them. What will likely happen to the price?', options: ['Price goes up', 'Price goes down', 'Price stays the same', 'Apples disappear'], correct: 0, hint: 'When many people want something but there is very little of it available...', explanation: 'When demand (20 customers) is much higher than supply (5 baskets), prices go up! Many people competing for few items drives prices higher.' },
  { q: 'A farmer brings 100 baskets of oranges, but only 10 people want to buy them. What will likely happen to the price?', options: ['Price goes down', 'Price goes up', 'Price stays the same', 'The oranges grow bigger'], correct: 0, hint: 'When there is a LOT of something but not many people want it...', explanation: 'When supply (100 baskets) is much higher than demand (10 people), prices go down. The farmer may lower prices to sell more oranges.' },
  { q: 'What does "supply" mean?', options: ['How much of a product is available', 'How much people want a product', 'The color of a product', 'The weight of a product'], correct: 0, hint: 'Think about what the seller has on their shelves...', explanation: 'Supply means how much of a product is available for people to buy. It is about what sellers have to offer.' },
  { q: 'What does "demand" mean?', options: ['How much people want to buy a product', 'How much of a product is available', 'How big a product is', 'Where a product is made'], correct: 0, hint: 'Think about what the customers want...', explanation: 'Demand means how much people want to buy a product. When many people want something, demand is high!' },
  { q: 'If demand stays the same but supply increases, what usually happens to the price? (Assume other factors stay the same.)', options: ['Price goes down', 'Price goes up', 'Price stays the same', 'Supply disappears'], correct: 0, hint: 'If there is MORE of something available but the same number of people want it...', explanation: 'When supply increases but demand stays the same, prices usually fall. More products available means sellers may compete by lowering prices.' },
];

function MarketSimulator() {
  const [supply, setSupply] = useState(50);
  const [demand, setDemand] = useState(50);
  const basePrice = 10;
  const ratio = demand / Math.max(supply, 1);
  const price = Math.max(1, Math.round(basePrice * ratio));
  const trend = ratio > 1.2 ? 'up' : ratio < 0.8 ? 'down' : 'stable';

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 sm:p-6 border border-white/20 shadow-xl">
      <h3 className="text-base sm:text-lg font-black text-[#F5C94A] mb-4 text-center">🏪 Interactive Market Simulator</h3>
      <div className="grid grid-cols-1 sm:grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 sm:gap-6 mb-5">
        <div className="bg-white/5 p-3.5 sm:p-4 rounded-2xl border border-white/10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white text-xs sm:text-sm font-bold flex items-center gap-1.5">🧺 Supply (Baskets)</span>
            <span className="text-[#54C6A3] font-black text-sm sm:text-base">{supply}</span>
          </div>
          <input type="range" min="5" max="100" value={supply} onChange={e => setSupply(Number(e.target.value))}
            className="w-full accent-[#54C6A3] h-3 rounded-lg cursor-pointer py-2" />
          <div className="flex justify-between text-white/50 text-[10px] sm:text-xs mt-1"><span>Scarce (5)</span><span>Plenty (100)</span></div>
        </div>

        <div className="bg-white/5 p-3.5 sm:p-4 rounded-2xl border border-white/10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white text-xs sm:text-sm font-bold flex items-center gap-1.5">👥 Demand (Shoppers)</span>
            <span className="text-[#FF9478] font-black text-sm sm:text-base">{demand}</span>
          </div>
          <input type="range" min="5" max="100" value={demand} onChange={e => setDemand(Number(e.target.value))}
            className="w-full accent-[#FF9478] h-3 rounded-lg cursor-pointer py-2" />
          <div className="flex justify-between text-white/50 text-[10px] sm:text-xs mt-1"><span>Few (5)</span><span>Many (100)</span></div>
        </div>
      </div>

      <motion.div key={price} initial={{ scale: 0.95 }} animate={{ scale: 1 }}
        className={`text-center p-4 sm:p-5 rounded-2xl border-2 transition-all shadow-md ${
          trend === 'up' ? 'bg-red-500/20 border-red-400/40' : trend === 'down' ? 'bg-[#54C6A3]/20 border-[#54C6A3]/40' : 'bg-[#F5C94A]/20 border-[#F5C94A]/40'
        }`}>
        <p className="text-white/70 text-xs sm:text-sm font-medium mb-1">Calculated Market Price</p>
        <p className="text-3xl sm:text-3xl sm:text-5xl font-black text-white flex items-center justify-center gap-2">
          ${price}
          {trend === 'up' && <TrendingUp className="text-red-400" size={26} />}
          {trend === 'down' && <TrendingDown className="text-[#54C6A3]" size={26} />}
          {trend === 'stable' && <Minus className="text-[#F5C94A]" size={26} />}
        </p>
        <p className="text-white/90 text-xs sm:text-sm mt-2 leading-relaxed font-medium">
          {trend === 'up' && '📈 High demand + low supply = Price rises!'}
          {trend === 'down' && '📉 Low demand + plenty of supply = Price drops!'}
          {trend === 'stable' && '➡️ Balanced supply and demand = Stable price.'}
        </p>
      </motion.div>
      <p className="text-white/40 text-[10px] sm:text-xs text-center mt-3 italic">
        *Educational simulation for Grade 6 — assumes other economic factors remain equal.
      </p>
    </div>
  );
}

export default function World4() {
  const navigate = useNavigate();
  const { completeWorld, addBadge, addDiscovery, addVocabulary } = useGameContext();
  const [step, setStep] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [completed, setCompleted] = useState(false);

  const alex = characters[0]; const pixel = characters[1]; const nova = characters[2];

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
      setStep(5);
    }
  };

  const calcStars = () => { if (score === 5) return 3; if (score >= 3) return 2; if (score >= 1) return 1; return 0; };

  const handleComplete = () => {
    if (completed) return;
    setCompleted(true);
    playFanfareSound();
    completeWorld(4, calcStars(), score);
    addBadge({ id: 'market-manager', name: 'Market Manager', icon: '🏪' });
    worldDiscoveries[4].forEach(f => addDiscovery(f));
    worldVocabulary[4].forEach(v => addVocabulary(v));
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
    { icon: '🧺', title: 'Supply', text: 'Supply means how much of a product is available for people to buy at the market.' },
    { icon: '🙋', title: 'Demand', text: 'Demand means how much people want to buy a product. High interest = high demand!' },
    { icon: '📈', title: 'Prices Can Change', text: 'When demand increases while supply stays the same, prices may rise. When supply increases while demand stays the same, prices may fall.' },
    { icon: '⚖️', title: 'Balance Matters', text: 'These relationships assume other factors stay the same. In real life, many things can affect prices!' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#3d2e0a] via-[#8B6914] to-[#F5C94A] pt-16 sm:pt-20 relative overflow-x-hidden">
      {step === 5 && <Confetti count={40} />}

      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div key={i} className="absolute text-xl sm:text-2xl pointer-events-none" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3 + Math.random() * 2, delay: Math.random() * 2, repeat: Infinity }}>
          {['🍎', '🍊', '🍋', '🍇', '🍌', '🥕'][i % 6]}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-3 sm:px-6 pb-20">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center py-6 sm:py-12">
              <motion.div className="text-6xl sm:text-8xl mb-4 sm:mb-6" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>🏪</motion.div>
              <h1 className="text-2xl sm:text-4xl md:text-3xl sm:text-5xl font-black text-white mb-3 tracking-tight">Welcome to the<br /><span className="text-[#F5C94A]">Market Mystery!</span></h1>
              <div className="max-w-lg mx-auto mb-5 sm:mb-6">
                <DialogBubble character={alex} text="Wow, look at this busy market! Fruits everywhere! But why do the prices keep changing? Let's figure out this mystery!" />
              </div>
              <div className="max-w-md mx-auto mb-5 sm:mb-6">
                <AudioPlayer label="World Introduction" caption="Welcome to Market Mystery! Why do prices go up and down? Let's uncover the secrets of supply and demand!" characterName="Alex" />
              </div>
              <p className="text-white/60 text-[11px] sm:text-xs mb-4 italic">Note: Currently using Economics elective topic. Subject to teacher confirmation.</p>
              <GameButton variant="primary" size="lg" className="w-full sm:w-auto" onClick={() => setStep(1)}>Begin Mission 🏪</GameButton>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="story" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="py-6 sm:py-10 space-y-4 sm:space-y-6 max-w-lg mx-auto">
              <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-6">📖 The Price Puzzle</h2>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <DialogBubble character={alex} text="Yesterday apples cost $2, but today they cost $5! Why did the price go up so much?" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}>
                <DialogBubble character={pixel} text="Beep boop! My data shows that a storm destroyed many apple trees, so there are fewer apples available. But the same number of people want to buy them!" position="right" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 }}>
                <DialogBubble character={nova} text="That's the secret of supply and demand! When supply goes down but demand stays the same, prices tend to go up. Let me teach you how this works!" />
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="text-center pt-4">
                <GameButton variant="primary" className="w-full sm:w-auto" onClick={() => setStep(2)}>Continue <ArrowRight size={18} className="inline ml-1" /></GameButton>
              </motion.div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="learn" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="py-6 sm:py-8">
              <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-1">📊 Discover: Supply & Demand</h2>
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
              <div className="max-w-md mx-auto mb-6">
                <AudioPlayer label="Lesson Explanation" caption="Supply is how much is available, demand is how much people want it. Prices adjust based on balance!" characterName="Professor Nova" />
              </div>
              <div className="text-center mt-6">
                <GameButton variant="secondary" size="lg" className="w-full sm:w-auto" onClick={() => setStep(3)}>🎮 Try the Market Simulator!</GameButton>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="sim" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="py-6 sm:py-8">
              <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-2">🎮 Market Manager</h2>
              <p className="text-white/70 text-xs sm:text-sm text-center mb-6">Move the sliders to see how supply and demand affect prices!</p>
              <MarketSimulator />
              <div className="text-center mt-6">
                <GameButton variant="primary" size="lg" className="w-full sm:w-auto" onClick={() => setStep(4)}>📝 Start the Quiz!</GameButton>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="quiz" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="py-4 sm:py-8">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-2xl font-black text-white">🏪 Market Quiz</h2>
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
                    <h3 className="text-base sm:text-xl font-bold text-white mb-4 sm:mb-6 leading-snug">{QUESTIONS[quizIndex].q}</h3>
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
                      <p className="text-white text-xs sm:text-sm font-bold mb-1">{selected === QUESTIONS[quizIndex].correct ? '✅ Correct!' : '❌ Not quite!'}</p>
                      <p className="text-white/80 text-xs sm:text-sm leading-relaxed">{QUESTIONS[quizIndex].explanation}</p>
                    </motion.div>
                  )}
                  {answered && (
                    <div className="text-center mt-3">
                      <GameButton variant="primary" className="w-full sm:w-auto" onClick={nextQuestion}>{quizIndex < QUESTIONS.length - 1 ? 'Next Question →' : '🏆 See Results'}</GameButton>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="complete" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 sm:py-12 text-center" onAnimationComplete={handleComplete}>
              <motion.div className="text-6xl sm:text-7xl mb-3 sm:mb-4" animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }} transition={{ duration: 1 }}>🏆</motion.div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-1">Mission Complete!</h2>
              <p className="text-[#F5C94A] text-lg sm:text-xl font-bold mb-5 sm:mb-6">Market Mystery</p>
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/20 max-w-sm mx-auto mb-5 sm:mb-6 shadow-xl">
                <p className="text-white/60 text-xs sm:text-sm mb-1.5">Your Score</p>
                <p className="text-4xl sm:text-3xl sm:text-5xl font-black text-white mb-2">{score}/{QUESTIONS.length}</p>
                <StarDisplay count={calcStars()} size="lg" />
              </div>
              <div className="bg-[#F5C94A]/20 rounded-2xl p-3.5 sm:p-4 border border-[#F5C94A]/30 max-w-sm mx-auto mb-6 sm:mb-8">
                <p className="text-white font-bold text-xs sm:text-sm mb-1">🏅 Badge Earned!</p>
                <p className="text-2xl sm:text-3xl">🏪</p>
                <p className="text-[#F5C94A] font-bold text-sm sm:text-base">Market Manager</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center max-w-xs sm:max-w-md mx-auto flex-wrap">
                <motion.button
                  onClick={() => navigate('/battle/4')}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl font-black text-black text-base"
                  style={{ background: 'linear-gradient(135deg, #F39C12, #D68910)', boxShadow: '0 0 20px #F39C1266' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ boxShadow: ['0 0 15px #F39C1244', '0 0 35px #F39C1299', '0 0 15px #F39C1244'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⚔️ Fight Inflation Ivan!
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
