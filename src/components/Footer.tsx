import {Clock, Mail, MapPin, MessageCircle, Phone, Shield} from 'lucide-react';
import {Link} from 'react-router-dom';
import {buildWhatsAppUrl} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';
import {BRANDS_LIST} from '../data/demoContent';
import {BrandLogo} from './BrandLogo';

export function Footer() {
  const {settings} = useShowroom();

  const whatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello R & L Consultancy, I would like to connect regarding pre-owned motorcycles.'
  );

  return (
    <footer className="bg-[#080808] border-t border-white/10 text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              Pre-owned two-wheeler showcase for R &amp; L Consultancy in BTM Layout, Bengaluru. Built to present curated Indian motorcycles with clear specifications and direct WhatsApp enquiry.
            </p>
            <p className="text-xs text-[#71717A]">
              Note: Inventory, pricing, and testimonials shown on this site are demonstration placeholders for presentation only.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold tracking-wide text-white mb-4">
              Showroom Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/bikes" className="hover:text-white transition-colors">
                  Buy Bikes
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-white transition-colors">
                  Browse Brands
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Showroom
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-[#FF6B22] hover:text-[#ff8345] transition-colors"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin Demo Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold tracking-wide text-white mb-4">
              Popular Brands
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {BRANDS_LIST.map((brand) => (
                <Link
                  key={brand.name}
                  to={`/bikes?brand=${encodeURIComponent(brand.name)}`}
                  className="hover:text-white transition-colors truncate"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold tracking-wide text-white">
              Showroom Details
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF6B22] shrink-0 mt-0.5" />
                <span>{settings.locationFull}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF6B22] shrink-0" />
                <span className="tabular-nums">{settings.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF6B22] shrink-0" />
                <span className="truncate">{settings.emailDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#FF6B22] shrink-0" />
                <span>{settings.businessHours}</span>
              </li>
            </ul>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Showroom</span>
              </a>
            </div>

            <div className="pt-2 flex items-center gap-5 text-xs text-[#71717A]">
              <Link to="/contact" className="hover:text-white transition-colors">
                Instagram ({settings.instagramHandle})
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                Facebook Placeholder
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>
            © {new Date().getFullYear()} R &amp; L Consultancy · BTM Layout, Bengaluru, Karnataka, India. Demo Presentation Website.
          </p>
          <p>Prices shown in Indian Rupees (₹) are fictional sample figures.</p>
        </div>
      </div>
    </footer>
  );
}
