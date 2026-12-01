import { useEffect, useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO, ServiceCategory } from '../data/siteData';

interface ContactSectionProps {
  selectedProjectType: string;
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xppdeyqv';

const PROJECT_OPTIONS: Array<ServiceCategory | 'Multiple / Other'> = [
  'Siding',
  'Roofing',
  'Decks',
  'Sheds',
  'Gutters',
  'Multiple / Other',
];

const LOCATION_OPTIONS = [
  'HRM (Halifax / Dartmouth / Bedford / Sackville)',
  'East Hants (Elmsdale / Enfield / Lantz / Shubenacadie)',
  'Truro & Bible Hill Area',
  'Other Nova Scotia Community',
];

export function ContactSection({ selectedProjectType }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(
    selectedProjectType || 'Siding'
  );
  const [location, setLocation] = useState(LOCATION_OPTIONS[0]);
  const [customTown, setCustomTown] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (selectedProjectType) {
      setProjectType(
        selectedProjectType === 'Other'
          ? 'Multiple / Other'
          : selectedProjectType
      );
    }
  }, [selectedProjectType]);

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 lg:py-24 bg-[#F7F8FB]"
    >
      {/* Subtle carpentry craft watermark behind contact wording */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={COMPANY_INFO.watermarkCarpentry}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F8FB]/92 via-[#F7F8FB]/90 to-[#F7F8FB]/96" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Direct contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#A36200]">
                Free On-Site Estimates
              </p>
              <h2
                className="mt-2 font-display font-bold text-[#1B1E54] tracking-tight text-3xl sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Request a Free Estimate
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Call {COMPANY_INFO.owner} directly or fill out the contact form
                for a free, straightforward quote.
              </p>
            </div>

            <div className="bg-white/95 border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#A36200] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Phone ({COMPANY_INFO.owner}, {COMPANY_INFO.role})
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-0.5 block font-display font-bold text-lg text-[#1B1E54] hover:text-[#A36200] transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {COMPANY_INFO.phoneNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-[#A36200] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Email</p>
                  <p className="mt-0.5 text-base font-semibold text-[#1B1E54] break-all select-all">
                    {COMPANY_INFO.email}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {COMPANY_INFO.emailNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#A36200] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Service Area
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[#1B1E54]">
                    {COMPANY_INFO.serviceAreaShort}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {COMPANY_INFO.locationSummary}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Normal HTML Formspree POST Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <form
                action={FORMSPREE_ENDPOINT}
                method="POST"
                className="space-y-5"
              >
                <div className="pb-1">
                  <h3 className="font-display font-bold text-xl text-[#1B1E54]">
                    Send Us a Message
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Fill out your project details below and submit directly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#1B1E54]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B1E54] focus:border-[#1B1E54]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#1B1E54]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B1E54] focus:border-[#1B1E54]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#1B1E54]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="902-555-0199"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B1E54] focus:border-[#1B1E54]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-sm font-semibold text-[#1B1E54]"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B1E54] focus:border-[#1B1E54]"
                    >
                      {PROJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-location"
                    className="block text-sm font-semibold text-[#1B1E54]"
                  >
                    Area / Town
                  </label>
                  <select
                    id="contact-location"
                    name="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B1E54] focus:border-[#1B1E54]"
                  >
                    {LOCATION_OPTIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>

                  {location === 'Other Nova Scotia Community' && (
                    <div className="mt-3">
                      <label
                        htmlFor="contact-custom-town"
                        className="block text-xs font-semibold text-[#1B1E54]"
                      >
                        Town or Community Name
                      </label>
                      <input
                        id="contact-custom-town"
                        name="customTown"
                        type="text"
                        required
                        value={customTown}
                        onChange={(e) => setCustomTown(e.target.value)}
                        placeholder="Enter your town or community"
                        className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B1E54] focus:border-[#1B1E54]"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#1B1E54]"
                  >
                    Project Details / Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe what you need done (approximate size, material preference, or best time to reach you)."
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B1E54] focus:border-[#1B1E54]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#1B1E54] bg-[#F29D12] hover:bg-[#DC8B0A] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1E54]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Request a Free Estimate
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
