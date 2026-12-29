import { ArrowRight, Check } from 'lucide-react';
import {
  ADVANCED_SOLUTIONS,
  PRICING_NOTE,
  PRICING_TIERS,
} from '../data/portfolioData';

interface PricingSectionProps {
  onSelectPackage: (packageValue: string) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b border-white/[0.06] bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-amber-400">Transparent Pricing</p>
          <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Informational websites &amp; revenue-ready web solutions.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
            Clear fixed scopes with fast delivery timelines—built for Indian schools, coaching
            institutes, startups, and independent creators.
          </p>
        </div>

        {/* Informational Website Comparison Chart / Table */}
        <div className="mt-10 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0f1626]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] bg-white/[0.02] text-xs font-semibold text-slate-300">
                  <th className="px-6 py-4">Package Tier</th>
                  <th className="px-6 py-4">Price Range</th>
                  <th className="px-6 py-4">Delivery</th>
                  <th className="px-6 py-4">What’s Included</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {PRICING_TIERS.map((tier) => (
                  <tr
                    key={tier.id}
                    className={`transition-colors ${
                      tier.recommended
                        ? 'bg-amber-500/[0.06] hover:bg-amber-500/[0.09]'
                        : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <td className="px-6 py-5 align-top">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tabular text-xs font-medium text-amber-300">
                          {tier.tier}
                        </span>
                        {tier.recommended && (
                          <span className="text-[11px] font-medium text-teal-400">
                            · Most Chosen
                          </span>
                        )}
                      </div>
                      <div className="font-display mt-1 text-base font-semibold text-white">
                        {tier.name}
                      </div>
                      <div className="mt-1 text-xs text-slate-500">{tier.idealFor}</div>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <span className="font-mono-tabular text-sm font-semibold text-white whitespace-nowrap">
                        {tier.priceRange}
                      </span>
                    </td>

                    <td className="px-6 py-5 align-top">
                      <span className="font-mono-tabular text-xs font-medium text-teal-400 whitespace-nowrap">
                        {tier.delivery}
                      </span>
                    </td>

                    <td className="max-w-sm px-6 py-5 align-top text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                      {tier.features}
                    </td>

                    <td className="px-6 py-5 text-right align-top">
                      <button
                        type="button"
                        onClick={() => onSelectPackage(tier.packageValue)}
                        className={`inline-flex min-h-[38px] items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          tier.recommended
                            ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                            : 'border border-white/12 text-slate-200 hover:border-amber-400/50 hover:bg-white/[0.05] hover:text-white'
                        }`}
                      >
                        Select Package
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Exact required note below the chart */}
        <p className="mt-4 text-xs leading-relaxed text-slate-400">{PRICING_NOTE}</p>

        {/* Advanced Web Solutions Cards */}
        <div className="mt-14">
          <h3 className="font-display text-xl font-bold tracking-tight text-white">
            Advanced Web Solutions
          </h3>
          <p className="mt-1.5 text-sm text-slate-400">
            Custom full-stack systems for digital sales, student libraries, and verified payments.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ADVANCED_SOLUTIONS.map((solution) => (
              <div
                key={solution.id}
                className="flex flex-col rounded-xl border border-white/[0.08] bg-[#0f1626] p-6 transition-colors hover:border-amber-400/35 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="font-mono-tabular text-sm font-semibold text-white">
                    {solution.price}
                  </span>
                  <span className="font-mono-tabular text-xs font-medium text-teal-400">
                    Delivery: {solution.delivery}
                  </span>
                </div>

                <h4 className="font-display mt-3 text-xl font-bold tracking-tight text-white">
                  {solution.name}
                </h4>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {solution.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {solution.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs text-slate-300 sm:text-[13px]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(solution.packageValue)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                  >
                    Inquire for This Solution
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
