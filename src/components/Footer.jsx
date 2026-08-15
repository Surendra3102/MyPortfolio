import React from 'react';

export default function Footer({ profile }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-16 bg-[#07090c] border-t border-outline-variant/20 mt-28 relative z-10">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 flex flex-col items-center text-center gap-6">
        {/* Logo & Brand */}
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl fill" style={{ fontVariationSettings: "'FILL' 1" }}>
            terminal
          </span>
          <span className="font-headline text-xl font-extrabold tracking-tight text-white">
            SURENDRA<span className="text-primary">.DEV</span>
          </span>
        </div>

        <p className="font-sans text-xs text-on-surface-variant max-w-md">
          Designed and engineered with React JS, Three.js, and Django REST Framework. 
          Architected for high visual fidelity and robust backend stability.
        </p>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-mono text-on-surface-variant">
          <a
            href={profile?.github_url || 'https://github.com/Surendra3102'}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">code</span> GitHub
          </a>
          <a
            href={profile?.linkedin_url || 'https://linkedin.com/in/iamsurendra'}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">link</span> LinkedIn
          </a>
          <a
            href={`mailto:${profile?.email || 'surendraappanagiri@gmail.com'}`}
            className="hover:text-tertiary transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">mail</span> Email
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between w-full pt-8 border-t border-white/5 text-[11px] font-mono text-outline-variant gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-tertiary pulse-glow"></span>
            <span className="text-tertiary">SYSTEM_STATUS: NOMINAL</span>
          </div>

          <div className="text-center">
            © {new Date().getFullYear()} Surendra Appanagiri // TERMINAL ACCESS GRANTED
          </div>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary border border-white/5 hover:border-primary/30 transition-all flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">arrow_upward</span>
            <span>BACK_TO_TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
