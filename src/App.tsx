/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Background from './components/Background';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Web3 from './components/Web3';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="relative z-2">
      <Background />
      <CustomCursor />
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        
        <div className="h-px bg-white/5 mx-12" />
        <About />
        
        <div className="h-px bg-white/5 mx-12" />
        <Skills />
        
        <div className="h-px bg-white/5 mx-12" />
        <Experience />
        
        <div className="h-px bg-white/5 mx-12" />
        <Web3 />
        
        <div className="h-px bg-white/5 mx-12" />
        <Contact />
      </main>

      <footer className="flex flex-col md:flex-row justify-between items-center px-12 py-8 border-t border-white/5 z-10 bg-bg">
        <div className="flex gap-6 text-[10px] uppercase tracking-widest text-muted mb-4 md:mb-0">
          <span>Lagos, Nigeria</span>
          <span>Available for Work</span>
        </div>
        <div className="text-[10px] uppercase tracking-widest text-muted text-center md:text-right">
          © {new Date().getFullYear()} Harrison Chukwuemeka • Digital Specialist
        </div>
      </footer>
    </div>
  );
}
