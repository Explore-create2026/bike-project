import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {BikeCard} from '../components/BikeCard';
import {BrandEmblemCard} from '../components/BrandEmblem';
import {ShowroomMapPlaceholder} from '../components/ShowroomMapPlaceholder';
import {HERO_SHOWROOM_IMAGE} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';
import {
  BRANDS_LIST,
  DEMO_TESTIMONIALS,
  HOW_IT_WORKS_STEPS,
} from '../data/demoContent';

export function HomePage() {
  const {bikes, settings, whyChooseItems} = useShowroom();
  const navigate = useNavigate();

  // Interactive Search Panel state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedFuel, setSelectedFuel] = useState('');

  // Select 8 featured motorcycles (prioritize featured flag, fallback to top available)
  const featuredBikes = useMemo(() => {
    const flagged = bikes.filter((b) => b.featured);
    const others = bikes.filter((b) => !b.featured);
    return [...flagged, ...others].slice(0, 8);
  }, [bikes]);

  // Count models per brand dynamically
  const brandCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const bike of bikes) {
      map[bike.brand] = (map[bike.brand] || 0) + 1;
    }
    return map;
  }, [bikes]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedBrand) params.set('brand', selectedBrand);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (selectedCategory) params.set('category', selectedCategory);
    if (selectedFuel) params.set('fuel', selectedFuel);
    const qs = params.toString();
    navigate(qs ? `/bikes?${qs}` : '/bikes');
  };

  return (
    <div className="bg-[#080808] text-white">
      {/* B. HERO SECTION */}
      <section className="relative min-h-[540px] lg:min-h-[620px] flex items-center border-b border-white/10 overflow-hidden">
        <img
          src={HERO_SHOWROOM_IMAGE}
          alt={`${settings.businessName} pre-owned motorcycle showroom`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-6">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FF6B22] tracking-wide">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{settings.locationShort} · Demo Showroom Showcase</span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.03] text-white text-balance">
              Find Your Perfect Ride. At The Right Price.
            </h1>

            <p className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-xl">
              Explore quality pre-owned motorcycles from India&apos;s leading brands at {settings.businessName}, {settings.locationShort}.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/bikes"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B22]"
              >
                <span>Explore Bikes</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-[#111111]/90 hover:bg-[#1a1a1d] border border-white/20 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* C. INTERACTIVE SEARCH BIKES SECTION */}
      <section
        aria-label="Search Bikes"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20"
      >
        <form
          onSubmit={handleSearchSubmit}
          className="bg-[#111111] border border-white/15 rounded-lg p-5 sm:p-6 shadow-2xl shadow-black/60"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#FF6B22]" />
              <h2 className="font-display text-xl font-bold tracking-wide text-white">
                Search Pre-Owned Motorcycles
              </h2>
            </div>
            <span className="text-xs text-[#71717A] tabular-nums hidden sm:inline">
              {bikes.length} demo listings ready to filter
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            <div className="lg:col-span-2">
              <label htmlFor="home-search-name" className="sr-only">
                Search by bike name
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="home-search-name"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Bike name (e.g. Classic 350, R15)"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white placeholder:text-[#71717A] outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="home-search-brand" className="sr-only">
                Select brand
              </label>
              <select
                id="home-search-brand"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none transition-colors"
              >
                <option value="">All Brands</option>
                {BRANDS_LIST.map((b) => (
                  <option key={b.name} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="home-min-price" className="sr-only">
                Minimum price
              </label>
              <select
                id="home-min-price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none transition-colors"
              >
                <option value="">Min Price</option>
                <option value="40000">₹40,000+</option>
                <option value="75000">₹75,000+</option>
                <option value="100000">₹1,00,000+</option>
                <option value="150000">₹1,50,000+</option>
              </select>
            </div>

            <div>
              <label htmlFor="home-max-price" className="sr-only">
                Maximum price
              </label>
              <select
                id="home-max-price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none transition-colors"
              >
                <option value="">Max Price</option>
                <option value="75000">Up to ₹75,000</option>
                <option value="100000">Up to ₹1,00,000</option>
                <option value="150000">Up to ₹1,50,000</option>
                <option value="200000">Up to ₹2,00,000</option>
                <option value="300000">Up to ₹3,00,000</option>
              </select>
            </div>

            <div>
              <label htmlFor="home-category" className="sr-only">
                Bike category
              </label>
              <select
                id="home-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none transition-colors"
              >
                <option value="">All Categories</option>
                <option value="Cruiser">Cruiser</option>
                <option value="Sport">Sport</option>
                <option value="Naked">Naked</option>
                <option value="Adventure">Adventure</option>
                <option value="Commuter">Commuter</option>
                <option value="Scooter">Scooter</option>
              </select>
            </div>

            <div className="flex gap-2">
              <label htmlFor="home-fuel" className="sr-only">
                Fuel type
              </label>
              <select
                id="home-fuel"
                value={selectedFuel}
                onChange={(e) => setSelectedFuel(e.target.value)}
                className="w-full px-2.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none transition-colors"
              >
                <option value="">Fuel</option>
                <option value="Petrol">Petrol</option>
                <option value="Electric">Electric</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* D. FEATURED BIKES (8 LISTINGS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#FF6B22] mb-1">
              Demo Showroom Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Featured Pre-Owned Motorcycles
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-1.5 max-w-2xl">
              Handpicked sample listings across popular commuter, sport, and cruiser segments. Prices and availability shown are for presentation only.
            </p>
          </div>
          <Link
            to="/bikes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6B22] hover:text-[#ff8345] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All {bikes.length} Demo Bikes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBikes.map((bike) => (
            <BikeCard key={bike.id} bike={bike} />
          ))}
        </div>
      </section>

      {/* E. BROWSE BY BRAND (10 INDIAN BRANDS) */}
      <section className="bg-[#0c0c0d] border-y border-white/10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#FF6B22] mb-1">
                10 Leading Brands
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Browse By Brand
              </h2>
              <p className="text-sm text-[#A1A1AA] mt-1.5">
                Select any motorcycle manufacturer to filter the showroom inventory immediately.
              </p>
            </div>
            <Link
              to="/brands"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A1A1AA] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>All Brand Profiles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {BRANDS_LIST.map((brand) => (
              <BrandEmblemCard
                key={brand.name}
                brand={brand}
                count={brandCounts[brand.name] || 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* F. WHY CHOOSE BIKE WORLD? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#FF6B22] mb-1">
              Showroom Promise (Editable Demo Statements)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Why Choose {settings.businessName}?
            </h2>
          </div>
          <Link
            to="/admin"
            className="text-xs font-medium text-[#A1A1AA] hover:text-[#FF6B22] transition-colors whitespace-nowrap"
          >
            Edit Statements in Admin Demo →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseItems.map((item, idx) => (
            <div
              key={item.id}
              className="bg-[#111111] border border-white/10 rounded-lg p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#FF6B22] tabular-nums">
                    0{idx + 1}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#A1A1AA]" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <p className="pt-3 border-t border-white/10 text-xs font-medium text-white/80">
                {item.metric}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* G. HOW IT WORKS */}
      <section className="bg-[#0c0c0d] border-y border-white/10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#FF6B22] mb-1">
              Five-Step Showroom Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              How It Works
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-1.5">
              From shortlisting online to taking a test ride at {settings.locationShort}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#111111] border border-white/10 rounded-lg p-5 space-y-3"
              >
                <span className="font-display text-3xl font-bold text-[#FF6B22] tabular-nums block">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. CUSTOMER TESTIMONIALS (SAMPLE DEMO REVIEWS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="mb-10">
          <p className="text-xs font-medium text-[#FF6B22] mb-1">
            Sample Demo Testimonials (For Presentation Only)
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Rider Stories From Demo Buyers
          </h2>
          <p className="text-sm text-[#A1A1AA] mt-1.5">
            Fictional sample reviews illustrating how verified customer feedback will appear once genuine buyer testimonials are added.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="bg-[#111111] border border-white/10 rounded-lg p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#FF6B22]">
                  Demo Review · {t.bikePurchased}
                </p>
                <p className="text-sm text-[#E4E4E7] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <footer className="pt-4 border-t border-white/10 space-y-1">
                <p className="text-sm font-semibold text-white">
                  {t.customerName}
                </p>
                <p className="text-xs text-[#A1A1AA]">{t.locality}</p>
                <p className="text-xs text-emerald-400 flex items-center gap-1.5 pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.outcome}</span>
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* I. LOCATION SECTION */}
      <section className="bg-[#0c0c0d] border-t border-white/10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-[#FF6B22]">
                Visit Our Showroom
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                {settings.businessName}, {settings.locationShort}
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Positioned at {settings.locationFull} — a sample showroom address for demonstration purposes, easily reachable from Central Avenue and North Ring Road.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/bikes"
                  className="px-5 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  Browse Showroom Stock
                </Link>
                <Link
                  to="/contact"
                  className="px-5 py-2.5 bg-[#111111] hover:bg-[#1a1a1d] border border-white/15 text-white text-sm font-semibold rounded-md transition-colors"
                >
                  Book a Visit
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ShowroomMapPlaceholder />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
