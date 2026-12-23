import { useEffect, useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function ContactSection() {
  const [iframeHeight, setIframeHeight] = useState(960);
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>();

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      try {
        const hostname = new URL(event.origin).hostname;
        if (hostname !== 'jotform.com' && !hostname.endsWith('.jotform.com')) {
          return;
        }
      } catch {
        return;
      }
      if (typeof event.data !== 'string') return;

      if (event.data.startsWith('setHeight:')) {
        const parts = event.data.split(':');
        const parsedHeight = Number(parts[1]);
        if (
          Number.isFinite(parsedHeight) &&
          parsedHeight >= 400 &&
          parsedHeight <= 3000
        ) {
          setIframeHeight(parsedHeight + 24);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`py-20 lg:py-28 bg-[#F4F1EC] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Direct contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#7C5C34]">
                Start Your Project
              </p>
              <h2
                className="mt-2 font-display font-bold text-[#141517] tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Book a Free On-Site Quote
              </h2>
              <p className="mt-3 text-base text-[#1C1E22]/72 leading-relaxed">
                Reach out to {COMPANY_INFO.owner} directly or fill out the form
                below for a clear written estimate on your renovation or
                exterior upgrade.
              </p>
            </div>

            <div className="bg-[#FAF9F7] border border-[#141517]/15 border-l-2 border-l-[#B89364] p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#7C5C34] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#1C1E22]/60">
                    Phone ({COMPANY_INFO.owner}, {COMPANY_INFO.role})
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-0.5 block font-display font-bold text-xl text-[#141517] hover:text-[#7C5C34] transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-[#1C1E22]/60">
                    {COMPANY_INFO.phoneNote}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#141517]/10 flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-[#7C5C34] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#1C1E22]/60">
                    Email
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#141517] break-all select-all">
                    {COMPANY_INFO.email}
                  </p>
                  <p className="mt-0.5 text-xs text-[#1C1E22]/60">
                    {COMPANY_INFO.emailNote}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#141517]/10 flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#7C5C34] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#1C1E22]/60">
                    Service Area
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#141517]">
                    {COMPANY_INFO.serviceAreaShort}
                  </p>
                  <p className="mt-0.5 text-xs text-[#1C1E22]/60">
                    {COMPANY_INFO.locationSummary}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Preserved Jotform Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#141517]/15 border-t-2 border-t-[#B89364] p-3 sm:p-5 overflow-hidden">
              <iframe
                id="JotFormIFrame-263487649665073"
                title="Customer Contact Form"
                src={COMPANY_INFO.estimateFormUrl}
                height={iframeHeight}
                className="w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
