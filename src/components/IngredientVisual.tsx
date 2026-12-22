import { useState } from 'react';
import { MediaCrop } from '../types/burger';

interface IngredientVisualProps {
  media?: MediaCrop;
  fallbackArt?:
    | 'beef'
    | 'chicken'
    | 'double'
    | 'extra-beef'
    | 'extra-chicken'
    | 'caramel-onion'
    | 'mushroom'
    | 'mozzarella'
    | 'bacon'
    | 'gosht-special'
    | 'chili'
    | 'ranch';
  alt: string;
  className?: string;
}

function StudioArtwork({ art }: { art: NonNullable<IngredientVisualProps['fallbackArt']> }) {
  switch (art) {
    case 'chicken':
    case 'extra-chicken':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="chk-bg" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#2B2114" />
              <stop offset="100%" stopColor="#111111" />
            </radialGradient>
            <linearGradient id="chk-crust" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F0B556" />
              <stop offset="55%" stopColor="#C97F24" />
              <stop offset="100%" stopColor="#854B0D" />
            </linearGradient>
            <linearGradient id="chk-hi" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#chk-bg)" />
          <ellipse cx="160" cy="176" rx="115" ry="18" fill="#000000" opacity="0.65" />
          {/* Cast iron rim hint */}
          <ellipse cx="160" cy="158" rx="134" ry="30" fill="#18181B" stroke="#2D2D32" strokeWidth="2" />
          {/* Golden crispy chicken fillet */}
          <path
            d="M52 132 C46 98, 86 68, 152 68 C215 68, 266 90, 268 124 C270 154, 224 166, 158 166 C94 166, 56 154, 52 132 Z"
            fill="url(#chk-crust)"
          />
          <path
            d="M66 126 C64 102, 98 78, 154 78 C206 78, 248 96, 250 122 C250 138, 212 146, 156 146 C104 146, 68 140, 66 126 Z"
            fill="url(#chk-hi)"
            opacity="0.4"
          />
          {/* Crispy flaky crumbs */}
          <path d="M88 106 Q112 94 134 108 T182 104 T228 112" stroke="#78350F" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.55" />
          <path d="M98 128 Q128 116 156 126 T216 124" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
          <circle cx="110" cy="96" r="4" fill="#FCD34D" opacity="0.5" />
          <circle cx="168" cy="88" r="5" fill="#FDE68A" opacity="0.45" />
          <circle cx="204" cy="100" r="3.5" fill="#92400E" opacity="0.55" />
          <circle cx="140" cy="116" r="4" fill="#FBBF24" opacity="0.45" />
          <circle cx="186" cy="132" r="3" fill="#78350F" opacity="0.5" />
          <circle cx="122" cy="138" r="2.8" fill="#FCD34D" opacity="0.45" />
          {/* Fresh herb flecks */}
          <ellipse cx="148" cy="94" rx="4" ry="2" fill="#3F6212" transform="rotate(-18 148 94)" />
          <ellipse cx="192" cy="116" rx="4.5" ry="2" fill="#3F6212" transform="rotate(22 192 116)" />
          <ellipse cx="102" cy="120" rx="3.5" ry="1.8" fill="#4D7C0F" transform="rotate(-12 102 120)" />
          {art === 'extra-chicken' && (
            <path
              d="M78 86 C76 62, 114 42, 168 42 C218 42, 250 60, 252 84"
              fill="none"
              stroke="#FACC15"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              opacity="0.7"
            />
          )}
        </svg>
      );

    case 'mozzarella':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="moz-bg" cx="50%" cy="48%" r="65%">
              <stop offset="0%" stopColor="#26231C" />
              <stop offset="100%" stopColor="#111111" />
            </radialGradient>
            <linearGradient id="moz-slice" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF5E6" />
              <stop offset="65%" stopColor="#E6D7B8" />
              <stop offset="100%" stopColor="#C4A977" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#moz-bg)" />
          <ellipse cx="160" cy="166" rx="112" ry="20" fill="#000" opacity="0.55" />
          {/* Three layered smoked mozzarella medallions */}
          <ellipse cx="118" cy="122" rx="64" ry="38" fill="#9E8255" />
          <ellipse cx="118" cy="116" rx="62" ry="36" fill="url(#moz-slice)" />
          <ellipse cx="164" cy="112" rx="66" ry="39" fill="#9C8054" />
          <ellipse cx="164" cy="106" rx="64" ry="37" fill="url(#moz-slice)" />
          <ellipse cx="206" cy="128" rx="60" ry="35" fill="#9E8255" />
          <ellipse cx="206" cy="122" rx="58" ry="33" fill="url(#moz-slice)" />
          {/* Smoked rim highlights */}
          <path d="M108 110 Q164 80 218 116" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.45" />
          <ellipse cx="164" cy="104" rx="48" ry="22" fill="#FFFDF7" opacity="0.28" />
        </svg>
      );

    case 'caramel-onion':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="co-bg" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#261910" />
              <stop offset="100%" stopColor="#101010" />
            </radialGradient>
            <linearGradient id="co-strand" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5C280B" />
              <stop offset="45%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#451A03" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#co-bg)" />
          <ellipse cx="160" cy="170" rx="108" ry="18" fill="#000" opacity="0.6" />
          <path d="M68 134 C96 86, 152 146, 206 96 C234 74, 258 122, 248 142" stroke="url(#co-strand)" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M62 118 C108 72, 146 128, 198 84 C226 62, 246 92, 256 116" stroke="#92400E" strokeWidth="13" strokeLinecap="round" fill="none" />
          <path d="M84 146 C122 108, 168 158, 224 114" stroke="#D97706" strokeWidth="11" strokeLinecap="round" fill="none" />
          <path d="M88 102 C126 128, 164 68, 220 128" stroke="#78350F" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M104 128 C134 102, 166 130, 204 106" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" />
          <path d="M118 92 C148 76, 174 96, 196 86" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45" />
        </svg>
      );

    case 'mushroom':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="ms-bg" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#241E1A" />
              <stop offset="100%" stopColor="#101010" />
            </radialGradient>
            <linearGradient id="ms-cap" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9C7A5B" />
              <stop offset="100%" stopColor="#4A3525" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#ms-bg)" />
          <ellipse cx="160" cy="170" rx="112" ry="18" fill="#000" opacity="0.6" />
          {[
            { x: 96, y: 118, r: -16 },
            { x: 162, y: 100, r: 6 },
            { x: 222, y: 124, r: 20 },
          ].map((m, i) => (
            <g key={i} transform={`translate(${m.x},${m.y}) rotate(${m.r})`}>
              <rect x="-15" y="4" width="30" height="42" rx="10" fill="#BFA891" />
              <path d="M-50 8 C-50 -36, 50 -36, 50 8 C50 20, -50 20, -50 8 Z" fill="url(#ms-cap)" />
              <path d="M-32 -8 C-14 -16, 14 -16, 32 -8" stroke="#3B2416" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
              <path d="M-24 2 C-10 -2, 10 -2, 24 2" stroke="#D6C2AC" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
            </g>
          ))}
        </svg>
      );

    case 'bacon':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="bc-bg" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#2B1512" />
              <stop offset="100%" stopColor="#101010" />
            </radialGradient>
            <linearGradient id="bc-meat" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5C1814" />
              <stop offset="50%" stopColor="#992A22" />
              <stop offset="100%" stopColor="#4A1210" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#bc-bg)" />
          <ellipse cx="160" cy="172" rx="116" ry="18" fill="#000" opacity="0.6" />
          {[0, 38, 76].map((dy, idx) => (
            <g key={idx} transform={`translate(0, ${dy - 6}) rotate(${idx === 1 ? -3 : idx === 2 ? 4 : -6} 160 85)`}>
              <path
                d="M44 76 C84 52, 128 96, 174 72 C214 52, 250 86, 276 70 L276 96 C250 112, 214 78, 174 98 C128 122, 84 78, 44 102 Z"
                fill="url(#bc-meat)"
              />
              <path
                d="M48 87 C86 65, 130 107, 174 84 C214 64, 248 96, 272 82"
                stroke="#F0C7B4"
                strokeWidth="5"
                fill="none"
                opacity="0.62"
              />
            </g>
          ))}
        </svg>
      );

    case 'gosht-special':
    case 'chili':
    case 'ranch': {
      const palette =
        art === 'gosht-special'
          ? { bg: '#2B1F10', main: '#D97706', swirl: '#FBBF24', rim: '#FDE68A', speck: '#7C2D12' }
          : art === 'chili'
            ? { bg: '#2B1010', main: '#B91C1C', swirl: '#EF4444', rim: '#FDBA74', speck: '#450A0A' }
            : { bg: '#1D221D', main: '#DCE3D5', swirl: '#F7FAF5', rim: '#FFFFFF', speck: '#365314' };
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id={`sc-bg-${art}`} cx="50%" cy="46%" r="65%">
              <stop offset="0%" stopColor={palette.bg} />
              <stop offset="100%" stopColor="#0E0E0F" />
            </radialGradient>
            <radialGradient id={`sc-fill-${art}`} cx="38%" cy="35%" r="68%">
              <stop offset="0%" stopColor={palette.rim} stopOpacity="0.95" />
              <stop offset="32%" stopColor={palette.swirl} />
              <stop offset="100%" stopColor={palette.main} />
            </radialGradient>
          </defs>
          <rect width="320" height="220" fill={`url(#sc-bg-${art})`} />
          <ellipse cx="160" cy="176" rx="92" ry="18" fill="#000" opacity="0.72" />
          {/* Matte black ceramic dipping bowl */}
          <path d="M84 108 L92 154 C96 172, 224 172, 228 154 L236 108 Z" fill="#17171A" stroke="#2C2C32" strokeWidth="1.5" />
          <ellipse cx="160" cy="108" rx="76" ry="30" fill="#232327" stroke="#36363D" strokeWidth="1.5" />
          <ellipse cx="160" cy="108" rx="66" ry="24" fill={`url(#sc-fill-${art})`} />
          <path d="M122 108 C134 94, 178 92, 194 108 C180 120, 140 120, 134 106 C146 98, 168 100, 172 108" stroke={palette.rim} strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.7" />
          {/* Herbs / spice flecks */}
          <circle cx="132" cy="104" r="2.2" fill={palette.speck} opacity="0.75" />
          <circle cx="164" cy="116" r="2" fill={palette.speck} opacity="0.7" />
          <circle cx="186" cy="102" r="2.5" fill={palette.speck} opacity="0.75" />
          <circle cx="148" cy="96" r="1.8" fill={palette.speck} opacity="0.65" />
        </svg>
      );
    }

    default:
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#1A1A1A] text-sm font-medium text-zinc-400">
          GÖSHT
        </div>
      );
  }
}

export function IngredientVisual({
  media,
  fallbackArt,
  alt,
  className = '',
}: IngredientVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (media && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#111111] ${className}`}>
        <img
          src={media.src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          style={{
            objectPosition: media.position,
            transform: media.scale ? `scale(${media.scale})` : undefined,
            transformOrigin: media.position,
            filter: media.filter,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#111111] ${className}`}>
      <StudioArtwork art={fallbackArt || 'chicken'} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
    </div>
  );
}
