'use client';

const partners = [
  {
    name: 'Caspio',
    logo: (
      <span className="flex items-center gap-1.5 font-bold text-lg tracking-tight" style={{ color: '#0057B8' }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="10" fill="#0057B8" />
          <text x="11" y="15.5" textAnchor="middle" fill="white" fontSize="11" fontWeight="700" fontFamily="sans-serif">c</text>
        </svg>
        caspio
      </span>
    ),
  },
  {
    name: 'Workato',
    logo: (
      <span className="flex items-center gap-2 font-semibold text-lg" style={{ color: '#333' }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="10" fill="#4CAF50" />
          <text x="11" y="15.5" textAnchor="middle" fill="white" fontSize="13" fontWeight="800" fontFamily="sans-serif">w</text>
        </svg>
        workato
      </span>
    ),
  },
  {
    name: 'AWS',
    logo: (
      <span className="flex items-center gap-1.5 font-bold text-lg" style={{ color: '#232F3E' }}>
        <svg width="36" height="22" viewBox="0 0 36 22" fill="none">
          <text x="0" y="16" fill="#232F3E" fontSize="15" fontWeight="900" fontFamily="sans-serif">aws</text>
          <path d="M2 19 Q18 23 34 19" stroke="#FF9900" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
      </span>
    ),
  },
  {
    name: 'Core dna',
    logo: (
      <span className="flex items-center gap-1 font-bold text-lg" style={{ color: '#333' }}>
        <span style={{ color: '#00BCD4' }}>core</span>
        <span style={{ color: '#FF6B35' }}>&nbsp;dna</span>
      </span>
    ),
  },
  {
    name: 'Telstra Purple',
    logo: (
      <span className="flex items-center gap-2 font-semibold text-base" style={{ color: '#333' }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect width="22" height="22" rx="4" fill="#E60278"/>
          <text x="11" y="15.5" textAnchor="middle" fill="white" fontSize="13" fontWeight="900" fontFamily="sans-serif">T</text>
        </svg>
        <span>Telstra <span style={{ color: '#6B21A8' }}>Purple</span></span>
      </span>
    ),
  },
  {
    name: 'BMC Technology Partner',
    logo: (
      <span className="flex items-center gap-2 font-semibold text-base" style={{ color: '#fff' }}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="17" fill="#1B2A4A" stroke="#3B5998" strokeWidth="1"/>
          <text x="18" y="15" textAnchor="middle" fill="#FF6600" fontSize="8" fontWeight="900" fontFamily="sans-serif">BMC</text>
          <text x="18" y="23" textAnchor="middle" fill="white" fontSize="5" fontFamily="sans-serif">TECHNOLOGY</text>
          <text x="18" y="29" textAnchor="middle" fill="white" fontSize="5" fontFamily="sans-serif">PARTNER</text>
        </svg>
      </span>
    ),
  },
  {
    name: 'BMC Partner',
    logo: (
      <span className="flex items-center gap-2 font-semibold text-sm" style={{ color: '#fff' }}>
        <svg width="80" height="32" viewBox="0 0 80 32" fill="none" rx="4">
          <rect width="80" height="32" rx="4" fill="#1B2A4A"/>
          <text x="40" y="13" textAnchor="middle" fill="#FF6600" fontSize="10" fontWeight="900" fontFamily="sans-serif">BMC</text>
          <text x="40" y="24" textAnchor="middle" fill="white" fontSize="8" fontFamily="sans-serif">PARTNER</text>
        </svg>
      </span>
    ),
  },
  {
    name: 'Gulanka',
    logo: (
      <span className="font-bold text-xl tracking-tight" style={{ color: '#E65100' }}>
        GULANKA
      </span>
    ),
  },
  {
    name: 'Creatio',
    logo: (
      <span className="flex items-center gap-1.5 font-semibold text-lg" style={{ color: '#333' }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="7" r="6" fill="#FF6600"/>
        </svg>
        Creatio
      </span>
    ),
  },
  {
    name: 'Microsoft Partner',
    logo: (
      <span className="flex items-center gap-2 font-semibold text-base" style={{ color: '#333' }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="0" y="0" width="9" height="9" fill="#F25022"/>
          <rect x="11" y="0" width="9" height="9" fill="#7FBA00"/>
          <rect x="0" y="11" width="9" height="9" fill="#00A4EF"/>
          <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
        </svg>
        Microsoft Partner
      </span>
    ),
  },
];

// Double the list so the CSS animation loops seamlessly
const allPartners = [...partners, ...partners];

export default function PartnersSection() {
  return (
    <section className="py-12 bg-gray-100 border-y border-gray-200 overflow-hidden">
      <div className="mb-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
          Trusted partnerships &amp; integrations
        </p>
      </div>

      <div className="relative">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-gray-100 to-transparent" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-gray-100 to-transparent" />

        <div className="flex partners-marquee">
          {allPartners.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex-shrink-0 flex items-center justify-center mx-10 opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-default select-none"
              style={{ minWidth: 'max-content' }}
            >
              {partner.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
