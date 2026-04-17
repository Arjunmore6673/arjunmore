'use client';

import { useState, useEffect } from 'react';
import { MY_DATA } from '../data/content';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a1a]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
          className="text-xl font-bold tracking-tight text-white"
        >
          <span className="text-[#7c3aed]">&lt;</span>
          Arjun More
          <span className="text-[#7c3aed]"> /&gt;</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 relative group cursor-pointer"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] group-hover:w-full transition-all duration-300" />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={`mailto:${MY_DATA.personalDetails.mail}`}
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Hire Me
        </a>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-btn"
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden bg-[#0d0d25]/95 backdrop-blur-md border-b border-white/10 overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-screen py-4' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left py-3 text-base font-medium text-white/80 hover:text-white border-b border-white/5 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={`mailto:${MY_DATA.personalDetails.mail}`}
              className="block text-center py-3 px-6 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-white text-sm font-semibold"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
