import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameContext } from '../contexts/GameContext';
import {
  HPBar, BossCharacter, PlayerCharacter,
  AttackOption, BattleDialogue, ScreenFlash,
  Projectile, BattleResult, DamageNumber
} from './BattleUI';
import { playClickSound, playSuccessSound, playErrorSound, playFanfareSound } from '../utils/soundEffects';

export default function StoryBattleTemplate({
  worldId,
  subjectLabel,
  bgStyle,
  boss,
  rounds,
  badge,
}) {
  const navigate = useNavigate();
  const { addBadge, completeWorld } = useGameContext();

  const [phase, setPhase] = useState('intro');
  const [round, setRound] = useState(0);
  const [playerHp, setPlayerHp] = useState(100);
  const [bossHp, setBossHp] = useState(boss.maxHp);
  const [dialogue, setDialogue] = useState({ text: boss.intro, speaker: 'boss' });
  const [answered, setAnswered] = useState(false);
  const [bossHurt, setBossHurt] = useState(false);
  const [playerHurt, setPlayerHurt] = useState(false);
  const [flashColor, setFlashColor] = useState(null);
  const [projectile, setProjectile] = useState(null);
  const [result, setResult] = useState(null);
  const [damageNumbers, setDamageNumbers] = useState([]);
  const [combo, setCombo] = useState(0);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const safeTimeout = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const showDamage = useCallback((value, x, color) => {
    const id = Date.now() + Math.random();
    setDamageNumbers(prev => [...prev, { id, value, x, color }]);
  }, []);

  const handleAnswer = useCallback((option) => {
    if (answered) return;
    setAnswered(true);
    const q = rounds[round];

    if (option.correct) {
      playSuccessSound();
      const bonusDamage = combo >= 1 ? 10 : 0;
      const totalDmg = option.damage + bonusDamage;
      setCombo(c => c + 1);
      setDialogue({ text: q.correctMsg + (bonusDamage ? ` COMBO +${bonusDamage}!` : ''), speaker: 'player' });
      setProjectile({ emoji: q.projectile, dir: 'right' });
      safeTimeout(() => {
        setBossHurt(true);
        setFlashColor(boss.color);
        showDamage(totalDmg, '65%', '#F5C94A');
        const newBossHp = Math.max(0, bossHp - totalDmg);
        setBossHp(newBossHp);
        safeTimeout(() => { setBossHurt(false); setFlashColor(null); }, 450);
        safeTimeout(() => {
          if (newBossHp <= 0 || round + 1 >= rounds.length) {
            playFanfareSound();
            setResult('victory');
            addBadge(badge);
            const earnedStars = playerHp > 60 ? 3 : playerHp > 30 ? 2 : 1;
            completeWorld(worldId, earnedStars, 100);
          } else {
            setRound(r => r + 1);
            setAnswered(false);
            setDialogue({ text: boss.attackLines[round % boss.attackLines.length], speaker: 'boss' });
          }
        }, 1100);
      }, 380);
    } else {
      playErrorSound();
      setCombo(0);
      const bossDmg = 25;
      setDialogue({ text: q.wrongMsg, speaker: 'boss' });
      setProjectile({ emoji: '💥', dir: 'left' });
      safeTimeout(() => {
        setPlayerHurt(true);
        setFlashColor('#FF4444');
        showDamage(bossDmg, '20%', '#FF4444');
        const newPHp = Math.max(0, playerHp - bossDmg);
        setPlayerHp(newPHp);
        safeTimeout(() => { setPlayerHurt(false); setFlashColor(null); }, 450);
        safeTimeout(() => {
          if (newPHp <= 0) {
            setResult('defeat');
          } else if (round + 1 < rounds.length) {
            setRound(r => r + 1);
            setAnswered(false);
            setDialogue({ text: boss.attackLines[round % boss.attackLines.length], speaker: 'boss' });
          } else {
            setResult(bossHp <= 25 ? 'victory' : 'defeat');
          }
        }, 1100);
      }, 380);
    }
  }, [answered, round, rounds, boss, bossHp, playerHp, combo, addBadge, badge, completeWorld, worldId, showDamage, safeTimeout]);

  const handleRetry = () => {
    clearTimers();
    playClickSound();
    setPhase('battle');
    setRound(0);
    setPlayerHp(100);
    setBossHp(boss.maxHp);
    setDialogue({ text: boss.intro, speaker: 'boss' });
    setAnswered(false);
    setResult(null);
    setCombo(0);
  };

  const stars = playerHp > 60 ? 3 : playerHp > 30 ? 2 : 1;

  return (
    <div className="min-h-screen relative overflow-hidden pt-16 sm:pt-20" style={{ background: bgStyle }}>
      <ScreenFlash active={!!flashColor} color={flashColor} />

      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(4px)' }}
            exit={{ opacity: 0 }}
          >
            <motion.div className="text-center px-4 max-w-lg" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <motion.div
                className="text-7xl sm:text-8xl mb-4"
                animate={{ y: [0, -16, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {boss.emoji}
              </motion.div>
              <h1 className="text-3xl sm:text-5xl font-black mb-2" style={{ color: boss.color, textShadow: `0 0 30px ${boss.color}` }}>
                {boss.name}
              </h1>
              <p className="text-white/80 text-base sm:text-lg mb-2 font-bold">{boss.subtitle}</p>
              <p className="text-white/70 mb-6 text-xs sm:text-sm">{boss.teacherHint}</p>
              <div className="p-4 rounded-xl mb-6 italic text-white/90 text-sm" style={{ background: `${boss.color}22`, border: `1px solid ${boss.color}44` }}>
                "{boss.intro}"
              </div>
              <motion.button
                onClick={() => { playClickSound(); setPhase('battle'); }}
                className="px-8 py-4 rounded-2xl font-black text-xl text-white cursor-pointer"
                style={{ background: `linear-gradient(135deg, ${boss.color}, #173D72)`, boxShadow: `0 0 30px ${boss.color}66` }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ⚔️ START CHALLENGE!
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === 'battle' && (
        <div className="relative z-10 p-3 sm:p-4 max-w-2xl mx-auto pt-4 sm:pt-6">
          <div className="text-center mb-4">
            <span className="font-bold text-xs sm:text-sm" style={{ color: boss.color }}>
              {subjectLabel} • ROUND {round + 1}/{rounds.length}
            </span>
            {combo >= 2 && <span className="ml-3 text-yellow-400 font-black animate-pulse text-xs sm:text-sm">🔥 COMBO x{combo}!</span>}
          </div>

          <div className="flex gap-4 mb-5">
            <div className="flex-1"><HPBar current={playerHp} max={100} color="#54C6A3" label="👧 Sophia" /></div>
            <div className="flex-1"><HPBar current={bossHp} max={boss.maxHp} color={boss.color} label={`${boss.emoji} ${boss.shortName}`} side="right" /></div>
          </div>

          <div
            className="relative h-36 sm:h-48 md:h-56 rounded-2xl overflow-hidden mb-5"
            style={{ background: 'rgba(0,0,0,0.45)', border: `2px solid ${boss.color}44` }}
          >
            {damageNumbers.map(d => (
              <DamageNumber key={d.id} value={d.value} x={d.x} color={d.color} onDone={() => setDamageNumbers(p => p.filter(x => x.id !== d.id))} />
            ))}
            {projectile && <Projectile active emoji={projectile.emoji} direction={projectile.dir} onDone={() => setProjectile(null)} />}
            <div className="absolute inset-0 flex items-center justify-between px-6 sm:px-10">
              <PlayerCharacter isAttacking={projectile?.dir === 'right'} isHurt={playerHurt} hp={playerHp} maxHp={100} />
              <BossCharacter emoji={boss.emoji} name={boss.name} isHurt={bossHurt} isDefeated={result === 'victory'} color={boss.color} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `${boss.color}44` }} />
          </div>

          <div className="flex justify-center mb-4">
            <BattleDialogue text={dialogue.text} speaker={dialogue.speaker} color={dialogue.speaker === 'boss' ? boss.color : '#54C6A3'} />
          </div>

          <div className="p-4 rounded-xl mb-4 text-white font-semibold text-center text-sm sm:text-base" style={{ background: `${boss.color}22`, border: `1px solid ${boss.color}55` }}>
            {rounds[round].question}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-8">
            {rounds[round].options.map((opt, i) => (
              <AttackOption key={i} option={opt} onSelect={handleAnswer} disabled={answered} index={i} />
            ))}
          </div>
        </div>
      )}

      <BattleResult result={result} bossName={boss.name} starsEarned={stars} onRetry={handleRetry} onContinue={() => navigate('/map')} />
    </div>
  );
}
