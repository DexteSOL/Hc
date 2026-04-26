import React from 'react';
import { motion } from 'motion/react';

export default function Web3() {
  return (
    <section id="web3" className="py-24 px-6 md:px-16 max-w-[1100px] mx-auto">
      <div className="bg-linear-to-br from-cyan/4 via-gold/6 to-transparent border border-cyan/15 rounded-3xl p-12 text-center relative overflow-hidden group">
        <div className="absolute w-[400px] h-[400px] bg-radial-[circle] from-cyan/7 to-transparent -top-[100px] -right-[100px] pointer-events-none group-hover:scale-110 transition-transform duration-700" />
        
        <motion.span
          initial={{ rotate: -15, scale: 0.8 }}
          whileInView={{ rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          className="text-[3.5rem] mb-5 block"
        >
          🌐
        </motion.span>
        
        <h3 className="font-syne font-extrabold text-[1.8rem] bg-linear-to-r from-cyan to-gold bg-clip-text text-transparent mb-4">
          The Web3 Future
        </h3>
        
        <p className="text-muted leading-relaxed max-w-[580px] mx-auto text-[0.95rem]">
          I advocate for the decentralization of digital identity and community-owned platforms. My work in Web3 focuses on bridging the communication gap between technical protocols and mainstream adoption, ensuring that the human element remains at the core of technical evolution.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          {['DAOs', 'NFTs', 'Community Governance', 'DeFi'].map((tag) => (
            <span key={tag} className="px-4 py-1.5 rounded-full border border-cyan/10 bg-cyan/5 text-[0.7rem] font-mono text-cyan/70 tracking-wider uppercase">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
