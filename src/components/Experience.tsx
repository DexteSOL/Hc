import React from 'react';
import { motion } from 'motion/react';

export default function Experience() {
  const experiences = [
    {
      org: 'Independent / Freelance',
      role: 'Content Writer & Web Developer',
      desc: 'Developing high-end portfolios and landing pages for digital brands while crafting strategic content across tech and lifestyle niches.',
      tag: 'Present',
    },
    {
      org: 'Web3 Communities',
      role: 'Community Moderator & Advocate',
      desc: 'Managing several Discord and Telegram communities, facilitating growth, and ensuring a safe, engagement-rich environment for members.',
      tag: 'Current',
    },
    {
      org: 'Digital Voice Network',
      role: 'Head of Content Agency',
      desc: 'Led a team of writers to deliver high-quality editorial content for regional tech companies and startups.',
      tag: '2022 - 2024',
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-16 max-w-[1100px] mx-auto">
      <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-gold mb-4">// My Journey</p>
      <h2 className="font-syne font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] mb-12 bg-linear-to-r from-white to-gold-light bg-clip-text text-transparent">
        Work & Experience
      </h2>

      <div className="flex flex-col gap-7">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-surface/70 border border-border rounded-3xl p-9 md:px-10 relative overflow-hidden group flex flex-col md:flex-row md:justify-between items-start gap-5 hover:translate-x-1.5 hover:border-gold/30 transition-all duration-250"
          >
            <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-linear-to-b from-gold to-transparent" />
            <div>
              <div className="font-syne font-bold text-[1.1rem] text-gold mb-1.5">{exp.org}</div>
              <div className="text-[0.88rem] text-white font-medium mb-3">{exp.role}</div>
              <div className="text-[0.84rem] text-muted leading-relaxed max-w-[600px]">{exp.desc}</div>
            </div>
            <div className="font-mono text-[0.65rem] tracking-[0.1em] px-3.5 py-1.5 rounded-full border border-border text-gold-light whitespace-nowrap h-fit">
              {exp.tag}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
