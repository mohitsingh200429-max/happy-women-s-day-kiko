'use client';
import { motion } from 'motion/react';
import { Sparkles, Heart, Star, Shield, Sun } from 'lucide-react';

const traits = [
  { icon: Shield, title: 'Strong', desc: 'Your resilience and courage inspire me every day to face any challenge.' },
  { icon: Heart, title: 'Kind', desc: 'Your compassionate heart makes everyone around you feel loved and valued.' },
  { icon: Sparkles, title: 'Beautiful', desc: 'Inside and out, your beauty leaves me breathless every single time.' },
  { icon: Star, title: 'Intelligent', desc: 'Your brilliant mind and unique perspective constantly amaze me.' },
  { icon: Sun, title: 'Caring', desc: 'The warmth and care you bring into my life is my greatest comfort.' },
];

export default function Appreciation() {
  return (
    <section id="appreciation" className="py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl text-slate-800 mb-6">Why You Inspire Me</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            There are countless reasons why I admire you, but these are just a few of the qualities that make you the extraordinary woman I fell in love with.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {traits.map((trait, index) => (
            <motion.div
              key={trait.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/60 backdrop-blur-md rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/40 text-center group"
            >
              <div className="w-16 h-16 mx-auto bg-rose-100 rounded-full flex items-center justify-center mb-6 text-rose-500 group-hover:scale-110 transition-transform duration-300">
                <trait.icon className="w-8 h-8" />
              </div>
              <h3 className="font-playfair text-2xl text-slate-800 mb-4">{trait.title}</h3>
              <p className="text-slate-600 font-light leading-relaxed">{trait.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
