import { PointerEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Phone,
  Play,
} from 'lucide-react';
import { COMPANY_INFO, HERO_SLIDES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isHovered, setIsHovered] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const slideCount = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];

  const goToIndex = (nextIndex: number) => {
    setActiveIndex((nextIndex + slideCount) % slideCount);
  };

  const goPrev = () => goToIndex(activeIndex - 1);
  const goNext = () => goToIndex(activeIndex + 1);

  useEffect(() => {
    if (!isPlaying || isHovered || slideCount <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPlaying, isHovered, slideCount]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    pointerStartX.current = e.clientX;
    isDraggingRef.current = true;
    setIsHovered(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || pointerStartX.current === null) return;
    setDragOffset(e.clientX - pointerStartX.current);
  };

  const handlePointerEnd = () => {
    if (!isDraggingRef.current || pointerStartX.current === null) return;
    if (dragOffset < -60) {
      goNext();
    } else if (dragOffset > 60) {
      goPrev();
    }
    pointerStartX.current = null;
    isDraggingRef.current = false;
    setDragOffset(0);
    setIsHovered(false);
  };

  const formatNum = (n: number) => String(n + 1).padStart(2, '0');

  return (
    <section
      id="home"
      role="region"
      aria-roledescription="carousel"
      aria-label="Modern Home Renovations featured slideshow"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goPrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goNext();
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className="relative w-full min-h-[calc(100svh-4rem)] max-h-[900px] overflow-hidden bg-[#141517] text-[#F4F1EC] select-none touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#B89364]"
    >
      {/* True horizontal sliding architectural photography track */}
      <div
        className="absolute inset-0 flex h-full w-full"
        style={{
          transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
          transition:
            dragOffset !== 0
              ? 'none'
              : 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className="relative w-full h-full shrink-0 overflow-hidden bg-[#141517]"
            >
              <div
                className={`w-full h-full ${
                  isActive ? 'hero-zoom-active' : ''
                } ${!isPlaying || isHovered ? 'hero-zoom-paused' : ''}`}
              >
                <ResilientImage
                  src={slide.image}
                  alt={slide.alt}
                  fallbackTitle={slide.title}
                  className={`w-full h-full object-cover ${
                    slide.imagePositionClass || 'object-center'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Measured architectural contrast scrims for crisp WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141517]/88 via-[#141517]/56 to-[#141517]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#141517]/92 via-[#141517]/45 to-transparent"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-[calc(100svh-4rem)] max-h-[900px] flex flex-col justify-between pt-14 sm:pt-20 pb-8 sm:pb-10">
        {/* Main Hero Proposition */}
        <div className="my-auto max-w-3xl py-8 pl-5 sm:pl-7 border-l-2 border-[#B89364]/80">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D4B489]">
            Owner-Led · Serving HRM, East Hants &amp; Truro
          </p>

          <h1
            className="mt-4 font-display font-bold text-[#F4F1EC] tracking-tight leading-[1.03]"
            style={{
              fontSize: 'clamp(2.35rem, 5vw, 4.35rem)',
              textWrap: 'balance',
            }}
          >
            Modern Home Renovations in Nova Scotia
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#F4F1EC]/85 leading-relaxed max-w-xl">
            Thoughtfully finished kitchens, spa bathrooms, shingle roofs, vinyl
            siding, decks, and new builds—personally overseen by owner{' '}
            {COMPANY_INFO.owner} across Central Nova Scotia.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-bold text-[#141517] bg-[#B89364] hover:bg-[#A58052] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EC]"
            >
              Get a Free Estimate
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-semibold text-[#F4F1EC] border border-[#F4F1EC]/40 hover:border-[#B89364] hover:text-[#B89364] bg-[#141517]/45 backdrop-blur-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
            >
              <Phone className="w-4 h-4 text-[#B89364]" aria-hidden="true" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Bottom Architectural Slide Controls + Progress Indicators */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          {/* Active slide caption & honest project/inspiration label */}
          <div className="min-w-0 max-w-xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#F4F1EC]/75">
              <span className="text-[#B89364] font-semibold tabular-nums">
                {formatNum(activeIndex)} / {formatNum(slideCount - 1)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentSlide.category}</span>
              <span aria-hidden="true">·</span>
              <span>{currentSlide.sourceLabel}</span>
            </div>
            <p className="mt-1 font-display font-semibold text-base sm:text-lg text-[#F4F1EC] truncate">
              {currentSlide.title}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#F4F1EC]/70 truncate">
              {currentSlide.subtitle}
            </p>
          </div>

          {/* Controls: Progress Bars + Pause/Play + Sharp Arrow Buttons */}
          <div className="flex items-center gap-4 shrink-0">
            <div
              role="tablist"
              aria-label="Choose hero slide"
              className="hidden md:flex items-center gap-2"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${index + 1}: ${slide.title}`}
                    onClick={() => goToIndex(index)}
                    className="group relative h-6 w-12 flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
                  >
                    <span className="relative h-[2px] w-full bg-white/30 overflow-hidden">
                      {isActive && (
                        <span
                          key={`${slide.id}-${activeIndex}`}
                          className={`absolute inset-0 bg-[#B89364] hero-progress-bar ${
                            !isPlaying || isHovered ? 'hero-progress-paused' : ''
                          }`}
                        />
                      )}
                      {index < activeIndex && (
                        <span className="absolute inset-0 bg-[#B89364]/70" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="w-10 h-10 border border-white/25 hover:border-[#B89364] text-[#F4F1EC] hover:text-[#B89364] bg-[#141517]/50 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="w-10 h-10 border border-white/25 hover:border-[#B89364] text-[#F4F1EC] hover:text-[#B89364] bg-[#141517]/50 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="w-10 h-10 border border-white/25 hover:border-[#B89364] text-[#F4F1EC] hover:text-[#B89364] bg-[#141517]/50 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile progress indicator strip */}
        <div
          aria-hidden="true"
          className="md:hidden mt-3 flex items-center gap-1.5"
        >
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              tabIndex={-1}
              onClick={() => goToIndex(index)}
              className="relative h-[2px] flex-1 bg-white/25 overflow-hidden"
            >
              {index === activeIndex && (
                <span
                  key={`${slide.id}-m-${activeIndex}`}
                  className={`absolute inset-0 bg-[#B89364] hero-progress-bar ${
                    !isPlaying || isHovered ? 'hero-progress-paused' : ''
                  }`}
                />
              )}
              {index < activeIndex && (
                <span className="absolute inset-0 bg-[#B89364]/70" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
