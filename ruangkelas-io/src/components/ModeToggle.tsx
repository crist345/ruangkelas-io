'use client';

import { useMode } from './ModeProvider';
import type { Mode } from '@/content/site';

const pilihan: { id: Mode; label: string }[] = [
  { id: 'sekolah', label: 'Sekolah' },
  { id: 'kampus', label: 'Kampus' },
];

export function ModeToggle({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { mode, setMode } = useMode();
  const gelap = tone === 'dark';

  return (
    <div
      role="group"
      aria-label="Tampilkan contoh untuk sekolah atau kampus"
      className={`inline-flex rounded-full border p-1 text-sm ${
        gelap ? 'border-white/15 bg-white/10' : 'border-navy-100 bg-white'
      }`}
    >
      {pilihan.map((p) => {
        const aktif = mode === p.id;
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={aktif}
            onClick={() => setMode(p.id)}
            className={`rounded-full px-4 py-1.5 font-semibold transition-colors ${
              aktif
                ? gelap
                  ? 'bg-sun-400 text-navy-950'
                  : 'bg-navy-900 text-white'
                : gelap
                  ? 'text-navy-100 hover:text-white'
                  : 'text-navy-700 hover:text-navy-950'
            }`}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
