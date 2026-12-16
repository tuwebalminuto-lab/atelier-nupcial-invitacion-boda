import React from 'react';

const RoseBlossom: React.FC<{ cx: number; cy: number; r?: number; petal?: string; center?: string }> = ({
  cx,
  cy,
  r = 12,
  petal = '#F4CFC9',
  center = '#D78A82',
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <circle
        key={deg}
        cx={Math.cos((deg * Math.PI) / 180) * r * 0.42}
        cy={Math.sin((deg * Math.PI) / 180) * r * 0.42}
        r={r * 0.52}
        fill={petal}
        opacity="0.92"
      />
    ))}
    <circle cx={0} cy={0} r={r * 0.36} fill={center} />
    <circle cx={-1.5} cy={-1.5} r={r * 0.16} fill="#FFF4EE" opacity="0.7" />
  </g>
);

const OliveLeaf: React.FC<{ x: number; y: number; rot: number; len?: number; fill?: string }> = ({
  x,
  y,
  rot,
  len = 22,
  fill = '#5A6D4A',
}) => (
  <path
    d={`M0,0 Q${len * 0.48},-${len * 0.28} ${len},0 Q${len * 0.48},${len * 0.28} 0,0 Z`}
    fill={fill}
    transform={`translate(${x}, ${y}) rotate(${rot})`}
  />
);

/**
 * Hero coastal backdrop shown behind the deckle-edged invitation card (matches 00:29-00:30)
 */
