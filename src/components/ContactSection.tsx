import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/portfolio';
import { ChamferedSeam } from './ChamferedSeam';
import { MagneticButton } from './MagneticButton';
import { SectionCanvas } from './SectionCanvas';

type CopyTarget = 'email' | 'phone' | null;

export function ContactSection() {
  const [copiedTarget, setCopiedTarget] = useState<CopyTarget>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = (value: string, target: Exclude<CopyTarget, null>) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedTarget(target);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedTarget(null);
    }, 2200);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="transmission" className="relative bg-voidAlt">
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="hero-orb-b absolute top-16 left-16 w-[360px] h-[360px] rounded-full bg-coral/15 blur-[110px]" />
        <div className="hero-orb-a absolute bottom-12 right-1/4 w-[360px] h-[360px] rounded-full bg-volt/10 blur-[110px]" />
        <SectionCanvas mode="sonar" className="absolute inset-0 w-full h-full opacity-75" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Coordinates & Copy Actions */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-volt">
              06 // Direct Transmission
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight text-chalk">
              Initiate a Security Conversation.
            </h2>
            <p className="text-sm sm:text-base text-lavender leading-relaxed">
              Available for Application Security Engineering, DevSecOps pipeline architecture, and
              enterprise penetration testing engagements.
            </p>

            <div className="space-y-3 pt-2 font-mono text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_DETAILS.email, 'email')}
                className="w-full flex items-center justify-between gap-3 p-4 bg-indigoDeep border border-edge hover:border-volt text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
              >
                <span className="text-chalk break-all">{CONTACT_DETAILS.email}</span>
                <span className="text-volt uppercase text-[11px] shrink-0">
                  {copiedTarget === 'email' ? 'Copied' : 'Copy'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(CONTACT_DETAILS.phone, 'phone')}
                className="w-full flex items-center justify-between gap-3 p-4 bg-indigoDeep border border-edge hover:border-volt text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
              >
                <span className="text-chalk tabular-nums">{CONTACT_DETAILS.phone}</span>
                <span className="text-volt uppercase text-[11px] shrink-0">
                  {copiedTarget === 'phone' ? 'Copied' : 'Copy'}
                </span>
              </button>

              <div className="p-4 bg-indigoDeep border border-edge text-lavender">
                {CONTACT_DETAILS.location}
              </div>
            </div>

            {copiedTarget && (
              <p
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-2 font-mono text-xs text-volt uppercase tracking-widest"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied to clipboard</span>
              </p>
            )}
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7 bg-indigoDeep border border-edge p-6 sm:p-8 chamfer-box">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="sender-name"
                    className="block font-mono text-xs uppercase tracking-widest text-lavender mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Your Name"
                    className="input-line w-full py-2.5 text-sm text-chalk placeholder:text-lavender/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sender-email"
                    className="block font-mono text-xs uppercase tracking-widest text-lavender mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="sender-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="name@company.com"
                    className="input-line w-full py-2.5 text-sm text-chalk placeholder:text-lavender/50"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="sender-message"
                  className="block font-mono text-xs uppercase tracking-widest text-lavender mb-2"
                >
                  Inquiry Scope
                </label>
                <textarea
                  id="sender-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="AppSec assessment, DevSecOps pipeline integration, or engineering role..."
                  className="input-line w-full py-2.5 text-sm text-chalk placeholder:text-lavender/50 resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {submitted ? (
                  <p role="status" aria-live="polite" className="font-mono text-xs text-volt">
                    ✓ Inquiry logged. Ready to connect via {CONTACT_DETAILS.email}.
                  </p>
                ) : (
                  <span aria-hidden="true" />
                )}

                <MagneticButton
                  type="submit"
                  className="ml-auto inline-flex items-center gap-3 bg-volt hover:bg-voltHover text-void font-mono text-xs font-bold uppercase tracking-wider px-6 py-3.5 chamfer-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
                >
                  <span>Send Transmission</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>

      <ChamferedSeam variant={6} />
    </section>
  );
}
