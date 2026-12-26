import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { BUSINESS, PRODUCTS, WHY_CHOOSE_US } from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';

export function AboutPage() {
  const mavaProduct = PRODUCTS.find((p) => p.slug === 'mava');
  const gheeProduct = PRODUCTS.find((p) => p.slug === 'desi-ghee');

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-white/[0.08] bg-gradient-to-b from-[#0A1426] to-[#05080F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="text-sm font-medium text-[#93C5FD]">
            About {BUSINESS.name} <span aria-hidden="true" className="mx-2 text-[#7A90B0]">·</span> {BUSINESS.experienceYears}
          </p>
          <h1
            className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.75rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Decades of Honest Dairy Work for Every Occasion
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B2C2DA] sm:text-lg">
            We provide fresh dairy products across Bahri, Assandh (Karnal) with nearly 32 years of hands-on experience — ready for everyday homes as well as weddings, parties, and functions.
          </p>
        </div>
      </section>

      {/* Experience & Heritage Split */}
      <section className="bg-[#05080F] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <MediaFrame
                src={mavaProduct?.image}
                alt={mavaProduct?.imageAlt ?? 'Freshly prepared traditional mava at Meera Baba Milk Factory'}
                className="aspect-[4/3] h-full w-full rounded-lg border border-[#93C5FD]/14"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <h2
                className="text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Nearly 32 Years of Dairy Experience
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#B2C2DA]">
                Since our earliest days, Meera Baba Milk Factory has focused on doing the fundamentals well: fresh milk products, clean preparation, and keeping our word on delivery times.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#B2C2DA]">
                Our core selection includes six essentials — Milk, Mava, Cream, Makkhan, Desi Ghee, and Dahi — prepared fresh so your family meals, sweets, and celebration menus always taste right.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6">
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">Freshness First</p>
                  <p className="mt-1 text-sm text-[#9DB0CA]">Prepared and handled fresh for every order.</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">Always On Time</p>
                  <p className="mt-1 text-sm text-[#9DB0CA]">Ready when your kitchen or caterer needs it.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve Split (Reversed) */}
      <section className="border-y border-white/[0.07] bg-[#080F1D] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6">
              <p className="text-sm font-medium text-[#93C5FD]">Our Customers</p>
              <h2
                className="mt-2 text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Serving Weddings, Parties & All Functions
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#B2C2DA]">
                Our customers are families and hosts organizing weddings, parties, religious gatherings, and celebrations of any size. Whenever fresh dairy is needed for sweets, gravies, beverages, or traditional dishes, we supply everything smoothly and on schedule.
              </p>

              <ul className="mt-7 divide-y divide-[#93C5FD]/14 border-t border-[#93C5FD]/14">
                {WHY_CHOOSE_US.map((point) => (
                  <li key={point.number} className="flex items-baseline gap-4 py-4">
                    <span className="shrink-0 text-xs font-semibold tabular-nums text-[#93C5FD]">
                      {point.number}.
                    </span>
                    <div>
                      <p className="text-base font-semibold text-[#F5F7FA]">{point.title}</p>
                      <p className="mt-1 text-sm text-[#9DB0CA]">{point.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <MediaFrame
                src={gheeProduct?.image}
                alt={gheeProduct?.imageAlt ?? 'Golden desi ghee prepared for weddings and festive cooking'}
                className="aspect-[4/3] h-full w-full rounded-lg border border-[#93C5FD]/14"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Location & 24-Hour Availability */}
      <section className="bg-[#05080F] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 rounded-xl border border-[#93C5FD]/15 bg-[#0B1426] p-8 md:grid-cols-3 md:items-center lg:p-10">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#93C5FD]" />
              <div>
                <p className="text-sm font-semibold text-[#F5F7FA]">Find Us</p>
                <p className="mt-1 text-sm leading-relaxed text-[#B2C2DA]">
                  {BUSINESS.addressLine1}
                  <br />
                  {BUSINESS.addressLine2}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#93C5FD]" />
              <div>
                <p className="text-sm font-semibold text-[#F5F7FA]">{BUSINESS.openingHours}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#B2C2DA]">
                  {BUSINESS.openingNote} Call or message us anytime to place an enquiry.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                to="/menu-and-services"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6]"
              >
                <span>{BUSINESS.productsPageTitle}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#93C5FD]/30 px-6 py-2.5 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
              >
                {BUSINESS.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