export const HeroCoastalBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 400 720"
    preserveAspectRatio="xMidYMid slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="heroSkyGrad" x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0%" stopColor="#9DB7DB" />
        <stop offset="32%" stopColor="#CEDBF0" />
        <stop offset="65%" stopColor="#E9EEF6" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
      <linearGradient id="heroSea" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3577C4" />
        <stop offset="55%" stopColor="#1D559D" />
        <stop offset="100%" stopColor="#133D78" />
      </linearGradient>
      <filter id="softPaint" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>

    <rect width="400" height="720" fill="url(#heroSkyGrad)" />

    {/* Painterly white/cream clouds */}
    <g fill="#FFFDFC" opacity="0.72" filter="url(#softPaint)">
      <ellipse cx="95" cy="92" rx="95" ry="44" />
      <ellipse cx="290" cy="110" rx="110" ry="50" />
      <ellipse cx="195" cy="210" rx="145" ry="70" opacity="0.65" />
      <ellipse cx="60" cy="310" rx="90" ry="55" opacity="0.5" />
      <ellipse cx="340" cy="295" rx="95" ry="55" opacity="0.55" />
    </g>

    {/* Distant blue Mediterranean coastal hills peeking on left & right */}
    <g filter="url(#softPaint)">
      <path d="M-20,565 L75,470 L185,515 L295,455 L420,490 L420,660 L-20,660 Z" fill="#728DB2" opacity="0.65" />
      <path d="M-20,600 L125,535 L260,545 L420,510 L420,720 L-20,720 Z" fill="url(#heroSea)" />

      {/* Sunlit rocky shoreline & Mediterranean stone estate (Son Marroig / Son Bunyola style) */}
      <path d="M-20,610 Q140,565 265,610 L295,690 L-20,720 Z" fill="#8C775D" />
      <path d="M-20,645 Q125,605 245,655 L260,720 L-20,720 Z" fill="#465A3B" />

      {/* Historic stone villa & tower on cliffside */}
      <g transform="translate(88, 535)">
        <rect x="0" y="34" width="68" height="42" fill="#DFC3A8" />
        <polygon points="-2,34 34,18 70,34" fill="#B96A4F" />
        <rect x="66" y="16" width="32" height="60" fill="#E8CEB4" />
        <polygon points="64,16 82,4 100,16" fill="#C47356" />
        <rect x="98" y="38" width="44" height="38" fill="#D5B69A" />
        <polygon points="96,38 120,24 144,38" fill="#B16247" />
        <rect x="14" y="46" width="7" height="12" fill="#493831" />
        <rect x="34" y="46" width="7" height="12" fill="#493831" />
        <rect x="78" y="28" width="8" height="13" fill="#493831" />
        <rect x="114" y="48" width="7" height="11" fill="#493831" />
      </g>

      {/* Cypresses flanking the villa */}
      <path d="M72,620 Q80,545 88,620 Z" fill="#25392B" />
      <path d="M188,625 Q196,552 204,625 Z" fill="#2A4030" />
      <path d="M214,638 Q221,575 228,638 Z" fill="#213426" />

      {/* Tiny white sailboat on right sea */}
      <g transform="translate(335, 588)">
        <path d="M0,0 L4,-14 L9,0 Z" fill="#FFFDF9" />
        <path d="M-2,1 L11,1 L9,4 L0,4 Z" fill="#D8D4CC" />
      </g>
    </g>

    {/* Upper-left blossom branch (continues from the envelope liner!) */}
    <g transform="translate(-8, 12) rotate(12) scale(1.12)">
      <path d="M0,0 Q55,34 115,82 M28,16 Q62,2 96,14" fill="none" stroke="#5A4B3D" strokeWidth="2.4" strokeLinecap="round" />
      <OliveLeaf x={14} y={10} rot={-20} len={28} fill="#4A5D3E" />
      <OliveLeaf x={32} y={24} rot={36} len={26} fill="#647953" />
      <OliveLeaf x={54} y={18} rot={-10} len={25} fill="#536846" />
      <OliveLeaf x={72} y={44} rot={48} len={24} fill="#445738" />
      <OliveLeaf x={88} y={54} rot={16} len={26} fill="#677D55" />
      <OliveLeaf x={44} y={60} rot={78} len={22} fill="#4E6342" />
      <RoseBlossom cx={34} cy={18} r={11} petal="#FFFDF8" center="#D99F3D" />
      <RoseBlossom cx={64} cy={26} r={12} petal="#FFFDF8" center="#D99F3D" />
      <RoseBlossom cx={52} cy={52} r={10} petal="#FFFDF8" center="#D99F3D" />
      <RoseBlossom cx={92} cy={58} r={10.5} petal="#FFFDF8" center="#D99F3D" />
    </g>

    {/* Soft fade to clean white at very bottom so section 2 connects seamlessly */}
    <rect x="0" y="655" width="400" height="65" fill="url(#bottomFade)" />
    <defs>
      <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FAF8F5" stopOpacity="0" />
        <stop offset="100%" stopColor="#FAF8F5" stopOpacity="1" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Blue-and-white gingham checkered floral frame for Countdown (matches 00:15-00:16 / 00:32)
 */
