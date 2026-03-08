'use client';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const promises = [
  "I promise to support your dreams, no matter how big they are.",
  "I promise to listen to you with love, patience, and understanding.",
  "I promise to celebrate your wins, both big and small.",
  "I promise to remind you how special you are every single day.",
  "I promise to stand by you through everything life throws our way.",
  "I promise to keep choosing you, today and always."
];

export default function Promises() {
  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl text-slate-800 mb-6">My Promises to You</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            As we celebrate you today, I want to make these promises to you for all our tomorrows.
          </p>
        </motion.div>

        <div className="bg-white/70 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-lg border border-white/50 relative overflow-hidden">
          {/* Decorative corner element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200/30 rounded-bl-full"></div>
          
          <ul className="space-y-6 relative z-10">
            {promises.map((promise, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-4"
              >
                <CheckCircle2 className="w-6 h-6 text-rose-400 flex-shrink-0 mt-1" />
                <span className="text-lg text-slate-700 font-light">{promise}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
