import { ENGAGEMENTS } from '../data/portfolio';
import { ChamferedSeam } from './ChamferedSeam';
import { SectionCanvas } from './SectionCanvas';
import { TiltCard } from './TiltCard';

export function OperationsSection() {
  return (
    <section id="operations" className="relative bg-voidAlt">
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="hero-orb-b absolute top-16 -left-20 w-[380px] h-[380px] rounded-full bg-coral/15 blur-[110px]" />
        <div className="hero-orb-a absolute bottom-20 right-10 w-[400px] h-[400px] rounded-full bg-violetCore/15 blur-[120px]" />
        <SectionCanvas mode="streams" className="absolute inset-0 w-full h-full opacity-75" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Command Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-volt">
              02 // Field Operations (2023–Present)
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight text-chalk">
              QualiZeal
              <span className="block text-violetBright text-xl sm:text-2xl mt-1">
                Security Engineer
              </span>
            </h2>
            <p className="text-sm sm:text-base text-lavender leading-relaxed">
              Leading end-to-end application security, DevSecOps pipeline automation, and
              penetration testing for U.S.-based enterprise platforms across regulated compliance
              and global consumer domains.
            </p>

            {/* Custom Domain Illustration: Animated Shift-Left Pipeline SVG */}
            <div className="bg-indigoDeep border border-edge p-4 chamfer-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-lavender">
                  SHIFT-LEFT FLOW
                </span>
                <span className="font-mono text-[11px] text-volt">CI/CD ACTIVE</span>
              </div>
              <svg
                viewBox="0 0 320 92"
                className="w-full h-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Shift-Left CI/CD security pipeline: Code to SAST to DAST to Production"
              >
                <path
                  d="M24 46 H296"
                  stroke="#8B5CF6"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className="pipeline-dash"
                />
                <circle cx="32" cy="46" r="14" fill="#17112E" stroke="#C8FF00" strokeWidth="2" />
                <text
                  x="32"
                  y="49"
                  textAnchor="middle"
                  fill="#C8FF00"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono"
                >
                  CODE
                </text>

                <circle cx="116" cy="46" r="14" fill="#17112E" stroke="#8B5CF6" strokeWidth="2" />
                <text
                  x="116"
                  y="49"
                  textAnchor="middle"
                  fill="#F6F5FA"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono"
                >
                  SAST
                </text>

                <circle cx="204" cy="46" r="14" fill="#17112E" stroke="#FF5E7E" strokeWidth="2" />
                <text
                  x="204"
                  y="49"
                  textAnchor="middle"
                  fill="#F6F5FA"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono"
                >
                  DAST
                </text>

                <circle cx="288" cy="46" r="14" fill="#C8FF00" />
                <text
                  x="288"
                  y="49"
                  textAnchor="middle"
                  fill="#07050E"
                  fontSize="8.5"
                  fontWeight="bold"
                  fontFamily="JetBrains Mono"
                >
                  PROD
                </text>

                <text
                  x="32"
                  y="78"
                  textAnchor="middle"
                  fill="#B5AED0"
                  fontSize="8"
                  fontFamily="JetBrains Mono"
                >
                  Secrets
                </text>
                <text
                  x="116"
                  y="78"
                  textAnchor="middle"
                  fill="#B5AED0"
                  fontSize="8"
                  fontFamily="JetBrains Mono"
                >
                  SCA/SBOM
                </text>
                <text
                  x="204"
                  y="78"
                  textAnchor="middle"
                  fill="#B5AED0"
                  fontSize="8"
                  fontFamily="JetBrains Mono"
                >
                  Container
                </text>
                <text
                  x="288"
                  y="78"
                  textAnchor="middle"
                  fill="#C8FF00"
                  fontSize="8"
                  fontFamily="JetBrains Mono"
                >
                  Verified
                </text>
              </svg>
            </div>
          </div>

          {/* Right Staggered Engagement Dossiers */}
          <div className="lg:col-span-8 space-y-8">
            {ENGAGEMENTS.map((engagement) => {
              const isVolt = engagement.accentColor === 'volt';
              return (
                <TiltCard
                  key={engagement.id}
                  className={`${
                    engagement.offsetDesktop ? 'lg:ml-8' : ''
                  } bg-indigoDeep border border-edge ${
                    isVolt ? 'hover:border-volt/60' : 'hover:border-coral/70'
                  } p-6 sm:p-8 chamfer-box`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge pb-4 mb-5">
                    <div>
                      <span
                        className={`font-mono text-xs uppercase tracking-widest ${
                          isVolt ? 'text-volt' : 'text-coral'
                        }`}
                      >
                        {engagement.code}
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-chalk mt-1">
                        {engagement.title}
                      </h3>
                    </div>
                    <span
                      className={`font-mono text-xs uppercase tracking-wider px-3 py-1 bg-indigoRaise border ${
                        isVolt
                          ? 'border-violetCore/50 text-violetBright'
                          : 'border-coral/40 text-chalk'
                      }`}
                    >
                      {engagement.scope}
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm sm:text-base text-lavender leading-relaxed">
                    {engagement.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          className={`${isVolt ? 'text-volt' : 'text-coral'} font-mono mt-1 shrink-0`}
                          aria-hidden="true"
                        >
                          ▹
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-edge flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="text-coral uppercase tracking-wider mr-1">Stack:</span>
                    {engagement.stack.map((tool) => (
                      <span key={tool} className="px-2.5 py-1 bg-void border border-edge text-chalk">
                        {tool}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </div>

      <ChamferedSeam variant={2} />
    </section>
  );
}
