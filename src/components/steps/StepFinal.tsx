import { useState } from 'react';
import {
  Layers,
  Minus,
  Pencil,
  Plus,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import { calculateBurgerStats, formatSom } from '../../data/burgerData';
import { BuilderStep, BurgerSelection } from '../../types/burger';
import { BurgerVisualizer } from '../BurgerVisualizer';

interface StepFinalProps {
  selection: BurgerSelection;
  onUpdateMeta: (patch: Partial<Pick<BurgerSelection, 'customName' | 'note'>>) => void;
  onJumpToStep: (step: BuilderStep) => void;
  onAddToCart: (quantity: number) => void;
  onReset: () => void;
  isEditingCartItem: boolean;
}

export function StepFinal({
  selection,
  onUpdateMeta,
  onJumpToStep,
  onAddToCart,
  onReset,
  isEditingCartItem,
}: StepFinalProps) {
  const [quantity, setQuantity] = useState(1);
  const [exploded, setExploded] = useState(false);

  const stats = calculateBurgerStats(selection);
  const finalTotal = stats.total * quantity;

  const groupedSteps: Array<{ step: BuilderStep; title: string }> = [
    { step: 1, title: 'Non' },
    { step: 2, title: "Go'sht" },
    { step: 3, title: 'Sabzavot va pishloqlar' },
    { step: 4, title: 'Souslar' },
  ];

  return (
    <section className="animate-step-enter space-y-8" aria-labelledby="step-final-heading">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#FACC15]">05. Tayyor burger</p>
          <h2
            id="step-final-heading"
            className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
          >
            Sizning mualliflik burgeringiz tayyor
          </h2>
          <p className="max-w-2xl text-[15px] leading-relaxed text-zinc-400">
            Barcha tanlangan qatlamlar va narxlarni tekshirib chiqing. Istasangiz har bir bosqichni darhol tahrirlashingiz mumkin.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/15 bg-[#141414] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#FACC15] hover:text-[#FACC15] sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Boshidan boshlash
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Grand Live Burger Showcase */}
        <div className="rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-8 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="text-xs font-medium text-zinc-400 tabular-nums">
              {stats.ingredientCount} ta qatlam · ~{stats.weightG} g · ~{stats.kcal} kkal
            </div>
            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              aria-pressed={exploded}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                exploded
                  ? 'border-[#FACC15] bg-[#FACC15] text-[#0A0A0A]'
                  : 'border-white/15 bg-[#0A0A0A] text-white hover:border-[#FACC15]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              {exploded ? 'Yig‘iq ko‘rinish' : 'Qatlamlar'}
            </button>
          </div>

          <div
            className={`flex min-h-[340px] items-center justify-center rounded-2xl bg-[#0B0B0C] px-4 py-6 transition-all duration-300 ${
              exploded ? 'sm:justify-start sm:pl-10 sm:pr-44' : ''
            }`}
          >
            <BurgerVisualizer selection={selection} exploded={exploded} size="hero" />
          </div>

          {/* Custom Name & Kitchen Note */}
          <div className="mt-6 grid grid-cols-1 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-zinc-300">Burger nomi</span>
              <input
                type="text"
                value={selection.customName}
                onChange={(e) => onUpdateMeta({ customName: e.target.value })}
                maxLength={48}
                placeholder="Masalan: Mening Maxsus Burgerim"
                className="w-full rounded-xl border border-white/12 bg-[#0A0A0A] px-4 py-3 text-sm font-medium text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-zinc-300">
                Oshpazga izoh (ixtiyoriy)
              </span>
              <textarea
                value={selection.note}
                onChange={(e) => onUpdateMeta({ note: e.target.value })}
                maxLength={160}
                rows={2}
                placeholder="Masalan: Kotlet yaxshi pishsin, sousni alohida solib bering..."
                className="w-full resize-none rounded-xl border border-white/12 bg-[#0A0A0A] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
              />
            </label>
          </div>
        </div>

        {/* Receipt & Purchase Module */}
        <div className="rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-8 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="font-display text-xl font-bold text-white">Tarkibi va narxlar</h3>
            <span className="text-xs text-zinc-400 tabular-nums">
              1 dona uchun
            </span>
          </div>

          <div className="divide-y divide-white/8">
            {groupedSteps.map(({ step, title }) => {
              const stepItems = stats.items.filter((i) => i.step === step);
              return (
                <div key={step} className="py-4">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#FACC15]">
                      0{step}. {title}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToStep(step)}
                      className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                    >
                      <Pencil className="h-3 w-3" />
                      Tahrirlash
                    </button>
                  </div>

                  {stepItems.length === 0 ? (
                    <p className="text-sm text-zinc-500">Tanlanmagan</p>
                  ) : (
                    <ul className="space-y-2">
                      {stepItems.map((it) => (
                        <li
                          key={it.id}
                          className="flex items-baseline justify-between gap-4 text-sm"
                        >
                          <span className="text-zinc-100">
                            {it.name}
                            {it.qty > 1 && (
                              <span className="ml-1.5 text-xs font-semibold text-zinc-400 tabular-nums">
                                ×{it.qty}
                              </span>
                            )}
                          </span>
                          <span className="shrink-0 font-medium text-zinc-200 tabular-nums">
                            {formatSom(it.totalPrice)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Totals & Add to Cart */}
          <div className="mt-2 space-y-5 border-t border-white/15 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-300">Miqdor</span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Miqdorni kamaytirish"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0A0A0A] text-white transition-colors hover:border-[#FACC15]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-display text-lg font-bold tabular-nums text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Miqdorni oshirish"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0A0A0A] text-white transition-colors hover:border-[#FACC15]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-400">Umumiy narx</p>
                <p className="mt-0.5 text-xs text-zinc-500 tabular-nums">
                  {stats.weightG * quantity} g jami vazn
                </p>
              </div>
              <p className="font-display text-3xl font-extrabold text-[#FACC15] tabular-nums">
                {formatSom(finalTotal)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(quantity)}
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#FACC15] px-6 py-4 font-display text-base font-bold text-[#0A0A0A] transition-all duration-200 hover:bg-[#EAB308] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ShoppingBag className="h-5 w-5 stroke-[2.25]" />
              {isEditingCartItem
                ? `O‘zgarishlarni saqlash · ${formatSom(finalTotal)}`
                : `Savatchaga qo‘shish · ${formatSom(finalTotal)}`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
