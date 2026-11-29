import {Link} from 'react-router-dom';
import type {BrandMeta} from '../data/demoContent';

interface BrandEmblemCardProps {
  brand: BrandMeta;
  count: number;
}

export function BrandEmblemCard({brand, count}: BrandEmblemCardProps) {
  return (
    <Link
      to={`/bikes?brand=${encodeURIComponent(brand.name)}`}
      className="group bg-[#111111] border border-white/10 hover:border-[#FF6B22]/70 rounded-lg p-5 flex flex-col justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#FF6B22]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="w-11 h-11 rounded-md bg-[#18181B] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#FF6B22]/50 transition-colors">
          <span className="font-display text-lg font-bold tracking-wider text-white group-hover:text-[#FF6B22] transition-colors">
            {brand.shortCode}
          </span>
        </div>
        <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
          {count} {count === 1 ? 'model' : 'models'}
        </span>
      </div>

      <div>
        <h3 className="font-display text-xl font-bold text-white group-hover:text-[#FF6B22] transition-colors truncate">
          {brand.name}
        </h3>
        <p className="text-xs text-[#71717A] mt-0.5 truncate">{brand.tagline}</p>
      </div>
    </Link>
  );
}
