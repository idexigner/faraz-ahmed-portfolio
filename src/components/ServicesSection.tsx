import React from 'react';
import { FadeIn } from './FadeIn';
import { Layout } from 'lucide-react';
import { services } from '../data/content';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-[#0E1726] text-[#D7E2EA] px-5 sm:px-8 md:px-12 py-24 sm:py-32 overflow-hidden border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center">
        <FadeIn delay={0} y={20}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D7E2EA]/20 bg-[#141414] text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-6">
            <Layout className="w-3.5 h-3.5 text-emerald-400" />
            <span>What I Deliver</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} y={30}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-4"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
          >
            Expertise
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <p className="text-base sm:text-lg text-[#D7E2EA]/70 max-w-2xl text-center mb-16 font-light">
            End-to-end product engineering — backends, admin panels, customer apps, and the integrations that keep them
            running in production.
          </p>
        </FadeIn>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <FadeIn key={s.num} delay={0.1 + i * 0.06} y={25}>
              <div className="h-full p-6 sm:p-8 rounded-2xl bg-[#121212] border border-[#D7E2EA]/10 hover:border-emerald-500/30 transition-all flex flex-col gap-4">
                <span className="text-xs font-mono text-emerald-400 tracking-widest">{s.num}</span>
                <h3 className="text-xl font-bold text-white tracking-tight">{s.title}</h3>
                <p className="text-sm text-[#D7E2EA]/70 font-light leading-relaxed">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
