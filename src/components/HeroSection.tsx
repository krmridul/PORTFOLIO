import { ArrowRight, Check, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { DEVELOPER_PROFILE, SECURITY_AUDIT_CHECKS } from '../data/portfolioData';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const [activeCheckId, setActiveCheckId] = useState<string>(SECURITY_AUDIT_CHECKS[2].id);
  const activeCheck =
    SECURITY_AUDIT_CHECKS.find((item) => item.id === activeCheckId) ?? SECURITY_AUDIT_CHECKS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] bg-subtle-grid"
    >
      {/* Restrained amber/teal atmospheric ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[-18%] h-[460px] w-[540px] rounded-full bg-amber-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8%] bottom-[-20%] h-[320px] w-[380px] rounded-full bg-teal-500/[0.08] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Developer Profile & Value Proposition */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-200 whitespace-nowrap">
                {DEVELOPER_PROFILE.badge}
              </span>
            </div>

            <h1 className="font-display text-balance text-[clamp(2.25rem,4.1vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              {DEVELOPER_PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-[15px] leading-[1.68] tracking-[0.005em] text-slate-300 sm:text-base">
              {DEVELOPER_PROFILE.subheadline}
            </p>

            {/* Unboxed developer profile metadata */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 sm:text-[13px]">
              <span className="font-semibold text-slate-200">
                Founder: {DEVELOPER_PROFILE.name}
              </span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>{DEVELOPER_PROFILE.education}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b14] cursor-pointer"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-medium text-slate-300 underline decoration-slate-600 underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-white hover:decoration-amber-400"
              >
                View Live Work
              </a>
            </div>
          </div>

          {/* Right Column: Simulated Browser Security Audit Card for notesvidya.store */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#0f1626] shadow-2xl shadow-black/50">
              {/* Browser Window Chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-white/[0.05] px-3 py-1 text-xs text-slate-200">
                  <Lock className="h-3 w-3 shrink-0 text-teal-400" aria-hidden="true" />
                  <span className="font-mono-tabular truncate">notesvidya.store</span>
                </div>

                <span className="shrink-0 font-mono-tabular text-[11px] font-medium text-teal-400">
                  TLS
                </span>
              </div>

              {/* Audit Header & Requested Status Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] px-5 py-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">Live Security Audit</span>
                </div>

                <span className="inline-flex items-center rounded-full border border-teal-400/35 bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-medium text-teal-300 whitespace-nowrap">
                  Fast Turnaround: 2–5 Days
                </span>
              </div>

              {/* Interactive Audit Rows */}
              <div className="flex flex-1 flex-col divide-y divide-white/[0.06] px-5">
                {SECURITY_AUDIT_CHECKS.map((check) => {
                  const isActive = check.id === activeCheck.id;
                  return (
                    <button
                      key={check.id}
                      type="button"
                      onClick={() => setActiveCheckId(check.id)}
                      className={`group -mx-5 flex items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 ${
                        isActive ? 'bg-amber-500/[0.09]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <span className="text-[13px] text-slate-300 group-hover:text-white">
                        {check.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-medium text-teal-400 whitespace-nowrap shrink-0">
                        <span>{check.status}</span>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Check Technical Detail Footer */}
              <div className="mt-auto border-t border-white/[0.08] bg-[#0a101d] px-5 py-4 rounded-b-2xl">
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="font-mono-tabular text-amber-300">{activeCheck.layer}</span>
                  <span>Audit Detail</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{activeCheck.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
