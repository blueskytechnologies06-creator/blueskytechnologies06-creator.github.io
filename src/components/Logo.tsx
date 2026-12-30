interface LogoProps {
  size?: number;
}

export function Logo({ size = 34 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="brand-logo-svg"
    >
      <defs>
        <linearGradient id="bst-logo-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="bst-logo-cloud" x1="9" y1="12" x2="31" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#bst-logo-bg)" />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10.25" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" />
      <path
        d="M12.5 25.5a4.5 4.5 0 0 1-.4-8.98A7 7 0 0 1 25.7 15a5.25 5.25 0 0 1 1.8 10.2c-.3.1-.6.3-1 .3h-14Z"
        fill="url(#bst-logo-cloud)"
      />
      <path d="M12 29h16" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.75" />
    </svg>
  );
}
