import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, Clock, Flame, ArrowRight } from 'lucide-react';

const heroDishes = [
  {
    id: '5',
    image: '/images/hero-kalabhuna.jpg',
    name: 'Mutton Kalabhuna',
    subtitle: 'Slow-charred, dark, glossy & unapologetically bold',
    price: 400,
    rating: '4.9',
    tag: 'Crowd Obsession',
  },
  {
    id: '1',
    image: '/images/hero-butter-chicken.jpg',
    name: 'Butter Chicken',
    subtitle: 'Velvety makhani drenched over smoky tandoori chicken',
    price: 280,
    rating: '4.8',
    tag: 'Dangerously Creamy',
  },
  {
    id: '4',
    image: '/images/hero-champaran.jpg',
    name: 'Mutton Champaran',
    subtitle: 'Fall-off-the-bone magic sealed inside a clay handi',
    price: 420,
    rating: '4.9',
    tag: 'Slow-Cooked Gold',
  },
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % heroDishes.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const active = heroDishes[current];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/menu?q=${encodeURIComponent(q)}` : '/menu');
  };

  return (
    <section className="relative pt-24 pb-10 sm:pt-32 sm:pb-16 overflow-hidden bg-canvas transition-colors">
      {/* Warm appetizing ambient glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-brand/15 dark:bg-brand/12 blur-[120px]" />
      <div className="pointer-events-none absolute top-36 -left-32 w-[340px] h-[340px] rounded-full bg-brand-warm/25 dark:bg-brand-deep/10 blur-[110px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-card border border-line rounded-full px-3.5 py-1.5 mb-5 shadow-sm">
              <Flame size={13} className="text-brand fill-brand" />
              <span className="text-xs font-semibold text-ink-muted">
                Piping hot right now · Salt Lake, Kolkata
              </span>
            </div>

            <h1 className="font-display font-extrabold text-ink text-4xl sm:text-5xl lg:text-[58px] leading-[1.06] tracking-tight mb-4">
              Craving something{' '}
              <span className="font-serif italic font-bold text-brand">
                dangerously good?
              </span>
            </h1>

            <p className="text-ink-muted text-base sm:text-lg leading-relaxed max-w-lg mb-7">
              Glossy gravies, smoky handi mutton, saffron-kissed biryani — slow-cooked fresh to ruin all other dinners for you.
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="flex items-center gap-2.5 max-w-lg mb-6">
              <div className="flex-1 flex items-center gap-3 bg-card border border-line focus-within:border-brand rounded-2xl px-4 py-3.5 shadow-sm transition-colors">
                <Search size={18} className="text-ink-soft flex-shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Try butter chicken, smoky mutton, biryani..."
                  className="w-full bg-transparent text-ink placeholder-ink-soft text-sm outline-none"
                />
              </div>
              <button
                type="submit"
                aria-label="Filter menu"
                className="w-12 h-12 rounded-2xl bg-brand hover:bg-brand-hover text-white flex items-center justify-center flex-shrink-0 shadow-[0_8px_24px_rgba(232,69,34,0.34)] transition-all hover:scale-[1.04] active:scale-[0.96]"
              >
                <SlidersHorizontal size={18} />
              </button>
            </form>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <button
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-display font-bold text-sm px-6 py-3.5 rounded-full transition-all shadow-[0_10px_28px_rgba(232,69,34,0.34)] hover:scale-[1.03]"
              >
                Feed Me Now <ArrowRight size={16} />
              </button>
              <a
                href="https://wa.me/919875650335"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-card hover:bg-card-hover border border-line text-ink font-semibold text-sm px-6 py-3.5 rounded-full transition-colors shadow-sm"
              >
                Order on WhatsApp
              </a>
            </div>

            {/* Social proof */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-ink-muted">
              <div className="flex items-center gap-1.5">
                <Star size={14} className="text-brand fill-brand" />
                <span className="font-bold text-ink">4.8</span>
                <span>from 1,000+ obsessed foodies</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-brand" />
                <span>Hot in 30–40 min</span>
              </div>
            </div>
          </div>

          {/* Right column: Lush Spotlight Dish Card */}
          <div className="lg:col-span-6">
            <div
              onClick={() => navigate(`/dish/${active.id}`)}
              className="group cursor-pointer relative rounded-[30px] overflow-hidden bg-card border border-line shadow-food"
            >
              <div className="relative h-[320px] sm:h-[420px] lg:h-[460px]">
                {heroDishes.map((dish, idx) => (
                  <img
                    key={dish.id}
                    src={dish.image}
                    alt={dish.name}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                      idx === current ? 'opacity-100 scale-100 group-hover:scale-105' : 'opacity-0 scale-105'
                    }`}
                  />
                ))}
                {/* Rich dark scrim strictly on photo for crisp overlay readability in BOTH light & dark mode */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

                {/* Top pill badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-brand text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg">
                    {active.tag}
                  </span>
                  <span className="bg-black/55 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1.5 rounded-full flex items-center gap-1">
                    <Star size={12} className="text-brand fill-brand" /> {active.rating}
                  </span>
                </div>

                {/* Transparent logo mark */}
                <div className="hidden sm:block absolute top-4 right-4 w-14 h-14 p-1.5 rounded-2xl bg-black/45 backdrop-blur-md border border-white/15">
                  <img src="/logo.png" alt="" className="w-full h-full object-contain" />
                </div>

                {/* Bottom overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-display font-extrabold text-white text-2xl sm:text-3xl leading-tight truncate">
                      {active.name}
                    </h2>
                    <p className="text-white/80 text-sm mt-1 truncate">{active.subtitle}</p>
                    <div className="flex items-center gap-1.5 mt-4" onClick={e => e.stopPropagation()}>
                      {heroDishes.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrent(idx)}
                          aria-label={`Show ${heroDishes[idx].name}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === current ? 'w-7 bg-brand' : 'w-2 bg-white/40 hover:bg-white/75'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="flex-shrink-0 bg-brand group-hover:bg-brand-hover text-white font-display font-bold text-sm px-4 py-2.5 rounded-2xl shadow-lg transition-colors">
                    ₹{active.price} · Taste it
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
