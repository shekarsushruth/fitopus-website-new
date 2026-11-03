import { useState } from 'react';

interface RootsLogoProps {
  className?: string;
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

export default function RootsLogo({
  className = '',
  variant = 'dark',
  size = 'md',
  showTagline = true,
}: RootsLogoProps) {
  const isLight = variant === 'light';

  // Candidate logo paths from public folder (in order of priority)
  const candidateImages = isLight
    ? [
        '/logowhite.png',
        '/roots-logo-white.png',
        '/logo-white.png',
        '/roots_logo_white.png',
        '/logowhite.svg',
        '/roots-logo-white.svg',
      ]
    : [
        '/logo.png',
        '/roots-logo.png',
        '/roots.png',
        '/roots_logo.png',
        '/logo.svg',
        '/roots-logo.svg',
      ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [allImagesFailed, setAllImagesFailed] = useState(false);

  const heightClasses = {
    sm: 'h-8 md:h-9',
    md: 'h-11 md:h-12',
    lg: 'h-14 md:h-16',
    xl: 'h-20 md:h-24',
  }[size];

  const iconSizes = {
    sm: { w: 32, h: 32 },
    md: { w: 42, h: 42 },
    lg: { w: 56, h: 56 },
    xl: { w: 72, h: 72 },
  }[size];

  const textColor = isLight ? '#FFFFFF' : '#1F2E20';
  const subColor = isLight ? 'rgba(255,255,255,0.85)' : '#465646';

  function handleImageError() {
    if (currentIdx < candidateImages.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setAllImagesFailed(true);
    }
  }

  // Render the logo image from the public folder
  if (!allImagesFailed) {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src={candidateImages[currentIdx]}
          alt="Roots by Fitopus"
          onError={handleImageError}
          className={`${heightClasses} w-auto max-w-full object-contain transition-transform duration-300 hover:scale-105`}
        />
      </div>
    );
  }

  // Resilient vector SVG fallback if public files are missing/pending
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Roots Pot & Sprout Emblem */}
      <svg
        width={iconSizes.w}
        height={iconSizes.h}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:scale-105"
      >
        <path
          d="M12 28 C28 28 38 40 50 40 C62 40 72 28 88 28 C90 58 84 86 50 86 C16 86 10 58 12 28 Z"
          fill={textColor}
        />
        <path
          d="M50 44 C47 50 34 52 28 44 C34 60 46 64 47.5 70 L52.5 70 C54 64 66 60 72 44 C66 52 53 50 50 44 Z"
          fill={isLight ? '#1F2E20' : '#F7F4EE'}
        />
        <path
          d="M48 68 L48 76 L52 76 L52 68 Z"
          fill={isLight ? '#1F2E20' : '#F7F4EE'}
        />
      </svg>

      {/* Typography: "roots" + "by fitopus" */}
      <div className="flex flex-col leading-none">
        <span
          style={{ color: textColor }}
          className="font-headline font-black tracking-tight lowercase text-2xl md:text-3xl"
        >
          roots
        </span>
        {showTagline && (
          <span
            style={{ color: subColor }}
            className="font-body text-[11px] md:text-xs tracking-widest lowercase font-medium mt-0.5"
          >
            by fitopus
          </span>
        )}
      </div>
    </div>
  );
}

