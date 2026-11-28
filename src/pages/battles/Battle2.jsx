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
// BATTLE 2 — PHYSICS: Lord Friction, the Chaos Crusher
// ═══════════════════════════════════════════════════════════════════════════

const BOSS = {
  name: 'Lord Friction',
  emoji: '🦾',
  color: '#E74C3C',
  maxHp: 100,
  intro: "I am LORD FRICTION! I will slow everything down to ZERO! Your forces mean NOTHING! 🦾",
  attackLines: [
    "Friction intensifies! 🔥",
    "Your motion STOPS here! 🛑",
    "Feel the DRAG FORCE! 💥",
    "Newton can't save you now! 😈",
  ],
  defeatLine: "No... the net force... it's too great! 😱",
};

const ROUNDS = [
  {
    question: "⚡ What is the formula for Force? (F = ?)",
    options: [
      { text: "🏃 F = mass × acceleration", correct: true, damage: 25 },
      { text: "📐 F = mass + speed", correct: false },
      { text: "🌀 F = velocity / time", correct: false },
      { text: "🔋 F = energy × mass", correct: false },
    ],
    correctMsg: "F = ma! You launched a FORCE BLAST at Lord Friction! 💥",
    wrongMsg: "Wrong formula! Lord Friction crushes you with friction force! 🔥",
    projectile: '⚡',
  },
  {
    question: "🏔️ An object at rest stays at rest unless acted on by an external force. This is Newton's...?",
    options: [
      { text: "📗 2nd Law", correct: false },
      { text: "📘 1st Law (Inertia)", correct: true, damage: 25 },
      { text: "📙 3rd Law", correct: false },
      { text: "📕 Law of Gravity", correct: false },
    ],
    correctMsg: "1st Law! INERTIA SHIELD deployed! Lord Friction bounces off! 🛡️",
    wrongMsg: "No! Lord Friction breaks through your defense! 😤",
    projectile: '🛡️',
  },
  {
    question: "🚀 If a 5kg box has a force of 25N applied to it, what is its acceleration?",
    options: [
      { text: "🔢 2 m/s²", correct: false },
      { text: "🔢 5 m/s²", correct: true, damage: 25 },
      { text: "🔢 10 m/s²", correct: false },
      { text: "🔢 125 m/s²", correct: false },
    ],
    correctMsg: "5 m/s²! Correct! You accelerated straight through Lord Friction! 🚀",
    wrongMsg: "Wrong calculation! You crash into the wall! 💢",
    projectile: '🚀',
  },
  {
    question: "🧲 For every action there is an equal and opposite reaction. This is Newton's...?",
    options: [
      { text: "📗 1st Law", correct: false },
      { text: "📘 2nd Law", correct: false },
      { text: "📙 3rd Law", correct: true, damage: 25 },
      { text: "📕 4th Law", correct: false },
    ],
    correctMsg: "3rd Law! ACTION-REACTION CANNON fires! Lord Friction DEFEATED! 🏆",
    wrongMsg: "Wrong! Lord Friction counters with maximum friction! 🔥",
    projectile: '💥',
  },
];

export default function Battle2() {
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
        setBossHurt(true);
        setFlashColor(BOSS.color);
        showDamage(totalDmg, '65%', '#F5C94A');
        const newBossHp = Math.max(0, bossHp - totalDmg);
        setBossHp(newBossHp);
        setTimeout(() => { setBossHurt(false); setFlashColor(null); }, 500);
        setTimeout(() => {
          if (newBossHp <= 0) {
            setResult('victory');
            addBadge({ id: 'friction_fighter', name: '⚡ Friction Fighter', desc: 'Defeated Lord Friction with Physics!', emoji: '⚡' });
            completeWorld(2, 3, 100);
          } else if (round + 1 < ROUNDS.length) {
            setRound(r => r + 1); setAnswered(false);
            setDialogue({ text: BOSS.attackLines[round % BOSS.attackLines.length], speaker: 'boss' });
          } else { setResult('victory'); addBadge({ id: 'friction_fighter', name: '⚡ Friction Fighter', desc: 'Defeated Lord Friction!', emoji: '⚡' }); }
        }, 1200);
      }, 400);
    } else {
      setCombo(0);
      const bossDmg = 20;
      setDialogue({ text: q.wrongMsg, speaker: 'boss' });
      setProjectile({ emoji: '🔥', dir: 'left' });
      setTimeout(() => {
        setPlayerHurt(true); setFlashColor('#FF4444');
        showDamage(bossDmg, '20%', '#FF4444');
        const newPHp = Math.max(0, playerHp - bossDmg);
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
      background: 'radial-gradient(ellipse at top, #2d0000 0%, #1a0000 50%, #000 100%)'
    }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div key={i} className="absolute rounded-full"
            style={{ width: 3 + Math.random() * 4, height: 3 + Math.random() * 4,
              left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, background: '#E74C3C' }}
            animate={{ opacity: [0, 0.8, 0], scale: [0, 2, 0] }}
            transition={{ duration: 1.5 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 3 }} />
        ))}
      </div>

      <ScreenFlash active={!!flashColor} color={flashColor} />

      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div className="fixed inset-0 z-40 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(4px)' }}
            exit={{ opacity: 0 }}>
            <motion.div className="text-center px-6 max-w-lg"
              initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <motion.div className="text-8xl mb-4"
                animate={{ rotate: [0, -10, 10, 0], y: [0, -15, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}>
                {BOSS.emoji}
              </motion.div>
              <h1 className="text-3xl sm:text-5xl font-black mb-2" style={{ color: BOSS.color, textShadow: `0 0 30px ${BOSS.color}` }}>
                {BOSS.name}
              </h1>
              <p className="text-red-300 text-lg mb-2 italic font-bold">The Chaos Crusher</p>
              <p className="text-white mb-6 text-sm">Use Newton's Laws to push him back!</p>
              <div className="p-4 rounded-xl mb-6 italic text-red-200" style={{ background: `${BOSS.color}22`, border: `1px solid ${BOSS.color}44` }}>
                "{BOSS.intro}"
              </div>
              <motion.button onClick={() => setPhase('battle')}
                className="px-8 py-4 rounded-2xl font-black text-xl text-white"
                style={{ background: `linear-gradient(135deg, ${BOSS.color}, #922B21)`, boxShadow: `0 0 30px ${BOSS.color}66` }}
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
            <span className="text-red-400 font-bold text-sm">⚡ PHYSICS BATTLE • ROUND {round + 1}/{ROUNDS.length}</span>
            {combo >= 2 && <span className="ml-3 text-yellow-400 font-black animate-pulse">🔥 COMBO x{combo}!</span>}
          </div>
          <div className="flex gap-4 mb-6">
            <div className="flex-1"><HPBar current={playerHp} max={100} color="#54C6A3" label="🧭 Alex" /></div>
            <div className="flex-1"><HPBar current={bossHp} max={BOSS.maxHp} color={BOSS.color} label={`${BOSS.emoji} Friction`} side="right" /></div>
          </div>
          <div className="relative h-36 sm:h-48 md:h-56 rounded-2xl overflow-hidden mb-6"
            style={{ background: 'linear-gradient(180deg, #2d0000 0%, #1a0000 100%)', border: `2px solid ${BOSS.color}33` }}>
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
