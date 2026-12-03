import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameContext } from '../contexts/GameContext';
import { GameButton, StarDisplay, DialogBubble } from './ui/GameUI';
import AudioPlayer from './AudioPlayer';
import Confetti from './Confetti';
import { worldVocabulary, worldDiscoveries, characters } from '../data/gameData';
import { ArrowRight, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { playSuccessSound, playErrorSound, playFanfareSound, playClickSound } from '../utils/soundEffects';

export default function WorldLessonTemplate({
  worldId,
  emoji,
  titlePrefix,
  titleHighlight,
  bgGradient,
  teacherId,
  storyTitle,
  introAudioCaption,
  storyLines,
  lessonHeading,
  factCards,
  realLifeTitle,
  realLifeText,
  lessonAudioCaption,
  quizTitle,
  questions,
  badge,
  battleLabel,
}) {
  const navigate = useNavigate();
  const { completeWorld, addBadge, addDiscovery, addVocabulary } = useGameContext();
  const [step, setStep] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [completed, setCompleted] = useState(false);

  const sophia = characters.find(c => c.id === 'sophia') || characters[0];
  const milo = characters.find(c => c.id === 'milo') || characters[1];
  const teacher = characters.find(c => c.id === teacherId) || characters[3];

  const getChar = (speaker) => {
    if (speaker === 'sophia') return sophia;
    if (speaker === 'milo') return milo;
    return teacher;
  };

  const handleAnswer = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[quizIndex].correct) {
      setScore(s => s + 1);
      playSuccessSound();
    } else {
      playErrorSound();
    }
  };

  const nextQuestion = () => {
    playClickSound();
    if (quizIndex < questions.length - 1) {
      setQuizIndex(q => q + 1);
      setSelected(null);
      setAnswered(false);
      setShowHint(false);
    } else {
      setStep(4);
    }
  };

  const calcStars = () => {
    if (score === questions.length) return 3;
    if (score >= 3) return 2;
    if (score >= 1) return 1;
    return 0;
  };

  const handleComplete = () => {
    if (completed) return;
    setCompleted(true);
    playFanfareSound();
    const stars = calcStars();
    completeWorld(worldId, stars, score);
    addBadge(badge);
    (worldDiscoveries[worldId] || []).forEach(f => addDiscovery(f));
    (worldVocabulary[worldId] || []).forEach(v => addVocabulary(v));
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

  return (
    <div className={`min-h-screen ${bgGradient} pt-16 sm:pt-20 relative overflow-x-hidden`}>
      {step === 4 && <Confetti count={40} />}

      {Array.from({ length: 18 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#F5C94A] pointer-events-none"
          style={{ left: `${(i * 17 + 7) % 100}%`, top: `${(i * 23 + 11) % 100}%` }}
          animate={{ y: [0, -25, 0], opacity: [0.25, 0.85, 0.25], scale: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5 + (i % 3), delay: (i % 4) * 0.4, repeat: Infinity }}
        />
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-3 sm:px-6 pb-20">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-6 sm:py-12"
            >
              <motion.div
                className="text-6xl sm:text-8xl mb-4 sm:mb-6"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {emoji}
              </motion.div>
              <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 tracking-tight">
                {titlePrefix}
                <br />
                <span className="text-[#F5C94A]">{titleHighlight}</span>
              </h1>
              <div className="max-w-lg mx-auto mb-5 sm:mb-6">
                <DialogBubble character={teacher} text={introAudioCaption} />
              </div>
              <div className="max-w-md mx-auto mb-5 sm:mb-6">
                <AudioPlayer
                  label={`Level ${worldId} Introduction`}
                  caption={introAudioCaption}
                  characterName={teacher.name}
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <GameButton variant="primary" size="lg" className="w-full sm:w-auto" onClick={() => setStep(1)}>
                  Begin Quest {emoji}
                </GameButton>
                <motion.button
                  onClick={() => { playClickSound(); navigate(`/game/${worldId}`); }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-black text-black text-base cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #F5C94A, #e5a800)', boxShadow: '0 0 22px #F5C94A66' }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  🎮 Jump to 3D Quest
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="story"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-6 sm:py-10 space-y-4 sm:space-y-6 max-w-lg mx-auto"
            >
              <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-6">{storyTitle}</h2>
              {storyLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: line.position === 'right' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.35 }}
                >
                  <DialogBubble
                    character={getChar(line.speaker)}
                    text={line.text}
                    position={line.position || 'left'}
                  />
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: storyLines.length * 0.35 }}
                className="text-center pt-4"
              >
                <GameButton variant="primary" onClick={() => setStep(2)}>
                  Continue <ArrowRight size={18} className="inline ml-1" />
                </GameButton>
              </motion.div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-6 sm:py-8"
            >
              <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-1">{lessonHeading}</h2>
              <p className="text-white/60 text-xs sm:text-sm text-center mb-6">{teacher.name}'s Lesson</p>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 mb-6">
                {factCards.map((card, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/20 hover:bg-white/15 transition-colors"
                  >
                    <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{card.icon}</div>
                    <h3 className="text-base sm:text-lg font-bold text-[#F5C94A] mb-1.5">{card.title}</h3>
                    <p className="text-white/80 text-xs sm:text-sm leading-relaxed">{card.text}</p>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="bg-[#F5C94A]/20 rounded-2xl p-4 sm:p-5 border border-[#F5C94A]/30 mb-6"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#F5C94A] mb-1">{realLifeTitle}</h3>
                <p className="text-white/90 text-xs sm:text-sm leading-relaxed">{realLifeText}</p>
              </motion.div>
              <div className="max-w-md mx-auto mb-6">
                <AudioPlayer label="Lesson Explanation" caption={lessonAudioCaption} characterName={teacher.name} />
              </div>
              <div className="text-center mt-6">
                <GameButton variant="secondary" size="lg" className="w-full sm:w-auto" onClick={() => setStep(3)}>
                  🎯 Start the Story Quiz!
                </GameButton>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-4 sm:py-8"
            >
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-2xl font-black text-white">{quizTitle}</h2>
                <div className="bg-white/10 rounded-full px-3 py-1 text-white font-bold text-xs sm:text-sm">
                  {quizIndex + 1} / {questions.length}
                </div>
              </div>
              <div className="flex gap-1.5 sm:gap-2 mb-6 sm:mb-8">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded-full transition-colors ${
                      i < quizIndex ? 'bg-[#54C6A3]' : i === quizIndex ? 'bg-[#F5C94A]' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={quizIndex}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-4 sm:p-6 border border-white/20 mb-4 sm:mb-6 shadow-xl">
                    <h3 className="text-base sm:text-xl font-bold text-white mb-4 sm:mb-6 leading-snug">
                      {questions[quizIndex].q}
                    </h3>
                    <div className="grid gap-2.5 sm:gap-3">
                      {questions[quizIndex].options.map((opt, i) => {
                        let btnClass = 'bg-white/10 border-white/20 text-white hover:bg-white/20';
                        if (answered) {
                          if (i === questions[quizIndex].correct) btnClass = 'bg-[#54C6A3]/30 border-[#54C6A3] text-white';
                          else if (i === selected && i !== questions[quizIndex].correct)
                            btnClass = 'bg-red-500/30 border-red-400 text-white';
                          else btnClass = 'bg-white/5 border-white/10 text-white/40';
                        }
                        return (
                          <motion.button
                            key={i}
                            whileHover={!answered ? { scale: 1.01 } : {}}
                            whileTap={!answered ? { scale: 0.98 } : {}}
                            onClick={() => handleAnswer(i)}
                            className={`w-full text-left p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 font-medium transition-all flex items-center gap-3 text-xs sm:text-base cursor-pointer ${btnClass}`}
                          >
                            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/15 flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0">
                              {String.fromCharCode(65 + i)}
                            </span>
                            <span className="flex-1 min-w-0 break-words">{opt}</span>
                            {answered && i === questions[quizIndex].correct && (
                              <CheckCircle size={18} className="ml-auto text-[#54C6A3] flex-shrink-0" />
                            )}
                            {answered && i === selected && i !== questions[quizIndex].correct && (
                              <XCircle size={18} className="ml-auto text-red-400 flex-shrink-0" />
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                  {!answered && (
                    <button
                      onClick={() => { playClickSound(); setShowHint(!showHint); }}
                      className="flex items-center gap-2 text-[#F5C94A] hover:text-[#e5b93a] text-xs sm:text-sm font-bold mb-4 cursor-pointer"
                    >
                      <HelpCircle size={16} /> {showHint ? 'Hide Hint' : 'Ask Milo for a Hint'}
                    </button>
                  )}
                  <AnimatePresence>
                    {showHint && !answered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-[#F5C94A]/20 rounded-2xl p-3.5 sm:p-4 border border-[#F5C94A]/30 mb-4 overflow-hidden"
                      >
                        <p className="text-white text-xs sm:text-sm">
                          🐱 <strong>Milo says:</strong> {questions[quizIndex].hint}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {answered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`rounded-2xl p-3.5 sm:p-4 border mb-4 ${
                        selected === questions[quizIndex].correct
                          ? 'bg-[#54C6A3]/20 border-[#54C6A3]/30'
                          : 'bg-red-500/20 border-red-400/30'
                      }`}
                    >
                      <p className="text-white text-xs sm:text-sm font-bold mb-1">
                        {selected === questions[quizIndex].correct ? '✅ Correct! Great job, Sophia!' : '❌ Not quite right!'}
                      </p>
                      <p className="text-white/80 text-xs sm:text-sm leading-relaxed">{questions[quizIndex].explanation}</p>
                    </motion.div>
                  )}
                  {answered && (
                    <div className="text-center mt-3">
                      <GameButton variant="primary" className="w-full sm:w-auto" onClick={nextQuestion}>
                        {quizIndex < questions.length - 1 ? 'Next Question →' : '💎 Collect Crystal'}
                      </GameButton>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 sm:py-12 text-center"
              onAnimationComplete={handleComplete}
            >
              <motion.div
                className="text-6xl sm:text-7xl mb-3 sm:mb-4"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 1 }}
              >
                💎
              </motion.div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-1">Level {worldId} Complete!</h2>
              <p className="text-[#F5C94A] text-lg sm:text-xl font-bold mb-5 sm:mb-6">{titleHighlight}</p>
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/20 max-w-sm mx-auto mb-5 sm:mb-6 shadow-xl">
                <p className="text-white/60 text-xs sm:text-sm mb-1.5">Your Score</p>
                <p className="text-4xl sm:text-5xl font-black text-white mb-2">
                  {score}/{questions.length}
                </p>
                <StarDisplay count={calcStars()} size="lg" />
                <p className="text-white/70 mt-3 text-xs sm:text-sm leading-relaxed">
                  {calcStars() === 3
                    ? `Perfect! ${teacher.name} and Milo are proud of you!`
                    : calcStars() >= 2
                    ? 'Great job! You earned this level’s crystal!'
                    : 'Good try! Replay to earn all 3 stars!'}
                </p>
              </div>
              <div className="bg-[#F5C94A]/20 rounded-2xl p-3.5 sm:p-4 border border-[#F5C94A]/30 max-w-sm mx-auto mb-6 sm:mb-8">
                <p className="text-white font-bold text-xs sm:text-sm mb-1">🏅 Badge & Crystal Earned!</p>
                <p className="text-2xl sm:text-3xl">{badge.icon}</p>
                <p className="text-[#F5C94A] font-bold text-sm sm:text-base">{badge.name}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center max-w-xs sm:max-w-md mx-auto flex-wrap">
                <motion.button
                  onClick={() => navigate(`/game/${worldId}`)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl font-black text-black text-base cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #F5C94A, #e5a800)', boxShadow: '0 0 25px #F5C94A88' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  🎮 Play 3D Quest!
                </motion.button>
                <motion.button
                  onClick={() => navigate(`/battle/${worldId}`)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl font-black text-white text-base cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #9B59B6, #6C3483)', boxShadow: '0 0 20px #9B59B666' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ⚔️ {battleLabel}
                </motion.button>
                <GameButton variant="secondary" className="w-full sm:w-auto" onClick={() => navigate('/map')}>
                  🗺️ Return to Map
                </GameButton>
                <GameButton variant="ghost" className="w-full sm:w-auto" onClick={restart}>
                  🔄 Play Again
                </GameButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
