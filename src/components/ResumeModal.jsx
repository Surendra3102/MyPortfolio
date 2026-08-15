import React from 'react';

export default function ResumeModal({ profile, education = [], experiences = [], skillCategories = [], certifications = [], onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel p-6 sm:p-10 border border-primary/40 shadow-2xl bg-[#0e1015]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Controls */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary pulse-glow"></span>
            <span className="font-mono text-xs text-primary font-bold tracking-wider uppercase">
              RESUME_PAYLOAD // SURENDRA APPANAGIRI
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="btn-secondary px-4 py-2 rounded-xl font-mono text-xs text-secondary flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">print</span>
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-white border border-white/10 hover:border-primary/40 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>
        </div>

        {/* Printable Resume Canvas */}
        <div className="space-y-8 text-on-surface font-sans">
          {/* Header info */}
          <div className="text-center space-y-2 pb-6 border-b border-white/10">
            <h1 className="font-headline text-3xl font-extrabold text-white">
              {profile?.name || "Surendra Appanagiri"}
            </h1>
            <p className="font-mono text-xs text-primary">
              {profile?.location || "Hyderabad, Telangana"} | {profile?.email || "surendraappanagiri@gmail.com"} | {profile?.phone || "+91 8106679878"}
            </p>
            <p className="font-mono text-xs text-on-surface-variant">
              LinkedIn: {profile?.linkedin_url} | GitHub: {profile?.github_url}
            </p>
          </div>

          {/* Objective */}
          <div>
            <h2 className="font-headline text-sm font-bold text-secondary uppercase tracking-wider mb-2 border-b border-secondary/20 pb-1">
              OBJECTIVE
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {profile?.objective || profile?.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="font-headline text-sm font-bold text-secondary uppercase tracking-wider mb-3 border-b border-secondary/20 pb-1">
              EDUCATION
            </h2>
            {education.map((edu, idx) => (
              <div key={idx} className="space-y-1 text-xs sm:text-sm">
                <div className="flex justify-between font-semibold text-white">
                  <span>{edu.institution} — {edu.degree}</span>
                  <span className="font-mono text-primary text-xs">{edu.duration}</span>
                </div>
                <div className="text-tertiary font-mono text-xs">• {edu.grade}</div>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="font-headline text-sm font-bold text-secondary uppercase tracking-wider mb-3 border-b border-secondary/20 pb-1">
              TECHNICAL SKILLS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-surface-container border border-white/5">
                <strong className="text-primary font-mono block">Programming Languages:</strong>
                <span className="text-on-surface-variant">Python, JavaScript (ES6+)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container border border-white/5">
                <strong className="text-primary font-mono block">AI / ML:</strong>
                <span className="text-on-surface-variant">Generative AI (basics), Machine Learning (basics), NLP (basics)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container border border-white/5">
                <strong className="text-primary font-mono block">Frontend:</strong>
                <span className="text-on-surface-variant">HTML, CSS, JavaScript, React JS, Three.js, Tailwind</span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container border border-white/5">
                <strong className="text-primary font-mono block">Backend & APIs:</strong>
                <span className="text-on-surface-variant">Django, Django REST Framework, REST API Architecture</span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container border border-white/5">
                <strong className="text-primary font-mono block">Databases:</strong>
                <span className="text-on-surface-variant">MySQL, MongoDB, PostgreSQL, SQLite</span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container border border-white/5">
                <strong className="text-primary font-mono block">Cloud & DevOps:</strong>
                <span className="text-on-surface-variant">AWS (EC2, S3, Auto Scaling Groups, VPN), Git/GitHub CI/CD, Vercel, Render, GoDaddy</span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container border border-white/5 sm:col-span-2">
                <strong className="text-primary font-mono block">Integrations & Tools:</strong>
                <span className="text-on-surface-variant">Brevo (Email/CRM), VS Code, PyCharm, Postman, Jupyter Notebook, Render</span>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="font-headline text-sm font-bold text-secondary uppercase tracking-wider mb-3 border-b border-secondary/20 pb-1">
              FEATURED PROJECTS
            </h2>
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-surface-container border border-white/5 space-y-2">
                <div className="flex justify-between items-baseline font-bold text-white">
                  <span>Infynex Global — HR Consultancy Website (Freelance)</span>
                </div>
                <div className="font-mono text-[11px] text-primary">
                  Tech Stack: React JS, Django, Brevo, Vercel, Render, GoDaddy
                </div>
                <ul className="list-disc list-inside text-on-surface-variant space-y-1 text-xs">
                  <li>Revamped the company's website with a clean, modern UI/UX presenting services and industries.</li>
                  <li>Built four dedicated forms (Enquiry, Employer, Candidate, Employee) capturing leads directly.</li>
                  <li>Integrated Brevo for automated email notifications and client communication workflows.</li>
                  <li>Developed React JS frontend and Django REST APIs; deployed to Vercel and Render with custom GoDaddy DNS.</li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-surface-container border border-white/5 space-y-2">
                <div className="flex justify-between items-baseline font-bold text-white">
                  <span>Smart Meal Application</span>
                </div>
                <div className="font-mono text-[11px] text-primary">
                  Tech Stack: React, Django, MySQL, JWT, Render
                </div>
                <ul className="list-disc list-inside text-on-surface-variant space-y-1 text-xs">
                  <li>Designed and developed responsive meal ordering web app with real-time order tracking.</li>
                  <li>Built secure login/logout utilizing JWT and protected user routes with over 50 mock transactions tested.</li>
                  <li>Implemented automated CI/CD deployment with GitHub Actions to Render.</li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-surface-container border border-white/5 space-y-2">
                <div className="flex justify-between items-baseline font-bold text-white">
                  <span>Resume Screening System</span>
                </div>
                <div className="font-mono text-[11px] text-primary">
                  Tech Stack: Python, NLP, Machine Learning, Streamlit
                </div>
                <ul className="list-disc list-inside text-on-surface-variant space-y-1 text-xs">
                  <li>Built NLP-powered tool that compares resumes with job descriptions and displays match scores.</li>
                  <li>Leveraged ML models to extract, score, and rank technical keywords via Streamlit interface.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="font-headline text-sm font-bold text-secondary uppercase tracking-wider mb-3 border-b border-secondary/20 pb-1">
              CERTIFICATIONS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {certifications.map((c, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-surface-container border border-white/5">
                  <span className="material-symbols-outlined text-tertiary text-sm">verified</span>
                  <span className="text-white font-medium">{c.title}</span>
                  <span className="text-on-surface-variant font-mono text-[11px] ml-auto">({c.issuer})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
