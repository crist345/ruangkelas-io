'use client';

import { useState, type FormEvent } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { site } from '@/content/site';
import { useMode } from './ModeProvider';
import { Container, H2 } from './ui';

type Isian = { nama: string; institusi: string; peran: string; jumlah: string; catatan: string };
type Galat = Partial<Record<'nama' | 'institusi', string>>;

const kosong: Isian = { nama: '', institusi: '', peran: 'Guru', jumlah: 'Di bawah 100', catatan: '' };

const kolom =
  'mt-1.5 w-full rounded-lg border border-navy-200 bg-white px-3.5 py-2.5 text-[15px] text-navy-950 placeholder:text-navy-400';

export function Contact() {
  const { v } = useMode();
  const [f, setF] = useState<Isian>(kosong);
  const [galat, setGalat] = useState<Galat>({});
  const [terbuka, setTerbuka] = useState(false);

  const ubah = (k: keyof Isian) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));

  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const baru: Galat = {};
    if (!f.nama.trim()) baru.nama = 'Isi nama Anda.';
    if (!f.institusi.trim()) baru.institusi = `Isi nama ${v.institusi} Anda.`;
    setGalat(baru);
    if (Object.keys(baru).length > 0) return;

    const pesan =
      `Halo ${site.name}, saya ${f.nama.trim()} (${f.peran}) dari ${f.institusi.trim()}. ` +
      `Jumlah peserta sekitar ${f.jumlah}. ` +
      (f.catatan.trim() ? `Catatan: ${f.catatan.trim()}. ` : '') +
      'Saya ingin menjadwalkan demo.';
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(pesan)}`, '_blank', 'noopener,noreferrer');
    setTerbuka(true);
  };

  return (
    <section id="kontak" className="on-dark bg-navy-950 py-20 text-white ruled-dark lg:py-28">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <H2>Siapkan kelas semester depan agar lebih rapi.</H2>
          <p className="mt-4 text-lg text-navy-100">
            Ceritakan kebutuhan {v.institusi} Anda. Kami akan menghubungi untuk menjadwalkan demo singkat.
          </p>

          <ul className="mt-8 space-y-4 text-[15px]">
            <li>
              <a
                href={`https://wa.me/${site.contact.whatsapp}`}
                className="inline-flex items-center gap-3 text-navy-50 hover:text-white"
              >
                <MessageCircle className="size-5 text-sun-400" aria-hidden />
                WhatsApp {site.contact.whatsappTampil}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-3 text-navy-50 hover:text-white">
                <Mail className="size-5 text-sun-400" aria-hidden />
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={kirim} noValidate className="rounded-2xl bg-white p-6 text-navy-950 sm:p-8 lg:col-span-7">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="nama" className="text-sm font-semibold">
                Nama Anda
              </label>
              <input
                id="nama"
                value={f.nama}
                onChange={ubah('nama')}
                autoComplete="name"
                aria-invalid={Boolean(galat.nama)}
                aria-describedby={galat.nama ? 'galat-nama' : undefined}
                className={kolom}
              />
              {galat.nama && (
                <p id="galat-nama" className="mt-1 text-sm text-pen">
                  {galat.nama}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="institusi" className="text-sm font-semibold">
                Nama {v.institusi}
              </label>
              <input
                id="institusi"
                value={f.institusi}
                onChange={ubah('institusi')}
                autoComplete="organization"
                aria-invalid={Boolean(galat.institusi)}
                aria-describedby={galat.institusi ? 'galat-institusi' : undefined}
                className={kolom}
              />
              {galat.institusi && (
                <p id="galat-institusi" className="mt-1 text-sm text-pen">
                  {galat.institusi}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="peran-kontak" className="text-sm font-semibold">
                Peran Anda
              </label>
              <select id="peran-kontak" value={f.peran} onChange={ubah('peran')} className={kolom}>
                <option>Guru</option>
                <option>Dosen</option>
                <option>Kepala sekolah</option>
                <option>Pimpinan kampus</option>
                <option>Admin atau tata usaha</option>
                <option>Lainnya</option>
              </select>
            </div>

            <div>
              <label htmlFor="jumlah" className="text-sm font-semibold">
                Perkiraan jumlah {v.pesertaKecil}
              </label>
              <select id="jumlah" value={f.jumlah} onChange={ubah('jumlah')} className={kolom}>
                <option>Di bawah 100</option>
                <option>100 sampai 500</option>
                <option>500 sampai 2.000</option>
                <option>Di atas 2.000</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="catatan" className="text-sm font-semibold">
                Catatan <span className="font-normal text-navy-500">(boleh dikosongkan)</span>
              </label>
              <textarea id="catatan" rows={3} value={f.catatan} onChange={ubah('catatan')} className={`${kolom} resize-none`} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
            >
              <MessageCircle className="size-4" aria-hidden />
              Kirim lewat WhatsApp
            </button>
            <a
              href={`mailto:${site.contact.email}`}
              className="text-sm font-semibold text-navy-800 underline decoration-navy-300 underline-offset-4 hover:decoration-navy-800"
            >
              Lebih suka email
            </a>
          </div>

          <p role="status" aria-live="polite" className="mt-4 min-h-[1.5rem] text-sm text-navy-700">
            {terbuka && 'WhatsApp terbuka di tab baru. Periksa pesannya, lalu kirim.'}
          </p>
        </form>
      </Container>
    </section>
  );
}
