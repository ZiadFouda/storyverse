import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Confetti({ count = 35 }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    const colors = ['#F5C94A', '#54C6A3', '#FF9478', '#60a5fa', '#c084fc', '#ffffff'];
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: -10 - Math.random() * 20,
      targetY: 80 + Math.random() * 30,
      targetX: Math.random() * 100,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate: Math.random() * 360,
      duration: Math.random() * 2 + 1.8,
      delay: Math.random() * 0.4,
      shape: Math.random() > 0.5 ? 'rounded-sm' : 'rounded-full',
    }));
    setPieces(generated);
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute ${p.shape}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            top: [`${p.y}%`, `${p.targetY}%`],
            left: [`${p.x}%`, `${p.targetX}%`],
            rotate: [p.rotate, p.rotate + 720],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
