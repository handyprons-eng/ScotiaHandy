const HEADER_ITEMS = [
  { label: 'ScotiaHandy', href: '#home', accent: true },
  { label: 'Roofing', href: '#services' },
  { label: 'Siding', href: '#services' },
  { label: 'Decks', href: '#services' },
  { label: 'Gutters', href: '#services' },
  { label: 'General Contractor', href: '#services' },
  { label: 'Flooring', href: '#services' },
  { label: 'Drywall', href: '#services' },
  { label: 'Doors', href: '#services' },
  { label: 'Windows', href: '#services' },
  { label: 'East Hants', href: '#about' },
  { label: 'Truro', href: '#about' },
  { label: 'Halifax', href: '#about' },
  { label: 'Enfield', href: '#about' },
  { label: 'Bedford', href: '#about' },
  { label: 'Dartmouth', href: '#about' },
];

export function ServiceAreaStrip() {
  return (
    <div
      aria-label="ScotiaHandy services and Nova Scotia service areas"
      className="bg-[#141517] border-y border-white/10 text-[#F4F1EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 overflow-x-auto no-scrollbar">
        <p className="flex flex-nowrap lg:flex-wrap items-center justify-start lg:justify-center gap-y-1.5 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap">
          {HEADER_ITEMS.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center shrink-0">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-2.5 text-[#B89364]/65 font-light"
                >
                  |
                </span>
              )}
              <a
                href={item.href}
                className={`transition-colors hover:text-[#B89364] ${
                  item.accent
                    ? 'font-bold text-[#B89364]'
                    : 'text-[#F4F1EC]/80'
                }`}
              >
                {item.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
