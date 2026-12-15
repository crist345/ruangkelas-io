'use client';

import { ShieldCheck, TriangleAlert } from 'lucide-react';
import type { DokumenTugas } from '@/content/kelas';

/**
 * Dokumen mahasiswa di atas kertas bergaris. Bagian yang disorot bisa diklik.
 * Dosen menulis catatan (mode "nilai"), mahasiswa hanya membaca (mode "lihat").
 */
export function DokumenKertas({
  dokumen,
  catatan,
  dipilih,
  onPilih,
  onUbah,
  mode,
}: {
  dokumen: DokumenTugas;
  catatan: Record<string, string>;
  dipilih: string | null;
  onPilih: (id: string) => void;
  onUbah?: (id: string, isi: string) => void;
  mode: 'nilai' | 'lihat';
}) {
  const tanda = dokumen.tanda.find((t) => t.id === dipilih);
  const komentar = tanda ? (catatan[tanda.id] ?? '') : '';

  return (
    <div>
      <div className="ruled-paper relative overflow-hidden rounded-md border border-navy-100 pl-12 pr-4 pt-8">
        <span aria-hidden className="absolute inset-y-0 left-9 w-px bg-pen/40" />
        <h5 className="mb-8 font-display text-[17px] font-semibold leading-8">{dokumen.judul}</h5>
        {dokumen.paragraf.map((par, i) => (
          <p key={i} className="mb-8 font-display text-[15px] leading-8 text-navy-950">
            {par.map((p, j) => {
              if (!p.id) return <span key={j}>{p.t}</span>;
              const t = dokumen.tanda.find((x) => x.id === p.id);
              const pilih = dipilih === p.id;
              const id = p.id;
              return (
                <span
                  key={j}
                  role="button"
                  tabIndex={0}
                  aria-pressed={pilih}
                  aria-label={`${t?.jenis === 'mirip' ? 'Bagian mirip' : 'Bagian dengan catatan'}: ${p.t}`}
                  onClick={() => onPilih(id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onPilih(id);
                    }
                  }}
                  className={`cursor-pointer rounded-sm ${
                    t?.jenis === 'mirip'
                      ? 'bg-navy-100 underline decoration-navy-600 decoration-dotted decoration-2 underline-offset-4'
                      : 'hl-komentar'
                  } ${pilih ? 'outline outline-2 outline-offset-2 outline-navy-700' : ''}`}
                >
                  {p.t}
                </span>
              );
            })}
          </p>
        ))}
      </div>

      <div className="mt-3 rounded-md border border-sun-300 bg-sun-50 p-3">
        {tanda ? (
          <>
            {tanda.jenis === 'mirip' && tanda.mirip && (
              <p className="mb-2 flex items-start gap-2 text-sm text-navy-800">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-sun-700" aria-hidden />
                <span>
                  Mirip {tanda.mirip.persen}% dengan {tanda.mirip.sumber}.
                  {mode === 'nilai' ? ' Periksa dulu sebelum menyimpulkan.' : ''}
                </span>
              </p>
            )}
            {tanda.jenis === 'catatan' &&
              (mode === 'nilai' ? (
                <>
                  <label htmlFor="catatan-bagian" className="sr-only">
                    Catatan untuk bagian yang dipilih
                  </label>
                  <textarea
                    id="catatan-bagian"
                    rows={2}
                    value={komentar}
                    onChange={(e) => onUbah?.(tanda.id, e.target.value)}
                    placeholder="Tulis catatan untuk bagian ini"
                    className="w-full resize-none rounded border-0 bg-transparent p-0 font-hand text-[1.45rem] leading-7 text-pen placeholder:text-pen/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-600"
                  />
                </>
              ) : (
                <p className="font-hand text-[1.45rem] leading-7 text-pen">
                  {komentar || 'Tidak ada catatan untuk bagian ini.'}
                </p>
              ))}
          </>
        ) : (
          <p className="flex items-center gap-2 text-sm text-navy-700">
            <ShieldCheck className="size-4 shrink-0 text-navy-500" aria-hidden />
            {mode === 'nilai'
              ? 'Klik bagian yang disorot untuk melihat atau menulis catatan.'
              : 'Klik bagian yang disorot untuk membaca catatan dosen.'}
          </p>
        )}
      </div>
    </div>
  );
}
