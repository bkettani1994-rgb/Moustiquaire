export function HeroScene() {
  return (
    <svg
      viewBox="0 0 560 700"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F3FAEA" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EDEEEA" />
          <stop offset="100%" stopColor="#E0E2DA" />
        </linearGradient>
        <pattern id="heroMesh" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke="#12140F" strokeOpacity="0.14" strokeWidth="1" />
        </pattern>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8BC53F" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8BC53F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="560" height="700" fill="url(#skyGrad)" />

      {/* floor */}
      <rect x="0" y="560" width="560" height="140" fill="#E5E7DF" />
      <rect x="0" y="560" width="560" height="6" fill="#CCCFC2" />

      {/* sun glow top right */}
      <circle cx="460" cy="120" r="160" fill="url(#sunGlow)" />

      {/* window frame */}
      <g>
        <rect x="90" y="90" width="380" height="430" rx="14" fill="url(#wallGrad)" />
        <rect x="90" y="90" width="380" height="430" rx="14" fill="none" stroke="#12140F" strokeOpacity="0.06" strokeWidth="2" />

        {/* inner opening */}
        <rect x="118" y="118" width="324" height="374" rx="6" fill="#FFFFFF" />

        {/* mesh screen */}
        <rect x="118" y="118" width="324" height="374" rx="6" fill="url(#heroMesh)" />
        <rect x="118" y="118" width="324" height="374" rx="6" fill="#8BC53F" opacity="0.05" />

        {/* mullions */}
        <rect x="275" y="118" width="6" height="374" fill="#12140F" opacity="0.85" />
        <rect x="118" y="298" width="324" height="6" fill="#12140F" opacity="0.85" />

        {/* frame border accent */}
        <rect x="90" y="90" width="380" height="430" rx="14" fill="none" stroke="#8BC53F" strokeWidth="4" />
      </g>

      {/* sill */}
      <rect x="70" y="512" width="420" height="18" rx="4" fill="#D9DAD3" />

      {/* plant pot */}
      <g transform="translate(60,470)">
        <path d="M0 60 L54 60 L46 10 L8 10 Z" fill="#3F5C1C" />
        <path
          d="M27 10 C10 -20 -10 -10 5 20 C15 -5 30 -15 27 10 Z"
          fill="#8BC53F"
        />
        <path
          d="M27 10 C40 -25 62 -8 42 22 C34 -3 20 -18 27 10 Z"
          fill="#71A631"
        />
      </g>

      {/* small stool + book stack */}
      <g transform="translate(420,555)">
        <rect x="0" y="0" width="70" height="10" rx="3" fill="#8BC53F" />
        <rect x="8" y="10" width="8" height="30" fill="#5B5E52" />
        <rect x="54" y="10" width="8" height="30" fill="#5B5E52" />
      </g>

      {/* soft shadow under window */}
      <ellipse cx="280" cy="600" rx="220" ry="18" fill="#12140F" opacity="0.05" />
    </svg>
  );
}
