'use client';

import { useState } from 'react';
import { DollarSign, Users, GraduationCap, Leaf } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import ImagePlaceholder from './ImagePlaceholder';

const tabs = [
  {
    id: 'economica', label: 'Económica', icon: DollarSign, color: '#1B5E20',
    title: 'Dimensión Económica',
    items: [
      { label: 'Beneficios solidarios totales', value: '$18.500M', highlight: true },
      { label: 'Beneficios directos', value: '$1.651.994 (miles)', highlight: false },
      { label: 'Beneficios indirectos', value: '$16.848.063 (miles)', highlight: false },
      { label: 'Rentabilidad social 2024', value: '+73.06%', highlight: true },
      { label: 'Rentabilidad social 2023', value: '-1.535%', highlight: false },
      { label: 'Cultura de ahorro', value: '66.16% ✅', highlight: false },
    ],
    quote: 'El crecimiento económico de Coopetrol se convierte en transferencia de valor real a sus asociados.',
    barData: [{ label: 'Directos', value: 1651, max: 18500, color: '#1B5E20' }, { label: 'Indirectos', value: 16848, max: 18500, color: '#2E7D32' }],
    imgLabel: 'Gráfico de beneficios del Balance Social 2024', imgDesc: 'Captura del gráfico de transferencia solidaria del PDF', imgSrc: '/beneficios.jpg',
  },
  {
    id: 'social', label: 'Social', icon: Users, color: '#C4A800',
    title: 'Dimensión Social',
    items: [
      { label: 'Total beneficios entregados', value: '+32.000', highlight: true },
      { label: 'Plan exequial Coserfun', value: '4.811 asociados', highlight: false },
      { label: 'Becas COOPETROL-ICETEX', value: '22 becas ($916M)', highlight: false },
      { label: 'Bienestar y recreación', value: '7.642 asociados', highlight: false },
      { label: 'Formación y capacitación', value: '2.363 participantes', highlight: false },
      { label: 'Satisfacción de asociados', value: '94% ✅', highlight: true },
    ],
    quote: '"Un asociado informado es un asociado con sentido de pertenencia" — Coopetrol 2024',
    barData: [{ label: 'Bienestar', value: 7642, max: 32000, color: '#C4A800' }, { label: 'Formación', value: 2363, max: 32000, color: '#8a7000' }, { label: 'Coserfun', value: 4811, max: 32000, color: '#F9C02A' }],
    imgLabel: 'Evento de bienestar o entrega de becas Coopetrol', imgDesc: 'Busca en las redes sociales de Coopetrol o en el Balance Social PDF (sección social)', imgSrc: '/bienestar.jpg',
  },
  {
    id: 'cultural', label: 'Cultural', icon: GraduationCap, color: '#1B5E20',
    title: 'Dimensión Cultural / Educativa',
    items: [
      { label: 'Cobertura educación 2024', value: '43.06%', highlight: true },
      { label: 'Cobertura educación 2023', value: '9.28%', highlight: false },
      { label: 'Formación directivos', value: '312.5% (meta ≥80%)', highlight: false },
      { label: 'Formación empleados', value: '53.4% (meta ≥50%)', highlight: false },
      { label: 'PESEM 2023-2026', value: 'Proyecto Educativo activo', highlight: false },
      { label: 'Plataforma Balancoop', value: 'Extracto en tiempo real', highlight: false },
    ],
    quote: 'El PESEM 2023-2026 y la plataforma Balancoop construyen una cultura cooperativa digital.',
    barData: [{ label: '2023', value: 9.28, max: 100, color: '#90A4AE' }, { label: '2024', value: 43.06, max: 100, color: '#1B5E20' }],
    imgLabel: 'Jornada de capacitación o formación Coopetrol', imgDesc: 'Foto de taller educativo — sección Principio 4 del Balance Social PDF', imgSrc: '/formacion.jpg',
  },
  {
    id: 'ambiental', label: 'Ambiental', icon: Leaf, color: '#2E7D32',
    title: 'Dimensión Ambiental',
    items: [
      { label: 'Programas ambientales activos', value: '0% (área de mejora)', highlight: true },
      { label: 'Proveedores locales', value: '31.91% (meta 50%)', highlight: false },
      { label: 'ODS alineado', value: 'ODS 13 — Acción por el clima', highlight: false },
      { label: 'Plan 2025', value: 'Fortalecer conservación', highlight: false },
    ],
    quote: 'Coopetrol reconoce la deuda ambiental y proyecta el desarrollo sostenible como prioridad 2025.',
    barData: [{ label: 'Prov. locales', value: 31.91, max: 100, color: '#2E7D32' }, { label: 'Meta', value: 50, max: 100, color: 'rgba(46,125,50,0.3)' }],
    imgLabel: 'Imagen de sostenibilidad ambiental', imgDesc: 'Imagen libre de Unsplash: busca "cooperativa sostenible colombia" o "medio ambiente empresa"', imgSrc: '/ambiental.jpg',
  },
];

