import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/figtree';
import '@fontsource-variable/literata';
import '@fontsource-variable/caveat';
import './globals.css';
import { site } from '@/content/site';

const judul = `${site.name}: ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: { default: judul, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/',
    siteName: site.name,
    title: judul,
    description: site.description,
  },
  twitter: { card: 'summary', title: judul, description: site.description },
};

export const viewport: Viewport = {
  themeColor: '#0A1332',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
