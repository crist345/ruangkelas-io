import type { ReactNode } from 'react';
import { Check, Clock, FileText, X } from 'lucide-react';

export function inisial(nama: string) {
  const kata = nama.replace(/^(Dr\.|Prof\.)\s*/, '').split(' ');
  return `${kata[0]?.[0] ?? ''}${kata[1]?.[0] ?? ''}`.toUpperCase();
}

const warna = [
  'bg-navy-100 text-navy-800',
  'bg-navy-200 text-navy-900',
  'bg-emerald-100 text-emerald-800',
  'bg-sky-100 text-sky-800',
];

export function Avatar({
  nama,
  dosen = false,
  ukuran = 'md',
}: {
  nama: string;
  dosen?: boolean;
  ukuran?: 'sm' | 'md' | 'lg';
}) {
  const total = [...nama].reduce((a, c) => a + c.charCodeAt(0), 0);
  const px = ukuran === 'sm' ? 'size-7 text-[11px]' : ukuran === 'lg' ? 'size-11 text-base' : 'size-9 text-[13px]';
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full font-semibold ${px} ${
        dosen ? 'bg-sun-400 text-navy-950' : warna[total % warna.length]
      }`}
    >
      {inisial(nama)}
    </span>
  );
}

export type StatusTugas = 'belum' | 'diserahkan' | 'dinilai';

export function StatusChip({ status, skor }: { status: StatusTugas; skor?: number }) {
  if (status === 'dinilai') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-2.5 py-0.5 text-xs font-semibold text-white">
        <Check className="size-3" aria-hidden />
        Dinilai{skor !== undefined ? ` ${skor}` : ''}
      </span>
    );
  }
  if (status === 'diserahkan') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-semibold text-sun-700">
        <Clock className="size-3" aria-hidden />
        Diserahkan
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-600">
      Belum dikumpulkan
    </span>
  );
}

export function BerkasChip({
  nama,
  ukuran,
  onHapus,
}: {
  nama: string;
  ukuran?: string;
  onHapus?: () => void;
}) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-lg border border-navy-200 bg-white py-1.5 pl-2.5 pr-2 text-sm">
      <FileText className="size-4 shrink-0 text-navy-500" aria-hidden />
      <span className="truncate font-medium text-navy-900">{nama}</span>
      {ukuran && <span className="shrink-0 text-navy-500">{ukuran}</span>}
      {onHapus && (
        <button
          type="button"
          onClick={onHapus}
          aria-label={`Hapus ${nama}`}
          className="grid size-6 shrink-0 place-items-center rounded text-navy-500 hover:bg-navy-50 hover:text-navy-900"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      )}
    </span>
  );
}

export function Kartu({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`rounded-xl border border-navy-100 bg-white ${className}`}>{children}</div>;
}

export const tombolUtama =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-sun-400 px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-sun-300 disabled:cursor-not-allowed disabled:bg-navy-100 disabled:text-navy-400';

export const tombolGelap =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50';

export const tombolTepi =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-navy-200 bg-white px-3.5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50';
