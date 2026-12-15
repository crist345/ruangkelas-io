import { Check } from 'lucide-react';
import { paket } from '@/content/site';
import { ButtonLink, Container, H2 } from './ui';

export function Pricing() {
  return (
    <section id="paket" className="bg-paper py-20 lg:py-28">
      <Container>
        <div className="max-w-3xl">
          <H2>Gratis untuk memulai. Bayar hanya bila institusi butuh lebih.</H2>
          <p className="mt-4 text-lg text-navy-700">
            Guru dan dosen bisa membuat kelas sendiri tanpa biaya. Paket institusi menambah pengelolaan bersama, laporan,
            dan pendampingan.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {paket.map((p) => (
            <div
              key={p.nama}
              className={`flex flex-col rounded-2xl p-7 ${
                p.unggulan ? 'bg-navy-900 text-white' : 'border border-navy-200 bg-white'
              }`}
            >
              <h3 className="text-xl font-semibold">{p.nama}</h3>
              <p className={`mt-1 text-[15px] ${p.unggulan ? 'text-navy-100' : 'text-navy-600'}`}>{p.ringkas}</p>

              <p className="mt-6 font-display text-4xl font-semibold leading-none">{p.harga}</p>
              <p className={`mt-1.5 text-sm ${p.unggulan ? 'text-navy-200' : 'text-navy-500'}`}>{p.satuan}</p>

              <ul className="mt-6 flex-1 space-y-3 text-[15px]">
                {p.fitur.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check
                      className={`mt-1 size-4 shrink-0 ${p.unggulan ? 'text-sun-400' : 'text-ok'}`}
                      aria-hidden
                    />
                    <span className={p.unggulan ? 'text-navy-50' : 'text-navy-800'}>{f}</span>
                  </li>
                ))}
              </ul>

              <ButtonLink
                href="#kontak"
                variant={p.unggulan ? 'primary' : 'outline'}
                className="mt-8 w-full"
              >
                {p.cta}
              </ButtonLink>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
