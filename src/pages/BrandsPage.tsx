import {ArrowRight} from 'lucide-react';
import {useMemo} from 'react';
import {Link} from 'react-router-dom';
import {formatINR} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';
import {BRANDS_LIST} from '../data/demoContent';

export function BrandsPage() {
  const {bikes, settings} = useShowroom();

  const brandStats = useMemo(() => {
    const map: Record<
      string,
      {count: number; available: number; minPrice: number | null; models: string[]}
    > = {};

    for (const brand of BRANDS_LIST) {
      map[brand.name] = {count: 0, available: 0, minPrice: null, models: []};
    }

    for (const bike of bikes) {
      const entry = map[bike.brand];
      if (!entry) continue;
      entry.count += 1;
      if (bike.status === 'Available') entry.available += 1;
      if (entry.minPrice === null || bike.price < entry.minPrice) {
        entry.minPrice = bike.price;
      }
      if (!entry.models.includes(bike.model)) {
        entry.models.push(bike.model);
      }
    }

    return map;
  }, [bikes]);

  return (
    <div className="bg-[#080808] min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#FF6B22] mb-1">
            Multi-Brand Pre-Owned Showcase
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Explore Motorcycles By Brand
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] mt-2 leading-relaxed">
            {settings.businessName} curates pre-owned models across 10 leading two-wheeler manufacturers in India. Click any brand below to browse matching demo inventory.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRANDS_LIST.map((brand) => {
            const stat = brandStats[brand.name];
            return (
              <Link
                key={brand.name}
                to={`/bikes?brand=${encodeURIComponent(brand.name)}`}
                className="group bg-[#111111] border border-white/10 hover:border-[#FF6B22]/60 rounded-lg p-6 flex flex-col justify-between gap-5 transition-all duration-150 hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg bg-[#161618] border border-white/10 flex items-center justify-center shrink-0">
                      <span className="font-display text-2xl font-bold text-white group-hover:text-[#FF6B22] transition-colors">
                        {brand.shortCode}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white group-hover:text-[#FF6B22] transition-colors">
                        {brand.name}
                      </h2>
                      <p className="text-xs text-[#A1A1AA] mt-0.5">
                        {brand.tagline} · {brand.origin}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#71717A] group-hover:text-[#FF6B22] transition-colors shrink-0" />
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="text-[#A1A1AA] truncate max-w-md">
                    Sample models:{' '}
                    <span className="text-white">
                      {stat.models.length > 0 ? stat.models.join(', ') : 'Coming soon'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 font-mono tabular-nums shrink-0">
                    <span className="text-[#A1A1AA]">
                      {stat.count} {stat.count === 1 ? 'listing' : 'listings'}
                    </span>
                    {stat.minPrice !== null && (
                      <span className="text-[#FF6B22] font-semibold">
                        From {formatINR(stat.minPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