function Bar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-xs" style={{ color: '#4a6b4a' }}>
        <span>{label}</span>
        <span className="font-bold" style={{ color: '#1a2a1a' }}>{value.toLocaleString('es-CO')}</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(27,94,32,0.1)' }}>
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export default function ImpactSection() {
  const [activeTab, setActiveTab] = useState('economica');
  const tab = tabs.find((t) => t.id === activeTab)!;
  const TabIcon = tab.icon;
  const iconColor = tab.color === '#1B5E20' || tab.color === '#2E7D32' ? '#4CAF50' : '#F9C02A';

  return (
    /* BLANCO — quinta sección */
    <section className="py-24 px-6" style={{ background: '#ffffff' }}>
      <style>{`
        @keyframes tabFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .tab-content { animation: tabFadeIn 0.35s ease forwards; }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="up">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-lg"
              style={{ background: 'rgba(27,94,32,0.1)', color: '#1B5E20' }}>
              Ítem 2 — Impacto
            </span>
            <h2 className="font-display font-bold mb-3"
              style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: '#0d1a0d' }}>
              Impacto en los{' '}
              <span style={{ color: '#1B5E20' }}>Asociados</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal direction="up" delay={100}>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button key={t.id} onClick={() => setActiveTab(t.id)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
                  style={{
                    background: activeTab === t.id ? t.color : '#f0f2f0',
                    color: activeTab === t.id ? '#ffffff' : '#1B5E20',
                    boxShadow: activeTab === t.id ? `0 4px 14px ${t.color}55` : '0 2px 8px rgba(0,0,0,0.08)',
                  }}>
                  <Icon size={18} />{t.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div key={activeTab} className="tab-content grid md:grid-cols-2 gap-8">
          {/* Lista */}
          <div className="rounded-2xl p-6" style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)', color: '#ffffff', boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${tab.color}25` }}>
                <TabIcon size={30} color={iconColor} />
              </div>
              <h3 className="font-display font-bold text-xl" style={{ color: iconColor }}>
                {tab.title}
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {tab.items.map((item, i) => (
                <div key={i} className="flex items-start justify-between gap-3 p-3 rounded-xl"
                  style={{
                    background: item.highlight ? `${tab.color === '#1B5E20' || tab.color === '#2E7D32' ? '#4CAF50' : '#C4A800'}15` : 'rgba(255,255,255,0.04)',
                    borderLeft: item.highlight ? `3px solid ${tab.color === '#1B5E20' || tab.color === '#2E7D32' ? '#4CAF50' : '#C4A800'}` : '3px solid transparent',
                  }}>
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{item.label}</span>
                  <span className="text-sm font-bold text-right flex-shrink-0"
                    style={{ color: item.highlight ? iconColor : '#ffffff' }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Imagen + Gráfico + Cita */}
          <div className="flex flex-col gap-5">
            <ImagePlaceholder label={tab.imgLabel} description={tab.imgDesc} aspectRatio="16/7" accent={tab.color} src={tab.imgSrc} />

            <div className="rounded-2xl p-6" style={{ background: '#ffffff', boxShadow: '0 4px 20px rgba(27,94,32,0.12)' }}>
              <h4 className="font-bold text-sm mb-4" style={{ color: '#1a2a1a' }}>Visualización comparativa</h4>
              <div className="flex flex-col gap-4">
                {tab.barData.map((b, i) => <Bar key={i} {...b} />)}
              </div>
            </div>

            <div className="p-5 rounded-2xl"
              style={{ background: `${tab.color}0d` }}>
              <p className="text-base italic leading-relaxed" style={{ color: '#1a2a1a' }}>{tab.quote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
