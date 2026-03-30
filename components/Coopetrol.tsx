'use client';

import { Calendar, MapPin, Globe, Building } from 'lucide-react';
import Image from 'next/image';
import ScrollReveal from './ScrollReveal';
import ImagePlaceholder from './ImagePlaceholder';

const stats = [
  { icon: <Calendar size={22} />, value: '71', label: 'Años de existencia', color: '#F9C02A' },
  { icon: <MapPin size={22} />, value: '15', label: 'Agencias + 5 puntos', color: '#F9C02A' },
  { icon: <Globe size={22} />, value: 'Nac.', label: 'Alcance nacional', color: '#F9C02A' },
  { icon: <Building size={22} />, value: 'CCA', label: 'Caja Cooperativa A&C', color: '#F9C02A' },
];

export default function Coopetrol() {
  return (
    /* VERDE OSCURO — segunda sección */
    <section className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="up">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
              style={{ background: 'rgba(249,192,42,0.15)', color: '#F9C02A' }}>
              La Organización
            </span>
            <h2 className="font-display font-bold" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: '#ffffff' }}>
              ¿Quiénes son?
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <ScrollReveal direction="left" delay={100}>
            <div className="rounded-3xl p-8 relative overflow-hidden"
              style={{ background: '#f4f8f4', boxShadow: '0 8px 32px rgba(0,0,0,0.22)', borderRadius: '20px' }}>
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, #F9C02A, transparent)', transform: 'translate(30%,-30%)' }} />

              <div className="relative z-10">
                {/* Logo sobre verde oscuro — transparente, se ve perfecto */}
                <div className="mb-6">
                  <Image src="/Logo.png" alt="Logo Coopetrol" width={200} height={68}
                    style={{ objectFit: 'contain', height: '56px', width: 'auto' }} />
                </div>

                <div className="p-4 rounded-xl mb-6"
                  style={{ background: 'rgba(249,192,42,0.1)', borderLeft: '3px solid #C4A800' }}>
                  <p className="text-sm font-medium italic leading-relaxed" style={{ color: '#1a2a1a' }}>
                    "Comprometidos con el <strong style={{ color: '#C4A800' }}>Mejor Vivir</strong> de nuestros asociados, familias y comunidad."
                  </p>
                </div>

                <p className="text-sm leading-relaxed mb-6" style={{ color: '#4a6b4a' }}>
                  "Promovemos el consumo responsable y alternativas que abordan necesidades económicas, sociales, culturales y medioambientales."
                </p>

                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
                  style={{ background: 'rgba(249,192,42,0.15)', color: '#F9C02A' }}>
                  5to Balance Social Cooperativo
                </span>
              </div>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <ScrollReveal key={i} direction="right" delay={200 + i * 80}>
                  <div className="rounded-2xl p-6 flex flex-col gap-3 transition-transform hover:scale-105 h-full"
                    style={{ background: '#f4f8f4', boxShadow: '0 8px 32px rgba(0,0,0,0.22)', borderRadius: '20px' }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: 'rgba(196,168,0,0.15)', color: s.color }}>
                      {s.icon}
                    </div>
                    <div className="font-display font-bold text-3xl" style={{ color: s.color }}>{s.value}</div>
                    <div className="text-xs font-medium" style={{ color: '#4a6b4a' }}>{s.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal direction="up" delay={450}>
              <ImagePlaceholder
                label="Sede principal o agencia Coopetrol"
                description="Foto de una sede de Coopetrol. Búscala en Google: 'Coopetrol sede Bogotá'"
                aspectRatio="16/7" accent="#F9C02A" src="/sede.jpg" />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
