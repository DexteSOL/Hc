import React from 'react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="text-center py-24 px-10 max-w-[700px] mx-auto mb-32">
      <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-gold mb-4">// Get In Touch</p>
      <h2 className="font-syne font-extrabold text-[clamp(1.8rem,4vw,3.5rem)] leading-tight bg-linear-to-r from-white via-gold-light to-gold bg-clip-text text-transparent mb-6">
        Let's Build Something Great Together
      </h2>
      <p className="text-muted text-[1rem] leading-relaxed mb-12">
        Whether you have a project in mind, need a community moderator who actually cares, or just want to chat about the latest in Web3 — I'm only a message away.
      </p>

      <motion.a
        href="https://x.com/harrison_chu"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -4, scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex items-center justify-between gap-6 bg-gold p-6 rounded-2xl w-full max-w-md mx-auto group shadow-[0_0_40px_rgba(240,192,64,0.35)] transition-all duration-300"
      >
        <span className="text-[#020408] font-bold text-sm uppercase tracking-wider">Collaborate via X</span>
        <div className="w-10 h-10 rounded-full bg-[#020408] flex items-center justify-center text-gold group-hover:scale-110 transition-transform duration-300">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>
      </motion.a>

      <div className="mt-16 flex justify-center gap-8">
        {['LinkedIn', 'Email', 'Discord'].map((platform) => (
          <a key={platform} href="#" className="font-mono text-[0.65rem] tracking-[0.15em] uppercase text-muted hover:text-gold transition-colors duration-200">
            {platform}
          </a>
        ))}
      </div>
    </section>
  );
}
