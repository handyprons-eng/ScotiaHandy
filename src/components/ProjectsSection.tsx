import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ProjectCategory, ProjectItem, PROJECTS } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const FILTER_OPTIONS: Array<'All' | ProjectCategory> = [
  'All',
  'Interiors',
  'Exteriors',
  'Roofing',
  'Decks',
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>();

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const selectedProject: ProjectItem | null =
    lightboxIndex !== null && visibleProjects[lightboxIndex]
      ? visibleProjects[lightboxIndex]
      : null;

  useEffect(() => {
    setActiveIndex(0);
    setLightboxIndex(null);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [activeFilter]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex(
          (lightboxIndex - 1 + visibleProjects.length) % visibleProjects.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((lightboxIndex + 1) % visibleProjects.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleProjects.length]);

  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-project-card]');
    if (!card) return;
    const step = card.offsetWidth + 24;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(visibleProjects.length - 1, Math.max(0, idx)));
  };

  const slideBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-project-card]');
    const step = card ? card.offsetWidth + 24 : 420;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`py-20 lg:py-28 bg-[#141517] text-[#F4F1EC] overflow-hidden reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#B89364]">
              Selected Work &amp; Concepts
            </p>
            <h2
              className="mt-2 font-display font-bold text-[#F4F1EC] tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Project Showcase &amp; Inspiration
            </h2>
            <p className="mt-3 text-base text-[#F4F1EC]/72 leading-relaxed max-w-xl">
              Completed ScotiaHandy builds sit side by side with curated design
              concepts so you can plan your next upgrade clearly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Functional Filter Tabs */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#1C1E22] border border-white/12"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeFilter === category;
                const count =
                  category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((item) => item.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364] ${
                      isActive
                        ? 'bg-[#B89364] text-[#141517]'
                        : 'text-[#F4F1EC]/70 hover:text-[#F4F1EC]'
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => slideBy(-1)}
                aria-label="Previous project"
                className="w-11 h-11 border border-white/20 hover:border-[#B89364] text-[#F4F1EC] hover:text-[#B89364] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => slideBy(1)}
                aria-label="Next project"
                className="w-11 h-11 border border-white/20 hover:border-[#B89364] text-[#F4F1EC] hover:text-[#B89364] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          className="mt-12 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        >
          {visibleProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              data-project-card
              onClick={() => setLightboxIndex(idx)}
              className="group snap-start shrink-0 w-[88%] sm:w-[68%] lg:w-[46%] text-left bg-[#1C1E22] border border-white/12 hover:border-[#B89364] transition-colors cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141517] border-b border-white/10">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    project.imagePositionClass || 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 w-9 h-9 bg-[#141517]/70 border border-white/20 flex items-center justify-center text-[#F4F1EC] opacity-80 group-hover:opacity-100 group-hover:border-[#B89364] transition-all"
                >
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#F4F1EC]/60">
                    <span className="text-[#B89364] font-semibold">
                      {project.sourceLabel}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{project.category}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{project.location}</span>
                  </p>
                  <h3 className="mt-2 font-display font-bold text-xl text-[#F4F1EC] group-hover:text-[#B89364] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#F4F1EC]/70 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <p className="mt-5 pt-4 border-t border-white/10 text-xs font-medium text-[#F4F1EC]/55">
                  {project.highlights}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Slide Progress Dots / Indicators */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 flex-1 max-w-sm">
            {visibleProjects.map((project, idx) => (
              <span
                key={project.id}
                className={`h-[2px] flex-1 transition-colors ${
                  idx === activeIndex ? 'bg-[#B89364]' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
          <p className="text-xs font-semibold text-[#F4F1EC]/65 tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(visibleProjects.length).padStart(2, '0')}
          </p>
        </div>
      </div>

      {/* Full-Frame Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#141517]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-[#1C1E22] border border-white/15 border-t-2 border-t-[#B89364] max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="min-w-0 pr-4">
                <p className="text-xs text-[#F4F1EC]/65 tabular-nums">
                  <span className="text-[#B89364] font-semibold">
                    {selectedProject.sourceLabel}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{selectedProject.category}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {(lightboxIndex ?? 0) + 1} of {visibleProjects.length}
                  </span>
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-lg text-[#F4F1EC] truncate"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close project preview"
                className="w-10 h-10 border border-white/15 hover:border-[#B89364] flex items-center justify-center text-[#F4F1EC] hover:text-[#B89364] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[60vh] min-h-[280px] max-h-[580px] w-full bg-[#141517] flex items-center justify-center">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className="w-full h-full object-contain"
              />

              {visibleProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        ((lightboxIndex ?? 0) - 1 + visibleProjects.length) %
                          visibleProjects.length
                      )
                    }
                    aria-label="Previous project photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#141517]/85 hover:bg-[#B89364] text-[#F4F1EC] hover:text-[#141517] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        ((lightboxIndex ?? 0) + 1) % visibleProjects.length
                      )
                    }
                    aria-label="Next project photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#141517]/85 hover:bg-[#B89364] text-[#F4F1EC] hover:text-[#141517] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 border-t border-white/10">
              <p className="text-sm text-[#F4F1EC]/80 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
