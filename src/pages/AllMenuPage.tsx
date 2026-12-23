import React, { useState, useEffect } from 'react';
import { Loader2, ShoppingBag, Search, X, ArrowRight, Leaf, LayoutGrid, List } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Footer from '../components/Footer';
import MenuCard from '../components/MenuCard';
import CartDrawer from '../components/CartDrawer';
import { MenuItem } from '../types';
import { getMenuItems } from '../services/sheetsApi';
import { useCart } from '../context/CartContext';

const CATEGORIES = ['All', 'Chicken', 'Mutton', 'Biryani', 'Seafood', 'Vegetarian'];

const AllMenuPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'row'>('grid');
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const { itemCount, total, openCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    getMenuItems().then(data => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const handleSearchChange = (val: string) => {
    setSearch(val);
    if (val.trim()) setSearchParams({ q: val });
    else setSearchParams({});
  };

  const filtered = items
    .filter(i => i.isAvailable)
    .filter(i => activeCategory === 'All' || i.category === activeCategory)
    .filter(i => !vegOnly || i.isVeg)
    .filter(
      i =>
        !search.trim() ||
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.category.toLowerCase().includes(search.toLowerCase()) ||
        i.description?.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="bg-canvas min-h-screen transition-colors">
      <Navbar />
      <CartDrawer />

      <main className="pt-24 sm:pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-brand text-xs font-bold uppercase tracking-wider mb-1">Full Spread</p>
            <h1 className="font-display font-extrabold text-ink text-3xl sm:text-4xl">
              Follow Your <span className="font-serif italic text-brand">Craving</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setVegOnly(v => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors ${
                vegOnly
                  ? 'bg-brand-leaf/15 border-brand-leaf text-brand-leaf'
                  : 'bg-card border-line text-ink-muted hover:text-ink'
              }`}
            >
              <Leaf size={13} /> Veg Only
            </button>
            <div className="flex items-center bg-card border border-line rounded-full p-1">
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === 'grid' ? 'bg-brand text-white' : 'text-ink-soft hover:text-ink'
                }`}
              >
                <LayoutGrid size={14} />
              </button>
              <button
                onClick={() => setViewMode('row')}
                aria-label="List view"
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === 'row' ? 'bg-brand text-white' : 'text-ink-soft hover:text-ink'
                }`}
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative max-w-2xl mb-5">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            type="text"
            value={search}
            onChange={e => handleSearchChange(e.target.value)}
            placeholder="Try butter chicken, smoky mutton, biryani..."
            className="w-full bg-card border border-line focus:border-brand text-ink placeholder-ink-soft rounded-2xl pl-11 pr-10 py-3.5 text-sm outline-none transition-colors shadow-sm"
          />
          {search && (
            <button
              onClick={() => handleSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft hover:text-ink"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs sm:text-sm font-bold px-4 py-2 rounded-full border transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-brand border-brand text-white shadow-[0_6px_18px_rgba(232,69,34,0.28)]'
                  : 'bg-card border-line text-ink-muted hover:border-brand/45 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-ink-soft text-xs font-medium mb-5">
          {loading
            ? 'Warming up the menu...'
            : `${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'}${
                activeCategory !== 'All' ? ` in ${activeCategory}` : ''
              }`}
        </p>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={36} className="text-brand animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-card border border-line rounded-3xl py-16 px-6 text-center shadow-sm">
            <p className="font-display font-bold text-ink text-xl mb-1.5">Nothing matches that craving</p>
            <p className="text-ink-muted text-sm mb-5">Reset your filters and let something else tempt you.</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setVegOnly(false);
                handleSearchChange('');
              }}
              className="bg-brand hover:bg-brand-hover text-white font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
            >
              Show Everything
            </button>
          </div>
        ) : viewMode === 'row' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filtered.map(item => (
              <MenuCard key={item.id} item={item} layout="row" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>

      {itemCount > 0 && (
        <button
          onClick={openCart}
          className="md:hidden fixed bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center justify-between gap-6 min-w-[260px] bg-brand hover:bg-brand-hover text-white font-display font-bold text-sm pl-5 pr-4 py-3.5 rounded-full shadow-[0_12px_32px_rgba(232,69,34,0.42)] hover:scale-[1.02] transition-all"
        >
          <span className="flex items-center gap-2">
            <ShoppingBag size={17} /> My Feast
          </span>
          <span className="flex items-center gap-1.5">
            {itemCount} · ₹{total}
            <ArrowRight size={15} />
          </span>
        </button>
      )}

      <Footer />
      <BottomNav />
    </div>
  );
};

export default AllMenuPage;
