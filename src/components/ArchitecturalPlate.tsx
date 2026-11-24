import { useId, useState } from 'react';

export type PlateVariant =
  | 'makkah-dawn'
  | 'madinah-courtyard'
  | 'journey-horizon'
  | 'sanctuary-arch'
  | 'ihram-study'
  | 'sanctuary-suite'
  | 'courtyard-stone'
  | 'kaaba-axis'
  | 'safa-marwa'
  | 'jabal-nur'
  | 'arafat-plain'
  | 'nabawi-dome'
  | 'quba-light'
  | 'uhud-ridge'
  | 'qiblatayn-arch';

interface ArchitecturalPlateProps {
  variant: PlateVariant;
  verifiedImageUrl?: string;
  alt: string;
  caption?: string;
  className?: string;
  borderless?: boolean;
  assetSlotLabel?: string;
}

const PLATE_PALETTES: Record<
  PlateVariant,
  {
    bg: string;
    deep: string;
    accent: string;
    secondary: string;
    light: string;
    motif: 'arch' | 'dome' | 'horizon' | 'axis' | 'columns';
  }
> = {
  'makkah-dawn': {
    bg: '#0C0A08',
    deep: '#050403',
    accent: '#C9A461',
    secondary: '#2A1E15',
    light: '#F3ECE0',
    motif: 'axis',
  },
  'madinah-courtyard': {
    bg: '#111B15',
    deep: '#09100C',
    accent: '#D4BA87',
    secondary: '#1F3127',
    light: '#EFECE3',
    motif: 'dome',
  },
  'journey-horizon': {
    bg: '#15100C',
    deep: '#080605',
    accent: '#C4A060',
    secondary: '#332418',
    light: '#E3D3B8',
    motif: 'horizon',
  },
  'sanctuary-arch': {
    bg: '#110D0A',
    deep: '#060504',
    accent: '#C7A25E',
    secondary: '#2B1F16',
    light: '#F3ECE0',
    motif: 'arch',
  },
  'ihram-study': {
    bg: '#16120E',
    deep: '#090706',
    accent: '#D7C5A5',
    secondary: '#2D231A',
    light: '#F3ECE0',
    motif: 'columns',
  },
  'sanctuary-suite': {
    bg: '#17120E',
    deep: '#090705',
    accent: '#B8975A',
    secondary: '#30251C',
    light: '#F3ECE0',
    motif: 'columns',
  },
  'courtyard-stone': {
    bg: '#14110E',
    deep: '#080605',
    accent: '#CBB692',
    secondary: '#29211A',
    light: '#F3ECE0',
    motif: 'arch',
  },
  'kaaba-axis': {
    bg: '#0A0908',
    deep: '#040303',
    accent: '#C5A05D',
    secondary: '#221912',
    light: '#F3ECE0',
    motif: 'axis',
  },
  'safa-marwa': {
    bg: '#15110E',
    deep: '#090706',
    accent: '#D7C5A5',
    secondary: '#2C221A',
    light: '#F3ECE0',
    motif: 'columns',
  },
  'jabal-nur': {
    bg: '#110E0B',
    deep: '#070504',
    accent: '#B8975A',
    secondary: '#2D2117',
    light: '#D7C5A5',
    motif: 'horizon',
  },
  'arafat-plain': {
    bg: '#18130E',
    deep: '#0A0705',
    accent: '#C9AE7E',
    secondary: '#33271C',
    light: '#F3ECE0',
    motif: 'horizon',
  },
  'nabawi-dome': {
    bg: '#101B15',
    deep: '#080F0B',
    accent: '#C7A96D',
    secondary: '#1D3026',
    light: '#EFECE3',
    motif: 'dome',
  },
  'quba-light': {
    bg: '#16201A',
    deep: '#0B120E',
    accent: '#D7C5A5',
    secondary: '#25362C',
    light: '#F3ECE0',
    motif: 'dome',
  },
  'uhud-ridge': {
    bg: '#1B130F',
    deep: '#0C0806',
    accent: '#B8975A',
    secondary: '#37231B',
    light: '#D7C5A5',
    motif: 'horizon',
  },
  'qiblatayn-arch': {
    bg: '#131A16',
    deep: '#090E0B',
    accent: '#B8975A',
    secondary: '#233028',
    light: '#F3ECE0',
    motif: 'arch',
  },
};

