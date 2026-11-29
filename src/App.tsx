import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactModal } from './components/ContactModal';
import { ScrollToTop } from './components/ScrollToTop';
import { ArrowUp, Github, Linkedin, Mail, FileText, Phone, MapPin } from 'lucide-react';
import { profile } from './data/content';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenContact = () => {
    setIsContactOpen(true);
    (window as any).triggerSunglasses?.(true, 60000);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
    (window as any).triggerSunglasses?.(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen w-full bg-[#0E1726] text-[#D7E2EA] font-['IBM_Plex_Sans',sans-serif] selection:bg-emerald-950 selection:text-emerald-300"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onOpenContact={handleOpenContact} />
      <AboutSection onOpenContact={handleOpenContact} />
      <ServicesSection />
      <ProjectsSection />
      <ExperienceSection />

      <footer id="contact" className="w-full bg-[#0A111C] border-t border-[#D7E2EA]/10 px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#D7E2EA]/10">
            <div className="flex flex-col">
              <span className="hero-heading font-black text-3xl sm:text-4xl uppercase tracking-tight">
                {profile.name}
              </span>
              <span className="text-xs sm:text-sm font-light text-[#D7E2EA]/60 uppercase tracking-widest mt-1">
                {profile.role} · {profile.location}
              </span>
              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[#D7E2EA]/50 font-mono">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 hover:text-white">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  {profile.email}
                </a>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="flex items-center gap-1.5 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  {profile.phone}
                </a>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  {profile.location}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181818] hover:bg-[#252525] border border-[#D7E2EA]/20 text-xs font-semibold uppercase tracking-wider text-white transition-all shadow-md hover:border-emerald-500/40"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Resume (PDF)</span>
              </a>
              <button
                type="button"
                onClick={handleOpenContact}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-emerald-800 via-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-400 text-xs font-semibold uppercase tracking-widest text-white transition-all shadow-[0_4px_16px_rgba(16,185,129,0.35)] border border-emerald-400/30 hover:scale-[1.02] cursor-pointer"
              >
                Get In Touch
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-6 text-sm text-[#D7E2EA]/70">
              <a href="#about" className="hover:text-white uppercase tracking-wider transition-colors text-xs">
                About
              </a>
              <a href="#services" className="hover:text-white uppercase tracking-wider transition-colors text-xs">
                Expertise
              </a>
              <a href="#projects" className="hover:text-white uppercase tracking-wider transition-colors text-xs">
                Projects
              </a>
              <a href="#experience" className="hover:text-white uppercase tracking-wider transition-colors text-xs">
                Experience
              </a>
              <button
                type="button"
                onClick={handleOpenContact}
                className="hover:text-white uppercase tracking-wider transition-colors text-xs cursor-pointer"
              >
                Contact
              </button>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D7E2EA]/20 flex items-center justify-center text-[#D7E2EA]/70 hover:text-white hover:border-[#D7E2EA]/50 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D7E2EA]/20 flex items-center justify-center text-[#D7E2EA]/70 hover:text-white hover:border-[#D7E2EA]/50 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                className="w-9 h-9 rounded-full border border-[#D7E2EA]/20 flex items-center justify-center text-[#D7E2EA]/70 hover:text-white hover:border-[#D7E2EA]/50 transition-colors ml-2 cursor-pointer"
                aria-label="Back to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-light text-[#D7E2EA]/40 pt-4 border-t border-[#D7E2EA]/5">
            <p>
              &copy; {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; WebGL.
            </p>
            <p className="mt-1 sm:mt-0">Node.js · Python · Laravel · React · Vue — SaaS, commerce, finance &amp; AI.</p>
          </div>
        </div>
      </footer>

      <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
      <ScrollToTop />
    </div>
  );
}
