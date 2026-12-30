import { DEVELOPER_PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#070b14] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-white hover:text-amber-400 transition-colors"
          >
            {DEVELOPER_PROFILE.brand}
          </a>
          <p className="mt-1 text-xs text-slate-500">
            Founder: {DEVELOPER_PROFILE.name} · B.Tech CSE
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400"
        >
          <a href="#why-ai" className="hover:text-white transition-colors">
            Why AI
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
          <a
            href="https://notesvidya.store"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-teal-400 transition-colors"
          >
            notesvidya.store
          </a>
          <a
            href={`mailto:${DEVELOPER_PROFILE.email}`}
            className="hover:text-white transition-colors"
          >
            {DEVELOPER_PROFILE.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
