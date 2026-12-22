import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { calculateBurgerStats, formatSom } from '../data/burgerData';
import { BuilderStep, BurgerSelection } from '../types/burger';
import { BurgerVisualizer } from './BurgerVisualizer';

interface LiveSummaryPanelProps {
  selection: BurgerSelection;
  currentStep: BuilderStep;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
}

export function LiveSummaryPanel({
  selection,
  currentStep,
  onPrev,
  onNext,
  onReset,
}: LiveSummaryPanelProps) {
  const stats = calculateBurgerStats(selection);

  return (
    <aside className="sticky top-24 space-y-5 rounded-3xl border border-white/10 bg-[#141414] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-white">Jonli ko‘rinish</h3>
          <p className="text-xs text-zinc-400 tabular-nums">
            {stats.ingredientCount} ta qatlam · ~{stats.weightG} g · ~{stats.kcal} kkal
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          title="Tozalash"
          aria-label="Burgerni boshidan boshlash"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A0A0A] text-zinc-400 transition-colors hover:border-[#FACC15] hover:text-[#FACC15]"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Live Animated Burger Preview */}
      <div className="flex min-h-[250px] items-center justify-center rounded-2xl bg-[#0B0B0C] px-4 py-3">
        <BurgerVisualizer selection={selection} size="compact" />
      </div>

      {/* Selected Ingredient Summary List */}
      <div className="max-h-[210px] space-y-2 overflow-y-auto pr-1">
        {stats.items.map((item) => (
          <div
            key={item.id}
            className="flex items-baseline justify-between gap-3 text-xs"
          >
            <span className="truncate text-zinc-300">
              {item.name}
              {item.qty > 1 ? ` ×${item.qty}` : ''}
            </span>
            <span className="shrink-0 font-medium text-zinc-400 tabular-nums">
              {formatSom(item.totalPrice)}
            </span>
          </div>
        ))}
      </div>

      {/* Total Price */}
      <div className="border-t border-white/10 pt-4">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium text-zinc-400">Hozirgi narx</span>
          <span className="font-display text-2xl font-extrabold text-[#FACC15] tabular-nums">
            {formatSom(stats.total)}
          </span>
        </div>
      </div>

      {/* Step Controls */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentStep === 1}
          className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#0A0A0A] px-4 text-sm font-semibold text-white transition-colors hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowLeft className="h-4 w-4" />
          Orqaga
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-4 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#EAB308]"
        >
          {currentStep === 4 ? 'Yakuniy natija' : 'Keyingi bosqich'}
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </button>
      </div>
    </aside>
  );
}
