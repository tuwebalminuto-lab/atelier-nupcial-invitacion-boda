import React from 'react';

interface BlossomClusterProps {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
}

const Blossom: React.FC<{ cx: number; cy: number; r?: number; rot?: number }> = ({
  cx,
  cy,
  r = 11,
  rot = 0,
}) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
    {[0, 72, 144, 216, 288].map((deg) => (
      <ellipse
        key={deg}
        cx={0}
        cy={-r * 0.62}
        rx={r * 0.46}
        ry={r * 0.64}
        fill="#FFFDF9"
        stroke="#DFC9BC"
        strokeWidth="0.6"
        transform={`rotate(${deg})`}
      />
    ))}
    <circle cx={0} cy={0} r={r * 0.28} fill="#D89E3C" />
    <circle cx={-1.2} cy={-1} r={r * 0.12} fill="#F2C96B" />
  </g>
);

const Leaf: React.FC<{ x: number; y: number; rot: number; len?: number; color?: string }> = ({
  x,
  y,
  rot,
  len = 24,
  color = '#4E6342',
}) => (
  <path
    d={`M0,0 Q${len * 0.45},-${len * 0.28} ${len},0 Q${len * 0.45},${len * 0.28} 0,0 Z`}
    fill={color}
    transform={`translate(${x}, ${y}) rotate(${rot})`}
  />
);

const BlossomBranchCorner: React.FC<BlossomClusterProps> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    <path
      d="M-10,-8 Q45,22 105,68 M22,12 Q55,-4 92,8 M45,32 Q32,70 55,95"
      fill="none"
      stroke="#5C4D40"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <Leaf x={14} y={6} rot={-22} len={28} color="#4A5D3E" />
    <Leaf x={26} y={18} rot={38} len={25} color="#647953" />
    <Leaf x={48} y={14} rot={-12} len={26} color="#536846" />
    <Leaf x={64} y={38} rot={52} len={24} color="#445738" />
    <Leaf x={82} y={44} rot={18} len={27} color="#677D55" />
    <Leaf x={42} y={56} rot={80} len={23} color="#4E6342" />
    <Leaf x={92} y={62} rot={42} len={22} color="#576C4A" />
    <Leaf x={5} y={32} rot={65} len={25} color="#415236" />

    <Blossom cx={28} cy={14} r={10} rot={12} />
    <Blossom cx={58} cy={22} r={11.5} rot={45} />
    <Blossom cx={46} cy={46} r={9.5} rot={-20} />
    <Blossom cx={84} cy={52} r={10.5} rot={25} />
    <Blossom cx={18} cy={44} r={8.5} rot={70} />
    <Blossom cx={66} cy={74} r={9} rot={15} />
  </g>
);

