'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { ModeToggle } from './ModeToggle';
import { ButtonLink, Container } from './ui';

const tautan = [
  { href: '#fitur', label: 'Fitur' },
  { href: '#peran', label: 'Untuk siapa' },
  { href: '#mulai', label: 'Cara mulai' },
  { href: '#paket', label: 'Paket' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [buka, setBuka] = useState(false);

  return (
    <header className="on-dark sticky top-0 z-50 border-b border-white/10 bg-navy-950/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-label="RuangKelas.io, kembali ke atas">
          <Logo />
        </a>

        <nav aria-label="Menu utama" className="hidden items-center gap-7 text-[15px] text-navy-100 lg:flex">
          {tautan.map((t) => (
            <a key={t.href} href={t.href} className="transition-colors hover:text-white">
              {t.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <ModeToggle />
          <ButtonLink href="#kontak" className="!px-4 !py-2">
            Minta demo
          </ButtonLink>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg text-white hover:bg-white/10 lg:hidden"
          aria-expanded={buka}
          aria-controls="menu-ponsel"
          aria-label={buka ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setBuka((b) => !b)}
        >
          {buka ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </Container>

      {buka && (
        <div id="menu-ponsel" className="border-t border-white/10 bg-navy-950 pb-6 lg:hidden">
          <Container>
            <nav aria-label="Menu ponsel" className="flex flex-col py-2">
              {tautan.map((t) => (
                <a
                  key={t.href}
                  href={t.href}
                  onClick={() => setBuka(false)}
                  className="border-b border-white/10 py-3.5 text-lg text-navy-50"
                >
                  {t.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <ModeToggle />
              <ButtonLink href="#kontak" className="!py-2.5">
                Minta demo
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
