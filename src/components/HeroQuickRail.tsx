import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/siteData';

function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16.04 4C9.42 4 4.04 9.38 4.04 16c0 2.11.55 4.18 1.6 6L4 28l6.18-1.62A11.96 11.96 0 0 0 16.04 28C22.66 28 28.04 22.62 28.04 16S22.66 4 16.04 4Zm0 21.82c-1.85 0-3.66-.5-5.24-1.44l-.38-.22-3.67.96.98-3.58-.25-.39a9.82 9.82 0 0 1-1.5-5.15c0-5.43 4.42-9.84 9.86-9.84 5.43 0 9.84 4.41 9.84 9.84 0 5.44-4.41 9.82-9.64 9.82Z"
        fill="#FFFFFF"
      />
      <path
        d="M21.44 18.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function InstagramIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="5.5"
        y="5.5"
        width="21"
        height="21"
        rx="6"
        stroke="#FFFFFF"
        strokeWidth="2.4"
      />
      <circle cx="16" cy="16" r="4.8" stroke="#FFFFFF" strokeWidth="2.4" />
      <circle cx="22.1" cy="9.9" r="1.45" fill="#FFFFFF" />
    </svg>
  );
}

function PhoneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FloatingQuickRail() {
  const [igNoticeOpen, setIgNoticeOpen] = useState(false);
  const desktopRef = useRef<HTMLElement | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const whatsappHref = buildWhatsAppLink(BUSINESS.phones[0].whatsapp);

  useEffect(() => {
    if (!igNoticeOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inDesktop = desktopRef.current?.contains(target);
      const inMobile = mobileRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setIgNoticeOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIgNoticeOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [igNoticeOpen]);

  const iconButtonBase =
    'group relative flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 hover:scale-110 active:scale-95';

  const whatsappStyle =
    'bg-[linear-gradient(145deg,#2EE671_0%,#25D366_55%,#128C7E_100%)] shadow-[0_6px_18px_rgba(37,211,102,0.42)] hover:shadow-[0_10px_24px_rgba(37,211,102,0.62)]';

  const instagramStyle =
    'bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] shadow-[0_6px_18px_rgba(214,36,159,0.42)] hover:shadow-[0_10px_24px_rgba(214,36,159,0.62)]';

  const contactStyle =
    'bg-[linear-gradient(145deg,#38BDF8_0%,#2563EB_60%,#1D4ED8_100%)] shadow-[0_6px_18px_rgba(37,99,235,0.45)] hover:shadow-[0_10px_24px_rgba(56,189,248,0.58)]';

  const tooltipClass =
    'pointer-events-none absolute left-full ml-3.5 -translate-x-1.5 whitespace-nowrap rounded-md border border-[#93C5FD]/22 bg-[#081224]/96 px-2.5 py-1 text-xs font-semibold text-[#F5F7FA] opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100';

  return (
    <>
      {/* Desktop: Fixed vertical floating rail on the left side that travels while scrolling */}
      <aside
        ref={desktopRef}
        aria-label="Floating quick contact links"
        className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-2xl border border-white/[0.14] bg-[#060C18]/78 p-2.5 shadow-[0_22px_52px_rgba(0,0,0,0.68)] backdrop-blur-md lg:flex xl:left-6"
      >
        {/* WhatsApp */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`${iconButtonBase} ${whatsappStyle}`}
        >
          <WhatsAppIcon className="h-[26px] w-[26px]" />
          <span className={tooltipClass}>WhatsApp</span>
        </a>

        {/* Instagram */}
        {BUSINESS.instagramUrl ? (
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Instagram"
            className={`${iconButtonBase} ${instagramStyle}`}
          >
            <InstagramIcon className="h-[26px] w-[26px]" />
            <span className={tooltipClass}>Instagram</span>
          </a>
        ) : (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIgNoticeOpen((prev) => !prev)}
              aria-label="Instagram"
              aria-expanded={igNoticeOpen}
              className={`${iconButtonBase} ${instagramStyle} ${
                igNoticeOpen ? 'scale-110 ring-2 ring-white/70' : ''
              }`}
            >
              <InstagramIcon className="h-[26px] w-[26px]" />
              {!igNoticeOpen && <span className={tooltipClass}>Instagram</span>}
            </button>

            {igNoticeOpen && (
              <div
                role="dialog"
                aria-label="Instagram information"
                className="absolute top-1/2 left-full z-50 ml-4 w-64 -translate-y-1/2 rounded-lg border border-[#3B82F6]/35 bg-[#081224]/96 p-4 text-left shadow-[0_18px_40px_rgba(0,0,0,0.72)] backdrop-blur-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-[#F5F7FA]">Instagram</p>
                  <button
                    type="button"
                    onClick={() => setIgNoticeOpen(false)}
                    className="rounded p-0.5 text-[#9DB0CA] transition-colors hover:text-white"
                    aria-label="Close Instagram notice"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B2C2DA]">
                  Our Instagram link will be added here soon. For quick enquiries, message us on WhatsApp.
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[36px] items-center gap-2 rounded-md bg-[#25D366] px-3.5 py-1.5 text-xs font-semibold text-[#052E16] transition-colors hover:bg-[#32E275]"
                >
                  <span>Open WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        )}

        {/* Contact */}
        <Link
          to="/contact"
          aria-label="Go to Contact page"
          className={`${iconButtonBase} ${contactStyle}`}
        >
          <PhoneIcon className="h-[22px] w-[22px]" />
          <span className={tooltipClass}>Contact</span>
        </Link>
      </aside>

      {/* Mobile & Tablet: Compact fixed floating pill on the bottom-left while scrolling */}
      <div
        ref={mobileRef}
        aria-label="Floating quick contact links"
        className="fixed bottom-4 left-3 z-40 flex flex-col items-start gap-2 lg:hidden"
      >
        {igNoticeOpen && (
          <div
            role="dialog"
            aria-label="Instagram information"
            className="w-64 rounded-lg border border-[#3B82F6]/35 bg-[#081224]/96 p-3.5 text-xs leading-relaxed text-[#CBD7E8] shadow-[0_14px_34px_rgba(0,0,0,0.68)] backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-[#F5F7FA]">Instagram</p>
              <button
                type="button"
                onClick={() => setIgNoticeOpen(false)}
                className="rounded p-0.5 text-[#9DB0CA] hover:text-white"
                aria-label="Close Instagram notice"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1">
              Our Instagram link will be added here soon. Message us on WhatsApp for quick enquiries.
            </p>
          </div>
        )}

        <div className="inline-flex items-center gap-2 rounded-2xl border border-white/[0.14] bg-[#060C18]/86 p-1.5 shadow-[0_16px_38px_rgba(0,0,0,0.68)] backdrop-blur-md">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform active:scale-95 ${whatsappStyle}`}
          >
            <WhatsAppIcon className="h-[24px] w-[24px]" />
          </a>

          {BUSINESS.instagramUrl ? (
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Instagram"
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform active:scale-95 ${instagramStyle}`}
            >
              <InstagramIcon className="h-[24px] w-[24px]" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setIgNoticeOpen((prev) => !prev)}
              aria-label="Instagram"
              aria-expanded={igNoticeOpen}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform active:scale-95 ${instagramStyle} ${
                igNoticeOpen ? 'ring-2 ring-white/70' : ''
              }`}
            >
              <InstagramIcon className="h-[24px] w-[24px]" />
            </button>
          )}

          <Link
            to="/contact"
            aria-label="Go to Contact page"
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform active:scale-95 ${contactStyle}`}
          >
            <PhoneIcon className="h-[20px] w-[20px]" />
          </Link>
        </div>
      </div>
    </>
  );
}
