import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { COMPANY_INFO, VERIFIED_REVIEWS } from '../data/siteData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function TestimonialsSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>();
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-review-card]');
    if (!card) return;
    const step = card.offsetWidth + 24;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(VERIFIED_REVIEWS.length - 1, Math.max(0, idx)));
  };

  useEffect(() => {
    updateScroll();
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => window.removeEventListener('resize', updateScroll);
  }, []);

  const slideBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-review-card]');
    const step = card ? card.offsetWidth + 24 : 380;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className={`py-20 lg:py-28 bg-white border-b border-[#141517]/12 overflow-hidden reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex items-center gap-0.5 text-[#B89364]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#7C5C34] tabular-nums">
                5.0 Homeowner Rating
              </span>
            </div>

            <h2
              className="mt-2 font-display font-bold text-[#141517] tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Customer Reviews
            </h2>
            <p className="mt-2.5 text-base text-[#1C1E22]/72 leading-relaxed">
              Real feedback from Central Nova Scotia homeowners after completed
              projects.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
            <a
              href={COMPANY_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#141517] bg-[#F4F1EC] border border-[#141517]/20 hover:border-[#141517] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
            >
              See Google Reviews
              <ExternalLink className="w-4 h-4 text-[#7C5C34]" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => slideBy(-1)}
                aria-label="Previous review"
                className="w-11 h-11 border border-[#141517]/25 bg-white hover:bg-[#141517] text-[#141517] hover:text-[#F4F1EC] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => slideBy(1)}
                aria-label="Next review"
                className="w-11 h-11 border border-[#141517]/25 bg-white hover:bg-[#141517] text-[#141517] hover:text-[#F4F1EC] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Touch-Friendly Reviews Slider */}
        <div
          ref={scrollerRef}
          onScroll={updateScroll}
          className="mt-12 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        >
          {VERIFIED_REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              data-review-card
              className="snap-start shrink-0 w-[88%] sm:w-[60%] lg:w-[calc(44%-0.75rem)] p-7 sm:p-8 bg-[#F4F1EC] border border-[#141517]/12 border-l-2 border-l-[#B89364] flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#B89364]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-5 text-base sm:text-lg text-[#141517] leading-relaxed font-normal">
                  “{review.quote}”
                </p>
              </div>

              <footer className="mt-8 pt-4 border-t border-[#141517]/12 text-xs text-[#1C1E22]/65">
                <p className="font-display font-bold text-[#141517] text-sm">
                  {review.customerName}
                </p>
                <p className="mt-0.5">
                  <span>{review.community}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#7C5C34] font-semibold">
                    {review.dateLabel}
                  </span>
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Minimal indicator strip */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 flex-1 max-w-xs">
            {VERIFIED_REVIEWS.map((rev, idx) => (
              <span
                key={rev.id}
                className={`h-[2px] flex-1 transition-colors ${
                  idx === activeIndex ? 'bg-[#B89364]' : 'bg-[#141517]/15'
                }`}
              />
            ))}
          </div>
          <p className="text-xs font-semibold text-[#1C1E22]/60 tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(VERIFIED_REVIEWS.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  );
}
