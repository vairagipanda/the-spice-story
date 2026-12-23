import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Search, Flame, ShoppingBag, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { itemCount, openCart } = useCart();

  const isHome = location.pathname === '/';
  const isMenu = location.pathname === '/menu';

  const scrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const tabClass = (active: boolean) =>
    `relative flex flex-col items-center justify-center gap-1 flex-1 py-2 text-[11px] font-semibold transition-colors ${
      active ? 'text-brand' : 'text-ink-soft hover:text-ink'
    }`;

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-panel/95 backdrop-blur-xl border-t border-line safe-bottom shadow-[0_-8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="flex items-center justify-around px-2 pt-1">
        <Link to="/" className={tabClass(isHome)}>
          <Home size={20} strokeWidth={isHome ? 2.4 : 1.9} />
          <span>Home</span>
        </Link>

        <Link to="/menu" className={tabClass(isMenu)}>
          <Search size={20} strokeWidth={isMenu ? 2.4 : 1.9} />
          <span>Menu</span>
        </Link>

        <button onClick={() => scrollTo('offers')} className={tabClass(false)}>
          <Flame size={20} strokeWidth={1.9} />
          <span>Steals</span>
        </button>

        <button onClick={() => scrollTo('location')} className={tabClass(false)}>
          <MapPin size={20} strokeWidth={1.9} />
          <span>Visit</span>
        </button>

        <button onClick={openCart} className={tabClass(itemCount > 0)}>
          <div className="relative">
            <ShoppingBag size={20} strokeWidth={itemCount > 0 ? 2.4 : 1.9} />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 bg-brand text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow">
                {itemCount}
              </span>
            )}
          </div>
          <span>Feast</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
