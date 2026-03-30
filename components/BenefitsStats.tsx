'use client';

import { useEffect, useRef, useState } from 'react';
import { DollarSign, Gift, Heart, GraduationCap, Award, MapPin } from 'lucide-react';
import { statsData } from '@/lib/data';

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign size={28} />,
  Gift: <Gift size={28} />,
  Heart: <Heart size={28} />,
  GraduationCap: <GraduationCap size={28} />,
  Award: <Award size={28} />,
  MapPin: <MapPin size={28} />,
};

/* Colores Coopetrol para cada stat */
const statColors = ['#F9C02A', '#4CAF50', '#F9C02A', '#4CAF50', '#F9C02A', '#4CAF50'];

function AnimatedCounter({ target, started }: { target: number; started: boolean }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return;
    const step = target / (1800 / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setValue(target); clearInterval(timer); }
      else setValue(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [target, started]);
  return <>{value.toLocaleString('es-CO')}</>;
}

export default function BenefitsStats() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); observer.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    /* VERDE OSCURO — sexta sección */
    <section ref={ref} className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full"
            style={{ background: 'rgba(249,192,42,0.15)', color: '#F9C02A' }}>
            Números que Hablan
          </span>
          <h2 className="font-display font-bold" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', color: '#ffffff' }}>
            Resultados en <span style={{ color: '#F9C02A' }}>Cifras</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {statsData.map((stat, i) => (
            <div key={i}
              className="rounded-2xl p-6 flex flex-col gap-3 transition-all hover:scale-105 hover:-translate-y-1"
              style={{ background: '#f4f8f4', boxShadow: '0 8px 32px rgba(0,0,0,0.22)', transitionDuration: '0.3s', borderRadius: '20px' }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: `${statColors[i]}20`, color: statColors[i] }}>
                {iconMap[stat.icon]}
              </div>
              <div className="font-display font-bold leading-none"
                style={{ fontSize: 'clamp(2rem,4vw,2.8rem)', color: statColors[i] }}>
                {stat.prefix}<AnimatedCounter target={stat.value} started={started} />{stat.suffix}
              </div>
              <div>
                <div className="font-display font-bold text-base" style={{ color: '#0d1a0d' }}>{stat.label}</div>
                <div className="text-xs mt-0.5" style={{ color: '#4a6b4a' }}>{stat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
