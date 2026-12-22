import { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  calculateBurgerStats,
  formatSom,
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
} from '../data/burgerData';
import { CartItem, OrderRecord } from '../types/burger';
import { BurgerVisualizer } from './BurgerVisualizer';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onEditItem: (item: CartItem) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  lastOrder: OrderRecord | null;
  onClearLastOrder: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onEditItem,
  onPlaceOrder,
  lastOrder,
  onClearLastOrder,
}: CartDrawerProps) {
  const [view, setView] = useState<'cart' | 'checkout'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'click' | 'payme'>('cash');
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const isFreeDelivery = deliveryType === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = items.length === 0 || isFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handleClose = () => {
    setFormError('');
    if (lastOrder) {
      onClearLastOrder();
      setView('cart');
    }
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Iltimos, ismingizni kiriting.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      setFormError('Iltimos, to‘g‘ri telefon raqamini kiriting.');
      return;
    }
    if (deliveryType === 'delivery' && address.trim().length < 5) {
      setFormError('Iltimos, yetkazib berish manzilini kiriting.');
      return;
    }

    setFormError('');
    const order: OrderRecord = {
      orderNumber: `GS-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: Date.now(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryType,
      address: deliveryType === 'delivery' ? address.trim() : 'Filialdan olib ketish',
      paymentMethod,
      items: [...items],
      subtotal,
      deliveryFee,
      total,
    };

    onPlaceOrder(order);
    setView('cart');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Savatcha"
      onClick={handleClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0F0F10] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              {lastOrder
                ? 'Buyurtma qabul qilindi'
                : view === 'checkout'
                  ? 'Buyurtmani rasmiylashtirish'
                  : 'Savatcha'}
            </h2>
            {!lastOrder && items.length > 0 && (
              <p className="mt-0.5 text-xs text-zinc-400 tabular-nums">
                {items.reduce((acc, i) => acc + i.quantity, 0)} ta burger · {formatSom(subtotal)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Savatchani yopish"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#18181A] text-zinc-300 transition-colors hover:border-[#FACC15] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {lastOrder ? (
            <div className="space-y-6 py-4">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FACC15]/15 text-[#FACC15]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <p className="text-xs font-semibold text-[#FACC15]">
                  Buyurtma #{lastOrder.orderNumber}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Rahmat, {lastOrder.customerName}!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Buyurtmangiz oshxonaga yuborildi. Operatorimiz tez orada{' '}
                  <span className="font-medium text-white">{lastOrder.phone}</span> raqamiga bog‘lanadi.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#161618] p-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Olish usuli</span>
                  <span className="text-right font-medium text-white">
                    {lastOrder.deliveryType === 'delivery' ? 'Yetkazib berish' : 'Olib ketish'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Manzil</span>
                  <span className="text-right font-medium text-white">{lastOrder.address}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">To‘lov turi</span>
                  <span className="text-right font-medium text-white">
                    {lastOrder.paymentMethod === 'cash'
                      ? 'Naqd pul'
                      : lastOrder.paymentMethod === 'click'
                        ? 'Click'
                        : 'Payme'}
                  </span>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <div className="flex justify-between font-display text-base font-bold">
                    <span className="text-white">Jami</span>
                    <span className="text-[#FACC15] tabular-nums">{formatSom(lastOrder.total)}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-2xl bg-[#FACC15] py-3.5 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#EAB308]"
              >
                Yana burger yig‘ish
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-zinc-400">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">Savatchangiz bo‘sh</h3>
              <p className="mt-1.5 max-w-xs text-sm text-zinc-400">
                5 bosqichli konstruktorda o‘zingizga yoqqan burger yig‘ing va savatchaga qo‘shing.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#EAB308]"
              >
                Konstruktorga qaytish
              </button>
            </div>
          ) : view === 'checkout' ? (
            <form id="gosht-checkout-form" onSubmit={handleSubmitOrder} className="space-y-5">
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#161618] p-1">
                <button
                  type="button"
                  onClick={() => setDeliveryType('delivery')}
                  className={`rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                    deliveryType === 'delivery'
                      ? 'bg-[#FACC15] text-[#0A0A0A]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  Yetkazib berish
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                    deliveryType === 'pickup'
                      ? 'bg-[#FACC15] text-[#0A0A0A]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  Olib ketish (0 so‘m)
                </button>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">Ismingiz *</span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Masalan: Jasur Karimov"
                  className="w-full rounded-xl border border-white/12 bg-[#161618] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-zinc-300">Telefon raqam *</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full rounded-xl border border-white/12 bg-[#161618] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none tabular-nums"
                />
              </label>

              {deliveryType === 'delivery' && (
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-zinc-300">Manzil *</span>
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Tuman, ko‘cha, uy va xonadon raqami..."
                    className="w-full resize-none rounded-xl border border-white/12 bg-[#161618] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FACC15] focus:outline-none"
                  />
                </label>
              )}

              <div className="space-y-2">
                <span className="text-xs font-medium text-zinc-300">To‘lov turi</span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'cash', label: 'Naqd pul' },
                      { id: 'click', label: 'Click' },
                      { id: 'payme', label: 'Payme' },
                    ] as const
                  ).map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
                        paymentMethod === method.id
                          ? 'border-[#FACC15] bg-[#FACC15]/15 text-[#FACC15]'
                          : 'border-white/12 bg-[#161618] text-zinc-300 hover:border-white/30'
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>

              {formError && (
                <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-200">
                  {formError}
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setView('cart');
                }}
                className="text-xs font-semibold text-zinc-400 transition-colors hover:text-white"
              >
                ← Savatchaga qaytish
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              {/* Free delivery threshold indicator */}
              <div className="rounded-2xl border border-white/10 bg-[#161618] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
                  <Truck className="h-4 w-4 shrink-0 text-[#FACC15]" />
                  {remainingForFree === 0 ? (
                    <span className="text-[#FACC15]">Sizga bepul yetkazib berish faol!</span>
                  ) : (
                    <span>
                      Bepul yetkazib berish uchun yana{' '}
                      <strong className="text-[#FACC15] tabular-nums">
                        {formatSom(remainingForFree)}
                      </strong>
                    </span>
                  )}
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#FACC15] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="space-y-4">
                {items.map((item) => {
                  const stats = calculateBurgerStats(item.selection);
                  const summary = stats.items
                    .map((i) => (i.qty > 1 ? `${i.name} ×${i.qty}` : i.name))
                    .join(', ');

                  return (
                    <li
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-[#161618] p-4"
                    >
                      <div className="flex gap-3.5">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#0B0B0C] p-1">
                          <div className="w-full scale-90">
                            <BurgerVisualizer selection={item.selection} size="compact" />
                          </div>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="truncate font-display text-base font-bold text-white">
                              {item.selection.customName || 'Mualliflik Burger'}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label="O'chirish"
                              className="text-zinc-500 transition-colors hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                            {summary}
                          </p>
                          {item.selection.note && (
                            <p className="mt-1 text-[11px] italic text-zinc-500">
                              Izoh: {item.selection.note}
                            </p>
                          )}

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label="Kamaytirish"
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0A] text-white hover:border-[#FACC15]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-bold tabular-nums text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label="Oshirish"
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FACC15] text-[#0A0A0A] hover:bg-[#EAB308]"
                              >
                                <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="font-display text-sm font-bold text-[#FACC15] tabular-nums">
                                {formatSom(item.unitPrice * item.quantity)}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onEditItem(item)}
                            className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-[#FACC15]"
                          >
                            <Pencil className="h-3 w-3" />
                            Konstruktorda tahrirlash
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky Footer Totals */}
        {!lastOrder && items.length > 0 && (
          <div className="space-y-4 border-t border-white/10 bg-[#121214] px-6 py-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Mahsulotlar</span>
                <span className="tabular-nums text-white">{formatSom(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Yetkazib berish</span>
                <span className="tabular-nums text-white">
                  {deliveryFee === 0 ? 'Bepul' : formatSom(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 font-display text-lg font-extrabold">
                <span className="text-white">Jami</span>
                <span className="text-[#FACC15] tabular-nums">{formatSom(total)}</span>
              </div>
            </div>

            {view === 'cart' ? (
              <button
                type="button"
                onClick={() => setView('checkout')}
                className="w-full rounded-2xl bg-[#FACC15] py-4 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#EAB308]"
              >
                Buyurtma berish · {formatSom(total)}
              </button>
            ) : (
              <button
                type="submit"
                form="gosht-checkout-form"
                className="w-full rounded-2xl bg-[#FACC15] py-4 font-display text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#EAB308]"
              >
                Tasdiqlash · {formatSom(total)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
