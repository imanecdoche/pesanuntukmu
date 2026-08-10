import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function FloatingHearts() {
  // Generate random heart properties once
  const hearts = useMemo(() => {
    const symbols = ['❤️', '💖', '💕', '💗', '💌', '❣️', '💘'];
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      symbol: symbols[i % symbols.length],
      left: Math.random() * 100, // percentage
      size: Math.random() * 16 + 14, // px
      duration: Math.random() * 10 + 8, // seconds
      delay: Math.random() * 5, // seconds
      drift: Math.random() * 60 - 30, // horizontal drift px
      opacity: Math.random() * 0.4 + 0.3,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-heart-pattern">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute select-none"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
          initial={{ y: '105vh', x: 0, rotate: 0 }}
          animate={{
            y: '-10vh',
            x: [0, heart.drift, -heart.drift, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: 'linear',
          }}
        >
          {heart.symbol}
        </motion.div>
      ))}
    </div>
  );
}
