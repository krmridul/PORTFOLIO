import { ArrowUpRight, CheckCircle2, FileLock2, Lock, Shield } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: ProjectCategory[] = ['All', 'Live Production', 'Academic'];

function NotesVidyaPreview() {
  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-t-xl border-b border-white/[0.08] bg-gradient-to-br from-[#0e172a] via-[#0c1424] to-[#0a1d22] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <FileLock2 className="h-4 w-4 text-teal-400 shrink-0" aria-hidden="true" />
          <span className="font-mono-tabular font-medium text-white">notesvidya.store</span>
        </div>
        <span className="font-mono-tabular text-[11px] text-teal-400">200 OK · Stream</span>
      </div>

      {/* Request -> Proxy -> Protected PDF Stream visual diagram */}
      <div className="my-auto grid grid-cols-3 items-center gap-2 sm:gap-3">
        <div className="rounded-lg border border-white/[0.08] bg-[#070b14]/90 p-3">
          <p className="text-[10px] font-medium text-slate-400">Student Session</p>
          <p className="mt-1 font-mono-tabular text-[11px] font-semibold text-white">OTP + Email</p>
          <p className="mt-1 text-[10px] text-teal-400">Verified</p>
        </div>

        <div className="rounded-lg border border-amber-400/35 bg-amber-500/10 p-3">
          <p className="text-[10px] font-medium text-amber-200">API Proxy</p>
          <p className="mt-1 font-mono-tabular truncate text-[11px] font-semibold text-white">
            /secure-pdf
          </p>
          <p className="mt-1 text-[10px] text-amber-300">JWT Checked</p>
        </div>

        <div className="rounded-lg border border-teal-400/30 bg-teal-500/[0.08] p-3">
          <p className="text-[10px] font-medium text-teal-200">Private Bucket</p>
          <p className="mt-1 font-mono-tabular text-[11px] font-semibold text-white">PDF Stream</p>
          <p className="mt-1 text-[10px] text-teal-400">URL Hidden</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 font-mono-tabular text-[10px] text-slate-400 sm:text-[11px]">
        <span className="truncate">Cache-Control: no-store, no-cache</span>
        <span className="inline-flex items-center gap-1 text-teal-400 shrink-0">
          <Lock className="h-3 w-3" aria-hidden="true" />
          Direct Link Blocked
        </span>
      </div>
    </div>
  );
}

function HrTrackerPreview({ image, alt }: { image?: string; alt?: string }) {
  const [imgError, setImgError] = useState(false);

  if (!image || imgError) {
    return (
      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-t-xl border-b border-white/[0.08] bg-gradient-to-br from-[#0f172a] to-[#0a101d] p-6 text-center">
        <Shield className="h-8 w-8 text-amber-400" aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-white">HR Task Tracker</p>
        <p className="text-xs text-slate-400">Role-Based Access Control · Kanban Pipeline</p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl border-b border-white/[0.08] bg-[#0a101d]">
      <img
        src={image}
        alt={alt ?? 'HR Task Tracker preview'}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1626]/65 via-transparent to-transparent"
      />
    </div>
  );
}

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="border-b border-white/[0.06] bg-[#070b14] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-400">Featured Work</p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Production platforms &amp; engineering builds.
            </h2>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0f1626] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            filteredProjects.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
          }`}
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0f1626] transition-colors hover:border-white/[0.16]"
            >
              {project.id === 'notesvidya' ? (
                <NotesVidyaPreview />
              ) : (
                <HrTrackerPreview image={project.image} alt={project.imageAlt} />
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span
                    className={
                      project.category === 'Live Production'
                        ? 'font-medium text-teal-400'
                        : 'font-medium text-amber-300'
                    }
                  >
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                <p className="mt-4 font-mono-tabular text-[11px] leading-relaxed text-slate-400">
                  {project.stackLabel}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      {project.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                    >
                      {project.ctaLabel}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onInspectProject(project)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-white/20 hover:bg-white/[0.04] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                    {project.secondaryLabel}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
