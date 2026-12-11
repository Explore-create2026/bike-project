import {CheckCircle2, MessageCircle, Send} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {buildWhatsAppUrl, formatINR} from '../config/showroomConfig';
import {useShowroom} from '../context/ShowroomContext';
import type {Bike} from '../types/showroom';

interface EnquiryFormProps {
  selectedBike?: Bike;
  title?: string;
  subtitle?: string;
}

const CONTACT_TIMES = [
  'Morning (10 AM – 1 PM)',
  'Afternoon (1 PM – 4 PM)',
  'Evening (4 PM – 8 PM)',
  'Weekend Visit',
];

export function EnquiryForm({
  selectedBike,
  title = 'Send Showroom Enquiry',
  subtitle = 'Submit your enquiry for this demo listing or request a callback from Bike World (Demo Showroom).',
}: EnquiryFormProps) {
  const {bikes, settings, addEnquiry} = useShowroom();

  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [interestedBikeId, setInterestedBikeId] = useState(
    selectedBike?.id || bikes[0]?.id || 'GENERAL'
  );
  const [preferredContactTime, setPreferredContactTime] = useState(
    CONTACT_TIMES[0]
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    customerName: string;
    mobileNumber: string;
    bikeLabel: string;
    preferredContactTime: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (selectedBike) {
      setInterestedBikeId(selectedBike.id);
    }
  }, [selectedBike]);

  const activeBike = bikes.find((b) => b.id === interestedBikeId);
  const bikeLabel = activeBike
    ? `${activeBike.year} ${activeBike.brand} ${activeBike.model} (${activeBike.id} · ${formatINR(activeBike.price)})`
    : 'General Showroom Enquiry';

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }
    const cleanPhone = mobileNumber.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone) && cleanPhone.length !== 10) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Please add a short enquiry message or preferred test-ride date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanPhone = mobileNumber.replace(/\D/g, '');
    addEnquiry({
      customerName: customerName.trim(),
      mobileNumber: cleanPhone,
      interestedBikeId: activeBike?.id || 'GENERAL',
      interestedBikeName: activeBike
        ? `${activeBike.year} ${activeBike.brand} ${activeBike.model}`
        : 'General Showroom Enquiry',
      preferredContactTime,
      message: message.trim(),
    });

    setSubmittedPayload({
      customerName: customerName.trim(),
      mobileNumber: cleanPhone,
      bikeLabel,
      preferredContactTime,
      message: message.trim(),
    });
    setCustomerName('');
    setMobileNumber('');
    setMessage('');
    setErrors({});
  };

  const prefilledWhatsAppUrl = submittedPayload
    ? buildWhatsAppUrl(
        settings.whatsappNumber,
        `Hello ${settings.businessName} (${settings.locationShort}),\nName: ${submittedPayload.customerName}\nMobile: ${submittedPayload.mobileNumber}\nInterested Bike: ${submittedPayload.bikeLabel}\nPreferred Contact Time: ${submittedPayload.preferredContactTime}\nMessage: ${submittedPayload.message}`
      )
    : '#';

  return (
    <div className="bg-[#111111] border border-white/10 rounded-lg p-6">
      <div className="mb-5">
        <h3 className="font-display text-2xl font-bold text-white">{title}</h3>
        <p className="text-sm text-[#A1A1AA] mt-1">{subtitle}</p>
      </div>

      {submittedPayload ? (
        <div className="space-y-4 bg-[#161618] border border-emerald-500/30 rounded-lg p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-base font-semibold text-white">
                Demo Enquiry Recorded
              </h4>
              <p className="text-sm text-[#A1A1AA] mt-1">
                Thank you, {submittedPayload.customerName}. Your demo enquiry for{' '}
                <span className="text-white">{submittedPayload.bikeLabel}</span> has been saved to the local showroom prototype dashboard.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={prefilledWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Details via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmittedPayload(null)}
              className="px-4 py-2.5 text-sm font-medium text-[#A1A1AA] hover:text-white border border-white/10 rounded-md transition-colors"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Customer Name *
              </label>
              <input
                id="enquiry-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Rohan Kulkarni"
                className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white placeholder:text-[#71717A] outline-none transition-colors"
              />
              {errors.customerName && (
                <p className="text-xs text-rose-400 mt-1">{errors.customerName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-mobile"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Mobile Number *
              </label>
              <input
                id="enquiry-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={mobileNumber}
                onChange={(e) =>
                  setMobileNumber(e.target.value.replace(/[^\d]/g, '').slice(0, 10))
                }
                placeholder="10-digit mobile number"
                className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white font-mono tabular-nums placeholder:text-[#71717A] placeholder:font-sans outline-none transition-colors"
              />
              {errors.mobileNumber && (
                <p className="text-xs text-rose-400 mt-1">{errors.mobileNumber}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enquiry-bike"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Interested Bike
              </label>
              <select
                id="enquiry-bike"
                value={interestedBikeId}
                onChange={(e) => setInterestedBikeId(e.target.value)}
                disabled={Boolean(selectedBike)}
                className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none transition-colors disabled:opacity-80"
              >
                <option value="GENERAL">General Showroom Enquiry</option>
                {bikes.map((bike) => (
                  <option key={bike.id} value={bike.id}>
                    {bike.year} {bike.brand} {bike.model} — {formatINR(bike.price)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-time"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Preferred Contact Time
              </label>
              <select
                id="enquiry-time"
                value={preferredContactTime}
                onChange={(e) => setPreferredContactTime(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white outline-none transition-colors"
              >
                {CONTACT_TIMES.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-message"
              className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
            >
              Message *
            </label>
            <textarea
              id="enquiry-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about test ride availability, service history, or exchange enquiry..."
              className="w-full px-3.5 py-2.5 bg-[#080808] border border-white/15 focus:border-[#FF6B22] rounded-md text-sm text-white placeholder:text-[#71717A] outline-none transition-colors resize-y"
            />
            {errors.message && (
              <p className="text-xs text-rose-400 mt-1">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF6B22] hover:bg-[#ff7d3b] text-white text-sm font-semibold rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B22]"
          >
            <Send className="w-4 h-4" />
            <span>Submit Enquiry</span>
          </button>
        </form>
      )}
    </div>
  );
}
