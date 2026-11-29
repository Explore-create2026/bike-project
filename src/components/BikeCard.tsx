import {ArrowUpRight, MessageCircle} from 'lucide-react';
import {Link} from 'react-router-dom';
import {
  buildBikeWhatsAppMessage,
  buildWhatsAppUrl,
  formatINR,
  formatKM,
} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';
import type {Bike} from '../types/showroom';
import {BikeImage} from './BikeImage';

interface BikeCardProps {
  bike: Bike;
}

export function BikeCard({bike}: BikeCardProps) {
  const {settings} = useShowroom();

  const whatsappMessage = buildBikeWhatsAppMessage({
    brand: bike.brand,
    model: bike.model,
    year: bike.year,
    id: bike.id,
    price: bike.price,
  });
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, whatsappMessage);

  const statusTone =
    bike.status === 'Available'
      ? 'text-emerald-400'
      : bike.status === 'Reserved'
      ? 'text-amber-400'
      : 'text-rose-400';

  return (
    <article className="group bg-[#111111] border border-white/10 rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/20">
      <Link
        to={`/bikes/${bike.id}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0c0c0d] block"
      >
        <BikeImage
          src={bike.image}
          alt={`${bike.year} ${bike.brand} ${bike.model} pre-owned motorcycle`}
          brand={bike.brand}
          model={bike.model}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent pointer-events-none" />
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[#A1A1AA] font-medium tracking-wide">
              {bike.brand} · {bike.category}
            </span>
            <span className={`font-medium shrink-0 ${statusTone}`}>
              Demo {bike.status}
            </span>
          </div>

          <Link to={`/bikes/${bike.id}`} className="block">
            <h3 className="font-display text-2xl font-bold tracking-tight text-white group-hover:text-[#FF6B22] transition-colors truncate">
              {bike.model}
            </h3>
          </Link>

          <p className="text-xs text-[#A1A1AA] tabular-nums leading-relaxed">
            <span>{bike.year}</span>
            <span aria-hidden="true" className="mx-1.5 text-white/25">·</span>
            <span>{formatKM(bike.kmDriven)}</span>
            <span aria-hidden="true" className="mx-1.5 text-white/25">·</span>
            <span>{bike.fuelType}</span>
            <span aria-hidden="true" className="mx-1.5 text-white/25">·</span>
            <span>{bike.ownership}</span>
          </p>

          <p className="text-xs text-[#71717A] truncate">
            {bike.registrationCity} · ID: <span className="font-mono">{bike.id}</span>
          </p>
        </div>

        <div className="pt-3 border-t border-white/10 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="block text-[11px] text-[#71717A]">
                Sample Demo Price
              </span>
              <span className="font-mono text-xl font-semibold text-white tabular-nums">
                {formatINR(bike.price)}
              </span>
            </div>
            <span className="text-xs text-[#A1A1AA] font-mono tabular-nums">
              {bike.engineCc} cc
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to={`/bikes/${bike.id}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
