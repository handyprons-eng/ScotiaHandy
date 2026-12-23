import { PointerEvent, useRef, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { BEFORE_AFTER_DATA } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function BeforeAfterSection() {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>();

  const updateFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, raw)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="before-after"
      ref={sectionRef}
      className={`py-20 lg:py-28 bg-[#E7E2D9]/55 border-b border-[#141517]/12 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Interactive Before / After Comparison Slider */}
          <div className="lg:col-span-8">
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#141517] border border-[#141517]/20 select-none touch-none cursor-ew-resize"
            >
              {/* After Image (Full Background) */}
              <ResilientImage
                src={BEFORE_AFTER_DATA.afterImage}
                alt={BEFORE_AFTER_DATA.afterAlt}
                fallbackTitle="Modern Kitchen After"
                className="w-full h-full object-cover object-center pointer-events-none"
              />

              {/* Before Image (Clipped Overlay) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{
                  clipPath: `inset(0 ${100 - position}% 0 0)`,
                }}
              >
                <ResilientImage
                  src={BEFORE_AFTER_DATA.beforeImage}
                  alt={BEFORE_AFTER_DATA.beforeAlt}
                  fallbackTitle="Kitchen Before"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Clean architectural corner labels */}
              <span className="pointer-events-none absolute top-4 left-4 px-3 py-1 bg-[#141517]/80 text-[#F4F1EC] text-xs font-semibold tracking-wide">
                Before
              </span>
              <span className="pointer-events-none absolute top-4 right-4 px-3 py-1 bg-[#B89364] text-[#141517] text-xs font-bold tracking-wide">
                After
              </span>

              {/* Vertical Hairline Divider + Interactive Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#B89364] shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
              >
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Compare before and after kitchen renovation"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(position)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setPosition((prev) => Math.max(0, prev - 5));
                    } else if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      setPosition((prev) => Math.min(100, prev + 5));
                    }
                  }}
                  className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-[#141517] border-2 border-[#B89364] text-[#F4F1EC] flex items-center justify-center shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89364]"
                >
                  <ArrowLeftRight className="w-4 h-4 text-[#B89364]" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Quick view buttons below slider */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPosition(100)}
                  className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                    position > 85
                      ? 'bg-[#141517] text-[#F4F1EC] border-[#141517]'
                      : 'bg-white text-[#141517] border-[#141517]/20 hover:border-[#141517]'
                  }`}
                >
                  View Before
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(50)}
                  className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                    position >= 15 && position <= 85
                      ? 'bg-[#141517] text-[#F4F1EC] border-[#141517]'
                      : 'bg-white text-[#141517] border-[#141517]/20 hover:border-[#141517]'
                  }`}
                >
                  50 / 50 Split
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(0)}
                  className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                    position < 15
                      ? 'bg-[#141517] text-[#F4F1EC] border-[#141517]'
                      : 'bg-white text-[#141517] border-[#141517]/20 hover:border-[#141517]'
                  }`}
                >
                  View After
                </button>
              </div>
              <p className="text-xs text-[#1C1E22]/60">
                {BEFORE_AFTER_DATA.sourceLabel}
              </p>
            </div>
          </div>

          {/* Interior Finish Details Column */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#7C5C34]">
                Kitchen Transformation
              </p>
              <h2
                className="mt-2 font-display font-bold text-[#141517] tracking-tight text-2xl sm:text-3xl leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {BEFORE_AFTER_DATA.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#1C1E22]/72 leading-relaxed">
                {BEFORE_AFTER_DATA.subtitle}
              </p>
            </div>

            <dl className="border-t border-[#141517]/15 divide-y divide-[#141517]/12">
              {BEFORE_AFTER_DATA.specs.map((spec) => (
                <div key={spec.label} className="py-3.5">
                  <dt className="text-xs font-semibold text-[#7C5C34]">
                    {spec.label}
                  </dt>
                  <dd className="mt-0.5 text-sm text-[#141517] leading-snug">
                    {spec.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#contact"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-[#141517] bg-[#B89364] hover:bg-[#A58052] transition-colors"
            >
              Plan Your Renovation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
