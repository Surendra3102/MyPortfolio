import React, { useState } from 'react';

export default function TechStackMatrix({ skillCategories = [] }) {
  const [activeTab, setActiveTab] = useState('all');

  // Flatten all skills for 'all' tab or filter by category
  const allSkills = skillCategories.flatMap((cat) => cat.skills || []);
  const displayedSkills =
    activeTab === 'all'
      ? allSkills
      : skillCategories.find((c) => c.slug === activeTab)?.skills || [];

  const getIconColor = (index) => {
    const colors = [
      'text-primary group-hover:text-primary-container',
      'text-secondary group-hover:text-secondary-container',
      'text-tertiary group-hover:text-tertiary-fixed',
      'text-primary-fixed group-hover:text-primary',
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="skills" className="mt-20 pt-10 scroll-mt-24">
      {/* Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container border border-outline-variant/30 font-mono text-[11px] text-secondary mb-3">
          <span className="material-symbols-outlined text-sm">memory</span>
          COMPETENCY_MATRIX
        </div>
        <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          Tech Stack <span className="text-secondary neon-glow-secondary">Matrix</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary mt-4 rounded-full"></div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-xl font-mono text-xs tracking-wider transition-all ${
            activeTab === 'all'
              ? 'bg-primary/20 text-primary border border-primary/50 shadow-neon-blue/20'
              : 'bg-surface-container-low text-on-surface-variant hover:text-white border border-outline-variant/20 hover:border-outline-variant/40'
          }`}
        >
          ALL_MODULES ({allSkills.length})
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActiveTab(cat.slug)}
            className={`px-4 py-2 rounded-xl font-mono text-xs tracking-wider transition-all ${
              activeTab === cat.slug
                ? 'bg-secondary/20 text-secondary border border-secondary/50 shadow-neon-magenta/20'
                : 'bg-surface-container-low text-on-surface-variant hover:text-white border border-outline-variant/20 hover:border-outline-variant/40'
            }`}
          >
            {cat.name.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Bento Grid / Micro-glass Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {displayedSkills.map((skill, index) => (
          <div
            key={skill.name + index}
            className="glass-card p-5 rounded-xl flex flex-col items-center justify-between text-center gap-3 group cursor-default transition-all duration-300 hover:border-primary/40"
          >
            <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center border border-white/5 group-hover:border-primary/30 transition-colors">
              <span className={`material-symbols-outlined text-3xl transition-transform duration-300 group-hover:scale-110 ${getIconColor(index)}`}>
                {skill.icon_name || 'code'}
              </span>
            </div>

            <div>
              <div className="font-mono text-xs font-semibold text-white group-hover:text-primary transition-colors">
                {skill.name}
              </div>
              <div className="font-mono text-[10px] text-on-surface-variant mt-0.5">
                {skill.proficiency || 85}% Mastery
              </div>
            </div>

            {/* Proficiency Bar */}
            <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden mt-1">
              <div
                className="bg-gradient-to-r from-primary via-secondary to-tertiary h-full transition-all duration-700 ease-out"
                style={{ width: `${skill.proficiency || 85}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Cyberpunk IDE Code Terminal */}
      <div className="mt-12 p-6 rounded-2xl bg-[#050608]/90 border border-primary/20 font-mono text-xs sm:text-sm max-w-3xl mx-auto shadow-2xl backdrop-blur-md relative overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block"></span>
            <span className="text-[11px] text-on-surface-variant ml-2 font-mono">surendra_environment.py</span>
          </div>
          <div className="text-[10px] text-tertiary font-mono flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary pulse-glow"></span>
            EXEC: PYTHON 3.14
          </div>
        </div>

        {/* Syntax Highlighted Code */}
        <pre className="overflow-x-auto leading-relaxed text-on-surface-variant">
          <code>
            <span className="text-secondary">class</span> <span className="text-primary font-bold">SurendraDeveloper</span>:
            {'\n'}    <span className="text-outline"># Core Full Stack & AI Capabilities</span>
            {'\n'}    <span className="text-secondary">def</span> <span className="text-primary">__init__</span>(<span className="text-white">self</span>):
            {'\n'}        <span className="text-white">self</span>.name = <span className="text-tertiary">"Surendra Appanagiri"</span>
            {'\n'}        <span className="text-white">self</span>.role = <span className="text-tertiary">"Python Full Stack & AI Engineer"</span>
            {'\n'}        <span className="text-white">self</span>.core_backend = [<span className="text-tertiary">"Python"</span>, <span className="text-tertiary">"Django REST Framework"</span>, <span className="text-tertiary">"REST API"</span>]
            {'\n'}        <span className="text-white">self</span>.frontend = [<span className="text-tertiary">"React JS"</span>, <span className="text-tertiary">"Three.js"</span>, <span className="text-tertiary">"Tailwind CSS"</span>]
            {'\n'}        <span className="text-white">self</span>.ai_ml = [<span className="text-tertiary">"NLP"</span>, <span className="text-tertiary">"Machine Learning"</span>, <span className="text-tertiary">"Streamlit"</span>]
            {'\n'}        <span className="text-white">self</span>.cloud_ops = [<span className="text-tertiary">"AWS (EC2/S3)"</span>, <span className="text-tertiary">"CI/CD"</span>, <span className="text-tertiary">"Brevo CRM"</span>]
            {'\n'}
            {'\n'}    <span className="text-secondary">def</span> <span className="text-primary">deliver_value</span>(<span className="text-white">self</span>, client_requirements):
            {'\n'}        <span className="text-outline"># Architect scalable API & high-converting UI</span>
            {'\n'}        <span className="text-secondary">return</span> <span className="text-tertiary">"Production-grade, secure, performant software"</span>
          </code>
        </pre>
      </div>
    </section>
  );
}
