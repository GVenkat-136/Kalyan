import { ArrowDown } from 'lucide-react';
import { HERO_METRICS } from '../data/portfolio';
import { ChamferedSeam } from './ChamferedSeam';
import { MagneticLink } from './MagneticButton';
import { SectionCanvas } from './SectionCanvas';

export function HeroSection() {
  return (
    <section id="identity" className="relative bg-void overflow-hidden">
      {/* Animated Hero Background Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="hero-orb-a absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-violetCore/20 blur-[110px]" />
        <div className="hero-orb-b absolute top-1/3 right-1/4 w-[360px] h-[360px] rounded-full bg-coral/15 blur-[110px]" />
        <div className="hero-orb-a absolute bottom-8 left-1/2 -translate-x-1/2 w-[320px] h-[220px] rounded-full bg-volt/10 blur-[100px]" />
        <SectionCanvas mode="hero" className="absolute inset-0 w-full h-full opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/30 via-transparent to-void" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center space-y-7">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-indigoDeep/90 border border-edge backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-volt animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-violetBright">
              01 // AppSec • DevSecOps • VAPT
            </span>
          </div>

          <h1
            className="hero-stagger font-display font-extrabold text-3xl sm:text-5xl lg:text-[58px] leading-tight tracking-tight text-chalk"
            style={{ animationDelay: '0.08s' }}
          >
            Breaking Attack Surfaces.
            <span className="block mt-2 gradient-kinetic">Engineering Shift-Left Defense.</span>
          </h1>

          <p
            className="hero-stagger text-base sm:text-lg text-lavender leading-relaxed max-w-2xl mx-auto"
            style={{ animationDelay: '0.16s' }}
          >
            Security Engineer with 3+ years of experience across application security, DevSecOps,
            and vulnerability management in web, mobile, API, and network environments. I build
            automated CI/CD security gates and execute manual penetration testing to surface
            business-logic flaws and accelerate remediation in regulated enterprise systems.
          </p>

          {/* Centered Telemetry Bar */}
          <div
            className="hero-stagger grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full max-w-3xl mx-auto pt-3"
            style={{ animationDelay: '0.24s' }}
          >
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className={`bg-indigoDeep/80 border border-edge border-t-2 ${metric.accentClass} px-4 py-3.5 text-center backdrop-blur-sm`}
              >
                <p className="font-mono text-[11px] uppercase tracking-widest text-lavender">
                  {metric.label}
                </p>
                <p
                  className={`font-display text-lg font-bold mt-0.5 tabular-nums ${
                    metric.valueClass ?? 'text-chalk'
                  }`}
                >
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Centered Magnetic Action Cluster */}
          <div
            className="hero-stagger flex flex-wrap items-center justify-center gap-4 pt-2"
            style={{ animationDelay: '0.32s' }}
          >
            <MagneticLink
              href="#operations"
              className="inline-flex items-center gap-3 bg-volt hover:bg-voltHover text-void font-mono text-xs font-bold uppercase tracking-wider px-6 py-3.5 chamfer-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
            >
              <span>Explore Field Operations</span>
              <ArrowDown className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
            </MagneticLink>

            <MagneticLink
              href="#utilities"
              className="inline-flex items-center gap-3 border border-violetCore bg-indigoDeep/90 hover:border-volt text-chalk hover:text-volt font-mono text-xs font-semibold uppercase tracking-wider px-6 py-3.5 chamfer-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
            >
              <span>Inspect 5 Security Utilities</span>
            </MagneticLink>
          </div>
        </div>
      </div>

      <ChamferedSeam variant={1} />
    </section>
  );
}
