import { ImageIcon } from 'lucide-react';

interface ImagePlaceholderProps {
  label: string;
  description: string;
  aspectRatio?: string;
  accent?: string;
  src?: string; // cuando tengas la imagen real, pasa la ruta aquí
}

export default function ImagePlaceholder({
  label,
  description,
  aspectRatio = '16/9',
  accent = '#4CAF50',
  src,
}: ImagePlaceholderProps) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={label}
        className="w-full rounded-2xl block"
        style={{ aspectRatio, objectFit: 'cover' }}
      />
    );
  }

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl flex flex-col items-center justify-center gap-3 p-6 text-center"
      style={{
        aspectRatio,
        background: `linear-gradient(135deg, #1B5E20cc, #2E7D32dd)`,
      }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(${accent}40 1px, transparent 1px), linear-gradient(90deg, ${accent}40 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }}
      />

      <div
        className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{ background: `${accent}18`, color: accent }}
      >
        <ImageIcon size={28} />
      </div>

      <div className="relative z-10">
        <div className="font-display font-bold text-base" style={{ color: accent }}>
          {label}
        </div>
        <div className="text-xs mt-1 max-w-xs" style={{ color: 'rgba(245,247,250,0.55)' }}>
          {description}
        </div>
      </div>

      <div
        className="relative z-10 px-3 py-1 rounded-lg text-xs font-medium"
        style={{ background: `${accent}15`, color: `${accent}cc` }}
      >
        Reemplazar con imagen real
      </div>
    </div>
  );
}
