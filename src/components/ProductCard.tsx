import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Product } from '../data/siteData';
import { MediaFrame } from './MediaFrame';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/menu-and-services/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#93C5FD]/14 bg-[#0B1426] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#3B82F6]/50 hover:shadow-[0_20px_44px_rgba(0,0,0,0.55)]"
    >
      <MediaFrame
        src={product.image}
        alt={product.imageAlt}
        motif={product.fallbackMotif}
        label={product.hindiName}
        className="aspect-[4/3] w-full shrink-0 border-b border-white/[0.06]"
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
      />

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium tracking-[0.08em] text-[#93C5FD]/85">
          {product.category} <span aria-hidden="true" className="mx-1.5 text-[#7A90B0]">·</span> {product.hindiName}
        </p>

        <h3
          className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F7FA]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {product.name}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#B2C2DA]">
          {product.shortDescription}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <span className="text-sm font-medium text-[#E2EBF7]">{product.priceLabel}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#93C5FD] transition-colors group-hover:text-white">
            <span>View details</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
