import { TRUST_BENEFITS } from '../data/portfolioData';

export function TrustStrip() {
  return (
    <section id="why-ai" className="border-b border-white/[0.06] bg-[#070b14] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium text-amber-400">Why AI-Assisted Engineering</p>
          <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How AI-accelerated delivery benefits your launch.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TRUST_BENEFITS.map((item) => (
            <div
              key={item.number}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0f1626] p-6 transition-colors hover:border-amber-400/35"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono-tabular text-xs font-medium text-amber-400">
                    {item.number}
                  </span>
                  <span className="text-xs text-teal-400">{item.highlight}</span>
                </div>

                <h3 className="font-display mt-4 text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
