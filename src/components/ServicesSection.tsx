import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface ServicesSectionProps {
  onRequestEstimate: () => void;
}

export function ServicesSection({ onRequestEstimate }: ServicesSectionProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));

    const firstCard = el.querySelector<HTMLElement>('[data-service-card]');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 24;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(SERVICES.length - 1, Math.max(0, idx)));
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => window.removeEventListener('resize', updateScrollState);
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-service-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className={`py-20 lg:py-28 bg-[#F4F1EC] border-b border-[#141517]/12 overflow-hidden reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Sliding Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#7C5C34]">
              What We Build
            </p>
            <h2
              className="mt-2 font-display font-bold text-[#141517] tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Interiors &amp; Exteriors Built to Last
            </h2>
            <p className="mt-3 text-base text-[#1C1E22]/72 leading-relaxed max-w-xl">
              Explore each renovation and exterior trade we deliver across
              Halifax, East Hants, and Truro—finished cleanly down to every seam
              and trim line.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
            <span className="text-xs font-semibold text-[#1C1E22]/65 tabular-nums mr-1">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(SERVICES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous service"
              className="w-11 h-11 border border-[#141517]/25 bg-white hover:bg-[#141517] text-[#141517] hover:text-[#F4F1EC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next service"
              className="w-11 h-11 border border-[#141517]/25 bg-white hover:bg-[#141517] text-[#141517] hover:text-[#F4F1EC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Touch-Friendly Sliding Service Cards */}
        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          className="mt-12 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        >
          {SERVICES.map((service) => (
            <article
              key={service.id}
              data-service-card
              className="snap-start shrink-0 w-[86%] sm:w-[47%] lg:w-[calc(33.333%-1rem)] flex flex-col bg-[#FAF9F7] border border-[#141517]/12 border-t-2 border-t-transparent hover:border-t-[#B89364] hover:border-[#141517]/25 transition-colors duration-200 group"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1E22] border-b border-[#141517]/10">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    service.imagePositionClass || 'object-center'
                  }`}
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#1C1E22]/60">
                    <span className="text-[#7C5C34] font-semibold tabular-nums">
                      {service.number}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{service.category}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{service.sourceLabel}</span>
                  </p>

                  <h3 className="mt-2 font-display font-bold text-xl text-[#141517]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#1C1E22]/72 leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-[#141517]/10 space-y-2 text-sm text-[#1C1E22]/80">
                    {service.specs.map((spec) => (
                      <li key={spec} className="leading-snug flex items-start gap-2.5">
                        <span
                          className="w-3 h-[1px] bg-[#B89364] shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#141517]/10">
                  <button
                    type="button"
                    onClick={onRequestEstimate}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#141517] hover:text-[#7C5C34] transition-colors whitespace-nowrap py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
                  >
                    Request Estimate
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Hairline Scroll Progress Track */}
        <div
          aria-hidden="true"
          className="mt-8 h-[2px] w-full bg-[#141517]/12 overflow-hidden"
        >
          <div
            className="h-full bg-[#B89364] transition-transform duration-150 origin-left"
            style={{
              transform: `scaleX(${Math.max(0.18, scrollProgress)})`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
