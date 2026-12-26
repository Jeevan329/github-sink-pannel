import { useState } from 'react';
import { Droplets, Sparkles, UtensilsCrossed } from 'lucide-react';
import type { Product } from '../data/siteData';

interface MediaFrameProps {
  src?: string;
  alt: string;
  motif?: Product['fallbackMotif'];
  label?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

function DahiArtVisual({ label }: { label?: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#1b335c_0%,#0c172b_48%,#05080f_100%)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 70% 75%, rgba(147, 197, 253, 0.22), transparent 55%)',
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <svg
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)]"
            aria-hidden="true"
          >
            {/* Soft cool sheen shadow on slate */}
            <ellipse cx="60" cy="94" rx="40" ry="7" fill="rgba(2,6,14,0.85)" />
            {/* Rounded earthen/ceramic bowl */}
            <path
              d="M18 54C18 76.5 34.5 91 60 91C85.5 91 102 76.5 102 54H18Z"
              fill="url(#bowlShade)"
              stroke="rgba(147,197,253,0.3)"
              strokeWidth="1.4"
            />
            {/* Creamy domed dahi top */}
            <ellipse cx="60" cy="54" rx="41" ry="12" fill="url(#dahiCream)" />
            {/* Subtle swirled ridge */}
            <path
              d="M36 53C44 48 56 48 64 52C71 55 80 54 84 51"
              stroke="rgba(195,212,235,0.7)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M46 57C54 54 66 54 74 57"
              stroke="rgba(176,196,222,0.5)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Minimalist rim highlight */}
            <path
              d="M21 55C23 64 28 72 36 78"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Small spoon resting cleanly */}
            <path
              d="M78 49L100 28"
              stroke="url(#spoonMetal)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="bowlShade" x1="18" y1="54" x2="102" y2="91" gradientUnits="userSpaceOnUse">
                <stop stopColor="#263B5E" />
                <stop offset="0.5" stopColor="#121E33" />
                <stop offset="1" stopColor="#070B14" />
              </linearGradient>
              <radialGradient id="dahiCream" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(52 49) rotate(12) scale(46 16)">
                <stop stopColor="#FFFFFF" />
                <stop offset="0.7" stopColor="#E6ECF5" />
                <stop offset="1" stopColor="#C7D5E8" />
              </radialGradient>
              <linearGradient id="spoonMetal" x1="78" y1="49" x2="100" y2="28" gradientUnits="userSpaceOnUse">
                <stop stopColor="#93C5FD" />
                <stop offset="1" stopColor="#E2E8F0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        {label && (
          <span className="mt-3 text-xs tracking-[0.18em] text-[#93C5FD]/85 uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

function GenericFallback({ motif, label }: { motif?: Product['fallbackMotif']; label?: string }) {
  if (motif === 'dahi') {
    return <DahiArtVisual label={label} />;
  }

  const Icon = motif === 'ghee' ? Sparkles : motif === 'mava' || motif === 'makkhan' ? UtensilsCrossed : Droplets;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#132544] via-[#0B1426] to-[#05080F] p-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#93C5FD]/25 bg-[#0C1628]">
        <Icon className="h-7 w-7 text-[#93C5FD]" strokeWidth={1.6} />
      </div>
      {label && <span className="mt-3 text-sm font-medium text-[#B2C2DA]">{label}</span>}
    </div>
  );
}

export function MediaFrame({
  src,
  alt,
  motif,
  label,
  className = '',
  imgClassName = '',
  eager = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  const showFallback = !src || hasError;

  return (
    <div className={`relative overflow-hidden bg-[#0A1324] ${className}`}>
      {showFallback ? (
        <GenericFallback motif={motif} label={label} />
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
