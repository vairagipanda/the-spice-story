import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Flame, Leaf, Plus, Minus, Check, ShoppingBag, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import MenuCard from '../components/MenuCard';
import { MenuItem } from '../types';
import { getMenuItems } from '../services/sheetsApi';
import { useCart } from '../context/CartContext';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [allItems, setAllItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { addToCart, updateQty, items: cartItems, itemCount, total, openCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    setImgError(false);
    getMenuItems().then(data => {
      setAllItems(data);
      setLoading(false);
    });
  }, [id]);

  const item = allItems.find(i => i.id === id);
  const inCart = cartItems.find(i => i.id === id);

  const suggested = allItems
    .filter(i => i.id !== id && i.isAvailable && i.category === item?.category)
    .slice(0, 4);

  const moreSuggestions = allItems
    .filter(i => i.id !== id && i.isAvailable && i.category !== item?.category)
    .slice(0, Math.max(0, 4 - suggested.length));

  const allSuggested = [...suggested, ...moreSuggestions];

  const handleAdd = () => {
    if (!item) return;
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center gap-4 px-4">
        <p className="font-display font-bold text-ink text-2xl">Dish not found</p>
        <Link to="/menu" className="text-brand font-bold hover:underline">
          ← Back to Menu
        </Link>
      </div>
    );
  }

  const discount = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : 0;

  return (
    <div className="bg-canvas min-h-screen transition-colors">
      <Navbar />
      <CartDrawer />

      <main className="pt-24 sm:pt-28 pb-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 bg-card hover:bg-card-hover border border-line text-ink-muted hover:text-ink text-xs font-bold px-4 py-2 rounded-full transition-colors mb-6 shadow-sm"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Dish Photo */}
          <div className="lg:col-span-6 relative rounded-[30px] overflow-hidden bg-card border border-line aspect-[4/3] sm:aspect-square lg:h-[480px] shadow-food">
            <img
              src={imgError ? '/images/full-menu-logo.jpg' : item.imageUrl}
              alt={item.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            {discount > 0 && (
              <div className="absolute top-4 left-4 bg-brand-leaf text-white font-bold text-xs px-3 py-1.5 rounded-full shadow">
                {discount}% OFF
              </div>
            )}
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 bg-black/65 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                <Star size={12} className="text-brand fill-brand" />
                {item.isFeatured ? '4.9' : '4.7'}
              </span>
              <span className="inline-flex items-center gap-1 bg-black/65 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full">
                <Clock size={12} className="text-brand" />
                Hot in 30–40 min
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-3">
              <div
                className={`w-4 h-4 rounded-[4px] border flex items-center justify-center ${
                  item.isVeg ? 'border-brand-leaf' : 'border-brand-deep'
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    item.isVeg ? 'bg-brand-leaf' : 'bg-brand-deep'
                  }`}
                />
              </div>
              <span className="text-brand text-xs font-bold uppercase tracking-wider">
                {item.category}
              </span>
              <span className="text-ink-soft">·</span>
              <span className="text-ink-muted text-xs font-medium">
                {item.isVeg ? 'Vegetarian' : 'Non-Veg'}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-ink text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4">
              {item.name}
            </h1>

            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {item.tags.map(tag => (
                  <span
                    key={tag}
                    className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full ${
                      tag === 'Bestseller'
                        ? 'bg-brand text-white'
                        : tag === 'Chef Special' || tag === 'Signature'
                        ? 'bg-brand-deep text-white'
                        : 'bg-card border border-line text-ink-muted'
                    }`}
                  >
                    {tag === 'Spicy' && <Flame size={11} />}
                    {tag === 'Veg' && <Leaf size={11} />}
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <p className="text-ink-muted text-sm sm:text-base leading-relaxed mb-7">
              {item.description}
            </p>

            {/* Price & Action Card */}
            <div className="bg-card border border-line rounded-3xl p-5 mb-6 shadow-food">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-ink-soft text-xs mb-1">Freshly plated for</p>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display font-extrabold text-ink text-3xl">
                      ₹{item.price}
                    </span>
                    {item.originalPrice && (
                      <span className="text-ink-soft text-base line-through">
                        ₹{item.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                {inCart && (
                  <div className="flex items-center gap-2 bg-panel border border-line rounded-full p-1">
                    <button
                      onClick={() => updateQty(item.id, inCart.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-ink hover:bg-card"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-bold text-ink text-sm w-5 text-center">
                      {inCart.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, inCart.quantity + 1)}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center bg-brand text-white hover:bg-brand-hover"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAdd}
                  disabled={!item.isAvailable}
                  className={`flex-1 flex items-center justify-center gap-2 font-display font-bold text-sm py-3.5 rounded-2xl transition-all ${
                    !item.isAvailable
                      ? 'bg-panel text-ink-soft cursor-not-allowed'
                      : added
                      ? 'bg-brand-leaf text-white'
                      : 'bg-brand hover:bg-brand-hover text-white shadow-[0_10px_26px_rgba(232,69,34,0.34)]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check size={17} /> Added — Good Choice!
                    </>
                  ) : (
                    <>
                      <Plus size={17} /> {inCart ? `Add Another · ₹${item.price}` : `Add to My Feast · ₹${item.price}`}
                    </>
                  )}
                </button>
                {itemCount > 0 && (
                  <button
                    onClick={openCart}
                    className="flex items-center justify-center gap-2 bg-panel hover:bg-card-hover border border-line text-ink font-bold text-sm px-5 py-3.5 rounded-2xl transition-colors"
                  >
                    <ShoppingBag size={16} /> Feast ({itemCount} · ₹{total})
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                ['Slow Cooked', 'Deep, bold flavor'],
                ['House Masala', 'Ground fresh daily'],
                ['Served Hot', 'Straight to you'],
              ].map(([title, sub]) => (
                <div
                  key={title}
                  className="bg-card border border-line rounded-2xl p-3 text-center shadow-sm"
                >
                  <p className="font-display font-bold text-ink text-xs">{title}</p>
                  <p className="text-ink-soft text-[10px] mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pairings */}
        {allSuggested.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display font-extrabold text-ink text-xl sm:text-2xl mb-5">
              Even Better <span className="font-serif italic text-brand">Together</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {allSuggested.map(s => (
                <MenuCard key={s.id} item={s} layout="row" />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default ProductPage;
