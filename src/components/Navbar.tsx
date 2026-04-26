import React from 'react';

export default function Navbar() {
  const links = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Web3', href: '#web3' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 flex justify-between items-center px-12 py-8 z-100 bg-linear-to-b from-bg/95 to-transparent backdrop-blur-xs">
      <div className="font-syne font-extrabold text-xl tracking-tighter text-gold uppercase">
        H. Chukwuemeka
      </div>
      <ul className="hidden md:flex gap-8 list-none">
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="text-[11px] font-medium tracking-[0.2em] uppercase text-muted hover:text-[#f0f4ff] transition-colors duration-200"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
