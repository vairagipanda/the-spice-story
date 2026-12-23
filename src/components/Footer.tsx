import React, { useState } from 'react';
import { MapPin, Phone, Instagram, Facebook, Settings } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
  const [clickCount, setClickCount] = useState(0);
  const navigate = useNavigate();

  // Secret: click the logo 5 times fast to go to admin
  const handleLogoClick = () => {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 5) {
      setClickCount(0);
      navigate('/admin');
    }
    setTimeout(() => setClickCount(0), 2000);
  };

  return (
    <footer className="bg-panel border-t border-line pt-12 pb-24 md:pb-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <button onClick={handleLogoClick} className="focus:outline-none relative">
                <img
                  src="/logo.png"
                  alt="The Spice Story"
                  className="h-14 w-14 object-contain drop-shadow-[0_2px_10px_rgba(232,69,34,0.22)]"
                />
                {clickCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand rounded-full text-white text-[10px] font-bold flex items-center justify-center">
                    {clickCount}
                  </span>
                )}
              </button>
              <div>
                <p className="font-display font-extrabold text-ink text-lg leading-none">
                  The Spice Story
                </p>
                <p className="text-ink-soft text-xs mt-1">Cooked slow. Craved fast.</p>
              </div>
            </div>
            <p className="text-ink-muted text-sm leading-relaxed max-w-xs">
              Smoky handis, velvety gravies, and unapologetically bold spices — straight from our kitchen in Salt Lake.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-display font-bold text-ink text-sm mb-4">Dive In</p>
            <div className="space-y-2.5">
              <Link to="/" className="block text-ink-muted hover:text-brand text-sm transition-colors">
                Home
              </Link>
              <Link to="/menu" className="block text-ink-muted hover:text-brand text-sm transition-colors">
                Full Menu
              </Link>
              <a href="/#offers" className="block text-ink-muted hover:text-brand text-sm transition-colors">
                Hot Steals &amp; Codes
              </a>
              <a href="/#location" className="block text-ink-muted hover:text-brand text-sm transition-colors">
                Find Us &amp; Hours
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-display font-bold text-ink text-sm mb-4">Say Hi</p>
            <div className="space-y-3">
              <a
                href="tel:+919875650335"
                className="flex items-center gap-2 text-ink-muted hover:text-brand text-sm transition-colors"
              >
                <Phone size={14} className="text-brand" />
                +91 98756 50335
              </a>
              <div className="flex items-start gap-2 text-ink-muted text-sm">
                <MapPin size={14} className="text-brand mt-0.5 flex-shrink-0" />
                Sector II, Salt Lake City, Kolkata 700091
              </div>
            </div>
            <div className="flex gap-2.5 mt-4">
              <a
                href="https://wa.me/919875650335"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl bg-card hover:bg-brand-leaf hover:text-white border border-line flex items-center justify-center text-ink-muted transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-card hover:bg-brand hover:text-white border border-line flex items-center justify-center text-ink-muted transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-card hover:bg-brand hover:text-white border border-line flex items-center justify-center text-ink-muted transition-colors"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-line pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-ink-soft text-xs">© {new Date().getFullYear()} The Spice Story. Made to make you hungry.</p>
          <div className="flex items-center gap-4">
            <p className="text-ink-soft text-xs">Salt Lake City, Kolkata</p>
            <button
              onClick={() => navigate('/admin')}
              className="opacity-25 hover:opacity-80 transition-opacity text-ink-soft hover:text-brand"
              title="Staff Login"
              aria-label="Staff Login"
            >
              <Settings size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
