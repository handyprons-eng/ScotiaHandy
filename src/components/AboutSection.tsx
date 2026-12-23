import { MapPin, Phone, User } from 'lucide-react';
import { COMPANY_INFO, WHY_HIRE_US } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function AboutSection() {
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-20 lg:py-28 bg-[#1C1E22] text-[#F4F1EC] border-t border-white/10 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Narrative & 4 Hairline-Separated Pillars */}
          <div className="lg:col-span-7">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#B89364]">
              Why Homeowners Call San
            </p>
            <h2
              className="mt-2 font-display font-bold text-[#F4F1EC] tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Clean Lines. Honest Estimates.
            </h2>
            <p className="mt-4 text-base text-[#F4F1EC]/75 leading-relaxed max-w-xl">
              Led locally by {COMPANY_INFO.owner}, {COMPANY_INFO.name} focuses on
              modern interior upgrades and durable exterior work across Central
              Nova Scotia—with steady schedules, crisp finishes, and direct
              communication throughout.
            </p>

            {/* Hairline architectural 2x2 pillar grid (no nested box clutter) */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
              {WHY_HIRE_US.map((pillar, idx) => (
                <div
                  key={pillar.number}
                  className={`py-7 border-b border-white/15 ${
                    idx % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8 sm:border-l sm:border-white/15'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#B89364] tabular-nums">
                    {pillar.number}
                  </p>
                  <h3 className="mt-2 font-display font-bold text-lg text-[#F4F1EC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#F4F1EC]/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Service Areas */}
            <div className="mt-10">
              <h3 className="text-xs font-semibold tracking-wide text-[#B89364]">
                Service Areas
              </h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {COMPANY_INFO.serviceAreas.map((area) => (
                  <div key={area.name} className="border-t border-white/15 pt-4">
                    <p className="font-display font-semibold text-base text-[#F4F1EC]">
                      {area.name}
                    </p>
                    <p className="mt-1 text-sm text-[#F4F1EC]/65 leading-snug">
                      {area.communities}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Detail Craft Photo + Direct Owner Block */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#141517] border border-white/15">
              <ResilientImage
                src={COMPANY_INFO.craftDetailImage}
                alt="Close-up architectural metal fascia and vented soffit craftsmanship detail"
                fallbackTitle="Architectural Exterior Detail"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="bg-[#141517] border border-white/15 border-l-2 border-l-[#B89364] p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl text-[#F4F1EC]">
                  Direct Local Contact
                </h3>
                <p className="mt-1 text-sm text-[#F4F1EC]/65">
                  Speak straight with the owner—no call centres.
                </p>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <User
                    className="w-4 h-4 text-[#B89364] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#F4F1EC]/60">Owner</dt>
                    <dd className="text-base font-semibold text-[#F4F1EC]">
                      {COMPANY_INFO.owner}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#B89364] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#F4F1EC]/60">Phone</dt>
                    <dd>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="text-base font-semibold text-[#F4F1EC] hover:text-[#B89364] transition-colors tabular-nums"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#B89364] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#F4F1EC]/60">Coverage</dt>
                    <dd className="text-base font-semibold text-[#F4F1EC]">
                      {COMPANY_INFO.serviceAreaShort}
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href="#contact"
                className="inline-flex items-center justify-center w-full px-5 py-3.5 text-sm font-bold text-[#141517] bg-[#B89364] hover:bg-[#A58052] transition-colors"
              >
                Schedule an On-Site Estimate
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
