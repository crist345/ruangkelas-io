'use client';

import { useState } from 'react';
import { Bell, Check, ChevronDown, CirclePlay, FileText, Lock, Presentation, Table2, Unlock } from 'lucide-react';
import { useMode } from '@/components/ModeProvider';
import { silabus, type Berkas } from '@/content/demo';
import { DemoFrame, Segmented, useToast } from './DemoFrame';
import { ProgressRing } from './ProgressRing';

const ikon: Record<Berkas['jenis'], typeof FileText> = {
  pdf: FileText,
  slide: Presentation,
  video: CirclePlay,
  data: Table2,
};

type Tampilan = 'peserta' | 'pengajar';

export function SilabusDemo() {
  const { mode, v } = useMode();
  const data = silabus[mode];
  const total = data.items.length;
  const n = v.jumlah;

  const [tampilan, setTampilan] = useState<Tampilan>('peserta');
  const [dibuka, setDibuka] = useState(4);
  const [selesai, setSelesai] = useState<number[]>([1, 2, 3]);
  const [terbuka, setTerbuka] = useState<number | null>(4);
  const { msg, show } = useToast();

  const selesaiTerbuka = selesai.filter((no) => no <= dibuka).length;
  const persen = (selesaiTerbuka / dibuka) * 100;

  const tandai = (no: number, judul: string) => {
    const sudah = selesai.includes(no);
    setSelesai((s) => (sudah ? s.filter((x) => x !== no) : [...s, no]));
    show(
      sudah
        ? `Tanda dibatalkan untuk pertemuan ${no}. Progres kamu dihitung ulang.`
        : `Pertemuan ${no}, ${judul}, ditandai sudah dipelajari. ${v.pengajar} bisa melihatnya.`,
    );
  };

  const bukaBerikutnya = () => {
    if (dibuka >= total) return;
    const berikut = data.items[dibuka];
    setDibuka(dibuka + 1);
    show(`Pertemuan ${berikut.no} dibuka. Semua ${v.pesertaKecil} menerima pemberitahuan.`);
  };

  return (
    <DemoFrame title={data.judul} status={msg}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-100 px-4 py-3">
        <Segmented<Tampilan>
          label="Pilih tampilan"
          value={tampilan}
          onChange={setTampilan}
          options={[
            { value: 'peserta', label: `Tampilan ${v.pesertaKecil}` },
            { value: 'pengajar', label: `Tampilan ${v.pengajarKecil}` },
          ]}
        />
        {tampilan === 'pengajar' && (
          <button
            type="button"
            onClick={bukaBerikutnya}
            disabled={dibuka >= total}
            className="inline-flex items-center gap-2 rounded-lg bg-sun-400 px-3.5 py-2 text-sm font-semibold text-navy-950 transition-colors hover:bg-sun-300 disabled:cursor-not-allowed disabled:bg-navy-100 disabled:text-navy-500"
          >
            <Unlock className="size-4" aria-hidden />
            {dibuka >= total ? 'Semua pertemuan terbuka' : `Buka pertemuan ${dibuka + 1}`}
          </button>
        )}
      </div>

      {tampilan === 'peserta' ? (
        <>
          <div className="flex items-center gap-4 px-4 py-4">
            <ProgressRing value={persen} />
            <div>
              <p className="font-semibold">
                {selesaiTerbuka} dari {dibuka} materi sudah dipelajari
              </p>
              <p className="text-sm text-navy-600">
                Pertemuan berikutnya dibuka bertahap oleh {v.pengajarKecil}.
              </p>
            </div>
          </div>

          <ul className="divide-y divide-navy-100 border-t border-navy-100">
            {data.items.map((it) => {
              const terkunci = it.no > dibuka;
              const sudah = selesai.includes(it.no);
              const buka = terbuka === it.no && !terkunci;
              return (
                <li key={it.no}>
                  <button
                    type="button"
                    disabled={terkunci}
                    aria-expanded={buka}
                    aria-controls={`pertemuan-${it.no}`}
                    onClick={() => setTerbuka(buka ? null : it.no)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors enabled:hover:bg-navy-50 disabled:cursor-not-allowed"
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                        sudah
                          ? 'bg-ok text-white'
                          : terkunci
                            ? 'bg-navy-50 text-navy-400'
                            : 'bg-navy-100 text-navy-800'
                      }`}
                    >
                      {sudah ? (
                        <Check className="size-4" aria-hidden />
                      ) : terkunci ? (
                        <Lock className="size-3.5" aria-hidden />
                      ) : (
                        it.no
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate font-semibold ${terkunci ? 'text-navy-400' : ''}`}>
                        {it.judul}
                      </span>
                      <span className="block text-sm text-navy-500">
                        Minggu ke-{it.no}, {v.beban}
                      </span>
                    </span>
                    <span
                      className={`hidden shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold sm:inline ${
                        sudah
                          ? 'bg-emerald-50 text-ok'
                          : terkunci
                            ? 'bg-navy-50 text-navy-500'
                            : 'bg-sun-100 text-sun-700'
                      }`}
                    >
                      {sudah ? 'Sudah dipelajari' : terkunci ? 'Belum dibuka' : 'Belum dipelajari'}
                    </span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-navy-400 transition-transform ${buka ? 'rotate-180' : ''} ${
                        terkunci ? 'invisible' : ''
                      }`}
                      aria-hidden
                    />
                  </button>

                  {buka && (
                    <div id={`pertemuan-${it.no}`} className="bg-navy-50/70 px-4 pb-4 pt-1 sm:pl-[3.75rem]">
                      <p className="text-[15px] text-navy-700">{it.ringkas}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {it.berkas.map((b) => {
                          const Ikon = ikon[b.jenis];
                          return (
                            <li
                              key={b.nama}
                              className="inline-flex items-center gap-2 rounded-md border border-navy-100 bg-white px-2.5 py-1.5 text-sm text-navy-800"
                            >
                              <Ikon className="size-4 text-navy-500" aria-hidden />
                              {b.nama}
                            </li>
                          );
                        })}
                      </ul>
                      <button
                        type="button"
                        onClick={() => tandai(it.no, it.judul)}
                        className={`mt-4 inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                          sudah
                            ? 'border border-navy-200 text-navy-800 hover:bg-white'
                            : 'bg-navy-900 text-white hover:bg-navy-800'
                        }`}
                      >
                        {sudah ? 'Batalkan tanda' : 'Tandai sudah dipelajari'}
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <div className="px-4 py-4">
          <p className="text-[15px] text-navy-700">
            <strong className="text-navy-950">
              {dibuka} dari {total}
            </strong>{' '}
            pertemuan sudah terbuka untuk {n} {v.pesertaKecil}.
          </p>

          <ul className="mt-4 space-y-3">
            {data.items.map((it) => {
              const terkunci = it.no > dibuka;
              const jumlah = terkunci ? 0 : it.selesaiLain + (selesai.includes(it.no) ? 1 : 0);
              const p = Math.round((jumlah / n) * 100);
              const rendah = !terkunci && p < 60;
              return (
                <li key={it.no} className="rounded-lg border border-navy-100 px-3.5 py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className={`min-w-0 truncate font-semibold ${terkunci ? 'text-navy-400' : ''}`}>
                      {it.no}. {it.judul}
                    </p>
                    <p className={`shrink-0 text-sm ${terkunci ? 'text-navy-400' : 'text-navy-700'}`}>
                      {terkunci ? 'Belum dibuka' : `${jumlah} dari ${n} (${p}%)`}
                    </p>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-navy-100">
                    <div
                      className={`h-2 rounded-full transition-[width] duration-500 ${rendah ? 'bg-sun-500' : 'bg-navy-800'}`}
                      style={{ width: `${p}%` }}
                    />
                  </div>
                  {rendah && (
                    <button
                      type="button"
                      onClick={() =>
                        show(
                          `Pengingat terkirim ke ${n - jumlah} ${v.pesertaKecil} yang belum membuka pertemuan ${it.no}.`,
                        )
                      }
                      className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 underline decoration-navy-300 underline-offset-4 hover:decoration-navy-800"
                    >
                      <Bell className="size-3.5" aria-hidden />
                      Kirim pengingat ke {n - jumlah} {v.pesertaKecil}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <p className="mt-4 text-sm text-navy-500">
            Coba: tandai satu materi di tampilan {v.pesertaKecil}, lalu kembali ke sini. Angkanya ikut berubah.
          </p>
        </div>
      )}
    </DemoFrame>
  );
}
