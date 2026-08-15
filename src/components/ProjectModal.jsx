import React from 'react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel p-6 sm:p-8 border border-primary/40 shadow-2xl bg-[#111318]/95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-white border border-white/10 hover:border-primary/50 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Category & Order */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full font-mono text-[11px] bg-primary/15 text-primary border border-primary/30">
            {project.category || 'Full Stack'}
          </span>
          <span className="font-mono text-[11px] text-tertiary">
            PROJ_ID: 0{project.id || 1}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="font-headline text-2xl sm:text-3xl font-bold text-white mb-2">
          {project.title}
        </h3>
        <p className="font-sans text-sm text-secondary font-medium mb-6">
          {project.subtitle}
        </p>

        {/* Project Image */}
        {project.image_url && (
          <div className="rounded-2xl overflow-hidden mb-6 border border-white/10 relative h-60 sm:h-72">
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent"></div>
          </div>
        )}

        {/* Description */}
        <div className="space-y-4 mb-6">
          <h4 className="font-headline text-base font-semibold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">info</span>
            Architecture & Summary
          </h4>
          <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Key Features Bullet Points */}
        {project.key_features && project.key_features.length > 0 && (
          <div className="space-y-3 mb-6">
            <h4 className="font-headline text-base font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">check_circle</span>
              Key Implementation Features
            </h4>
            <ul className="space-y-2.5">
              {project.key_features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 font-sans text-sm text-on-surface-variant"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack Chips */}
        <div className="mb-8">
          <h4 className="font-headline text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary">layers</span>
            Technologies Employed
          </h4>
          <div className="flex flex-wrap gap-2">
            {(project.tech_stack || []).map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-surface-container font-mono text-xs text-primary border border-primary/25"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
          {project.live_demo_url && (
            <a
              href={project.live_demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-6 py-2.5 rounded-xl font-mono text-xs font-semibold text-white uppercase flex items-center gap-2"
            >
              Live Demo / Site
              <span className="material-symbols-outlined text-base">open_in_new</span>
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-6 py-2.5 rounded-xl font-mono text-xs font-semibold text-secondary uppercase flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">code</span>
              View Repository
            </a>
          )}
          <button
            onClick={onClose}
            className="ml-auto px-5 py-2.5 rounded-xl font-mono text-xs text-on-surface-variant hover:text-white border border-outline-variant/30 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
