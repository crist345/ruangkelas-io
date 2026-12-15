'use client';

import { useState } from 'react';
import { CalendarClock, Copy, FileText, MessageSquare, Send } from 'lucide-react';
import { SAYA, kelas } from '@/content/kelas';
import { Avatar, Kartu, StatusChip, tombolUtama } from './bits';
import { dapatkan, useKelas } from './store';

export function ForumView() {
  const k = useKelas();
  const { s } = k;
  const dosen = s.peran === 'dosen';
  const [isi, setIsi] = useState('');

  const terbuka = s.tugas.filter((t) => dapatkan(s, t.id, SAYA).status !== 'dinilai' || dosen);
  const dekat = dosen ? s.tugas.filter((t) => t.tenggat !== 'Sudah lewat').slice(-2) : terbuka.slice(-2);

  const kirim = () => {
    if (!isi.trim()) return;
    k.umumkan(isi.trim());
    setIsi('');
  };

  return (
    <div className="space-y-5 p-4 sm:p-6">
      {/* Spanduk kelas */}
      <div className="ruled-dark relative overflow-hidden rounded-xl bg-navy-900 px-5 py-6 text-white sm:px-7 sm:py-8">
        <span aria-hidden className="absolute inset-y-0 left-6 hidden w-px bg-pen/50 sm:block" />
        <div className="sm:pl-8">
          <h3 className="font-display text-[1.7rem] font-semibold leading-tight sm:text-[2rem]">{kelas.nama}</h3>
          <p className="mt-1 text-navy-100">
            {kelas.kode} · {kelas.semester} · {kelas.dosen}
          </p>
          {dosen && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-sm">
              Kode kelas <span className="font-mono font-semibold tracking-wider text-sun-300">{kelas.kodeGabung}</span>
              <Copy className="size-3.5 text-navy-200" aria-hidden />
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Tenggat dekat */}
        <aside className="lg:col-span-4">
          <Kartu className="p-4">
            <h4 className="flex items-center gap-2 font-sans text-[15px] font-semibold">
              <CalendarClock className="size-4 text-navy-500" aria-hidden />
              {dosen ? 'Tenggat berjalan' : 'Tenggat dekat'}
            </h4>
            <ul className="mt-3 space-y-3">
              {dekat.length === 0 && <li className="text-sm text-navy-600">Tidak ada tenggat dekat. Semua tugas sudah dikumpulkan.</li>}
              {dekat.map((t) => {
                const p = dapatkan(s, t.id, SAYA);
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => {
                        k.pilihTab('tugas');
                        k.bukaTugas(t.id);
                      }}
                      className="group block w-full rounded-lg text-left"
                    >
                      <span className="block text-sm text-navy-600">{t.tenggat}</span>
                      <span className="block font-semibold text-navy-900 group-hover:underline">
                        Tugas {t.no}: {t.judul}
                      </span>
                      {!dosen && (
                        <span className="mt-1 inline-block">
                          <StatusChip status={p.status} skor={p.nilai?.skor} />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Kartu>
        </aside>

        {/* Umpan */}
        <div className="space-y-4 lg:col-span-8">
          {dosen && (
            <Kartu className="p-4">
              <div className="flex items-start gap-3">
                <Avatar nama={kelas.dosen} dosen />
                <div className="min-w-0 flex-1">
                  <label htmlFor="umumkan" className="sr-only">
                    Pengumuman untuk kelas
                  </label>
                  <textarea
                    id="umumkan"
                    rows={2}
                    value={isi}
                    onChange={(e) => setIsi(e.target.value)}
                    placeholder="Umumkan sesuatu ke kelas"
                    className="w-full resize-none rounded-lg border border-navy-200 px-3 py-2 text-[15px] placeholder:text-navy-400"
                  />
                  <div className="mt-2 flex justify-end">
                    <button type="button" onClick={kirim} disabled={!isi.trim()} className={tombolUtama}>
                      <Send className="size-4" aria-hidden />
                      Posting
                    </button>
                  </div>
                </div>
              </div>
            </Kartu>
          )}

          {s.pos.map((p) => (
            <Kartu key={p.id} className="p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <Avatar nama={p.penulis} dosen={p.dosen} />
                <div>
                  <p className="text-[15px] font-semibold leading-tight">{p.penulis}</p>
                  <p className="text-sm text-navy-500">{p.waktu}</p>
                </div>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-navy-900">{p.isi}</p>
              {p.lampiran && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-lg border border-navy-200 px-3 py-1.5 text-sm font-medium">
                  <FileText className="size-4 text-navy-500" aria-hidden />
                  {p.lampiran}
                </p>
              )}
              {p.komentar.length > 0 && (
                <div className="mt-4 space-y-3 border-t border-navy-100 pt-3">
                  <p className="flex items-center gap-1.5 text-sm text-navy-600">
                    <MessageSquare className="size-3.5" aria-hidden />
                    {p.komentar.length} komentar kelas
                  </p>
                  {p.komentar.map((c, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <Avatar nama={c.penulis} dosen={c.penulis === kelas.dosen} ukuran="sm" />
                      <p className="text-sm leading-relaxed">
                        <span className="font-semibold">{c.penulis}</span> <span className="text-navy-800">{c.isi}</span>
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Kartu>
          ))}
        </div>
      </div>
    </div>
  );
}
