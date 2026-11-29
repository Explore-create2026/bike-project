import {Bike as BikeIcon} from 'lucide-react';
import {useState} from 'react';

interface BikeImageProps {
  src: string;
  alt: string;
  brand?: string;
  model?: string;
  className?: string;
  priority?: boolean;
}

export function BikeImage({
  src,
  alt,
  brand,
  model,
  className = '',
  priority = false,
}: BikeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full bg-[#161618] flex flex-col items-center justify-center p-6 text-center border-b border-white/10 ${className}`}
      >
        <BikeIcon className="w-10 h-10 text-[#FF6B22] mb-2" strokeWidth={1.5} />
        <p className="font-display text-lg font-semibold text-white">
          {brand} {model}
        </p>
        <p className="text-xs text-[#A1A1AA] mt-1">Showroom Studio Preview</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
