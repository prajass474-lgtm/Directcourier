import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  LocateFixed,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Package,
  Printer,
  Search,
  Send,
  Share2,
  Truck,
  Zap,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {
  ASSETS,
  BRAND_CONTACT,
  COURIER_PARTNERS,
  type CarrierCode,
  QUICK_SAMPLE_IDS,
  SOCIAL_LINKS,
  type TrackingRecord,
  buildWhatsAppUrl,
  resolveTrackingRecord,
} from '../data/courierData';

const RECENT_STORAGE_KEY = 'direct_courier_recent_awbs';

interface HomeViewProps {
  onOpenSupportWithTopic: (topicId: string, ref?: string) => void;
}

export function HomeView({ onOpenSupportWithTopic }: HomeViewProps) {
  const [carrierSelect, setCarrierSelect] = useState<CarrierCode>('AUTO');
  const [trackingInput, setTrackingInput] = useState('FDX88492011');
  const [result, setResult] = useState<TrackingRecord>(() =>
    resolveTrackingRecord('FDX88492011', 'AUTO')
  );
  const [activeTab, setActiveTab] = useState<'cyber' | 'courier'>('cyber');
  const [counterImgFailed, setCounterImgFailed] = useState(false);

  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(RECENT_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string').slice(0, 4) : [];
    } catch {
      return [];
    }
  });

  // Quick WhatsApp contact form state
  const [waName, setWaName] = useState('');
  const [waTopic, setWaTopic] = useState('Courier Tracking Help');
  const [waMessage, setWaMessage] = useState('');
  const [waSubmitted, setWaSubmitted] = useState(false);
  const [waCopied, setWaCopied] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [recentIds]);

  function runTracking(id: string, carrier: CarrierCode) {
    const cleanId = (id || 'FDX88492011').trim().toUpperCase();
    const record = resolveTrackingRecord(cleanId, carrier);
    setTrackingInput(cleanId);
    setCarrierSelect(carrier);
    setResult(record);
    setRecentIds((prev) => [cleanId, ...prev.filter((item) => item !== cleanId)].slice(0, 4));
  }

  function handleTrackSubmit(e: React.FormEvent) {
    e.preventDefault();
    runTracking(trackingInput, carrierSelect);
  }

  const composedContactMsg = `Hi Direct Courier & Cyber Cafe, I am ${
    waName.trim() || 'Customer'
  } (${waTopic}): ${waMessage.trim() || 'Please share details.'}`;
  const contactWaUrl = buildWhatsAppUrl(composedContactMsg);

  function handleCopyContactMessage() {
    navigator.clipboard?.writeText(composedContactMsg).catch(() => {});
    setWaCopied(true);
    window.setTimeout(() => setWaCopied(false), 2000);
  }

  function handleQuickFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setWaSubmitted(true);
  }

  const shareStatusUrl = buildWhatsAppUrl(
    `Tracking Inquiry for ${result.id} (${result.carrier}) - Status: ${result.status}`
  );

  return (
    <main id="top" className="pb-20 md:pb-0">
      {/* Hero: Universal Multi-Courier Search + Live Tracking Result */}
      <section
        id="universal-tracker"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-6 md:py-section"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-start">
          {/* Left Column: Universal Tracking Search */}
          <div className="lg:col-span-6 flex flex-col gap-4 md:gap-gutter-lg">
            <div className="flex flex-col gap-2 md:gap-gutter-sm">
              <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-light-gold-container text-light-on-gold-container">
                <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="font-label text-xs font-semibold">One Search · All Couriers</span>
              </span>
              <h1 className="font-headline text-[30px] leading-[36px] md:text-[44px] md:leading-[50px] tracking-[-0.5px] font-bold text-light-on-surface text-balance">
                Track every parcel &amp; access cyber services in one place
              </h1>
              <p className="font-body text-sm md:text-base text-light-on-surface-variant text-pretty max-w-prose">
                Enter any FedEx, UPS, DTDC, DHL, Blue Dart, or India Post tracking ID for instant
                status updates, or book printing, scanning, and high-speed PC slots.
              </p>
            </div>

            {/* Universal Tracking Form Card */}
            <form
              onSubmit={handleTrackSubmit}
              className="p-4 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3 md:gap-gutter-md"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 md:gap-gutter-sm">
                <label className="sm:col-span-4 flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Courier
                  </span>
                  <select
                    value={carrierSelect}
                    onChange={(e) => setCarrierSelect(e.target.value as CarrierCode)}
                    className="w-full px-3 py-2.5 md:py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    <option value="AUTO">Auto-Detect</option>
                    <option value="FEDEX">FedEx</option>
                    <option value="UPS">UPS</option>
                    <option value="DTDC">DTDC</option>
                    <option value="DHL">DHL Express</option>
                    <option value="BLUEDART">Blue Dart</option>
                    <option value="INDIAPOST">India Post</option>
                  </select>
                </label>

                <label className="sm:col-span-8 flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Universal Tracking ID / AWB
                  </span>
                  <div className="relative flex items-center">
                    <Search
                      className="w-4 h-4 text-light-on-surface-variant absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={trackingInput}
                      onChange={(e) => setTrackingInput(e.target.value)}
                      placeholder="e.g. FDX88492011, 1Z999AA10123"
                      className="w-full pl-9 pr-4 py-2.5 md:py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-sm placeholder:font-body placeholder:text-sm placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-on-surface-variant">
                    Try:
                  </span>
                  {QUICK_SAMPLE_IDS.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => runTracking(sample, 'AUTO')}
                      className={`px-2.5 py-1 rounded font-mono text-xs transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        result.id === sample
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container text-light-primary hover:bg-light-surface-container-high'
                      }`}
                    >
                      {sample}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 shrink-0 whitespace-nowrap cursor-pointer"
                >
                  <LocateFixed className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-label text-sm font-semibold">Track Parcel</span>
                </button>
              </div>

              {recentIds.length > 0 && (
                <div className="pt-2 border-t border-light-outline-variant flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-light-on-surface-variant">
                  <span className="font-label font-semibold">Recent:</span>
                  {recentIds.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => runTracking(id, 'AUTO')}
                      className="font-mono text-light-primary hover:underline cursor-pointer tabular-nums"
                    >
                      {id}
                    </button>
                  ))}
                </div>
              )}

              {/* Mobile Quick Carrier Chips */}
              <div className="flex sm:hidden flex-wrap items-center gap-1.5 pt-1">
                {COURIER_PARTNERS.map((p) => (
                  <button
                    key={p.code}
                    type="button"
                    onClick={() => runTracking(p.sampleId, p.code)}
                    className="px-2.5 py-1 rounded-full bg-light-surface-container text-light-primary font-label text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </form>

            {/* Dual CTA Strip */}
            <div className="hidden sm:flex flex-wrap items-center gap-gutter-md">
              <a
                href="#services-hub"
                onClick={() => setActiveTab('cyber')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap"
              >
                <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-sm font-semibold">Book Cyber Slot</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenSupportWithTopic('pickup')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-sm font-semibold">Book Courier Pickup</span>
              </button>
            </div>
          </div>

          {/* Right Column: Live Tracking Result Card */}
          <div className="lg:col-span-6">
            <article className="p-4 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4 md:gap-gutter-md">
              <header className="flex items-start sm:items-center justify-between gap-3 pb-3 md:pb-gutter-md border-b border-light-outline-variant">
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-title text-lg font-bold text-light-primary">
                      {result.carrier}
                    </span>
                    <span className="font-mono text-xs md:text-sm px-2 py-0.5 rounded bg-light-surface-container text-light-on-surface tabular-nums">
                      {result.id}
                    </span>
                  </div>
                  <p className="font-body text-xs md:text-sm text-light-on-surface-variant">
                    {result.route}
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-whatsapp-container text-light-on-whatsapp-container shrink-0 whitespace-nowrap">
                  <span className="font-label text-xs font-semibold">{result.status}</span>
                </span>
              </header>

              {/* ETA Summary Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 md:p-gutter-md rounded bg-light-surface-container-low">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs font-semibold text-light-on-surface-variant">
                    Estimated Delivery
                  </span>
                  <span className="font-title text-sm md:text-base font-semibold text-light-on-surface tabular-nums">
                    {result.eta}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs font-semibold text-light-on-surface-variant">
                    Service Type
                  </span>
                  <span className="font-title text-sm md:text-base font-semibold text-light-on-surface">
                    {result.service}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs font-semibold text-light-on-surface-variant">
                    Last Scan
                  </span>
                  <span className="font-mono text-xs md:text-sm text-light-on-surface tabular-nums">
                    {result.lastScan}
                  </span>
                </div>
              </div>

              {/* Milestone Timeline */}
              <ol className="flex flex-col gap-3">
                {result.steps.map((step, idx) => (
                  <li key={`${result.id}-${idx}`} className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0">
                      {idx === 0 ? (
                        <CheckCircle2
                          className="w-5 h-5 text-light-whatsapp"
                          aria-hidden="true"
                        />
                      ) : step.done ? (
                        <Truck className="w-5 h-5 text-light-primary" aria-hidden="true" />
                      ) : (
                        <Package
                          className="w-5 h-5 text-light-on-surface-variant"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 min-w-0">
                      <div className="min-w-0">
                        <p
                          className={`font-label text-sm font-semibold ${
                            idx === 0 || step.done
                              ? 'text-light-on-surface'
                              : 'text-light-on-surface-variant'
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="font-body text-xs text-light-on-surface-variant">{step.sub}</p>
                      </div>
                      <span className="font-mono text-xs text-light-on-surface-variant tabular-nums shrink-0">
                        {step.time}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>

              <footer className="pt-3 md:pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-body text-xs text-light-on-surface-variant">
                  Need help with this parcel?
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onOpenSupportWithTopic('track', result.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Ask Desk
                  </button>
                  <a
                    href={shareStatusUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-whatsapp text-light-on-whatsapp hover:opacity-95 transition-opacity duration-150 whitespace-nowrap"
                  >
                    <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-label text-xs font-semibold">
                      Share Status on WhatsApp
                    </span>
                  </a>
                </div>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* All Supported Courier Partners Strip */}
      <section
        id="partners"
        className="py-8 md:py-gutter-xl bg-light-surface border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-page-margin flex flex-col gap-4 md:gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              All supported courier partners on one search
            </h2>
            <span className="font-body text-xs text-light-on-surface-variant">
              Click any partner to test tracking
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-gutter-md items-stretch">
            {COURIER_PARTNERS.map((partner) => {
              const isActive = result.carrierCode === partner.code;
              return (
                <button
                  key={partner.code}
                  type="button"
                  onClick={() => {
                    runTracking(partner.sampleId, partner.code);
                    document
                      .getElementById('universal-tracker')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`p-4 rounded-md bg-light-surface-container-lowest border transition-colors duration-150 text-left flex flex-col justify-between gap-1 h-full cursor-pointer ${
                    isActive
                      ? 'border-light-primary bg-light-surface-container-low'
                      : 'border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <span className="font-title text-base font-bold text-light-primary">
                    {partner.name}
                  </span>
                  <span className="font-body text-xs text-light-on-surface-variant">
                    {partner.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tabbed Hub: Cyber Cafe Services & Courier Desk */}
      <section id="services-hub" className="py-8 md:py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-page-margin flex flex-col gap-6 md:gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-gutter-lg">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-2xl md:text-[32px] md:leading-[38px] font-bold text-light-on-surface">
                Cyber Cafe &amp; Direct Courier Hub
              </h2>
              <p className="font-body text-sm md:text-base text-light-on-surface-variant max-w-prose">
                Everything from high-speed internet workstations and passport photo printing to
                international parcel dispatch under one roof.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Service Hub"
              className="inline-flex self-start md:self-auto p-1 rounded-md bg-light-surface-container border border-light-outline-variant gap-1"
            >
              <button
                type="button"
                role="tab"
                id="tab-cyber"
                aria-selected={activeTab === 'cyber'}
                aria-controls="panel-cyber"
                onClick={() => setActiveTab('cyber')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  activeTab === 'cyber'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cyber Cafe Services</span>
              </button>
              <button
                type="button"
                role="tab"
                id="tab-courier"
                aria-selected={activeTab === 'courier'}
                aria-controls="panel-courier"
                onClick={() => setActiveTab('courier')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  activeTab === 'courier'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send a Parcel</span>
              </button>
            </div>
          </div>

          {/* Panel 1: Cyber Cafe Services */}
          {activeTab === 'cyber' && (
            <div
              role="tabpanel"
              id="panel-cyber"
              aria-labelledby="tab-cyber"
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-gutter-lg items-stretch"
            >
              <div className="lg:col-span-5 flex flex-col">
                <article className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest h-full flex flex-col">
                  {counterImgFailed ? (
                    <div className="w-full h-56 bg-light-surface-container flex flex-col items-center justify-center gap-2 text-light-primary">
                      <Monitor className="w-10 h-10" aria-hidden="true" />
                      <span className="font-label text-sm font-semibold">
                        Direct Courier &amp; Cyber Cafe Hub
                      </span>
                    </div>
                  ) : (
                    <img
                      src={ASSETS.counterPhoto}
                      alt="Direct Courier and Cyber Cafe modern workstations and parcel desk"
                      referrerPolicy="no-referrer"
                      onError={() => setCounterImgFailed(true)}
                      className="w-full h-56 object-cover"
                    />
                  )}
                  <div className="p-5 md:p-gutter-lg flex-1 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-label text-xs font-semibold text-light-secondary">
                        Walk-In &amp; Priority Booking
                      </span>
                      <h3 className="font-headline text-xl font-bold text-light-on-surface">
                        12 High-Speed Workstations
                      </h3>
                      <p className="font-body text-sm text-light-on-surface-variant">
                        Gigabit fiber internet, quiet booths for video interviews, and dedicated
                        printing counters with zero wait time.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenSupportWithTopic('pc')}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-whatsapp text-light-on-whatsapp hover:opacity-95 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="font-label text-sm font-semibold">
                        Reserve PC on WhatsApp
                      </span>
                    </button>
                  </div>
                </article>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-gutter-md items-stretch">
                <article className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 h-full">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <Printer className="w-6 h-6 text-light-primary" aria-hidden="true" />
                      <span className="font-label text-xs font-semibold text-light-primary tabular-nums">
                        From ₹10 / page
                      </span>
                    </div>
                    <h3 className="font-title text-lg font-bold text-light-on-surface">
                      Printing, Scan &amp; ID Photos
                    </h3>
                    <p className="font-body text-sm text-light-on-surface-variant">
                      Laser color &amp; B/W prints, spiral binding, lamination, and instant
                      visa/passport photographs.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenSupportWithTopic('print')}
                    className="font-label text-xs font-semibold text-light-whatsapp hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
                  >
                    <span>Send file on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>

                <article className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 h-full">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <FileText className="w-6 h-6 text-light-primary" aria-hidden="true" />
                      <span className="font-label text-xs font-semibold text-light-primary">
                        Assisted Desk
                      </span>
                    </div>
                    <h3 className="font-title text-lg font-bold text-light-on-surface">
                      Online Forms &amp; Bill Pay
                    </h3>
                    <p className="font-body text-sm text-light-on-surface-variant text-balance">
                      Passport applications, exam registrations, PAN/Aadhaar updates, train tickets,
                      and utility bills.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenSupportWithTopic('forms')}
                    className="font-label text-xs font-semibold text-light-whatsapp hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
                  >
                    <span>Ask on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>

                <article className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 h-full">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <Truck className="w-6 h-6 text-light-secondary" aria-hidden="true" />
                      <span className="font-label text-xs font-semibold text-light-secondary">
                        Same-Day Dispatch
                      </span>
                    </div>
                    <h3 className="font-title text-lg font-bold text-light-on-surface">
                      Domestic &amp; Global Courier
                    </h3>
                    <p className="font-body text-sm text-light-on-surface-variant">
                      Drop off parcels or request doorstep pickup for FedEx, UPS, DTDC, and DHL with
                      instant AWB receipt.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenSupportWithTopic('pickup')}
                    className="font-label text-xs font-semibold text-light-whatsapp hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
                  >
                    <span>Book pickup</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              </div>
            </div>
          )}

          {/* Panel 2: Send a Parcel */}
          {activeTab === 'courier' && (
            <div
              role="tabpanel"
              id="panel-courier"
              aria-labelledby="tab-courier"
              className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-gutter-lg items-stretch"
            >
              <article className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 h-full">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-primary">
                    Domestic Express
                  </span>
                  <h3 className="font-headline text-xl font-bold text-light-on-surface">
                    DTDC &amp; Blue Dart
                  </h3>
                  <p className="font-body text-sm text-light-on-surface-variant">
                    24–48 hour delivery across major cities with SMS &amp; universal AWB tracking.
                  </p>
                </div>
                <span className="font-title text-lg font-bold text-light-primary tabular-nums">
                  From ₹60 / 500g
                </span>
              </article>

              <article className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 h-full">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-secondary">
                    International Air
                  </span>
                  <h3 className="font-headline text-xl font-bold text-light-on-surface">
                    FedEx, UPS &amp; DHL
                  </h3>
                  <p className="font-body text-sm text-light-on-surface-variant">
                    Door-to-door express documents and parcels to USA, UK, UAE, Canada &amp; Europe.
                  </p>
                </div>
                <span className="font-title text-lg font-bold text-light-secondary">
                  Customs Pack Included
                </span>
              </article>

              <article className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 h-full">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-whatsapp">
                    Doorstep Pickup
                  </span>
                  <h3 className="font-headline text-xl font-bold text-light-on-surface">
                    WhatsApp Pickup Request
                  </h3>
                  <p className="font-body text-sm text-light-on-surface-variant">
                    Share your location and parcel weight on WhatsApp for same-day rider collection.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenSupportWithTopic('pickup')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-whatsapp text-light-on-whatsapp hover:opacity-95 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-label text-sm font-semibold">Request Pickup</span>
                </button>
              </article>
            </div>
          )}
        </div>
      </section>

      {/* Direct WhatsApp Message & Contact Section */}
      <section
        id="whatsapp-contact"
        className="py-8 md:py-section bg-light-surface-container-low border-t border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-4 md:gap-gutter-md">
            <h2 className="font-headline text-2xl md:text-[32px] md:leading-[38px] font-bold text-light-on-surface">
              Message us directly on WhatsApp
            </h2>
            <p className="font-body text-sm md:text-base text-light-on-surface-variant max-w-prose">
              Send your tracking ID, print files, or pickup address straight to our counter desk. We
              reply within minutes during shop hours.
            </p>

            <form
              onSubmit={handleQuickFormSubmit}
              className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={waName}
                    onChange={(e) => {
                      setWaName(e.target.value);
                      setWaSubmitted(false);
                    }}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Service Needed
                  </span>
                  <select
                    value={waTopic}
                    onChange={(e) => {
                      setWaTopic(e.target.value);
                      setWaSubmitted(false);
                    }}
                    className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    <option value="Courier Tracking Help">Courier Tracking Help</option>
                    <option value="Book Parcel Pickup">Book Parcel Pickup</option>
                    <option value="Print / Scan Documents">Print / Scan Documents</option>
                    <option value="Cyber Cafe PC / Forms">Cyber Cafe PC / Forms</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-light-on-surface">
                  Direct Message
                </span>
                <textarea
                  rows={3}
                  value={waMessage}
                  onChange={(e) => {
                    setWaMessage(e.target.value);
                    setWaSubmitted(false);
                  }}
                  placeholder="Write your tracking number or question..."
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-whatsapp text-light-on-whatsapp hover:opacity-95 transition-opacity duration-150 cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-sm font-semibold">
                  Send Direct WhatsApp Message
                </span>
              </button>

              {waSubmitted && (
                <div className="p-3.5 rounded bg-light-whatsapp-container text-light-on-whatsapp-container flex flex-col gap-2.5">
                  <p className="font-body text-xs font-semibold">
                    Message ready for {BRAND_CONTACT.phoneDisplay}:
                  </p>
                  <p className="font-body text-xs">{composedContactMsg}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={contactWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-whatsapp text-light-on-whatsapp font-label text-xs font-semibold whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyContactMessage}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-xs font-semibold whitespace-nowrap cursor-pointer"
                    >
                      {waCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-light-whatsapp" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4 md:gap-gutter-md">
              <h3 className="font-headline text-xl font-bold text-light-on-surface">
                Visit Our Counter
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-title text-base font-semibold text-light-on-surface">
                      {BRAND_CONTACT.addressLine1}
                    </p>
                    <p className="font-body text-sm text-light-on-surface-variant">
                      {BRAND_CONTACT.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MessageCircle
                    className="w-5 h-5 text-light-whatsapp shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-title text-base font-semibold text-light-whatsapp hover:underline tabular-nums"
                  >
                    WhatsApp: {BRAND_CONTACT.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="font-body text-sm text-light-on-surface hover:underline"
                  >
                    {BRAND_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-label text-xs font-semibold text-light-on-surface">
                  Connect on Social Media
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {SOCIAL_LINKS.slice(0, 3).map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded bg-light-surface-container text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-150 font-label text-xs font-semibold"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
