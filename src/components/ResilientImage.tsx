import {useState} from 'react';
import {Disc3} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#121215] border border-[#27272A] text-center p-6 ${className}`}
      >
        <Disc3 className="w-8 h-8 text-[#71717A] mb-3" strokeWidth={1.25} />
        <span className="font-display text-2xl text-[#F4F2ED] tracking-tight">
          {fallbackTitle}
        </span>
        {fallbackSubtitle && (
          <span className="font-mono-catalog text-xs text-[#A1A1AA] mt-1">
            {fallbackSubtitle}
          </span>
        )}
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
