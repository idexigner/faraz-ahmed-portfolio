import React, { useMemo, useState } from 'react';
import { FadeIn } from './FadeIn';
import { ExternalLink, Layers, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { getVisibleProjects, type Project } from '../data/content';

const INITIAL_VISIBLE = 5;

function Gallery({ images, title }: { images: string[]; title: string }) {
  const [idx, setIdx] = useState(0);
  if (!images.length) return null;
  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return (
    <div className="w-full lg:w-[420px] shrink-0 z-10 flex flex-col gap-3">
      <div className="relative rounded-2xl overflow-hidden border border-[#D7E2EA]/15 bg-[#0A111C] aspect-[16/10] shadow-2xl group">
        <img
          src={images[idx]}
          alt={`${title} screenshot ${idx + 1}`}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-black/80 cursor-pointer"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-black/80 cursor-pointer"
              aria-label="Next screenshot"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/70 text-[10px] font-mono text-white/80">
          {idx + 1} / {images.length}
        </div>
      </div>
      {images.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIdx(i)}
              className={`shrink-0 w-14 h-10 rounded-md overflow-hidden border cursor-pointer ${
                i === idx ? 'border-emerald-400' : 'border-[#D7E2EA]/15 opacity-70 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" className="w-full h-full object-cover object-top" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <FadeIn delay={delay} y={30}>
      <article className="w-full rounded-3xl bg-[#121212] border border-[#D7E2EA]/10 p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row gap-8 items-start hover:border-[#D7E2EA]/30 transition-all duration-300 relative overflow-hidden group shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-emerald-500/15 via-cyan-500/5 to-transparent rounded-full blur-2xl pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity" />

        <div className="flex flex-col gap-4 flex-1 z-10 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border text-emerald-300 border-emerald-500/30 bg-emerald-950/40">
              {project.category}
            </span>
            <span className="text-xs text-[#D7E2EA]/50 font-mono tracking-wider">{project.period}</span>
            {project.featured && (
              <span className="text-[10px] uppercase tracking-widest text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                Featured
              </span>
            )}
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight group-hover:text-cyan-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-[#D7E2EA]/80 font-medium mt-1">{project.subtitle}</p>
          </div>

          <p className="text-sm sm:text-base text-[#D7E2EA]/85 leading-relaxed">{project.short}</p>

          {expanded && (
            <div className="flex flex-col gap-3 pt-1 animate-in fade-in">
              <p className="text-sm text-[#D7E2EA]/70 leading-relaxed font-light">{project.long}</p>
              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase font-bold tracking-widest text-[#D7E2EA]/50">
                  Key delivery
                </span>
                <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-[#D7E2EA]/80 font-light">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold shrink-0 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 cursor-pointer"
            >
              {expanded ? (
                <>
                  Show less <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Full case study <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400 hover:text-cyan-300"
              >
                Live site <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-[#191919] border border-[#D7E2EA]/10 text-xs font-mono text-[#D7E2EA]/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <Gallery images={project.images} title={project.title} />
      </article>
    </FadeIn>
  );
}

export const ProjectsSection: React.FC = () => {
  const [category, setCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const allVisible = useMemo(() => getVisibleProjects(), []);
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(allVisible.map((p) => p.category)))],
    [allVisible]
  );

  const filtered = useMemo(
    () => (category === 'All' ? allVisible : allVisible.filter((p) => p.category === category)),
    [category, allVisible]
  );

  const displayed = showAll || filtered.length <= INITIAL_VISIBLE ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const remaining = filtered.length - displayed.length;

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full bg-[#0E1726] text-[#D7E2EA] px-5 sm:px-8 md:px-12 py-24 sm:py-32 overflow-hidden border-t border-[#D7E2EA]/10"
    >
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-emerald-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center">
        <FadeIn delay={0} y={20}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D7E2EA]/20 bg-[#141414] text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-6">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Selected Production Systems</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} y={30}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-4"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
          >
            Featured Projects
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <p className="text-base sm:text-lg text-[#D7E2EA]/70 max-w-2xl text-center mb-10 font-light">
            Real production platforms — AI SaaS, marketplaces, finance, CRM trackers, and ops tools — with short
            summaries, full case write-ups, and every screenshot from the build archive.
          </p>
        </FadeIn>

        <FadeIn delay={0.25} y={15}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCategory(c);
                  setShowAll(false);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider border cursor-pointer transition-colors ${
                  category === c
                    ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                    : 'border-[#D7E2EA]/20 text-[#D7E2EA]/70 hover:border-[#D7E2EA]/40'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="w-full flex flex-col gap-10">
          {displayed.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={0.1 + Math.min(i, 6) * 0.06} />
          ))}
        </div>

        {remaining > 0 && (
          <FadeIn delay={0.1} y={20}>
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="mt-12 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#181818] hover:bg-[#222] border border-[#D7E2EA]/25 hover:border-emerald-500/40 text-sm font-semibold uppercase tracking-wider text-white transition-all cursor-pointer shadow-lg"
            >
              Show more projects
              <span className="text-emerald-400 font-mono text-xs">+{remaining}</span>
              <ChevronDown className="w-4 h-4 text-emerald-400" />
            </button>
          </FadeIn>
        )}

        {showAll && filtered.length > INITIAL_VISIBLE && (
          <FadeIn delay={0.05} y={10}>
            <button
              type="button"
              onClick={() => {
                setShowAll(false);
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/60 hover:text-emerald-400 cursor-pointer"
            >
              Show less <ChevronUp className="w-3.5 h-3.5" />
            </button>
          </FadeIn>
        )}
      </div>
    </section>
  );
};
