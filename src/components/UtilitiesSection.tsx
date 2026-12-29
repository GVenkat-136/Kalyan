import { useState, type KeyboardEvent } from 'react';
import { SECURITY_UTILITIES } from '../data/portfolio';
import { ChamferedSeam } from './ChamferedSeam';
import { SectionCanvas } from './SectionCanvas';

export function UtilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeUtility = SECURITY_UTILITIES[activeIndex] ?? SECURITY_UTILITIES[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % SECURITY_UTILITIES.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + SECURITY_UTILITIES.length) % SECURITY_UTILITIES.length);
    }
  };

  return (
    <section id="utilities" className="relative bg-void">
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="hero-orb-a absolute -top-16 right-1/4 w-[380px] h-[380px] rounded-full bg-volt/10 blur-[110px]" />
        <div className="hero-orb-b absolute bottom-10 left-10 w-[360px] h-[360px] rounded-full bg-violetCore/15 blur-[120px]" />
        <SectionCanvas mode="radar" className="absolute inset-0 w-full h-full opacity-75" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-volt">
              03 // Innovations &amp; Custom Tooling
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-chalk mt-2">
              Engineered Security Utilities
            </h2>
          </div>
          <p className="text-sm sm:text-base text-lavender max-w-md">
            Custom-built automation, offensive scanners, and ML/LLM-driven security utilities
            engineered to eliminate manual bottlenecks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Selector List */}
          <div
            className="lg:col-span-5 flex flex-col gap-2.5"
            role="tablist"
            aria-label="Engineered Security Utilities"
            onKeyDown={handleKeyDown}
          >
            {SECURITY_UTILITIES.map((util, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={util.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`utility-panel-${util.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-4 border font-mono transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt ${
                    isActive
                      ? 'border-volt bg-volt text-void'
                      : 'border-edge bg-indigoDeep hover:border-volt text-chalk'
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`text-[11px] uppercase tracking-widest block ${
                        isActive ? 'opacity-80' : 'text-lavender'
                      }`}
                    >
                      {util.tabIndex}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base block truncate">
                      {util.tabLabel}
                    </span>
                  </div>
                  <span
                    className={`text-lg shrink-0 ${isActive ? 'font-bold' : 'text-lavender'}`}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Detail Stage */}
          <div
            id={`utility-panel-${activeUtility.id}`}
            role="tabpanel"
            className="lg:col-span-7 bg-indigoDeep border border-violetCore/50 p-6 sm:p-8 chamfer-box flex flex-col justify-between relative overflow-hidden"
          >
            <div key={activeUtility.id} className="space-y-6 relative z-10 stage-enter">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-volt">
                  {activeUtility.badge}
                </span>
                <span className="font-mono text-xs text-lavender tabular-nums">
                  {activeUtility.indexText}
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-chalk">
                {activeUtility.title}
              </h3>

              <p className="text-base sm:text-lg text-lavender leading-relaxed">
                {activeUtility.description}
              </p>

              {/* Morphing Architectural Visual */}
              <div className="bg-void border border-edge p-4">
                <p className="font-mono text-[11px] uppercase tracking-widest text-lavender mb-3">
                  ARCHITECTURE SIGNAL
                </p>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="px-3 py-1.5 bg-indigoRaise border border-volt/50 text-volt">
                    {activeUtility.flow[0]}
                  </span>
                  <span className="text-lavender" aria-hidden="true">
                    →
                  </span>
                  <span className="px-3 py-1.5 bg-indigoRaise border border-violetCore/50 text-chalk">
                    {activeUtility.flow[1]}
                  </span>
                  <span className="text-lavender" aria-hidden="true">
                    →
                  </span>
                  <span className="px-3 py-1.5 bg-indigoRaise border border-coral/50 text-coral">
                    {activeUtility.flow[2]}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-edge flex flex-wrap items-center justify-between gap-3 font-mono text-xs relative z-10">
              <span className="text-violetBright">{activeUtility.tags}</span>
              <span className="text-volt">CUSTOM BUILT</span>
            </div>
          </div>
        </div>
      </div>

      <ChamferedSeam variant={3} />
    </section>
  );
}
