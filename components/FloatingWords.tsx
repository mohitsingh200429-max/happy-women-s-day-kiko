'use client';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

const words = ['Graceful', 'Brave', 'Lovely', 'Powerful', 'Precious', 'Inspiring', 'Beautiful', 'Strong', 'Kind', 'Brilliant'];

export default function FloatingWords() {
  const [windowSize, setWindowSize] = useState({ width: 1000, height: 800 });
  const [wordConfigs, setWordConfigs] = useState<{word: string, startX: number, startY: number, targetX: number, targetY: number, duration: number, delay: number}[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    
    const configs = words.map((word) => ({
      word,
      startX: Math.random() * window.innerWidth,
      startY: Math.random() * window.innerHeight,
      targetX: Math.random() * window.innerWidth,
      targetY: Math.random() * window.innerHeight,
      duration: 15 + Math.random() * 15,
      delay: Math.random() * 10,
    }));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWordConfigs(configs);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
      {wordConfigs.map((config, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl md:text-4xl font-playfair text-rose-300/50 whitespace-nowrap"
          initial={{
            x: config.startX,
            y: config.startY,
            opacity: 0,
          }}
          animate={{
            y: [null, config.targetY],
            x: [null, config.targetX],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: config.duration,
            repeat: Infinity,
            ease: "linear",
            delay: config.delay,
          }}
        >
          {config.word}
        </motion.div>
      ))}
    </div>
  );
}
