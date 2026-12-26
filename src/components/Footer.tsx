import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/siteData';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu and Services', to: '/menu-and-services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#93C5FD]/15 bg-[#04070D]">
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#F5F7FA]">
              <BrandMark className="h-8 w-8 shrink-0" />
              <span
                className="text-xl font-semibold tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {BUSINESS.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9DB0CA]">
              Providing fresh milk, mava, cream, makkhan, desi ghee, and dahi with nearly 32 years of dairy experience for weddings, parties, and family functions.
            </p>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-3">
            <h3
              className="text-lg font-semibold text-[#F5F7FA]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block text-sm text-[#9DB0CA] transition-colors hover:text-[#93C5FD]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours & Location */}
          <div className="lg:col-span-2">
            <h3
              className="text-lg font-semibold text-[#F5F7FA]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Hours
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#9DB0CA]">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" />
                <div>
                  <p className="font-medium text-[#F5F7FA]">{BUSINESS.openingHours}</p>
                  <p className="mt-0.5 text-xs text-[#7A90B0]">{BUSINESS.openingNote}</p>
                </div>
              </div>
              <a
                href={BUSINESS.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-[#93C5FD]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" />
                <span>
                  {BUSINESS.addressLine1}
                  <br />
                  {BUSINESS.addressLine2}
                </span>
              </a>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3
              className="text-lg font-semibold text-[#F5F7FA]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Reach Us Directly
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#9DB0CA]">
              {BUSINESS.phones.map((phone) => (
                <div key={phone.display} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href={phone.tel}
                    className="inline-flex items-center gap-2 tabular-nums transition-colors hover:text-[#93C5FD]"
                  >
                    <Phone className="h-4 w-4 text-[#93C5FD]" />
                    <span>{phone.display}</span>
                  </a>
                  <a
                    href={buildWhatsAppLink(phone.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#93C5FD]/90 transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              ))}
              <a
                href={BUSINESS.emailHref}
                className="inline-flex items-center gap-2 break-all transition-colors hover:text-[#93C5FD]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" />
                <span>{BUSINESS.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#7A90B0] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Bahri, Assandh (Karnal) - 132039</p>
        </div>
      </div>
    </footer>
  );
}
