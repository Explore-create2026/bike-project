import {RotateCcw, Search, SlidersHorizontal, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {BikeCard} from '../components/BikeCard';
import {useShowroom} from '../context/ShowroomContext';
import {BRANDS_LIST} from '../data/demoContent';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

const ITEMS_PER_PAGE = 12;

export function BuyBikesPage() {
  const {bikes, settings} = useShowroom();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [fuel, setFuel] = useState(searchParams.get('fuel') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [yearFilter, setYearFilter] = useState(searchParams.get('year') || '');
  const [maxKm, setMaxKm] = useState(searchParams.get('maxKm') || '');
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'newest'
  );
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);

  // Sync URL query params back into local state when user navigates from brand cards / home search
  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setBrand(searchParams.get('brand') || '');
    setCategory(searchParams.get('category') || '');
    setFuel(searchParams.get('fuel') || '');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setYearFilter(searchParams.get('year') || '');
    setMaxKm(searchParams.get('maxKm') || '');
  }, [searchParams]);

  const updateUrlParam = (key: string, value: string) => {
    setIsFiltering(true);
    setVisibleCount(ITEMS_PER_PAGE);
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, {replace: true});
    window.setTimeout(() => setIsFiltering(false), 120);
  };

  const resetFilters = () => {
    setQuery('');
    setBrand('');
    setCategory('');
    setFuel('');
    setMinPrice('');
    setMaxPrice('');
    setYearFilter('');
    setMaxKm('');
    setSortBy('newest');
    setVisibleCount(ITEMS_PER_PAGE);
    setSearchParams({}, {replace: true});
  };

  const yearsAvailable = useMemo(() => {
    const set = new Set<number>();
    bikes.forEach((b) => set.add(b.year));
    return Array.from(set).sort((a, b) => b - a);
  }, [bikes]);

  const filteredBikes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const minP = minPrice ? Number(minPrice) : 0;
    const maxP = maxPrice ? Number(maxPrice) : Infinity;
    const yr = yearFilter ? Number(yearFilter) : 0;
    const kmLimit = maxKm ? Number(maxKm) : Infinity;

    const matching = bikes.filter((bike) => {
      if (q) {
        const hay = `${bike.brand} ${bike.model} ${bike.id} ${bike.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (brand && bike.brand !== brand) return false;
      if (category && bike.category !== category) return false;
      if (fuel && bike.fuelType !== fuel) return false;
      if (bike.price < minP) return false;
      if (bike.price > maxP) return false;
      if (yr && bike.year !== yr) return false;
      if (bike.kmDriven > kmLimit) return false;
      return true;
    });

    return [...matching].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.year - a.year || a.price - b.price;
    });
  }, [bikes, query, brand, category, fuel, minPrice, maxPrice, yearFilter, maxKm, sortBy]);

  const visibleBikes = filteredBikes.slice(0, visibleCount);
  const hasMore = visibleCount < filteredBikes.length;

  const activeFilterCount = [
    query,
    brand,
    category,
    fuel,
    minPrice,
    maxPrice,
    yearFilter,
    maxKm,
  ].filter(Boolean).length;

  const FilterPanelContent = (
    <div className="space-y-5">
      <div>
        <label
          htmlFor="filter-search"
          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
        >
          Search by Bike Name
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="filter-search"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              updateUrlParam('q', e.target.value);
            }}
            placeholder="Classic 350, R15, Duke..."
            className="w-full pl-9 pr-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white placeholder:text-[#71717A] outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="filter-brand"
          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
        >
          Brand
        </label>
        <select
          id="filter-brand"
          value={brand}
          onChange={(e) => {
            setBrand(e.target.value);
            updateUrlParam('brand', e.target.value);
          }}
          className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none"
        >
          <option value="">All Brands (10)</option>
          {BRANDS_LIST.map((b) => (
            <option key={b.name} value={b.name}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label
            htmlFor="filter-min-price"
            className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
          >
            Min Price (₹)
          </label>
          <select
            id="filter-min-price"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              updateUrlParam('minPrice', e.target.value);
            }}
            className="w-full px-2.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none"
          >
            <option value="">Any</option>
            <option value="40000">₹40,000</option>
            <option value="60000">₹60,000</option>
            <option value="80000">₹80,000</option>
            <option value="100000">₹1,00,000</option>
            <option value="130000">₹1,30,000</option>
            <option value="150000">₹1,50,000</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-max-price"
            className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
          >
            Max Price (₹)
          </label>
          <select
            id="filter-max-price"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              updateUrlParam('maxPrice', e.target.value);
            }}
            className="w-full px-2.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none"
          >
            <option value="">Any</option>
            <option value="75000">₹75,000</option>
            <option value="100000">₹1,00,000</option>
            <option value="125000">₹1,25,000</option>
            <option value="150000">₹1,50,000</option>
            <option value="200000">₹2,00,000</option>
            <option value="300000">₹3,00,000</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="filter-category"
          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
        >
          Bike Category
        </label>
        <select
          id="filter-category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            updateUrlParam('category', e.target.value);
          }}
          className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none"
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

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label
            htmlFor="filter-year"
            className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
          >
            Model Year
          </label>
          <select
            id="filter-year"
            value={yearFilter}
            onChange={(e) => {
              setYearFilter(e.target.value);
              updateUrlParam('year', e.target.value);
            }}
            className="w-full px-2.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none"
          >
            <option value="">All Years</option>
            {yearsAvailable.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-km"
            className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
          >
            KM Driven
          </label>
          <select
            id="filter-km"
            value={maxKm}
            onChange={(e) => {
              setMaxKm(e.target.value);
              updateUrlParam('maxKm', e.target.value);
            }}
            className="w-full px-2.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none"
          >
            <option value="">Any KM</option>
            <option value="5000">Under 5,000 km</option>
            <option value="10000">Under 10,000 km</option>
            <option value="15000">Under 15,000 km</option>
            <option value="25000">Under 25,000 km</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="filter-fuel"
          className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
        >
          Fuel Type
        </label>
        <select
          id="filter-fuel"
          value={fuel}
          onChange={(e) => {
            setFuel(e.target.value);
            updateUrlParam('fuel', e.target.value);
          }}
          className="w-full px-3 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none"
        >
          <option value="">All Fuel Types</option>
          <option value="Petrol">Petrol</option>
          <option value="Electric">Electric</option>
        </select>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white rounded-md transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters ({activeFilterCount})</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#080808] min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/10 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#FF6B22] mb-1">
              {settings.businessName} · Demo Inventory Catalogue
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {brand ? `${brand} Pre-Owned Bikes` : 'Buy Pre-Owned Motorcycles'}
            </h1>
            <p className="text-sm text-[#A1A1AA] mt-2">
              Showing{' '}
              <span className="font-mono font-semibold text-white tabular-nums">
                {filteredBikes.length}
              </span>{' '}
              matching demo {filteredBikes.length === 1 ? 'motorcycle' : 'motorcycles'} at {settings.locationShort}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] border border-white/15 text-sm font-medium text-white rounded-md"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#FF6B22]" />
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-bikes" className="text-xs text-[#A1A1AA] whitespace-nowrap">
                Sort by
              </label>
              <select
                id="sort-bikes"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-2.5 bg-[#111111] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none"
              >
                <option value="newest">Newest Model Year</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 bg-[#111111] border border-white/10 rounded-lg p-5 sticky top-24">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <h2 className="font-display text-xl font-bold text-white">
                Filter Inventory
              </h2>
              {activeFilterCount > 0 && (
                <span className="font-mono text-xs text-[#FF6B22] tabular-nums">
                  {activeFilterCount} active
                </span>
              )}
            </div>
            {FilterPanelContent}
          </aside>

          {/* Mobile / Tablet Slide-over Filter Drawer */}
          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden bg-black/75 backdrop-blur-sm flex justify-end">
              <div className="w-full max-w-sm bg-[#111111] border-l border-white/10 h-full overflow-y-auto p-6">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <h2 className="font-display text-2xl font-bold text-white">
                    Filter Motorcycles
                  </h2>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-2 text-[#A1A1AA] hover:text-white rounded-md"
                    aria-label="Close filters"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {FilterPanelContent}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full mt-6 py-3 bg-[#FF6B22] text-white text-sm font-semibold rounded-md"
                >
                  Show {filteredBikes.length} Results
                </button>
              </div>
            </div>
          )}

          {/* Inventory Grid */}
          <div className="lg:col-span-9">
            {isFiltering ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({length: 6}).map((_, i) => (
                  <div
                    key={i}
                    className="bg-[#111111] border border-white/10 rounded-lg overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[4/3] bg-white/5" />
                    <div className="p-5 space-y-3">
                      <div className="h-3 w-24 bg-white/10 rounded" />
                      <div className="h-6 w-44 bg-white/10 rounded" />
                      <div className="h-3 w-full bg-white/5 rounded" />
                      <div className="h-9 w-full bg-white/10 rounded mt-4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredBikes.length === 0 ? (
              <div className="bg-[#111111] border border-white/10 rounded-lg p-12 text-center space-y-4">
                <p className="font-display text-2xl font-bold text-white">
                  No matching demo motorcycles found
                </p>
                <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">
                  Try widening your price range, clearing the KM limit, or resetting the selected brand filter to explore all {bikes.length} listings.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Show All Motorcycles</span>
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {visibleBikes.map((bike) => (
                    <BikeCard key={bike.id} bike={bike} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-10 flex flex-col items-center gap-3">
                    <p className="text-xs text-[#A1A1AA] tabular-nums">
                      Displaying {visibleBikes.length} of {filteredBikes.length} matching motorcycles
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) => prev + ITEMS_PER_PAGE)
                      }
                      className="px-6 py-3 bg-[#111111] hover:bg-[#1a1a1d] border border-white/15 hover:border-[#FF6B22] text-white text-sm font-semibold rounded-md transition-colors"
                    >
                      Load More Motorcycles
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
