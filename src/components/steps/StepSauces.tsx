import { Check } from 'lucide-react';
import { formatSom, SAUCE_OPTIONS } from '../../data/burgerData';
import { IngredientVisual } from '../IngredientVisual';

interface StepSaucesProps {
  selectedSauceIds: string[];
  onToggleSauce: (id: string) => void;
}

export function StepSauces({ selectedSauceIds, onToggleSauce }: StepSaucesProps) {
  return (
    <section className="animate-step-enter space-y-6" aria-labelledby="step-sauces-heading">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#FACC15]">04. Souslar</p>
          <h2
            id="step-sauces-heading"
            className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
          >
            O‘zingizga mos souslarni tanlang
          </h2>
          <p className="max-w-2xl text-[15px] leading-relaxed text-zinc-400">
            Bir nechta sousni birlashtirib, takrorlanmas ta’m hosil qilishingiz mumkin. Birinchi tanlangan sous pastki non qismiga, qolganlari yuqori qismga surtiladi.
          </p>
        </div>

        <p className="shrink-0 text-sm font-medium text-zinc-400 tabular-nums">
          Tanlangan: <span className="font-bold text-[#FACC15]">{selectedSauceIds.length} ta</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SAUCE_OPTIONS.map((sauce) => {
          const isSelected = selectedSauceIds.includes(sauce.id);
          const orderIndex = selectedSauceIds.indexOf(sauce.id);

          return (
            <button
              key={sauce.id}
              type="button"
              onClick={() => onToggleSauce(sauce.id)}
              aria-pressed={isSelected}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                isSelected
                  ? 'border-[#FACC15] bg-[#19170E] shadow-[0_12px_28px_rgba(250,204,21,0.1)]'
                  : 'border-white/10 bg-[#141414] hover:border-white/25 hover:bg-[#191919]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <IngredientVisual
                  media={sauce.media}
                  fallbackArt={sauce.fallbackArt}
                  alt={sauce.name}
                  className="h-full w-full"
                />
                {isSelected && (
                  <span
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FACC15] text-[#0A0A0A] shadow-lg"
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4 stroke-[3]" />
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">{sauce.name}</h3>
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20"
                      style={{ backgroundColor: sauce.color }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs font-medium text-zinc-400">
                    {sauce.flavorNote}
                    {isSelected ? ` · ${orderIndex === 0 ? 'Pastki qatlam' : 'Yuqori qatlam'}` : ''}
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-400">{sauce.description}</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-[11px] text-zinc-400 tabular-nums">
                    {sauce.weightG} g · {sauce.kcal} kkal
                  </span>
                  <span
                    className={`font-display text-base font-bold tabular-nums ${
                      isSelected ? 'text-[#FACC15]' : 'text-white'
                    }`}
                  >
                    +{formatSom(sauce.price)}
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
