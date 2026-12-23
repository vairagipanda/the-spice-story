import React, { useState } from 'react';
import { Star, Plus, Minus, Check, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';

interface MenuCardProps {
  item: MenuItem;
  layout?: 'grid' | 'row';
}

const MenuCard: React.FC<MenuCardProps> = ({ item, layout = 'grid' }) => {
  const { addToCart, items, updateQty } = useCart();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const inCart = items.find(i => i.id === item.id);
  const discount = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleStep = (e: React.MouseEvent, delta: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inCart) return;
    updateQty(item.id, inCart.quantity + delta);
  };

  if (layout === 'row') {
    return (
      <Link
        to={`/dish/${item.id}`}
        className="group flex items-center gap-3.5 bg-card hover:bg-card-hover border border-line hover:border-brand/40 rounded-2xl p-3 transition-all shadow-sm"
      >
        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-panel">
          <img
            src={imgError ? '/images/full-menu-logo.jpg' : item.imageUrl}
            alt={item.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-1.5 left-1.5">
            <div
              className={`w-3.5 h-3.5 rounded-[3px] border bg-black/55 flex items-center justify-center ${
                item.isVeg ? 'border-brand-leaf' : 'border-brand-deep'
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  item.isVeg ? 'bg-brand-leaf' : 'bg-brand-deep'
                }`}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-ink text-[15px] truncate group-hover:text-brand transition-colors">
            {item.name}
          </h3>
          <p className="text-ink-muted text-xs line-clamp-2 mt-0.5 leading-relaxed">
            {item.description}
          </p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display font-extrabold text-ink text-[15px]">₹{item.price}</span>
              {item.originalPrice && (
                <span className="text-ink-soft text-xs line-through">₹{item.originalPrice}</span>
              )}
              {item.tags?.[0] && (
                <span className="ml-1 text-[10px] font-bold text-brand bg-brand/10 px-2 py-0.5 rounded-full">
                  {item.tags[0]}
                </span>
              )}
            </div>

            {inCart ? (
              <div
                onClick={e => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="flex items-center gap-1.5 bg-panel border border-brand/40 rounded-full p-0.5"
              >
                <button
                  onClick={e => handleStep(e, -1)}
                  aria-label="Decrease quantity"
                  className="w-6 h-6 rounded-full flex items-center justify-center text-ink hover:bg-card"
                >
                  <Minus size={12} />
                </button>
                <span className="text-xs font-bold text-ink w-4 text-center">{inCart.quantity}</span>
                <button
                  onClick={e => handleStep(e, 1)}
                  aria-label="Increase quantity"
                  className="w-6 h-6 rounded-full flex items-center justify-center bg-brand text-white hover:bg-brand-hover"
                >
                  <Plus size={12} />
                </button>
              </div>
            ) : (
              <button
                onClick={handleAdd}
                disabled={!item.isAvailable}
                aria-label={`Add ${item.name} to cart`}
                className="w-8 h-8 rounded-full bg-brand hover:bg-brand-hover text-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 disabled:opacity-40 shadow-sm"
              >
                {added ? <Check size={15} /> : <Plus size={16} />}
              </button>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/dish/${item.id}`}
      className="group relative flex flex-col bg-card hover:bg-card-hover rounded-3xl overflow-hidden border border-line hover:border-brand/45 transition-all duration-300 hover:-translate-y-1.5 shadow-food"
    >
      {/* Lush full-bleed photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-panel">
        <img
          src={imgError ? '/images/full-menu-logo.jpg' : item.imageUrl}
          alt={item.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {discount > 0 && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-brand-leaf text-white shadow">
              {discount}% OFF
            </span>
          )}
          {item.tags?.[0] && (
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md shadow ${
                item.tags[0] === 'Bestseller'
                  ? 'bg-brand text-white'
                  : item.tags[0] === 'Chef Special' || item.tags[0] === 'Signature'
                  ? 'bg-brand-deep text-white'
                  : 'bg-black/60 text-white border border-white/15'
              }`}
            >
              {item.tags[0] === 'Spicy' && <Flame size={10} />}
              {item.tags[0]}
            </span>
          )}
        </div>

        {/* Veg / Non-veg */}
        <div className="absolute top-3 right-3">
          <div
            className={`w-5 h-5 rounded-md border bg-black/55 backdrop-blur-sm flex items-center justify-center ${
              item.isVeg ? 'border-brand-leaf' : 'border-brand-deep'
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full ${
                item.isVeg ? 'bg-brand-leaf' : 'bg-brand-deep'
              }`}
            />
          </div>
        </div>

        {/* Rating pill */}
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 bg-black/65 backdrop-blur-md rounded-full px-2.5 py-1 text-[11px] font-semibold text-white">
          <Star size={11} className="text-brand fill-brand" />
          <span>{item.isFeatured ? '4.9' : '4.7'}</span>
          <span className="text-white/45 mx-0.5">·</span>
          <span className="text-white/85">{item.category}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="font-display font-extrabold text-ink text-lg leading-snug mb-1 group-hover:text-brand transition-colors">
          {item.name}
        </h3>
        <p className="text-ink-muted text-xs leading-relaxed line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-line">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-extrabold text-ink text-xl">₹{item.price}</span>
            {item.originalPrice && (
              <span className="text-ink-soft text-xs line-through">₹{item.originalPrice}</span>
            )}
          </div>

          {inCart ? (
            <div
              onClick={e => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="flex items-center gap-1.5 bg-panel border border-brand/45 rounded-full p-1"
            >
              <button
                onClick={e => handleStep(e, -1)}
                aria-label="Decrease quantity"
                className="w-7 h-7 rounded-full flex items-center justify-center text-ink hover:bg-card transition-colors"
              >
                <Minus size={13} />
              </button>
              <span className="text-xs font-bold text-ink w-4 text-center">{inCart.quantity}</span>
              <button
                onClick={e => handleStep(e, 1)}
                aria-label="Increase quantity"
                className="w-7 h-7 rounded-full flex items-center justify-center bg-brand text-white hover:bg-brand-hover transition-colors"
              >
                <Plus size={13} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              disabled={!item.isAvailable}
              aria-label={`Add ${item.name} to cart`}
              className={`flex items-center gap-1.5 font-display font-bold text-xs px-4 py-2.5 rounded-full transition-all ${
                !item.isAvailable
                  ? 'bg-panel text-ink-soft cursor-not-allowed'
                  : added
                  ? 'bg-brand-leaf text-white scale-95'
                  : 'bg-brand hover:bg-brand-hover text-white shadow-[0_6px_18px_rgba(232,69,34,0.3)] hover:scale-105'
              }`}
            >
              {added ? (
                <>
                  <Check size={14} /> Yum!
                </>
              ) : (
                <>
                  <Plus size={14} /> Add
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default MenuCard;
