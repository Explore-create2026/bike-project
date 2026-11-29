import {ExternalLink, MapPin, Navigation} from 'lucide-react';
import {useShowroom} from '../context/ShowroomContext';

export function ShowroomMapPlaceholder() {
  const {settings} = useShowroom();
  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=BTM+Layout,+Bengaluru,+Karnataka,+India';

  return (
    <div className="bg-[#111111] border border-white/10 rounded-lg overflow-hidden">
      <div className="relative h-64 sm:h-72 bg-[#0b0c0e] overflow-hidden">
        {/* Stylized BTM Layout Bengaluru road corridor vector placeholder */}
        <svg
          viewBox="0 0 800 320"
          className="w-full h-full object-cover opacity-80"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="btmGrid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="800" height="320" fill="url(#btmGrid)" />
          {/* Major corridors around BTM Layout */}
          <path
            d="M 0 190 Q 250 185 450 165 T 800 155"
            fill="none"
            stroke="rgba(255,107,34,0.45)"
            strokeWidth="4"
          />
          <path
            d="M 210 0 L 240 320"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="3"
          />
          <path
            d="M 560 0 L 520 320"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="3"
          />
          <path
            d="M 80 95 L 720 105"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
          />
          <circle
            cx="400"
            cy="168"
            r="38"
            fill="rgba(255,107,34,0.12)"
            stroke="rgba(255,107,34,0.5)"
            strokeWidth="1.5"
          />
          <circle cx="400" cy="168" r="7" fill="#FF6B22" />
          <text
            x="400"
            y="226"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            R &amp; L Consultancy — BTM Layout, Bengaluru
          </text>
          <text
            x="160"
            y="84"
            fill="#71717A"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            JP Nagar Corridor
          </text>
          <text
            x="575"
            y="142"
            fill="#71717A"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Outer Ring Road / Silk Board
          </text>
        </svg>

        <div className="absolute top-3 left-3 bg-[#080808]/90 border border-white/10 rounded px-3 py-1.5 text-xs text-[#A1A1AA]">
          Google Maps Location Placeholder
        </div>
      </div>

      <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#FF6B22] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-white">
              {settings.businessName}
            </p>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              {settings.locationFull} · Exact street address updated prior to launch
            </p>
          </div>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <Navigation className="w-3.5 h-3.5 text-[#FF6B22]" />
          <span>Get Directions</span>
          <ExternalLink className="w-3 h-3 text-[#A1A1AA]" />
        </a>
      </div>
    </div>
  );
}
