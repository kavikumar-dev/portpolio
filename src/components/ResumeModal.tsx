import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, GraduationCap, MapPin, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export function ResumeModal({ isOpen, onClose, onShowToast }: ResumeModalProps) {
  const { personal, projects } = portfolioData;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-cyan-500" />
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    Resume Preview
                  </h3>
                  <p className="font-mono text-xs text-zinc-500">{personal.resumeFileName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Resume Modal"
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto p-6 text-sm">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {personal.name}
                    </h4>
                    <p className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
                      {personal.roleHeadline}
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    CGPA: {personal.resumeHighlights.cgpa}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="flex items-center gap-1">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {personal.college}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {personal.location}
                  </span>
                </div>
              </div>

              <div>
                <h5 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Engineering Summary
                </h5>
                <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {personal.resumeHighlights.summary}
                </p>
              </div>

              <div>
                <h5 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Featured Projects
                </h5>
                <div className="space-y-2.5">
                  {projects.slice(0, 3).map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {proj.title}
                        </span>
                        <span className="font-mono text-xs text-zinc-500">{proj.roleBadge}</span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{proj.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950/60">
              <div className="flex gap-2">
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  LinkedIn <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
              </div>
              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                onClick={() => onShowToast('Downloading resume PDF...')}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-cyan-400"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
