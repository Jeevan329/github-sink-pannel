import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';

export function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="border-b border-white/[0.08] bg-gradient-to-b from-[#0A1426] to-[#05080F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="text-sm font-medium text-[#93C5FD]">Visual Showcase</p>
          <h1
            className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.75rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B2C2DA] sm:text-lg">
            A closer look at our fresh milk, mava, cream, makkhan, desi ghee, and dahi. Select any image to view it full screen.
          </p>
        </div>
      </section>

      {/* Editorial Grid */}
      <section className="bg-[#05080F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {GALLERY_ITEMS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-lg border border-[#93C5FD]/14 bg-[#0B1426] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/50 hover:shadow-[0_20px_44px_rgba(0,0,0,0.55)] ${item.aspectClass}`}
              >
                <MediaFrame
                  src={item.image}
                  alt={item.imageAlt}
                  motif={item.fallbackMotif}
                  label={item.title}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#05080F]/92 via-[#05080F]/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#93C5FD]">{item.category}</p>
                  <h2
                    className="mt-1 text-2xl font-semibold text-[#F5F7FA]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.title}
                  </h2>
                  <p className="mt-1 max-w-lg text-sm text-[#CBD7E8]">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03060C]/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#93C5FD]/30 bg-[#0B1426] text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A]"
            aria-label="Close gallery preview"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            className="absolute left-4 hidden h-11 w-11 items-center justify-center rounded-full border border-[#93C5FD]/30 bg-[#0B1426] text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A] sm:flex"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="w-full max-w-4xl overflow-hidden rounded-xl border border-[#93C5FD]/20 bg-[#091120] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
            onClick={(event) => event.stopPropagation()}
          >
            <MediaFrame
              src={activeItem.image}
              alt={activeItem.imageAlt}
              motif={activeItem.fallbackMotif}
              label={activeItem.title}
              className="aspect-[16/10] w-full"
            />
            <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] p-5 sm:flex-row sm:items-center sm:px-7">
              <div>
                <p className="text-xs font-medium text-[#93C5FD]">{activeItem.category}</p>
                <h3
                  className="mt-0.5 text-2xl font-semibold text-[#F5F7FA]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#B2C2DA]">{activeItem.caption}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="mr-2 text-xs tabular-nums text-[#7A90B0]">
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[#93C5FD]/25 bg-[#0C1628] text-[#F5F7FA] hover:border-[#93C5FD] sm:hidden"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[#93C5FD]/25 bg-[#0C1628] text-[#F5F7FA] hover:border-[#93C5FD] sm:hidden"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
            }}
            className="absolute right-4 hidden h-11 w-11 items-center justify-center rounded-full border border-[#93C5FD]/30 bg-[#0B1426] text-[#F5F7FA] transition-colors hover:border-[#93C5FD] hover:bg-[#11203A] sm:flex"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
