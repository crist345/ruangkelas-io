'use client';

import { useState } from 'react';
import { FileText, Send, ShieldCheck, TriangleAlert, Undo2 } from 'lucide-react';
import { useMode } from '@/components/ModeProvider';
import { rubrik, tugas } from '@/content/demo';
import { DemoFrame, useToast } from './DemoFrame';

const predikat = (s: number) => (s >= 85 ? 'Sangat baik' : s >= 70 ? 'Baik' : s >= 55 ? 'Cukup' : 'Perlu bimbingan');

const saranCepat = [
  'Tambahkan contoh yang konkret.',
  'Perkuat dengan kutipan sumber.',
  'Rapikan transisi antarparagraf.',
];

export function TugasDemo() {
  const { mode, v } = useMode();
  const data = tugas[mode];

  const [level, setLevel] = useState<number[]>([3, 3, 2, 3]);
  const [dipilih, setDipilih] = useState<string | null>('c1');
  const [catatan, setCatatan] = useState<Record<string, string>>({});
  const [umpan, setUmpan] = useState('');
  const [terkirim, setTerkirim] = useState(false);
  const { msg, show } = useToast();

  const skor = Math.round(rubrik.reduce((jumlah, r, i) => jumlah + (r.bobot * level[i]) / 4, 0));
  const tanda = data.tanda.find((t) => t.id === dipilih);
  const komentar = (id: string, awal: string) => catatan[`${mode}:${id}`] ?? awal;
  const nilaiMirip = data.tanda.find((t) => t.jenis === 'mirip')?.mirip?.persen ?? 0;

  const kirim = () => {
    setTerkirim(true);
    show(`Nilai ${skor} dan umpan balik terkirim ke ${data.penulis}.`);
  };

  const batalkan = () => {
    setTerkirim(false);
    show('Pengiriman dibatalkan. Nilai bisa diubah lagi.');
  };

  return (
    <DemoFrame title={`Tugas dari ${data.penulis}`} status={msg}>
      <div className="grid grid-cols-1 lg:grid-cols-5">
        {/* Dokumen peserta */}
        <div className="border-b border-navy-100 p-4 lg:col-span-3 lg:border-b-0 lg:border-r">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <FileText className="size-4 text-navy-500" aria-hidden />
              {data.berkas}
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-ok">Tepat waktu</span>
            <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-700">
              Kemiripan teks 12%, rendah
            </span>
          </div>
          <p className="mt-1 text-sm text-navy-500">{data.info}</p>

          <div className="ruled-paper relative mt-3 overflow-hidden rounded-md border border-navy-100 pb-0 pl-12 pr-4 pt-8">
            <span aria-hidden className="absolute inset-y-0 left-9 w-px bg-pen/40" />
            <h5 className="mb-8 font-display text-[17px] font-semibold leading-8">{data.judul}</h5>
            {data.paragraf.map((par, i) => (
              <p key={i} className="mb-8 font-display text-[15px] leading-8 text-navy-950">
                {par.map((p, j) => {
                  if (!p.id) return <span key={j}>{p.t}</span>;
                  const t = data.tanda.find((x) => x.id === p.id);
                  const pilih = dipilih === p.id;
                  return (
                    <span
                      key={j}
                      role="button"
                      tabIndex={0}
                      aria-pressed={pilih}
                      aria-label={`${t?.jenis === 'mirip' ? 'Bagian mirip' : 'Bagian dengan catatan'}: ${p.t}`}
                      onClick={() => setDipilih(p.id ?? null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setDipilih(p.id ?? null);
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
                      Mirip {tanda.mirip.persen}% dengan {tanda.mirip.sumber}. Periksa dulu sebelum menyimpulkan.
                    </span>
                  </p>
                )}
                <label htmlFor="catatan-bagian" className="sr-only">
                  Catatan untuk bagian yang dipilih
                </label>
                <textarea
                  id="catatan-bagian"
                  rows={2}
                  value={komentar(tanda.id, tanda.komentar)}
                  onChange={(e) => setCatatan((c) => ({ ...c, [`${mode}:${tanda.id}`]: e.target.value }))}
                  placeholder="Tulis catatan untuk bagian ini"
                  className="w-full resize-none rounded border-0 bg-transparent p-0 font-hand text-[1.45rem] leading-7 text-pen placeholder:text-pen/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-600"
                />
              </>
            ) : (
              <p className="flex items-center gap-2 text-sm text-navy-700">
                <ShieldCheck className="size-4 shrink-0 text-navy-500" aria-hidden />
                Klik bagian yang disorot untuk melihat atau menulis catatan.
              </p>
            )}
          </div>
        </div>

        {/* Rubrik */}
        <div className="p-4 lg:col-span-2">
          <p className="text-sm text-navy-600">Rubrik penilaian. Pilih tingkat 1 sampai 4.</p>

          <div className="mt-3 space-y-4">
            {rubrik.map((r, i) => (
              <fieldset key={r.nama} disabled={terkirim}>
                <legend className="flex w-full items-baseline justify-between gap-2">
                  <span className="text-[15px] font-semibold">{r.nama}</span>
                  <span className="text-sm text-navy-500">Bobot {r.bobot}%</span>
                </legend>
                <div role="group" aria-label={`Tingkat untuk ${r.nama}`} className="mt-1.5 grid grid-cols-4 gap-1">
                  {[1, 2, 3, 4].map((l) => (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={level[i] === l}
                      onClick={() => setLevel((s) => s.map((x, k) => (k === i ? l : x)))}
                      className={`rounded-md border py-1.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${
                        level[i] === l
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-navy-200 text-navy-700 enabled:hover:bg-navy-50'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <p className="mt-1 text-sm text-navy-600">{r.deskriptor[level[i] - 1]}</p>
              </fieldset>
            ))}
          </div>

          <div className="mt-5 flex items-end justify-between gap-3 border-t border-navy-100 pt-4">
            <div>
              <p className="text-sm text-navy-600">Nilai tugas</p>
              <p className="font-display text-5xl font-semibold leading-none tabular-nums">
                {skor}
                <span className="text-xl font-medium text-navy-400">/100</span>
              </p>
            </div>
            <span className="rounded-full bg-navy-900 px-3 py-1 text-sm font-semibold text-white">{predikat(skor)}</span>
          </div>

          <div className="mt-4">
            <label htmlFor="umpan-umum" className="text-sm font-semibold">
              Umpan balik untuk {v.pesertaKecil}
            </label>
            <textarea
              id="umpan-umum"
              rows={3}
              value={umpan}
              disabled={terkirim}
              onChange={(e) => setUmpan(e.target.value)}
              placeholder="Tulis ringkasan penilaian Anda"
              className="mt-1.5 w-full resize-none rounded-lg border border-navy-200 px-3 py-2 text-[15px] placeholder:text-navy-400 disabled:bg-navy-50"
            />
            {!terkirim && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {saranCepat.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setUmpan((u) => (u ? `${u} ${s}` : s))}
                    className="rounded-full border border-navy-200 px-2.5 py-1 text-xs font-medium text-navy-700 hover:bg-navy-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {terkirim ? (
              <>
                <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-ok">
                  Nilai terkirim
                </span>
                <button
                  type="button"
                  onClick={batalkan}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 underline decoration-navy-300 underline-offset-4 hover:decoration-navy-800"
                >
                  <Undo2 className="size-3.5" aria-hidden />
                  Ubah nilai
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={kirim}
                className="inline-flex items-center gap-2 rounded-lg bg-sun-400 px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-sun-300"
              >
                <Send className="size-4" aria-hidden />
                Kirim nilai
              </button>
            )}
            <span className="text-xs text-navy-500">Kemiripan tertinggi: {nilaiMirip}% pada satu kalimat.</span>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
