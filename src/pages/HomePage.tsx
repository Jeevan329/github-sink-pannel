import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { BUSINESS, PRODUCTS, WHY_CHOOSE_US } from '../data/siteData';
import { HeroBackgroundAnimation } from '../components/HeroBackgroundAnimation';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const featuredProducts = PRODUCTS.filter((product) => product.featured);
  const aboutPhoto = PRODUCTS.find((product) => product.slug === 'makkhan');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: relX * -18, y: relY * -12 });
  };

  const handleHeroMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const scrollToProducts = () => {
    const section = document.getElementById('featured-products');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-page-enter">
      {/* 1. Full-width Animated Hero */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative flex min-h-[calc(100svh-68px)] max-h-[860px] w-full flex-col justify-between overflow-hidden bg-[#05080F]"
      >
        {/* Background photography with cinematic Ken Burns zoom + subtle pointer parallax */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`,
          }}
        >
          <MediaFrame
            src={BUSINESS.heroImage}
            alt={BUSINESS.heroImageAlt}
            eager
            className="h-full w-full"
            imgClassName="animate-hero-kenburns object-cover object-right md:object-center"
          />
        </div>

        {/* Sweeping volumetric studio rim-light beam */}
        <div
          aria-hidden="true"
          className="animate-studio-beam pointer-events-none absolute -inset-y-24 left-0 w-[340px] bg-gradient-to-r from-transparent via-[#93C5FD]/25 to-transparent blur-2xl sm:w-[460px]"
        />

        {/* Ambient midnight-blue glow layers */}
        <div
          aria-hidden="true"
          className="animate-ambient-drift pointer-events-none absolute -top-24 -left-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,rgba(12,22,40,0)_70%)] blur-2xl sm:h-[560px] sm:w-[560px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] bottom-[10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.16)_0%,transparent_72%)] blur-2xl"
        />

        {/* Photorealistic live canvas layer: chilled mist, milk droplets, ripple rings & studio motes */}
        <HeroBackgroundAnimation />

        {/* Measured contrast scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#05080F]/95 via-[#05080F]/68 to-[#05080F]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05080F] via-[#05080F]/12 to-[#05080F]/42"
        />

        {/* Subtle framed editorial corner hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#93C5FD]/25 to-transparent"
        />

        {/* Main hero content */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pt-16 pb-10 sm:px-8 lg:pl-28 lg:pr-10 lg:pt-20 xl:pl-24">
          <div className="max-w-2xl">
            <div className="animate-fade-rise flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="animate-line-expand inline-block h-[1.5px] w-10 bg-gradient-to-r from-[#3B82F6] to-[#93C5FD]"
              />
              <p className="text-xs font-medium tracking-[0.06em] text-[#93C5FD] sm:text-sm">
                Bahri, Assandh (Karnal) <span aria-hidden="true" className="mx-2 text-[#7A90B0]">·</span> {BUSINESS.openingHours}
              </p>
            </div>

            <h1
              className="animate-fade-rise-delay-1 mt-5 text-4xl font-semibold leading-[1.06] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[4.35rem]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Fresh Dairy Products From{' '}
              <span className="hero-brand-gradient block sm:inline">
                {BUSINESS.name}
              </span>
            </h1>

            <p className="animate-fade-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-[#CBD7E8] sm:text-lg">
              Nearly 32 years of trusted dairy craft — delivered fresh and on time for weddings, parties, and family functions.
            </p>

            <div className="animate-fade-rise-delay-3 mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/menu-and-services"
                className="btn-sheen group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B82F6] hover:shadow-[0_14px_34px_rgba(37,99,235,0.48)]"
              >
                <span>{BUSINESS.productsPageTitle}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[50px] items-center justify-center rounded-md border border-[#93C5FD]/35 bg-[#0A1324]/75 px-7 py-3 text-sm font-semibold text-[#F5F7FA] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#93C5FD] hover:bg-[#11203A]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom editorial strip + scroll cue */}
        <div className="relative z-10 border-t border-white/[0.08] bg-[#05080F]/55 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-8 lg:px-10">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#CBD7E8] sm:text-sm">
              <span>
                <strong className="font-semibold text-[#F5F7FA]">Nearly 32 Years</strong> Experience
              </span>
              <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/[0.18] sm:inline-block" />
              <span>
                <strong className="font-semibold text-[#F5F7FA]">6 Fresh</strong> Dairy Products
              </span>
              <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/[0.18] sm:inline-block" />
              <span>Weddings, Parties & Functions</span>
            </div>

            <button
              type="button"
              onClick={scrollToProducts}
              className="group inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium text-[#93C5FD] transition-colors hover:text-white"
              aria-label="Scroll to featured products"
            >
              <span>Explore products</span>
              <ChevronDown className="animate-gentle-bob h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Three Best Products */}
      <section id="featured-products" className="bg-[#05080F] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#93C5FD]">Signature Range</p>
              <h2
                className="mt-2 text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Our Most Requested Dairy Essentials
              </h2>
            </div>
            <Link
              to="/menu-and-services"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#93C5FD] transition-colors hover:text-white"
            >
              <span>View all 6 products</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us — Asymmetric Editorial Ledger */}
      <section className="border-y border-white/[0.07] bg-[#080F1D] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#93C5FD]">Why Choose Us</p>
              <h2
                className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-[#F5F7FA] sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Built on Freshness, Timing, and Event Readiness
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B2C2DA] sm:text-base">
                Families and event hosts across Bahri and Assandh count on us when every plate and sweet counter matters.
              </p>
            </div>

            <div className="divide-y divide-[#93C5FD]/14 lg:col-span-8">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-1 gap-3 py-7 first:pt-0 last:pb-0 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-sans text-sm font-semibold tabular-nums text-[#93C5FD] sm:col-span-2">
                    {item.number}.
                  </span>
                  <div className="sm:col-span-10">
                    <h3
                      className="text-2xl font-semibold tracking-tight text-[#F5F7FA]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B2C2DA] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Short About Section — Balanced 2-column split */}
      <section className="bg-[#05080F] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <MediaFrame
                src={aboutPhoto?.image}
                alt={aboutPhoto?.imageAlt ?? 'Freshly churned dairy butter prepared in our traditional style'}
                className="aspect-[4/3] h-full w-full rounded-lg border border-[#93C5FD]/14"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#93C5FD]">Our Story</p>
              <h2
                className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Nearly 32 Years of Serving Pure Dairy
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#B2C2DA]">
                At Meera Baba Milk Factory, we have spent nearly 32 years providing fresh, dependable dairy products to our community in Bahri, Assandh (Karnal). From everyday milk and dahi to rich mava, cream, makkhan, and desi ghee, every order is prepared fresh and supplied when promised.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#B2C2DA]">
                Whether you are hosting a wedding, family party, or community function, our team is ready round the clock to fulfill your dairy requirements smoothly.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-6">
                <div>
                  <p
                    className="text-2xl font-semibold tabular-nums text-[#F5F7FA]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    ~32 Years
                  </p>
                  <p className="text-xs text-[#7A90B0]">Dairy Experience</p>
                </div>
                <div className="h-9 w-px bg-white/[0.1]" aria-hidden="true" />
                <div>
                  <p
                    className="text-2xl font-semibold tabular-nums text-[#F5F7FA]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    24 Hours
                  </p>
                  <p className="text-xs text-[#7A90B0]">Open Every Day</p>
                </div>
                <div className="h-9 w-px bg-white/[0.1]" aria-hidden="true" />
                <div>
                  <p
                    className="text-2xl font-semibold tabular-nums text-[#F5F7FA]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    6 Products
                  </p>
                  <p className="text-xs text-[#7A90B0]">Fresh Daily Range</p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#93C5FD] transition-colors hover:text-white"
                >
                  <span>More about us</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Call-to-Action Band */}
      <section className="bg-[#05080F] pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="overflow-hidden rounded-xl border border-[#3B82F6]/30 bg-gradient-to-br from-[#0F2142] via-[#0B162C] to-[#070C17] px-7 py-12 sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <h2
                className="text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Planning a Wedding, Party, or Family Function?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#C4D3E8]">
                Tell us your date and requirement for fresh milk, mava, cream, makkhan, desi ghee, or dahi. We are open 24 hours.
              </p>
            </div>

            <div className="mt-8 flex shrink-0 flex-wrap items-center gap-4 lg:mt-0">
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#3B82F6] hover:shadow-[0_10px_28px_rgba(37,99,235,0.45)]"
              >
                {BUSINESS.ctaLabel}
              </Link>
              <a
                href={BUSINESS.phones[0].tel}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#93C5FD]/35 bg-[#070D19]/70 px-6 py-3 text-sm font-semibold tabular-nums text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
              >
                <Phone className="h-4 w-4 text-[#93C5FD]" />
                <span>{BUSINESS.phones[0].display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
