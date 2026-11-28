import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameContext } from '../../contexts/GameContext';
import {
  HPBar, BossCharacter, PlayerCharacter,
  AttackOption, BattleDialogue, ScreenFlash,
  Projectile, BattleResult, DamageNumber
} from '../../components/BattleUI';

// ═══════════════════════════════════════════════════════════════════════════
// BATTLE 3 — CALCULUS: The Slope Specter, Infinite Steepness
// ═══════════════════════════════════════════════════════════════════════════

const BOSS = {
  name: 'Slope Specter',
  emoji: '👻',
  color: '#1ABC9C',
  maxHp: 100,
  intro: "You dare enter Geometry Heights?! I will steepen these slopes to INFINITY and trap you forever! 👻",
  attackLines: [
    "Undefined slope! You're STUCK! 📈",
    "My curves are INFINITE! 🌀",
    "You can't differentiate your way out! 👻",
    "The tangent is MINE! 📉",
  ],
};

const ROUNDS = [
  {
    question: "📈 On a graph, a slope going UP from left to right is called...?",
    options: [
      { text: "🔽 Negative Slope", correct: false },
      { text: "➡️ Zero Slope", correct: false },
      { text: "🔼 Positive Slope", correct: true, damage: 25 },
      { text: "🌀 Undefined Slope", correct: false },
    ],
    correctMsg: "Positive Slope SLASH! You carved a path through the Specter! 📈⚡",
    wrongMsg: "Wrong! The ghost glides down a negative slope right into you! 💀",
    projectile: '📐',
  },
  {
    question: "📉 A perfectly horizontal line has a slope of...?",
    options: [
      { text: "🔢 1", correct: false },
      { text: "🔢 -1", correct: false },
      { text: "∞ Infinity", correct: false },
      { text: "0️⃣ Zero", correct: true, damage: 25 },
    ],
    correctMsg: "Zero slope! You froze the Specter in place with a flat beam! 🧊",
    wrongMsg: "No! The Specter drops off a steep cliff at you! 😱",
    projectile: '📏',
  },
  {
    question: "🧮 To find the slope between two points (0,0) and (4,8), you use...?",
    options: [
      { text: "📐 rise ÷ run = 8/4 = 2", correct: true, damage: 25 },
      { text: "📐 run ÷ rise = 4/8 = 0.5", correct: false },
      { text: "🔢 (4+8)/2 = 6", correct: false },
      { text: "🔢 8 × 4 = 32", correct: false },
    ],
    correctMsg: "Slope = 2! PERFECT CALCULATION! You split the ghost in two! 🗡️",
    wrongMsg: "Wrong! The ghost multiplies and attacks from all angles! 👻👻",
    projectile: '🗡️',
  },
  {
    question: "🌀 A vertical line has a slope that is...?",
    options: [
      { text: "🔢 Zero (0)", correct: false },
      { text: "🔢 Positive", correct: false },
      { text: "🔢 Negative", correct: false },
      { text: "∞ Undefined", correct: true, damage: 25 },
    ],
    correctMsg: "UNDEFINED — just like the Specter's existence! FINAL BLOW! 💥👻",
    wrongMsg: "No! The vertical slope wall FALLS on you! 🏔️",
    projectile: '💫',
  },
];

