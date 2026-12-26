import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Clock, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import heroDriverImg from '../assets/images/hero_driver_chennai.jpg';

const TRIP_TABS = ['Local', 'Outstation', 'Airport', 'Night'];
const OWNER_WHATSAPP = '918508646426';
const OWNER_PHONE = '8508646426';

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function buildQuickWhatsAppUrl({ tripType, pickup, pickupDate, pickupTime, mobile }) {
  const dateDisplay = pickupDate || 'Today';
  const timeDisplay = pickupTime || 'As soon as possible';

  const message = [
    `*🚗 New Quick Driver Request - Ottuner*`,
    ``,
    `• *Service Type:* ${tripType}`,
    `• *Pickup Area:* ${pickup}`,
    `• *Date:* ${dateDisplay}`,
    `• *Time:* ${timeDisplay}`,
    `• *Mobile:* +91 ${mobile}`,
  ].join('\n');

  return `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export const HeroSection = () => {
  const todayIso = getTodayIso();

  const [tripType, setTripType] = useState('Local');
  const [pickup, setPickup] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [mobile, setMobile] = useState('');
  const [hpField, setHpField] = useState('');

  const [dateInputType, setDateInputType] = useState('text');
  const [timeInputType, setTimeInputType] = useState('text');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const directWhatsAppUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(
    'Hello Ottuner, I would like to book an acting driver in Chennai.'
  )}`;

  const handleMobileChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(digits);
    if (error) setError('');
  };

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const cleanPickup = pickup.trim();
    if (!cleanPickup) {
      setError('Please enter your pickup area in Chennai.');
      return;
    }
    if (!/^\d{10}$/.test(mobile)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const requestPayload = {
      tripType,
      pickup: cleanPickup,
      pickupDate: pickupDate || todayIso,
      pickupTime: pickupTime || 'Flexible',
      mobile,
      notes: 'Quick booking via Hero bar',
      hp_field: hpField,
    };

    const waUrl = buildQuickWhatsAppUrl({
      tripType,
      pickup: cleanPickup,
      pickupDate: pickupDate || 'Today',
      pickupTime: pickupTime || 'Flexible',
      mobile,
    });

    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch { }

    setLoading(true);
    try {
      const { submitBookingRequest } = await import('../services/submitToSheets');
      await submitBookingRequest(requestPayload);
    } catch (err) {
      console.error('Quick booking sheet submission failed:', err);
    }
    setLoading(false);

    setSubmittedData({
      ...requestPayload,
      waUrl,
    });
  };

  return (
    <section className="relative bg-[#090A0D] text-white overflow-hidden">
      {/* Main Hero Canvas */}
      <div className="relative mx-auto max-w-[1280px]">
        {/* Background Photo Layer */}
        <div className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[590px] flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-6 sm:pb-8">
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <img
              src={heroDriverImg}
              alt="Professional Acting Driver Services in Chennai by Ottuner"
              className="h-full w-full object-cover object-[76%_12%] sm:object-[72%_15%] lg:object-right-top"
            />
            {/* Dark left contrast scrim keeping the right-side driver vivid */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#090A0D] via-[#090A0D]/90 sm:via-[#090A0D]/75 via-45% to-transparent" />
            {/* Mobile extra top/bottom readability overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-[#090A0D]/30 to-[#090A0D]/60 sm:via-transparent sm:to-transparent" />
            {/* Side edge blend on ultra-wide viewports */}
            <div className="hidden xl:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#090A0D] to-transparent" />
          </div>

          {/* Foreground Left Content */}
          <div className="relative z-10 max-w-xl lg:max-w-[540px] pt-2 pb-8 lg:pb-12">
            {/* Eyebrow + Gold Accent Line */}
            <div className="flex items-center gap-3.5 mb-5">
              <h1 className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#EAB308]">
                Professional Acting Driver Services in Chennai by Ottuner
              </h1>
              <span className="h-[1.5px] w-12 bg-[#EAB308]/80 rounded-full" aria-hidden="true" />
            </div>

            {/* Bold Stacked Headline */}
            <span className="block text-[2.45rem] sm:text-[3.35rem] lg:text-[3.85rem] font-extrabold leading-[1.06] tracking-tight text-white mb-4">
              Need a Driver
              <span className="block text-[#FACC15]">for Your Car?</span>
            </span>

            {/* Subheadline */}
            <p className="text-[15px] sm:text-[17px] text-[#E5E7EB] leading-relaxed font-normal mb-6 text-justify">
              Professional acting driver services in Chennai. Ottuner is your trusted choice for professional acting drivers who make everyday travel comfortable, safe, and convenient.
            </p>

            {/* Pricing Highlight */}
            <div className="flex items-baseline flex-wrap gap-2.5 mb-7">
              <span className="text-xl sm:text-2xl font-medium text-white">From</span>
              <span className="text-3xl sm:text-[2.6rem] font-extrabold text-[#FACC15] tracking-tight leading-none">
                &#8377;600
              </span>
              <span className="text-xl sm:text-2xl font-medium text-white">for 4 hours</span>
            </div>

            {/* WhatsApp & Call Quick Links */}
            <div className="inline-flex flex-wrap items-center gap-5 sm:gap-6">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[15px] sm:text-base font-semibold text-white hover:text-[#4ADE80] transition-colors"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.68C7.02 10.88 7.89 12.04 8.01 12.2C8.13 12.37 9.72 14.82 12.16 15.87C12.74 16.12 13.19 16.27 13.55 16.38C14.13 16.56 14.67 16.54 15.08 16.48C15.55 16.41 16.51 15.9 16.71 15.33C16.92 14.76 16.92 14.27 16.86 14.17C16.8 14.07 16.63 14.01 16.38 13.88C16.13 13.76 14.91 13.16 14.68 13.08C14.46 13 14.3 12.96 14.13 13.21C13.97 13.46 13.5 14.01 13.36 14.17C13.22 14.34 13.08 14.36 12.83 14.23C12.58 14.11 11.78 13.85 10.83 13C10.09 12.34 9.6 11.53 9.45 11.28C9.31 11.03 9.44 10.9 9.56 10.77C9.67 10.66 9.81 10.48 9.94 10.33C10.07 10.18 10.11 10.07 10.19 9.91C10.27 9.74 10.23 9.6 10.17 9.48C10.11 9.35 9.62 8.14 9.41 7.64C9.21 7.15 9 7.22 8.85 7.21C8.71 7.21 8.54 7.21 8.37 7.21L8.53 7.33Z" />
                  </svg>
                </span>
                <span>WhatsApp Us</span>
              </a>

              <span className="h-5 w-px bg-white/25" aria-hidden="true" />

              <a
                href={`tel:${OWNER_PHONE}`}
                className="inline-flex items-center gap-2.5 text-[15px] sm:text-base font-semibold text-white hover:text-[#FACC15] transition-colors"
              >
                <Phone className="h-5 w-5 text-white/90" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Floating White Quick Booking Card */}
          <div className="relative z-20 w-full rounded-2xl bg-white p-4 sm:p-6 text-[#0F172A] shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-slate-100">
            <form onSubmit={handleQuickSubmit} noValidate>
              {/* Anti-bot honeypot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="hp_field"
                  value={hpField}
                  onChange={(e) => setHpField(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Card Header: Title + Trip Type Tabs */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4">
                <h2 className="text-xl sm:text-[1.45rem] font-extrabold tracking-tight text-[#0F172A]">
                  Book a Journey
                </h2>

                <span className="hidden sm:inline-block h-6 w-px bg-slate-200" aria-hidden="true" />

                <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Trip type">
                  {TRIP_TABS.map((tab) => {
                    const isActive = tripType === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setTripType(tab)}
                        className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-all cursor-pointer ${isActive
                          ? 'bg-[#FACC15] text-[#0A0D14] shadow-xs border border-[#FACC15]'
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-[#FACC15] hover:text-[#0F172A]'
                          }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4 Input Fields + Request Driver Button */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_0.9fr_1.15fr_auto] gap-3 items-stretch">
                {/* 1. Pickup area */}
                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 focus-within:border-[#FACC15] focus-within:ring-2 focus-within:ring-[#FACC15]/25 transition-all cursor-text">
                  <MapPin className="h-5 w-5 text-slate-600 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold text-slate-800 leading-tight mb-0.5">
                      Pickup area
                    </span>
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter location"
                      className="w-full border-0 bg-transparent p-0 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                    />
                  </div>
                </label>

                {/* 2. Date */}
                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 focus-within:border-[#FACC15] focus-within:ring-2 focus-within:ring-[#FACC15]/25 transition-all cursor-pointer">
                  <Calendar className="h-5 w-5 text-slate-600 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold text-slate-800 leading-tight mb-0.5">
                      Date
                    </span>
                    <input
                      type={dateInputType}
                      min={todayIso}
                      value={pickupDate}
                      onFocus={() => setDateInputType('date')}
                      onBlur={() => {
                        if (!pickupDate) setDateInputType('text');
                      }}
                      onChange={(e) => setPickupDate(e.target.value)}
                      placeholder="Today"
                      className="w-full border-0 bg-transparent p-0 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-0"
                    />
                  </div>
                </label>

                {/* 3. Time */}
                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 focus-within:border-[#FACC15] focus-within:ring-2 focus-within:ring-[#FACC15]/25 transition-all cursor-pointer">
                  <Clock className="h-5 w-5 text-slate-600 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold text-slate-800 leading-tight mb-0.5">
                      Time
                    </span>
                    <input
                      type={timeInputType}
                      value={pickupTime}
                      onFocus={() => setTimeInputType('time')}
                      onBlur={() => {
                        if (!pickupTime) setTimeInputType('text');
                      }}
                      onChange={(e) => setPickupTime(e.target.value)}
                      placeholder="Select time"
                      className="w-full border-0 bg-transparent p-0 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-0"
                    />
                  </div>
                </label>

                {/* 4. Mobile number */}
                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 focus-within:border-[#FACC15] focus-within:ring-2 focus-within:ring-[#FACC15]/25 transition-all cursor-text">
                  <Phone className="h-5 w-5 text-slate-600 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold text-slate-800 leading-tight mb-0.5">
                      Mobile number
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-slate-900 select-none">+91</span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={mobile}
                        onChange={handleMobileChange}
                        placeholder="Enter number"
                        className="w-full border-0 bg-transparent p-0 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                      />
                    </div>
                  </div>
                </label>

                {/* 5. Request Driver CTA */}
                <button
                  type="submit"
                  disabled={loading}
                  className="sm:col-span-2 lg:col-span-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] active:bg-[#CA8A04] px-6 py-3.5 text-[15px] font-bold text-[#0A0D14] shadow-[0_6px_18px_rgba(250,204,21,0.35)] transition-all hover:-translate-y-0.5 disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  <span>{loading ? 'Sending...' : 'Book a Journey'}</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Validation Error or Confirmation Feedback */}
              {error && (
                <p className="mt-3 text-xs sm:text-sm font-medium text-red-600" role="alert">
                  {error}
                </p>
              )}

              {submittedData && !error && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm text-emerald-900">
                  <div className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>
                      Request received for <strong>{submittedData.pickup}</strong> ({submittedData.tripType}). Our team will call{' '}
                      <strong>+91 {submittedData.mobile}</strong> shortly.
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={submittedData.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-700 underline hover:text-emerald-900"
                    >
                      Open WhatsApp
                    </a>
                    <Link
                      to="/booking-form"
                      className="font-semibold text-slate-700 underline hover:text-slate-900"
                    >
                      Full Booking Form
                    </Link>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