export const GinghamFloralFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative mx-auto max-w-[330px] sm:max-w-[370px] p-6 sm:p-8 shadow-sm overflow-visible">
    {/* Gingham checkered outer mat */}
    <div
      className="absolute inset-0 rounded-[2px]"
      style={{
        backgroundColor: '#FFFFFF',
        backgroundImage:
          'linear-gradient(90deg, rgba(110, 142, 198, 0.42) 50%, transparent 50%), linear-gradient(rgba(110, 142, 198, 0.42) 50%, transparent 50%)',
        backgroundSize: '28px 28px',
        boxShadow: '0 12px 32px rgba(25, 35, 55, 0.08)',
      }}
      aria-hidden="true"
    />

    {/* Floral SVG garlands on top-left, top-right, bottom-left, bottom-right */}
    <svg
      viewBox="0 0 360 440"
      className="pointer-events-none absolute inset-0 w-full h-full z-20 overflow-visible"
      aria-hidden="true"
    >
      {/* Top-left floral cluster */}
      <g transform="translate(8, 12)">
        <OliveLeaf x={14} y={24} rot={-32} len={26} fill="#4E6342" />
        <OliveLeaf x={32} y={8} rot={18} len={24} fill="#667C54" />
        <OliveLeaf x={4} y={44} rot={65} len={24} fill="#3F5234" />
        <OliveLeaf x={54} y={12} rot={-8} len={22} fill="#5A6F4B" />
        <RoseBlossom cx={18} cy={14} r={14} petal="#F9D5CE" center="#C96F66" />
        <RoseBlossom cx={46} cy={10} r={11} petal="#FFF7F2" center="#D99B4E" />
        <RoseBlossom cx={10} cy={42} r={12} petal="#F7CBC2" center="#C86D64" />
      </g>

      {/* Top-right floral cluster */}
      <g transform="translate(352, 14) scale(-1, 1)">
        <OliveLeaf x={14} y={22} rot={-28} len={25} fill="#4E6342" />
        <OliveLeaf x={36} y={10} rot={16} len={23} fill="#667C54" />
        <OliveLeaf x={6} y={42} rot={70} len={24} fill="#3F5234" />
        <RoseBlossom cx={20} cy={14} r={13} petal="#FFF8F4" center="#D99E4E" />
        <RoseBlossom cx={46} cy={12} r={11} petal="#F8D2CA" center="#CC736A" />
        <RoseBlossom cx={12} cy={42} r={11.5} petal="#F4C5BC" center="#B86259" />
      </g>

      {/* Bottom-left floral cluster */}
      <g transform="translate(10, 426) scale(1, -1)">
        <OliveLeaf x={14} y={20} rot={-26} len={25} fill="#4E6342" />
        <OliveLeaf x={38} y={10} rot={18} len={24} fill="#667C54" />
        <OliveLeaf x={6} y={40} rot={70} len={23} fill="#3F5234" />
        <RoseBlossom cx={22} cy={14} r={13.5} petal="#F9D5CE" center="#C96F66" />
        <RoseBlossom cx={50} cy={12} r={11} petal="#FFF7F2" center="#D99B4E" />
        <RoseBlossom cx={12} cy={44} r={11} petal="#F5C9C0" center="#C46B62" />
      </g>

      {/* Bottom-right floral cluster */}
      <g transform="translate(350, 426) scale(-1, -1)">
        <OliveLeaf x={14} y={22} rot={-30} len={26} fill="#4E6342" />
        <OliveLeaf x={38} y={10} rot={16} len={23} fill="#667C54" />
        <OliveLeaf x={6} y={44} rot={65} len={24} fill="#3F5234" />
        <RoseBlossom cx={20} cy={14} r={14} petal="#FFF8F4" center="#D99E4E" />
        <RoseBlossom cx={48} cy={12} r={11.5} petal="#F8D2CA" center="#CC736A" />
        <RoseBlossom cx={12} cy={42} r={11} petal="#F5C9C0" center="#C46B62" />
      </g>
    </svg>

    {/* Crisp inner white card */}
    <div
      className="relative z-10 bg-white px-6 py-10 text-center"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(110, 142, 198, 0.25), 0 4px 16px rgba(20, 28, 42, 0.08)',
      }}
    >
      {children}
    </div>
  </div>
);

/**
 * Pastel clouds watercolor wash behind "Nuestra Historia" (matches 00:17 / 00:33)
 */
export const CloudWatercolorBanner: React.FC = () => (
  <svg
    viewBox="0 0 400 180"
    preserveAspectRatio="xMidYMid slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cloudWash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FAF8F5" />
        <stop offset="35%" stopColor="#E6E1EB" />
        <stop offset="70%" stopColor="#F0E2E6" />
        <stop offset="100%" stopColor="#FAF8F5" />
      </linearGradient>
    </defs>
    <rect width="400" height="180" fill="url(#cloudWash)" />
    <ellipse cx="90" cy="86" rx="115" ry="44" fill="#FFFFFF" opacity="0.65" />
    <ellipse cx="295" cy="96" rx="125" ry="48" fill="#FFFFFF" opacity="0.6" />
    <ellipse cx="195" cy="70" rx="100" ry="38" fill="#D5DCE8" opacity="0.45" />
  </svg>
);

