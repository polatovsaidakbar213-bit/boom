import { ArrowUpRight } from 'lucide-react';
import { calculateBurgerStats, formatSom, PRESET_BURGERS } from '../data/burgerData';
import { PresetBurger } from '../types/burger';
import { IngredientVisual } from './IngredientVisual';

interface PresetsSectionProps {
  onSelectPreset: (preset: PresetBurger) => void;
}

export function PresetsSection({ onSelectPreset }: PresetsSectionProps) {
  return (
    <section
      id="retseptlar"
      className="border-t border-white/10 py-16 sm:py-20"
      aria-labelledby="presets-heading"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#FACC15]">Tayyor retseptlar</p>
            <h2
              id="presets-heading"
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Chef retseptidan boshlang
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Istalgan mashhur burgerimizni konstruktorga bir klikda yuklab, o‘zingiz istagan qatlamlarni qo‘shing yoki o‘zgartiring.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRESET_BURGERS.map((preset) => {
            const stats = calculateBurgerStats({
              ...preset.selection,
              customName: preset.name,
              note: '',
            });

            return (
              <article
                key={preset.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FACC15]/60"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <IngredientVisual
                    media={preset.media}
                    alt={preset.name}
                    className="h-full w-full"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-white">{preset.name}</h3>
                    <p className="text-xs font-medium text-zinc-400">{preset.tagline}</p>
                    <p className="text-sm leading-relaxed text-zinc-400">{preset.description}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="font-display text-lg font-bold text-[#FACC15] tabular-nums">
                        {formatSom(stats.total)}
                      </p>
                      <p className="text-[11px] text-zinc-500 tabular-nums">~{stats.weightG} g</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPreset(preset)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#0A0A0A]"
                    >
                      Tahrirlash
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
