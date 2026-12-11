import {Clock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {EnquiryForm} from '../components/EnquiryForm';
import {ShowroomMapPlaceholder} from '../components/ShowroomMapPlaceholder';
import {buildWhatsAppUrl} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';

export function ContactPage() {
  const {settings} = useShowroom();

  const whatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName} (${settings.locationShort}), I would like to schedule a showroom visit or enquire about a motorcycle.`
  );

  return (
    <div className="bg-[#080808] min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#FF6B22] mb-1">
            Showroom Contact · Demo Placeholders
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Contact {settings.businessName}
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] mt-2 leading-relaxed">
            Reach out to our {settings.locationShort} showroom team for bike availability, test-ride bookings, or general pre-owned motorcycle enquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#111111] border border-white/10 rounded-lg p-6 space-y-5">
              <h2 className="font-display text-2xl font-bold text-white">
                Showroom Information
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF6B22] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">
                      {settings.businessName}
                    </p>
                    <p className="text-[#A1A1AA]">{settings.locationFull}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#FF6B22] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#71717A]">
                      Phone Number (Configurable Placeholder)
                    </p>
                    <p className="text-white font-mono tabular-nums">
                      {settings.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#FF6B22] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#71717A]">
                      WhatsApp Number (Configurable Placeholder)
                    </p>
                    <p className="text-white font-mono tabular-nums">
                      +{settings.whatsappNumber}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FF6B22] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#71717A]">Email Placeholder</p>
                    <p className="text-white break-all">{settings.emailDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#FF6B22] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#71717A]">
                      Business Hours Placeholder
                    </p>
                    <p className="text-white">{settings.businessHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>
            </div>

            <ShowroomMapPlaceholder />
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              title="Send Us a Message"
              subtitle="Fill out the form below and our demo system will log your enquiry and prepare a prefilled WhatsApp message."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
