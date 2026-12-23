import React from 'react';
import { Flame, Clock, ShieldCheck, Heart, Star } from 'lucide-react';

const features = [
  {
    icon: Flame,
    title: 'Whole Spices, Zero Shortcuts',
    desc: 'Freshly roasted & ground masalas — never bottled paste, never watered down.',
    bg: 'bg-brand/15 text-brand',
  },
  {
    icon: Clock,
    title: 'Cooked Hot On Your Cue',
    desc: 'Sealed in heat-locked tubs so that first puff of aroma hits right at your table.',
    bg: 'bg-brand-leaf/15 text-brand-leaf',
  },
  {
    icon: ShieldCheck,
    title: 'Skip The App Markups',
    desc: 'Order straight on WhatsApp for fresher food and real kitchen prices.',
    bg: 'bg-brand-plum/20 text-[#9B6FB5] dark:text-[#C89DE0]',
  },
  {
    icon: Heart,
    title: 'Made To Ruin Other Food',
    desc: 'Slow-simmered handi mutton, silky butter chicken & Bengal’s beloved Daab Chingri.',
    bg: 'bg-brand-deep/15 text-brand-deep dark:text-[#FF7252]',
  },
];

const AboutSection: React.FC = () => (
  <section id="about" className="py-16 sm:py-20 bg-panel border-y border-line transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Logo Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-[30px] bg-card border border-line p-8 sm:p-10 text-center overflow-hidden shadow-food">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(232,69,34,0.14),transparent_65%)]" />
            <img
              src="/logo.png"
              alt="The Spice Story"
              className="relative z-10 w-40 h-40 sm:w-48 sm:h-48 mx-auto object-contain drop-shadow-[0_14px_32px_rgba(232,69,34,0.3)] animate-float"
            />
            <div className="relative z-10 mt-6 flex items-center justify-center gap-6 pt-5 border-t border-line">
              <div>
                <p className="font-display font-extrabold text-ink text-2xl flex items-center justify-center gap-1">
                  4.8 <Star size={16} className="text-brand fill-brand" />
                </p>
                <p className="text-ink-soft text-xs mt-0.5">Average Rating</p>
              </div>
              <div className="w-px h-8 bg-line" />
              <div>
                <p className="font-display font-extrabold text-ink text-2xl">1000+</p>
                <p className="text-ink-soft text-xs mt-0.5">Empty Plates</p>
              </div>
            </div>
          </div>
        </div>

        {/* Story & Highlights */}
        <div className="lg:col-span-7">
          <p className="text-brand text-xs font-bold uppercase tracking-wider mb-2">Our Obsession</p>
          <h2 className="font-display font-extrabold text-ink text-3xl sm:text-4xl leading-tight mb-4">
            We don’t do mild. We don’t do{' '}
            <span className="font-serif italic text-brand">boring.</span>
          </h2>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed mb-8 max-w-2xl">
            Every pot at The Spice Story starts with sizzling ghee, hand-crushed whole spices, and zero patience for shortcuts. Whether you’re chasing smoky mutton at 9 PM or buttery comfort on a lazy Sunday, we’ve got your craving handled.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map(({ icon: Icon, title, desc, bg }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 bg-card border border-line hover:border-brand/35 rounded-2xl p-4 transition-colors shadow-sm"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${bg}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-ink text-sm mb-1">{title}</h3>
                  <p className="text-ink-muted text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
