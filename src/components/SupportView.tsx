import { Check, Copy, Headphones, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {
  BRAND_CONTACT,
  SUPPORT_FAQS,
  SUPPORT_TOPICS,
  buildWhatsAppUrl,
} from '../data/courierData';

interface SupportViewProps {
  initialTopicId?: string;
  initialRef?: string;
}

export function SupportView({ initialTopicId, initialRef }: SupportViewProps) {
  const defaultTopic =
    SUPPORT_TOPICS.find((t) => t.id === initialTopicId) ?? SUPPORT_TOPICS[0];

  const [selectedTopicId, setSelectedTopicId] = useState(defaultTopic.id);
  const [name, setName] = useState('');
  const [refCode, setRefCode] = useState(initialRef ?? '');
  const [message, setMessage] = useState(defaultTopic.template);
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTopicId) {
      const matched = SUPPORT_TOPICS.find((t) => t.id === initialTopicId);
      if (matched) {
        setSelectedTopicId(matched.id);
        setMessage(matched.template);
      }
    }
    if (initialRef !== undefined) {
      setRefCode(initialRef);
    }
  }, [initialTopicId, initialRef]);

  const activeTopic =
    SUPPORT_TOPICS.find((t) => t.id === selectedTopicId) ?? SUPPORT_TOPICS[0];

  function buildFinalMessage(): string {
    const trimmedName = name.trim();
    const trimmedRef = refCode.trim();
    let text = message.trim() || activeTopic.template.trim();
    if (trimmedRef && !text.includes(trimmedRef)) {
      text = `${text} [${trimmedRef}]`;
    }
    if (trimmedName) {
      text = `${text} — ${trimmedName}`;
    }
    return text;
  }

  const previewText = buildFinalMessage();
  const whatsappUrl = buildWhatsAppUrl(previewText);

  function handleSelectTopic(topicId: string) {
    const topic = SUPPORT_TOPICS.find((t) => t.id === topicId);
    if (!topic) return;
    setSelectedTopicId(topic.id);
    setMessage(topic.template);
    setDraftReady(false);
  }

  function handleCopy() {
    navigator.clipboard?.writeText(previewText).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDraftReady(true);
  }

  return (
    <main className="flex-1 pb-20 md:pb-0">
      {/* Hero & Live WhatsApp Message Composer */}
      <section
        id="support-composer"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-6 md:py-section"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-start">
          {/* Left: Quick Topic & Message Composer */}
          <div className="lg:col-span-7 flex flex-col gap-5 md:gap-gutter-lg">
            <div className="flex flex-col gap-2 md:gap-gutter-sm">
              <span className="hidden sm:inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-light-whatsapp-container text-light-on-whatsapp-container">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-light-whatsapp"
                  aria-hidden="true"
                />
                <span className="font-label text-xs font-semibold">
                  Counter Desk Online · Replies in ~2 mins
                </span>
              </span>
              <h1 className="font-headline text-[30px] leading-[36px] md:text-[44px] md:leading-[50px] tracking-[-0.5px] font-bold text-light-on-surface text-balance">
                WhatsApp Direct Chat &amp; Support
              </h1>
              <p className="font-body text-sm md:text-base text-light-on-surface-variant text-pretty max-w-prose">
                Select what you need below to start a pre-filled WhatsApp chat with our counter
                team—whether it is tracking a parcel, sending PDFs to print, or booking a rider
                pickup.
              </p>
            </div>

            {/* Interactive Topic Chips */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold text-light-on-surface">
                1. Choose a quick topic
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Support topics">
                {SUPPORT_TOPICS.map((topic) => {
                  const isActive = topic.id === selectedTopicId;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleSelectTopic(topic.id)}
                      className={`px-3.5 md:px-4 py-1.5 md:py-2 rounded-full font-label text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                      }`}
                    >
                      <span className="hidden sm:inline">{topic.label}</span>
                      <span className="sm:hidden">{topic.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Composer Form */}
            <form
              onSubmit={handleSubmit}
              className="p-4 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setDraftReady(false);
                    }}
                    placeholder="e.g. Ananya Verma"
                    className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Tracking ID / Reference (Optional)
                  </span>
                  <input
                    type="text"
                    value={refCode}
                    onChange={(e) => {
                      setRefCode(e.target.value);
                      setDraftReady(false);
                    }}
                    placeholder="e.g. FDX88492011 or 12 pages"
                    className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-sm placeholder:font-body placeholder:text-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-light-on-surface">
                  2. Customize your message
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setDraftReady(false);
                  }}
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <span className="font-body text-xs text-light-on-surface-variant">
                  Opens directly in WhatsApp Web or Mobile App
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-whatsapp text-light-on-whatsapp hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-whatsapp transition-opacity duration-150 cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-label text-sm font-semibold">Open WhatsApp Chat</span>
                </button>
              </div>

              {draftReady && (
                <div className="p-3.5 rounded bg-light-whatsapp-container text-light-on-whatsapp-container flex flex-col gap-2.5">
                  <p className="font-body text-xs font-semibold">
                    Draft ready to send to {BRAND_CONTACT.phoneDisplay}:
                  </p>
                  <p className="font-body text-xs break-words">{previewText}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-light-whatsapp text-light-on-whatsapp font-label text-xs font-semibold whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Launch WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-xs font-semibold whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-light-whatsapp" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right: Live Message Preview & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <article className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-light-whatsapp text-light-on-whatsapp flex items-center justify-center shrink-0">
                    <Headphones className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-title text-base font-semibold text-light-on-surface truncate">
                      Direct Courier Desk
                    </h2>
                    <p className="font-body text-xs text-light-whatsapp tabular-nums truncate">
                      {BRAND_CONTACT.phoneDisplay} · Online
                    </p>
                  </div>
                </div>
                <span className="font-label text-xs font-semibold px-2.5 py-1 rounded-full bg-light-surface-container text-light-primary shrink-0">
                  Verified
                </span>
              </header>

              {/* Live Chat Bubble Preview */}
              <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3">
                <div className="self-start max-w-xs p-3 rounded bg-light-surface-container-lowest border border-light-outline-variant">
                  <p className="font-body text-xs text-light-on-surface">
                    Welcome to Direct Courier &amp; Cyber Cafe! Send your AWB number or PDF files
                    here.
                  </p>
                  <span className="font-label text-[11px] font-semibold text-light-on-surface-variant block mt-1">
                    Counter Desk
                  </span>
                </div>
                <div className="self-end max-w-xs p-3 rounded bg-light-whatsapp-container text-light-on-whatsapp-container">
                  <p className="font-body text-xs text-pretty break-words">{previewText}</p>
                  <span className="font-label text-[11px] font-semibold block mt-1 opacity-80">
                    Your draft
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="font-body text-light-on-surface-variant">
                    Same-day pickup cutoff
                  </span>
                  <span className="font-label font-semibold text-light-on-surface tabular-nums">
                    {BRAND_CONTACT.pickupCutoff}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="font-body text-light-on-surface-variant">
                    Print-ready file formats
                  </span>
                  <span className="font-label font-semibold text-light-on-surface">
                    {BRAND_CONTACT.printFormats}
                  </span>
                </div>
              </div>
            </article>

            {/* Direct Quick Actions */}
            <div className="grid grid-cols-2 gap-3 md:gap-gutter-md items-stretch">
              <a
                href={BRAND_CONTACT.phoneHref}
                className="p-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-150 flex flex-col gap-1 h-full"
              >
                <Phone className="w-5 h-5 text-light-primary" aria-hidden="true" />
                <span className="font-title text-sm md:text-base font-semibold text-light-on-surface mt-1">
                  Call Counter
                </span>
                <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                  {BRAND_CONTACT.phoneDisplay}
                </span>
              </a>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="p-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-150 flex flex-col gap-1 h-full"
              >
                <Mail className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <span className="font-title text-sm md:text-base font-semibold text-light-on-surface mt-1">
                  Email Desk
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">
                  Bulk &amp; corporate
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Support FAQ Section */}
      <section className="py-8 md:py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-page-margin flex flex-col gap-5 md:gap-gutter-lg">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-xl md:text-2xl font-bold text-light-on-surface">
              Common WhatsApp &amp; Counter Questions
            </h2>
            <p className="font-body text-sm text-light-on-surface-variant">
              Quick answers before you message our team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-gutter-md items-stretch">
            {SUPPORT_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="p-5 md:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1.5 h-full"
              >
                <h3 className="font-title text-base font-semibold text-light-primary">
                  {faq.question}
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant text-pretty">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
