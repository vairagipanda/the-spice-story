import React, { useState, useEffect } from 'react';
import {
  Loader2,
  ArrowRight,
  Flame,
  UtensilsCrossed,
  Soup,
  Fish,
  Leaf,
  LayoutGrid,
  Tag,
  Copy,
  Check,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MenuItem } from '../types';
import { getMenuItems } from '../services/sheetsApi';
import MenuCard from './MenuCard';

const CATEGORIES = [
  { name: 'All', icon: LayoutGrid },
  { name: 'Chicken', icon: Flame },
  { name: 'Mutton', icon: Soup },
  { name: 'Biryani', icon: UtensilsCrossed },
  { name: 'Seafood', icon: Fish },
  { name: 'Vegetarian', icon: Leaf },
];

const OFFERS = [
  {
    code: 'WELCOME20',
    title: '20% OFF',
    subtitle: 'First-bite steal · orders ₹300+',
    accent: 'from-brand to-brand-deep',
  },
  {
    code: 'FLAT50',
    title: '₹50 OFF',
    subtitle: 'Instant treat · orders ₹250+',
    accent: 'from-[#2E9B47] to-[#1D6B31]',
  },
  {
    code: 'SPICE10',
    title: '10% OFF',
    subtitle: 'Any craving · orders ₹200+',
    accent: 'from-[#5F3F6E] to-[#3B2646]',
  },
];

const MenuSection: React.FC = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    getMenuItems().then(data => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const filtered = (
    activeCategory === 'All' ? items : items.filter(i => i.category === activeCategory)
  ).filter(i => i.isAvailable);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <div className="bg-canvas transition-colors">
      {/* Category Strip */}
      <section className="py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-ink text-xl sm:text-2xl">
              Pick Your Mood
            </h2>
            <Link to="/menu" className="text-brand hover:text-brand-hover text-xs sm:text-sm font-bold">
              See everything
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {CATEGORIES.map(({ name, icon: Icon }) => {
              const active = activeCategory === name;
              return (
                <button
                  key={name}
                  onClick={() => setActiveCategory(name)}
                  className={`flex flex-col items-center justify-center gap-2 min-w-[84px] sm:min-w-[104px] py-3.5 px-3 rounded-2xl border transition-all flex-shrink-0 ${
                    active
                      ? 'bg-brand border-brand text-white shadow-[0_10px_24px_rgba(232,69,34,0.3)] -translate-y-0.5'
                      : 'bg-card border-line text-ink-muted hover:border-brand/45 hover:text-ink shadow-sm'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      active ? 'bg-white/20 text-white' : 'bg-panel text-brand'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className="text-xs font-bold">{name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dishes Grid */}
      <section id="menu" className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-brand text-xs font-bold uppercase tracking-wider mb-1">
                {activeCategory === 'All' ? 'Fresh Out The Handi' : activeCategory}
              </p>
              <h2 className="font-display font-extrabold text-ink text-2xl sm:text-3xl">
                {activeCategory === 'All' ? (
                  <>
                    Too Good to <span className="font-serif italic text-brand">Share</span>
                  </>
                ) : (
                  `${activeCategory} Obsessions`
                )}
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-brand hover:text-brand-hover text-sm font-bold"
            >
              All dishes <ArrowRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 size={34} className="text-brand animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-card border border-line rounded-3xl p-10 text-center">
              <p className="text-ink-muted text-sm">Nothing sizzling in this category right now — check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filtered.slice(0, 6).map(item => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          )}

          {items.length > 6 && (
            <div className="text-center mt-10">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-card hover:bg-brand border border-line hover:border-brand text-ink hover:text-white font-display font-bold text-sm px-7 py-3.5 rounded-full transition-all shadow-sm"
              >
                Unleash the Full Menu ({items.length}) <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Hot Steals / Promo Cards */}
      <section id="offers" className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-5">
            <Flame size={19} className="text-brand fill-brand" />
            <h2 className="font-display font-extrabold text-ink text-xl sm:text-2xl">
              Hot Steals <span className="font-serif italic text-brand">(Tap to Copy)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OFFERS.map(offer => {
              const isCopied = copiedCode === offer.code;
              return (
                <button
                  key={offer.code}
                  onClick={() => handleCopy(offer.code)}
                  className="text-left relative overflow-hidden rounded-3xl bg-card border border-line p-5 flex items-center justify-between gap-4 group hover:border-brand/50 transition-all shadow-sm hover:-translate-y-0.5"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-gradient-to-br ${offer.accent} opacity-20 dark:opacity-25 blur-2xl group-hover:opacity-35 transition-opacity`}
                  />
                  <div className="relative z-10">
                    <p className="font-display font-extrabold text-ink text-2xl leading-none mb-1.5">
                      {offer.title}
                    </p>
                    <p className="text-ink-muted text-xs mb-3">{offer.subtitle}</p>
                    <span className="inline-flex items-center gap-1.5 bg-panel group-hover:bg-brand text-ink group-hover:text-white text-[11px] font-bold tracking-wider px-3 py-1.5 rounded-full transition-colors">
                      {isCopied ? (
                        <>
                          <Check size={12} /> COPIED
                        </>
                      ) : (
                        <>
                          <Copy size={11} /> {offer.code}
                        </>
                      )}
                    </span>
                  </div>
                  <div
                    className={`relative z-10 w-12 h-12 rounded-2xl bg-gradient-to-br ${offer.accent} flex items-center justify-center flex-shrink-0 text-white shadow-lg`}
                  >
                    <Tag size={20} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MenuSection;
