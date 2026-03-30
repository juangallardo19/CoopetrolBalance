import Image from 'next/image';

const sources = [
  'Balance Social Cooperativo 2024 — Coopetrol',
  'Alianza Cooperativa Internacional (ACI)',
  'Supersolidaria — Circular 23/2020',
  'Ley 454/1998 — Colombia',
  'ISO 26000 — Responsabilidad Social',
  'ODS 2030',
];

export default function Footer() {
  return (
    <footer className="py-14 px-6" style={{ background: '#ffffff', borderTop: '2px solid rgba(27,94,32,0.15)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="mb-5">
              <Image src="/Logo.png" alt="Coopetrol" width={280} height={95}
                style={{ objectFit: 'contain', height: '80px', width: 'auto' }} />
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#4a6b4a' }}>
              Análisis académico del Balance Social Cooperativo 2024. Elaborado para Ingeniería de Software — Universidad Cooperativa de Colombia.
            </p>
          </div>

          {/* Fuentes */}
          <div>
            <h4 className="font-display font-semibold text-sm mb-3 uppercase tracking-wider" style={{ color: '#1B5E20' }}>
              Fuentes
            </h4>
            <ul className="flex flex-col gap-1.5">
              {sources.map((s, i) => (
                <li key={i} className="text-xs" style={{ color: '#4a6b4a' }}>· {s}</li>
              ))}
            </ul>
          </div>

          {/* Autor */}
          <div>
            <h4 className="font-display font-semibold text-sm mb-3 uppercase tracking-wider" style={{ color: '#1B5E20' }}>
              Elaborado por
            </h4>
            <p className="text-sm font-semibold" style={{ color: '#0d1a0d' }}>Juan Pablo Gallardo Rojas</p>
            <p className="text-xs mt-1" style={{ color: '#4a6b4a' }}>
              Ingeniería de Software<br />
              Universidad Cooperativa de Colombia<br />
              ID: 899433
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['React + Next.js 16', 'Tailwind CSS', 'Recharts'].map((t) => (
                <span key={t} className="px-3 py-1 rounded-lg text-xs font-semibold"
                  style={{ background: 'rgba(27,94,32,0.08)', color: '#1B5E20' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderTop: '1px solid rgba(27,94,32,0.1)', color: '#4a6b4a' }}>
          <span>Balance Social Coopetrol 2024 · Datos del informe oficial</span>
          <span style={{ color: '#1B5E20', fontWeight: 600 }}>Universidad Cooperativa · 2024</span>
        </div>
      </div>
    </footer>
  );
}