export const CoastalVillageIllustration: React.FC = () => (
  <svg
    viewBox="0 0 400 700"
    preserveAspectRatio="xMidYMid slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="coastSky" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#F6ECF0" />
        <stop offset="45%" stopColor="#E6D5DC" />
        <stop offset="100%" stopColor="#CFD8E4" />
      </linearGradient>
      <linearGradient id="medSea" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2673C9" />
        <stop offset="50%" stopColor="#175199" />
        <stop offset="100%" stopColor="#0D3267" />
      </linearGradient>
      <linearGradient id="cliffLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D7A77F" />
        <stop offset="60%" stopColor="#A67452" />
        <stop offset="100%" stopColor="#6D4F3E" />
      </linearGradient>
      <filter id="painterly" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>

    {/* Soft coastal sky */}
    <rect width="400" height="700" fill="url(#coastSky)" />

    <g filter="url(#painterly)">
      {/* Distant misty mountain peaks */}
      <path d="M-20,350 L75,260 L165,295 L255,215 L350,275 L420,245 L420,460 L-20,460 Z" fill="#8A9BB2" opacity="0.72" />
      <path d="M-20,375 L95,295 L195,330 L285,265 L420,320 L420,480 L-20,480 Z" fill="#5D718C" opacity="0.78" />

      {/* Deep Mediterranean sea on the right */}
      <path d="M165,365 Q280,350 420,340 L420,710 L140,710 Z" fill="url(#medSea)" />

      {/* Shimmering sun ripples on water */}
      <g stroke="#92C5F7" strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
        <line x1="255" y1="398" x2="310" y2="398" />
        <line x1="295" y1="426" x2="365" y2="426" />
        <line x1="270" y1="462" x2="340" y2="462" />
        <line x1="315" y1="504" x2="388" y2="504" />
        <line x1="265" y1="548" x2="352" y2="548" />
        <line x1="300" y1="595" x2="380" y2="595" />
      </g>
      <g stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.45">
        <line x1="318" y1="442" x2="355" y2="442" />
        <line x1="286" y1="486" x2="322" y2="486" />
        <line x1="335" y1="530" x2="375" y2="530" />
        <line x1="285" y1="572" x2="330" y2="572" />
      </g>

      {/* Sunlit rocky headland plunging into the sea */}
      <path d="M210,335 L295,290 L375,328 L410,370 L325,400 L240,395 Z" fill="url(#cliffLight)" />
      <path d="M285,355 L350,368 L365,392 L310,410 Z" fill="#465C3C" opacity="0.85" />

      {/* Coastal green hillside behind village */}
      <path d="M-20,330 Q110,315 245,380 L300,480 L355,680 L-20,710 Z" fill="#4E6142" />
      <path d="M-20,380 Q95,385 215,445 L285,575 L315,710 L-20,710 Z" fill="#3B4D32" />

      {/* Tiny white sailboats on the sea */}
      <g transform="translate(328, 424)">
        <path d="M0,0 L4,-13 L8,0 Z" fill="#FFFDF8" />
        <path d="M-2,1 L10,1 L8,4 L0,4 Z" fill="#D5D2CC" />
      </g>
      <g transform="translate(332, 514) scale(1.15)">
        <path d="M0,0 L5,-15 L10,0 Z" fill="#FFFDF8" />
        <path d="M-2,1 L12,1 L9,4 L0,4 Z" fill="#D5D2CC" />
      </g>

      {/* Hillside Mediterranean Village Houses */}
      {/* Upper Church Bell Tower */}
      <g transform="translate(95, 336)">
        <rect x="0" y="14" width="24" height="44" fill="#E6B99B" />
        <polygon points="0,14 12,0 24,14" fill="#BA5E44" />
        <path d="M8,22 Q12,17 16,22 L16,32 L8,32 Z" fill="#42322D" />
        <rect x="24" y="28" width="28" height="30" fill="#F2D7C6" />
        <polygon points="22,28 38,18 54,28" fill="#C7694E" />
      </g>

      {/* Upper Terrace Houses */}
      <g transform="translate(26, 376)">
        <rect x="0" y="12" width="42" height="36" fill="#F2D3C2" />
        <polygon points="-2,12 21,0 44,12" fill="#C4684D" />
        <rect x="8" y="20" width="7" height="11" fill="#4A3832" />
        <rect x="24" y="20" width="7" height="11" fill="#4A3832" />
      </g>

      <g transform="translate(150, 384)">
        <rect x="0" y="14" width="48" height="38" fill="#EBBFA8" />
        <polygon points="-2,14 24,2 50,14" fill="#B95C42" />
        <rect x="10" y="24" width="7" height="10" fill="#44322D" />
        <rect x="28" y="24" width="7" height="10" fill="#44322D" />
      </g>

      {/* Mid-slope pastel terracotta villas */}
      <g transform="translate(55, 434)">
        <rect x="0" y="14" width="54" height="44" fill="#F5E1D5" />
        <polygon points="-3,14 27,0 57,14" fill="#CC6E52" />
        <rect x="10" y="24" width="8" height="13" fill="#473631" />
        <rect x="30" y="24" width="8" height="13" fill="#473631" />
      </g>

      <g transform="translate(132, 444)">
        <rect x="0" y="16" width="60" height="46" fill="#E6AE93" />
        <polygon points="-3,16 30,2 63,16" fill="#B4573E" />
        <rect x="12" y="28" width="8" height="12" fill="#473631" />
        <rect x="34" y="28" width="8" height="12" fill="#473631" />
      </g>

      <g transform="translate(212, 468)">
        <rect x="0" y="12" width="42" height="36" fill="#F4DACB" />
        <polygon points="-2,12 21,1 44,12" fill="#C4664B" />
        <rect x="14" y="22" width="7" height="11" fill="#473631" />
      </g>

      {/* Lower cliffside villas */}
      <g transform="translate(30, 510)">
        <rect x="0" y="16" width="64" height="52" fill="#E8BA9F" />
        <polygon points="-3,16 32,0 67,16" fill="#C86A4F" />
        <rect x="14" y="30" width="9" height="14" fill="#42322D" />
        <rect x="38" y="30" width="9" height="14" fill="#42322D" />
      </g>

      <g transform="translate(115, 535)">
        <rect x="0" y="18" width="72" height="56" fill="#F5DED2" />
        <polygon points="-4,18 36,2 76,18" fill="#B85C42" />
        <rect x="14" y="32" width="9" height="14" fill="#42322D" />
        <rect x="34" y="32" width="9" height="14" fill="#42322D" />
        <rect x="52" y="32" width="9" height="14" fill="#42322D" />
      </g>

      <g transform="translate(170, 590)">
        <rect x="0" y="16" width="64" height="54" fill="#E4AF95" />
        <polygon points="-3,16 32,1 67,16" fill="#CA6D51" />
        <rect x="15" y="30" width="9" height="15" fill="#42322D" />
        <rect x="38" y="30" width="9" height="15" fill="#42322D" />
      </g>

      {/* Dark Mediterranean Cypresses */}
      <path d="M18,465 Q26,395 32,465 Z" fill="#23372A" />
      <path d="M188,520 Q196,435 204,520 Z" fill="#1F3226" />
      <path d="M214,550 Q222,472 230,550 Z" fill="#263B2D" />
      <path d="M242,588 Q250,510 258,588 Z" fill="#1E3125" />

      {/* Bougainvillea floral bursts */}
      <circle cx="48" cy="422" r="14" fill="#C95978" opacity="0.88" />
      <circle cx="60" cy="432" r="10" fill="#DF7894" opacity="0.88" />
      <circle cx="116" cy="472" r="13" fill="#B84B69" opacity="0.85" />
      <circle cx="24" cy="548" r="15" fill="#C95978" opacity="0.9" />
    </g>

    {/* Foreground blooming white citrus blossoms along bottom-left & bottom edge */}
    <g>
      <path d="M-20,695 Q95,620 285,695 L285,710 L-20,710 Z" fill="#2E3F27" opacity="0.92" />
      <BlossomBranchCorner x={8} y={532} scale={1.15} rotate={18} />
      <BlossomBranchCorner x={65} y={608} scale={1.25} rotate={-8} />
      <BlossomBranchCorner x={168} y={625} scale={1.1} rotate={6} />
      <Blossom cx={125} cy={655} r={13} rot={18} />
      <Blossom cx={175} cy={642} r={14} rot={-12} />
      <Blossom cx={225} cy={665} r={11} rot={30} />
      <Blossom cx={55} cy={662} r={12.5} rot={5} />
    </g>
  </svg>
);

