'use client';
import { motion } from 'motion/react';

const languages = [
  { lang: 'English', text: 'I love you' },
  { lang: 'French', text: 'Je t’aime' },
  { lang: 'Spanish', text: 'Te amo' },
  { lang: 'Italian', text: 'Ti amo' },
  { lang: 'German', text: 'Ich liebe dich' },
  { lang: 'Portuguese', text: 'Eu te amo' },
  { lang: 'Hindi', text: 'मैं तुमसे प्यार करता हूँ' },
  { lang: 'Japanese', text: '愛してる' },
  { lang: 'Korean', text: '사랑해' },
  { lang: 'Chinese', text: '我爱你' },
  { lang: 'Arabic', text: 'أحبك' },
  { lang: 'Russian', text: 'Я тебя люблю' },
  { lang: 'Turkish', text: 'Seni seviyorum' },
  { lang: 'Greek', text: 'Σ’ αγαπώ' },
  { lang: 'Bengali', text: 'আমি তোমায় ভালোবাসি' },
];

export default function Languages() {
  return (
    <section className="py-24 px-6 relative z-10 bg-rose-100/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl text-slate-800 mb-6">In Every Language</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            No matter how I say it, the feeling is always the same. My heart belongs to you.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {languages.map((item, index) => {
            const rotation = (index % 5) * 1.5 - 3;
            return (
            <motion.div
              key={item.lang}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, rotate: rotation }}
              className="bg-white/80 backdrop-blur-sm px-6 py-4 rounded-2xl shadow-sm border border-rose-100 flex flex-col items-center justify-center min-w-[140px] cursor-default"
            >
              <span className="font-playfair text-xl md:text-2xl text-rose-500 mb-1">{item.text}</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider">{item.lang}</span>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
}
