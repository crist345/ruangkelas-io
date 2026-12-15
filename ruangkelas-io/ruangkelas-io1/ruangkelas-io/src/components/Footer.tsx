import { site } from '@/content/site';
import { Logo } from './Logo';
import { Container } from './ui';

const kelompok = [
  {
    judul: 'Produk',
    tautan: [
      { href: '#kelas', label: 'Kelas contoh' },
      { href: '#fitur', label: 'Fitur' },
      { href: '#mulai', label: 'Cara mulai' },
    ],
  },
  {
    judul: 'Bantuan',
    tautan: [
      { href: '#faq', label: 'Pertanyaan umum' },
      { href: '#kontak', label: 'Minta demo' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark border-t border-white/10 bg-navy-950 text-navy-100">
      <Container className="grid grid-cols-1 gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <Logo />
          <p className="mt-4 max-w-sm text-[15px]">{site.tagline}</p>
        </div>

        {kelompok.map((k) => (
          <nav key={k.judul} aria-label={k.judul} className="md:col-span-2">
            <p className="font-semibold text-white">{k.judul}</p>
            <ul className="mt-3 space-y-2 text-[15px]">
              {k.tautan.map((t) => (
                <li key={t.href}>
                  <a href={t.href} className="hover:text-white">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="md:col-span-2">
          <p className="font-semibold text-white">Hubungi</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            <li>
              <a href={`mailto:${site.contact.email}`} className="break-all hover:text-white">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${site.contact.whatsapp}`} className="hover:text-white">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container>
        <p className="border-t border-white/10 py-6 text-sm text-navy-300">
          © {new Date().getFullYear()} {site.name}. Semua hak dilindungi.
        </p>
      </Container>
    </footer>
  );
}