export const FlapUpperHeader: React.FC = () => (
  <svg
    viewBox="0 0 400 140"
    preserveAspectRatio="xMidYMin slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cottonHeader" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#F9F6F2" />
        <stop offset="55%" stopColor="#F3EFEA" />
        <stop offset="100%" stopColor="#EBE5DF" />
      </linearGradient>
    </defs>
    <rect width="400" height="140" fill="url(#cottonHeader)" />
    {/* Subtle distant birds on top-right */}
    <g stroke="#5D5852" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.65">
      <path d="M318,74 Q323,69 327,74 Q332,69 336,74" />
      <path d="M338,85 Q341,81 344,85 Q348,81 351,85" />
    </g>
    <BlossomBranchCorner x={-6} y={24} scale={1.18} rotate={14} />
  </svg>
);

export const FlapOuterPaper: React.FC = () => (
  <svg
    viewBox="0 0 400 180"
    preserveAspectRatio="xMidYMin slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cottonPaper" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#F9F6F2" />
        <stop offset="55%" stopColor="#F3EFEA" />
        <stop offset="100%" stopColor="#EBE5DF" />
      </linearGradient>
    </defs>
    <rect width="400" height="180" fill="url(#cottonPaper)" />
    {/* Continuation of upper-left blossom branch across the flap */}
    <BlossomBranchCorner x={35} y={-28} scale={0.98} rotate={24} />
  </svg>
);

