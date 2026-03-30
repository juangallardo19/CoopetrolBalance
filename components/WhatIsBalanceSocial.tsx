'use client';

import { BarChart2, Handshake, Search } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import ImagePlaceholder from './ImagePlaceholder';

const cards = [
  { icon: <BarChart2 size={22} />, title: 'Mide resultados', text: 'Cuantitativos y cualitativos del cumplimiento de la Responsabilidad Social Solidaria', color: '#1B5E20' },
  { icon: <Handshake size={22} />, title: 'Evalúa RSS', text: 'Responsabilidad Social Solidaria a través de 53 indicadores por principios', color: '#C4A800' },
  { icon: <Search size={22} />, title: 'Analiza mejoras', text: 'Identifica brechas entre resultados actuales y metas cooperativas por principio', color: '#2E7D32' },
];

export default function WhatIsBalanceSocial() {
  return (
    <section className="py-24 px-6" style={{ background: '#ffffff' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal direction="left">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-lg"
              style={{ background: 'rgba(27,94,32,0.1)', color: '#1B5E20' }}>
              Concepto Base
            </span>
            <h2 className="font-display font-bold leading-tight mb-6"
              style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: '#0d1a0d' }}>
              ¿Qué es el{' '}
              <span style={{ color: '#1B5E20' }}>Balance Social?</span>
            </h2>

            <div className="p-5 rounded-2xl mb-5" style={{ background: '#e8f5e9', borderLeft: '4px solid #1B5E20', boxShadow: '0 4px 16px rgba(27,94,32,0.1)' }}>
              <p className="text-sm font-semibold mb-1" style={{ color: '#1B5E20' }}>Supersolidaria</p>
              <p className="text-base leading-relaxed" style={{ color: '#1a2a1a' }}>
                "Herramienta de gestión que recoge resultados cuantitativos y cualitativos del cumplimiento de la <strong>Responsabilidad Social</strong> de una organización de economía solidaria."
              </p>
            </div>

            <div className="p-5 rounded-2xl mb-8" style={{ background: '#f9f3d0', borderLeft: '4px solid #C4A800', boxShadow: '0 4px 16px rgba(196,168,0,0.1)' }}>
              <p className="text-sm font-semibold mb-1" style={{ color: '#8a7000' }}>ACI-Américas</p>
              <p className="text-base leading-relaxed" style={{ color: '#1a2a1a' }}>
                Herramienta para medirse y <strong>rendir cuentas</strong> a asociados y grupos de interés sobre el cumplimiento de los principios cooperativos.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-2 p-3 rounded-2xl text-xs"
              style={{ background: '#e8f5e9' }}>
              <span style={{ color: '#1B5E20', fontWeight: 600 }}>Lineamientos:</span>
              {['ACI', 'Supersolidaria', 'ISO 26000', 'Circular 23/2020', 'ODS 2030'].map((l) => (
                <span key={l} className="px-2 py-0.5 rounded-lg font-medium"
                  style={{ background: 'rgba(27,94,32,0.12)', color: '#1B5E20' }}>{l}</span>
              ))}
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-4">
            <ScrollReveal direction="right" delay={100}>
              <ImagePlaceholder
                label="Portada del Balance Social 2024"
                description="Captura de la portada del Balance Social PDF (pág. 1)"
                aspectRatio="16/7" accent="#F9C02A" src="/portada.jpg" />
            </ScrollReveal>

            {cards.map((c, i) => (
              <ScrollReveal key={i} direction="right" delay={200 + i * 100}>
                <div className="flex items-start gap-4 p-5 rounded-3xl transition-transform hover:scale-[1.02]"
                  style={{ background: '#ffffff', boxShadow: '0 6px 28px rgba(27,94,32,0.13)' }}>
                  <div className="flex-shrink-0 p-3 rounded-2xl" style={{ background: `${c.color}15`, color: c.color }}>
                    {c.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base mb-1" style={{ color: '#0d1a0d' }}>{c.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#4a6b4a' }}>{c.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}

            <ScrollReveal direction="up" delay={500}>
              <div className="p-5 rounded-3xl text-center"
                style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)', boxShadow: '0 6px 28px rgba(27,94,32,0.3)', color: '#ffffff' }}>
                <div className="font-display font-bold" style={{ fontSize: '3rem', color: '#F9C02A', lineHeight: 1 }}>53</div>
                <div className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  indicadores en 7 principios cooperativos
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
