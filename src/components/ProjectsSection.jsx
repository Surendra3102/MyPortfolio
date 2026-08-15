import React, { useState } from 'react';
import ProjectModal from './ProjectModal';

export default function ProjectsSection({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['all', 'Full Stack', 'AI/ML', 'Backend API'];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="mt-24 pt-10 scroll-mt-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container border border-outline-variant/30 font-mono text-[11px] text-primary mb-3">
            <span className="material-symbols-outlined text-sm">rocket_launch</span>
            PRODUCTION_BUILDS
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Featured <span className="text-primary neon-glow-primary">Projects</span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full font-mono text-xs tracking-wider transition-all ${
                activeFilter === cat
                  ? 'bg-primary text-on-primary font-bold shadow-neon-blue/30'
                  : 'bg-surface-container text-on-surface-variant hover:text-white border border-outline-variant/20 hover:border-outline-variant/50'
              }`}
            >
              {cat === 'all' ? 'ALL PROJECTS' : cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-[1500px]">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id || idx}
            className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full border border-white/10 hover:border-primary/50 transition-all duration-500"
          >
            {/* Card Media Header */}
            <div className="h-60 overflow-hidden relative cursor-pointer" onClick={() => setSelectedProject(project)}>
              <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-primary/10 z-10 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              <img
                src={
                  project.image_url ||
                  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
                }
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />

              {/* Floating Top Badges */}
              <div className="absolute top-4 right-4 z-20 flex flex-wrap gap-2">
                <span className="bg-[#111318]/90 backdrop-blur-md px-3 py-1 rounded-full font-mono text-[11px] text-primary border border-primary/40 shadow-lg">
                  {project.category || 'Full Stack'}
                </span>
                {project.is_featured && (
                  <span className="bg-[#111318]/90 backdrop-blur-md px-3 py-1 rounded-full font-mono text-[11px] text-secondary border border-secondary/40 shadow-lg flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">star</span>
                    Featured
                  </span>
                )}
              </div>

              {/* View Overlay on Hover */}
              <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                <span className="btn-primary px-4 py-2 rounded-lg font-mono text-xs text-white uppercase flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm">visibility</span>
                  Quick Inspect
                </span>
              </div>
            </div>

            {/* Card Content Body */}
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h3
                  onClick={() => setSelectedProject(project)}
                  className="font-headline text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors cursor-pointer"
                >
                  {project.title}
                </h3>
                <p className="font-sans text-xs text-secondary font-medium mb-3">
                  {project.subtitle}
                </p>
                <p className="font-sans text-sm text-on-surface-variant line-clamp-3 mb-5 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {(project.tech_stack || []).slice(0, 5).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-surface-container font-mono text-[11px] text-on-surface-variant border border-outline-variant/30"
                    >
                      {tech}
                    </span>
                  ))}
                  {(project.tech_stack || []).length > 5 && (
                    <span className="px-2 py-1 rounded-md bg-surface-container font-mono text-[11px] text-primary">
                      +{(project.tech_stack || []).length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-primary hover:text-primary-fixed font-mono text-xs flex items-center gap-1.5 transition-colors"
                >
                  View Architecture
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>

                <div className="flex items-center gap-3">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-white border border-outline-variant/30 hover:border-primary/40 transition-colors"
                      title="Source Code"
                    >
                      <span className="material-symbols-outlined text-base">code</span>
                    </a>
                  )}
                  {project.live_demo_url && (
                    <a
                      href={project.live_demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 hover:border-primary transition-colors"
                      title="Live Preview"
                    >
                      <span className="material-symbols-outlined text-base">open_in_new</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Dialog */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
