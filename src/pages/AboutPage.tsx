import {ArrowRight, CheckCircle2, MapPin, ShieldCheck} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ShowroomMapPlaceholder} from '../components/ShowroomMapPlaceholder';
import {HERO_SHOWROOM_IMAGE} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';
import {HOW_IT_WORKS_STEPS} from '../data/demoContent';

const INSPECTION_POINTS = [
  'Engine compression, cold-start behaviour & exhaust check',
  'Chassis alignment, suspension forks & swingarm inspection',
  'Brake pads, discs, ABS sensor & tyre tread depth check',
  'Electrical harness, battery health, LED & switchgear verification',
  'Registration certificate (RC), chassis/engine number & transfer readiness',
  'Supervised Bengaluru road test before showroom display',
];

export function AboutPage() {
  const {whyChooseItems} = useShowroom();

  return (
    <div className="bg-[#080808] min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-[#FF6B22]">
              <MapPin className="w-4 h-4" />
              <span>BTM Layout, Bengaluru, Karnataka</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Built For Riders Who Value Honest Pre-Owned Motorcycles
            </h1>
            <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
              R &amp; L Consultancy is a Bengaluru-based pre-owned two-wheeler dealership focused on clean, road-ready motorcycles and scooters from India&apos;s most trusted brands. From daily 125cc city commuters to 350cc–400cc weekend tourers, every listing is presented with clear specifications and transparent showroom guidance.
            </p>
            <p className="text-xs text-[#71717A]">
              Client Presentation Note: Marketing statements and sample inventory shown in this preview are demonstration placeholders ready to be customised by the showroom owner.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/bikes"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
              >
                <span>Explore Demo Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-5 py-3 bg-[#111111] hover:bg-[#1a1a1d] border border-white/15 text-white text-sm font-semibold rounded-md transition-colors"
              >
                Contact Showroom
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-lg overflow-hidden border border-white/10 bg-[#111111]">
              <img
                src={HERO_SHOWROOM_IMAGE}
                alt="R & L Consultancy Motorcycle Showroom Interior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Editable Showroom Pillars */}
        <section>
          <div className="mb-8">
            <p className="text-xs font-medium text-[#FF6B22] mb-1">
              Our Commitment
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Why Choose R &amp; L Consultancy?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item, idx) => (
              <div
                key={item.id}
                className="bg-[#111111] border border-white/10 rounded-lg p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#FF6B22]">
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
            ))}
          </div>
        </section>

        {/* Inspection & Process */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-[#111111] border border-white/10 rounded-lg p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#FF6B22] mb-1">
                Showroom Standards
              </p>
              <h2 className="font-display text-3xl font-bold text-white">
                Pre-Display Inspection Checklist
              </h2>
            </div>
            <ul className="space-y-3">
              {INSPECTION_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#E4E4E7]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF6B22] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#111111] border border-white/10 rounded-lg p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#FF6B22] mb-1">
                Simple Buying Journey
              </p>
              <h2 className="font-display text-3xl font-bold text-white">
                How It Works
              </h2>
            </div>
            <ol className="space-y-4">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <li key={step.step} className="flex items-start gap-3.5">
                  <span className="font-mono text-sm font-semibold text-[#FF6B22] tabular-nums mt-0.5">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] mt-0.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section>
          <ShowroomMapPlaceholder />
        </section>
      </div>
    </div>
  );
}
