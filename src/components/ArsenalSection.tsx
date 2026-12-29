import { useState } from 'react';
import { ARSENAL_FILTERS, ARSENAL_ITEMS, type ArsenalCategory } from '../data/portfolio';
import { ChamferedSeam } from './ChamferedSeam';
import { SectionCanvas } from './SectionCanvas';

const ACCENT_STYLES = {
  volt: {
    border: 'border-l-volt',
    text: 'text-volt',
  },
  violet: {
    border: 'border-l-violetCore',
    text: 'text-violetBright',
  },
  coral: {
    border: 'border-l-coral',
    text: 'text-coral',
  },
} as const;

export function ArsenalSection() {
  const [filter, setFilter] = useState<ArsenalCategory>('all');

  const visibleItems =
    filter === 'all' ? ARSENAL_ITEMS : ARSENAL_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="arsenal" className="relative bg-voidAlt">
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="hero-orb-b absolute top-12 left-1/3 w-[380px] h-[380px] rounded-full bg-violetCore/15 blur-[110px]" />
        <div className="hero-orb-a absolute bottom-12 right-12 w-[340px] h-[340px] rounded-full bg-coral/10 blur-[110px]" />
        <SectionCanvas mode="matrix" className="absolute inset-0 w-full h-full opacity-75" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-volt">
              04 // Technical Competencies
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-chalk mt-2">
              Security Arsenal
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div className="flex flex-wrap gap-2 font-mono text-xs" role="group" aria-label="Filter security arsenal">
            {ARSENAL_FILTERS.map((opt) => {
              const isActive = opt.id === filter;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(opt.id)}
                  className={`px-3.5 py-2 uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt ${
                    isActive
                      ? 'bg-volt text-void font-bold border border-volt'
                      : 'bg-indigoDeep border border-edge text-lavender hover:border-volt hover:text-volt'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical 2-Column Kinetic Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleItems.map((item) => {
            const accent = ACCENT_STYLES[item.accent];
            return (
              <div
                key={item.id}
                className={`p-5 bg-indigoDeep border border-edge border-l-4 ${accent.border} stage-enter`}
              >
                <p className={`font-mono text-xs uppercase tracking-widest ${accent.text}`}>
                  {item.title}
                </p>
                <p className="text-sm sm:text-base text-chalk mt-2 leading-relaxed">{item.items}</p>
              </div>
            );
          })}
        </div>
      </div>

      <ChamferedSeam variant={4} />
    </section>
  );
}
