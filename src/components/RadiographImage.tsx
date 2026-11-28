import { useState } from 'react';
import { ScanLine } from 'lucide-react';

interface RadiographImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
}

export function RadiographImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  style,
}: RadiographImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-900 text-slate-300 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ScanLine className="w-8 h-8 text-sky-400 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-200">Radiograph Preview</span>
        <span className="text-[11px] text-slate-400 mt-0.5 max-w-[180px] truncate">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`bg-slate-950 overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
        style={style}
      />
    </div>
  );
}
