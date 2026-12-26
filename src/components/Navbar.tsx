import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BUSINESS } from '../data/siteData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu and Services', to: '/menu-and-services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isLinkActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#93C5FD]/15 bg-[#05080F]/92 shadow-[0_12px_32px_rgba(0,0,0,0.48)] backdrop-blur-md'
          : 'border-b border-white/[0.06] bg-[#05080F]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Brand mark and single-line business name */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#F5F7FA] transition-opacity hover:opacity-90"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span
            className="text-lg font-semibold tracking-tight sm:text-xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {BUSINESS.name}
          </span>
        </Link>

        {/* Zone 2: Primary navigation links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.to);
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={`nav-underline whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-200 ${
                  active ? 'nav-active text-white' : 'text-[#B2C2DA] hover:text-white'
                }`}
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA button + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/contact"
            className="hidden whitespace-nowrap shrink-0 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#3B82F6] hover:shadow-[0_8px_24px_rgba(37,99,235,0.38)] sm:inline-flex"
          >
            {BUSINESS.ctaLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#93C5FD]/20 bg-[#0C1628] text-[#F5F7FA] transition-colors hover:border-[#3B82F6] hover:bg-[#11203A] lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <div className="border-t border-[#93C5FD]/15 bg-[#070D19] lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.to);
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`flex min-h-[46px] items-center border-b border-white/[0.06] text-base font-medium transition-colors ${
                    active ? 'text-[#93C5FD]' : 'text-[#D6E1F0] hover:text-white'
                  }`}
                >
                  {link.label}
                </NavLink>
              );
            })}
            <Link
              to="/contact"
              className="mt-4 inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6]"
            >
              {BUSINESS.ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
