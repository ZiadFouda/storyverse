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
// BATTLE 1 — CHEMISTRY: Baron Void, the Matter Destroyer
// ═══════════════════════════════════════════════════════════════════════════

const BOSS = {
  name: 'Baron Void',
  emoji: '👾',
  color: '#9B59B6',
  maxHp: 100,
  intro: "MUHAHAHA! I will unmake all matter! Atoms? MEANINGLESS! 👾",
  attackLines: [
    "Feel the void, little explorer! 🌑",
    "Your atoms are MINE! 💀",
    "Nothing can stop the Baron! 👾",
    "You can't chemistry your way out of THIS! ☠️",
  ],
  defeatLine: "No... impossible! The atoms... they're stable! 😱",
};

const ROUNDS = [
  {
    question: "⚗️ What is the smallest particle of an element that keeps its chemical properties?",
    options: [
      { text: "🔬 An Atom", correct: true, damage: 25 },
      { text: "🧪 A Molecule", correct: false },
      { text: "🔷 A Cell", correct: false },
      { text: "🌊 A Wave", correct: false },
    ],
    correctMsg: "Correct! You fired an ATOM BEAM at Baron Void! ⚡",
    wrongMsg: "Wrong! Baron Void laughs and shoots dark matter at you! 💥",
    projectile: '⚛️',
  },
  {
    question: "🔥 Which state of matter has particles packed tightly together and cannot flow?",
    options: [
      { text: "💧 Liquid", correct: false },
      { text: "🌫️ Gas", correct: false },
      { text: "🧱 Solid", correct: true, damage: 25 },
      { text: "🌋 Plasma", correct: false },
    ],
    correctMsg: "Yes! Solid matter BLOCKS Baron Void's dark energy! 🛡️",
    wrongMsg: "No! He dissolved your shield into nothingness! 💀",
    projectile: '🧱',
  },
  {
    question: "⚡ What do you call the process of a solid turning directly into a gas?",
    options: [
      { text: "💨 Evaporation", correct: false },
      { text: "🧊 Freezing", correct: false },
      { text: "✨ Sublimation", correct: true, damage: 25 },
      { text: "🫧 Condensation", correct: false },
    ],
    correctMsg: "SUBLIMATION STRIKE! Baron Void's armor crumbles! 💥",
    wrongMsg: "Wrong phase! Baron Void absorbs your attack! 😈",
    projectile: '✨',
  },
  {
    question: "🔑 What is the chemical symbol for water?",
    options: [
      { text: "🧪 HO", correct: false },
      { text: "💧 H₂O", correct: true, damage: 25 },
      { text: "🫧 OH₂", correct: false },
      { text: "⚗️ H₂O₂", correct: false },
    ],
    correctMsg: "H₂O CANNON FIRED! Baron Void melts in water! 💦🎉",
    wrongMsg: "Wrong formula! The void grows stronger! 👿",
    projectile: '💧',
  },
];

