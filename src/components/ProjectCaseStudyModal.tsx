import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  ShieldAlert,
  Workflow,
  X,
} from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const accentStyles = {
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  indigo: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300',
};

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Architecture & Case Study`}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5 dark:border-zinc-800">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-cyan-600 dark:text-cyan-400">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {project.roleBadge} • {project.year}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Case Study"
                className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
              {/* Metrics Row */}
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/60"
                  >
                    <div className="font-mono text-[11px] text-zinc-500">{m.label}</div>
                    <div className="mt-1 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem & Impact */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-500">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {project.caseStudy.problemStatement}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-500">
                    Real-World Impact
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {project.caseStudy.realWorldImpact}
                  </p>
                </div>
              </div>

              {/* Architecture & Data Flow Diagram */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Workflow className="h-4 w-4 text-cyan-500" />
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    System Architecture &amp; Data Flow
                  </h4>
                </div>
                <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                  {project.caseStudy.architectureFlow.map((step, index) => (
                    <div key={step.layer}>
                      <div className="flex flex-col gap-1 rounded-xl border border-zinc-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-zinc-950">
                        <div>
                          <span
                            className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${accentStyles[step.accent]}`}
                          >
                            {step.layer}
                          </span>
                          <div className="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {step.title}
                          </div>
                        </div>
                        <p className="max-w-xs text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {step.detail}
                        </p>
                      </div>
                      {index < project.caseStudy.architectureFlow.length - 1 && (
                        <div className="flex justify-center py-1">
                          <ArrowDown className="h-4 w-4 text-zinc-400" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Technical Features */}
              <div>
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Key Engineering Decisions &amp; Features
                </h4>
                <ul className="space-y-2.5">
                  {project.caseStudy.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges & Solutions */}
              <div>
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Challenges Faced &amp; Solutions
                </h4>
                <div className="space-y-3">
                  {project.caseStudy.challenges.map((item) => (
                    <div
                      key={item.challenge}
                      className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
                    >
                      <div className="flex items-start gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>Challenge: {item.challenge}</span>
                      </div>
                      <div className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                        <span>Solution: {item.solution}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Code
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-cyan-400"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
