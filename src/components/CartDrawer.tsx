import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Tag,
  CheckCircle,
  XCircle,
  Loader2,
  MapPin,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { validateDiscount } from '../services/sheetsApi';
import { DiscountCode } from '../types';

const DEMO_CODES: Record<string, DiscountCode> = {
  SPICE10: {
    id: '1',
    code: 'SPICE10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 200,
    isActive: true,
    description: '10% off on orders above ₹200',
  },
  WELCOME20: {
    id: '2',
    code: 'WELCOME20',
    discountType: 'percentage',
    discountValue: 20,
    minOrderAmount: 300,
    isActive: true,
    description: '20% off for new customers',
  },
  FLAT50: {
    id: '3',
    code: 'FLAT50',
    discountType: 'fixed',
    discountValue: 50,
    minOrderAmount: 250,
    isActive: true,
    description: '₹50 flat off on orders above ₹250',
  },
};

const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    updateQty,
    removeFromCart,
    clearCart,
    appliedDiscount,
    setAppliedDiscount,
    subtotal,
    discountAmount,
    total,
    itemCount,
  } = useCart();

  const [codeInput, setCodeInput] = useState('');
  const [note, setNote] = useState('');
  const [validating, setValidating] = useState(false);
  const [codeError, setCodeError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeCart]);

  const handleApplyCode = async (overrideCode?: string) => {
    const raw = (overrideCode ?? codeInput).toUpperCase().trim();
    if (!raw) return;
    setValidating(true);
    setCodeError('');
    setAppliedDiscount(null);

    try {
      const result = await validateDiscount(raw);
      if (result) {
        if (result.minOrderAmount > subtotal) {
          setCodeError(`Add ₹${result.minOrderAmount - subtotal} more to unlock ${raw}`);
        } else {
          setAppliedDiscount(result);
          setCodeInput('');
        }
      } else if (DEMO_CODES[raw]) {
        const d = DEMO_CODES[raw];
        if (d.minOrderAmount > subtotal) {
          setCodeError(`Add ₹${d.minOrderAmount - subtotal} more to unlock ${raw}`);
        } else {
          setAppliedDiscount(d);
          setCodeInput('');
        }
      } else {
        setCodeError('Invalid or expired promo code.');
      }
    } catch {
      const d = DEMO_CODES[raw];
      if (d && d.minOrderAmount <= subtotal) {
        setAppliedDiscount(d);
        setCodeInput('');
      } else if (d) {
        setCodeError(`Add ₹${d.minOrderAmount - subtotal} more to unlock ${raw}`);
      } else {
        setCodeError('Invalid or expired promo code.');
      }
    }
    setValidating(false);
  };

  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;
    const lines = items.map(i => `• ${i.name} x${i.quantity} — ₹${i.price * i.quantity}`).join('\n');
    const discountLine = appliedDiscount
      ? `\n🏷️ Promo (${appliedDiscount.code}): -₹${discountAmount}`
      : '';
    const noteLine = note.trim() ? `\n📝 Chef note: ${note.trim()}` : '';
    const msg = `Hi! I'd like to fire up this order from *The Spice Story*:\n\n${lines}${discountLine}${noteLine}\n\n*Total: ₹${total}*\n\nPlease confirm! Thank you!`;
    window.open(`https://wa.me/919875650335?text=${encodeURIComponent(msg)}`, '_blank');
    clearCart();
    setNote('');
    closeCart();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={closeCart}
        />
      )}

      <aside
        aria-label="Your Feast"
        className={`fixed top-0 right-0 h-full w-full max-w-md z-50 bg-canvas border-l border-line shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-panel">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand/15 text-brand flex items-center justify-center">
              <ShoppingBag size={18} />
            </div>
            <div>
              <h2 className="font-display font-extrabold text-ink text-lg leading-tight">Your Feast</h2>
              <p className="text-ink-soft text-xs">
                {itemCount} {itemCount === 1 ? 'dish' : 'dishes'} waiting to sizzle
              </p>
            </div>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close order drawer"
            className="w-9 h-9 rounded-full bg-card border border-line hover:border-brand/40 flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* ETA strip */}
        {items.length > 0 && (
          <div className="mx-5 mt-4 p-3.5 rounded-2xl bg-card border border-line flex items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <MapPin size={16} className="text-brand flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-ink-soft">Cooking fresh at</p>
                <p className="text-xs font-bold text-ink truncate">Sector II, Salt Lake, Kolkata</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-brand bg-brand/10 px-2.5 py-1 rounded-full flex-shrink-0">
              <Clock size={12} />
              <span>30–40 min</span>
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-16 h-16 rounded-3xl bg-card border border-line flex items-center justify-center mb-4 shadow-sm">
                <ShoppingBag size={28} className="text-ink-soft" />
              </div>
              <p className="font-display font-extrabold text-ink text-lg mb-1.5">Nothing sizzling yet</p>
              <p className="text-ink-muted text-sm mb-6 max-w-[240px]">
                Pick a curry, biryani, or smoky handi special and treat yourself properly.
              </p>
              <button
                onClick={closeCart}
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-display font-bold text-sm px-6 py-3 rounded-full transition-all shadow-md"
              >
                Feed Me <ChevronRight size={16} />
              </button>
            </div>
          ) : (
            <>
              {items.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 bg-card border border-line rounded-2xl p-3 shadow-sm"
                >
                  <img
                    src={item.imageUrl || '/images/full-menu-logo.jpg'}
                    alt={item.name}
                    onError={e => {
                      (e.target as HTMLImageElement).src = '/images/full-menu-logo.jpg';
                    }}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display font-bold text-ink text-sm truncate">
                        {item.name}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-ink-soft hover:text-red-500 transition-colors flex-shrink-0 p-0.5"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-ink-soft text-xs mt-0.5">₹{item.price} each</p>
                    <div className="flex items-center justify-between mt-2.5">
                      <span className="font-display font-extrabold text-ink text-sm">
                        ₹{item.price * item.quantity}
                      </span>
                      <div className="flex items-center gap-2 bg-panel rounded-full border border-line px-1 py-0.5">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-6 h-6 rounded-full flex items-center justify-center text-ink hover:bg-card transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-bold text-ink text-xs w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-6 h-6 rounded-full flex items-center justify-center bg-brand text-white hover:bg-brand-hover transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-1">
                <input
                  type="text"
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="Whisper to the chef (extra spicy, extra gravy...)"
                  className="w-full bg-card border border-line focus:border-brand text-ink placeholder-ink-soft rounded-xl px-3.5 py-2.5 text-xs outline-none transition-colors"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-line px-5 py-4 space-y-3.5 bg-panel safe-bottom">
            {appliedDiscount ? (
              <div className="flex items-center justify-between bg-brand-leaf/15 border border-brand-leaf/40 rounded-xl px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-brand-leaf dark:text-[#4CD168] text-xs font-semibold">
                  <CheckCircle size={15} />
                  <span>
                    <strong>{appliedDiscount.code}</strong> unlocked · You save ₹{discountAmount}
                  </span>
                </div>
                <button
                  onClick={() => setAppliedDiscount(null)}
                  className="text-ink-soft hover:text-ink transition-colors"
                  aria-label="Remove promo code"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
                    <input
                      type="text"
                      value={codeInput}
                      onChange={e => {
                        setCodeInput(e.target.value.toUpperCase());
                        setCodeError('');
                      }}
                      onKeyDown={e => e.key === 'Enter' && handleApplyCode()}
                      placeholder="Promo code"
                      className="w-full bg-card border border-line focus:border-brand text-ink placeholder-ink-soft rounded-xl pl-9 pr-3 py-2.5 text-xs outline-none tracking-wider uppercase"
                    />
                  </div>
                  <button
                    onClick={() => handleApplyCode()}
                    disabled={validating || !codeInput.trim()}
                    className="bg-card border border-line hover:bg-brand hover:border-brand hover:text-white text-ink font-bold text-xs px-4 py-2.5 rounded-xl transition-colors disabled:opacity-40 flex items-center gap-1.5"
                  >
                    {validating ? <Loader2 size={13} className="animate-spin" /> : null}
                    Apply
                  </button>
                </div>
                {codeError ? (
                  <p className="flex items-center gap-1.5 text-red-500 text-[11px] mt-1.5 font-medium">
                    <XCircle size={12} /> {codeError}
                  </p>
                ) : (
                  <div className="flex items-center gap-1.5 mt-2 overflow-x-auto no-scrollbar">
                    {Object.keys(DEMO_CODES).map(code => (
                      <button
                        key={code}
                        onClick={() => handleApplyCode(code)}
                        className="text-[10px] font-bold tracking-wider text-brand bg-brand/10 hover:bg-brand/20 border border-brand/25 px-2.5 py-1 rounded-full transition-colors whitespace-nowrap"
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-brand-leaf dark:text-[#4CD168] font-medium">
                  <span>Steal ({appliedDiscount?.code})</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between font-display font-extrabold text-ink text-base pt-2 border-t border-line">
                <span>Total</span>
                <span className="text-brand">₹{total}</span>
              </div>
            </div>

            <button
              onClick={handleWhatsAppOrder}
              className="w-full flex items-center justify-center gap-2.5 bg-brand hover:bg-brand-hover text-white font-display font-bold text-sm py-3.5 rounded-2xl transition-all shadow-[0_10px_26px_rgba(232,69,34,0.34)] hover:scale-[1.01] active:scale-[0.99]"
            >
              Fire It Up on WhatsApp · ₹{total}
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
