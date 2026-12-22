import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { formatSom, TOPPING_OPTIONS } from '../../data/burgerData';
import { IngredientVisual } from '../IngredientVisual';

interface StepToppingsProps {
  toppings: Record<string, number>;
  onChangeTopping: (id: string, delta: number) => void;
}

type CategoryFilter = 'all' | 'vegetable' | 'cheese' | 'extra';

const CATEGORIES: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'Barchasi' },
  { id: 'vegetable', label: 'Sabzavotlar' },
  { id: 'cheese', label: 'Pishloqlar' },
  { id: 'extra', label: 'Qo‘shimcha' },
];

export function StepToppings({ toppings, onChangeTopping }: StepToppingsProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const visibleItems =
    filter === 'all'
      ? TOPPING_OPTIONS
      : TOPPING_OPTIONS.filter((item) => item.category === filter);

  const selectedTotalCount = Object.values(toppings).reduce((sum, n) => sum + n, 0);

  return (
    <section className="animate-step-enter space-y-6" aria-labelledby="step-toppings-heading">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#FACC15]">03. Sabzavot va pishloqlar</p>
          <h2
            id="step-toppings-heading"
            className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
          >
            Ta’m va qatlamlar qo‘shing
          </h2>
          <p className="max-w-xl text-[15px] leading-relaxed text-zinc-400">
            Barra sabzavotlar, eritilgan pishloq va qo‘shimcha masalliqlardan xohlagancha tanlang. Har birini 2–3 martagacha ko‘paytirish mumkin.
          </p>
        </div>

        <p className="shrink-0 text-sm font-medium text-zinc-400 tabular-nums">
          Tanlangan: <span className="font-bold text-[#FACC15]">{selectedTotalCount} ta</span>
        </p>
      </div>

      {/* Interactive Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#111111] p-1.5 sm:inline-flex"
        role="tablist"
        aria-label="Mahsulot toifalari"
      >
        {CATEGORIES.map((cat) => {
          const isActive = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(cat.id)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-[#FACC15] text-[#0A0A0A]'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Toppings Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => {
          const qty = toppings[item.id] || 0;
          const isSelected = qty > 0;

          return (
            <div
              key={item.id}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                isSelected
                  ? 'border-[#FACC15] bg-[#19170E] shadow-[0_12px_28px_rgba(250,204,21,0.1)]'
                  : 'border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#191919]'
              }`}
            >
              <button
                type="button"
                onClick={() => onChangeTopping(item.id, isSelected ? -qty : 1)}
                className="relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FACC15]"
                aria-label={isSelected ? `${item.name} olib tashlash` : `${item.name} qo'shish`}
              >
                <IngredientVisual
                  media={item.media}
                  fallbackArt={item.fallbackArt}
                  alt={item.name}
                  className="h-full w-full"
                />
                {isSelected && (
                  <span
                    className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#FACC15] text-[#0A0A0A] shadow-lg"
                    aria-hidden="true"
                  >
                    {qty > 1 ? (
                      <span className="text-xs font-extrabold tabular-nums">×{qty}</span>
                    ) : (
                      <Check className="h-4 w-4 stroke-[3]" />
                    )}
                  </span>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">{item.name}</h3>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">{item.description}</p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                  <div>
                    <p
                      className={`font-display text-base font-bold tabular-nums ${
                        isSelected ? 'text-[#FACC15]' : 'text-white'
                      }`}
                    >
                      +{formatSom(item.price)}
                    </p>
                    <p className="text-[11px] text-zinc-400 tabular-nums">
                      {item.weightG} g · {item.kcal} kkal
                    </p>
                  </div>

                  {!isSelected ? (
                    <button
                      type="button"
                      onClick={() => onChangeTopping(item.id, 1)}
                      className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 text-xs font-semibold text-white transition-colors hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#0A0A0A]"
                    >
                      <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                      Qo‘shish
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onChangeTopping(item.id, -1)}
                        aria-label={`${item.name} kamaytirish`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0A] text-white transition-colors hover:border-[#FACC15]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold tabular-nums text-white">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeTopping(item.id, 1)}
                        disabled={qty >= item.maxQty}
                        aria-label={`${item.name} ko'paytirish`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FACC15] text-[#0A0A0A] transition-colors hover:bg-[#EAB308] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
