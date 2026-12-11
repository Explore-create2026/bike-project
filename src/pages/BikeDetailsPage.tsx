import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Fuel,
  Gauge,
  MapPin,
  MessageCircle,
  Settings,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {BikeCard} from '../components/BikeCard';
import {BikeImage} from '../components/BikeImage';
import {EnquiryForm} from '../components/EnquiryForm';
import {
  buildBikeWhatsAppMessage,
  buildWhatsAppUrl,
  formatINR,
  formatKM,
} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';

export function BikeDetailsPage() {
  const {id} = useParams<{id: string}>();
  const {bikes, settings} = useShowroom();

  const bike = bikes.find((b) => b.id === id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [id]);

  const gallery = useMemo(() => {
    if (!bike) return [];
    const list = [bike.image, ...(bike.galleryImages || [])].filter(Boolean);
    return Array.from(new Set(list));
  }, [bike]);

  const similarBikes = useMemo(() => {
    if (!bike) return [];
    return bikes
      .filter((b) => b.id !== bike.id)
      .sort((a, b) => {
        const aScore =
          (a.category === bike.category ? 2 : 0) +
          (a.brand === bike.brand ? 1 : 0);
        const bScore =
          (b.category === bike.category ? 2 : 0) +
          (b.brand === bike.brand ? 1 : 0);
        return bScore - aScore;
      })
      .slice(0, 4);
  }, [bikes, bike]);

  if (!bike) {
    return (
      <div className="bg-[#080808] min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-md text-center space-y-4">
          <p className="font-mono text-xs text-[#FF6B22]">Listing Not Found</p>
          <h1 className="font-display text-4xl font-bold text-white">
            Motorcycle Unavailable
          </h1>
          <p className="text-sm text-[#A1A1AA]">
            The requested demo motorcycle ID could not be found in the current showroom inventory.
          </p>
          <Link
            to="/bikes"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Bikes</span>
          </Link>
        </div>
      </div>
    );
  }

  const whatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildBikeWhatsAppMessage({
      brand: bike.brand,
      model: bike.model,
      year: bike.year,
      id: bike.id,
      price: bike.price,
    })
  );

  const specRows = [
    {label: 'Brand & Model', value: `${bike.brand} ${bike.model}`},
    {label: 'Unique Demo ID', value: bike.id, mono: true},
    {label: 'Manufacturing Year', value: String(bike.year), mono: true},
    {label: 'Registration Year', value: String(bike.registrationYear), mono: true},
    {label: 'Kilometres Driven', value: formatKM(bike.kmDriven), mono: true},
    {label: 'Engine Capacity', value: `${bike.engineCc} cc`, mono: true},
    {label: 'Transmission', value: bike.transmission},
    {label: 'Fuel Type', value: bike.fuelType},
    {label: 'Ownership Count', value: bike.ownership},
    {label: 'Registration Details', value: bike.registrationCity},
    {label: 'Bike Category', value: bike.category},
    {label: 'Finish / Colour', value: bike.color},
    {label: 'Showroom Location', value: bike.location},
    {label: 'Demo Condition', value: bike.condition},
  ];

  return (
    <div className="bg-[#080808] min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/bikes"
            className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Inventory</span>
          </Link>

          <p className="text-xs text-[#A1A1AA]">
            Demo Listing · ID:{' '}
            <span className="font-mono text-white">{bike.id}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Gallery + Overview + Key Specs */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-[#111111] border border-white/10 rounded-lg overflow-hidden">
              <div className="aspect-[4/3] w-full bg-[#0c0c0d] relative">
                <BikeImage
                  src={gallery[activeImageIndex] || bike.image}
                  alt={`${bike.year} ${bike.brand} ${bike.model}`}
                  brand={bike.brand}
                  model={bike.model}
                  priority
                />
              </div>

              {/* Gallery Thumbnails / Angle Tabs */}
              <div className="p-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto">
                  {gallery.map((imgUrl, index) => (
                    <button
                      key={`${imgUrl}-${index}`}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      className={`w-20 h-14 rounded overflow-hidden border transition-colors shrink-0 ${
                        activeImageIndex === index
                          ? 'border-[#FF6B22]'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <BikeImage
                        src={imgUrl}
                        alt={`${bike.model} view ${index + 1}`}
                        brand={bike.brand}
                        model={bike.model}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-xs text-[#71717A]">
                  Representative Studio Photo · Demo Presentation
                </span>
              </div>
            </div>

            {/* Quick Stat Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#111111] border border-white/10 rounded-lg p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A] mb-1">
                  <Calendar className="w-3.5 h-3.5 text-[#FF6B22]" />
                  <span>Year</span>
                </div>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {bike.year}
                </p>
              </div>
              <div className="bg-[#111111] border border-white/10 rounded-lg p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A] mb-1">
                  <Gauge className="w-3.5 h-3.5 text-[#FF6B22]" />
                  <span>KM Driven</span>
                </div>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {formatKM(bike.kmDriven)}
                </p>
              </div>
              <div className="bg-[#111111] border border-white/10 rounded-lg p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A] mb-1">
                  <Settings className="w-3.5 h-3.5 text-[#FF6B22]" />
                  <span>Engine</span>
                </div>
                <p className="font-mono text-base font-semibold text-white tabular-nums">
                  {bike.engineCc} cc
                </p>
              </div>
              <div className="bg-[#111111] border border-white/10 rounded-lg p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A] mb-1">
                  <Fuel className="w-3.5 h-3.5 text-[#FF6B22]" />
                  <span>Fuel</span>
                </div>
                <p className="text-base font-semibold text-white">
                  {bike.fuelType}
                </p>
              </div>
            </div>

            {/* Overview & Highlights */}
            <div className="bg-[#111111] border border-white/10 rounded-lg p-6 space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-white mb-2">
                  Motorcycle Overview
                </h2>
                <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                  {bike.overview}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] mb-3">
                  Key Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {bike.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-white"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B22] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Specifications Table */}
            <div className="bg-[#111111] border border-white/10 rounded-lg p-6">
              <h2 className="font-display text-2xl font-bold text-white mb-4">
                Key Specifications &amp; Registration
              </h2>
              <dl className="divide-y divide-white/10">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                  >
                    <dt className="text-[#A1A1AA]">{row.label}</dt>
                    <dd
                      className={`text-white font-medium ${
                        row.mono ? 'font-mono tabular-nums' : ''
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase / Enquiry Module */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#111111] border border-white/10 rounded-lg p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#A1A1AA] font-medium">
                  {bike.brand} · {bike.category}
                </span>
                <span
                  className={`font-semibold ${
                    bike.status === 'Available'
                      ? 'text-emerald-400'
                      : bike.status === 'Reserved'
                      ? 'text-amber-400'
                      : 'text-rose-400'
                  }`}
                >
                  Demo Status: {bike.status}
                </span>
              </div>

              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {bike.year} {bike.brand} {bike.model}
                </h1>
                <p className="text-xs text-[#A1A1AA] mt-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6B22] shrink-0" />
                  <span>
                    {bike.registrationCity} · {bike.location}
                  </span>
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-[#71717A]">
                  Fictional Demonstration Price
                </p>
                <p className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums mt-0.5">
                  {formatINR(bike.price)}
                </p>
                <p className="text-xs text-[#A1A1AA] mt-2 flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#FF6B22] shrink-0" />
                  <span>
                    {bike.ownership} · {bike.condition}
                  </span>
                </p>
              </div>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Enquiry (Prefilled)</span>
              </a>

              <p className="text-xs text-[#71717A] flex items-start gap-2 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#A1A1AA] shrink-0 mt-0.5" />
                <span>
                  Demo Notice: Clicking WhatsApp pre-fills this bike&apos;s model, ID ({bike.id}), and displayed price for instant showroom follow-up.
                </span>
              </p>
            </div>

            <EnquiryForm
              selectedBike={bike}
              title="Enquire About This Bike"
              subtitle={`Leave your contact details to schedule a demo test ride at ${settings.locationShort}.`}
            />
          </div>
        </div>

        {/* Similar Bikes */}
        {similarBikes.length > 0 && (
          <section className="mt-16 pt-12 border-t border-white/10">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-[#FF6B22] mb-1">
                  Explore More Options
                </p>
                <h2 className="font-display text-3xl font-bold text-white">
                  Similar Motorcycles
                </h2>
              </div>
              <Link
                to="/bikes"
                className="text-sm font-semibold text-[#FF6B22] hover:text-[#ff8345] transition-colors"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarBikes.map((item) => (
                <BikeCard key={item.id} bike={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
