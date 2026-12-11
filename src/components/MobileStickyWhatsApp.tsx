import {MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';

export function MobileStickyWhatsApp() {
  const {settings} = useShowroom();
  const url = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName} (${settings.locationShort}), I would like to enquire about pre-owned motorcycles.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="sm:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 h-11 px-4 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-xs font-semibold rounded-full shadow-lg shadow-black/60 transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      aria-label="WhatsApp Enquiry"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span>WhatsApp</span>
    </a>
  );
}
