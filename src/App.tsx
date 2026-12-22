import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BurgerVisualizer } from './components/BurgerVisualizer';
import { CartDrawer } from './components/CartDrawer';
import { LiveSummaryPanel } from './components/LiveSummaryPanel';
import { PresetsSection } from './components/PresetsSection';
import { ProgressStepper } from './components/ProgressStepper';
import { StepBread } from './components/steps/StepBread';
import { StepFinal } from './components/steps/StepFinal';
import { StepMeat } from './components/steps/StepMeat';
import { StepSauces } from './components/steps/StepSauces';
import { StepToppings } from './components/steps/StepToppings';
import {
  calculateBurgerStats,
  DEFAULT_SELECTION,
  EXTRA_MEAT_OPTIONS,
  formatSom,
  IMAGES,
  TOPPING_OPTIONS,
} from './data/burgerData';
import {
  BuilderStep,
  BurgerSelection,
  CartItem,
  OrderRecord,
  PresetBurger,
} from './types/burger';

const CART_STORAGE_KEY = 'gosht_builder_cart_v1';
const DRAFT_STORAGE_KEY = 'gosht_builder_draft_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialDraft(): BurgerSelection {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_SELECTION;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_SELECTION;
    return {
      breadId: parsed.breadId || DEFAULT_SELECTION.breadId,
      meatId: parsed.meatId || DEFAULT_SELECTION.meatId,
      extraMeats: parsed.extraMeats && typeof parsed.extraMeats === 'object' ? parsed.extraMeats : {},
      toppings: parsed.toppings && typeof parsed.toppings === 'object' ? parsed.toppings : {},
      sauceIds: Array.isArray(parsed.sauceIds) ? parsed.sauceIds : DEFAULT_SELECTION.sauceIds,
      customName: typeof parsed.customName === 'string' ? parsed.customName : DEFAULT_SELECTION.customName,
      note: typeof parsed.note === 'string' ? parsed.note : '',
    };
  } catch {
    return DEFAULT_SELECTION;
  }
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<BuilderStep>(1);
  const [maxReachedStep, setMaxReachedStep] = useState<BuilderStep>(1);
  const [selection, setSelection] = useState<BurgerSelection>(loadInitialDraft);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [editingCartItemId, setEditingCartItemId] = useState<string | null>(null);
  const [isMobilePreviewOpen, setIsMobilePreviewOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const builderRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(selection));
    } catch {
      // Ignore storage quota errors
    }
  }, [selection]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  };

  const scrollToBuilder = () => {
    builderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const goToStep = (step: BuilderStep) => {
    setCurrentStep(step);
    setMaxReachedStep((prev) => (step > prev ? step : prev));
    scrollToBuilder();
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      goToStep((currentStep - 1) as BuilderStep);
    }
  };

  const handleNext = () => {
    if (currentStep < 5) {
      goToStep((currentStep + 1) as BuilderStep);
    }
  };

  const handleSelectBread = (breadId: string) => {
    setSelection((prev) => ({ ...prev, breadId }));
  };

  const handleSelectMeat = (meatId: string) => {
    setSelection((prev) => ({ ...prev, meatId }));
  };

  const handleChangeExtraMeat = (id: string, delta: number) => {
    const opt = EXTRA_MEAT_OPTIONS.find((e) => e.id === id);
    if (!opt) return;
    setSelection((prev) => {
      const next = Math.max(0, Math.min(opt.maxQty, (prev.extraMeats[id] || 0) + delta));
      const updated = { ...prev.extraMeats };
      if (next === 0) delete updated[id];
      else updated[id] = next;
      return { ...prev, extraMeats: updated };
    });
  };

  const handleChangeTopping = (id: string, delta: number) => {
    const opt = TOPPING_OPTIONS.find((t) => t.id === id);
    if (!opt) return;
    setSelection((prev) => {
      const next = Math.max(0, Math.min(opt.maxQty, (prev.toppings[id] || 0) + delta));
      const updated = { ...prev.toppings };
      if (next === 0) delete updated[id];
      else updated[id] = next;
      return { ...prev, toppings: updated };
    });
  };

  const handleToggleSauce = (id: string) => {
    setSelection((prev) => {
      const exists = prev.sauceIds.includes(id);
      return {
        ...prev,
        sauceIds: exists ? prev.sauceIds.filter((s) => s !== id) : [...prev.sauceIds, id],
      };
    });
  };

  const handleUpdateMeta = (patch: Partial<Pick<BurgerSelection, 'customName' | 'note'>>) => {
    setSelection((prev) => ({ ...prev, ...patch }));
  };

  const handleReset = () => {
    setSelection({ ...DEFAULT_SELECTION });
    setEditingCartItemId(null);
    setCurrentStep(1);
    setMaxReachedStep(1);
    showToast('Konstruktor boshidan boshlandi');
    scrollToBuilder();
  };

  const handleSelectPreset = (preset: PresetBurger) => {
    setSelection({
      ...preset.selection,
      extraMeats: { ...preset.selection.extraMeats },
      toppings: { ...preset.selection.toppings },
      sauceIds: [...preset.selection.sauceIds],
      customName: preset.name,
      note: '',
    });
    setEditingCartItemId(null);
    setMaxReachedStep(5);
    setCurrentStep(5);
    showToast(`${preset.name} konstruktorga yuklandi`);
    scrollToBuilder();
  };

  const handleAddToCart = (quantity: number) => {
    const stats = calculateBurgerStats(selection);
    const cleanedSelection: BurgerSelection = {
      ...selection,
      extraMeats: { ...selection.extraMeats },
      toppings: { ...selection.toppings },
      sauceIds: [...selection.sauceIds],
      customName: selection.customName.trim() || 'Mening GÖSHT Burgerim',
    };

    if (editingCartItemId) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === editingCartItemId
            ? {
                ...item,
                selection: cleanedSelection,
                quantity,
                unitPrice: stats.total,
                unitWeightG: stats.weightG,
                unitKcal: stats.kcal,
              }
            : item,
        ),
      );
      setEditingCartItemId(null);
      setIsCartOpen(true);
      showToast('Burger o‘zgarishlari savatchada yangilandi');
      return;
    }

    const newItem: CartItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      selection: cleanedSelection,
      quantity,
      unitPrice: stats.total,
      unitWeightG: stats.weightG,
      unitKcal: stats.kcal,
      createdAt: Date.now(),
    };

    setCart((prev) => [newItem, ...prev]);
    setIsCartOpen(true);
    showToast(`${cleanedSelection.customName} savatchaga qo‘shildi`);
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    if (editingCartItemId === id) setEditingCartItemId(null);
  };

  const handleEditCartItem = (item: CartItem) => {
    setSelection({
      ...item.selection,
      extraMeats: { ...item.selection.extraMeats },
      toppings: { ...item.selection.toppings },
      sauceIds: [...item.selection.sauceIds],
    });
    setEditingCartItemId(item.id);
    setMaxReachedStep(5);
    setCurrentStep(1);
    setIsCartOpen(false);
    scrollToBuilder();
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setLastOrder(order);
    setCart([]);
    setEditingCartItemId(null);
    showToast(`Buyurtma #${order.orderNumber} qabul qilindi`);
  };

  const liveStats = useMemo(() => calculateBurgerStats(selection), [selection]);
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart],
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Top Bar Contract: exactly 3 zones (Wordmark — Nav Links — Primary Cart CTA) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            GÖSHT
          </a>

          <nav
            className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex"
            aria-label="Asosiy navigatsiya"
          >
            <button
              type="button"
              onClick={() => scrollToBuilder()}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FACC15]"
            >
              Konstruktor
            </button>
            <a
              href="#retseptlar"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FACC15]"
            >
              Tayyor retseptlar
            </a>
            <button
              type="button"
              onClick={() => goToStep(5)}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FACC15]"
            >
              Yakuniy burger
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#FACC15] px-4 font-display text-xs font-bold text-[#0A0A0A] transition-colors hover:bg-[#EAB308]"
          >
            <ShoppingBag className="h-4 w-4 stroke-[2.25]" />
            <span>Savatcha</span>
            {cartCount > 0 && (
              <span className="ml-0.5 rounded-md bg-[#0A0A0A] px-1.5 py-0.5 text-[11px] font-bold text-[#FACC15] tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main id="top" className={currentStep < 5 ? 'pb-24 lg:pb-0' : ''}>
        {/* Storefront Hero Section */}
        <section className="border-b border-white/10">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#FACC15]">
                  GÖSHT Burger &amp; Grill · 5 bosqichli konstruktor
                </p>
                <h1
                  className="font-display font-extrabold leading-[1.06] tracking-tight text-white text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
                >
                  Burgerni noldan o‘zingiz yarating
                </h1>
                <p className="max-w-lg text-[15px] leading-relaxed text-zinc-400 sm:text-base">
                  Non, olovda pishirilgan go‘sht, barra sabzavotlar, eritilgan pishloq va firma souslarini tanlang. Narx va burger ko‘rinishi har bir tanlovda jonli yangilanadi.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentStep(1);
                    scrollToBuilder();
                  }}
                  className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl bg-[#FACC15] px-6 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#EAB308]"
                >
                  Yig‘ishni boshlash
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </button>
                <a
                  href="#retseptlar"
                  className="inline-flex h-12 items-center whitespace-nowrap rounded-xl border border-white/15 bg-[#141414] px-6 text-sm font-semibold text-white transition-colors hover:border-[#FACC15]"
                >
                  Tayyor retseptlar
                </a>
              </div>

              <dl className="grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-5">
                <div>
                  <dt className="text-xs text-zinc-500">Bosqichlar</dt>
                  <dd className="mt-0.5 font-display text-xl font-bold text-white tabular-nums">5 ta</dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Mahsulotlar</dt>
                  <dd className="mt-0.5 font-display text-xl font-bold text-white tabular-nums">26+</dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Sifat</dt>
                  <dd className="mt-0.5 font-display text-xl font-bold text-[#FACC15]">100% halol</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] overflow-hidden rounded-3xl border border-white/10 bg-[#141414] sm:min-h-[340px]">
                <img
                  src={IMAGES.hero}
                  alt="GÖSHT Burger & Grill imzoli burger"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-zinc-300">Ochiq olovda pishiriladi</p>
                    <p className="font-display text-xl font-bold text-white">
                      Double Cheese Smash
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectPreset({
                        id: 'hero-double-smash',
                        name: 'Double Cheese Smash',
                        tagline: '',
                        description: '',
                        selection: {
                          breadId: 'brioche',
                          meatId: 'beef-double',
                          extraMeats: {},
                          toppings: { cheddar: 2, pickle: 1, onion: 1, lettuce: 1, tomato: 1 },
                          sauceIds: ['gosht-special', 'cheese-sauce'],
                        },
                        media: { src: IMAGES.hero, position: '50% 50%' },
                      })
                    }
                    className="whitespace-nowrap rounded-xl bg-black/70 px-4 py-2 text-xs font-semibold text-[#FACC15] backdrop-blur-sm transition-colors hover:bg-[#FACC15] hover:text-[#0A0A0A]"
                  >
                    Shu burgerdan boshlash
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main 5-Step Builder Workspace */}
        <section
          ref={builderRef}
          id="konstruktor"
          className="scroll-mt-16 py-10 sm:py-14"
        >
          <div className="mx-auto max-w-[1280px] space-y-8 px-5 sm:px-8">
            {/* Editing Banner when modifying a cart item */}
            {editingCartItemId && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FACC15]/50 bg-[#FACC15]/10 px-5 py-3 text-sm">
                <p className="font-medium text-white">
                  Siz savatchadagi <strong className="text-[#FACC15]">{selection.customName}</strong> burgerini tahrirlayapsiz.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCartItemId(null);
                    setSelection({ ...DEFAULT_SELECTION });
                  }}
                  className="text-xs font-semibold text-[#FACC15] underline-offset-4 hover:underline"
                >
                  Bekor qilish
                </button>
              </div>
            )}

            {/* 5-Step Progress Bar */}
            <ProgressStepper
              currentStep={currentStep}
              maxReachedStep={maxReachedStep}
              onSelectStep={goToStep}
            />

            {/* Step Content */}
            {currentStep === 5 ? (
              <StepFinal
                selection={selection}
                onUpdateMeta={handleUpdateMeta}
                onJumpToStep={goToStep}
                onAddToCart={handleAddToCart}
                onReset={handleReset}
                isEditingCartItem={Boolean(editingCartItemId)}
              />
            ) : (
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                <div className="space-y-8 lg:col-span-8">
                  {currentStep === 1 && (
                    <StepBread
                      selectedBreadId={selection.breadId}
                      onSelectBread={handleSelectBread}
                    />
                  )}
                  {currentStep === 2 && (
                    <StepMeat
                      selectedMeatId={selection.meatId}
                      extraMeats={selection.extraMeats}
                      onSelectMeat={handleSelectMeat}
                      onChangeExtraMeat={handleChangeExtraMeat}
                    />
                  )}
                  {currentStep === 3 && (
                    <StepToppings
                      toppings={selection.toppings}
                      onChangeTopping={handleChangeTopping}
                    />
                  )}
                  {currentStep === 4 && (
                    <StepSauces
                      selectedSauceIds={selection.sauceIds}
                      onToggleSauce={handleToggleSauce}
                    />
                  )}

                  {/* Desktop Inline Bottom Navigation */}
                  <div className="hidden items-center justify-between border-t border-white/10 pt-6 lg:flex">
                    <button
                      type="button"
                      onClick={handlePrev}
                      disabled={currentStep === 1}
                      className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-[#141414] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FACC15] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Oldingi bosqich
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#FACC15] px-7 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#EAB308]"
                    >
                      {currentStep === 4 ? 'Tayyor burgerni ko‘rish' : 'Keyingi bosqich'}
                      <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                    </button>
                  </div>
                </div>

                {/* Sticky Live Preview Panel (Desktop) */}
                <div className="hidden lg:col-span-4 lg:block">
                  <LiveSummaryPanel
                    selection={selection}
                    currentStep={currentStep}
                    onPrev={handlePrev}
                    onNext={handleNext}
                    onReset={handleReset}
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Chef Signature Presets */}
        <PresetsSection onSelectPreset={handleSelectPreset} />
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#070707] py-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 text-sm text-zinc-400 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-extrabold text-white">GÖSHT</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>Burger &amp; Grill</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <button
              type="button"
              onClick={() => scrollToBuilder()}
              className="transition-colors hover:text-[#FACC15]"
            >
              Burger konstruktor
            </button>
            <a href="#retseptlar" className="transition-colors hover:text-[#FACC15]">
              Tayyor retseptlar
            </a>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="transition-colors hover:text-[#FACC15]"
            >
              Savatcha{cartCount > 0 ? ` (${formatSom(cartSubtotal)})` : ''}
            </button>
          </div>
          <p className="text-xs text-zinc-500">© 2026 GÖSHT Burger &amp; Grill</p>
        </div>
      </footer>

      {/* Mobile Compact Sticky Step Footer (< lg, Steps 1–4, <= 12% viewport height) */}
      {currentStep < 5 && (
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/12 bg-[#0F0F10]/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-lg items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsMobilePreviewOpen(true)}
              aria-label="Jonli ko'rinishni ochish"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#18181A] text-[#FACC15]"
            >
              <Eye className="h-4.5 w-4.5" />
            </button>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] text-zinc-400">
                {currentStep}/5 · {liveStats.ingredientCount} qatlam
              </p>
              <p className="truncate font-display text-base font-extrabold text-[#FACC15] tabular-nums">
                {formatSom(liveStats.total)}
              </p>
            </div>

            {currentStep > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Orqaga"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#18181A] text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FACC15] px-4 font-display text-xs font-bold text-[#0A0A0A]"
            >
              {currentStep === 4 ? 'Yakuniy' : 'Keyingi'}
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Live Burger Preview Modal */}
      {isMobilePreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-4 backdrop-blur-xs lg:hidden"
          onClick={() => setIsMobilePreviewOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Jonli burger ko'rinishi"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/12 bg-[#141414] p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-white">Jonli ko‘rinish</h3>
                <p className="text-xs text-zinc-400 tabular-nums">
                  ~{liveStats.weightG} g · {formatSom(liveStats.total)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMobilePreviewOpen(false)}
                aria-label="Yopish"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-zinc-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#0B0B0C] p-3">
              <BurgerVisualizer selection={selection} size="compact" />
            </div>
            <div className="mt-4 max-h-36 space-y-1.5 overflow-y-auto text-xs">
              {liveStats.items.map((item) => (
                <div key={item.id} className="flex justify-between gap-3">
                  <span className="text-zinc-300">
                    {item.name}
                    {item.qty > 1 ? ` ×${item.qty}` : ''}
                  </span>
                  <span className="text-zinc-400 tabular-nums">
                    {formatSom(item.totalPrice)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onEditItem={handleEditCartItem}
        onPlaceOrder={handlePlaceOrder}
        lastOrder={lastOrder}
        onClearLastOrder={() => setLastOrder(null)}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="animate-toast-pop fixed bottom-20 left-1/2 z-50 flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#FACC15]/40 bg-[#141414] px-4 py-2.5 text-xs font-semibold text-white shadow-2xl lg:bottom-6"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FACC15] text-[#0A0A0A]">
            <Check className="h-3 w-3 stroke-[3]" />
          </span>
          {toastMessage}
        </div>
      )}
    </div>
  );
}
