'use client';

import { odsData } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

export default function ODS() {
  return (
    /* BLANCO — séptima sección */
    <section className="py-24 px-6" style={{ background: '#ffffff' }}>
      <div className="max-w-5xl mx-auto">
        <ScrollReveal direction="up">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-lg"
              style={{ background: 'rgba(27,94,32,0.1)', color: '#1B5E20' }}>
              Agenda 2030
            </span>
            <h2 className="font-display font-bold mb-4"
              style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: '#0d1a0d' }}>
              Alineación con los <span style={{ color: '#1B5E20' }}>ODS</span>
            </h2>
            <p className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: '#4a6b4a' }}>
              Coopetrol integra los Objetivos de Desarrollo Sostenible a sus estrategias cooperativas.
            </p>
          </div>
        </ScrollReveal>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {odsData.map((ods, i) => (
            <ScrollReveal key={ods.number} direction="up" delay={i * 50}>
              <div className="flex flex-col items-center gap-2 p-3 rounded-2xl cursor-default transition-transform hover:scale-110"
                style={{ background: `${ods.color}12`, border: `2px solid ${ods.color}35`, minWidth: '90px' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-lg"
                  style={{ background: ods.color, color: '#fff' }}>
                  {ods.number}
                </div>
                <div className="text-xs font-medium text-center leading-tight"
                  style={{ color: '#1a2a1a', maxWidth: '80px' }}>
                  {ods.name}
                </div>
                <div className="flex gap-1">
                  {ods.principles.map((p) => (
                    <span key={p} className="px-1.5 py-0.5 rounded-full font-medium"
                      style={{ background: `${ods.color}20`, color: ods.color, fontSize: '0.65rem' }}>
                      P{p}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Cita — bloque verde oscuro sobre blanco */}
        <ScrollReveal direction="up" delay={200}>
          <div className="p-8 rounded-2xl text-center"
            style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)', color: '#ffffff' }}>
            <div className="text-4xl mb-4 font-display font-bold" style={{ color: '#F9C02A' }}>"</div>
            <p className="text-base leading-relaxed italic max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.85)' }}>
              Al integrar los ODS a las estrategias, mejora la calidad de vida de los asociados y sus familias,
              promoviendo la <strong style={{ color: '#4CAF50' }}>igualdad de género</strong>,{' '}
              <strong style={{ color: '#F9C02A' }}>educación de calidad</strong>,{' '}
              <strong style={{ color: '#F9C02A' }}>reducción de la pobreza</strong> y{' '}
              <strong style={{ color: '#4CAF50' }}>sostenibilidad ambiental</strong>.
            </p>
            <p className="text-xs mt-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
              — Balance Social Cooperativo 2024, Coopetrol
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
