'use client';

import { TrendingUp, BarChart2, Compass } from 'lucide-react';
import { conclusions } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={28} />,
  BarChart2: <BarChart2 size={28} />,
  Compass: <Compass size={28} />,
};

const cardColors = ['#F9C02A', '#4CAF50', '#F9C02A'];

export default function Conclusions() {
  return (
    /* VERDE OSCURO — octava sección */
    <section className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
      <div className="max-w-5xl mx-auto">
        <ScrollReveal direction="up">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
              style={{ background: 'rgba(249,192,42,0.15)', color: '#F9C02A' }}>
              Cierre Académico
            </span>
            <h2 className="font-display font-bold mb-3"
              style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: '#ffffff' }}>
              Conclusiones
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {conclusions.map((c, idx) => (
            <ScrollReveal key={c.number} direction="up" delay={idx * 120}>
              <div className="rounded-2xl p-6 flex flex-col gap-4 transition-all hover:scale-[1.03] hover:-translate-y-1 h-full"
                style={{ background: '#f4f8f4', boxShadow: '0 8px 32px rgba(0,0,0,0.22)', transitionDuration: '0.3s', borderRadius: '20px' }}>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${cardColors[idx]}20`, color: cardColors[idx] }}>
                    {iconMap[c.icon]}
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl leading-none" style={{ color: cardColors[idx] }}>
                      {c.metric}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: '#4a6b4a' }}>{c.metricLabel}</div>
                  </div>
                </div>
                <h3 className="font-display font-bold text-base" style={{ color: '#0d1a0d' }}>{c.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#4a6b4a' }}>{c.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Reflexión académica */}
        <ScrollReveal direction="up" delay={400}>
          <div className="rounded-2xl p-8"
            style={{ background: 'rgba(249,192,42,0.08)', border: '1px solid rgba(249,192,42,0.2)' }}>
            <h3 className="font-display font-bold text-xl mb-4" style={{ color: '#F9C02A' }}>
              Reflexión Académica Final
            </h3>
            <p className="text-base leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.8)' }}>
              El Balance Social Cooperativo 2024 de Coopetrol demuestra que la{' '}
              <strong style={{ color: '#ffffff' }}>economía solidaria puede crear valor integral</strong>{' '}
              — económico, social, cultural y ambiental — para sus asociados. Los 7 principios cooperativos son los{' '}
              <strong style={{ color: '#4CAF50' }}>ejes organizadores</strong> que permiten medir, sistematizar y comunicar el desempeño social.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.8)' }}>
              El salto de -1.535% a +73.06% en rentabilidad social demuestra que el{' '}
              <strong style={{ color: '#F9C02A' }}>crecimiento económico cooperativo</strong> produce desarrollo humano real, y que el balance social es una herramienta estratégica, no solo un informe de cumplimiento.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
