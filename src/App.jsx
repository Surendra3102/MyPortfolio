import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TechStackMatrix from './components/TechStackMatrix';
import ProjectsSection from './components/ProjectsSection';
import ExperienceEducation from './components/ExperienceEducation';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { fetchPortfolioData, fallbackPortfolioData } from './services/api';

export default function App() {
  const [data, setData] = useState(fallbackPortfolioData);
  const [loading, setLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    async function loadPortfolio() {
      try {
        const res = await fetchPortfolioData();
        if (res) setData(res);
      } catch (err) {
        console.error("Error loading portfolio payload:", err);
      } finally {
        // Brief minimum animation timing for seamless visual entry
        setTimeout(() => setLoading(false), 500);
      }
    }
    loadPortfolio();
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#0c0e12] flex flex-col items-center justify-center gap-4 z-50">
        <div className="w-12 h-12 rounded-2xl bg-surface-container border border-primary/50 flex items-center justify-center animate-pulse shadow-neon-blue">
          <span className="material-symbols-outlined text-primary text-2xl fill" style={{ fontVariationSettings: "'FILL' 1" }}>
            terminal
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-primary">
          <span className="w-2 h-2 rounded-full bg-tertiary pulse-glow"></span>
          <span>BOOTING CORE_SYSTEM...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0e12] text-[#e2e2e8] relative selection:bg-primary-container selection:text-on-primary-container">
      {/* Global Ambient Background Lights */}
      <div className="ambient-light-1" />
      <div className="ambient-light-2" />
      <div className="ambient-light-3" />

      {/* Top Navbar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Flow */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 pt-16 pb-12 relative z-10">
        <HeroSection
          profile={data.profile}
          onOpenResume={() => setResumeOpen(true)}
        />

        <TechStackMatrix skillCategories={data.skill_categories || []} />

        <ProjectsSection projects={data.projects || []} />

        <ExperienceEducation
          education={data.education || []}
          experiences={data.experiences || []}
        />

        <CertificationsSection certifications={data.certifications || []} />

        <ContactSection profile={data.profile} />
      </main>

      {/* Footer */}
      <Footer profile={data.profile} />

      {/* Resume Viewer / Print Modal */}
      {resumeOpen && (
        <ResumeModal
          profile={data.profile}
          education={data.education || []}
          experiences={data.experiences || []}
          skillCategories={data.skill_categories || []}
          certifications={data.certifications || []}
          onClose={() => setResumeOpen(false)}
        />
      )}
    </div>
  );
}
