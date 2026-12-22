import { Check } from 'lucide-react';
import { STEP_META } from '../data/burgerData';
import { BuilderStep } from '../types/burger';

interface ProgressStepperProps {
  currentStep: BuilderStep;
  maxReachedStep: BuilderStep;
  onSelectStep: (step: BuilderStep) => void;
}

export function ProgressStepper({
  currentStep,
  maxReachedStep,
  onSelectStep,
}: ProgressStepperProps) {
  const progressPct = ((currentStep - 1) / (STEP_META.length - 1)) * 100;

  return (
    <div className="w-full">
      {/* Continuous slim progress line */}
      <div className="relative mb-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-[#FACC15] transition-all duration-300 ease-out"
          style={{ width: `${Math.max(progressPct, 4)}%` }}
        />
      </div>

      {/* 5 step buttons */}
      <ol className="grid grid-cols-5 gap-2 sm:gap-3" aria-label="Burger yig'ish bosqichlari">
        {STEP_META.map((item) => {
          const isActive = item.step === currentStep;
          const isCompleted = item.step < currentStep || item.step < maxReachedStep;
          const isReachable = item.step <= maxReachedStep || item.step <= currentStep + 1;

          return (
            <li key={item.step} className="min-w-0">
              <button
                type="button"
                onClick={() => onSelectStep(item.step)}
                disabled={!isReachable}
                className={`group flex w-full flex-col items-start gap-1.5 rounded-xl border px-2.5 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] sm:flex-row sm:items-center sm:gap-3 sm:px-3.5 sm:py-3 ${
                  isActive
                    ? 'border-[#FACC15] bg-[#FACC15]/10 text-white'
                    : isCompleted
                      ? 'border-white/15 bg-[#141414] text-zinc-200 hover:border-[#FACC15]/50 hover:bg-[#1B1B1B]'
                      : 'border-white/8 bg-[#101010] text-zinc-500 hover:border-white/20 hover:text-zinc-300'
                }`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums transition-colors ${
                    isActive
                      ? 'bg-[#FACC15] text-[#0A0A0A]'
                      : isCompleted
                        ? 'bg-white/10 text-[#FACC15]'
                        : 'bg-white/5 text-zinc-500'
                  }`}
                >
                  {item.step < currentStep ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : `0${item.step}`}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-medium text-zinc-400 sm:hidden">
                    {item.shortTitle}
                  </span>
                  <span className="hidden truncate text-[11px] font-medium text-zinc-400 sm:block">
                    {item.step}-bosqich
                  </span>
                  <span
                    className={`hidden truncate text-sm font-semibold sm:block ${
                      isActive ? 'text-[#FACC15]' : isCompleted ? 'text-white' : 'text-zinc-400'
                    }`}
                  >
                    {item.shortTitle}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
