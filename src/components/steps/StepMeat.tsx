import { Check, Minus, Plus } from 'lucide-react';
import { EXTRA_MEAT_OPTIONS, formatSom, MEAT_OPTIONS } from '../../data/burgerData';
import { IngredientVisual } from '../IngredientVisual';

interface StepMeatProps {
  selectedMeatId: string;
  extraMeats: Record<string, number>;
  onSelectMeat: (id: string) => void;
  onChangeExtraMeat: (id: string, delta: number) => void;
}

export function StepMeat({
  selectedMeatId,
  extraMeats,
  onSelectMeat,
  onChangeExtraMeat,
}: StepMeatProps) {
  return (
    <section className="animate-step-enter space-y-8" aria-labelledby="step-meat-heading">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-[#FACC15]">02. Go‘sht tanlash</p>
        <h2
          id="step-meat-heading"
          className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
        >
          Olovda pishirilgan asosiy kotletni tanlang
        </h2>
        <p className="max-w-2xl text-[15px] leading-relaxed text-zinc-400">
          Barcha go‘shtlarimiz 100% halol, yangi maydalangan va buyurtmangizga qarab ochiq grillda pishiriladi. Pastda qo‘shimcha qavat ham qo‘shishingiz mumkin.
        </p>
      </div>

      {/* Main Patty Selection */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {MEAT_OPTIONS.map((meat) => {
          const isSelected = meat.id === selectedMeatId;

          return (
            <button
              key={meat.id}
              type="button"
              onClick={() => onSelectMeat(meat.id)}
              aria-pressed={isSelected}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                isSelected
                  ? 'border-[#FACC15] bg-[#19170E] shadow-[0_12px_32px_rgba(250,204,21,0.12)]'
                  : 'border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#191919]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <IngredientVisual
                  media={meat.media}
                  fallbackArt={meat.fallbackArt}
                  alt={meat.name}
                  className="h-full w-full"
                />
                {isSelected && (
                  <span
                    className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#FACC15] text-[#0A0A0A] shadow-lg"
                    aria-hidden="true"
                  >
                    <Check className="h-4.5 w-4.5 stroke-[3]" />
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-white">{meat.name}</h3>
                  <p className="text-xs font-medium text-zinc-400">
                    {meat.subtitle}
                    {meat.note ? ` · ${meat.note}` : ''}
                  </p>
                  <p className="pt-1 text-sm leading-relaxed text-zinc-400">{meat.description}</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                  <span className="text-xs text-zinc-400 tabular-nums">{meat.kcal} kkal</span>
                  <span
                    className={`font-display text-lg font-bold tabular-nums ${
                      isSelected ? 'text-[#FACC15]' : 'text-white'
                    }`}
                  >
                    {formatSom(meat.price)}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Extra Meat Add-ons */}
      <div className="space-y-4 border-t border-white/10 pt-7">
        <div>
          <h3 className="font-display text-xl font-bold text-white">Qo‘shimcha go‘sht</h3>
          <p className="mt-1 text-sm text-zinc-400">
            Yana ham to‘yimliroq burger uchun qo‘shimcha mol go‘shti yoki tovuq kotleti qo‘shing (har biridan 3 tagacha).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {EXTRA_MEAT_OPTIONS.map((extra) => {
            const qty = extraMeats[extra.id] || 0;
            const isActive = qty > 0;

            return (
              <div
                key={extra.id}
                className={`group flex items-center gap-4 rounded-2xl border p-3.5 transition-all duration-200 ${
                  isActive
                    ? 'border-[#FACC15] bg-[#19170E]'
                    : 'border-white/10 bg-[#141414] hover:border-white/25'
                }`}
              >
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                  <IngredientVisual
                    media={extra.media}
                    fallbackArt={extra.fallbackArt}
                    alt={extra.name}
                    className="h-full w-full"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <h4 className="truncate font-display text-base font-bold text-white">
                    {extra.name}
                  </h4>
                  <p className="text-xs text-zinc-400 tabular-nums">
                    {extra.subtitle} · {extra.kcal} kkal
                  </p>
                  <p className="text-sm font-bold text-[#FACC15] tabular-nums">
                    +{formatSom(extra.price)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeExtraMeat(extra.id, -1)}
                    disabled={qty === 0}
                    aria-label={`${extra.name} kamaytirish`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0A0A0A] text-white transition-colors hover:border-[#FACC15] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center font-display text-base font-bold tabular-nums text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeExtraMeat(extra.id, 1)}
                    disabled={qty >= extra.maxQty}
                    aria-label={`${extra.name} qo'shish`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FACC15] text-[#0A0A0A] transition-colors hover:bg-[#EAB308] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
