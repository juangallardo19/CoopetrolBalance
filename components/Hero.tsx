'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Building2, MapPin, Star } from 'lucide-react';

function useCountUp(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setValue(target); clearInterval(timer); }
      else setValue(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, start]);
  return value;
}

export default function Hero() {
  const [started, setStarted] = useState(false);
  const count = useCountUp(18500, 2200, started);

  useEffect(() => {
    setTimeout(() => setStarted(true), 400);
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#ffffff', paddingTop: '104px' }}
    >
      {/* Decoración de fondo sutil — círculos verdes y dorados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full" style={{
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(27,94,32,0.05) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        }} />
        <div className="absolute rounded-full" style={{
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(196,168,0,0.06) 0%, transparent 70%)',
          top: '-10%', right: '0%',
        }} />
        <div className="absolute rounded-full" style={{
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, rgba(27,94,32,0.05) 0%, transparent 70%)',
          bottom: '5%', left: '5%',
        }} />
        {/* Anillos decorativos */}
        {[1, 2, 3].map((i) => (
          <div key={i} className="absolute rounded-full" style={{
            width: `${120 + i * 100}px`, height: `${120 + i * 100}px`,
            border: `1px solid rgba(27,94,32,${0.06 - i * 0.015})`,
            bottom: `${10 + i * 5}%`, right: `${5 + i * 4}%`,
          }} />
        ))}
      </div>

      <style>{`
        @keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        .float { animation: floatY 4s ease-in-out infinite; }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(30px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .fade-up-1 { animation: fadeUp 0.7s ease forwards 0.1s; opacity:0; }
        .fade-up-2 { animation: fadeUp 0.7s ease forwards 0.3s; opacity:0; }
        .fade-up-3 { animation: fadeUp 0.7s ease forwards 0.5s; opacity:0; }
        .fade-up-4 { animation: fadeUp 0.7s ease forwards 0.7s; opacity:0; }
        .fade-up-5 { animation: fadeUp 0.7s ease forwards 0.9s; opacity:0; }
      `}</style>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        {/* Chip superior */}
        <div className="fade-up-1 flex justify-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-lg"
            style={{ background: 'rgba(27,94,32,0.1)', color: '#1B5E20' }}>
            Economía Solidaria
          </span>
        </div>

        {/* Título principal */}
        <h1 className="fade-up-2 font-display font-bold leading-tight mb-5"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', color: '#0d1a0d', letterSpacing: '0.01em' }}>
          Balance Social<br />
          <span style={{ color: '#1B5E20' }}>Cooperativo</span>{' '}
          <span style={{ color: '#C4A800' }}>2024</span>
        </h1>

        {/* Subtítulo */}
        <p className="fade-up-3 text-lg mb-10 max-w-xl mx-auto"
          style={{ color: '#4a6b4a', lineHeight: 1.7 }}>
          <strong style={{ color: '#1B5E20' }}>Coopetrol</strong> · Caja Cooperativa Petrolera · Especializada en Ahorro y Crédito
        </p>

        {/* Badges */}
        <div className="fade-up-4 flex flex-wrap justify-center gap-3 mb-12">
          {[
            { icon: <Building2 size={13} />, text: '71 años de existencia', bg: 'rgba(27,94,32,0.08)', color: '#1B5E20' },
            { icon: <MapPin size={13} />, text: '15 agencias', bg: 'rgba(196,168,0,0.1)', color: '#8a7000' },
            { icon: <Star size={13} />, text: '5to Balance Social', bg: 'rgba(27,94,32,0.08)', color: '#1B5E20' },
          ].map((b, i) => (
            <span key={i} className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold"
              style={{ background: b.bg, color: b.color }}>
              {b.icon}{b.text}
            </span>
          ))}
        </div>

        {/* Counter animado */}
        <div className="fade-up-5 inline-flex flex-col items-center p-8 rounded-2xl mb-12 float"
          style={{
            background: 'linear-gradient(135deg, #1B5E20, #2E7D32)',
            boxShadow: '0 8px 40px rgba(27,94,32,0.25)',
          }}>
          <div className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Total beneficios solidarios
          </div>
          <div className="font-display font-bold"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 4.5rem)', color: '#F9C02A', letterSpacing: '0.02em', lineHeight: 1 }}>
            ${count.toLocaleString('es-CO')}M
          </div>
          <div className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Al 31 de diciembre de 2024
          </div>
        </div>

        {/* Scroll */}
        <div className="flex justify-center">
          <button onClick={() => document.querySelector('#que-es')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center gap-2 text-xs font-medium transition-opacity opacity-40 hover:opacity-80"
            style={{ color: '#1B5E20' }}>
            Explorar
            <ChevronDown size={20} style={{ animation: 'floatY 2s ease-in-out infinite' }} />
          </button>
        </div>
      </div>
    </div>
  );
}
