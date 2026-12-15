'use client';

import type { ReactNode } from 'react';
import { useKelas } from './kelas/store';

/** Tombol yang memindahkan kelas contoh ke langkah tertentu, lalu menggulir ke sana. */
export function CobaDiKelas({
  langkah,
  className = '',
  children,
}: {
  langkah: number;
  className?: string;
  children: ReactNode;
}) {
  const k = useKelas();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        k.keLangkah(langkah);
        const gerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        document.getElementById('kelas')?.scrollIntoView({ behavior: gerak, block: 'start' });
      }}
    >
      {children}
    </button>
  );
}
