'use client';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<{ id: number; x: number; size: number; duration: number; delay: number; targetX1: number; targetX2: number; rotate: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: 10 + Math.random() * 20,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 10,
      targetX1: Math.random() * 100 - 50,
      targetX2: Math.random() * 100 - 50,
      rotate: Math.random() * 360,
    }));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-[-50px] text-rose-300/30"
          style={{ left: `${heart.x}%` }}
          animate={{
            y: ['0vh', '-120vh'],
            x: [0, heart.targetX1, heart.targetX2],
            rotate: [0, heart.rotate],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: heart.delay,
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}
