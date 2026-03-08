'use client';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export default function Tribute() {
  return (
    <section className="py-32 px-6 relative z-10 bg-gradient-to-b from-transparent via-rose-50/50 to-transparent">
      <div className="max-w-4xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute -top-12 left-1/2 -translate-x-1/2 text-rose-200 opacity-30"
        >
          <Quote className="w-32 h-32" />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10"
        >
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-slate-800 mb-8 leading-snug">
            &quot;Today is about celebrating women, and I feel incredibly lucky to celebrate <span className="text-rose-500 italic">you</span>.&quot;
          </h2>
          <p className="text-lg md:text-xl text-slate-600 font-light leading-relaxed max-w-3xl mx-auto">
            I admire you not just as my partner, but as a woman. Your ambition, your resilience in the face of adversity, your grace under pressure, and your boundless compassion make you a force of nature. You embody the true spirit of Women&apos;s Day.
          </p>
          
          <div className="mt-12 flex items-center justify-center space-x-4">
            <div className="h-px w-16 bg-rose-300"></div>
            <div className="w-2 h-2 rounded-full bg-rose-400"></div>
            <div className="h-px w-16 bg-rose-300"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
