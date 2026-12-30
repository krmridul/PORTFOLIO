import { ChevronDown, Mail, MessageSquare } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { DEVELOPER_PROFILE, FAQ_ITEMS, PACKAGE_OPTIONS } from '../data/portfolioData';

interface FaqContactSectionProps {
  selectedPackage: string;
  onPackageChange: (pkg: string) => void;
}

export function FaqContactSection({ selectedPackage, onPackageChange }: FaqContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // Inquiry form state
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  // Reset confirmation preview if user edits fields after preparing
  useEffect(() => {
    setPreparedUrl(null);
    setErrorMsg('');
  }, [name, selectedPackage, details]);

  const trimmedName = name.trim();
  const trimmedDetails = details.trim();
  const isFormValid = trimmedName.length > 0 && trimmedDetails.length >= 10;

  const validateDetails = () => {
    if (!trimmedName) {
      setErrorMsg('Please enter your name before continuing.');
      return false;
    }
    if (trimmedDetails.length < 10) {
      setErrorMsg('Please enter your project details (at least 10 characters) before continuing.');
      return false;
    }
    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateDetails()) {
      return;
    }

    const subject = `Project Inquiry: ${selectedPackage} — ${trimmedName}`;
    const message = [
      `Hi mskodex Labs, I'm ${trimmedName}.`,
      `Package of interest: ${selectedPackage}`,
      `Project details: ${trimmedDetails}`,
    ].join('\n');

    const mailtoUrl = `mailto:${DEVELOPER_PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;
    setPreparedUrl(mailtoUrl);
    setErrorMsg('');

    // Directly trigger the user's default email client without a popup
    window.location.href = mailtoUrl;
  };

  const liveWhatsappText = [
    name.trim() ? `Hi mskodex Labs, I'm ${name.trim()}.` : 'Hi mskodex Labs,',
    `Package of interest: ${selectedPackage}`,
    details.trim() ? `Project details: ${details.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const liveWhatsappUrl = `${DEVELOPER_PROFILE.whatsappBase}?text=${encodeURIComponent(
    liveWhatsappText
  )}`;

  return (
    <section id="faq" className="bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Expandable FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-teal-400">Questions &amp; Answers</p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Clear answers before you start.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              How fast AI-assisted delivery, security reviews, ownership, and revisions work on
              every build.
            </p>

            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-white transition-colors hover:text-amber-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-amber-400' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-5 pr-6 text-sm leading-relaxed text-slate-400"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Email & WhatsApp Inquiry Form */}
          <div
            id="contact"
            className="rounded-2xl border border-white/[0.09] bg-[#0f1626] p-6 sm:p-8 lg:col-span-6"
          >
            <p className="text-xs font-medium text-amber-400">Start Your Build</p>
            <h3 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-white">
              Send your project inquiry by email.
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Select a package and share your goal to prepare a ready-to-send inquiry.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full min-h-[44px] rounded-lg border border-white/10 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-package"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Select Package
                </label>
                <select
                  id="inquiry-package"
                  value={selectedPackage}
                  onChange={(e) => onPackageChange(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-white/10 bg-[#070b14] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                >
                  {PACKAGE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#0f1626] text-white">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-details"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Project Details
                </label>
                <textarea
                  id="inquiry-details"
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share your institute/business name, required pages or features, and target launch timeline."
                  className="w-full rounded-lg border border-white/10 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {errorMsg}
                </p>
              )}

              {!preparedUrl ? (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="submit"
                      aria-disabled={!isFormValid}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                        isFormValid
                          ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer'
                          : 'bg-amber-500/35 text-slate-950/60 cursor-not-allowed'
                      }`}
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Continue to Email
                    </button>

                    {isFormValid ? (
                      <a
                        href={liveWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-teal-400/40 bg-teal-500/10 px-5 py-3 text-sm font-semibold text-teal-200 transition-colors hover:bg-teal-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 whitespace-nowrap"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        WhatsApp Me
                      </a>
                    ) : (
                      <button
                        type="button"
                        aria-disabled="true"
                        onClick={validateDetails}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-teal-400/20 bg-teal-500/[0.04] px-5 py-3 text-sm font-semibold text-teal-200/45 cursor-not-allowed whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        WhatsApp Me
                      </button>
                    )}
                  </div>

                  {!isFormValid && !errorMsg && (
                    <p className="text-[11px] text-slate-400">
                      Fill your name and project details (min 10 characters) to enable Email &amp;
                      WhatsApp.
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-3 rounded-xl border border-teal-400/35 bg-teal-500/[0.08] p-4">
                  <p className="text-xs font-medium text-teal-200">
                    Opening your email app now. You can also send this inquiry directly on WhatsApp:
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={preparedUrl}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 whitespace-nowrap transition-colors hover:bg-amber-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open Email App
                    </a>

                    <a
                      href={liveWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-teal-500 px-4 py-2.5 text-xs font-semibold text-slate-950 whitespace-nowrap transition-colors hover:bg-teal-400"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Open WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </form>

            {/* Direct contact lines: Email & WhatsApp */}
            <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>Direct email:</span>
                <a
                  href={`mailto:${DEVELOPER_PROFILE.email}`}
                  className="font-medium text-white underline decoration-slate-600 underline-offset-4 transition-colors hover:text-amber-300 hover:decoration-amber-400 truncate"
                >
                  {DEVELOPER_PROFILE.email}
                </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
