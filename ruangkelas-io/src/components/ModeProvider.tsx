'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { vocab, type Mode, type Vocab } from '@/content/site';

type ModeContext = { mode: Mode; setMode: (m: Mode) => void; v: Vocab };

const Ctx = createContext<ModeContext | null>(null);

/** Menyimpan pilihan Sekolah atau Kampus. Istilah di seluruh halaman ikut berubah. */
export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('sekolah');
  const value = useMemo(() => ({ mode, setMode, v: vocab[mode] }), [mode]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMode() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useMode harus dipakai di dalam ModeProvider');
  return ctx;
}
