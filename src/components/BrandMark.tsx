interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        fill="#0C1628"
        stroke="rgba(147, 197, 253, 0.35)"
        strokeWidth="1.25"
      />
      <path
        d="M20 8.5C20 8.5 11.5 18.6 11.5 24.4C11.5 29.1 15.3 32.5 20 32.5C24.7 32.5 28.5 29.1 28.5 24.4C28.5 18.6 20 8.5 20 8.5Z"
        fill="url(#milkDropGrad)"
      />
      <path
        d="M16.2 24.2C16.2 26.5 17.8 28.4 20 28.8"
        stroke="#0C1628"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.45"
      />
      <defs>
        <linearGradient id="milkDropGrad" x1="20" y1="8.5" x2="20" y2="32.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F7FA" />
          <stop offset="1" stopColor="#93C5FD" />
        </linearGradient>
      </defs>
    </svg>
  );
}