export function ArchitecturalPlate({
  variant,
  verifiedImageUrl,
  alt,
  caption,
  className = '',
  borderless = false,
  assetSlotLabel,
}: ArchitecturalPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const uid = useId().replace(/:/g, '');
  const palette = PLATE_PALETTES[variant];

  if (verifiedImageUrl && !imgFailed) {
    return (
      <figure className={`relative overflow-hidden bg-[#0E0B09] ${className}`}>
        <img
          src={verifiedImageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/75 via-transparent to-[#0B0A09]/25"
        />
        {caption && (
          <figcaption className="absolute inset-x-0 bottom-0 px-6 py-5 text-xs tracking-[0.06em] text-[#F3ECE0]/85">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure
      className={`relative overflow-hidden ${
        borderless ? '' : 'border border-[#D7C5A5]/14'
      } ${className}`}
      style={{ backgroundColor: palette.bg }}
      aria-label={alt}
    >
      <svg
        viewBox="0 0 1200 780"
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full"
        role="img"
        aria-label={alt}
      >
        <defs>
          <radialGradient id={`glow-${uid}`} cx="62%" cy="24%" r="74%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.42" />
            <stop offset="36%" stopColor={palette.secondary} stopOpacity="0.58" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="1" />
          </radialGradient>
          <linearGradient id={`shaft-${uid}`} x1="0.82" y1="0" x2="0.18" y2="1">
            <stop offset="0%" stopColor={palette.light} stopOpacity="0.22" />
            <stop offset="48%" stopColor={palette.accent} stopOpacity="0.1" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.secondary} stopOpacity="0.06" />
            <stop offset="45%" stopColor={palette.bg} stopOpacity="0.72" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id={`stone-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.secondary} stopOpacity="0.95" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* Chiaroscuro atmospheric backdrop */}
        <rect width="1200" height="780" fill={`url(#glow-${uid})`} />

        {/* Diagonal volumetric dawn light shaft */}
        <polygon points="720,0 1120,0 560,780 180,780" fill={`url(#shaft-${uid})`} />
        <polygon points="860,0 1010,0 470,780 340,780" fill={`url(#shaft-${uid})`} opacity="0.65" />

        {/* Subtle architectural proportion axes */}
        <g stroke={palette.light} strokeOpacity="0.06" strokeWidth="1" fill="none">
          <line x1="96" y1="0" x2="96" y2="780" />
          <line x1="1104" y1="0" x2="1104" y2="780" />
          <line x1="0" y1="620" x2="1200" y2="620" />
        </g>

        {palette.motif === 'axis' && (
          <g>
            {/* Monumental perspective floor reflection rings */}
            <ellipse
              cx="600"
              cy="550"
              rx="510"
              ry="140"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.18"
              strokeWidth="1.2"
            />
            <ellipse
              cx="600"
              cy="550"
              rx="360"
              ry="96"
              fill="none"
              stroke={palette.light}
              strokeOpacity="0.12"
              strokeWidth="1"
            />
            <ellipse
              cx="600"
              cy="550"
              rx="220"
              ry="58"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.34"
              strokeWidth="1.2"
            />
            {/* Distant shaded arcade silhouette */}
            <path
              d="M60 400 L60 280 Q130 210 200 280 L200 400 M200 400 L200 280 Q270 210 340 280 L340 400 M860 400 L860 280 Q930 210 1000 280 L1000 400 M1000 400 L1000 280 Q1070 210 1140 280 L1140 400"
              fill={palette.deep}
              fillOpacity="0.45"
              stroke={palette.light}
              strokeOpacity="0.14"
              strokeWidth="1.2"
            />
            {/* Monumental cubic volume with grazing rim light */}
            <polygon points="500,255 600,225 700,255 700,505 600,535 500,505" fill="#090807" />
            <polygon points="600,225 700,255 700,505 600,535" fill="#14100C" opacity="0.92" />
            <polygon
              points="500,315 600,285 700,315 700,342 600,312 500,342"
              fill={palette.accent}
              fillOpacity="0.42"
            />
            <polyline
              points="500,255 600,225 700,255"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.7"
              strokeWidth="1.4"
            />
            <line
              x1="600"
              y1="225"
              x2="600"
              y2="535"
              stroke={palette.accent}
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          </g>
        )}

        {palette.motif === 'dome' && (
          <g>
            {/* Luminous morning halo */}
            <circle
              cx="600"
              cy="310"
              r="260"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.12"
              strokeWidth="1"
            />
            {/* Sculpted Green Dome massing */}
            <path
              d="M460 460 C460 285, 545 198, 600 164 C655 198, 740 285, 740 460 Z"
              fill="#193B2A"
              fillOpacity="0.88"
            />
            <path
              d="M600 164 C655 198, 740 285, 740 460 L600 460 Z"
              fill="#23543C"
              fillOpacity="0.52"
            />
            <path
              d="M460 460 C460 285, 545 198, 600 164 C655 198, 740 285, 740 460"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.58"
              strokeWidth="1.4"
            />
            <line x1="600" y1="122" x2="600" y2="164" stroke={palette.accent} strokeWidth="1.8" />
            <circle cx="600" cy="118" r="5" fill={palette.accent} />
            {/* Slender minarets with shadow depth */}
            <rect x="260" y="185" width="24" height="360" fill={`url(#stone-${uid})`} stroke={palette.light} strokeOpacity="0.16" />
            <rect x="916" y="185" width="24" height="360" fill={`url(#stone-${uid})`} stroke={palette.light} strokeOpacity="0.16" />
            {/* Lower arcade shadows */}
            <path
              d="M120 560 L120 465 Q195 415 270 465 L270 560 M270 560 L270 465 Q345 415 420 465 L420 560 M420 560 L420 465 Q495 415 570 465 L570 560 M630 560 L630 465 Q705 415 780 465 L780 560 M780 560 L780 465 Q855 415 930 465 L930 560 M930 560 L930 465 Q1005 415 1080 465 L1080 560"
              fill={palette.deep}
              fillOpacity="0.48"
              stroke={palette.light}
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
          </g>
        )}

        {palette.motif === 'arch' && (
          <g>
            {/* Deep recessed monumental portal colonnade */}
            <path
              d="M170 670 L170 330 Q385 78 600 78 Q815 78 1030 330 L1030 670"
              fill={palette.deep}
              fillOpacity="0.42"
              stroke={palette.accent}
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M270 670 L270 365 Q435 160 600 160 Q765 160 930 365 L930 670"
              fill={palette.secondary}
              fillOpacity="0.32"
              stroke={palette.light}
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <path
              d="M380 670 L380 405 Q490 250 600 250 Q710 250 820 405 L820 670"
              fill={palette.accent}
              fillOpacity="0.11"
              stroke={palette.accent}
              strokeOpacity="0.38"
              strokeWidth="1.1"
            />
            <line x1="600" y1="250" x2="600" y2="670" stroke={palette.accent} strokeOpacity="0.2" strokeDasharray="3 8" />
          </g>
        )}

        {palette.motif === 'horizon' && (
          <g>
            {/* Layered Hijaz desert ridge planes in chiaroscuro */}
            <path
              d="M0 510 L185 390 L370 435 L600 285 L810 410 L1010 335 L1200 450 L1200 780 L0 780 Z"
              fill={palette.secondary}
              fillOpacity="0.82"
            />
            <path
              d="M0 580 L260 475 L490 520 L740 410 L980 495 L1200 440 L1200 780 L0 780 Z"
              fill={palette.deep}
              fillOpacity="0.86"
            />
            <path
              d="M0 510 L185 390 L370 435 L600 285 L810 410 L1010 335 L1200 450"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.58"
              strokeWidth="1.4"
            />
            <circle cx="600" cy="195" r="76" fill={palette.accent} fillOpacity="0.14" />
            <circle cx="600" cy="195" r="76" fill="none" stroke={palette.accent} strokeOpacity="0.4" />
          </g>
        )}

        {palette.motif === 'columns' && (
          <g>
            {[170, 320, 470, 620, 770, 920, 1050].map((x, idx) => (
              <g key={x}>
                <rect
                  x={x - 16}
                  y="140"
                  width="32"
                  height="500"
                  fill={`url(#stone-${uid})`}
                  opacity={0.7 + idx * 0.04}
                />
                <line
                  x1={x + 16}
                  y1="140"
                  x2={x + 16}
                  y2="640"
                  stroke={palette.accent}
                  strokeOpacity={0.18 + idx * 0.05}
                  strokeWidth="1.2"
                />
              </g>
            ))}
            <line x1="110" y1="140" x2="1100" y2="140" stroke={palette.accent} strokeOpacity="0.35" />
          </g>
        )}

        {/* Foreground tonal floor vignette */}
        <rect y="500" width="1200" height="280" fill={`url(#floor-${uid})`} />
      </svg>

      {assetSlotLabel && (
        <span className="pointer-events-none absolute right-5 top-5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#D7C5A5]/50">
          {assetSlotLabel}
        </span>
      )}

      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/45 to-transparent px-6 py-5 text-xs tracking-[0.04em] text-[#D7C5A5]/85">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
