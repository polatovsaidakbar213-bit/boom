import { Check } from 'lucide-react';
import { BREAD_OPTIONS, formatSom } from '../../data/burgerData';
import { IngredientVisual } from '../IngredientVisual';

interface StepBreadProps {
  selectedBreadId: string;
  onSelectBread: (id: string) => void;
}

export function StepBread({ selectedBreadId, onSelectBread }: StepBreadProps) {
  return (
    <section className="animate-step-enter space-y-6" aria-labelledby="step-bread-heading">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-[#FACC15]">01. Non tanlash</p>
        <h2
          id="step-bread-heading"
          className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
        >
          Burgeringiz uchun asos nonni tanlang
        </h2>
        <p className="max-w-2xl text-[15px] leading-relaxed text-zinc-400">
          Har bir non buyurtma oldidan grillda yengil qizdiriladi. Yumshoq klassik, xushbo‘y sedanali yoki oltinrang briosh — o‘zingizga yoqqanini bosing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {BREAD_OPTIONS.map((bread) => {
          const isSelected = bread.id === selectedBreadId;

          return (
            <button
              key={bread.id}
              type="button"
              onClick={() => onSelectBread(bread.id)}
              aria-pressed={isSelected}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                isSelected
                  ? 'border-[#FACC15] bg-[#19170E] shadow-[0_12px_32px_rgba(250,204,21,0.12)]'
                  : 'border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#191919]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <IngredientVisual media={bread.media} alt={bread.name} className="h-full w-full" />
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
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{bread.name}</h3>
                      <p className="mt-0.5 text-xs font-medium text-zinc-400">
                        {bread.subtitle}
                        {bread.note ? ` · ${bread.note}` : ''}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-400">{bread.description}</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                  <span className="text-xs text-zinc-400 tabular-nums">
                    {bread.weightG} g · {bread.kcal} kkal
                  </span>
                  <span
                    className={`font-display text-lg font-bold tabular-nums ${
                      isSelected ? 'text-[#FACC15]' : 'text-white'
                    }`}
                  >
                    {formatSom(bread.price)}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
