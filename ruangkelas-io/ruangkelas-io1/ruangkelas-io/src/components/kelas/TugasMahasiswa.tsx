'use client';

import { useRef, useState, type DragEvent } from 'react';
import { ChevronLeft, FileUp, Info, ShieldCheck, Undo2 } from 'lucide-react';
import { SAYA, dokumenDari, kelas, mahasiswa, predikat, rubrik } from '@/content/kelas';
import { DokumenKertas } from './DokumenKertas';
import { Avatar, BerkasChip, Kartu, StatusChip, tombolGelap, tombolTepi } from './bits';
import { dapatkan, sorot, useKelas } from './store';

const ukuranBerkas = (b: number) =>
  b >= 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;

export function TugasMahasiswa() {
  const k = useKelas();
  const { s } = k;
  const tugas = s.tugas.find((t) => t.id === s.tugasId);
  const input = useRef<HTMLInputElement>(null);
  const [seret, setSeret] = useState(false);
  const [lihatDokumen, setLihatDokumen] = useState(false);
  const [dipilih, setDipilih] = useState<string | null>('c1');

  if (!tugas) return null;
  const p = dapatkan(s, tugas.id, SAYA);
  const lampiran = s.lampiran[tugas.id] ?? null;
  const cek = s.cek[tugas.id];
  const saya = mahasiswa[0];
  const dok = saya ? dokumenDari(saya) : null;
  const persenMirip = tugas.id === 't3' ? 12 : 8;

  const terima = (f: File | undefined) => {
    if (!f) return;
    k.lampirkan(tugas.id, { nama: f.name, ukuran: ukuranBerkas(f.size) });
  };

  const jatuh = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setSeret(false);
    terima(e.dataTransfer.files[0]);
  };

  return (
    <div className="p-4 sm:p-6">
      <button
        type="button"
        onClick={() => k.bukaTugas(null)}
        className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-navy-950"
      >
        <ChevronLeft className="size-4" aria-hidden />
        Semua tugas
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Soal */}
        <div className="min-w-0 lg:col-span-7">
          <h3 className="font-display text-[1.6rem] font-semibold leading-tight">
            Tugas {tugas.no}: {tugas.judul}
          </h3>
          <p className="mt-1.5 text-sm text-navy-600">
            {kelas.dosen} · {tugas.poin} poin · Tenggat {tugas.tenggat}
          </p>

          <p className="mt-5 text-[15px] leading-relaxed text-navy-900">{tugas.petunjuk}</p>

          {tugas.lampiran.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold">Lampiran dari dosen</p>
              <div className="flex flex-wrap gap-2">
                {tugas.lampiran.map((l) => (
                  <BerkasChip key={l} nama={l} />
                ))}
              </div>
            </div>
          )}

          {tugas.rubrik && (
            <details className="group mt-6 rounded-xl border border-navy-100 bg-navy-50/60" open={p.status !== 'dinilai'}>
              <summary className="flex cursor-pointer items-center justify-between px-4 py-3 text-[15px] font-semibold">
                Rubrik penilaian
                <span className="text-sm font-medium text-navy-500">4 kriteria</span>
              </summary>
              <ul className="space-y-2 px-4 pb-4 text-sm">
                {rubrik.map((r) => (
                  <li key={r.nama} className="flex items-baseline justify-between gap-3">
                    <span className="text-navy-800">{r.nama}</span>
                    <span className="shrink-0 font-semibold tabular-nums text-navy-950">{r.bobot}%</span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>

        {/* Tugas Anda */}
        <div className="lg:col-span-5">
          <Kartu className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <h4 className="font-sans text-[17px] font-semibold">Tugas Anda</h4>
              <StatusChip status={p.status} skor={p.nilai?.skor} />
            </div>

            {/* Belum dikumpulkan */}
            {p.status === 'belum' && (
              <div className="mt-4">
                {!lampiran ? (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setSeret(true);
                    }}
                    onDragLeave={() => setSeret(false)}
                    onDrop={jatuh}
                    className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                      seret ? 'border-navy-600 bg-navy-50' : 'border-navy-200'
                    }`}
                  >
                    <FileUp className="mx-auto size-7 text-navy-400" aria-hidden />
                    <p className="mt-2 text-sm text-navy-700">Tarik berkas ke sini, atau</p>
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      <input
                        ref={input}
                        type="file"
                        className="sr-only"
                        tabIndex={-1}
                        aria-hidden
                        accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.csv,image/*"
                        onChange={(e) => {
                          terima(e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => input.current?.click()}
                        className={`${tombolGelap} ${sorot(s, 'pilih-berkas')}`}
                      >
                        Pilih berkas
                      </button>
                      <button
                        type="button"
                        onClick={() => k.lampirkan(tugas.id, { nama: 'Laporan Tugas 3 - Alya Putri.pdf', ukuran: '1,2 MB' })}
                        className={tombolTepi}
                      >
                        Pakai berkas contoh
                      </button>
                    </div>
                    <p className="mt-3 text-xs text-navy-500">PDF, Word, PowerPoint, Excel, CSV, atau gambar.</p>
                  </div>
                ) : (
                  <div>
                    <BerkasChip nama={lampiran.nama} ukuran={lampiran.ukuran} onHapus={() => k.hapusLampiran(tugas.id)} />

                    <div className="mt-3 rounded-lg bg-navy-50 px-3.5 py-3 text-sm" aria-live="polite">
                      {cek === 'jalan' ? (
                        <>
                          <p className="flex items-center gap-2 font-medium text-navy-900">
                            <ShieldCheck className="size-4 text-navy-500" aria-hidden />
                            Memeriksa kemiripan teks
                          </p>
                          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-navy-100">
                            <span className="block h-full w-full origin-left animate-isi rounded-full bg-navy-600" />
                          </span>
                        </>
                      ) : (
                        <p className="flex items-start gap-2 text-navy-900">
                          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden />
                          <span>
                            Kemiripan teks <b className="font-semibold">{persenMirip}%</b>, rendah. Aman untuk dikumpulkan.
                          </span>
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={cek !== 'selesai'}
                      onClick={() => k.kumpulkan(tugas.id)}
                      className={`mt-4 w-full ${tombolGelap} !bg-sun-400 !text-navy-950 hover:!bg-sun-300 disabled:!bg-navy-100 disabled:!text-navy-400 ${sorot(s, 'kumpulkan')}`}
                    >
                      Kumpulkan
                    </button>
                  </div>
                )}

                <p className="mt-4 flex items-start gap-2 text-xs text-navy-500">
                  <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                  Di kelas contoh ini berkas tidak diunggah ke mana pun, dan hasil pemeriksaan kemiripan hanyalah contoh.
                </p>
              </div>
            )}

            {/* Sudah dikumpulkan */}
            {p.status === 'diserahkan' && p.berkas && (
              <div className="mt-4">
                <BerkasChip nama={p.berkas.nama} ukuran={p.berkas.ukuran} />
                <p className="mt-3 text-sm text-navy-700">
                  Diserahkan {p.waktu?.toLowerCase()} · Tepat waktu · Kemiripan teks {p.mirip ?? persenMirip}%
                </p>
                <p className="mt-3 rounded-lg bg-sun-50 px-3.5 py-3 text-sm text-navy-900">
                  Menunggu {kelas.dosenSingkat} menilai. Nilai dan catatan akan muncul di sini.
                </p>
                <button type="button" onClick={() => k.batalkan(tugas.id)} className={`mt-4 ${tombolTepi}`}>
                  <Undo2 className="size-4" aria-hidden />
                  Batalkan pengumpulan
                </button>
              </div>
            )}

            {/* Sudah dinilai */}
            {p.status === 'dinilai' && p.nilai && (
              <div className="mt-4">
                <div className="flex items-end justify-between gap-3">
                  <p className="font-display text-5xl font-semibold leading-none tabular-nums">
                    {p.nilai.skor}
                    <span className="text-xl font-medium text-navy-400">/{tugas.poin}</span>
                  </p>
                  <span className="rounded-full bg-navy-900 px-3 py-1 text-sm font-semibold text-white">
                    {predikat(p.nilai.skor)}
                  </span>
                </div>

                {p.nilai.level && (
                  <ul className="mt-5 space-y-3">
                    {rubrik.map((r, i) => {
                      const l = p.nilai?.level?.[i] ?? 0;
                      return (
                        <li key={r.nama}>
                          <div className="flex items-baseline justify-between gap-2 text-sm">
                            <span className="font-medium">{r.nama}</span>
                            <span className="tabular-nums text-navy-600">
                              Tingkat {l} dari 4
                            </span>
                          </div>
                          <span className="mt-1 flex gap-1" aria-hidden>
                            {[1, 2, 3, 4].map((n) => (
                              <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= l ? 'bg-navy-900' : 'bg-navy-100'}`} />
                            ))}
                          </span>
                          <p className="mt-1 text-xs text-navy-600">{r.deskriptor[l - 1]}</p>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="mt-5 flex items-start gap-3 rounded-lg border border-navy-100 bg-navy-50/60 p-3.5">
                  <Avatar nama={kelas.dosen} dosen ukuran="sm" />
                  <div>
                    <p className="text-sm font-semibold">{kelas.dosenSingkat}</p>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-navy-900">
                      {p.nilai.umpan || 'Tidak ada umpan balik tertulis.'}
                    </p>
                  </div>
                </div>

                {tugas.dokumen && dok && (
                  <button
                    type="button"
                    onClick={() => setLihatDokumen((v) => !v)}
                    aria-expanded={lihatDokumen}
                    className={`mt-4 ${tombolTepi}`}
                  >
                    {lihatDokumen ? 'Sembunyikan dokumen' : 'Lihat dokumen dengan catatan'}
                  </button>
                )}
              </div>
            )}
          </Kartu>
        </div>
      </div>

      {p.status === 'dinilai' && lihatDokumen && tugas.dokumen && dok && (
        <div className="mt-6">
          <h4 className="mb-3 font-sans text-[15px] font-semibold">Dokumen Anda dengan catatan dosen</h4>
          <DokumenKertas dokumen={dok} catatan={p.nilai?.catatan ?? {}} dipilih={dipilih} onPilih={setDipilih} mode="lihat" />
        </div>
      )}
    </div>
  );
}
