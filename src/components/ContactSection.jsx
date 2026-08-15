import React, { useState } from 'react';
import { sendContactMessage } from '../services/api';

export default function ContactSection({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Portfolio Contact Transmission',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    message: '',
    error: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (status.error) setStatus({ ...status, error: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        ...status,
        error: 'Please populate TARGET_ID, COMM_CHANNEL, and PAYLOAD fields before transmitting.',
      });
      return;
    }

    setStatus({ submitting: true, success: false, message: '', error: '' });

    const result = await sendContactMessage(formData);

    if (result.success) {
      setStatus({
        submitting: false,
        success: true,
        message: result.message || 'Transmission received! Surendra will respond promptly.',
        error: '',
      });
      setFormData({
        name: '',
        email: '',
        subject: 'Portfolio Contact Transmission',
        message: '',
      });
    } else {
      const errMsg = typeof result.error === 'object' 
        ? Object.values(result.error).flat().join(' ') 
        : result.error;
      setStatus({
        submitting: false,
        success: false,
        message: '',
        error: errMsg || 'Failed to transmit data payload. Please try again.',
      });
    }
  };

  return (
    <section id="contact" className="mt-28 pt-10 scroll-mt-24">
      <div className="glass-panel rounded-3xl p-6 sm:p-10 md:p-14 relative overflow-hidden border border-outline-variant/40 shadow-[0_0_50px_rgba(0,0,0,0.6)]">
        {/* Ambient Glows */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/15 rounded-full blur-[110px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-secondary/15 rounded-full blur-[110px] pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          {/* Left Column: Contact Intro & Direct Channels */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container border border-primary/30 font-mono text-[11px] text-primary">
                <span className="w-2 h-2 rounded-full bg-primary pulse-glow"></span>
                COMMUNICATION_PROTOCOL
              </div>

              <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                Initialize <br />
                <span className="text-gradient font-black">Connection.</span>
              </h2>

              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                Whether you're building a scalable web application, integrating intelligent AI/ML pipelines, or looking for a dedicated Full Stack + AI Engineer, I'm available for full-time roles and freelance opportunities.
              </p>

              <div className="pt-2 space-y-3 font-mono text-xs">
                <div className="flex items-center gap-3 text-on-surface-variant p-2 rounded-lg bg-surface-container-low/60 border border-white/5">
                  <span className="material-symbols-outlined text-primary text-lg">mail</span>
                  <a href={`mailto:${profile?.email || 'surendraappanagiri@gmail.com'}`} className="hover:text-primary transition-colors">
                    {profile?.email || 'surendraappanagiri@gmail.com'}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-on-surface-variant p-2 rounded-lg bg-surface-container-low/60 border border-white/5">
                  <span className="material-symbols-outlined text-secondary text-lg">call</span>
                  <a href={`tel:${profile?.phone || '+918106679878'}`} className="hover:text-secondary transition-colors">
                    {profile?.phone || '+91 8106679878'}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-on-surface-variant p-2 rounded-lg bg-surface-container-low/60 border border-white/5">
                  <span className="material-symbols-outlined text-tertiary text-lg">location_on</span>
                  <span>{profile?.location || 'Hyderabad, Telangana'}</span>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-4 flex items-center gap-3">
              <a
                href={profile?.github_url || 'https://github.com/Surendra3102'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-on-surface-variant hover:text-primary border border-outline-variant/30 hover:border-primary/50 transition-all hover:scale-105"
                title="GitHub Profile"
              >
                <span className="material-symbols-outlined text-xl">code</span>
              </a>
              <a
                href={profile?.linkedin_url || 'https://linkedin.com/in/iamsurendra'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-on-surface-variant hover:text-secondary border border-outline-variant/30 hover:border-secondary/50 transition-all hover:scale-105"
                title="LinkedIn Profile"
              >
                <span className="material-symbols-outlined text-xl">link</span>
              </a>
              <a
                href={`mailto:${profile?.email || 'surendraappanagiri@gmail.com'}`}
                className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-on-surface-variant hover:text-tertiary border border-outline-variant/30 hover:border-tertiary/50 transition-all hover:scale-105"
                title="Send Direct Email"
              >
                <span className="material-symbols-outlined text-xl">alternate_email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Cyberpunk Transmission Form */}
          <div className="lg:col-span-7 bg-[#080a0e]/90 p-6 sm:p-8 rounded-2xl border border-primary/25 backdrop-blur-xl shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-t-2xl"></div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-mono text-[11px] text-on-surface-variant mb-2 tracking-wider">
                  TARGET_ID (Your Name / Entity) *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe // Recruiter"
                  className="input-glass w-full rounded-xl px-4 py-3 text-xs sm:text-sm"
                  required
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] text-on-surface-variant mb-2 tracking-wider">
                  COMM_CHANNEL (Your Email Address) *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. contact@domain.com"
                  className="input-glass w-full rounded-xl px-4 py-3 text-xs sm:text-sm"
                  required
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] text-on-surface-variant mb-2 tracking-wider">
                  PAYLOAD (Message / Project Requirements) *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Transmit your message, inquiry, or project scope..."
                  className="input-glass w-full rounded-xl px-4 py-3 text-xs sm:text-sm resize-none"
                  required
                ></textarea>
              </div>

              {/* Status Alert */}
              {status.success && (
                <div className="p-3.5 rounded-xl bg-tertiary/15 border border-tertiary/40 text-tertiary font-mono text-xs flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">check_circle</span>
                  <span>{status.message}</span>
                </div>
              )}

              {status.error && (
                <div className="p-3.5 rounded-xl bg-error/15 border border-error/40 text-error font-mono text-xs flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">error</span>
                  <span>{status.error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.submitting}
                className="btn-primary w-full py-4 rounded-xl font-mono text-xs font-bold text-white uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {status.submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Transmitting Packet...
                  </>
                ) : (
                  <>
                    Transmit Data
                    <span className="material-symbols-outlined text-sm">send</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
