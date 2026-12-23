import { COMPANY_INFO } from '../data/siteData';
import { PWAInstallButton } from './PWAInstallButton';

export function Footer() {
  return (
    <footer className="bg-[#141517] text-[#F4F1EC] border-t border-white/10 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              aria-label={COMPANY_INFO.name}
              className="inline-flex bg-[#F4F1EC] px-3.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89364]"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt={COMPANY_INFO.name}
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-[#F4F1EC]/65 max-w-sm leading-relaxed">
              Owner-led renovations, custom kitchens, bathrooms, vinyl siding,
              architectural shingle roofing, decks, and new builds serving{' '}
              {COMPANY_INFO.serviceAreaShort}.
            </p>
            <div className="pt-1">
              <PWAInstallButton variant="dark" />
            </div>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wide text-[#B89364]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F4F1EC]/75">
              <li>
                <a href="#home" className="hover:text-[#F4F1EC] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#F4F1EC] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-[#F4F1EC] transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-[#F4F1EC] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-[#F4F1EC] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Service Area */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wide text-[#B89364]">
              Contact &amp; Service Area
            </h2>
            <address className="not-italic mt-4 space-y-2.5 text-sm text-[#F4F1EC]/75">
              <p className="font-semibold text-[#F4F1EC]">
                {COMPANY_INFO.name} · {COMPANY_INFO.owner} ({COMPANY_INFO.role})
              </p>
              <p>
                Phone:{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-medium text-[#F4F1EC] hover:text-[#B89364] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <span className="font-medium text-[#F4F1EC] break-all select-all">
                  {COMPANY_INFO.email}
                </span>
              </p>
              <p>Service Area: {COMPANY_INFO.serviceAreaShort}</p>
              <p>
                Google:{' '}
                <a
                  href={COMPANY_INFO.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#B89364] hover:text-[#F4F1EC] underline underline-offset-2 transition-colors"
                >
                  View Google Business Page
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F4F1EC]/50">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. Serving Nova Scotia
            homeowners.
          </p>
          <p>{COMPANY_INFO.locationSummary}</p>
        </div>
      </div>
    </footer>
  );
}
