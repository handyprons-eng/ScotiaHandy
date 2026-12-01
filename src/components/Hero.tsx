import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Star,
} from 'lucide-react';
import { COMPANY_INFO, HERO_SLIDES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onSelectService?: (serviceName: string) => void;
}

const FEATURED_STRIP = [
  {
    title: 'Siding & Roofing',
    detail: 'Weather-tight exterior protection',
    service: 'Siding',
  },
  {
    title: 'Decks & Sheds',
    detail: 'Black spindle railings & solid framing',
    service: 'Decks',
  },
  {
    title: 'Seamless Gutters',
    detail: 'Clean eaves & foundation drainage',
    service: 'Gutters',
  },
];

export function Hero({ onSelectService }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = HERO_SLIDES.length;

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F7F8FB] border-b border-slate-200"
    >
      {/* Subtle photographic watermark behind hero wording */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={COMPANY_INFO.watermarkCarpentry}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.11] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F8FB]/95 via-[#F7F8FB]/88 to-[#F7F8FB]/95" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Copy column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            {/* 5-star proof line + local service area */}
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <div
                className="inline-flex items-center gap-1 text-[#F29D12]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#F29D12] stroke-[#B87000] stroke-[1.5]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#A36200]">
                5-Star Scotian Care · HRM, East Hants &amp; Truro
              </span>
            </div>

            <h1
              className="font-display font-bold text-[#1B1E54] tracking-tight leading-[1.08] max-w-xl"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              Exterior Craft Built for{' '}
              <span className="text-[#A36200]">Scotian</span> Homes
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed max-w-lg">
              Trusted by Scotian homeowners for siding, roofing, decks, sheds,
              and gutters—handled directly by owner San C with clear quotes and
              spotless job sites.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#1B1E54] bg-[#F29D12] hover:bg-[#DC8B0A] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1E54]"
              >
                Request a Free Estimate
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-[#1B1E54] bg-white border border-slate-300 hover:border-[#1B1E54] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1E54]"
              >
                <Phone className="w-4 h-4 text-[#A36200]" aria-hidden="true" />
                <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Responsive home slideshow column */}
          <div className="lg:col-span-6 flex">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="ScotiaHandy Construction featured home photos"
              tabIndex={0}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  goToPrevious();
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  goToNext();
                }
              }}
              className="relative w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[430px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1E54]"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <ResilientImage
                      src={slide.image}
                      alt={slide.alt}
                      fallbackTitle={slide.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                );
              })}

              {/* Subtle bottom gradient for crisp caption & indicator legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-20 bg-gradient-to-t from-[#12143B]/90 via-[#12143B]/50 to-transparent"
              />

              {/* Previous / Next controls */}
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous home photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#1B1E54] border border-slate-200 shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F29D12]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next home photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#1B1E54] border border-slate-200 shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F29D12]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Slide caption + small slide indicators */}
              <div className="absolute inset-x-0 bottom-0 z-30 px-4 sm:px-5 py-3.5 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm sm:text-base text-white truncate">
                    {currentSlide.title}
                  </p>
                  <p className="text-xs text-slate-200 truncate">
                    {currentSlide.caption}
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Choose a home slide"
                  className="flex items-center gap-1.5 shrink-0 pb-0.5"
                >
                  {HERO_SLIDES.map((slide, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show slide ${index + 1}: ${slide.title}`}
                        onClick={() => setActiveIndex(index)}
                        className={`h-2 rounded-full transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          isActive
                            ? 'w-6 bg-[#F29D12]'
                            : 'w-2 bg-white/65 hover:bg-white'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width featured services & direct contact strip below hero split */}
        <div className="mt-10 lg:mt-14 bg-white border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {FEATURED_STRIP.map((item) => (
            <a
              key={item.title}
              href="#services"
              onClick={() => onSelectService?.(item.service)}
              className="group p-5 sm:p-6 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1B1E54]"
            >
              <p className="font-display font-semibold text-base text-[#1B1E54] group-hover:text-[#A36200] transition-colors">
                {item.title}
              </p>
              <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
            </a>
          ))}

          <div className="p-5 sm:p-6 bg-[#1B1E54] text-white sm:rounded-b-xl lg:rounded-bl-none lg:rounded-r-xl flex flex-col justify-center">
            <p className="text-xs font-medium text-slate-200">
              Speak Directly with {COMPANY_INFO.owner} ({COMPANY_INFO.role})
            </p>
            <a
              href={COMPANY_INFO.phoneHref}
              className="mt-1 font-display font-bold text-lg text-[#F29D12] hover:text-white transition-colors tabular-nums"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