export default function Battle1() {
  const navigate = useNavigate();
  const { addBadge, completeWorld, progress } = useGameContext();

  const [phase, setPhase] = useState('intro'); // intro | battle | result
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
      setDialogue({ text: q.correctMsg + (bonusDamage ? ` COMBO +${bonusDamage}!` : ''), speaker: 'player' });
      setProjectile({ emoji: q.projectile, dir: 'right' });
      setTimeout(() => {
        setBossHurt(true);
        setFlashColor('#9B59B6');
        showDamage(totalDmg, '65%', '#F5C94A');
        const newBossHp = Math.max(0, bossHp - totalDmg);
        setBossHp(newBossHp);
        setTimeout(() => { setBossHurt(false); setFlashColor(null); }, 500);
        setTimeout(() => {
          if (newBossHp <= 0) {
            setResult('victory');
            addBadge({ id: 'baron_void_slayer', name: '⚗️ Baron Void Slayer', desc: 'Defeated Baron Void with Chemistry!', emoji: '⚗️' });
            completeWorld(1, 3, 100);
          } else if (round + 1 < ROUNDS.length) {
            setRound(r => r + 1);
            setAnswered(false);
            setDialogue({ text: BOSS.attackLines[round % BOSS.attackLines.length], speaker: 'boss' });
          } else {
            setResult('victory');
            addBadge({ id: 'baron_void_slayer', name: '⚗️ Baron Void Slayer', desc: 'Defeated Baron Void with Chemistry!', emoji: '⚗️' });
          }
        }, 1200);
      }, 400);
    } else {
      setCombo(0);
      const bossDmg = 20;
      setDialogue({ text: q.wrongMsg, speaker: 'boss' });
      setProjectile({ emoji: '🌑', dir: 'left' });
      setTimeout(() => {
        setPlayerHurt(true);
        setFlashColor('#FF4444');
        showDamage(bossDmg, '20%', '#FF4444');
        const newPHp = Math.max(0, playerHp - bossDmg);
        setPlayerHp(newPHp);
        setTimeout(() => { setPlayerHurt(false); setFlashColor(null); }, 500);
        setTimeout(() => {
          if (newPHp <= 0) {
            setResult('defeat');
          } else if (round + 1 < ROUNDS.length) {
            setRound(r => r + 1);
            setAnswered(false);
            setDialogue({ text: BOSS.attackLines[Math.floor(Math.random() * BOSS.attackLines.length)], speaker: 'boss' });
          } else {
            setResult(bossHp <= 0 ? 'victory' : 'defeat');
          }
        }, 1200);
      }, 400);
    }
  }, [answered, round, bossHp, playerHp, combo, addBadge, completeWorld, showDamage]);

  const handleRetry = () => {
    setPhase('battle'); setRound(0); setPlayerHp(100); setBossHp(BOSS.maxHp);
    setDialogue({ text: BOSS.intro, speaker: 'boss' }); setAnswered(false);
    setResult(null); setCombo(0);
  };

  const stars = playerHp > 60 ? 3 : playerHp > 30 ? 2 : 1;

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'radial-gradient(ellipse at top, #1a0533 0%, #0d001a 50%, #000 100%)'
    }}>
      {/* Animated bg particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-purple-400"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4 }}
          />
        ))}
      </div>

      <ScreenFlash active={!!flashColor} color={flashColor} />

      {/* INTRO PHASE */}
      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div className="fixed inset-0 z-40 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(4px)' }}
            exit={{ opacity: 0 }}>
            <motion.div className="text-center px-6 max-w-lg"
              initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <motion.div className="text-8xl mb-4"
                animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}>
                {BOSS.emoji}
              </motion.div>
              <h1 className="text-3xl sm:text-5xl font-black mb-2" style={{ color: BOSS.color, textShadow: `0 0 30px ${BOSS.color}` }}>
                {BOSS.name}
              </h1>
              <p className="text-purple-300 text-lg mb-2 italic font-bold">The Matter Destroyer</p>
              <p className="text-white mb-6 text-sm">Use your Chemistry knowledge to defeat him!</p>
              <div className="p-4 rounded-xl mb-6 italic text-purple-200" style={{ background: `${BOSS.color}22`, border: `1px solid ${BOSS.color}44` }}>
                "{BOSS.intro}"
              </div>
              <motion.button onClick={() => setPhase('battle')}
                className="px-8 py-4 rounded-2xl font-black text-xl text-white"
                style={{ background: `linear-gradient(135deg, ${BOSS.color}, #6C3483)`, boxShadow: `0 0 30px ${BOSS.color}66` }}
                whileHover={{ scale: 1.05, boxShadow: `0 0 50px ${BOSS.color}99` }}
                whileTap={{ scale: 0.95 }}>
                ⚔️ FIGHT!
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BATTLE PHASE */}
      {phase === 'battle' && (
        <div className="relative z-10 p-3 sm:p-4 max-w-2xl mx-auto pt-4 sm:pt-6">
          {/* Round indicator */}
          <div className="text-center mb-4">
            <span className="text-purple-400 font-bold text-sm">⚗️ CHEMISTRY BATTLE • ROUND {round + 1}/{ROUNDS.length}</span>
            {combo >= 2 && <span className="ml-3 text-yellow-400 font-black animate-pulse">🔥 COMBO x{combo}!</span>}
          </div>

          {/* HP Bars */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1"><HPBar current={playerHp} max={100} color="#54C6A3" label="🧭 Alex" /></div>
            <div className="flex-1"><HPBar current={bossHp} max={BOSS.maxHp} color={BOSS.color} label={`${BOSS.emoji} Baron`} side="right" /></div>
          </div>

          {/* Battle Arena */}
          <div className="relative h-36 sm:h-48 md:h-56 rounded-2xl overflow-hidden mb-6"
            style={{ background: 'linear-gradient(180deg, #1a0533 0%, #0d001a 100%)', border: '2px solid #9B59B633' }}>
            {/* Damage numbers */}
            {damageNumbers.map(d => (
              <DamageNumber key={d.id} value={d.value} x={d.x} color={d.color}
                onDone={() => setDamageNumbers(p => p.filter(x => x.id !== d.id))} />
            ))}
            {/* Projectile */}
            {projectile && <Projectile active emoji={projectile.emoji} direction={projectile.dir}
              onDone={() => setProjectile(null)} />}
            {/* Characters */}
            <div className="absolute inset-0 flex items-center justify-between px-8">
              <PlayerCharacter isAttacking={projectile?.dir === 'right'} isHurt={playerHurt} hp={playerHp} maxHp={100} />
              <BossCharacter emoji={BOSS.emoji} name={BOSS.name} isHurt={bossHurt}
                isDefeated={result === 'victory'} color={BOSS.color} />
            </div>
            {/* Ground line */}
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `${BOSS.color}44` }} />
          </div>

          {/* Dialogue */}
          <div className="flex justify-center mb-5">
            <BattleDialogue text={dialogue.text} speaker={dialogue.speaker} color={dialogue.speaker === 'boss' ? BOSS.color : '#54C6A3'} />
          </div>

          {/* Question */}
          <div className="p-4 rounded-xl mb-4 text-white font-semibold text-center"
            style={{ background: 'rgba(155,89,182,0.2)', border: '1px solid rgba(155,89,182,0.4)' }}>
            {ROUNDS[round].question}
          </div>

          {/* Answer options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ROUNDS[round].options.map((opt, i) => (
              <AttackOption key={i} option={opt} onSelect={handleAnswer} disabled={answered} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* RESULT */}
      <BattleResult result={result} bossName={BOSS.name} starsEarned={stars}
        onRetry={handleRetry} onContinue={() => navigate('/map')} />
    </div>
  );
}
