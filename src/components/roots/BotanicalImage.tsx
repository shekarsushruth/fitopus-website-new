import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface BotanicalImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'wide' | 'auto';
  varietyName?: string;
  netWeight?: string;
  accentColor?: string;
  rounded?: string;
}

export default function BotanicalImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectRatio = 'square',
  varietyName,
  netWeight = '30 g',
  accentColor = '#2F4832',
  rounded
}: BotanicalImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const isCircle =
    rounded === 'rounded-full' ||
    className.includes('rounded-full');

  const resolvedRounded = rounded
    ? rounded
    : isCircle
    ? 'rounded-full'
    : 'rounded-xl';

  const aspectClass = aspectRatio === 'auto'
    ? ''
    : {
        square: 'aspect-square',
        portrait: 'aspect-[3/4]',
        landscape: 'aspect-[4/3]',
        wide: 'aspect-[16/9]'
      }[aspectRatio];

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full ${aspectClass} bg-gradient-to-b from-[#F4EFE6] to-[#EAE3D4] border border-[#DDD5C0] ${resolvedRounded} p-3 flex flex-col justify-between items-center text-center relative overflow-hidden select-none ${className}`}
      >
        {/* Subtle stone texture lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#C28B52_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="flex items-center justify-between w-full text-[9px] font-mono tracking-widest text-[#7C6E56] uppercase relative z-10">
          <span>ROOTS</span>
          <span>{netWeight}</span>
        </div>

        <div className="flex flex-col items-center justify-center my-auto py-2 relative z-10">
          <div
            style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
            className="w-10 h-10 rounded-full flex items-center justify-center mb-1.5 border border-[#D5CAA8]/40"
          >
            <Leaf className="w-4 h-4" />
          </div>
          <span className="font-headline font-bold text-xs text-[#1F2E20] max-w-[130px] truncate">
            {varietyName || alt}
          </span>
          <span className="text-[10px] italic font-serif text-[#8C7E6A] mt-0.5">
            Living Harvest
          </span>
        </div>

        <div className="text-[9px] font-mono text-[#8C7E6A] uppercase tracking-wider relative z-10">
          FRESH HARVEST
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full ${aspectClass} overflow-hidden ${resolvedRounded} bg-[#EBE5D8] ${className}`}
    >
      {/* Skeleton / Placeholder shimmer while image is loading */}
      {!isLoaded && (
        <div
          className={`absolute inset-0 ${resolvedRounded} bg-gradient-to-r from-[#ECE6DA] via-[#F3EDE2] to-[#ECE6DA] animate-pulse`}
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center ${resolvedRounded} transition-all duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
