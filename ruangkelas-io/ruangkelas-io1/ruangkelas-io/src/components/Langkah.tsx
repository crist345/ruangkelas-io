import { Container, H2 } from './ui';

const langkah = [
  {
    judul: 'Dosen membuat kelas',
    isi: 'Isi nama mata kuliah dan semester. Daftar mahasiswa bisa diimpor dari Excel atau CSV.',
  },
  {
    judul: 'Mahasiswa bergabung dengan kode',
    isi: 'Bagikan kode kelas di grup WhatsApp atau saat kuliah. Mahasiswa memasukkannya sekali, lalu kelasnya muncul.',
  },
  {
    judul: 'Tugas dan nilai berjalan',
    isi: 'Dosen menerbitkan tugas, mahasiswa mengumpulkan, dan nilainya masuk ke buku nilai tanpa dihitung ulang.',
  },
];

export function Langkah() {
  return (
    <section id="mulai" className="on-dark bg-navy-950 py-20 text-white ruled-dark lg:py-28">
      <Container>
        <H2 className="max-w-2xl">Mulai dalam tiga langkah.</H2>
        <ol className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {langkah.map((l, i) => (
            <li key={l.judul} className="border-t border-white/20 pt-6">
              <span className="font-display text-5xl font-semibold leading-none text-sun-400 tabular-nums">{i + 1}</span>
              <h3 className="mt-5 text-[1.35rem] font-semibold">{l.judul}</h3>
              <p className="mt-3 text-navy-100">{l.isi}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
