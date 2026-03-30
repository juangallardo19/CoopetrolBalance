'use client';

import { useState } from 'react';
import { principles } from '@/lib/data';
import PrincipleCard from './PrincipleCard';
import ScrollReveal from './ScrollReveal';
import ImagePlaceholder from './ImagePlaceholder';

export default function SevenPrinciples() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    /* BLANCO — tercera sección */
    <section className="py-24 px-6" style={{ background: '#ffffff' }}>
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="up">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-lg"
              style={{ background: 'rgba(27,94,32,0.1)', color: '#1B5E20' }}>
              Ítem 1 — Metodología
            </span>
            <h2 className="font-display font-bold mb-4"
              style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: '#0d1a0d' }}>
              Los 7 Principios del{' '}
              <span style={{ color: '#1B5E20' }}>Cooperativismo</span>
            </h2>
            <p className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: '#4a6b4a' }}>
              Los principios cooperativos son el corazón metodológico del Balance Social —{' '}
              <strong style={{ color: '#1B5E20' }}>ejes organizadores de los 53 indicadores</strong>{' '}
              que permiten medir el desempeño social de Coopetrol.
            </p>
          </div>
        </ScrollReveal>

        {/* Imagen asamblea */}
        <ScrollReveal direction="up" delay={100}>
          <div className="mb-10">
            <ImagePlaceholder
              label="Asamblea o reunión de delegados Coopetrol"
              description="Foto de asamblea general o reunión cooperativa. Búscala en el Balance Social PDF o en las redes de Coopetrol"
              aspectRatio="21/6" accent="#1B5E20" src="/asamblea.jpg" />
          </div>
        </ScrollReveal>

        {/* Caja metodología — verde oscuro sobre blanco */}
        <ScrollReveal direction="up" delay={150}>
          <div className="grid md:grid-cols-2 gap-4 mb-12 p-6 rounded-2xl"
            style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)', color: '#ffffff' }}>
            <div className="flex flex-col gap-3">
              <h3 className="font-display font-bold text-lg" style={{ color: '#F9C02A' }}>
                ¿Por qué son la metodología?
              </h3>
              {['Ejes organizadores de los 53 indicadores', 'Sistematizan información cuantitativa y cualitativa', 'Conectan el desempeño económico con el social'].map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                    style={{ background: 'rgba(249,192,42,0.2)', color: '#F9C02A' }}>{i + 1}</span>
                  {item}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-display font-bold text-lg" style={{ color: '#4CAF50' }}>Base normativa</h3>
              {['Circular 23/2020 de Supersolidaria', 'Ley 454/1998 — Cooperativismo colombiano', 'Alianza Cooperativa Internacional (ACI)', 'ISO 26000 — Responsabilidad Social'].map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: '#4CAF50' }} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Filtros de principios */}
        <ScrollReveal direction="up" delay={200}>
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {principles.map((p) => (
              <button key={p.number} onClick={() => toggle(p.number - 1)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: openIndex === p.number - 1 ? p.color : 'rgba(27,94,32,0.07)',
                  color: openIndex === p.number - 1 ? '#fff' : '#1B5E20',
                  boxShadow: openIndex === p.number - 1 ? '0 2px 8px rgba(27,94,32,0.3)' : 'none',
                }}>
                <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                P{p.number}. {p.shortName}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Acordeón — fondo verde oscuro */}
        <ScrollReveal direction="up" delay={250}>
          <div className="rounded-2xl overflow-hidden p-4"
            style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
            <div className="flex flex-col gap-3">
              {principles.map((p, i) => (
                <PrincipleCard key={p.number} principle={p} isOpen={openIndex === i} onToggle={() => toggle(i)} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
