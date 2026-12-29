import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, type SectionId } from '../data/portfolio';
import { MagneticLink } from './MagneticButton';

interface NavbarProps {
  activeSection: SectionId;
  isScrolled: boolean;
}

const ALT_BG_SECTIONS = new Set<SectionId>(['operations', 'arsenal', 'transmission']);

export function Navbar({ activeSection, isScrolled }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAltBg = ALT_BG_SECTIONS.has(activeSection);

  const closeMobile = () => setMobileOpen(false);

  const headerBgClass = mobileOpen
    ? isAltBg
      ? 'bg-voidAlt/85 backdrop-blur-xl border-edge/40'
      : 'bg-void/85 backdrop-blur-xl border-edge/40'
    : isScrolled
      ? isAltBg
        ? 'bg-voidAlt/45 backdrop-blur-md border-edge/25'
        : 'bg-void/45 backdrop-blur-md border-edge/25'
      : 'bg-transparent border-transparent';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b transition-colors duration-300 ${headerBgClass}`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#identity"
          onClick={closeMobile}
          className="flex items-center gap-3 group shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
        >
          <span className="w-9 h-9 bg-volt text-void font-display font-extrabold text-sm flex items-center justify-center chamfer-sm transition-transform duration-300 group-hover:rotate-12">
            KV
          </span>
          <div className="whitespace-nowrap">
            <p className="font-display text-xs sm:text-sm font-bold tracking-wider uppercase text-chalk leading-tight">
              Kalyan Valki
            </p>
            <p className="font-mono text-[10px] tracking-widest uppercase text-lavender leading-tight">
              Security Engineer // CEH v12
            </p>
          </div>
        </a>

        {/* Desktop Kinetic Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 font-mono text-xs uppercase tracking-widest"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt ${
                  isActive ? 'text-volt' : 'text-lavender hover:text-volt'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <MagneticLink
            href="#transmission"
            className="inline-flex items-center gap-2 bg-volt hover:bg-voltHover text-void font-mono text-xs font-semibold uppercase tracking-wider px-4 py-2.5 chamfer-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
          >
            <span>Initiate Contact</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
          </MagneticLink>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle Navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 border border-edge bg-indigoDeep flex items-center justify-center text-chalk hover:border-volt transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-edge/30 bg-transparent px-5 py-5"
        >
          <div className="grid grid-cols-2 gap-3 font-mono text-xs uppercase tracking-wider">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMobile}
                className={`py-2.5 px-3 border transition-colors ${
                  activeSection === item.id
                    ? 'border-volt text-volt bg-void/50'
                    : 'border-edge text-chalk hover:border-volt hover:text-volt'
                }`}
              >
                {item.mobileLabel}
              </a>
            ))}
            <a
              href="#transmission"
              onClick={closeMobile}
              className="py-2.5 px-3 border border-volt bg-volt text-void font-semibold"
            >
              06. Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
