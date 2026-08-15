import React from 'react';
import ShaderBackground from './ShaderBackground';
import Hero3DCanvas from './Hero3DCanvas';

export default function HeroSection({ profile, onOpenResume }) {
  return (
    <section
      id="hero"
      className="relative min-h-[750px] md:min-h-[850px] flex flex-col justify-center rounded-3xl overflow-hidden glass-panel p-6 sm:p-10 md:p-16 border-none shadow-[0_0_50px_rgba(0,0,0,0.6)] mt-24 mb-16"
    >
      {/* Background WebGL Fluid Shader */}
      <ShaderBackground opacity={0.65} />

      {/* Ambient Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c0e12] via-[#0c0e12]/80 to-transparent z-[1] pointer-events-none"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Hero Copy */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container-highest/80 border border-primary/30 font-mono text-xs text-tertiary backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary pulse-glow"></span>
            <span className="font-semibold tracking-wider">
              {profile?.status_badge || "SYSTEM ONLINE_"}
            </span>
          </div>

          {/* Main Display Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1]">
            <span className="text-white block">Architecting</span>
            <span className="text-gradient-cyan-magenta font-black neon-glow-primary block mt-1">
              Digital Realities.
            </span>
          </h1>

          {/* Subtitle / Bio */}
          <p className="font-sans text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
            I'm <strong className="text-primary">{profile?.name || "Surendra Appanagiri"}</strong>, a{' '}
            <span className="text-white font-medium">Python Full Stack Developer & AI Engineer</span>. 
            Bridging robust backend architectures in <span className="text-primary font-mono">Django REST</span> with 
            immersive <span className="text-secondary font-mono">React JS</span> interfaces and intelligent AI/ML workflows.
          </p>

          {/* Key Metric Badges */}
          <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
            <div className="bg-surface-container-low/70 border border-outline-variant/40 rounded-xl p-3 backdrop-blur-sm">
              <div className="font-mono text-primary text-xl font-bold">8.6 / 10</div>
              <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">B.Tech CGPA (AI)</div>
            </div>
            <div className="bg-surface-container-low/70 border border-outline-variant/40 rounded-xl p-3 backdrop-blur-sm">
              <div className="font-mono text-secondary text-xl font-bold">4+ Proj</div>
              <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Full Stack & AI</div>
            </div>
            <div className="bg-surface-container-low/70 border border-outline-variant/40 rounded-xl p-3 backdrop-blur-sm">
              <div className="font-mono text-tertiary text-xl font-bold">AWS + Brevo</div>
              <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Cloud & Auto CRM</div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#projects"
              className="btn-primary px-7 py-3.5 rounded-xl font-mono text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2"
            >
              View Projects
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </a>
            <a
              href="#contact"
              className="btn-secondary px-7 py-3.5 rounded-xl font-mono text-xs font-bold text-secondary uppercase tracking-widest flex items-center gap-2"
            >
              Initiate Handshake
            </a>
            <button
              onClick={onOpenResume}
              className="px-5 py-3.5 rounded-xl font-mono text-xs text-on-surface-variant hover:text-white border border-white/10 hover:border-primary/40 bg-surface-container-lowest/40 backdrop-blur-sm transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base text-primary">download</span>
              Resume
            </button>
          </div>
        </div>

        {/* Right Column: Interactive 3D Canvas */}
        <div className="lg:col-span-5 relative w-full h-[400px] md:h-[500px] flex items-center justify-center">
          <div className="w-full h-full max-w-md relative floating-element">
            <div className="absolute inset-0 rounded-2xl glass-card overflow-hidden shadow-2xl border border-primary/20">
              <Hero3DCanvas photoUrl={profile?.photo_url || '/surendra.jpg'} />
            </div>

            {/* Decorative Cyberpunk IDE Overlay */}
            <div className="absolute -bottom-5 -right-4 bg-surface-container-high/90 p-3.5 rounded-xl border border-primary/30 shadow-xl backdrop-blur-md flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center border border-tertiary/40">
                <span className="material-symbols-outlined text-tertiary text-xl">terminal</span>
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-tertiary flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-ping"></span>
                  Status: Ready & Listening
                </div>
                <div className="font-mono text-[10px] text-on-surface-variant">
                  Python • React • Django • AWS
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
