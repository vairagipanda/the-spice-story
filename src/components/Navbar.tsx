import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, MapPin, Search, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { itemCount, total, openCart } = useCart();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-canvas/90 backdrop-blur-xl border-b border-line shadow-sm'
          : 'bg-gradient-to-b from-canvas/95 via-canvas/60 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 py-2">
          {/* Transparent Logo */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none">
            <img
              src="/logo.png"
              alt="The Spice Story"
              className="h-12 w-12 sm:h-14 sm:w-14 object-contain drop-shadow-[0_3px_12px_rgba(232,69,34,0.28)] group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-[17px] sm:text-[19px] tracking-tight text-ink leading-none group-hover:text-brand transition-colors">
                The Spice Story
              </span>
              <span className="flex items-center gap-1 text-[11px] text-ink-soft font-medium mt-1 leading-none">
                <MapPin size={10} className="text-brand" />
                Salt Lake, Kolkata
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-card/85 border border-line rounded-full px-2 py-1.5 backdrop-blur-md shadow-sm">
            <Link
              to="/"
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                location.pathname === '/'
                  ? 'bg-brand text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Home
            </Link>
            <Link
              to="/menu"
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                location.pathname === '/menu'
                  ? 'bg-brand text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Menu
            </Link>
            <button
              onClick={() => scrollTo('offers')}
              className="px-4 py-1.5 rounded-full text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
            >
              Steals
            </button>
            <button
              onClick={() => scrollTo('about')}
              className="px-4 py-1.5 rounded-full text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
            >
              Story
            </button>
            <button
              onClick={() => scrollTo('location')}
              className="px-4 py-1.5 rounded-full text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
            >
              Find Us
            </button>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="w-10 h-10 rounded-full bg-card border border-line hover:border-brand/50 flex items-center justify-center text-ink-muted hover:text-brand transition-colors shadow-sm"
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link
              to="/menu"
              aria-label="Search dishes"
              className="w-10 h-10 rounded-full bg-card border border-line hover:border-brand/50 flex items-center justify-center text-ink-muted hover:text-ink transition-colors shadow-sm"
            >
              <Search size={17} />
            </Link>
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-display font-bold text-sm pl-4 pr-5 py-2.5 rounded-full transition-all shadow-[0_8px_22px_rgba(232,69,34,0.32)] hover:scale-[1.03] active:scale-[0.98]"
            >
              <ShoppingBag size={16} />
              <span>{itemCount > 0 ? `${itemCount} · ₹${total}` : 'My Feast'}</span>
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-full bg-card border border-line flex items-center justify-center text-ink-muted"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link
              to="/menu"
              aria-label="Search dishes"
              className="w-9 h-9 rounded-full bg-card border border-line flex items-center justify-center text-ink-muted"
            >
              <Search size={16} />
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="w-9 h-9 rounded-full bg-card border border-line flex items-center justify-center text-ink"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-panel/98 backdrop-blur-xl border-t border-line px-5 py-5 space-y-1.5 shadow-2xl">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block px-4 py-3 rounded-xl text-ink font-semibold hover:bg-card">Home</Link>
          <Link to="/menu" onClick={() => setMenuOpen(false)} className="block px-4 py-3 rounded-xl text-ink font-semibold hover:bg-card">Full Menu</Link>
          <button onClick={() => scrollTo('offers')} className="block w-full text-left px-4 py-3 rounded-xl text-ink font-semibold hover:bg-card">Hot Steals &amp; Codes</button>
          <button onClick={() => scrollTo('about')} className="block w-full text-left px-4 py-3 rounded-xl text-ink font-semibold hover:bg-card">Our Kitchen</button>
          <button onClick={() => scrollTo('location')} className="block w-full text-left px-4 py-3 rounded-xl text-ink font-semibold hover:bg-card">Find Us &amp; Hours</button>
          <div className="pt-2">
            <a
              href="https://wa.me/919875650335"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white font-display font-bold py-3.5 rounded-2xl transition-colors"
            >
              Order Hot on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
