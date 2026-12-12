import { useState } from 'react';
import { Settings } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  title?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-video',
  title,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#121215] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141418] via-[#0B0B0D] to-[#1A0D10] p-6 text-center">
          <Settings className="h-8 w-8 text-[#C81E2B]" aria-hidden="true" />
          <span className="font-display text-lg font-semibold text-[#F4F4F5]">
            {title || 'Ingeniería Kronos Transmisiones'}
          </span>
        </div>
      )}
    </div>
  );
}
