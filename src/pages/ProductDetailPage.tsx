import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, PRODUCTS, buildWhatsAppLink } from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    return (
      <section className="animate-page-enter mx-auto max-w-4xl px-5 py-28 text-center sm:px-8">
        <h1
          className="text-4xl font-semibold text-[#F5F7FA]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Product Not Found
        </h1>
        <p className="mt-4 text-base text-[#B2C2DA]">
          The product you were looking for could not be found in our menu.
        </p>
        <Link
          to="/menu-and-services"
          className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to {BUSINESS.productsPageTitle}</span>
        </Link>
      </section>
    );
  }

  const relatedProducts = PRODUCTS.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <div className="animate-page-enter">
      {/* Breadcrumb bar */}
      <div className="border-b border-white/[0.08] bg-[#070D19]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <Link
            to="/menu-and-services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#B2C2DA] transition-colors hover:text-[#93C5FD]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to {BUSINESS.productsPageTitle}</span>
          </Link>
          <span className="hidden text-xs text-[#7A90B0] sm:inline">
            {product.category} <span aria-hidden="true" className="mx-1.5">·</span> {product.name}
          </span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="bg-[#05080F] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Sticky product media left */}
            <div className="lg:sticky lg:top-24 lg:col-span-6">
              <MediaFrame
                src={product.image}
                alt={product.imageAlt}
                motif={product.fallbackMotif}
                label={product.hindiName}
                eager
                className="aspect-[4/3] w-full rounded-xl border border-[#93C5FD]/15 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
              />
            </div>

            {/* Contiguous enquiry module right */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#93C5FD]">
                {product.category} <span aria-hidden="true" className="mx-1.5 text-[#7A90B0]">·</span> {product.hindiName}
              </p>

              <h1
                className="mt-2 text-4xl font-semibold tracking-tight text-[#F5F7FA] sm:text-5xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/[0.08] pb-6">
                <span className="text-lg font-semibold text-[#F5F7FA]">{product.priceLabel}</span>
                <span className="inline-flex items-center gap-1.5 text-sm text-[#9DB0CA]">
                  <Clock className="h-4 w-4 text-[#93C5FD]" />
                  <span>{BUSINESS.openingHours}</span>
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#CBD7E8]">
                {product.fullDescription}
              </p>

              {/* Key Highlights */}
              <div className="mt-8">
                <h2
                  className="text-2xl font-semibold text-[#F5F7FA]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Why Order This From Us
                </h2>
                <ul className="mt-4 space-y-3">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-sm text-[#B2C2DA] sm:text-base">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#93C5FD]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ideal For */}
              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <h2 className="text-sm font-semibold text-[#F5F7FA]">Ideal For</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9DB0CA]">
                  {product.idealFor.join('  ·  ')}
                </p>
              </div>

              {/* Action buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  state={{ product: product.name }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#3B82F6] hover:shadow-[0_10px_28px_rgba(37,99,235,0.4)]"
                >
                  {BUSINESS.ctaLabel}
                </Link>
                <a
                  href={buildWhatsAppLink(BUSINESS.phones[0].whatsapp, product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#93C5FD]/35 bg-[#0B1426] px-6 py-3 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#93C5FD]" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={BUSINESS.phones[0].tel}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#93C5FD]/25 px-5 py-3 text-sm font-semibold tabular-nums text-[#CBD7E8] transition-colors hover:border-[#93C5FD] hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#93C5FD]" />
                  <span>{BUSINESS.phones[0].display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More From Our Dairy */}
      <section className="border-t border-white/[0.08] bg-[#080F1D] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#93C5FD]">Explore More</p>
              <h2
                className="mt-1 text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Other Fresh Dairy Products
              </h2>
            </div>
            <Link
              to="/menu-and-services"
              className="text-sm font-semibold text-[#93C5FD] transition-colors hover:text-white"
            >
              View full menu
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