/**
 * Romantic garden fountain & cypress colonnade watercolor painting (matches 00:01-00:02 / 00:18)
 */
export const GardenFountainPainting: React.FC = () => (
  <svg
    viewBox="0 0 400 240"
    preserveAspectRatio="xMidYMid slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="fountainSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FAF8F5" />
        <stop offset="45%" stopColor="#EFE3DF" />
        <stop offset="100%" stopColor="#D7DFDA" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#fountainSky)" />

    {/* Distant cypress trees & stone wall */}
    <path d="M0,175 Q100,145 200,160 Q300,145 400,175 L400,240 L0,240 Z" fill="#465636" />
    {[24, 62, 108, 292, 338, 376].map((x, idx) => (
      <path
        key={x}
        d={`M${x - 14},170 Q${x},${72 + (idx % 2) * 16} ${x + 14},170 Z`}
        fill={idx % 2 === 0 ? '#2E3F29' : '#3C5035'}
      />
    ))}

    {/* Stone tiered fountain basin */}
    <ellipse cx="200" cy="186" rx="92" ry="26" fill="#C7B7A6" stroke="#9B8976" strokeWidth="1.5" />
    <ellipse cx="200" cy="184" rx="80" ry="20" fill="#7DA8C4" opacity="0.85" />
    <rect x="192" y="132" width="16" height="50" fill="#D7C9B8" />
    <ellipse cx="200" cy="136" rx="34" ry="10" fill="#E3D6C7" />
    <ellipse cx="200" cy="112" rx="18" ry="6" fill="#EDE3D7" />

    {/* Water fountain arcs */}
    <g stroke="#FFFFFF" strokeWidth="1.6" fill="none" opacity="0.8">
      <path d="M200,108 Q174,78 158,176" />
      <path d="M200,108 Q226,78 242,176" />
      <path d="M200,108 Q186,86 176,136" />
      <path d="M200,108 Q214,86 224,136" />
    </g>

    {/* Pink garden roses framing bottom foreground transitioning into deep olive green */}
    <path d="M0,210 Q120,192 200,212 Q280,192 400,210 L400,240 L0,240 Z" fill="#3D462B" />
    <RoseBlossom cx={38} cy={198} r={11} petal="#F8D1CA" center="#C76B62" />
    <RoseBlossom cx={72} cy={205} r={9.5} petal="#FFF4EE" center="#D99B4E" />
    <RoseBlossom cx={108} cy={196} r={10} petal="#F3BFC0" center="#B85B5E" />
    <RoseBlossom cx={292} cy={196} r={10.5} petal="#F8D1CA" center="#C76B62" />
    <RoseBlossom cx={328} cy={204} r={10} petal="#FFF4EE" center="#D99B4E" />
    <RoseBlossom cx={364} cy={198} r={11.5} petal="#F3BFC0" center="#B85B5E" />
  </svg>
);

/**
 * Ornate cream botanical line-art frame inside the deep olive-green "La Celebración" section (matches 00:03-00:04 / 00:35)
 */
export const BotanicalLineFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative mx-auto max-w-[350px] sm:max-w-[400px] px-7 py-12 text-center">
    {/* Double delicate cream botanical border SVG */}
    <svg
      viewBox="0 0 360 440"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <rect x="8" y="8" width="344" height="424" fill="none" stroke="rgba(244,239,230,0.45)" strokeWidth="1" />
      <rect x="15" y="15" width="330" height="410" fill="none" stroke="rgba(244,239,230,0.75)" strokeWidth="1.2" />
      {/* Corner botanical flourishes */}
      {[
        'translate(15, 15)',
        'translate(345, 15) scale(-1, 1)',
        'translate(15, 425) scale(1, -1)',
        'translate(345, 425) scale(-1, -1)',
      ].map((t, i) => (
        <g key={i} transform={t} stroke="#F4EFE6" strokeWidth="1.1" fill="none" opacity="0.85">
          <path d="M0,36 Q10,12 36,0" />
          <path d="M8,24 Q20,26 24,14 Q14,12 8,24 Z" fill="rgba(244,239,230,0.16)" />
          <path d="M22,8 Q24,20 14,22" />
          <circle cx="38" cy="4" r="2.2" fill="#F4EFE6" />
          <circle cx="4" cy="38" r="2.2" fill="#F4EFE6" />
        </g>
      ))}
    </svg>

    <div className="relative z-10">{children}</div>
  </div>
);

