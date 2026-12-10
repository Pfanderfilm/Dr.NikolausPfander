import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  fallbackSublabel?: string;
  className?: string;
}

export function ArchivalImage({
  src,
  alt,
  fallbackLabel,
  fallbackSublabel = 'Archivbild · Platzhalter',
  className = '',
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFEAE0] text-[#4A4D52] border border-[#DCD6CA] p-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 text-[#8C6D3F] mb-2" strokeWidth={1.5} />
        <p className="font-serif text-base text-[#1C1E21]">
          {fallbackLabel || alt}
        </p>
        <p className="text-xs text-[#6C6F75] mt-1">{fallbackSublabel}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
