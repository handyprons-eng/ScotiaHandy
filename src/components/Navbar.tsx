import { MouseEvent, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { PWAInstallButton } from './PWAInstallButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
      setActiveSection(id);
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 h-16 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F4F1EC]/98 backdrop-blur-md border-[#141517]/15 shadow-sm'
          : 'bg-[#F4F1EC] border-[#141517]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleSectionClick(e, '#home')}
          aria-label={`${COMPANY_INFO.name} Home`}
          className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141517]"
        >
          <img
            src={COMPANY_INFO.logoPath}
            alt={COMPANY_INFO.name}
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium text-[#1C1E22]/75"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141517] ${
                  isActive
                    ? 'text-[#141517] font-semibold'
                    : 'hover:text-[#141517]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#B89364] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single sharp primary action + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleSectionClick(e, '#contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F4F1EC] bg-[#141517] hover:bg-[#292C32] border border-[#141517] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5C34]"
          >
            Free Estimate
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#141517]/20 text-[#141517] hover:bg-[#141517] hover:text-[#F4F1EC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-b border-[#141517]/15 bg-[#F4F1EC] px-4 py-4 space-y-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-4 py-3 text-base transition-colors border-b border-[#141517]/8 last:border-b-0 ${
                  isActive
                    ? 'font-semibold text-[#141517] bg-[#E7E2D9]/60'
                    : 'font-medium text-[#1C1E22]/80 hover:text-[#141517] hover:bg-[#E7E2D9]/40'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 space-y-2.5">
            <a
              href="#contact"
              onClick={(e) => handleSectionClick(e, '#contact')}
              className="flex items-center justify-center w-full px-5 py-3.5 text-sm font-semibold text-[#141517] bg-[#B89364] hover:bg-[#A58052] transition-colors"
            >
              Get a Free Estimate
            </a>
            <PWAInstallButton variant="drawer" />
          </div>
        </nav>
      )}
    </header>
  );
}
