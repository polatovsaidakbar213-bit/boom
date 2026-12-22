import { useMemo } from 'react';
import {
  BREAD_OPTIONS,
  EXTRA_MEAT_OPTIONS,
  MEAT_OPTIONS,
  SAUCE_OPTIONS,
  TOPPING_OPTIONS,
} from '../data/burgerData';
import { BurgerSelection } from '../types/burger';

interface BurgerVisualizerProps {
  selection: BurgerSelection;
  exploded?: boolean;
  size?: 'compact' | 'hero';
}

interface RenderLayer {
  id: string;
  label: string;
  height: number;
  render: () => React.ReactNode;
}

export function BurgerVisualizer({
  selection,
  exploded = false,
  size = 'compact',
}: BurgerVisualizerProps) {
  const layers = useMemo<RenderLayer[]>(() => {
    const bread = BREAD_OPTIONS.find((b) => b.id === selection.breadId) ?? BREAD_OPTIONS[0];
    const meat = MEAT_OPTIONS.find((m) => m.id === selection.meatId) ?? MEAT_OPTIONS[0];
    const selectedSauces = selection.sauceIds
      .map((id) => SAUCE_OPTIONS.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

    const stack: RenderLayer[] = [];

    // Bottom Bun
    stack.push({
      id: `bottom-bun-${bread.id}`,
      label: bread.name,
      height: 26,
      render: () => (
        <svg viewBox="0 0 280 34" className="w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]">
          <defs>
            <linearGradient id={`bb-${bread.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={bread.crustHighlight} />
              <stop offset="35%" stopColor={bread.topColor} />
              <stop offset="100%" stopColor={bread.bottomColor} />
            </linearGradient>
          </defs>
          <path
            d="M22 6 C22 2, 258 2, 258 6 L254 22 C252 30, 226 32, 140 32 C54 32, 28 30, 26 22 Z"
            fill={`url(#bb-${bread.id})`}
          />
          <rect x="26" y="4" width="228" height="4" rx="2" fill={bread.crustHighlight} opacity="0.55" />
        </svg>
      ),
    });

    // Bottom Sauce (first sauce)
    if (selectedSauces.length > 0) {
      const s = selectedSauces[0];
      stack.push({
        id: `sauce-base-${s.id}`,
        label: s.name,
        height: 11,
        render: () => (
          <svg viewBox="0 0 280 18" className="w-full">
            <path
              d="M26 7 Q60 14, 92 7 T156 8 T220 7 T254 8 L252 12 Q226 17, 200 11 Q174 16, 144 12 Q112 18, 84 11 Q56 15, 28 11 Z"
              fill={s.color}
            />
            <path d="M40 7 Q90 12, 148 7 T240 8" stroke={s.highlightColor} strokeWidth="1.6" fill="none" opacity="0.55" />
          </svg>
        ),
      });
    }

    // Lettuce
    const lettuceQty = selection.toppings.lettuce || 0;
    for (let i = 0; i < lettuceQty; i++) {
      stack.push({
        id: `lettuce-${i}`,
        label: 'Aysberg salati',
        height: 16,
        render: () => (
          <svg viewBox="0 0 280 26" className="w-full">
            <path
              d="M12 14 Q28 4, 46 13 T80 10 T116 14 T152 8 T188 13 T224 10 T258 14 L268 18 Q242 26, 214 19 T164 23 T112 19 T62 23 T14 18 Z"
              fill="#3F9B2F"
            />
            <path
              d="M20 13 Q44 6, 70 12 T124 9 T178 12 T232 9 T260 14"
              stroke="#86EFAC"
              strokeWidth="2.5"
              fill="none"
              opacity="0.65"
            />
          </svg>
        ),
      });
    }

    // Tomato
    const tomatoQty = selection.toppings.tomato || 0;
    for (let i = 0; i < tomatoQty; i++) {
      stack.push({
        id: `tomato-${i}`,
        label: 'Pomidor',
        height: 13,
        render: () => (
          <svg viewBox="0 0 280 20" className="w-full">
            <rect x="24" y="4" width="114" height="12" rx="6" fill="#DC2626" />
            <rect x="30" y="5" width="102" height="5" rx="2.5" fill="#F87171" opacity="0.55" />
            <rect x="142" y="4" width="114" height="12" rx="6" fill="#C81E1E" />
            <rect x="148" y="5" width="102" height="5" rx="2.5" fill="#FB7185" opacity="0.5" />
            <circle cx="58" cy="11" r="1.4" fill="#FEF08A" opacity="0.7" />
            <circle cx="96" cy="11" r="1.4" fill="#FEF08A" opacity="0.7" />
            <circle cx="176" cy="11" r="1.4" fill="#FEF08A" opacity="0.7" />
            <circle cx="218" cy="11" r="1.4" fill="#FEF08A" opacity="0.7" />
          </svg>
        ),
      });
    }

    // Pickles
    const pickleQty = selection.toppings.pickle || 0;
    for (let i = 0; i < pickleQty; i++) {
      stack.push({
        id: `pickle-${i}`,
        label: 'Tuzlangan bodring',
        height: 11,
        render: () => (
          <svg viewBox="0 0 280 18" className="w-full">
            {[36, 102, 168].map((x, idx) => (
              <g key={idx}>
                <rect x={x} y="4" width="76" height="10" rx="5" fill="#4D7C0F" />
                <rect x={x + 5} y="5" width="66" height="4" rx="2" fill="#A3E635" opacity="0.55" />
                <line x1={x + 16} y1="4" x2={x + 16} y2="14" stroke="#365314" strokeWidth="1.5" opacity="0.45" />
                <line x1={x + 38} y1="4" x2={x + 38} y2="14" stroke="#365314" strokeWidth="1.5" opacity="0.45" />
                <line x1={x + 60} y1="4" x2={x + 60} y2="14" stroke="#365314" strokeWidth="1.5" opacity="0.45" />
              </g>
            ))}
          </svg>
        ),
      });
    }

    // Helper to render a meat patty
    const pushPatty = (id: string, label: string, protein: 'beef' | 'chicken') => {
      stack.push({
        id,
        label,
        height: protein === 'beef' ? 24 : 22,
        render: () =>
          protein === 'beef' ? (
            <svg viewBox="0 0 280 34" className="w-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]">
              <defs>
                <linearGradient id={`bf-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#6B3720" />
                  <stop offset="48%" stopColor="#3E1E11" />
                  <stop offset="100%" stopColor="#241009" />
                </linearGradient>
              </defs>
              <path
                d="M16 14 C16 6, 36 4, 140 4 C244 4, 264 6, 264 14 C266 24, 248 30, 140 30 C32 30, 14 24, 16 14 Z"
                fill={`url(#bf-${id})`}
              />
              {/* Charred sear lines */}
              <path d="M40 16 L62 12 M92 18 L118 12 M152 17 L180 12 M212 16 L236 12" stroke="#140804" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
              {/* Juicy top edge gloss */}
              <path d="M36 9 Q140 6, 244 9" stroke="#B4724E" strokeWidth="1.5" fill="none" opacity="0.45" />
            </svg>
          ) : (
            <svg viewBox="0 0 280 32" className="w-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.4)]">
              <defs>
                <linearGradient id={`ch-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F5BA58" />
                  <stop offset="55%" stopColor="#C97F24" />
                  <stop offset="100%" stopColor="#854B0D" />
                </linearGradient>
              </defs>
              <path
                d="M18 14 C18 6, 48 4, 140 4 C232 4, 262 6, 262 14 C262 24, 232 28, 140 28 C48 28, 18 24, 18 14 Z"
                fill={`url(#ch-${id})`}
              />
              <circle cx="58" cy="14" r="3" fill="#FDE68A" opacity="0.45" />
              <circle cx="112" cy="12" r="2.8" fill="#78350F" opacity="0.45" />
              <circle cx="168" cy="15" r="3.2" fill="#FDE68A" opacity="0.4" />
              <circle cx="216" cy="13" r="2.6" fill="#78350F" opacity="0.45" />
            </svg>
          ),
      });
    };

    // Helper for melted cheese slices
    const pushCheese = (id: string, type: 'cheddar' | 'mozzarella') => {
      const fill = type === 'cheddar' ? '#FACC15' : '#F3EBDC';
      const dark = type === 'cheddar' ? '#D97706' : '#C9BC9E';
      stack.push({
        id,
        label: type === 'cheddar' ? 'Cheddar pishloq' : 'Dudlangan moxarella',
        height: 11,
        render: () => (
          <svg viewBox="0 0 280 28" className="w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
            <path
              d="M20 4 L260 4 L254 11 L234 22 C228 25, 224 14, 212 11 L176 11 L156 26 C150 28, 144 13, 134 11 L96 11 L78 21 C72 23, 66 13, 56 11 L26 11 Z"
              fill={fill}
            />
            <path d="M26 5 L254 5" stroke={dark} strokeWidth="1.5" opacity="0.45" />
          </svg>
        ),
      });
    };

    // Build patties + interleave cheddar/mozzarella authentically
    const allPatties: Array<{ id: string; label: string; protein: 'beef' | 'chicken' }> = [];
    for (let i = 0; i < meat.pattyCount; i++) {
      allPatties.push({
        id: `main-patty-${meat.id}-${i}`,
        label: meat.name,
        protein: meat.proteinType,
      });
    }
    for (const extra of EXTRA_MEAT_OPTIONS) {
      const q = selection.extraMeats[extra.id] || 0;
      for (let i = 0; i < q; i++) {
        allPatties.push({
          id: `extra-patty-${extra.id}-${i}`,
          label: extra.name,
          protein: extra.proteinType,
        });
      }
    }

    let cheddarRemaining = selection.toppings.cheddar || 0;
    let mozzRemaining = selection.toppings.mozzarella || 0;

    allPatties.forEach((p, idx) => {
      pushPatty(p.id, p.label, p.protein);
      if (cheddarRemaining > 0 && idx < allPatties.length - 1) {
        pushCheese(`cheddar-mid-${idx}`, 'cheddar');
        cheddarRemaining--;
      } else if (mozzRemaining > 0 && idx < allPatties.length - 1) {
        pushCheese(`mozz-mid-${idx}`, 'mozzarella');
        mozzRemaining--;
      }
    });

    // Any remaining cheese on top patty
    for (let i = 0; i < cheddarRemaining; i++) {
      pushCheese(`cheddar-top-${i}`, 'cheddar');
    }
    for (let i = 0; i < mozzRemaining; i++) {
      pushCheese(`mozz-top-${i}`, 'mozzarella');
    }

    // Halol Bacon
    const baconQty = selection.toppings.bacon || 0;
    for (let i = 0; i < baconQty; i++) {
      stack.push({
        id: `bacon-${i}`,
        label: 'Halol beef bekon',
        height: 11,
        render: () => (
          <svg viewBox="0 0 280 20" className="w-full">
            <path d="M22 8 Q58 2, 92 10 T166 8 T238 10 L256 7 L256 14 Q224 18, 190 12 T116 14 T44 12 L22 15 Z" fill="#881F1A" />
            <path d="M26 11 Q62 5, 96 12 T168 11 T244 12" stroke="#EAB8A5" strokeWidth="2.2" fill="none" opacity="0.6" />
          </svg>
        ),
      });
    }

    // Caramelized onion & Grill mushroom
    const caramelQty = selection.toppings['caramel-onion'] || 0;
    for (let i = 0; i < caramelQty; i++) {
      stack.push({
        id: `caramel-${i}`,
        label: 'Karamellangan piyoz',
        height: 10,
        render: () => (
          <svg viewBox="0 0 280 16" className="w-full">
            <path d="M36 9 Q74 2, 112 10 T188 7 T242 10" stroke="#92400E" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M48 11 Q96 4, 140 12 T232 9" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.75" />
          </svg>
        ),
      });
    }

    const mushroomQty = selection.toppings.mushroom || 0;
    for (let i = 0; i < mushroomQty; i++) {
      stack.push({
        id: `mushroom-${i}`,
        label: "Grill qo'ziqorin",
        height: 11,
        render: () => (
          <svg viewBox="0 0 280 18" className="w-full">
            {[46, 112, 178].map((x, idx) => (
              <path
                key={idx}
                d={`M${x} 13 C${x + 2} 2, ${x + 54} 2, ${x + 56} 13 Z`}
                fill="#7C5E44"
                stroke="#433022"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        ),
      });
    }

    // Red Onion
    const onionQty = selection.toppings.onion || 0;
    for (let i = 0; i < onionQty; i++) {
      stack.push({
        id: `onion-${i}`,
        label: 'Qizil piyoz',
        height: 9,
        render: () => (
          <svg viewBox="0 0 280 14" className="w-full">
            <rect x="34" y="4" width="212" height="6" rx="3" fill="#A21CAF" />
            <rect x="44" y="5.5" width="192" height="3" rx="1.5" fill="#F5D0FE" opacity="0.75" />
          </svg>
        ),
      });
    }

    // Jalapeno
    const jalapenoQty = selection.toppings.jalapeno || 0;
    for (let i = 0; i < jalapenoQty; i++) {
      stack.push({
        id: `jalapeno-${i}`,
        label: 'Jalapeno',
        height: 9,
        render: () => (
          <svg viewBox="0 0 280 14" className="w-full">
            {[40, 90, 140, 190].map((x, idx) => (
              <rect key={idx} x={x} y="3" width="44" height="8" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="1" />
            ))}
          </svg>
        ),
      });
    }

    // Additional top sauces
    selectedSauces.slice(1).forEach((s, idx) => {
      stack.push({
        id: `sauce-top-${s.id}-${idx}`,
        label: s.name,
        height: 9,
        render: () => (
          <svg viewBox="0 0 280 16" className="w-full">
            <path
              d="M32 7 Q72 13, 114 6 T194 9 T248 6 L246 11 Q212 16, 178 10 Q138 16, 98 10 Q60 15, 34 10 Z"
              fill={s.color}
            />
          </svg>
        ),
      });
    });

    // Top Bun
    stack.push({
      id: `top-bun-${bread.id}`,
      label: bread.name,
      height: 58,
      render: () => (
        <svg viewBox="0 0 280 76" className="w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]">
          <defs>
            <radialGradient id={`tb-${bread.id}`} cx="42%" cy="32%" r="72%">
              <stop offset="0%" stopColor={bread.crustHighlight} />
              <stop offset="52%" stopColor={bread.topColor} />
              <stop offset="100%" stopColor={bread.bottomColor} />
            </radialGradient>
          </defs>
          <path
            d="M22 66 C20 22, 68 4, 140 4 C212 4, 260 22, 258 66 C258 72, 240 74, 140 74 C40 74, 22 72, 22 66 Z"
            fill={`url(#tb-${bread.id})`}
          />
          {/* Glossy bakery highlight */}
          <path
            d="M52 38 C68 18, 108 12, 138 14"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            opacity="0.22"
          />
          {/* Seeds */}
          {bread.seedStyle && bread.seedStyle !== 'none' && (
            <g>
              {[
                { x: 96, y: 26, r: -18, dark: false },
                { x: 122, y: 18, r: 12, dark: true },
                { x: 150, y: 22, r: -8, dark: false },
                { x: 176, y: 28, r: 22, dark: true },
                { x: 76, y: 40, r: -28, dark: true },
                { x: 108, y: 38, r: 16, dark: false },
                { x: 138, y: 34, r: -14, dark: false },
                { x: 168, y: 38, r: 18, dark: false },
                { x: 198, y: 42, r: 28, dark: true },
                { x: 64, y: 52, r: -20, dark: false },
                { x: 94, y: 50, r: 8, dark: true },
                { x: 124, y: 48, r: -12, dark: false },
                { x: 154, y: 50, r: 14, dark: true },
                { x: 184, y: 52, r: -10, dark: false },
                { x: 212, y: 54, r: 24, dark: false },
              ].map((seed, i) => {
                const isDark =
                  bread.seedStyle === 'mixed'
                    ? seed.dark
                    : bread.seedStyle === 'dark';
                return (
                  <ellipse
                    key={i}
                    cx={seed.x}
                    cy={seed.y}
                    rx="4"
                    ry="2"
                    fill={isDark ? '#18181B' : '#FEF3C7'}
                    transform={`rotate(${seed.r} ${seed.x} ${seed.y})`}
                    opacity="0.92"
                  />
                );
              })}
            </g>
          )}
        </svg>
      ),
    });

    // Reverse so top bun renders first (visually top)
    return stack.reverse();
  }, [selection]);

  // Verify unused import sanity check
  void TOPPING_OPTIONS;

  const isHero = size === 'hero';
  const maxWidthClass = isHero ? 'max-w-[340px]' : 'max-w-[260px]';

  return (
    <div className={`relative flex w-full flex-col items-center justify-center ${isHero ? 'py-6' : 'py-3'}`}>
      {/* Ambient warm grill spotlight */}
      <div
        className={`pointer-events-none absolute rounded-full blur-3xl transition-opacity duration-300 ${
          isHero ? 'h-64 w-64 bg-[#FACC15]/10' : 'h-48 w-48 bg-[#FACC15]/10'
        }`}
      />

      <div className={`relative z-10 flex w-full ${maxWidthClass} flex-col items-center`}>
        {layers.map((layer, index) => {
          const gap = exploded ? 8 : -5;
          return (
            <div
              key={layer.id}
              className="animate-layer-drop relative flex w-full items-center justify-center transition-transform duration-300 ease-out"
              style={{
                marginTop: index === 0 ? 0 : `${gap}px`,
                zIndex: layers.length - index,
              }}
            >
              <div className="w-full">{layer.render()}</div>
              {exploded && (
                <div className="pointer-events-none absolute -right-2 hidden translate-x-full items-center gap-2 sm:flex">
                  <span className="h-px w-5 bg-[#FACC15]/60" />
                  <span className="whitespace-nowrap text-xs font-medium text-zinc-200">
                    {layer.label}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Matte slate shadow base */}
      <div
        className={`mt-2 h-4 rounded-full bg-black/75 blur-md ${
          isHero ? 'w-72' : 'w-56'
        }`}
      />
    </div>
  );
}
