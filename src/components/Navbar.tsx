import {Menu, MessageCircle, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {buildWhatsAppUrl} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';
import {BrandLogo} from './BrandLogo';

const NAV_LINKS = [
  {label: 'Home', to: '/'},
  {label: 'Buy Bikes', to: '/bikes'},
  {label: 'Brands', to: '/brands'},
  {label: 'About Us', to: '/about'},
  {label: 'Contact', to: '/contact'},
];

export function Navbar() {
  const {settings} = useShowroom();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName} (${settings.locationShort}), I would like to enquire about the pre-owned motorcycles shown in your demo showroom.`
  );

  return (
    <>
      {!bannerDismissed && (
        <div className="bg-[#111111] border-b border-white/10 text-xs text-[#A1A1AA] px-4 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <p className="truncate">
              <span className="text-[#FF6B22] font-medium">Client Presentation Demo:</span>{' '}
              Sample motorcycle inventory, demonstration prices, and fictional customer reviews for {settings.businessName}, {settings.locationShort}.
            </p>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              className="text-[#A1A1AA] hover:text-white transition-colors shrink-0 p-1 rounded focus-visible:outline-2 focus-visible:outline-[#FF6B22]"
              aria-label="Dismiss demo notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B22] rounded"
            aria-label={`${settings.businessName} Home`}
          >
            <BrandLogo compact />
          </Link>

          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({isActive}) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'text-white border-[#FF6B22]'
                      : 'text-[#A1A1AA] border-transparent hover:text-white hover:border-white/30'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B22]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp Enquiry</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/10 bg-[#111111] text-white hover:border-white/25 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6B22]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-[#111111] border-t border-white/10 px-4 py-4 space-y-2">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({isActive}) =>
                    `px-3 py-3 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FF6B22]/15 text-white'
                        : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/admin"
                className={({isActive}) =>
                  `px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FF6B22]/15 text-white'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                  }`
                }
              >
                Admin Demo
              </NavLink>
            </nav>
            <div className="pt-2 border-t border-white/10">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
