'use client';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function Hero() {
  const scrollToNext = () => {
    document.getElementById('appreciation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 z-10 overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-rose-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="max-w-3xl relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
          className="flex justify-center mb-6"
        >
          <Heart className="w-12 h-12 text-rose-400 fill-rose-400 animate-pulse" />
        </motion.div>
        
        <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-medium text-slate-800 mb-6 leading-tight">
          Happy Women’s Day,<br />
          <span className="text-rose-500 italic">My Love</span>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-lg md:text-xl text-slate-600 mb-12 font-light leading-relaxed max-w-2xl mx-auto"
        >
          Celebrating the amazing woman you are. Your strength, beauty, kindness, and presence make my world infinitely better every single day.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          onClick={scrollToNext}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-rose-400 rounded-full overflow-hidden transition-all hover:bg-rose-500 hover:shadow-[0_0_20px_rgba(251,113,133,0.4)] focus:outline-none"
        >
          <span className="relative z-10">Scroll to See More</span>
          <div className="absolute inset-0 h-full w-full scale-0 rounded-full transition-all duration-300 group-hover:scale-100 group-hover:bg-rose-500/50"></div>
        </motion.button>
      </motion.div>
    </section>
  );
}
