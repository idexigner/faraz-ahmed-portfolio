import React from 'react';
import { FadeIn } from './FadeIn';
import { Briefcase, GraduationCap, MapPin, Calendar, Sparkles } from 'lucide-react';
import { experiences, education, cvHighlights } from '../data/content';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative min-h-screen w-full bg-[#0E1726] text-[#D7E2EA] px-5 sm:px-8 md:px-12 py-24 sm:py-32 overflow-hidden border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center">
        <FadeIn delay={0} y={20}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D7E2EA]/20 bg-[#141414] text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-6">
            <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
            <span>Track Record &amp; Timeline</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} y={30}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-4"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
          >
            Work Experience
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <p className="text-base sm:text-lg text-[#D7E2EA]/70 max-w-2xl text-center mb-16 font-light">
            8+ years from SharePoint engineer to full-stack team lead to senior engineer — shipping SaaS, commerce,
            finance, and AI systems with Node.js, Python, and modern full-stack stacks.
          </p>
        </FadeIn>

        <div className="w-full relative border-l-2 border-[#D7E2EA]/15 ml-4 sm:ml-6 pl-6 sm:pl-10 flex flex-col gap-12">
          {experiences.map((exp, i) => (
            <FadeIn key={exp.role + exp.period} delay={0.1 + i * 0.08} y={25}>
              <div className="relative group">
                <div
                  className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 ${
                    exp.current
                      ? 'border-emerald-400 bg-emerald-500 shadow-[0_0_12px_rgba(52,211,153,0.8)]'
                      : 'border-[#D7E2EA]/40 bg-[#0E1726] group-hover:border-emerald-400'
                  } transition-all`}
                />

                <div className="p-6 sm:p-8 rounded-2xl bg-[#121212] border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 transition-all flex flex-col gap-4 shadow-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D7E2EA]/10 pb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{exp.role}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-[#D7E2EA]/70">
                        <span className="font-semibold text-emerald-400">{exp.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">
                          Current
                        </span>
                      )}
                      <span className="text-xs font-mono text-[#D7E2EA]/60 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2 text-sm text-[#D7E2EA]/80 font-light leading-relaxed">
                    {exp.description.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="text-emerald-400 font-bold shrink-0 mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md bg-[#181818] border border-[#D7E2EA]/10 text-xs font-mono text-[#D7E2EA]/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CV project highlights */}
        <div className="w-full mt-20">
          <FadeIn delay={0.1} y={20}>
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-emerald-400" />
              <h3 className="text-2xl font-black uppercase tracking-tight text-white">Career Project Highlights</h3>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} y={20}>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {cvHighlights.map((h) => (
                <li
                  key={h}
                  className="p-4 rounded-xl bg-[#121212] border border-[#D7E2EA]/10 text-sm text-[#D7E2EA]/80 font-light flex gap-2"
                >
                  <span className="text-emerald-400 shrink-0">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <div className="w-full mt-20">
          <FadeIn delay={0.1} y={20}>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-6 h-6 text-emerald-400" />
              <h3 className="text-2xl font-black uppercase tracking-tight text-white">Education</h3>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu, i) => (
              <FadeIn key={edu.degree} delay={0.15 + i * 0.1} y={20}>
                <div className="p-6 rounded-2xl bg-[#121212] border border-[#D7E2EA]/10 hover:border-emerald-500/30 transition-all flex flex-col justify-between h-full">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 block mb-2">{edu.period}</span>
                    <h4 className="text-base font-bold text-white mb-1 leading-snug">{edu.degree}</h4>
                    <p className="text-sm text-[#D7E2EA]/70">{edu.institution}</p>
                  </div>
                  <span className="text-xs text-[#D7E2EA]/40 mt-4 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {edu.location}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
