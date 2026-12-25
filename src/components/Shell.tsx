import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import React, { useState } from 'react';
import { ASSETS, BRAND_CONTACT, SOCIAL_LINKS, buildWhatsAppUrl } from '../data/courierData';

export type AppView = 'home' | 'support';

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]['id'] }) {
  if (id === 'instagram') {
    return (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zm8.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.2 3h2.9l-6.3 7.2L22 21h-5.8l-4.5-6-5.2 6H3.6l6.7-7.7L2.3 3H8.2l4.1 5.4L18.2 3zm-1 16.2h1.6L7.2 4.7H5.5l11.7 14.5z" />
    </svg>
  );
}

export function BrandLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const [failed, setFailed] = useState(false);
  const dim = size === 'sm' ? 'h-10 w-10' : 'h-12 w-12 md:h-14 md:w-14';

  if (failed) {
    return (
      <div
        className={`${dim} rounded bg-light-primary text-light-on-primary flex items-center justify-center font-headline font-bold text-sm shrink-0`}
        aria-hidden="true"
      >
        DC
      </div>
    );
  }

  return (
    <img
      src={ASSETS.logo}
      alt="Direct Courier Service & Cyber Cafe Logo"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${dim} object-contain rounded bg-white shrink-0`}
    />
  );
}

export function TopUtilityBar() {
  return (
    <div className="bg-light-primary text-light-on-primary border-b border-light-primary-container">
      <div className="max-w-7xl mx-auto px-4 md:px-page-margin py-1.5 md:py-2 flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <div className="flex items-center gap-4 md:gap-gutter-lg min-w-0">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span
              className="inline-block w-2 h-2 rounded-full bg-light-whatsapp shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-xs font-semibold hidden sm:inline">
              {BRAND_CONTACT.hoursFull}
            </span>
            <span className="font-label text-xs font-semibold sm:hidden">
              {BRAND_CONTACT.hoursShort}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <a
              href={BRAND_CONTACT.phoneHref}
              className="font-label text-xs font-semibold hover:underline tabular-nums"
            >
              {BRAND_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-gutter-md shrink-0">
          <span className="font-label text-xs font-semibold text-light-on-primary-container hidden sm:inline">
            Follow us:
          </span>
          <div className="flex items-center gap-1.5 md:gap-gutter-sm">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`w-6 h-6 md:w-7 md:h-7 rounded md:bg-light-primary-container text-light-on-primary hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary ${
                  social.id === 'x' ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <SocialIcon id={social.id} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface SiteHeaderProps {
  view: AppView;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function SiteHeader({ view, onNavigate }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      {/* Desktop Header */}
      <div className="hidden md:flex max-w-7xl mx-auto px-page-margin py-3 items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => onNavigate('home', 'top')}
          className="flex items-center gap-gutter-sm shrink-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <BrandLogo size="md" />
          <div className="flex flex-col">
            <span className="font-headline text-[18px] font-bold text-light-primary leading-tight whitespace-nowrap">
              {BRAND_CONTACT.name}
            </span>
            <span className="font-label text-xs font-semibold text-light-secondary whitespace-nowrap">
              {BRAND_CONTACT.subName}
            </span>
          </div>
        </button>

        <nav aria-label="Primary navigation" className="flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate('home', 'universal-tracker')}
            className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded ${
              view === 'home'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Universal Tracker
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'partners')}
            className="font-label text-sm font-semibold text-light-on-surface-variant hover:text-light-primary whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
          >
            Courier Partners
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'services-hub')}
            className="font-label text-sm font-semibold text-light-on-surface-variant hover:text-light-primary whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
          >
            Cyber Cafe
          </button>
          <button
            type="button"
            onClick={() => onNavigate('support', 'support-composer')}
            aria-current={view === 'support' ? 'page' : undefined}
            className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded ${
              view === 'support'
                ? 'text-light-primary underline underline-offset-4'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            {view === 'support' ? 'WhatsApp Support' : 'Contact'}
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('support', 'support-composer')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-whatsapp text-light-on-whatsapp hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-whatsapp transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-sm font-semibold">WhatsApp Direct</span>
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="flex md:hidden px-4 py-2.5 items-center justify-between gap-gutter-sm">
        {view === 'home' ? (
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="flex items-center gap-2 text-left min-w-0"
          >
            <BrandLogo size="sm" />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-base font-bold text-light-primary leading-tight truncate">
                {BRAND_CONTACT.name}
              </span>
              <span className="font-label text-xs font-semibold text-light-secondary truncate">
                {BRAND_CONTACT.subName}
              </span>
            </div>
          </button>
        ) : (
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home', 'top')}
              aria-label="Back to Home"
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container text-light-primary shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-base font-bold text-light-primary leading-tight truncate">
                WhatsApp Support
              </span>
              <span className="font-label text-xs font-semibold text-light-whatsapp truncate">
                Counter Online
              </span>
            </div>
          </div>
        )}

        <a
          href={BRAND_CONTACT.phoneHref}
          aria-label="Call counter"
          className="inline-flex items-center gap-1 px-3 py-2 rounded bg-light-surface-container text-light-primary shrink-0 whitespace-nowrap"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="font-label text-xs font-semibold">Call</span>
        </a>
      </div>
    </header>
  );
}

interface MobileStickyBarProps {
  view: AppView;
  onOpenSupport: () => void;
}

export function MobileStickyBar({ view, onOpenSupport }: MobileStickyBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest border-t border-light-outline-variant px-4 py-2.5 flex items-center justify-between gap-gutter-sm">
      <div className="flex flex-col min-w-0">
        <span className="font-label text-xs font-semibold text-light-on-surface truncate">
          {view === 'support' ? 'Replies in ~2 mins' : 'Need instant help?'}
        </span>
        <span className="font-body text-xs text-light-on-surface-variant tabular-nums truncate">
          {BRAND_CONTACT.phoneDisplay}
        </span>
      </div>

      {view === 'home' ? (
        <button
          type="button"
          onClick={onOpenSupport}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-whatsapp text-light-on-whatsapp shrink-0 whitespace-nowrap cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="font-label text-sm font-semibold">WhatsApp Direct</span>
        </button>
      ) : (
        <a
          href={buildWhatsAppUrl('Hello Direct Courier & Cyber Cafe')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-whatsapp text-light-on-whatsapp shrink-0 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="font-label text-sm font-semibold">Chat Now</span>
        </a>
      )}
    </div>
  );
}

export function SiteFooter({ onNavigate }: { onNavigate: (view: AppView, sectionId?: string) => void }) {
  return (
    <footer className="bg-light-primary text-light-on-primary py-gutter-lg border-t border-light-primary-container">
      <div className="max-w-7xl mx-auto px-4 md:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <p className="font-body text-xs text-light-on-primary-container">
          © 2026 Direct Courier Service &amp; Cyber Cafe. Universal Tracking for FedEx, UPS, DTDC, DHL, Blue Dart &amp; India Post.
        </p>
        <div className="flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('home', 'universal-tracker')}
            className="font-label text-xs font-semibold hover:underline whitespace-nowrap cursor-pointer"
          >
            Track Parcel
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'services-hub')}
            className="font-label text-xs font-semibold hover:underline whitespace-nowrap cursor-pointer"
          >
            Cyber Cafe
          </button>
          <button
            type="button"
            onClick={() => onNavigate('support', 'support-composer')}
            className="font-label text-xs font-semibold hover:underline whitespace-nowrap cursor-pointer"
          >
            WhatsApp Support
          </button>
        </div>
      </div>
    </footer>
  );
}
