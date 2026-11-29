interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({compact = false}: BrandLogoProps) {
  return (
    <span className="inline-flex flex-col leading-none select-none whitespace-nowrap shrink-0">
      <span
        className={`font-display font-bold tracking-[0.06em] text-white ${
          compact ? 'text-xl' : 'text-2xl'
        }`}
      >
        R <span className="text-[#FF6B22]">&amp;</span> L
      </span>
      <span
        className={`font-sans font-semibold tracking-[0.26em] text-[#A1A1AA] ${
          compact ? 'text-[9px] mt-0.5' : 'text-[10px] mt-0.5'
        }`}
      >
        CONSULTANCY
      </span>
    </span>
  );
}
