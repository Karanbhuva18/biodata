/**
 * Subtle editorial & traditional Indian-inspired SVG motifs
 * Kept refined and understated so the site feels like a luxury personal
 * editorial rather than a wedding invitation card.
 */

export function CornerMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 112V48C8 25.9086 25.9086 8 48 8H112"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M18 112V54C18 34.1177 34.1177 18 54 18H112"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 4"
        strokeOpacity="0.35"
      />
      <path
        d="M28 28C33 28 38 33 38 38C33 38 28 33 28 28Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
      <circle cx="20" cy="20" r="2.5" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

export function LotusDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <line x1="0" y1="14" x2="58" y2="14" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1" />
      <line x1="102" y1="14" x2="160" y2="14" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1" />
      <path
        d="M80 4C82.5 9 86 12.5 91 14C86 15.5 82.5 19 80 24C77.5 19 74 15.5 69 14C74 12.5 77.5 9 80 4Z"
        stroke="#C5A46D"
        strokeWidth="1.2"
        fill="#F4D5C4"
        fillOpacity="0.55"
      />
      <circle cx="63" cy="14" r="1.5" fill="#C5A46D" />
      <circle cx="97" cy="14" r="1.5" fill="#C5A46D" />
    </svg>
  );
}

export function MandalaAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
      <circle cx="120" cy="120" r="84" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="120" cy="120" r="56" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 4" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 28C126 42 126 56 120 68C114 56 114 42 120 28Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="120" cy="18" r="2" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Refined traditional Indian Jharokha / doorway archway illustration
 * inspired by the "My people" family heritage section.
 */
export function ArchwayMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 320"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer sandstone-cream arch frame */}
      <rect
        x="24"
        y="36"
        width="232"
        height="268"
        rx="12"
        fill="#FFF8EE"
        stroke="#C5A46D"
        strokeWidth="1.4"
      />
      <rect
        x="36"
        y="48"
        width="208"
        height="256"
        rx="8"
        fill="#F4D5C4"
        fillOpacity="0.28"
        stroke="#C5A46D"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      {/* Top ornamental crest */}
      <path
        d="M140 16C148 26 158 32 172 36H108C122 32 132 26 140 16Z"
        fill="#F4D5C4"
        stroke="#C5A46D"
        strokeWidth="1.2"
      />
      <circle cx="140" cy="12" r="3" fill="#C5A46D" />

      {/* Cusped traditional arch opening */}
      <path
        d="M72 304V162C72 134 90 116 112 104C124 98 134 88 140 76C146 88 156 98 168 104C190 116 208 134 208 162V304H72Z"
        fill="#702C3B"
        fillOpacity="0.92"
        stroke="#C5A46D"
        strokeWidth="1.5"
      />

      {/* Inner double wooden doors detail */}
      <line x1="140" y1="112" x2="140" y2="304" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="1.2" />
      <rect x="86" y="176" width="42" height="54" rx="4" stroke="#F4D5C4" strokeOpacity="0.35" strokeWidth="1" />
      <rect x="152" y="176" width="42" height="54" rx="4" stroke="#F4D5C4" strokeOpacity="0.35" strokeWidth="1" />
      <rect x="86" y="242" width="42" height="46" rx="4" stroke="#F4D5C4" strokeOpacity="0.35" strokeWidth="1" />
      <rect x="152" y="242" width="42" height="46" rx="4" stroke="#F4D5C4" strokeOpacity="0.35" strokeWidth="1" />
      {/* Brass door rings */}
      <circle cx="130" cy="222" r="3.5" stroke="#C5A46D" strokeWidth="1.3" />
      <circle cx="150" cy="222" r="3.5" stroke="#C5A46D" strokeWidth="1.3" />

      {/* Side decorative pillars */}
      <line x1="54" y1="68" x2="54" y2="304" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="226" y1="68" x2="226" y2="304" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.2" />
      {/* Base steps */}
      <rect x="14" y="304" width="252" height="8" rx="3" fill="#EDE2D4" stroke="#C5A46D" strokeWidth="1" />
    </svg>
  );
}
