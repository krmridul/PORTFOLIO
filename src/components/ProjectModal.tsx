import { ArrowUpRight, Check, Lock, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const HR_ADMIN_TASKS = [
  { task: 'Finalize Q1 Onboarding Docs', owner: 'A. Sharma', due: 'Jan 04', status: 'In-Progress' },
  { task: 'Verify Payroll Sheet Export', owner: 'R. Verma', due: 'Jan 05', status: 'Pending' },
  { task: 'Close Intern Attendance Audit', owner: 'S. Patel', due: 'Jan 02', status: 'Completed' },
];

const EMPLOYEE_TASKS = [
  { task: 'Upload Updated ID Documents', owner: 'Assigned to You', due: 'Jan 04', status: 'Pending' },
  { task: 'Complete Compliance Checklist', owner: 'Assigned to You', due: 'Jan 06', status: 'In-Progress' },
];

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [roleView, setRoleView] = useState<'admin' | 'employee'>('admin');

  useEffect(() => {
    if (!project) return;
    setRoleView('admin');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isNotesVidya = project.id === 'notesvidya';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0f1626] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-amber-300">{project.categoryLabel}</p>
            <h3
              id="project-modal-title"
              className="font-display mt-1 text-2xl font-bold tracking-tight text-white"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>

        {isNotesVidya ? (
          <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#070b14] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Token-Gated API Proxy Sequence
            </div>
            <div className="mt-4 space-y-2.5 font-mono-tabular text-xs text-slate-300">
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-2">
                <span className="text-slate-400">1. Request Endpoint</span>
                <span className="text-amber-300">GET /api/secure-pdf/download</span>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-2">
                <span className="text-slate-400">2. Auth &amp; Entitlement</span>
                <span className="text-teal-400">JWT Verified + Paid Check</span>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-2">
                <span className="text-slate-400">3. Response Headers</span>
                <span className="text-white">no-cache, no-store</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">4. Direct Storage URL</span>
                <span className="text-teal-400">Hidden / Blocked</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#070b14] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-white">
                Interactive RBAC Dashboard Preview
              </span>
              <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0f1626] p-1">
                <button
                  type="button"
                  onClick={() => setRoleView('admin')}
                  className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    roleView === 'admin'
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  HR Admin
                </button>
                <button
                  type="button"
                  onClick={() => setRoleView('employee')}
                  className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    roleView === 'employee'
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Employee
                </button>
              </div>
            </div>

            <div className="mt-4 divide-y divide-white/[0.06]">
              {(roleView === 'admin' ? HR_ADMIN_TASKS : EMPLOYEE_TASKS).map((row) => (
                <div
                  key={row.task}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-medium text-slate-200">{row.task}</p>
                    <p className="text-[11px] text-slate-500">
                      {row.owner} · Due {row.due}
                    </p>
                  </div>
                  <span
                    className={`font-mono-tabular text-[11px] font-medium ${
                      row.status === 'Completed'
                        ? 'text-teal-400'
                        : row.status === 'In-Progress'
                        ? 'text-amber-300'
                        : 'text-slate-400'
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <ul className="mt-6 space-y-2.5">
          {project.architectureHighlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-300">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
          >
            Close
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Visit Live Website
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
