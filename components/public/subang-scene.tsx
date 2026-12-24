// Ilustrasi login: lanskap Subang. Tangkuban Parahu di kejauhan, kebun teh, sawah berundak,
// rumah kampung, sungai, dan nanas madu Subang di depan. SVG murni, tanpa file gambar.
const TEA_ROWS = Array.from({ length: 9 }, (_, i) => i)
const TERRACES = [
  { y: 452, c: "#5DB27F", w: "#BFE6C9" },
  { y: 488, c: "#4AA270", w: "#B2DFC0" },
  { y: 526, c: "#3B9363", w: "#A6D8B6" },
]

const BLADES = [[-68, 62], [-46, 78], [-24, 70], [24, 72], [46, 80], [68, 60]]
function Pineapple({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {BLADES.map(([r, l], i) => (
        <path key={i} transform={`rotate(${r} 0 34)`} d={`M-6 34 Q-5 ${34 - l * .6} 0 ${34 - l} Q5 ${34 - l * .6} 6 34Z`} fill={i % 2 ? "#3E9868" : "#2E8A5C"} />
      ))}
      <rect x="-3" y="-16" width="6" height="50" rx="3" fill="#2E8A5C" />
      <ellipse cx="0" cy="-40" rx="17" ry="25" fill="#F2B705" />
      <path d="M-14 -56 L14 -26 M-17 -42 L8 -17 M-10 -64 L17 -38 M14 -56 L-14 -26 M17 -42 L-8 -17 M10 -64 L-17 -38" stroke="#C98F00" strokeWidth="1.6" opacity=".8" />
      <path d="M0 -62 L-12 -92 L-3 -74 L0 -100 L3 -74 L12 -92Z" fill="#3E9868" />
      <path d="M-4 -64 L-20 -84 L-2 -70Z M4 -64 L20 -84 L2 -70Z" fill="#2E8A5C" />
    </g>
  )
}

function House({ x, y, s = 1, roof = "#E2553B" }: { x: number; y: number; s?: number; roof?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-18" y="-14" width="36" height="22" fill="#FFF8EC" />
      <rect x="-18" y="-14" width="10" height="22" fill="#EADFCB" />
      <path d="M-24 -12 L0 -32 L24 -12Z" fill={roof} />
      <path d="M-24 -12 L-14 -20 L-14 -12Z" fill="#B23E2A" opacity=".5" />
      <rect x="4" y="-6" width="7" height="7" fill="#7FBF8E" />
    </g>
  )
}



export function SubangScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrasi lanskap Subang: Gunung Tangkuban Parahu, kebun teh, sawah, dan nanas madu">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6FADF" />
          <stop offset=".55" stopColor="#DDF2E2" />
          <stop offset="1" stopColor="#C4E8D2" />
        </linearGradient>
        <radialGradient id="sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#FFF5C2" />
          <stop offset="1" stopColor="#FFF5C2" stopOpacity="0" />
        </radialGradient>
        <clipPath id="teaHill"><path d="M150 430 C210 350 330 330 440 352 C510 366 560 392 600 410 V520 H150Z" /></clipPath>
        <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9F8F1" />
          <stop offset="1" stopColor="#BFE7DF" />
        </linearGradient>
      </defs>

      <rect width="600" height="720" fill="url(#sky)" />
      <circle cx="470" cy="250" r="120" fill="url(#sun)" />
      <circle cx="470" cy="250" r="34" fill="#FFF0A8" opacity=".9" />
{/* Logo FKOS Watermark di Tengah Langit */}

      <g fill="#FFFFFF" opacity=".75">
        <ellipse cx="90" cy="96" rx="70" ry="20" />
        <ellipse cx="140" cy="82" rx="46" ry="22" />
        <ellipse cx="520" cy="128" rx="60" ry="14" />
      </g>
      <g fill="none" stroke="#3E7A60" strokeWidth="2" strokeLinecap="round" opacity=".6">
        <path d="M150 300 q7 -7 14 0 q7 -7 14 0" />
        <path d="M186 322 q5 -5 10 0 q5 -5 10 0" />
      </g>

      {/* Tangkuban Parahu: puncak memanjang seperti perahu terbalik */}
      <path d="M0 330 C70 318 120 296 170 266 C200 250 228 240 262 236 L400 234 C440 236 470 246 500 262 C540 284 570 300 600 306 V720 H0Z" fill="#BFE4D0" />
      <path d="M262 236 C300 230 360 229 400 234" stroke="#D7EFE1" strokeWidth="3" fill="none" />
      <path d="M0 372 C90 350 160 340 240 352 C320 364 380 340 460 336 C520 333 570 344 600 352 V720 H0Z" fill="#9DD5B6" />

      {/* Bukit kebun teh dengan barisan perdu */}
      <path d="M150 430 C210 350 330 330 440 352 C510 366 560 392 600 410 V720 H150Z" fill="#79C392" />
      <g clipPath="url(#teaHill)" fill="none" stroke="#5DAE7C" strokeWidth="5" strokeLinecap="round">
        {TEA_ROWS.map((i) => <path key={i} d={`M120 ${372 + i * 17} C260 ${330 + i * 17} 420 ${338 + i * 17} 620 ${396 + i * 17}`} />)}
      </g>

      {/* Pohon di lereng */}
      <g fill="#2E8A5C">
        <circle cx="70" cy="404" r="20" /><circle cx="96" cy="398" r="24" /><circle cx="124" cy="410" r="17" />
        <path d="M30 420 L46 372 L62 420Z" /><path d="M136 424 L150 384 L164 424Z" fill="#1F7A4D" />
      </g>
      <path d="M0 418 C60 404 120 410 180 426 L180 720 H0Z" fill="#6BBA88" />

      {/* Sawah berundak dengan pantulan air */}
      {TERRACES.map((t, i) => (
        <g key={i}>
          <path d={`M0 ${t.y} C140 ${t.y - 22} 300 ${t.y - 14} 420 ${t.y - 4} C500 ${t.y + 2} 560 ${t.y - 6} 600 ${t.y - 10} V720 H0Z`} fill={t.c} />
          <path d={`M20 ${t.y + 12} C150 ${t.y - 6} 300 ${t.y + 2} 410 ${t.y + 10}`} stroke={t.w} strokeWidth="2" fill="none" opacity=".75" />
        </g>
      ))}

      <House x={330} y={444} s={1.1} />
      <House x={392} y={452} s={.85} roof="#D9701A" />
      <House x={470} y={436} s={.7} />

      {/* Sungai berkelok ke depan */}
      <path d="M380 470 C420 500 360 520 330 548 C290 586 380 610 420 640 C450 664 430 700 410 720 L520 720 C520 690 540 664 500 632 C440 590 400 580 430 548 C460 516 470 492 400 468Z" fill="url(#river)" />

      {/* Latar depan */}
      <path d="M0 586 C80 560 170 566 250 590 C300 606 330 640 340 720 H0Z" fill="#17603F" />
      <path d="M600 610 C540 596 500 620 486 660 C480 680 480 700 482 720 H600Z" fill="#17603F" />
      <g fill="#0F4A31">
        <circle cx="300" cy="640" r="26" /><circle cx="330" cy="660" r="20" />
        <circle cx="560" cy="626" r="22" /><circle cx="586" cy="640" r="18" />
      </g>
      <Pineapple x={92} y={668} s={1.15} />
      <Pineapple x={196} y={690} s={.95} />
      <Pineapple x={548} y={700} s={.8} />
      <path d="M0 700 C120 688 240 694 360 720 H0Z" fill="#0E3B2A" />
    </svg>
  )
}