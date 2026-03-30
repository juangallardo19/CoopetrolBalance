import type { Metadata } from 'next';
import { Oswald, DM_Sans } from 'next/font/google';
import './globals.css';

const oswald = Oswald({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const dmSans = DM_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Balance Social Cooperativo 2024 — Coopetrol',
  description:
    'Análisis académico interactivo del Balance Social Cooperativo 2024 de Coopetrol · Caja Cooperativa Petrolera. Los 7 principios del cooperativismo y su impacto en asociados.',
  openGraph: {
    title: 'Balance Social Cooperativo 2024 — Coopetrol',
    description: 'Análisis interactivo: 7 principios cooperativos, $18.500M en beneficios solidarios.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${oswald.variable} ${dmSans.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
