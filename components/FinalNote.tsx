'use client';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function FinalNote() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-32 px-6 relative z-10 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="font-playfair text-5xl md:text-6xl text-slate-800 mb-8">
          Happy Women’s Day,<br />
          <span className="text-rose-500 italic">My Love</span>
        </h2>
        
        <p className="text-xl text-slate-600 font-light leading-relaxed mb-12">
          Thank you for being you. Thank you for being mine. I love you more than words could ever express.
        </p>
        
        <div className="font-playfair text-2xl text-slate-800 mb-16">
          Forever yours, <br />
          <span className="italic text-rose-400 mt-2 block">Mohit</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-white/50 hover:bg-white/80 backdrop-blur-sm border border-rose-200 rounded-full text-rose-500 transition-colors shadow-sm cursor-pointer"
        >
          <Heart className="w-4 h-4" />
          <span>Replay the Surprise</span>
        </motion.button>
      </motion.div>
    </section>
  );
}
