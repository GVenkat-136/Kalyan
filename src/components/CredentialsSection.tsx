import { ChamferedSeam } from './ChamferedSeam';
import { SectionCanvas } from './SectionCanvas';

export function CredentialsSection() {
  return (
    <section id="credentials" className="relative bg-void">
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="hero-orb-a absolute top-10 right-16 w-[380px] h-[380px] rounded-full bg-violetCore/15 blur-[110px]" />
        <div className="hero-orb-b absolute bottom-8 left-1/4 w-[340px] h-[260px] rounded-full bg-volt/10 blur-[110px]" />
        <SectionCanvas mode="waves" className="absolute inset-0 w-full h-full opacity-75" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <p className="font-mono text-xs uppercase tracking-widest text-volt mb-2">
          05 // Credentials &amp; Recognition
        </p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl text-chalk mb-10">
          Verified Foundations
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* High-Contrast Volt Certification Block */}
          <div className="lg:col-span-5 bg-volt text-void p-7 chamfer-box flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest font-bold">
                CERTIFICATION
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl mt-3 leading-tight">
                Certified Ethical Hacker (CEH v12)
              </h3>
              <p className="font-mono text-sm mt-2 font-semibold">EC-Council</p>
            </div>
            <p className="font-mono text-xs uppercase tracking-widest mt-8 pt-4 border-t border-void/25">
              OFFENSIVE &amp; DEFENSIVE SECURITY BENCHMARK
            </p>
          </div>

          {/* Education + Awards + Hobbies */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-indigoDeep border border-edge p-6 chamfer-sm">
              <span className="font-mono text-xs uppercase tracking-widest text-violetBright">
                EDUCATION
              </span>
              <h3 className="font-display font-bold text-xl text-chalk mt-3">
                B.E. in Information Technology
              </h3>
              <p className="text-sm text-lavender mt-2">Osmania University • 2023</p>
            </div>

            <div className="bg-indigoDeep border border-edge p-6 chamfer-sm">
              <span className="font-mono text-xs uppercase tracking-widest text-coral">
                ACHIEVEMENT
              </span>
              <h3 className="font-display font-bold text-xl text-chalk mt-3">
                Rockstar Award &amp; Certificate of Appreciation
              </h3>
              <p className="text-sm text-lavender mt-2">
                Awarded for exceptional performance in security engineering.
              </p>
            </div>

            <div className="sm:col-span-2 bg-indigoDeep border border-edge p-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-widest text-volt">
                BEYOND THE TERMINAL // HOBBIES
              </span>
              <p className="font-mono text-xs sm:text-sm text-chalk">
                Playing Chess • Reading Books • Travelling • Surfing Internet
              </p>
            </div>
          </div>
        </div>
      </div>

      <ChamferedSeam variant={5} />
    </section>
  );
}
