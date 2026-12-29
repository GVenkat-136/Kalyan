import { NAV_ITEMS, type SectionId } from '../data/portfolio';

interface ScrollVelocityRailProps {
  activeSection: SectionId;
  progress: number;
}

const RAIL_ITEMS: { id: SectionId; title: string }[] = [
  ...NAV_ITEMS.map((item) => ({ id: item.id, title: item.title })),
  { id: 'transmission', title: 'Contact' },
];

export function ScrollVelocityRail({ activeSection, progress }: ScrollVelocityRailProps) {
  const barHeight = Math.max(12, Math.min(100, progress));

  return (
    <aside
      aria-label="Page section indicator"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3"
    >
      <span className="font-mono text-[10px] tracking-widest uppercase text-lavender [writing-mode:vertical-rl] rotate-180">
        VELOCITY
      </span>
      <div className="w-1 h-28 bg-indigoRaise relative overflow-hidden">
        <div
          className="w-full bg-gradient-to-b from-volt via-violetCore to-coral transition-all duration-150"
          style={{ height: `${barHeight}%` }}
        />
      </div>
      <div className="flex flex-col gap-2 pt-2">
        {RAIL_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              title={item.title}
              aria-label={`Jump to ${item.title}`}
              aria-current={isActive ? 'true' : undefined}
              className={`w-2.5 h-2.5 border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt ${
                isActive ? 'border-volt bg-volt' : 'border-lavender/50 hover:border-volt'
              }`}
            />
          );
        })}
      </div>
    </aside>
  );
}
