import {
  useCallback,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface MagneticAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  className?: string;
}

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

function applyMagnetic(e: MouseEvent<HTMLElement>) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
  const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
  el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.02)`;
}

function resetMagnetic(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = '';
}

export function MagneticLink({ children, className = '', onMouseMove, onMouseLeave, ...props }: MagneticAnchorProps) {
  const handleMove = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      applyMagnetic(e);
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const handleLeave = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      resetMagnetic(e);
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  return (
    <a
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`spring-btn ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export function MagneticButton({
  children,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const handleMove = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      applyMagnetic(e);
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const handleLeave = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      resetMagnetic(e);
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  return (
    <button
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`spring-btn cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
