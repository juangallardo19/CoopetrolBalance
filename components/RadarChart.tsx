'use client';

import { useState } from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { radarData } from '@/lib/data';
import ScrollReveal from './ScrollReveal';

export default function RadarChartSection() {
  const [show2023, setShow2023] = useState(true);
  const [show2024, setShow2024] = useState(true);
  const [showMeta, setShowMeta] = useState(true);

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="p-3 rounded-xl text-sm"
        style={{ background: '#1B5E20', boxShadow: '0 4px 16px rgba(0,0,0,0.4)', color: '#ffffff' }}>
        <p className="font-bold mb-2" style={{ color: '#F9C02A' }}>{label}</p>
        {payload.map((e, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background: e.color }} />
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>{e.name}:</span>
            <span className="font-bold">{e.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    /* VERDE OSCURO — cuarta sección */
    <section className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
      <div className="max-w-5xl mx-auto">
        <ScrollReveal direction="up">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
              style={{ background: 'rgba(249,192,42,0.15)', color: '#F9C02A' }}>
              Análisis Gráfico
            </span>
            <h2 className="font-display font-bold mb-3"
              style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: '#ffffff' }}>
              Cumplimiento de Principios
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem' }}>
              Coopetrol 2024 vs 2023 — Escala: 1 Regular · 2 Bueno · 3 Satisfactorio
            </p>
          </div>
        </ScrollReveal>

        {/* Toggles */}
        <ScrollReveal direction="up" delay={100}>
          <div className="flex justify-center gap-3 mb-8 flex-wrap">
            {[
              { key: 'meta', label: 'Meta (3.0)', color: '#F9C02A', active: showMeta, toggle: setShowMeta },
              { key: '2024', label: '2024', color: '#4CAF50', active: show2024, toggle: setShow2024 },
              { key: '2023', label: '2023', color: '#90A4AE', active: show2023, toggle: setShow2023 },
            ].map((item) => (
              <button key={item.key} onClick={() => item.toggle(!item.active)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: item.active ? `${item.color}20` : '#1e5e22',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
                  color: item.active ? item.color : 'rgba(255,255,255,0.35)',
                }}>
                <span className="w-3 h-3 rounded-full" style={{ background: item.active ? item.color : 'rgba(255,255,255,0.2)' }} />
                {item.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={150}>
          <div className="rounded-2xl p-6"
            style={{ background: '#f4f8f4', boxShadow: '0 6px 24px rgba(0,0,0,0.18)' }}>
            <ResponsiveContainer width="100%" height={420}>
              <RadarChart data={radarData} outerRadius="75%">
                <PolarGrid stroke="rgba(27,94,32,0.15)" />
                <PolarAngleAxis dataKey="principio" tick={{ fill: '#1a2a1a', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 3]} tick={{ fill: 'rgba(13,26,13,0.45)', fontSize: 10 }} tickCount={4} />
                <Tooltip content={<CustomTooltip />} />
                {showMeta && <Radar name="Meta" dataKey="meta" stroke="#F9C02A" strokeWidth={2} strokeDasharray="5 4" fill="#F9C02A" fillOpacity={0.05} />}
                {show2024 && <Radar name="2024" dataKey="resultado2024" stroke="#4CAF50" strokeWidth={2.5} fill="#4CAF50" fillOpacity={0.15} dot={{ fill: '#4CAF50', r: 4 }} />}
                {show2023 && <Radar name="2023" dataKey="resultado2023" stroke="#90A4AE" strokeWidth={1.5} fill="#90A4AE" fillOpacity={0.07} dot={{ fill: '#90A4AE', r: 3 }} />}
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={250}>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {[
              { label: 'Mayor avance', value: 'Formación', detail: '+60% en cobertura educativa', color: '#F9C02A' },
              { label: 'Meta alcanzada', value: 'Autonomía', detail: '3.0/3.0 — 100% del objetivo', color: '#4CAF50' },
              { label: 'Área de mejora', value: 'Comunidad', detail: '1.2/3.0 — programas ambientales', color: '#ef5350' },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-xl text-center"
                style={{ background: '#f4f8f4', boxShadow: '0 6px 20px rgba(0,0,0,0.18)' }}>
                <div className="text-xs font-medium mb-1" style={{ color: '#4a6b4a' }}>{item.label}</div>
                <div className="font-display font-bold text-lg" style={{ color: item.color }}>{item.value}</div>
                <div className="text-xs mt-1" style={{ color: '#4a6b4a' }}>{item.detail}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