/**
 * Hand-painted Mallorcan stone estate exterior transitioning out of the olive-green block (matches 00:05 / 00:20 / 00:36)
 */
export const StoneEstatePainting: React.FC = () => (
  <svg
    viewBox="0 0 400 220"
    preserveAspectRatio="xMidYMid slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <rect width="400" height="220" fill="#3D462B" />
    {/* Soft cream/white horizon wash at bottom */}
    <path d="M0,155 Q120,138 240,152 Q330,162 400,148 L400,220 L0,220 Z" fill="#FAF8F5" />

    {/* Mediterranean hillside & stone manor */}
    <path d="M20,152 Q120,95 255,105 L365,155 L20,162 Z" fill="#63734E" opacity="0.85" />
    <g transform="translate(95, 76)">
      <rect x="0" y="24" width="120" height="52" fill="#DFC3AA" />
      <polygon points="-4,24 60,8 124,24" fill="#B96A4F" />
      <rect x="120" y="12" width="66" height="64" fill="#E8CEB6" />
      <polygon points="116,12 153,-2 190,12" fill="#C47458" />
      {/* Terracotta arched windows */}
      {[14, 38, 62, 86, 134, 160].map((x) => (
        <rect key={x} x={x} y="34" width="9" height="14" rx="3" fill="#4E3B33" />
      ))}
    </g>

    {/* Olive trees and cypresses */}
    <path d="M52,160 Q62,85 72,160 Z" fill="#2A3B27" />
    <path d="M312,158 Q322,78 332,158 Z" fill="#253623" />
    <circle cx="88" cy="142" r="24" fill="#5D7048" />
    <circle cx="290" cy="144" r="22" fill="#4F613D" />
    <RoseBlossom cx={116} cy={156} r={9} petal="#F7D2CB" center="#C86D64" />
    <RoseBlossom cx={268} cy={154} r={9} petal="#FFF4EE" center="#D99B4E" />
  </svg>
);

/**
 * Tiny delicate floral sprig for "El Gran Día" alternating timeline (matches 00:06 / 00:36)
 */
export const MiniFloralVignette: React.FC<{ variant?: 0 | 1 | 2 }> = ({ variant = 0 }) => (
  <svg viewBox="0 0 80 54" className="w-16 h-11 mx-auto" aria-hidden="true">
    <OliveLeaf x={26} y={32} rot={-35} len={20} fill="#5C6F4A" />
    <OliveLeaf x={48} y={32} rot={-145} len={20} fill="#6F8359" />
    <OliveLeaf x={36} y={38} rot={-90} len={18} fill="#4D5F3D" />
    {variant === 0 && (
      <>
        <RoseBlossom cx={34} cy={26} r={9.5} petal="#F7D1CA" center="#C96F66" />
        <RoseBlossom cx={48} cy={24} r={8} petal="#FFF6F0" center="#D99B4E" />
      </>
    )}
    {variant === 1 && (
      <>
        <RoseBlossom cx={40} cy={24} r={10} petal="#EED7D2" center="#B86B62" />
        <RoseBlossom cx={26} cy={28} r={7.5} petal="#FFF6F0" center="#D99B4E" />
      </>
    )}
    {variant === 2 && (
      <>
        <RoseBlossom cx={32} cy={22} r={8.5} petal="#FFF8F2" center="#D99B4E" />
        <RoseBlossom cx={47} cy={27} r={9.5} petal="#F4C7BE" center="#C5675F" />
      </>
    )}
  </svg>
);
