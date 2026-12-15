import type { ReactNode } from 'react';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Variant = 'primary' | 'ghost-dark' | 'outline' | 'dark';

const dasar =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors duration-150';

export const warnaTombol: Record<Variant, string> = {
  primary: 'bg-sun-400 text-navy-950 hover:bg-sun-300 active:bg-sun-500',
  'ghost-dark': 'border border-white/30 text-white hover:bg-white/10',
  outline: 'border border-navy-200 text-navy-900 hover:bg-navy-50',
  dark: 'bg-navy-900 text-white hover:bg-navy-800',
};

export function ButtonLink({
  href,
  variant = 'primary',
  className = '',
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={`${dasar} ${warnaTombol[variant]} ${className}`}>
      {children}
    </a>
  );
}

export function tombolKelas(variant: Variant = 'primary', className = '') {
  return `${dasar} ${warnaTombol[variant]} ${className}`;
}

/** Judul bagian dengan ukuran seragam di seluruh halaman. */
export function H2({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`text-[length:clamp(1.9rem,3.6vw,2.8rem)] font-semibold leading-[1.12] tracking-tight ${className}`}
    >
      {children}
    </h2>
  );
}
