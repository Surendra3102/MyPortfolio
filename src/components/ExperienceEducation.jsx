import React from 'react';

export default function ExperienceEducation({ education = [], experiences = [] }) {
  return (
    <section id="education" className="mt-24 pt-10 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Education Core */}
        <div className="lg:col-span-6 relative">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/40 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-2xl">school</span>
            </div>
            <div>
              <div className="font-mono text-[10px] text-primary tracking-widest uppercase">ACADEMIC_FOUNDATION</div>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-white">Education Core</h2>
            </div>
          </div>

          <div className="space-y-8 relative pl-6 border-l-2 border-primary/20">
            {education.map((item, idx) => (
              <div key={item.id || idx} className="relative group">
                {/* Glowing Timeline Node */}
                <div className="absolute -left-[31px] top-4 w-3.5 h-3.5 rounded-full bg-primary shadow-[0_0_12px_#00d2ff] border-2 border-[#0c0e12]"></div>

                <div className="glass-panel p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-primary font-semibold">
                      {item.duration}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-tertiary/15 text-tertiary font-mono text-[11px] border border-tertiary/30">
                      {item.grade || 'CGPA: 8.6/10.0'}
                    </span>
                  </div>

                  <h3 className="font-headline text-lg font-bold text-white group-hover:text-primary transition-colors">
                    {item.degree}
                  </h3>
                  <p className="font-sans text-xs text-secondary font-medium mt-1">
                    {item.institution}
                  </p>

                  <p className="font-sans text-xs text-on-surface-variant mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Professional Ops & Experience */}
        <div id="experience" className="lg:col-span-6 relative scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/40 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-2xl">work</span>
            </div>
            <div>
              <div className="font-mono text-[10px] text-secondary tracking-widest uppercase">PRODUCTION_OPERATIONS</div>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-white">Professional Ops</h2>
            </div>
          </div>

          <div className="space-y-8 relative pl-6 border-l-2 border-secondary/20">
            {experiences.map((exp, idx) => (
              <div key={exp.id || idx} className="relative group">
                {/* Glowing Timeline Node */}
                <div className="absolute -left-[31px] top-4 w-3.5 h-3.5 rounded-full bg-secondary shadow-[0_0_12px_#ff00e5] border-2 border-[#0c0e12]"></div>

                <div className="glass-card p-6 rounded-2xl border border-secondary/20 hover:border-secondary/50 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-secondary font-semibold">
                      {exp.duration}
                    </span>
                    {exp.is_freelance && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary font-mono text-[11px] border border-primary/30">
                        Freelance
                      </span>
                    )}
                  </div>

                  <h3 className="font-headline text-lg font-bold text-white group-hover:text-secondary transition-colors">
                    {exp.role}
                  </h3>
                  <p className="font-sans text-xs text-tertiary font-medium mt-0.5">
                    {exp.company} • {exp.location}
                  </p>

                  <p className="font-sans text-xs text-on-surface-variant mt-3 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Key Achievements */}
                  {exp.key_achievements && exp.key_achievements.length > 0 && (
                    <ul className="mt-3 space-y-1.5 border-t border-white/5 pt-3">
                      {exp.key_achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="font-sans text-xs text-on-surface-variant flex items-start gap-2">
                          <span className="material-symbols-outlined text-[14px] text-secondary mt-0.5">check_small</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {(exp.technologies || []).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-surface-container font-mono text-[10px] text-on-surface-variant border border-outline-variant/30"
                      >
                        #{tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
