type SeamVariant = 1 | 2 | 3 | 4 | 5 | 6;

interface ChamferedSeamProps {
  variant: SeamVariant;
}

export function ChamferedSeam({ variant }: ChamferedSeamProps) {
  if (variant === 1 || variant === 5) {
    const gradId = `seam-grad-${variant}`;
    return (
      <div className="relative w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block w-full h-9 sm:h-12 -mb-px">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.08" />
              <stop offset="32%" stopColor="#8B5CF6" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#C8FF00" stopOpacity="0.85" />
              <stop offset="68%" stopColor="#8B5CF6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path d="M0,48 L0,36 L420,36 L456,12 L984,12 L1020,36 L1440,36 L1440,48 Z" fill="#0B0818" />
          <path
            d="M0,36 L420,36 L456,12 L984,12 L1020,36 L1440,36"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1.5"
          />
          <rect
            x="716"
            y="8"
            width="8"
            height="8"
            transform="rotate(45 720 12)"
            fill="#07050E"
            stroke="#C8FF00"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === 2 || variant === 6) {
    const gradId = `seam-grad-${variant}`;
    return (
      <div className="relative w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block w-full h-9 sm:h-12 -mb-px">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.08" />
              <stop offset="35%" stopColor="#C8FF00" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.8" />
              <stop offset="65%" stopColor="#FF5E7E" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path d="M0,48 L0,12 L460,12 L496,36 L944,36 L980,12 L1440,12 L1440,48 Z" fill="#07050E" />
          <path
            d="M0,12 L460,12 L496,36 L944,36 L980,12 L1440,12"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1.5"
          />
          <line x1="680" y1="36" x2="760" y2="36" stroke="#C8FF00" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }

  if (variant === 3) {
    return (
      <div className="relative w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block w-full h-9 sm:h-12 -mb-px">
          <defs>
            <linearGradient id="seam-grad-3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.1" />
              <stop offset="44%" stopColor="#8B5CF6" stopOpacity="0.8" />
              <stop offset="56%" stopColor="#C8FF00" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M0,48 L0,14 L620,14 L656,38 L1440,38 L1440,48 Z" fill="#0B0818" />
          <path d="M0,14 L620,14 L656,38 L1440,38" fill="none" stroke="url(#seam-grad-3)" strokeWidth="1.5" />
          <circle cx="638" cy="26" r="3.5" fill="#07050E" stroke="#C8FF00" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block w-full h-9 sm:h-12 -mb-px">
        <defs>
          <linearGradient id="seam-grad-4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.1" />
            <stop offset="48%" stopColor="#FF5E7E" stopOpacity="0.75" />
            <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path d="M0,48 L0,38 L784,38 L820,14 L1440,14 L1440,48 Z" fill="#07050E" />
        <path d="M0,38 L784,38 L820,14 L1440,14" fill="none" stroke="url(#seam-grad-4)" strokeWidth="1.5" />
        <circle cx="802" cy="26" r="3.5" fill="#0B0818" stroke="#FF5E7E" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
