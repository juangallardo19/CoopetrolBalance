'use client';

import { Principle } from '@/lib/data';
import { ChevronDown, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { useRef } from 'react';

function getRatingLabel(r: string) {
  if (r === 'satisfactorio') return { label: 'Satisfactorio', bg: 'rgba(76,175,80,0.15)', color: '#2E7D32' };
  if (r === 'bueno') return { label: 'Bueno', bg: 'rgba(196,168,0,0.15)', color: '#8a7000' };
  return { label: 'Regular', bg: 'rgba(183,28,28,0.12)', color: '#c62828' };
}

function ProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(27,94,32,0.12)' }}>
      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export default function PrincipleCard({
  principle,
  isOpen,
  onToggle,
}: {
  principle: Principle;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: '#f4f8f4',
        boxShadow: isOpen ? '0 6px 28px rgba(0,0,0,0.18)' : '0 2px 10px rgba(0,0,0,0.12)',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-5 text-left"
        aria-expanded={isOpen}
      >
        <div
          className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm"
          style={{ background: principle.color, color: '#fff' }}
        >
          {principle.number}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-base leading-tight" style={{ color: '#0d1a0d' }}>
            {principle.name}
          </div>
          <div className="text-xs mt-0.5" style={{ color: '#4a6b4a' }}>
            {principle.indicators.length} indicadores · ODS {principle.ods.join(', ')}
          </div>
        </div>
        <div
          className="flex-shrink-0"
          style={{
            color: principle.color,
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
          }}
        >
          <ChevronDown size={18} />
        </div>
      </button>

      {/* Animated expanded content */}
      <div
        style={{
          maxHeight: isOpen ? '800px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.4s ease',
        }}
      >
        <div className="px-5 pb-6" ref={contentRef}>
          {/* Definition */}
          <p
            className="text-sm leading-relaxed mb-5 italic"
            style={{
              color: '#4a6b4a',
              borderTop: `2px solid ${principle.color}30`,
              paddingTop: '1rem',
            }}
          >
            {principle.definition}
          </p>

          {/* Indicators */}
          <div className="flex flex-col gap-4 mb-5">
            <h4 className="text-xs font-semibold uppercase tracking-widest" style={{ color: principle.color }}>
              Indicadores
            </h4>
            {principle.indicators.map((ind, i) => {
              const rating = getRatingLabel(ind.rating);
              const v2024 = typeof ind.result2024 === 'number' ? ind.result2024 : null;
              const v2023 = typeof ind.result2023 === 'number' ? ind.result2023 : null;
              const maxVal = typeof ind.meta === 'number' ? ind.meta : 100;
              const trend =
                v2024 !== null && v2023 !== null
                  ? v2024 > v2023 ? 'up' : v2024 < v2023 ? 'down' : 'same'
                  : null;

              return (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-sm font-medium flex-1" style={{ color: '#1a2a1a' }}>
                      {ind.name}
                    </span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {trend === 'up' && <ArrowUpRight size={14} color="#2E7D32" />}
                      {trend === 'down' && <ArrowDownRight size={14} color="#c62828" />}
                      {trend === 'same' && <Minus size={14} color="#8a7000" />}
                      <span className="text-xs font-bold" style={{ color: '#0d1a0d' }}>
                        {ind.result2024}{ind.unit}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded-lg font-medium"
                        style={{ background: rating.bg, color: rating.color }}
                      >
                        {rating.label}
                      </span>
                    </div>
                  </div>
                  {v2024 !== null && typeof maxVal === 'number' && (
                    <ProgressBar value={v2024} max={maxVal > 0 ? maxVal : 100} color={principle.color} />
                  )}
                  {v2023 !== null && (
                    <div className="text-xs" style={{ color: 'rgba(13,26,13,0.45)' }}>
                      2023: {ind.result2023}{ind.unit} · Meta: {ind.meta}{ind.unit}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Importance */}
          <div
            className="p-4 rounded-xl text-sm leading-relaxed"
            style={{ background: `${principle.color}12`, borderLeft: `3px solid ${principle.color}` }}
          >
            <p className="text-xs font-semibold mb-1" style={{ color: principle.color }}>
              Importancia para el Balance Social
            </p>
            <p style={{ color: '#1a2a1a' }}>{principle.importancia}</p>
          </div>

          {/* Plan */}
          <div className="mt-3 p-4 rounded-xl text-sm" style={{ background: 'rgba(27,94,32,0.06)' }}>
            <p className="text-xs font-semibold mb-1" style={{ color: '#4a6b4a' }}>
              Plan de Acción
            </p>
            <p style={{ color: '#1a2a1a' }}>{principle.planAccion}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
