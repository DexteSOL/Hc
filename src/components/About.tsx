import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  const stats = [
    { num: '5+', label: 'Years of content writing & digital communication' },
    { num: '∞', label: 'Comments replied, communities defended, conversations sparked' },
    { num: 'Web3', label: 'Advocate for decentralised, community-owned internet' },
    { num: '100%', label: 'Committed to quality, authenticity and results' },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-16 max-w-[1100px] mx-auto">
      <p className="font-mono text-[0.68rem] tracking-[0.25em] uppercase text-gold mb-4">// Who I Am</p>
      <h2 className="font-syne font-extrabold text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] mb-12 bg-linear-to-r from-white to-gold-light bg-clip-text text-transparent">
        A Creative, A Builder,<br />A Voice Online
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-5"
        >
          <p className="text-[1rem] leading-loose text-[#b0bcd4]">
            I'm <strong className="text-gold-light font-semibold">Harrison Chukwuemeka</strong> — a multi-skilled digital creative passionate about creating meaningful online experiences. I wear many hats: I write content that connects, design and develop websites that impress, moderate communities that thrive, and advocate for the decentralised future of the internet.
          </p>
          <p className="text-[1rem] leading-loose text-[#b0bcd4]">
            Known in online spaces as a dedicated <strong className="text-gold-light font-semibold">reply guy</strong>, I'm the person in the comments shaping conversations, building relationships, and keeping communities engaged and vibrant. Whether it's a tweet thread, a Discord server, or a full web project — I show up and deliver.
          </p>
          <p className="text-[1rem] leading-loose text-[#b0bcd4]">
            I believe in the power of <strong className="text-gold-light font-semibold">words, design, and community</strong> — and I bring all three together to help brands and projects grow their digital presence with authenticity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-5"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="metric-card"
            >
              <div className="font-syne font-extrabold text-3xl text-gold mb-1">{stat.num}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
