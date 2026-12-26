import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, PRODUCTS, buildWhatsAppLink } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';

type FilterCategory = 'All' | 'Daily Staples' | 'Traditional & Rich';

const FILTER_OPTIONS: { value: FilterCategory; label: string }[] = [
  { value: 'All', label: 'All Products' },
  { value: 'Daily Staples', label: 'Daily Staples' },
  { value: 'Traditional & Rich', label: 'Traditional & Rich' },
];

export function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="border-b border-white/[0.08] bg-gradient-to-b from-[#0A1426] to-[#05080F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#93C5FD]">Fresh Dairy Range</p>
              <h1
                className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.75rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {BUSINESS.productsPageTitle}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#B2C2DA] sm:text-lg">
                Six fresh dairy staples supplied on time for homes, weddings, parties, and functions. Select any product to view details and send an enquiry.
              </p>
            </div>

            {/* Functional category filter tabs */}
            <div
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-[#93C5FD]/15 bg-[#0A1324] p-1"
              role="tablist"
              aria-label="Filter dairy products"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = selectedCategory === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(option.value)}
                    className={`min-h-[40px] whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'text-[#B2C2DA] hover:bg-[#11203A] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Equal-height Product Grid */}
      <section className="bg-[#05080F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex items-center justify-between text-sm text-[#9DB0CA]">
            <span>
              Showing <strong className="font-semibold tabular-nums text-[#F5F7FA]">{filteredProducts.length}</strong> of{' '}
              <span className="tabular-nums">{PRODUCTS.length}</span> dairy products
            </span>
            <span>Open 24 Hours · Fresh Supply</span>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Wedding & Function Bulk Supply Notice */}
      <section className="border-t border-white/[0.08] bg-[#080F1D] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2
                className="text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Bulk Orders for Weddings, Parties & Functions
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#B2C2DA]">
                Pricing depends on quantity and event date. Contact us directly on phone or WhatsApp, or share your event details through our enquiry form.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6]"
              >
                {BUSINESS.ctaLabel}
              </Link>
              <a
                href={buildWhatsAppLink(BUSINESS.phones[0].whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#93C5FD]/30 bg-[#0B1426] px-5 py-3 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
              >
                <MessageCircle className="h-4 w-4 text-[#93C5FD]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS.phones[0].tel}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#93C5FD]/30 bg-[#0B1426] px-5 py-3 text-sm font-semibold tabular-nums text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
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
