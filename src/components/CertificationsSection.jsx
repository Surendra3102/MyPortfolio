import React from 'react';

export default function CertificationsSection({ certifications = [] }) {
  return (
    <section id="certifications" className="mt-20 pt-8">
      {/* Header */}
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container border border-outline-variant/30 font-mono text-[11px] text-tertiary mb-3">
          <span className="material-symbols-outlined text-sm">verified</span>
          VERIFIED_CREDENTIALS
        </div>
        <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-white">
          Certifications & <span className="text-tertiary neon-glow-tertiary">Accreditations</span>
        </h2>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {certifications.map((cert, idx) => (
          <div
            key={cert.id || idx}
            className="glass-card p-6 rounded-2xl flex flex-col justify-between border border-white/10 hover:border-tertiary/50 group transition-all duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-tertiary/10 border border-tertiary/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-tertiary text-2xl">workspace_premium</span>
              </div>
              <h3 className="font-headline text-base font-bold text-white group-hover:text-tertiary transition-colors mb-1.5">
                {cert.title}
              </h3>
              <p className="font-sans text-xs text-secondary font-medium">
                {cert.issuer}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/5">
              <span className="font-mono text-[11px] text-on-surface-variant">
                Issued: {cert.issue_date || '2024'}
              </span>
              <span className="material-symbols-outlined text-sm text-tertiary opacity-80">
                verified_user
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
