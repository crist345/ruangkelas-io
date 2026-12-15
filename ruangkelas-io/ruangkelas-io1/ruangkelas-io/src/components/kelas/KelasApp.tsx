'use client';

import { Check, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { SAYA, kelas, mahasiswa } from '@/content/kelas';
import { LogoMark } from '../Logo';
import { Avatar } from './bits';
import { ForumView } from './ForumView';
import { NilaiView } from './NilaiView';
import { TugasView } from './TugasView';
import { JUMLAH_LANGKAH, dapatkan, langkahPanduan, useKelas, type Tab } from './store';

const tabs: { id: Tab; label: string }[] = [
  { id: 'forum', label: 'Forum' },
  { id: 'tugas', label: 'Tugas' },
  { id: 'nilai', label: 'Nilai' },
];

function Panduan() {
  const k = useKelas();
  const { s } = k;
  const l = langkahPanduan[s.langkah];
  const pertama = s.langkah === 0;
  const terakhir = s.langkah === JUMLAH_LANGKAH - 1;

  return (
    <div className="border-b border-sun-300 bg-sun-50 px-4 py-3.5 sm:px-5">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <ol className="flex items-center gap-1.5" aria-label="Langkah panduan">
          {langkahPanduan.map((x, i) => {
            const aktif = i === s.langkah;
            const lewat = i < s.langkah;
            return (
              <li key={x.judul}>
                <button
                  type="button"
                  aria-current={aktif ? 'step' : undefined}
                  aria-label={`Langkah ${i + 1}: ${x.judul}`}
                  onClick={() => k.keLangkah(i)}
                  className={`grid size-8 place-items-center rounded-full border text-sm font-semibold tabular-nums transition-colors ${
                    aktif
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : lewat
                        ? 'border-sun-400 bg-sun-400 text-navy-950'
                        : 'border-sun-300 bg-white text-navy-800 hover:bg-sun-100'
                  }`}
                >
                  {lewat ? <Check className="size-4" aria-hidden /> : i + 1}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="min-w-0 flex-1 basis-60" aria-live="polite">
          <p className="font-sans text-[15px] font-semibold leading-snug text-navy-950">
            Langkah {s.langkah + 1} dari {JUMLAH_LANGKAH}: {l?.judul}
          </p>
          <p className="mt-0.5 text-sm leading-snug text-navy-800">{l?.petunjuk}</p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            disabled={pertama}
            onClick={() => k.keLangkah(s.langkah - 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-sun-300 bg-white px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-sun-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden />
            Sebelumnya
          </button>
          <button
            type="button"
            disabled={terakhir}
            onClick={() => k.keLangkah(s.langkah + 1)}
            className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Berikutnya
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

function Peralihan() {
  const k = useKelas();
  const { s } = k;
  return (
    <div role="group" aria-label="Masuk sebagai" className="inline-flex rounded-lg bg-white/10 p-0.5 text-sm">
      {(
        [
          { id: 'mahasiswa', label: 'Mahasiswa' },
          { id: 'dosen', label: 'Dosen' },
        ] as const
      ).map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={s.peran === p.id}
          onClick={() => k.pilihPeran(p.id)}
          className={`rounded-md px-3 py-1.5 font-semibold transition-colors ${
            s.peran === p.id ? 'bg-sun-400 text-navy-950' : 'text-navy-100 hover:text-white'
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

export function KelasApp() {
  const k = useKelas();
  const { s } = k;
  const dosen = s.peran === 'dosen';

  const perluKumpul = s.tugas.filter((t) => dapatkan(s, t.id, SAYA).status === 'belum').length;
  const perluNilai = s.tugas.reduce(
    (jumlah, t) => jumlah + mahasiswa.filter((m) => dapatkan(s, t.id, m.id).status === 'diserahkan').length,
    0,
  );
  const lencana: Partial<Record<Tab, number>> = { tugas: dosen ? perluNilai : perluKumpul };

  return (
    <div className="overflow-hidden rounded-2xl border border-navy-200 bg-white shadow-[0_2px_0_rgba(10,19,50,.05),0_36px_70px_-34px_rgba(10,19,50,.4)]">
      <Panduan />

      <div className="on-dark flex items-center justify-between gap-3 bg-navy-950 px-4 py-3 text-white sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <LogoMark size={30} />
          <div className="min-w-0">
            <p className="truncate font-display text-[1.05rem] font-semibold leading-tight">{kelas.nama}</p>
            <p className="truncate text-xs text-navy-200">
              {kelas.kode} · {kelas.dosen}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <Peralihan />
          <span className="hidden items-center gap-2 md:flex">
            <Avatar nama={dosen ? kelas.dosen : 'Alya Putri'} dosen={dosen} ukuran="sm" />
            <span className="text-sm text-navy-50">{dosen ? 'Bu Ratna' : 'Alya Putri'}</span>
          </span>
        </div>
      </div>

      <nav aria-label="Menu kelas" className="flex gap-1 overflow-x-auto border-b border-navy-100 px-2 sm:px-4">
        {tabs.map((t) => {
          const aktif = s.tab === t.id;
          const n = lencana[t.id];
          return (
            <button
              key={t.id}
              type="button"
              aria-current={aktif ? 'page' : undefined}
              onClick={() => k.pilihTab(t.id)}
              className={`relative flex shrink-0 items-center gap-2 px-4 py-3 text-[15px] font-semibold transition-colors ${
                aktif ? 'text-navy-950' : 'text-navy-600 hover:text-navy-950'
              }`}
            >
              {t.label}
              {n ? (
                <span className="grid min-w-5 place-items-center rounded-full bg-sun-400 px-1.5 text-xs font-bold tabular-nums text-navy-950">
                  {n}
                </span>
              ) : null}
              {aktif && <span aria-hidden className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-sun-400" />}
            </button>
          );
        })}
      </nav>

      <div className="min-h-[30rem]">
        {s.tab === 'forum' && <ForumView />}
        {s.tab === 'tugas' && <TugasView />}
        {s.tab === 'nilai' && <NilaiView />}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[3.25rem] items-center border-t border-navy-100 bg-navy-50/70 px-4 py-2 text-sm sm:px-5"
      >
        {s.pesan ? (
          <span key={s.pesanNo} className="inline-flex animate-pop items-center gap-2 text-navy-900">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ok text-white">
              <Check className="size-3" aria-hidden />
            </span>
            {s.pesan}
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 text-navy-500">
            <Info className="size-4 shrink-0" aria-hidden />
            Nama, nilai, dan berkas di kelas contoh ini fiktif. Klik apa saja.
          </span>
        )}
      </div>
    </div>
  );
}
