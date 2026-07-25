export default function AtlasLogo({ size = 180 }: { size?: number }) {
  const h = size * 0.78;
  return (
    <svg width={size} height={h} viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Letter A shape */}
      <path d="M130 15 L195 165 L175 165 L160 130 L100 130 L85 165 L65 165 Z"
        fill="url(#grad1)" />
      <path d="M130 55 L150 115 L110 115 Z" fill="#0a0e1a" />
      {/* Swoosh */}
      <path d="M55 130 Q130 95 210 125" stroke="url(#grad2)" strokeWidth="6"
        fill="none" strokeLinecap="round" />
      {/* Text ATLAS */}
      <text x="130" y="180" textAnchor="middle" fontFamily="Inter, sans-serif"
        fontWeight="800" fontSize="30" fill="#e8ecf4" letterSpacing="6">ATLAS</text>
      {/* Text PDV */}
      <text x="130" y="198" textAnchor="middle" fontFamily="Inter, sans-serif"
        fontWeight="700" fontSize="14" fill="#2563eb" letterSpacing="8">P D V</text>
      <defs>
        <linearGradient id="grad1" x1="65" y1="15" x2="195" y2="165">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>
        <linearGradient id="grad2" x1="55" y1="130" x2="210" y2="125">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
    </svg>
  );
}
