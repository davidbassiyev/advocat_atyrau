import type { ReactNode } from 'react';
import { m } from 'framer-motion';

interface LogoMarkProps {
  className?: string;
}

/**
 * Минималистичный геометрический логотип «A» в духе швейцарской типографики.
 */
export function LogoMark({ className = 'w-7 h-7' }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 4L31 32H27.4L18 11.4L8.6 32H5L18 4Z"
        fill="currentColor"
      />
      <path
        d="M11.8 23.2H24.2L22.9 25.8H13.1L11.8 23.2Z"
        fill="#B8A18A"
      />
    </svg>
  );
}

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 mb-4 ${className}`}>
      <span
        className="w-4 h-[5px] rounded-full bg-[#D8C8B7] shrink-0"
        aria-hidden="true"
      />
      <span className="text-[12px] font-medium tracking-[0.04em] text-[#777570]">
        {children}
      </span>
    </div>
  );
}

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, className = '' }: FadeInProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </m.div>
  );
}