export default function Battle3() {
  const navigate = useNavigate();
  const { addBadge, completeWorld } = useGameContext();

  const [phase, setPhase] = useState('intro');
  const [round, setRound] = useState(0);
  const [playerHp, setPlayerHp] = useState(100);
  const [bossHp, setBossHp] = useState(BOSS.maxHp);
  const [dialogue, setDialogue] = useState({ text: BOSS.intro, speaker: 'boss' });
  const [answered, setAnswered] = useState(false);
  const [bossHurt, setBossHurt] = useState(false);
  const [playerHurt, setPlayerHurt] = useState(false);
  const [flashColor, setFlashColor] = useState(null);
  const [projectile, setProjectile] = useState(null);
  const [result, setResult] = useState(null);
  const [damageNumbers, setDamageNumbers] = useState([]);
  const [combo, setCombo] = useState(0);

  const showDamage = useCallback((value, x, color) => {
    const id = Date.now();
    setDamageNumbers(prev => [...prev, { id, value, x, color }]);
  }, []);

  const handleAnswer = useCallback((option) => {
    if (answered) return;
    setAnswered(true);
    const q = ROUNDS[round];
    if (option.correct) {
      const bonusDamage = combo >= 1 ? 10 : 0;
      const totalDmg = option.damage + bonusDamage;
      setCombo(c => c + 1);
      setDialogue({ text: q.correctMsg, speaker: 'player' });
      setProjectile({ emoji: q.projectile, dir: 'right' });
      setTimeout(() => {
        setBossHurt(true); setFlashColor(BOSS.color);
        showDamage(totalDmg, '65%', '#F5C94A');
        const newBossHp = Math.max(0, bossHp - totalDmg);
        setBossHp(newBossHp);
        setTimeout(() => { setBossHurt(false); setFlashColor(null); }, 500);
        setTimeout(() => {
          if (newBossHp <= 0) {
            setResult('victory');
            addBadge({ id: 'slope_slayer', name: '📐 Slope Slayer', desc: 'Defeated the Slope Specter!', emoji: '📐' });
            completeWorld(3, 3, 100);
          } else if (round + 1 < ROUNDS.length) {
            setRound(r => r + 1); setAnswered(false);
            setDialogue({ text: BOSS.attackLines[round % BOSS.attackLines.length], speaker: 'boss' });
          } else { setResult('victory'); addBadge({ id: 'slope_slayer', name: '📐 Slope Slayer', desc: 'Defeated the Slope Specter!', emoji: '📐' }); }
        }, 1200);
      }, 400);
    } else {
      setCombo(0);
      setDialogue({ text: q.wrongMsg, speaker: 'boss' });
      setProjectile({ emoji: '👻', dir: 'left' });
      setTimeout(() => {
        setPlayerHurt(true); setFlashColor('#FF4444');
        showDamage(20, '20%', '#FF4444');
        const newPHp = Math.max(0, playerHp - 20);
        setPlayerHp(newPHp);
        setTimeout(() => { setPlayerHurt(false); setFlashColor(null); }, 500);
        setTimeout(() => {
          if (newPHp <= 0) { setResult('defeat'); }
          else if (round + 1 < ROUNDS.length) {
            setRound(r => r + 1); setAnswered(false);
            setDialogue({ text: BOSS.attackLines[Math.floor(Math.random() * BOSS.attackLines.length)], speaker: 'boss' });
          } else { setResult(bossHp <= 0 ? 'victory' : 'defeat'); }
        }, 1200);
      }, 400);
    }
  }, [answered, round, bossHp, playerHp, combo, addBadge, completeWorld, showDamage]);

  const handleRetry = () => {
    setPhase('battle'); setRound(0); setPlayerHp(100); setBossHp(BOSS.maxHp);
    setDialogue({ text: BOSS.intro, speaker: 'boss' }); setAnswered(false); setResult(null); setCombo(0);
  };

  const stars = playerHp > 60 ? 3 : playerHp > 30 ? 2 : 1;

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'radial-gradient(ellipse at center, #001a1a 0%, #000d1a 50%, #000 100%)'
    }}>
      {/* Animated grid background (feels like a graph) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#1ABC9C 1px, transparent 1px), linear-gradient(90deg, #1ABC9C 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      {[...Array(12)].map((_, i) => (
        <motion.div key={i} className="absolute w-2 h-2 rounded-full"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, background: '#1ABC9C' }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
          transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4 }} />
      ))}

      <ScreenFlash active={!!flashColor} color={flashColor} />

      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div className="fixed inset-0 z-40 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(4px)' }}
            exit={{ opacity: 0 }}>
            <motion.div className="text-center px-6 max-w-lg"
              initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <motion.div className="text-8xl mb-4"
                animate={{ opacity: [1, 0.3, 1], y: [0, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}>
                {BOSS.emoji}
              </motion.div>
              <h1 className="text-3xl sm:text-5xl font-black mb-2" style={{ color: BOSS.color, textShadow: `0 0 30px ${BOSS.color}` }}>
                {BOSS.name}
              </h1>
              <p className="text-teal-300 text-lg mb-2 italic font-bold">Master of Infinite Steepness</p>
              <p className="text-white mb-6 text-sm">Use your Calculus knowledge to banish the ghost!</p>
              <div className="p-4 rounded-xl mb-6 italic text-teal-200" style={{ background: `${BOSS.color}22`, border: `1px solid ${BOSS.color}44` }}>
                "{BOSS.intro}"
              </div>
              <motion.button onClick={() => setPhase('battle')}
                className="px-8 py-4 rounded-2xl font-black text-xl text-white"
                style={{ background: `linear-gradient(135deg, ${BOSS.color}, #148F77)`, boxShadow: `0 0 30px ${BOSS.color}66` }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                ⚔️ FIGHT!
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === 'battle' && (
        <div className="relative z-10 p-3 sm:p-4 max-w-2xl mx-auto pt-4 sm:pt-6">
          <div className="text-center mb-4">
            <span className="font-bold text-sm" style={{ color: BOSS.color }}>📐 CALCULUS BATTLE • ROUND {round + 1}/{ROUNDS.length}</span>
            {combo >= 2 && <span className="ml-3 text-yellow-400 font-black animate-pulse">🔥 COMBO x{combo}!</span>}
          </div>
          <div className="flex gap-4 mb-6">
            <div className="flex-1"><HPBar current={playerHp} max={100} color="#54C6A3" label="🧭 Alex" /></div>
            <div className="flex-1"><HPBar current={bossHp} max={BOSS.maxHp} color={BOSS.color} label={`${BOSS.emoji} Specter`} side="right" /></div>
          </div>
          <div className="relative h-36 sm:h-48 md:h-56 rounded-2xl overflow-hidden mb-6"
            style={{ background: 'linear-gradient(180deg, #001a1a 0%, #000d1a 100%)', border: `2px solid ${BOSS.color}33` }}>
            {/* Graph grid overlay */}
            <div className="absolute inset-0 opacity-20"
              style={{ backgroundImage: 'linear-gradient(#1ABC9C 1px, transparent 1px), linear-gradient(90deg, #1ABC9C 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            {damageNumbers.map(d => (
              <DamageNumber key={d.id} value={d.value} x={d.x} color={d.color}
                onDone={() => setDamageNumbers(p => p.filter(x => x.id !== d.id))} />
            ))}
            {projectile && <Projectile active emoji={projectile.emoji} direction={projectile.dir} onDone={() => setProjectile(null)} />}
            <div className="absolute inset-0 flex items-center justify-between px-8">
              <PlayerCharacter isAttacking={projectile?.dir === 'right'} isHurt={playerHurt} />
              <BossCharacter emoji={BOSS.emoji} name={BOSS.name} isHurt={bossHurt} isDefeated={result === 'victory'} color={BOSS.color} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `${BOSS.color}44` }} />
          </div>
          <div className="flex justify-center mb-5">
            <BattleDialogue text={dialogue.text} speaker={dialogue.speaker} color={dialogue.speaker === 'boss' ? BOSS.color : '#54C6A3'} />
          </div>
          <div className="p-4 rounded-xl mb-4 text-white font-semibold text-center"
            style={{ background: `${BOSS.color}22`, border: `1px solid ${BOSS.color}44` }}>
            {ROUNDS[round].question}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ROUNDS[round].options.map((opt, i) => (
              <AttackOption key={i} option={opt} onSelect={handleAnswer} disabled={answered} index={i} />
            ))}
          </div>
        </div>
      )}
      <BattleResult result={result} bossName={BOSS.name} starsEarned={stars}
        onRetry={handleRetry} onContinue={() => navigate('/map')} />
    </div>
  );
}
