import { motion } from 'framer-motion';
import { playClickSound, playStarSound } from '../../utils/soundEffects';

export function GameButton({ children, onClick, variant = 'primary', size = 'md', className = '', disabled = false, sound = true, ...props }) {
  const variants = {
    primary: 'bg-[#F5C94A] hover:bg-[#e5b93a] text-[#173D72] shadow-lg shadow-[#F5C94A]/30',
    secondary: 'bg-[#54C6A3] hover:bg-[#44b693] text-white shadow-lg shadow-[#54C6A3]/30',
    coral: 'bg-[#FF9478] hover:bg-[#ef8468] text-white shadow-lg shadow-[#FF9478]/30',
    blue: 'bg-[#173D72] hover:bg-[#0f2d5a] text-white shadow-lg shadow-[#173D72]/30 border border-white/20',
    ghost: 'bg-white/10 hover:bg-white/20 text-white border border-white/20',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs sm:text-sm rounded-xl min-h-[40px]',
    md: 'px-5 py-3 text-sm sm:text-base rounded-xl min-h-[46px]',
    lg: 'px-6 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg rounded-2xl min-h-[52px]',
    xl: 'px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl rounded-2xl min-h-[56px]',
  };

  const handleClick = (e) => {
    if (disabled) return;
    if (sound) playClickSound();
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      onClick={handleClick}
      className={`font-bold transition-all duration-200 select-none inline-flex items-center justify-center gap-2 ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function StarDisplay({ count, max = 3, size = 'md' }) {
  const sizes = { sm: 'text-base sm:text-lg', md: 'text-xl sm:text-2xl', lg: 'text-3xl sm:text-4xl' };
  if (max > 5) {
    return (
      <div className={`inline-flex items-center gap-1.5 font-black text-[#F5C94A] ${sizes[size]}`}>
        <span>⭐</span>
        <span>{count}</span>
      </div>
    );
  }
  return (
    <div className="flex gap-1 items-center justify-center">
      {Array.from({ length: max }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: i * 0.12, type: 'spring', stiffness: 200 }}
          className={sizes[size]}
        >
          {i < count ? '⭐' : '☆'}
        </motion.span>
      ))}
    </div>
  );
}

export function ProgressBar({ value, max = 100, color = '#F5C94A', label, showPercentage = true }) {
  const percentage = Math.min(Math.round((value / max) * 100), 100);
  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1.5 px-0.5">
          {label && <span className="text-xs sm:text-sm font-medium text-white/80">{label}</span>}
          {showPercentage && <span className="text-xs sm:text-sm font-bold text-white">{percentage}%</span>}
        </div>
      )}
      <div className="w-full h-3.5 sm:h-4 bg-white/10 rounded-full overflow-hidden border border-white/10 p-0.5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full relative"
          style={{ backgroundColor: color }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-full" />
        </motion.div>
      </div>
    </div>
  );
}

export function DialogBubble({ character, text, position = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`relative bg-white rounded-2xl p-4 sm:p-5 shadow-xl w-full max-w-md ${
        position === 'left' ? 'sm:ml-3' : 'sm:mr-3'
      }`}
    >
      {/* Decorative arrow */}
      <div
        className={`hidden sm:block absolute top-5 ${
          position === 'left' ? '-left-2' : '-right-2'
        } w-4 h-4 bg-white transform rotate-45`}
      />
      {character && (
        <div className="font-bold text-xs sm:text-sm mb-1.5 flex items-center gap-1.5" style={{ color: character.color }}>
          <span className="text-base sm:text-lg">{character.emoji}</span>
          <span>{character.name}</span>
        </div>
      )}
      <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">{text}</p>
    </motion.div>
  );
}

export function Badge({ badge, size = 'md' }) {
  const sizes = { sm: 'w-10 h-10 text-lg', md: 'w-14 h-14 sm:w-16 sm:h-16 text-xl sm:text-2xl', lg: 'w-16 h-16 sm:w-20 sm:h-20 text-2xl sm:text-3xl' };
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 150 }}
      className={`${sizes[size]} rounded-2xl bg-gradient-to-br from-[#F5C94A] to-[#FF9478] flex items-center justify-center shadow-lg relative flex-shrink-0`}
      title={badge.name}
    >
      <span>{badge.icon}</span>
      <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-[#54C6A3] rounded-full flex items-center justify-center border border-white/40">
        <span className="text-white text-[9px] sm:text-[10px] font-bold">✓</span>
      </div>
    </motion.div>
  );
}

export function Card({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -3, scale: 1.01 } : {}}
      className={`bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
