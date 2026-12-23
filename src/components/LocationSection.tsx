import React from 'react';
import { MapPin, Phone, MessageCircle, Clock, Navigation } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const LocationSection: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <section id="location" className="py-16 sm:py-20 bg-canvas transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-brand text-xs font-bold uppercase tracking-wider mb-1">Find The Smoke</p>
            <h2 className="font-display font-extrabold text-ink text-3xl sm:text-4xl">
              Follow Your <span className="font-serif italic text-brand">Nose</span>
            </h2>
          </div>
          <a
            href="https://maps.google.com/?q=The+Spice+Story+Salt+Lake+Kolkata"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-card hover:bg-brand border border-line hover:border-brand text-ink hover:text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all self-start sm:self-auto shadow-sm"
          >
            <Navigation size={15} /> Get Directions
          </a>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 items-stretch">
          {/* Map */}
          <div className="lg:col-span-3 relative isolate z-0 rounded-[28px] overflow-hidden border border-line bg-card h-72 lg:h-auto min-h-[340px] shadow-food">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1095.960758749162!2d88.40611997577662!3d22.490751521878853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0273000c7a065d%3A0xebbe5e469629e0af!2sThe%20Spice%20Story!5e0!3m2!1sen!2sin!4v1780482728514!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: isDark ? 'invert(92%) hue-rotate(180deg) contrast(0.95) saturate(0.6)' : 'none',
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Spice Story Location"
            />
          </div>

          {/* Info cards */}
          <div className="lg:col-span-2 flex flex-col gap-3.5">
            <div className="bg-card border border-line rounded-2xl p-4 flex items-start gap-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand/15 text-brand flex items-center justify-center flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <p className="font-display font-bold text-ink text-sm mb-1">Our Kitchen</p>
                <p className="text-ink-muted text-xs leading-relaxed">
                  Sector II, Salt Lake City<br />
                  Kolkata, West Bengal 700091
                </p>
              </div>
            </div>

            <div className="bg-card border border-line rounded-2xl p-4 flex items-start gap-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand/15 text-brand flex items-center justify-center flex-shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <p className="font-display font-bold text-ink text-sm mb-1">Ring Us</p>
                <a href="tel:+919875650335" className="text-ink-muted hover:text-brand text-xs font-semibold transition-colors">
                  +91 98756 50335
                </a>
              </div>
            </div>

            <div className="bg-card border border-line rounded-2xl p-4 flex items-start gap-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-leaf/15 text-brand-leaf flex items-center justify-center flex-shrink-0">
                <MessageCircle size={18} />
              </div>
              <div>
                <p className="font-display font-bold text-ink text-sm mb-1">WhatsApp Orders</p>
                <a
                  href="https://wa.me/919875650335"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted hover:text-brand-leaf text-xs font-semibold transition-colors"
                >
                  +91 98756 50335 · Fast reply
                </a>
              </div>
            </div>

            <div className="bg-card border border-line rounded-2xl p-4 flex items-start gap-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-plum/20 text-[#9B6FB5] dark:text-[#C89DE0] flex items-center justify-center flex-shrink-0">
                <Clock size={18} />
              </div>
              <div className="flex-1">
                <p className="font-display font-bold text-ink text-sm mb-1.5">Serving Hours</p>
                <div className="flex justify-between text-xs text-ink-muted mb-1">
                  <span>Mon – Fri</span>
                  <span className="text-ink font-semibold">12:00 PM – 10:00 PM</span>
                </div>
                <div className="flex justify-between text-xs text-ink-muted">
                  <span>Sat – Sun</span>
                  <span className="text-ink font-semibold">11:00 AM – 11:00 PM</span>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919875650335?text=Hi!%20I'm%20hungry%20and%20want%20to%20order%20from%20The%20Spice%20Story!"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto flex items-center justify-center gap-2.5 bg-brand hover:bg-brand-hover text-white font-display font-bold text-sm py-3.5 rounded-2xl transition-all shadow-[0_8px_24px_rgba(232,69,34,0.3)] hover:scale-[1.01]"
            >
              Fire Up My Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
