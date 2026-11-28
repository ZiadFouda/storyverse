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
// BATTLE 4 — ECONOMICS: Inflation Ivan, the Market Corruptor
// ═══════════════════════════════════════════════════════════════════════════

const BOSS = {
  name: 'Inflation Ivan',
  emoji: '🤑',
  color: '#F39C12',
  maxHp: 100,
  intro: "MONEY! MORE MONEY! I'll inflate prices until nobody can buy ANYTHING! The market belongs to ME! 🤑",
  attackLines: [
    "PRICES GO UP! Inflation wave! 💸",
    "Your savings are WORTHLESS! 🤑",
    "Market CHAOS! 📈📉",
    "Demand collapses! 😈",
  ],
};

const ROUNDS = [
  {
    question: "📈 When the price of a product increases, what usually happens to the quantity demanded?",
    options: [
      { text: "🔼 It increases", correct: false },
      { text: "➡️ It stays the same", correct: false },
      { text: "🔽 It decreases", correct: true, damage: 25 },
      { text: "🌀 It fluctuates randomly", correct: false },
    ],
    correctMsg: "Correct! Lower demand hits Inflation Ivan in his wallet! 💸💥",
    wrongMsg: "Wrong! Ivan exploits the demand surge to attack you! 🤑",
    projectile: '💸',
  },
  {
    question: "🏭 If more factories start producing a product, what happens to its supply?",
    options: [
      { text: "📈 Supply increases", correct: true, damage: 25 },
      { text: "📉 Supply decreases", correct: false },
      { text: "➡️ Supply stays the same", correct: false },
      { text: "💥 Supply collapses", correct: false },
    ],
    correctMsg: "Yes! Flooding the market with supply DEFLATES Ivan's power! 🏭💪",
    wrongMsg: "No! Ivan corners the market and raises prices on you! 💀",
    projectile: '🏭',
  },
  {
    question: "⚖️ The market is in 'equilibrium' when supply and demand are...?",
    options: [
      { text: "💲 Supply > Demand", correct: false },
      { text: "⚖️ Supply = Demand", correct: true, damage: 25 },
      { text: "📊 Demand > Supply", correct: false },
      { text: "🌀 Both at zero", correct: false },
    ],
    correctMsg: "EQUILIBRIUM STRIKE! Ivan's price manipulation NEUTRALIZED! ⚖️",
    wrongMsg: "Market imbalance! Ivan surges with corruption! 💸💸",
    projectile: '⚖️',
  },
  {
    question: "💰 When the price of a good rises and people buy LESS of it, this follows the Law of...?",
    options: [
      { text: "📗 Supply", correct: false },
      { text: "📈 Inflation", correct: false },
      { text: "📉 Demand", correct: true, damage: 25 },
      { text: "📊 Equilibrium", correct: false },
    ],
    correctMsg: "LAW OF DEMAND! You've mastered the market! Ivan is BANKRUPT! 🏆💸",
    wrongMsg: "Wrong law! Ivan floods the market with chaos one last time! 😤",
    projectile: '📉',
  },
];

export default function Battle4() {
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
            addBadge({ id: 'market_master', name: '💰 Market Master', desc: 'Defeated Inflation Ivan!', emoji: '💰' });
            completeWorld(4, 3, 100);
          } else if (round + 1 < ROUNDS.length) {
            setRound(r => r + 1); setAnswered(false);
            setDialogue({ text: BOSS.attackLines[round % BOSS.attackLines.length], speaker: 'boss' });
          } else { setResult('victory'); addBadge({ id: 'market_master', name: '💰 Market Master', desc: 'Defeated Inflation Ivan!', emoji: '💰' }); }
        }, 1200);
      }, 400);
    } else {
      setCombo(0);
      setDialogue({ text: q.wrongMsg, speaker: 'boss' });
      setProjectile({ emoji: '💸', dir: 'left' });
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
      background: 'radial-gradient(ellipse at top, #1a1200 0%, #0d0a00 50%, #000 100%)'
    }}>
      {/* Money rain particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div key={i} className="absolute text-xl pointer-events-none select-none opacity-20"
          style={{ left: `${Math.random() * 100}%`, top: -20 }}
          animate={{ y: ['0vh', '110vh'], rotate: [0, 360] }}
          transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5 }}>
          💸
        </motion.div>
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
                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}>
                {BOSS.emoji}
              </motion.div>
              <h1 className="text-3xl sm:text-5xl font-black mb-2" style={{ color: BOSS.color, textShadow: `0 0 30px ${BOSS.color}` }}>
                {BOSS.name}
              </h1>
              <p className="text-yellow-300 text-lg mb-2 italic font-bold">The Market Corruptor</p>
              <p className="text-white mb-6 text-sm">Use Supply & Demand knowledge to bankrupt him!</p>
              <div className="p-4 rounded-xl mb-6 italic text-yellow-200" style={{ background: `${BOSS.color}22`, border: `1px solid ${BOSS.color}44` }}>
                "{BOSS.intro}"
              </div>
              <motion.button onClick={() => setPhase('battle')}
                className="px-8 py-4 rounded-2xl font-black text-xl text-black"
                style={{ background: `linear-gradient(135deg, ${BOSS.color}, #D68910)`, boxShadow: `0 0 30px ${BOSS.color}66` }}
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
            <span className="font-bold text-sm" style={{ color: BOSS.color }}>💰 ECONOMICS BATTLE • ROUND {round + 1}/{ROUNDS.length}</span>
            {combo >= 2 && <span className="ml-3 text-yellow-400 font-black animate-pulse">🔥 COMBO x{combo}!</span>}
          </div>
          <div className="flex gap-4 mb-6">
            <div className="flex-1"><HPBar current={playerHp} max={100} color="#54C6A3" label="🧭 Alex" /></div>
            <div className="flex-1"><HPBar current={bossHp} max={BOSS.maxHp} color={BOSS.color} label={`${BOSS.emoji} Ivan`} side="right" /></div>
          </div>
          <div className="relative h-36 sm:h-48 md:h-56 rounded-2xl overflow-hidden mb-6"
            style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0d0a00 100%)', border: `2px solid ${BOSS.color}33` }}>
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
