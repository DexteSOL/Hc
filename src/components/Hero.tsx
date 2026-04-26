import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  const roles = [
    { emoji: '✍️', label: 'Content Writer' },
    { emoji: '🤝', label: 'Community Moderator' },
    { emoji: '💻', label: 'Web Designer & Developer' },
    { emoji: '🌐', label: 'Web3 Advocate' },
    { emoji: '💬', label: 'Reply Guy' },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-12 pt-32 pb-20 relative lg:items-start lg:text-left lg:max-w-7xl lg:mx-auto lg:grid lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-12 xl:col-span-7 flex flex-col justify-center items-center lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-3 py-1 border border-gold/30 rounded-full text-[10px] uppercase tracking-widest text-gold mb-6 w-max"
        >
          ✦ Digital Strategist & Developer
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="font-syne font-extrabold text-[clamp(3rem,8vw,5.5rem)] lg:text-7xl leading-[0.9] tracking-tight mb-8"
        >
          Architecting <br />
          <span className="text-gold">Digital Connections.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-text-secondary max-w-xl leading-relaxed mb-8"
        >
          Multi-skilled creative specializing in community moderation, technical content, and front-end development. Bridging the gap between brands and their digital audiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="flex flex-wrap justify-center lg:justify-start gap-3 mb-10"
        >
          {roles.map((role) => (
            <div
              key={role.label}
              className="role-pill"
            >
              <span className="text-gold">{role.emoji}</span> {role.label}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-center gap-6"
        >
          <a
            href="#contact"
            className="px-8 py-4 bg-gold text-bg font-bold uppercase tracking-widest text-xs rounded-full shadow-[0_0_20px_rgba(240,192,64,0.3)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(240,192,64,0.5)]"
          >
            Get In Touch
          </a>
          <div className="hidden sm:block h-[1px] w-20 bg-muted/30"></div>
          <span className="hidden sm:block text-[10px] uppercase tracking-widest text-muted">Est. 2018</span>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="hidden xl:flex xl:col-span-5 flex-col justify-center"
      >
        <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-md">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-8">Executive Overview</h3>
          <div className="space-y-8">
            {[
              { title: "Moderation & Ops", desc: "Discord, X & Telegram infrastructure." },
              { title: "Technical Writing", desc: "Simplifying complex digital systems." },
              { title: "Interface Design", desc: "Crafting performant web experiences." }
            ].map((item, i) => (
              <div key={i} className="flex gap-5">
                <div className={`w-1 h-12 ${i === 0 ? 'bg-gold' : 'bg-muted/30'}`} />
                <div>
                  <div className="text-sm font-bold text-[#f0f4ff] mb-1 uppercase tracking-wide">{item.title}</div>
                  <div className="text-xs text-muted leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
