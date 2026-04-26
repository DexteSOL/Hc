import React from 'react';
import { motion } from 'motion/react';

export default function Skills() {
  const skills = [
    {
      icon: '✍️',
      name: 'Content Writing',
      desc: 'Crafting engaging articles, blog posts, social media copy, newsletters, and long-form content tailored to your audience. I write with clarity, personality, and purpose — content that educates, entertains, and converts.',
    },
    {
      icon: '🤝',
      name: 'Community Moderation',
      desc: 'Experienced in managing and moderating online communities across Discord, Telegram, Twitter/X, and forums. I foster healthy, engaged, and safe spaces where members feel heard and valued.',
    },
    {
      icon: '💻',
      name: 'Web Design & Development',
      desc: 'Designing and building visually stunning, responsive websites from scratch. I combine strong design sensibility with solid development skills (HTML, CSS, JS, React) to create digital experiences that stand out.',
    },
    {
      icon: '🌐',
      name: 'Web3 & Crypto Advocacy',
      desc: 'Deeply immersed in the world of Web3, blockchain, and decentralized technologies. I help projects communicate their value, educate users, and grow their community in this rapidly evolving space.',
    },
    {
      icon: '🚀',
      name: 'Growth & Engagement',
      desc: 'Strategic thinking combined with hands-on "reply guy" tactics to spark conversations and boost organic growth. I know how to get people talking and keep them coming back for more.',
    },
    {
      icon: '🎨',
      name: 'Brand Narrative',
      desc: 'Helping brands find their unique voice and tell their story in a way that resonates. I bridge the gap between technical complexity and human connection.',
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-16 max-w-[1100px] mx-auto">
      <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-gold mb-4">// What I Do</p>
      <h2 className="font-syne font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] mb-12 bg-linear-to-r from-white to-gold-light bg-clip-text text-transparent">
        Skills & Services
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-surface/70 border border-border rounded-[20px] p-8 relative overflow-hidden group hover:-translate-y-1.5 hover:border-gold/35 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300"
          >
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-linear-to-r from-transparent via-gold to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-350" />
            <span className="text-[2.2rem] mb-4 block">{skill.icon}</span>
            <div className="font-syne font-bold text-[1rem] text-white mb-2.5">{skill.name}</div>
            <div className="text-[0.83rem] text-muted leading-relaxed">{skill.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
