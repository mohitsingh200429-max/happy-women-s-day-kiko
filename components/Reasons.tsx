'use client';
import { motion } from 'motion/react';

const reasons = [
  "Your smile brightens my darkest days.",
  "Your strength inspires me to keep going.",
  "Your kindness makes the world a softer place.",
  "Your laugh is my absolute favorite sound.",
  "You make ordinary moments feel magical.",
  "You make me want to be a better person.",
  "The way you look at me makes me feel invincible.",
  "Your passion for life is contagious."
];

export default function Reasons() {
  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl text-slate-800 mb-6">Why You&apos;re Amazing</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Just a few of the million reasons why I am so completely in love with you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border-l-4 border-rose-300 shadow-sm flex items-start space-x-4"
            >
              <span className="font-playfair text-3xl text-rose-300 italic opacity-50 leading-none">
                {(index + 1).toString().padStart(2, '0')}
              </span>
              <p className="text-slate-700 text-lg font-light pt-1">{reason}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
