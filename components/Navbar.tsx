'use client';

import { useState, useEffect } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import Image from 'next/image';

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#que-es', label: 'Qué es' },
  { href: '#principios', label: 'Principios' },
  { href: '#impacto', label: 'Impacto' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#ods', label: 'ODS' },
  { href: '#conclusiones', label: 'Conclusiones' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: '#ffffff',
        borderBottom: scrolled ? '2px solid #1B5E20' : '1px solid rgba(27,94,32,0.15)',
        boxShadow: scrolled ? '0 4px 24px rgba(27,94,32,0.18)' : 'none',
        transform: scrolled ? 'translateY(0)' : 'translateY(0)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between" style={{ height: scrolled ? '88px' : '104px', transition: 'height 0.3s ease' }}>

          <button onClick={() => handleLink('#inicio')} aria-label="Inicio">
            <Image
              src="/Logo.png"
              alt="Coopetrol"
              width={360}
              height={120}
              style={{ objectFit: 'contain', height: scrolled ? '72px' : '88px', width: 'auto', transition: 'height 0.3s ease' }}
              priority
            />
          </button>

          <div className="hidden md:flex items-center gap-0.5">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleLink(l.href)}
                className="px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                style={{ color: '#1B5E20' }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = '#ffffff';
                  (e.target as HTMLElement).style.background = '#1B5E20';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = '#1B5E20';
                  (e.target as HTMLElement).style.background = 'transparent';
                }}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex">
            <a
              href="/balance-social-coopetrol-2024.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Balance-Social-Coopetrol-2024.pdf"
              className="flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-bold transition-all duration-200"
              style={{ background: '#1B5E20', color: '#ffffff', boxShadow: '0 2px 8px rgba(27,94,32,0.3)' }}
              onMouseEnter={(e) => { (e.currentTarget).style.background = '#2E7D32'; }}
              onMouseLeave={(e) => { (e.currentTarget).style.background = '#1B5E20'; }}
            >
              <FileDown size={16} />
              Balance Social PDF
            </a>
          </div>

          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} style={{ color: '#1B5E20' }}>
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-5 pt-2 flex flex-col gap-1"
          style={{ background: '#ffffff', borderTop: '2px solid #1B5E20' }}>
          <div className="flex justify-center py-3 mb-1">
            <Image src="/Logo.png" alt="Coopetrol" width={180} height={60}
              style={{ objectFit: 'contain', height: '50px', width: 'auto' }} />
          </div>
          {links.map((l) => (
            <button key={l.href} onClick={() => handleLink(l.href)}
              className="w-full text-left px-4 py-3 rounded-lg text-sm font-semibold"
              style={{ color: '#1B5E20' }}>
              {l.label}
            </button>
          ))}
          <a href="/balance-social-coopetrol-2024.pdf" target="_blank" rel="noopener noreferrer"
            download className="mt-3 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold"
            style={{ background: '#1B5E20', color: '#ffffff' }}>
            <FileDown size={16} />Descargar Balance Social PDF
          </a>
        </div>
      )}
    </nav>
  );
}