export const FlapInnerLiner: React.FC = () => (
  <svg
    viewBox="0 0 400 200"
    preserveAspectRatio="xMidYMax slice"
    className="w-full h-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="linerSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F8F5F2" />
        <stop offset="55%" stopColor="#EAE1E5" />
        <stop offset="100%" stopColor="#C9D4E2" />
      </linearGradient>
    </defs>
    <rect width="400" height="200" fill="url(#linerSky)" />
    {/* Soft mountain peaks lining the inside of the open flap */}
    <path d="M-10,200 L85,105 L175,135 L265,80 L355,120 L410,100 L410,200 Z" fill="#8C9FB7" opacity="0.72" />
    <path d="M-10,200 L110,135 L215,160 L315,110 L410,145 L410,200 Z" fill="#5D728D" opacity="0.78" />
    <BlossomBranchCorner x={14} y={56} scale={1.0} rotate={12} />
  </svg>
);

export const FrayedSilkRibbon: React.FC<{ untying?: boolean }> = ({ untying = false }) => (
  <div
    className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
    aria-hidden="true"
  >
    {/* Continuous vertical frayed silk band */}
    <div
      className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[54px] sm:w-[62px] transition-opacity duration-400"
      style={{
        opacity: untying ? 0 : 1,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        background:
          'linear-gradient(90deg, rgba(255,255,255,0.22) 0%, rgba(253,251,249,0.88) 12%, rgba(246,243,240,0.92) 50%, rgba(253,251,249,0.86) 88%, rgba(255,255,255,0.18) 100%)',
        boxShadow: '0 0 18px rgba(25,20,18,0.12)',
        borderLeft: '1px dashed rgba(255,255,255,0.75)',
        borderRight: '1px dashed rgba(255,255,255,0.75)',
      }}
    />

    {/* Sculpted tied silk bow untying softly */}
    <svg
      viewBox="0 0 260 170"
      className="relative w-[220px] sm:w-[250px] h-auto drop-shadow-[0_10px_18px_rgba(20,16,14,0.24)] transition-all duration-400"
      style={{
        marginTop: '-12%',
        transform: untying ? 'scale(0.88)' : 'scale(1)',
        opacity: untying ? 0 : 1,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <defs>
        <linearGradient id="silkLoop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="52%" stopColor="#EFECE8" stopOpacity="0.93" />
          <stop offset="100%" stopColor="#DDD7D0" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="silkShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6E0DA" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <path
        d="M122,74 Q94,104 62,144 L94,158 Q114,116 128,82 Z"
        fill="url(#silkLoop)"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.2"
        strokeDasharray="2 1.5"
      />
      <path
        d="M138,74 Q166,104 198,144 L166,158 Q146,116 132,82 Z"
        fill="url(#silkLoop)"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.2"
        strokeDasharray="2 1.5"
      />

      <path
        d="M122,68 C84,42 36,42 28,68 C22,88 54,104 120,76 Z"
        fill="url(#silkLoop)"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.2"
        strokeDasharray="2 1.5"
      />
      <path
        d="M116,71 C86,58 55,60 48,72"
        fill="none"
        stroke="rgba(180,170,160,0.35)"
        strokeWidth="2"
      />

      <path
        d="M138,68 C176,42 224,42 232,68 C238,88 206,104 140,76 Z"
        fill="url(#silkLoop)"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.2"
        strokeDasharray="2 1.5"
      />
      <path
        d="M144,71 C174,58 205,60 212,72"
        fill="none"
        stroke="rgba(180,170,160,0.35)"
        strokeWidth="2"
      />

      <rect
        x="114"
        y="57"
        width="32"
        height="28"
        rx="11"
        fill="url(#silkShade)"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="1.2"
      />
      <path d="M120,64 Q130,68 140,64" fill="none" stroke="rgba(165,155,145,0.38)" strokeWidth="1.4" />
    </svg>
  </div>
);
