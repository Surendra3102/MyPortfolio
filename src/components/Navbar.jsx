import React, { useState, useEffect } from 'react';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 left-0 right-0 ${
        scrolled
          ? 'bg-[#111318]/85 backdrop-blur-xl border-b border-primary/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] py-3'
          : 'bg-[#111318]/50 backdrop-blur-md border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-surface-container-high border border-primary/40 flex items-center justify-center shadow-neon-blue/30 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-primary text-2xl fill" style={{ fontVariationSettings: "'FILL' 1" }}>
              terminal
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-lg font-extrabold tracking-tight text-white group-hover:text-primary transition-colors">
              SURENDRA<span className="text-primary">.DEV</span>
            </span>
            <span className="font-mono text-[10px] tracking-widest text-on-surface-variant flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary pulse-glow"></span>
              CORE_SYSTEM
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-on-surface-variant text-sm font-medium hover:text-primary transition-colors duration-200 tracking-wide font-sans relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenResume}
            className="btn-secondary px-4 py-2 rounded-lg font-mono text-xs text-secondary tracking-wider uppercase flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-base">description</span>
            Resume
          </button>
          <a
            href="#contact"
            className="btn-primary px-5 py-2.5 rounded-lg font-mono text-xs font-semibold text-white tracking-wider uppercase flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">bolt</span>
            Initiate Contact
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-primary p-2 rounded-lg bg-surface-container border border-outline-variant/30 hover:border-primary transition-colors"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#111318]/95 backdrop-blur-2xl border-b border-primary/20 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-on-surface hover:text-primary font-mono text-sm py-2 border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="material-symbols-outlined text-xs text-primary">arrow_forward_ios</span>
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="btn-secondary w-full py-3 rounded-lg font-mono text-xs text-secondary text-center uppercase flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">description</span>
              View Resume
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full py-3 rounded-lg font-mono text-xs font-semibold text-white text-center uppercase flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">send</span>
              Initiate Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
