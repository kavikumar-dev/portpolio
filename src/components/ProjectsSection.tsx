import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ExternalLink, FolderGit2, Github } from 'lucide-react';
import { portfolioData, Project, ProjectCategory } from '../data/portfolioData';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

interface ProjectsSectionProps {
  selectedCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack Web',
  'Mobile / Android',
  'Core Systems',
];

const accentBorderMap = {
  cyan: 'hover:border-cyan-500/50',
  emerald: 'hover:border-emerald-500/50',
  indigo: 'hover:border-indigo-500/50',
};

const accentDotMap = {
  cyan: 'bg-cyan-500',
  emerald: 'bg-emerald-500',
  indigo: 'bg-indigo-500',
};

export function ProjectsSection({
  selectedCategory,
  onSelectCategory,
}: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-zinc-200/80 py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Featured Engineering Builds</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
              Selected Projects &amp; Case Studies
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
            Click any project&apos;s <span className="font-mono text-cyan-600 dark:text-cyan-400">Case Study</span> to inspect its system architecture, data flow, and engineering trade-offs.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white/85 p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900/50 ${accentBorderMap[project.accentColor]}`}
            >
              <div>
                {/* Preview Frame Header */}
                <div className="mb-5 flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${accentDotMap[project.accentColor]}`} />
                    <span className="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {project.category}
                    </span>
                  </div>
                  <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    {project.roleBadge}
                  </span>
                </div>

                {/* Title & Summary */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-zinc-900 group-hover:text-cyan-600 dark:text-zinc-50 dark:group-hover:text-cyan-400">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-zinc-500">{project.tagline}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-400">{project.year}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.summary}
                </p>

                {/* Metrics Strip */}
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-2.5 dark:border-zinc-800/80 dark:bg-zinc-950/50">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono text-[10px] text-zinc-500">{m.label}</div>
                      <div className="font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-100/80 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-500 hover:text-zinc-950 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-cyan-400"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Architecture &amp; Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-cyan-400"
                    >
                      Demo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
