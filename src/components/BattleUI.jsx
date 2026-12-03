import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

// ── HP Bar ──────────────────────────────────────────────────────────────────
export function HPBar({ current, max, color = '#54C6A3', label, side = 'left' }) {
  const pct = Math.max(0, (current / max) * 100);
  const barColor = pct > 50 ? color : pct > 25 ? '#F5C94A' : '#FF4444';

  return (
    <div className={`flex flex-col gap-0.5 sm:gap-1 ${side === 'right' ? 'items-end' : 'items-start'} w-full`}>
      <div className={`flex items-center gap-1 sm:gap-2 ${side === 'right' ? 'flex-row-reverse' : ''}`}>
        <span className="text-white font-bold text-xs sm:text-sm drop-shadow">{label}</span>
        <span className="text-white text-xs opacity-80">{current}/{max}</span>
      </div>
      <div className="w-full h-3 sm:h-4 bg-black/50 rounded-full border border-white/20 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${barColor}, ${barColor}cc)`, boxShadow: `0 0 10px ${barColor}88` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

// ── Damage Number ────────────────────────────────────────────────────────────
export function DamageNumber({ value, x = '50%', y = '50%', color = '#F5C94A', onDone }) {
  return (
    <motion.div
      className="absolute pointer-events-none font-black text-3xl drop-shadow-lg z-50"
      style={{ left: x, top: y, color, textShadow: '0 0 20px currentColor' }}
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 0, y: -80, scale: 1.5 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      onAnimationComplete={onDone}
    >
      -{value}
    </motion.div>
  );
}

// ── Boss Character ───────────────────────────────────────────────────────────
export function BossCharacter({ emoji, name, isHurt, isDefeated, color }) {
  return (
    <motion.div
      className={`flex flex-col items-center select-none ${isHurt ? 'villain-shake' : ''}`}
      animate={isDefeated ? { opacity: 0, scale: 0, rotate: 180 } : {}}
      transition={isDefeated ? { duration: 1 } : {}}
    >
      <motion.div
        className="text-5xl sm:text-7xl md:text-9xl filter drop-shadow-2xl cursor-default"
        style={{ textShadow: `0 0 40px ${color}88` }}
        animate={isHurt ? { x: [-12, 12, -8, 8, 0], filter: ['brightness(3)', 'brightness(1)'] } : { y: [0, -10, 0] }}
        transition={isHurt ? { duration: 0.4 } : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {emoji}
      </motion.div>
      <motion.div
        className="mt-1 sm:mt-2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-white font-bold text-xs sm:text-sm"
        style={{ background: `${color}44`, border: `2px solid ${color}`, boxShadow: `0 0 15px ${color}66` }}
      >
        {name}
      </motion.div>
    </motion.div>
  );
}

// ── Player Character ─────────────────────────────────────────────────────────
export function PlayerCharacter({ isAttacking, isHurt, hp, maxHp }) {
  return (
    <motion.div className="flex flex-col items-center select-none">
      <motion.div
        className="text-4xl sm:text-6xl md:text-8xl"
        animate={
          isAttacking ? { x: [0, 60, 0], rotate: [0, 15, 0] } :
          isHurt ? { x: [-10, 10, -5, 5, 0] } :
          { y: [0, -8, 0] }
        }
        transition={
          isAttacking ? { duration: 0.4 } :
          isHurt ? { duration: 0.4 } :
          { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        🧭
      </motion.div>
      <div className="mt-1 sm:mt-2 text-white font-bold text-xs sm:text-sm drop-shadow">Sophia</div>
    </motion.div>
  );
}

// ── Attack Button ────────────────────────────────────────────────────────────
export function AttackOption({ option, onSelect, disabled, index }) {
  return (
    <motion.button
      onClick={() => !disabled && onSelect(option)}
      disabled={disabled}
      className="w-full text-left p-3 sm:p-4 rounded-xl border-2 font-semibold text-white transition-all min-h-[52px]"
      style={{
        background: 'rgba(0,0,0,0.4)',
        borderColor: disabled ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.3)',
        opacity: disabled ? 0.5 : 1,
        WebkitTapHighlightColor: 'transparent',
      }}
      whileHover={!disabled ? { scale: 1.02, borderColor: '#F5C94A', background: 'rgba(245,201,74,0.15)' } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <span className="text-discoveryYellow font-bold mr-2 text-sm">{String.fromCharCode(65 + index)}.</span>
      <span className="text-sm sm:text-base">{option.text}</span>
    </motion.button>
  );
}

// ── Battle Dialogue Bubble ───────────────────────────────────────────────────
export function BattleDialogue({ text, speaker = 'boss', color = '#FF6B6B' }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={text}
        className="relative px-3 sm:px-4 py-2 sm:py-3 rounded-2xl text-white font-semibold text-xs sm:text-sm md:text-base max-w-xs sm:max-w-md"
        style={{ background: `${color}22`, border: `2px solid ${color}66`, boxShadow: `0 0 20px ${color}22` }}
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3 }}
      >
        <span className="font-bold mr-1" style={{ color }}>{speaker === 'boss' ? '👿' : '🧭'}</span>
        {text}
      </motion.div>
    </AnimatePresence>
  );
}

// ── Screen Flash ─────────────────────────────────────────────────────────────
export function ScreenFlash({ active, color = '#FF4444' }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-50"
          style={{ background: color, mixBlendMode: 'screen' }}
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </AnimatePresence>
  );
}

// ── Projectile ───────────────────────────────────────────────────────────────
export function Projectile({ active, emoji = '⚡', direction = 'right', onDone }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="absolute text-3xl pointer-events-none z-40"
          style={{ top: '45%', left: direction === 'right' ? '20%' : '70%' }}
          initial={{ x: 0, opacity: 1, scale: 1 }}
          animate={{ x: direction === 'right' ? 300 : -300, opacity: [1, 1, 0], scale: [1, 1.5, 0.5] }}
          transition={{ duration: 0.5, ease: 'easeIn' }}
          onAnimationComplete={onDone}
        >
          {emoji}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Victory / Defeat Overlay ─────────────────────────────────────────────────
export function BattleResult({ result, bossName, starsEarned, onRetry, onContinue }) {
  if (!result) return null;
  const isVictory = result === 'victory';

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="text-center max-w-sm w-full"
        initial={{ scale: 0.5, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 15 }}
      >
        <motion.div
          className="text-8xl mb-4"
          animate={{ rotate: isVictory ? [0, -10, 10, -5, 5, 0] : [0, 5, -5, 0] }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {isVictory ? '🏆' : '💀'}
        </motion.div>
        <h2 className="text-4xl font-black mb-2" style={{ color: isVictory ? '#F5C94A' : '#FF4444' }}>
          {isVictory ? 'VICTORY!' : 'DEFEATED!'}
        </h2>
        <p className="text-white text-lg mb-4">
          {isVictory ? `You defeated ${bossName}! 🎉` : 'You were defeated... Try again!'}
        </p>
        {isVictory && (
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3].map(i => (
              <motion.span
                key={i}
                className="text-4xl"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: i <= starsEarned ? 1 : 0.3, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.2, type: 'spring' }}
              >
                ⭐
              </motion.span>
            ))}
          </div>
        )}
        <div className="flex gap-3 justify-center flex-wrap">
          {!isVictory && (
            <motion.button
              onClick={onRetry}
              className="px-6 py-3 rounded-xl font-bold text-white text-lg"
              style={{ background: '#F5C94A', color: '#000' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔄 Try Again
            </motion.button>
          )}
          <motion.button
            onClick={onContinue}
            className="px-6 py-3 rounded-xl font-bold text-lg"
            style={{ background: isVictory ? '#54C6A3' : '#666', color: '#fff' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isVictory ? '🗺️ Back to Map' : '🏠 Home'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
