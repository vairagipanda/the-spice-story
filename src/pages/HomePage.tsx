import React from 'react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Hero from '../components/Hero';
import MenuSection from '../components/MenuSection';
import AboutSection from '../components/AboutSection';
import LocationSection from '../components/LocationSection';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  const { itemCount, total, openCart } = useCart();

  return (
    <div className="bg-canvas min-h-screen transition-colors">
      <Navbar />
      <CartDrawer />
      <main>
        <Hero />
        <MenuSection />
        <AboutSection />
        <LocationSection />
      </main>
      <Footer />
      <BottomNav />

      {/* Mobile floating cart pill */}
      {itemCount > 0 && (
        <button
          onClick={openCart}
          className="md:hidden fixed bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center justify-between gap-6 min-w-[260px] bg-brand hover:bg-brand-hover text-white font-display font-bold text-sm pl-5 pr-4 py-3.5 rounded-full shadow-[0_12px_32px_rgba(232,69,34,0.42)] hover:scale-[1.02] transition-all"
        >
          <span className="flex items-center gap-2">
            <ShoppingBag size={17} />
            My Feast
          </span>
          <span className="flex items-center gap-1.5">
            {itemCount} · ₹{total}
            <ArrowRight size={15} />
          </span>
        </button>
      )}
    </div>
  );
};

export default HomePage;
